// Asri — welcome form + personal plan server
// Serves the welcome page, saves answers, and makes a personal study plan (AI or rules).
// Storage: PostgreSQL (e.g. Neon) if DATABASE_URL is set.
// Without DATABASE_URL the site runs in TEST MODE: answers are kept only in memory (lost on restart).

const express = require('express');
const path = require('path');
const crypto = require('crypto');
const { makePlan, buildRulePlan } = require('./plan');

const PORT = process.env.PORT || 10000;
const ADMIN_KEY = process.env.ADMIN_KEY || '';
const DATABASE_URL = process.env.DATABASE_URL || '';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

// ---------- Storage ----------
let pool = null;

async function initStorage() {
  if (DATABASE_URL) {
    const { Pool } = require('pg');
    pool = new Pool({
      connectionString: DATABASE_URL,
      ssl: /localhost|127\.0\.0\.1/.test(DATABASE_URL) ? false : { rejectUnauthorized: false },
    });
    await pool.query(`
      CREATE TABLE IF NOT EXISTS applications (
        id TEXT PRIMARY KEY,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        data JSONB NOT NULL
      )`);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS plans (
        id TEXT PRIMARY KEY REFERENCES applications(id) ON DELETE CASCADE,
        status TEXT NOT NULL,
        source TEXT,
        model TEXT,
        plan JSONB,
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
      )`);
    console.log('Storage: PostgreSQL');
  } else {
    console.log('TEST MODE: no DATABASE_URL, answers are not saved');
  }
}

async function saveApplication(record) {
  if (pool) {
    await pool.query('INSERT INTO applications (id, created_at, data) VALUES ($1, $2, $3)', [
      record.id,
      record.createdAt,
      record,
    ]);
  } else {
    memApps.set(record.id, record); // test mode: memory only, lost on restart
    if (memApps.size > 500) memApps.delete(memApps.keys().next().value);
  }
}

// In test mode, applications and plans live only in memory (lost on restart).
const memApps = new Map();
const memPlans = new Map();

async function getApplication(id) {
  if (pool) {
    const { rows } = await pool.query('SELECT data FROM applications WHERE id = $1', [id]);
    return rows[0] ? rows[0].data : null;
  }
  return memApps.get(id) || null;
}

async function setPlan(id, fields) {
  const now = new Date().toISOString();
  if (pool) {
    await pool.query(
      `INSERT INTO plans (id, status, source, model, plan, updated_at) VALUES ($1, $2, $3, $4, $5, now())
       ON CONFLICT (id) DO UPDATE SET status = $2, source = $3, model = $4, plan = $5, updated_at = now()`,
      [id, fields.status, fields.source || null, fields.model || null, fields.plan || null],
    );
  } else {
    const old = memPlans.get(id) || { createdAt: now };
    memPlans.set(id, { ...old, ...fields, updatedAt: now });
    if (memPlans.size > 500) memPlans.delete(memPlans.keys().next().value);
  }
}

async function getPlan(id) {
  if (pool) {
    const { rows } = await pool.query('SELECT status, source, model, plan, updated_at FROM plans WHERE id = $1', [id]);
    if (!rows[0]) return null;
    const r = rows[0];
    return { status: r.status, source: r.source, model: r.model, plan: r.plan, updatedAt: new Date(r.updated_at).toISOString() };
  }
  return memPlans.get(id) || null;
}

async function listPlans() {
  if (pool) {
    const { rows } = await pool.query('SELECT id, status, source, plan FROM plans');
    return new Map(rows.map((r) => [r.id, r]));
  }
  return memPlans;
}

// Make the plan in the background. Never throws.
const running = new Set();
async function runPlan(record) {
  if (running.has(record.id)) return;
  running.add(record.id);
  try {
    await setPlan(record.id, { status: 'pending' });
    const result = await makePlan(record);
    await setPlan(record.id, { status: 'ready', ...result });
    console.log(`Plan ready for ${record.id} (${result.source})`);
  } catch (err) {
    console.error('Plan failed:', err);
    try {
      await setPlan(record.id, { status: 'ready', source: 'rules', model: null, plan: buildRulePlan(record) });
    } catch (e) {
      console.error('Could not save fallback plan:', e);
    }
  } finally {
    running.delete(record.id);
  }
}

async function listApplications() {
  if (pool) {
    const { rows } = await pool.query('SELECT data FROM applications ORDER BY created_at DESC LIMIT 5000');
    return rows.map((r) => r.data);
  }
  return Array.from(memApps.values()).reverse();
}

// ---------- Validation ----------
const CHOICES = {
  ageGroup: ['under14', '14-17', '18-24', '25-34', '35plus'],
  readArabic: ['no', 'letters', 'harakat', 'fluent'],
  level: ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'unknown'],
  studiedBefore: ['never', 'school', 'madrasa', 'course', 'tutor', 'self'],
  goals: ['exam', 'university', 'quran', 'speaking', 'work', 'travel', 'other'],
  exam: ['national', 'university', 'international', 'notsure', 'none'],
  targetLevel: ['A2', 'B1', 'B2', 'C1', 'notsure'],
  dailyMinutes: ['10', '20', '30', '60'],
  uiLanguage: ['uz', 'ru', 'en'],
  source: ['instagram', 'telegram', 'tiktok', 'youtube', 'friend', 'academy', 'other'],
};

function cleanText(v, max) {
  if (typeof v !== 'string') return '';
  return v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
}
function oneOf(v, list) {
  return list.includes(v) ? v : '';
}

function validate(body) {
  const errors = [];
  const d = {
    firstName: cleanText(body.firstName, 60),
    lastName: cleanText(body.lastName, 60),
    ageGroup: oneOf(body.ageGroup, CHOICES.ageGroup),
    city: cleanText(body.city, 80),
    phone: cleanText(body.phone, 30),
    telegram: cleanText(body.telegram, 40),
    readArabic: oneOf(body.readArabic, CHOICES.readArabic),
    level: oneOf(body.level, CHOICES.level),
    studiedBefore: oneOf(body.studiedBefore, CHOICES.studiedBefore),
    goals: Array.isArray(body.goals) ? body.goals.filter((g) => CHOICES.goals.includes(g)).slice(0, 7) : [],
    exam: oneOf(body.exam, CHOICES.exam),
    targetLevel: oneOf(body.targetLevel, CHOICES.targetLevel),
    examMonth: /^\d{4}-\d{2}$/.test(body.examMonth || '') ? body.examMonth : '',
    dailyMinutes: oneOf(String(body.dailyMinutes || ''), CHOICES.dailyMinutes),
    uiLanguage: oneOf(body.uiLanguage, CHOICES.uiLanguage),
    source: oneOf(body.source, CHOICES.source),
    note: cleanText(body.note, 500),
    consent: body.consent === true,
  };
  if (d.firstName.length < 2) errors.push('firstName');
  if (d.lastName.length < 2) errors.push('lastName');
  if (!d.ageGroup) errors.push('ageGroup');
  if (!d.phone && !d.telegram) errors.push('contact');
  if (d.phone && !/^\+?[\d\s()-]{7,20}$/.test(d.phone)) errors.push('phone');
  if (!d.readArabic) errors.push('readArabic');
  if (!d.level) errors.push('level');
  if (d.goals.length === 0) errors.push('goals');
  if (!d.dailyMinutes) errors.push('dailyMinutes');
  if (!d.consent) errors.push('consent');
  return { data: d, errors };
}

// Where the student should start (Asri Method: Stage 1 Foundation / Stage 2 Exam Prep)
function startStage(d) {
  if (d.readArabic === 'no' || d.readArabic === 'letters') return { stage: 1, step: 'letters' };
  if (d.level === 'A0' || d.level === 'A1') return { stage: 1, step: d.level === 'A0' ? 'reading' : 'a1' };
  if (d.level === 'unknown') return { stage: 0, step: 'test' };
  return { stage: 2, step: 'exam' };
}

// ---------- Simple rate limit ----------
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 10000) hits.clear();
  return list.length > 10;
}

// ---------- Routes ----------
app.get('/healthz', (_req, res) => res.json({ ok: true }));

app.post('/api/applications', async (req, res) => {
  const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString().split(',')[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ ok: false, error: 'too_many' });

  const { data, errors } = validate(req.body || {});
  if (errors.length) return res.status(400).json({ ok: false, errors });

  const start = startStage(data);
  const record = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...data, start };
  try {
    await saveApplication(record);
    runPlan(record); // background: AI plan, or rule-based plan as fallback
    res.json({ ok: true, id: record.id, start });
  } catch (err) {
    console.error('Save failed:', err);
    res.status(500).json({ ok: false, error: 'save_failed' });
  }
});

// ---------- Plans ----------
const ID_RE = /^[0-9a-f-]{36}$/;

app.get('/api/plans/:id', async (req, res) => {
  const id = String(req.params.id);
  if (!ID_RE.test(id)) return res.status(404).json({ ok: false });
  try {
    const appRec = await getApplication(id);
    if (!appRec) return res.status(404).json({ ok: false });
    let plan = await getPlan(id);
    // Stuck or missing (e.g. server restarted while making it): restart it.
    const stale = plan && plan.status === 'pending' && Date.now() - new Date(plan.updatedAt).getTime() > 4 * 60 * 1000;
    if ((!plan || stale) && !running.has(id)) {
      runPlan(appRec);
      plan = { status: 'pending' };
    }
    res.json({
      ok: true,
      status: plan.status,
      source: plan.source || null,
      plan: plan.status === 'ready' ? stripTeacherNote(plan.plan) : null,
      student: { firstName: appRec.firstName, start: appRec.start, dailyMinutes: appRec.dailyMinutes, examMonth: appRec.examMonth, language: appRec.uiLanguage || 'uz' },
    });
  } catch (err) {
    console.error('Get plan failed:', err);
    res.status(500).json({ ok: false });
  }
});

function stripTeacherNote(plan) {
  if (!plan) return plan;
  const { teacherNote, ...rest } = plan; // teacher note is for the Asri team only
  return rest;
}

app.get('/plan/:id', (req, res) => res.sendFile(path.join(__dirname, 'public', 'plan.html')));

// ---------- Admin ----------
function checkAdmin(req, res) {
  const key = String(req.query.key || '');
  if (!ADMIN_KEY) {
    res.status(503).send('Admin is off. Set the ADMIN_KEY environment variable in Render.');
    return false;
  }
  const a = Buffer.from(key);
  const b = Buffer.from(ADMIN_KEY);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    res.status(401).send('Wrong key.');
    return false;
  }
  return true;
}

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const COLUMNS = [
  ['createdAt', 'Date'],
  ['firstName', 'First name'],
  ['lastName', 'Last name'],
  ['ageGroup', 'Age'],
  ['city', 'City'],
  ['phone', 'Phone'],
  ['telegram', 'Telegram'],
  ['readArabic', 'Reads Arabic'],
  ['level', 'Level'],
  ['studiedBefore', 'Studied before'],
  ['goals', 'Goals'],
  ['exam', 'Exam'],
  ['targetLevel', 'Target'],
  ['examMonth', 'Exam month'],
  ['dailyMinutes', 'Min/day'],
  ['uiLanguage', 'Language'],
  ['source', 'Heard from'],
  ['note', 'Note'],
  ['start', 'Start'],
  ['planStatus', 'Plan'],
  ['teacherNote', 'Teacher note'],
];

function cell(r, key) {
  const v = r[key];
  if (key === 'goals') return (v || []).join(', ');
  if (key === 'start') return v ? `Stage ${v.stage} · ${v.step}` : '';
  if (key === 'createdAt') return (v || '').replace('T', ' ').slice(0, 16);
  if (key === 'planStatus') return r._plan ? `${r._plan.status}${r._plan.source ? ' · ' + r._plan.source : ''}` : 'none';
  if (key === 'teacherNote') return r._plan && r._plan.plan ? r._plan.plan.teacherNote || '' : '';
  return v ?? '';
}

async function rowsWithPlans() {
  const [rows, plans] = await Promise.all([listApplications(), listPlans()]);
  return rows.map((r) => ({ ...r, _plan: plans.get(r.id) || null }));
}

app.post('/admin/plan/:id/regenerate', express.urlencoded({ extended: false }), async (req, res) => {
  if (!checkAdmin(req, res)) return;
  const appRec = ID_RE.test(req.params.id) ? await getApplication(req.params.id) : null;
  if (!appRec) return res.status(404).send('Not found.');
  runPlan(appRec);
  res.redirect(303, `/admin?key=${encodeURIComponent(String(req.query.key))}`);
});

app.get('/admin', async (req, res) => {
  if (!checkAdmin(req, res)) return;
  const rows = await rowsWithPlans();
  const key = encodeURIComponent(String(req.query.key));
  res.send(`<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Asri · Applications</title>
<style>
body{font:14px/1.4 system-ui,sans-serif;margin:0;padding:24px 16px;background:#f6f8f7;color:#14211d}
h1{font-size:20px;margin:0 0 4px}p{margin:0 0 16px;color:#4b5d57}
a{color:#0f5c4d}.wrap{overflow-x:auto;background:#fff;border:1px solid #dfe6e3;border-radius:10px}
table{border-collapse:collapse;width:100%;min-width:1200px}th,td{padding:8px 10px;border-bottom:1px solid #eef2f0;text-align:left;vertical-align:top}
th{background:#eef4f2;font-weight:600;position:sticky;top:0}
</style></head><body>
<h1>Asri · Applications (${rows.length})</h1>
<p>AI plans: ${process.env.ANTHROPIC_API_KEY ? 'on' : 'off (rule-based plans) — add ANTHROPIC_API_KEY in Render'} · Storage: ${pool ? 'PostgreSQL database' : 'TEST MODE — answers are kept in memory only. Add DATABASE_URL (Neon) in Render to save them.'} · <a href="/admin.csv?key=${key}">Download CSV</a></p>
<div class="wrap"><table><thead><tr>${COLUMNS.map(([, h]) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
<tbody>${rows.map((r) => `<tr>${COLUMNS.map(([k]) => k === 'planStatus'
  ? `<td>${esc(cell(r, k))}<br><a href="/plan/${esc(r.id)}" target="_blank" rel="noopener">open</a>
     <form method="post" action="/admin/plan/${esc(r.id)}/regenerate?key=${key}" style="display:inline"><button style="font-size:12px">remake</button></form></td>`
  : `<td>${esc(cell(r, k))}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${COLUMNS.length}">No applications yet.</td></tr>`}</tbody></table></div>
</body></html>`);
});

app.get('/admin.csv', async (req, res) => {
  if (!checkAdmin(req, res)) return;
  const rows = await rowsWithPlans();
  const q = (s) => {
    let v = String(s ?? '');
    if (/^[=+\-@]/.test(v)) v = "'" + v; // stop spreadsheet formulas
    return '"' + v.replace(/"/g, '""') + '"';
  };
  const csv = [COLUMNS.map(([, h]) => q(h)).join(',')]
    .concat(rows.map((r) => COLUMNS.map(([k]) => q(cell(r, k))).join(',')))
    .join('\r\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="asri-applications.csv"');
  res.send('﻿' + csv);
});

initStorage()
  .then(() => app.listen(PORT, () => console.log(`Asri is running on port ${PORT}`)))
  .catch((err) => {
    console.error('Startup failed:', err);
    process.exit(1);
  });
