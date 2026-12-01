// Asri — welcome form server
// Serves the welcome page and saves answers.
// Storage: PostgreSQL if DATABASE_URL is set, otherwise a local JSON-lines file
// (on Render's free plan a local file is temporary and is lost on restart).

const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const PORT = process.env.PORT || 10000;
const ADMIN_KEY = process.env.ADMIN_KEY || '';
const DATABASE_URL = process.env.DATABASE_URL || '';
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, 'data', 'applications.jsonl');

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
    console.log('Storage: PostgreSQL');
  } else {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
    console.log('Storage: local file (temporary on Render free plan):', DATA_FILE);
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
    await fs.promises.appendFile(DATA_FILE, JSON.stringify(record) + '\n', 'utf8');
  }
}

async function listApplications() {
  if (pool) {
    const { rows } = await pool.query('SELECT data FROM applications ORDER BY created_at DESC LIMIT 5000');
    return rows.map((r) => r.data);
  }
  try {
    const text = await fs.promises.readFile(DATA_FILE, 'utf8');
    return text
      .split('\n')
      .filter(Boolean)
      .map((line) => {
        try { return JSON.parse(line); } catch { return null; }
      })
      .filter(Boolean)
      .reverse();
  } catch {
    return [];
  }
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
    res.json({ ok: true, id: record.id, start });
  } catch (err) {
    console.error('Save failed:', err);
    res.status(500).json({ ok: false, error: 'save_failed' });
  }
});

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
];

function cell(r, key) {
  const v = r[key];
  if (key === 'goals') return (v || []).join(', ');
  if (key === 'start') return v ? `Stage ${v.stage} · ${v.step}` : '';
  if (key === 'createdAt') return (v || '').replace('T', ' ').slice(0, 16);
  return v ?? '';
}

app.get('/admin', async (req, res) => {
  if (!checkAdmin(req, res)) return;
  const rows = await listApplications();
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
<p>Storage: ${pool ? 'PostgreSQL database' : 'temporary file (lost on restart — connect a database)'} · <a href="/admin.csv?key=${key}">Download CSV</a></p>
<div class="wrap"><table><thead><tr>${COLUMNS.map(([, h]) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
<tbody>${rows.map((r) => `<tr>${COLUMNS.map(([k]) => `<td>${esc(cell(r, k))}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${COLUMNS.length}">No applications yet.</td></tr>`}</tbody></table></div>
</body></html>`);
});

app.get('/admin.csv', async (req, res) => {
  if (!checkAdmin(req, res)) return;
  const rows = await listApplications();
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
