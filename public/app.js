/* Asri welcome form — 5 steps + personal result */
(function () {
  'use strict';

  // ---------- Texts ----------
  const T = {
    uz: {
      docTitle: 'Asri — Tanishuv',
      stepOf: (n, total) => `${n}-qadam / ${total}`,
      next: 'Davom etish',
      back: 'Orqaga',
      submit: 'Natijani ko‘rish',
      sending: 'Yuborilmoqda…',
      optional: 'ixtiyoriy',
      foot: '© Asri · Arab tilini zamonaviy usulda o‘rganing',
      loopTitle: 'Asri qanday o‘rgatadi',
      loopSteps: ['O‘rgan', 'Sinab ko‘r', 'Tekshir', 'Tuzat', 'Takrorla'],
      loopText: 'Har bir dars shu 5 qadam bilan o‘tadi. Javoblaringiz asosida sizga shaxsiy reja tuzamiz.',

      s1: { eyebrow: 'Tanishuv', title: 'Assalomu alaykum! Keling, tanishamiz', sub: 'Bir necha savolga javob bering — biz siz uchun shaxsiy o‘quv rejasini tuzamiz. Taxminan 2 daqiqa vaqt oladi.' },
      firstName: 'Ismingiz', firstNamePh: 'Masalan: Aziza',
      lastName: 'Familiyangiz', lastNamePh: 'Masalan: Karimova',

      s2: { eyebrow: 'Siz haqingizda', title: 'O‘zingiz haqingizda', sub: 'Siz bilan bog‘lanishimiz va rejani moslashtirishimiz uchun.' },
      ageGroup: 'Yoshingiz',
      ageOpts: { under14: '14 yoshgacha', '14-17': '14–17', '18-24': '18–24', '25-34': '25–34', '35plus': '35+' },
      under14: '14 yoshgacha bo‘lsangiz, iltimos, ota-onangiz bilan birga to‘ldiring.',
      city: 'Shahar yoki viloyat', cityPh: 'Masalan: Toshkent',
      phone: 'Telefon raqam', phonePh: '+998 90 123 45 67',
      telegram: 'Telegram', telegramPh: '@username',
      contactHint: 'Telefon yoki Telegramdan kamida bittasini yozing.',

      s3: { eyebrow: 'Hozirgi darajangiz', title: 'Arab tilingiz hozir qanday?', sub: 'Noto‘g‘ri javob yo‘q. Shunchaki halol javob bering — reja shunga qarab tuziladi.' },
      readArabic: 'Arabcha o‘qiy olasizmi?',
      readOpts: {
        no: ['Yo‘q', 'Umuman o‘qiy olmayman', 'أ ب ت'],
        letters: ['Ozgina', 'Ba’zi harflarni bilaman', 'بَ'],
        harakat: ['Ha, harakat bilan', 'Unli belgili matnni o‘qiyman', 'كِتَابٌ'],
        fluent: ['Ha, harakatsiz ham', 'Oddiy matnni o‘qiyman', 'كتاب'],
      },
      level: 'Darajangiz qanday deb o‘ylaysiz?',
      levelOpts: { A0: 'A0 · noldan', A1: 'A1', A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1', unknown: 'Bilmayman' },
      levelHint: 'A1 — oddiy so‘zlar · A2 — kundalik mavzular · B1 — mustaqil gapiraman · B2 — erkin · C1 — juda yaxshi',
      studiedBefore: 'Oldin qayerda o‘rgangansiz?',
      studiedOpts: { never: 'Hech qayerda', school: 'Maktabda', madrasa: 'Madrasada', course: 'O‘quv markazida', tutor: 'Repetitor bilan', self: 'Mustaqil' },

      s4: { eyebrow: 'Maqsad', title: 'Maqsadingiz nima?', sub: 'Bir nechtasini tanlashingiz mumkin.' },
      goals: 'Nima uchun arab tilini o‘rganmoqchisiz?',
      goalOpts: { exam: 'Sertifikat (CEFR)', university: 'Universitetga kirish', quran: 'Qur’on o‘qish', speaking: 'Gaplashish', work: 'Ish uchun', travel: 'Sayohat', other: 'Boshqa' },
      exam: 'Imtihon topshirmoqchimisiz?',
      examOpts: { national: 'Milliy sertifikat (CEFR)', university: 'Universitet imtihoni', international: 'Xalqaro imtihon', notsure: 'Hali bilmayman', none: 'Yo‘q' },
      targetLevel: 'Qaysi darajani olmoqchisiz?',
      targetOpts: { A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1', notsure: 'Bilmayman' },
      examMonth: 'Imtihon qachon?', examMonthHint: 'Taxminiy oyni tanlang.',

      s5: { eyebrow: 'Oxirgi qadam', title: 'Oxirgi savollar', sub: 'Rejangizni kuningizga moslaymiz.' },
      dailyMinutes: 'Kuniga qancha vaqt o‘qiy olasiz?',
      minOpts: { 10: '10 daqiqa', 20: '20 daqiqa', 30: '30 daqiqa', 60: '1 soat' },
      uiLanguage: 'Platforma qaysi tilda bo‘lsin?',
      uiOpts: { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' },
      source: 'Asri haqida qayerdan eshitdingiz?',
      sourceOpts: { instagram: 'Instagram', telegram: 'Telegram', tiktok: 'TikTok', youtube: 'YouTube', friend: 'Do‘stimdan', academy: 'Akademiyadan', other: 'Boshqa' },
      note: 'Bizga yana nima demoqchisiz?', notePh: 'Masalan: imtihonda Listening qiyin',
      consent: 'Ma’lumotlarim Asri jamoasida saqlanishiga va men bilan bog‘lanishlariga roziman.',

      errRequired: 'Iltimos, buni to‘ldiring.',
      errChoose: 'Iltimos, bittasini tanlang.',
      errChooseMany: 'Kamida bittasini tanlang.',
      errContact: 'Telefon yoki Telegram yozing.',
      errPhone: 'Telefon raqam noto‘g‘ri ko‘rinadi.',
      errConsent: 'Davom etish uchun rozilik bering.',
      errNetwork: 'Yuborib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.',
      errTooMany: 'Juda ko‘p urinish. Birozdan keyin qayta urinib ko‘ring.',

      rEyebrow: 'Sizning rejangiz',
      rTitle: (n) => `Rahmat, ${n}!`,
      rSub: 'Javoblaringiz saqlandi. Mana siz qayerdan boshlaysiz:',
      stage: {
        letters: ['1-bosqich · Poydevor', 'Harflar va tovushlar', 'Avval arab yozuvini o‘qishni o‘rganamiz: 28 harf, ularning shakllari va tovushlari. Keyin so‘zlar va jumlalar.'],
        reading: ['1-bosqich · Poydevor', 'O‘qish', 'Uzun unlilar, sukun, shadda va qisqa jumlalarni o‘qishdan boshlaysiz.'],
        a1: ['1-bosqich · Poydevor', 'A1 daraja', '500 ta asosiy so‘z va oddiy jumlalar. Keyin A2 va imtihonga tayyorgarlik.'],
        exam: ['2-bosqich · Imtihonga tayyorgarlik', 'Imtihon tayyorgarligi', 'Qisqa diagnostik test, kunlik reja, sinov imtihonlari va AI tekshiruvi bilan boshlaysiz.'],
        test: ['Birinchi qadam', 'Daraja testi', 'Avval 10–15 daqiqalik test topshirasiz. Asri darajangizni aniqlab, sizga mos bosqichni tanlaydi.'],
      },
      fDaily: 'Har kuni', fDailyVal: (m) => (m === '60' ? '1 soat' : `${m} daqiqa`),
      fExam: 'Imtihongacha', fExamVal: (mo) => (mo <= 0 ? 'shu oy' : `~${mo} oy`), fNoExam: 'Belgilanmagan',
      fGoal: 'Asosiy maqsad',
      rNext: (c) => `Keyingi qadam: Asri ochilganda siz bilan ${c} orqali bog‘lanamiz.`,
      rPhone: 'telefon', rTelegram: 'Telegram',
      rAgain: 'Boshqa odamni ro‘yxatdan o‘tkazish',
    },

    en: {
      docTitle: 'Asri — Welcome',
      stepOf: (n, total) => `Step ${n} of ${total}`,
      next: 'Continue',
      back: 'Back',
      submit: 'See my result',
      sending: 'Sending…',
      optional: 'optional',
      foot: '© Asri · Learn Arabic the modern way',
      loopTitle: 'How Asri teaches',
      loopSteps: ['Learn', 'Try', 'Check', 'Fix', 'Review'],
      loopText: 'Every lesson uses these 5 steps. Your answers help us build your personal plan.',

      s1: { eyebrow: 'Welcome', title: 'Assalamu alaykum! Let’s get to know you', sub: 'Answer a few questions and we will build a personal study plan for you. It takes about 2 minutes.' },
      firstName: 'First name', firstNamePh: 'For example: Aziza',
      lastName: 'Last name', lastNamePh: 'For example: Karimova',

      s2: { eyebrow: 'About you', title: 'Tell us about yourself', sub: 'So we can contact you and fit the plan to you.' },
      ageGroup: 'Your age',
      ageOpts: { under14: 'Under 14', '14-17': '14–17', '18-24': '18–24', '25-34': '25–34', '35plus': '35+' },
      under14: 'If you are under 14, please fill this in with a parent.',
      city: 'City or region', cityPh: 'For example: Tashkent',
      phone: 'Phone number', phonePh: '+998 90 123 45 67',
      telegram: 'Telegram', telegramPh: '@username',
      contactHint: 'Write at least one: phone or Telegram.',

      s3: { eyebrow: 'Your level now', title: 'How is your Arabic now?', sub: 'There are no wrong answers. Just be honest — your plan depends on it.' },
      readArabic: 'Can you read Arabic?',
      readOpts: {
        no: ['No', 'I can’t read it at all', 'أ ب ت'],
        letters: ['A little', 'I know some letters', 'بَ'],
        harakat: ['Yes, with vowel marks', 'I read text with harakat', 'كِتَابٌ'],
        fluent: ['Yes, without them too', 'I read normal text', 'كتاب'],
      },
      level: 'What level do you think you are?',
      levelOpts: { A0: 'A0 · from zero', A1: 'A1', A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1', unknown: 'I don’t know' },
      levelHint: 'A1 — simple words · A2 — everyday topics · B1 — I can speak on my own · B2 — fluent · C1 — very good',
      studiedBefore: 'Where did you study before?',
      studiedOpts: { never: 'Nowhere', school: 'At school', madrasa: 'At a madrasa', course: 'At a course', tutor: 'With a tutor', self: 'By myself' },

      s4: { eyebrow: 'Your goal', title: 'What is your goal?', sub: 'You can choose more than one.' },
      goals: 'Why do you want to learn Arabic?',
      goalOpts: { exam: 'Certificate (CEFR)', university: 'University entrance', quran: 'Reading the Quran', speaking: 'Speaking', work: 'For work', travel: 'Travel', other: 'Other' },
      exam: 'Do you plan to take an exam?',
      examOpts: { national: 'National certificate (CEFR)', university: 'University exam', international: 'International exam', notsure: 'Not sure yet', none: 'No' },
      targetLevel: 'Which level do you want?',
      targetOpts: { A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1', notsure: 'Not sure' },
      examMonth: 'When is the exam?', examMonthHint: 'Choose the month (about).',

      s5: { eyebrow: 'Last step', title: 'Last questions', sub: 'We fit the plan to your day.' },
      dailyMinutes: 'How much time can you study each day?',
      minOpts: { 10: '10 minutes', 20: '20 minutes', 30: '30 minutes', 60: '1 hour' },
      uiLanguage: 'Which language for the platform?',
      uiOpts: { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' },
      source: 'How did you hear about Asri?',
      sourceOpts: { instagram: 'Instagram', telegram: 'Telegram', tiktok: 'TikTok', youtube: 'YouTube', friend: 'From a friend', academy: 'From the Academy', other: 'Other' },
      note: 'Anything else you want to tell us?', notePh: 'For example: Listening is hard for me',
      consent: 'I agree that the Asri team saves my answers and contacts me.',

      errRequired: 'Please fill this in.',
      errChoose: 'Please choose one.',
      errChooseMany: 'Choose at least one.',
      errContact: 'Write your phone or Telegram.',
      errPhone: 'This phone number looks wrong.',
      errConsent: 'Please agree to continue.',
      errNetwork: 'Could not send. Check your internet and try again.',
      errTooMany: 'Too many tries. Please wait a little and try again.',

      rEyebrow: 'Your plan',
      rTitle: (n) => `Thank you, ${n}!`,
      rSub: 'Your answers are saved. Here is where you start:',
      stage: {
        letters: ['Stage 1 · Foundation', 'Letters and sounds', 'First you learn to read Arabic: 28 letters, their shapes and sounds. Then words and sentences.'],
        reading: ['Stage 1 · Foundation', 'Reading', 'You start with long vowels, sukun, shadda and reading short sentences.'],
        a1: ['Stage 1 · Foundation', 'Level A1', '500 key words and simple sentences. Then A2 and exam preparation.'],
        exam: ['Stage 2 · Exam Prep', 'Exam preparation', 'You start with a short diagnostic test, a daily plan, mock exams and AI checks.'],
        test: ['First step', 'Level test', 'First you take a 10–15 minute test. Asri finds your level and picks the right stage for you.'],
      },
      fDaily: 'Every day', fDailyVal: (m) => (m === '60' ? '1 hour' : `${m} minutes`),
      fExam: 'Until the exam', fExamVal: (mo) => (mo <= 0 ? 'this month' : `~${mo} months`), fNoExam: 'Not set',
      fGoal: 'Main goal',
      rNext: (c) => `Next step: when Asri opens, we will contact you by ${c}.`,
      rPhone: 'phone', rTelegram: 'Telegram',
      rAgain: 'Register another person',
    },
  };

  // ---------- State ----------
  const STORE_KEY = 'asri-welcome-draft';
  const TOTAL = 5;
  let lang = 'uz';
  let step = 1;
  let result = null;
  let sending = false;
  let errors = {};
  let formError = '';
  const data = {
    firstName: '', lastName: '', ageGroup: '', city: '', phone: '', telegram: '',
    readArabic: '', level: '', studiedBefore: '',
    goals: [], exam: '', targetLevel: '', examMonth: '',
    dailyMinutes: '', uiLanguage: '', source: '', note: '', consent: false,
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (saved && saved.data) {
      Object.assign(data, saved.data);
      if (saved.lang && T[saved.lang]) lang = saved.lang;
      if (saved.step >= 1 && saved.step <= TOTAL) step = saved.step;
    }
  } catch (_) { /* storage blocked — start fresh */ }

  function persist() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ data, lang, step })); } catch (_) { /* ignore */ }
  }
  function clearDraft() {
    try { localStorage.removeItem(STORE_KEY); } catch (_) { /* ignore */ }
  }

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const t = () => T[lang];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function errHtml(key) {
    return errors[key] ? `<p class="err" id="err-${key}">${esc(errors[key])}</p>` : '';
  }

  function textField(key, type = 'text', opts = {}) {
    const L = t();
    return `
      <div class="field ${errors[key] ? 'invalid' : ''}">
        <label class="lbl" for="f-${key}">${esc(L[key])}${opts.optional ? ` <span class="opt">(${esc(L.optional)})</span>` : ''}</label>
        <input id="f-${key}" name="${key}" type="${type}" value="${esc(data[key])}"
          placeholder="${esc(L[key + 'Ph'] || '')}" autocomplete="${opts.ac || 'off'}"
          ${opts.inputmode ? `inputmode="${opts.inputmode}"` : ''} maxlength="${opts.max || 60}"
          ${errors[key] ? `aria-invalid="true" aria-describedby="err-${key}"` : ''}>
        ${errHtml(key)}
      </div>`;
  }

  function chips(key, options, multi = false, opts = {}) {
    const L = t();
    const type = multi ? 'checkbox' : 'radio';
    const items = Object.entries(options).map(([val, label]) => {
      const checked = multi ? data[key].includes(val) : data[key] === val;
      return `<label class="chip"><input type="${type}" name="${key}" value="${esc(val)}" ${checked ? 'checked' : ''}><span>${esc(label)}</span></label>`;
    }).join('');
    return `
      <fieldset class="field ${errors[key] ? 'invalid' : ''}" ${opts.id ? `id="${opts.id}"` : ''}>
        <legend>${esc(L[key])}${opts.optional ? ` <span class="opt">(${esc(L.optional)})</span>` : ''}</legend>
        <div class="chips">${items}</div>
        ${opts.hint ? `<p class="hint">${esc(opts.hint)}</p>` : ''}
        ${errHtml(key)}
      </fieldset>`;
  }

  function header(s) {
    return `<p class="eyebrow">${esc(s.eyebrow)}</p><h1>${esc(s.title)}</h1><p class="sub">${esc(s.sub)}</p>`;
  }

  // ---------- Steps ----------
  function renderStep() {
    const L = t();
    let body = '';
    if (step === 1) {
      body = header(L.s1) + `
        <div class="fields"><div class="row">
          ${textField('firstName', 'text', { ac: 'given-name' })}
          ${textField('lastName', 'text', { ac: 'family-name' })}
        </div></div>`;
    } else if (step === 2) {
      body = header(L.s2) + `
        <div class="fields">
          ${chips('ageGroup', L.ageOpts)}
          ${data.ageGroup === 'under14' ? `<p class="note-box">${esc(L.under14)}</p>` : ''}
          ${textField('city', 'text', { optional: true, ac: 'address-level2', max: 80 })}
          <div>
            <div class="row">
              ${textField('phone', 'tel', { ac: 'tel', inputmode: 'tel', max: 30 })}
              ${textField('telegram', 'text', { max: 40 })}
            </div>
            <p class="hint" style="margin-top:8px">${esc(L.contactHint)}</p>
            ${errHtml('contact')}
          </div>
        </div>`;
    } else if (step === 3) {
      const cards = Object.entries(L.readOpts).map(([val, [title, desc, ar]]) => `
        <label class="ocard"><input type="radio" name="readArabic" value="${val}" ${data.readArabic === val ? 'checked' : ''}>
          <span><span class="ar" lang="ar">${esc(ar)}</span><span><b>${esc(title)}</b><small>${esc(desc)}</small></span></span>
        </label>`).join('');
      body = header(L.s3) + `
        <div class="fields">
          <fieldset class="field ${errors.readArabic ? 'invalid' : ''}">
            <legend>${esc(L.readArabic)}</legend>
            <div class="cards">${cards}</div>
            ${errHtml('readArabic')}
          </fieldset>
          ${chips('level', L.levelOpts, false, { hint: L.levelHint })}
          ${chips('studiedBefore', L.studiedOpts, false, { optional: true })}
        </div>`;
    } else if (step === 4) {
      const hasExam = ['national', 'university', 'international'].includes(data.exam);
      body = header(L.s4) + `
        <div class="fields">
          ${chips('goals', L.goalOpts, true)}
          ${chips('exam', L.examOpts, false, { optional: true })}
          ${hasExam ? chips('targetLevel', L.targetOpts, false, { optional: true }) : ''}
          ${hasExam ? `
            <div class="field">
              <label class="lbl" for="f-examMonth">${esc(L.examMonth)} <span class="opt">(${esc(L.optional)})</span></label>
              <input id="f-examMonth" name="examMonth" type="month" value="${esc(data.examMonth)}" min="${thisMonth()}">
              <p class="hint">${esc(L.examMonthHint)}</p>
            </div>` : ''}
        </div>`;
    } else if (step === 5) {
      body = header(L.s5) + `
        <div class="fields">
          ${chips('dailyMinutes', L.minOpts)}
          ${chips('uiLanguage', L.uiOpts, false, { optional: true })}
          ${chips('source', L.sourceOpts, false, { optional: true })}
          <div class="field">
            <label class="lbl" for="f-note">${esc(L.note)} <span class="opt">(${esc(L.optional)})</span></label>
            <textarea id="f-note" name="note" maxlength="500" placeholder="${esc(L.notePh)}">${esc(data.note)}</textarea>
          </div>
          <div class="field ${errors.consent ? 'invalid' : ''}">
            <label class="check"><input type="checkbox" name="consent" id="f-consent" ${data.consent ? 'checked' : ''}><span>${esc(L.consent)}</span></label>
            ${errHtml('consent')}
          </div>
        </div>`;
    }

    const last = step === TOTAL;
    return `
      <form id="form" novalidate class="fade-in">
        ${body}
        ${formError ? `<p class="form-err" role="alert">${esc(formError)}</p>` : ''}
        <div class="actions">
          ${step > 1 ? `<button type="button" class="btn btn-ghost" id="back">${esc(L.back)}</button>` : ''}
          <button type="submit" class="btn btn-primary" ${sending ? 'disabled' : ''}>${esc(sending ? L.sending : last ? L.submit : L.next)}</button>
        </div>
      </form>`;
  }

  function thisMonth() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }
  function monthsUntil(ym) {
    if (!ym) return null;
    const [y, m] = ym.split('-').map(Number);
    const now = new Date();
    return (y - now.getFullYear()) * 12 + (m - 1 - now.getMonth());
  }

  function renderResult() {
    const L = t();
    const st = L.stage[result.start.step] || L.stage.test;
    const months = monthsUntil(data.examMonth);
    const firstGoal = data.goals[0];
    const contact = data.telegram ? L.rTelegram : L.rPhone;
    return `
      <div class="fade-in">
        <p class="eyebrow">${esc(L.rEyebrow)}</p>
        <h1>${esc(L.rTitle(data.firstName))}</h1>
        <p class="sub">${esc(L.rSub)}</p>
        <div class="result-stage">
          <span class="stage-tag">${esc(st[0])}</span>
          <h2>${esc(st[1])}</h2>
          <p>${esc(st[2])}</p>
        </div>
        <dl class="facts">
          <div class="fact"><dt>${esc(L.fDaily)}</dt><dd>${esc(L.fDailyVal(data.dailyMinutes))}</dd></div>
          <div class="fact"><dt>${esc(L.fExam)}</dt><dd>${esc(months === null ? L.fNoExam : L.fExamVal(months))}</dd></div>
          <div class="fact"><dt>${esc(L.fGoal)}</dt><dd>${esc(firstGoal ? L.goalOpts[firstGoal] : '—')}</dd></div>
        </dl>
        <p class="next">${esc(L.rNext(contact))}</p>
        <div class="actions"><button type="button" class="btn btn-ghost" id="again">${esc(L.rAgain)}</button></div>
      </div>`;
  }

  function renderLoop() {
    const L = t();
    $('#loop').innerHTML = `
      <h3>${esc(L.loopTitle)}</h3>
      <ol>${L.loopSteps.map((s, i) => `<li><span class="n">${i + 1}</span>${esc(s)}</li>`).join('')}</ol>
      <p>${esc(L.loopText)}</p>`;
  }

  function render(focusFirst) {
    const L = t();
    document.documentElement.lang = lang;
    document.title = L.docTitle;
    document.querySelectorAll('.lang-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#footText').textContent = L.foot;

    const shownStep = result ? TOTAL : step;
    $('#progressFill').style.width = `${(result ? 1 : (shownStep - 1) / TOTAL) * 100}%`;
    $('#progressLabel').textContent = result ? '✓' : L.stepOf(step, TOTAL);
    $('#progress').hidden = false;

    $('#card').innerHTML = result ? renderResult() : renderStep();
    renderLoop();
    bind();
    if (focusFirst) {
      const firstInvalid = $('.invalid input, .invalid textarea', $('#card'));
      const target = firstInvalid || $('h1', $('#card'));
      if (target) { if (target.tagName === 'H1') target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: false }); }
    }
  }

  // ---------- Events ----------
  function readForm() {
    const form = $('#form');
    if (!form) return;
    ['firstName', 'lastName', 'city', 'phone', 'telegram', 'examMonth', 'note'].forEach((k) => {
      const el = form.elements[k];
      if (el) data[k] = el.value;
    });
    ['ageGroup', 'readArabic', 'level', 'studiedBefore', 'exam', 'targetLevel', 'dailyMinutes', 'uiLanguage', 'source'].forEach((k) => {
      const el = form.querySelector(`input[name="${k}"]:checked`);
      if (form.querySelector(`input[name="${k}"]`)) data[k] = el ? el.value : '';
    });
    if (form.querySelector('input[name="goals"]')) {
      data.goals = Array.from(form.querySelectorAll('input[name="goals"]:checked')).map((i) => i.value);
    }
    const c = form.elements.consent;
    if (c) data.consent = c.checked;
    if (!['national', 'university', 'international'].includes(data.exam)) { data.targetLevel = ''; data.examMonth = ''; }
  }

  function validateStep() {
    const L = t();
    const e = {};
    if (step === 1) {
      if (data.firstName.trim().length < 2) e.firstName = L.errRequired;
      if (data.lastName.trim().length < 2) e.lastName = L.errRequired;
    } else if (step === 2) {
      if (!data.ageGroup) e.ageGroup = L.errChoose;
      if (!data.phone.trim() && !data.telegram.trim()) e.contact = L.errContact;
      if (data.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(data.phone.trim())) e.phone = L.errPhone;
    } else if (step === 3) {
      if (!data.readArabic) e.readArabic = L.errChoose;
      if (!data.level) e.level = L.errChoose;
    } else if (step === 4) {
      if (data.goals.length === 0) e.goals = L.errChooseMany;
    } else if (step === 5) {
      if (!data.dailyMinutes) e.dailyMinutes = L.errChoose;
      if (!data.consent) e.consent = L.errConsent;
    }
    errors = e;
    return Object.keys(e).length === 0;
  }

  async function submit() {
    const L = t();
    sending = true; formError = ''; render();
    try {
      const payload = { ...data };
      if (!payload.uiLanguage) payload.uiLanguage = lang;
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 429) throw new Error(L.errTooMany);
      if (!res.ok || !json.ok) throw new Error(L.errNetwork);
      clearDraft();
      window.location.assign(`/plan/${json.id}`); // keep the "Sending…" button until the plan page opens
    } catch (err) {
      formError = err.message || L.errNetwork;
      sending = false;
      render(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function bind() {
    const form = $('#form');
    if (form) {
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        if (sending) return;
        readForm();
        if (!validateStep()) { render(true); return; }
        formError = '';
        if (step < TOTAL) { step += 1; persist(); render(true); window.scrollTo({ top: 0, behavior: 'smooth' }); }
        else submit();
      });
      // re-render when a choice changes what is shown (age note, exam details)
      form.addEventListener('change', (ev) => {
        readForm();
        persist();
        if (['ageGroup', 'exam'].includes(ev.target.name)) render();
        if (errors[ev.target.name]) { delete errors[ev.target.name]; }
      });
      form.addEventListener('input', () => { readForm(); persist(); });
      const back = $('#back');
      if (back) back.addEventListener('click', () => { readForm(); errors = {}; formError = ''; step -= 1; persist(); render(true); });
    }
    const again = $('#again');
    if (again) {
      again.addEventListener('click', () => {
        Object.keys(data).forEach((k) => { data[k] = Array.isArray(data[k]) ? [] : typeof data[k] === 'boolean' ? false : ''; });
        result = null; step = 1; errors = {}; formError = '';
        render(true);
      });
    }
  }

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => {
      readForm();
      lang = b.dataset.lang;
      errors = {}; formError = '';
      persist();
      render();
    });
  });

  render();
})();
