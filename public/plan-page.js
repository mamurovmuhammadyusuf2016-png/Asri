/* Asri — personal plan page */
(function () {
  'use strict';

  const T = {
    uz: {
      title: 'Asri — Reja',
      makingEyebrow: 'Rejangiz tayyorlanmoqda',
      makingTitle: (n) => `${n}, rejangizni tuzyapmiz`,
      makingSub: 'Asri javoblaringizni o‘qib, siz uchun shaxsiy reja tuzmoqda. Bu 30–60 soniya oladi — sahifani yopmang.',
      makingSteps: ['Javoblaringizni o‘qiyapmiz', 'Boshlanish nuqtasini tanlayapmiz', 'Bosqichlarni rejalashtiryapmiz', 'Birinchi haftani tuzyapmiz'],
      readyEyebrow: 'Sizning shaxsiy rejangiz',
      readyTitle: (n) => `${n}, rejangiz tayyor`,
      startTag: 'Siz shu yerdan boshlaysiz',
      fDaily: 'Har kuni', fDailyVal: (m) => (String(m) === '60' ? '1 soat' : `${m} daqiqa`),
      fExam: 'Imtihongacha', fExamVal: (mo) => (mo <= 0 ? 'shu oy' : `~${mo} oy`), fNoExam: 'Belgilanmagan',
      fMade: 'Rejani tuzgan', madeAi: 'Asri AI', madeRules: 'Asri usuli',
      phases: 'Yo‘l xaritasi', weeksLabel: (w) => `${w}-hafta`,
      weekOne: 'Birinchi hafta', total: (m) => `${m} daq`,
      steps: { learn: 'O‘rgan', try: 'Sinab ko‘r', check: 'Tekshir', fix: 'Tuzat', review: 'Takrorla' },
      tips: 'Siz uchun maslahatlar',
      saveTitle: 'Bu sahifani saqlab qo‘ying',
      saveText: 'Rejangiz doim shu havolada turadi.',
      copy: 'Havolani nusxalash', copied: 'Nusxalandi',
      notFound: 'Reja topilmadi. Havolani tekshiring yoki formani qayta to‘ldiring.',
      toForm: 'Formaga qaytish',
      slow: 'Biroz ko‘proq vaqt ketyapti… Sahifani yopmang.',
      error: 'Rejani yuklab bo‘lmadi. Internetni tekshirib, sahifani yangilang.',
      retry: 'Qayta urinish',
      foot: '© Asri · Arab tilini zamonaviy usulda o‘rganing',
    },
    en: {
      title: 'Asri — Plan',
      makingEyebrow: 'Making your plan',
      makingTitle: (n) => `${n}, we are making your plan`,
      makingSub: 'Asri is reading your answers and building a personal plan for you. It takes 30–60 seconds — please keep this page open.',
      makingSteps: ['Reading your answers', 'Choosing your starting point', 'Planning the stages', 'Building your first week'],
      readyEyebrow: 'Your personal plan',
      readyTitle: (n) => `${n}, your plan is ready`,
      startTag: 'You start here',
      fDaily: 'Every day', fDailyVal: (m) => (String(m) === '60' ? '1 hour' : `${m} minutes`),
      fExam: 'Until the exam', fExamVal: (mo) => (mo <= 0 ? 'this month' : `~${mo} months`), fNoExam: 'Not set',
      fMade: 'Made by', madeAi: 'Asri AI', madeRules: 'Asri Method',
      phases: 'Your roadmap', weeksLabel: (w) => `Week ${w}`,
      weekOne: 'Your first week', total: (m) => `${m} min`,
      steps: { learn: 'Learn', try: 'Try', check: 'Check', fix: 'Fix', review: 'Review' },
      tips: 'Tips for you',
      saveTitle: 'Save this page',
      saveText: 'Your plan always stays at this link.',
      copy: 'Copy link', copied: 'Copied',
      notFound: 'Plan not found. Check the link or fill in the form again.',
      toForm: 'Back to the form',
      slow: 'This is taking a little longer… Please keep the page open.',
      error: 'Could not load the plan. Check your internet and refresh the page.',
      retry: 'Try again',
      foot: '© Asri · Learn Arabic the modern way',
    },
    ru: {
      title: 'Asri — План',
      makingEyebrow: 'Готовим ваш план',
      makingTitle: (n) => `${n}, мы составляем ваш план`,
      makingSub: 'Asri читает ваши ответы и составляет личный план. Это займёт 30–60 секунд — не закрывайте страницу.',
      makingSteps: ['Читаем ваши ответы', 'Выбираем точку старта', 'Планируем этапы', 'Составляем первую неделю'],
      readyEyebrow: 'Ваш личный план',
      readyTitle: (n) => `${n}, ваш план готов`,
      startTag: 'Вы начинаете отсюда',
      fDaily: 'Каждый день', fDailyVal: (m) => (String(m) === '60' ? '1 час' : `${m} минут`),
      fExam: 'До экзамена', fExamVal: (mo) => (mo <= 0 ? 'в этом месяце' : `~${mo} мес.`), fNoExam: 'Не указано',
      fMade: 'Составил', madeAi: 'Asri AI', madeRules: 'Метод Asri',
      phases: 'Дорожная карта', weeksLabel: (w) => `Неделя ${w}`,
      weekOne: 'Первая неделя', total: (m) => `${m} мин`,
      steps: { learn: 'Учи', try: 'Попробуй', check: 'Проверь', fix: 'Исправь', review: 'Повтори' },
      tips: 'Советы для вас',
      saveTitle: 'Сохраните эту страницу',
      saveText: 'Ваш план всегда будет по этой ссылке.',
      copy: 'Скопировать ссылку', copied: 'Скопировано',
      notFound: 'План не найден. Проверьте ссылку или заполните форму снова.',
      toForm: 'Вернуться к форме',
      slow: 'Это занимает чуть больше времени… Не закрывайте страницу.',
      error: 'Не удалось загрузить план. Проверьте интернет и обновите страницу.',
      retry: 'Попробовать снова',
      foot: '© Asri · Арабский язык по-современному',
    },
  };

  const main = document.getElementById('main');
  const id = (location.pathname.split('/').pop() || '').trim();
  let L = T.uz;
  let tries = 0;
  let stepTimer = null;

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function monthsUntil(ym) {
    if (!/^\d{4}-\d{2}$/.test(ym || '')) return null;
    const [y, m] = ym.split('-').map(Number);
    const now = new Date();
    return (y - now.getFullYear()) * 12 + (m - 1 - now.getMonth());
  }

  function setLang(lang) {
    L = T[lang] || T.uz;
    document.documentElement.lang = T[lang] ? lang : 'uz';
    document.title = L.title;
    document.getElementById('footText').textContent = L.foot;
  }

  function renderMaking(student, slow) {
    const name = student ? student.firstName : '';
    main.innerHTML = `
      <section class="card fade-in">
        <p class="eyebrow">${esc(L.makingEyebrow)}</p>
        <h1>${esc(L.makingTitle(name))}</h1>
        <p class="sub">${esc(L.makingSub)}</p>
        <ol class="making" id="making">
          ${L.makingSteps.map((s, i) => `<li data-i="${i}"><span class="dot" aria-hidden="true"></span>${esc(s)}</li>`).join('')}
        </ol>
        ${slow ? `<p class="hint" style="margin-top:16px">${esc(L.slow)}</p>` : ''}
      </section>`;
    let i = 0;
    const items = main.querySelectorAll('#making li');
    const tick = () => {
      items.forEach((li, j) => { li.classList.toggle('done', j < i); li.classList.toggle('now', j === i); });
      i = Math.min(i + 1, items.length - 1);
    };
    tick();
    clearInterval(stepTimer);
    stepTimer = setInterval(tick, 6000);
  }

  function renderMessage(text, withForm, withRetry) {
    clearInterval(stepTimer);
    main.innerHTML = `
      <section class="card fade-in">
        <p class="sub" style="margin:0 0 20px">${esc(text)}</p>
        <div class="actions" style="margin-top:0;justify-content:flex-start">
          ${withRetry ? `<button class="btn btn-primary" style="margin-left:0" id="retry">${esc(L.retry)}</button>` : ''}
          ${withForm ? `<a class="btn btn-ghost" href="/">${esc(L.toForm)}</a>` : ''}
        </div>
      </section>`;
    const r = document.getElementById('retry');
    if (r) r.addEventListener('click', () => { tries = 0; load(); });
  }

  function renderPlan(data) {
    clearInterval(stepTimer);
    const p = data.plan;
    const s = data.student;
    const months = monthsUntil(s.examMonth);
    const link = location.origin + location.pathname;

    const phases = (p.phases || []).map((ph, i) => `
      <li class="phase ${i === 0 ? 'phase-now' : ''}">
        <span class="phase-weeks">${esc(L.weeksLabel(ph.weeks))}</span>
        <div class="phase-body">
          <h3>${esc(ph.name)}</h3>
          <p>${esc(ph.goal)}</p>
          <ul class="topics">${(ph.topics || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
      </li>`).join('');

    const days = (p.weekOne || []).map((d) => {
      const total = (d.tasks || []).reduce((a, t) => a + (Number(t.minutes) || 0), 0);
      return `
        <article class="day">
          <header><span class="day-name">${esc(d.day)}</span><span class="day-total">${esc(L.total(total))}</span></header>
          <h3>${esc(d.focus)}</h3>
          <ul class="tasks">
            ${(d.tasks || []).map((t) => `
              <li>
                <span class="step step-${esc(t.step)}">${esc(L.steps[t.step] || t.step)}</span>
                <span class="task-title">${esc(t.title)}</span>
                <span class="task-min">${esc(t.minutes)}′</span>
              </li>`).join('')}
          </ul>
        </article>`;
    }).join('');

    main.innerHTML = `
      <section class="card fade-in">
        <p class="eyebrow">${esc(L.readyEyebrow)}</p>
        <h1>${esc(L.readyTitle(s.firstName))}</h1>
        <p class="sub">${esc(p.summary)}</p>
        <div class="result-stage">
          <span class="stage-tag">${esc(L.startTag)}</span>
          <h2>${esc(p.startPoint && p.startPoint.title)}</h2>
          <p>${esc(p.startPoint && p.startPoint.why)}</p>
        </div>
        <dl class="facts" style="margin-bottom:0">
          <div class="fact"><dt>${esc(L.fDaily)}</dt><dd>${esc(L.fDailyVal(s.dailyMinutes))}</dd></div>
          <div class="fact"><dt>${esc(L.fExam)}</dt><dd>${esc(months === null ? L.fNoExam : L.fExamVal(months))}</dd></div>
          <div class="fact"><dt>${esc(L.fMade)}</dt><dd>${esc(data.source === 'ai' ? L.madeAi : L.madeRules)}</dd></div>
        </dl>
      </section>

      <section class="card">
        <h2 class="sec-title">${esc(L.phases)}</h2>
        <ol class="phases">${phases}</ol>
      </section>

      <section class="card">
        <h2 class="sec-title">${esc(L.weekOne)}</h2>
        <div class="legend">${Object.keys(L.steps).map((k) => `<span class="step step-${k}">${esc(L.steps[k])}</span>`).join('')}</div>
        <div class="days">${days}</div>
      </section>

      <section class="card">
        <h2 class="sec-title">${esc(L.tips)}</h2>
        <ul class="tips">${(p.tips || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      </section>

      <section class="loop save">
        <h3>${esc(L.saveTitle)}</h3>
        <p>${esc(L.saveText)}</p>
        <div class="copy-row">
          <input type="text" id="planLink" readonly value="${esc(link)}" aria-label="${esc(L.saveTitle)}">
          <button type="button" class="btn btn-ghost" id="copyBtn">${esc(L.copy)}</button>
        </div>
      </section>`;

    const btn = document.getElementById('copyBtn');
    const input = document.getElementById('planLink');
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(link); btn.textContent = L.copied; }
      catch (_) { input.select(); }
    });
  }

  async function load() {
    if (!/^[0-9a-f-]{36}$/.test(id)) { renderMessage(T.uz.notFound + ' / ' + T.en.notFound, true); return; }
    try {
      const res = await fetch(`/api/plans/${id}`, { cache: 'no-store' });
      if (res.status === 404) { renderMessage(L.notFound, true); return; }
      const data = await res.json();
      if (!data.ok) throw new Error('bad');
      setLang(data.student && data.student.language);
      if (data.status === 'ready' && data.plan) { renderPlan(data); return; }
      tries += 1;
      if (tries === 1 || !document.getElementById('making')) renderMaking(data.student, false);
      if (tries === 30) renderMaking(data.student, true);
      setTimeout(load, tries < 60 ? 3000 : 8000);
    } catch (_) {
      renderMessage(L.error, false, true);
    }
  }

  load();
})();
