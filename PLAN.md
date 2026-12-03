# Asri — Master Plan (Product, Build & Launch)

> **Asri** (`عصري` — "modern") is a serious, clean AI platform that teaches Arabic from zero and prepares students for Arabic exams (starting with the Uzbekistan National Certificate / CEFR Arabic), with clear explanations in Uzbek.
>
> This is the **new unified plan**. It combines our product pivot ([`docs/PRODUCT_VISION.md`](./docs/PRODUCT_VISION.md)), teaching system ([`docs/TEACHING_METHOD.md`](./docs/TEACHING_METHOD.md)), market research ([`docs/GOPREP_ANALYSIS.md`](./docs/GOPREP_ANALYSIS.md)), brand identity ([`docs/LOGO.md`](./docs/LOGO.md)), and what is already built in this repository. Where older notes in [`docs/PLAN.md`](./docs/PLAN.md) mention game elements (XP, leagues, 1v1 battles), **this plan replaces them**: Asri is a focused study and exam-prep tool, not a game.

---

## 1. Where We Are Today (Already Built)

The repository already has a working **v0.1 Welcome & Personal Plan app** built with Node.js, Express, PostgreSQL, and AI plan generation:

- **Welcome & Intake Flow** ([`public/index.html`](./public/index.html), [`public/app.js`](./public/app.js)):
  - 5-step onboarding form in Uzbek and English (`uz` / `en`), responsive mobile-first design with light & dark mode ([`public/styles.css`](./public/styles.css)).
  - Collects student profile, Arabic reading ability (`no`, `letters`, `harakat`, `fluent`), self-level (`A0`–`C1` or `unknown`), goals, target exam & date, daily study minutes, and parent/consent confirmation.
  - Automatically routes each student to their starting point (`Stage 1: letters / reading / a1`, `Stage 0: test`, or `Stage 2: exam`).
- **AI Personal Study Plan Engine** ([`plan.js`](./plan.js)):
  - Generates a structured 7-day starter week and multi-phase roadmap (`PlanSchema` via `zod`) aligned with the **Asri Method** and **5-step Asri Loop**.
  - Supports **Gemini** (`GEMINI_API_KEY`, `GEMINI_MODELS`) and **Claude** (`ANTHROPIC_API_KEY`), with a deterministic **rule-based fallback** so every student always gets a plan.
  - Enforces strict Uzbek Latin-script formatting (`siz`, no mixed Arabic/Latin words, full harakat on Arabic examples).
- **Personal Plan Page** ([`public/plan.html`](./public/plan.html), [`public/plan-page.js`](./public/plan-page.js)):
  - Shareable `/plan/:id` link displaying the roadmap, daily tasks with time & loop tags, tips, and copy-link flow in `uz`, `en`, and `ru`.
- **Backend, Storage & Admin** ([`server.js`](./server.js), [`Dockerfile`](./Dockerfile)):
  - PostgreSQL (`Neon` / `DATABASE_URL`) persistence for `applications` and `plans`, with in-memory test mode fallback.
  - Protected `/admin` dashboard, `/admin.csv` export, plan regeneration, and internal `teacherNote` visibility for the Asri team.
- **Brand Identity** ([`docs/LOGO.md`](./docs/LOGO.md)):
  - Chosen logo assets in [`public/`](./public/) and [`docs/brand/`](./docs/brand/), deep green (`#0F5C4D`) + gold (`#C9A227`), `Manrope` + `Noto Naskh Arabic`.

---

## 2. Core Product & Teaching Model

Asri serves **two connected stages** so students who cannot read Arabic yet can grow all the way to passing CEFR exams:

```text
STAGE 1: FOUNDATION (Teach Arabic)        STAGE 2: EXAM PREP (Pass the Exam)
Letters → Reading → A1 → A2       ─────►  Diagnostic → Daily Plan → Practice → AI Check → Fix → Mock Exam
```

### Every lesson follows the 5-step Asri Loop
1. **Learn** (`O‘rgan`): One short idea (1–3 min video or concise explanation in Uzbek).
2. **Try** (`Sinab ko‘r`): The student answers *before* seeing the solution.
3. **Check** (`Tekshir`): Instant scoring and feedback.
4. **Fix** (`Tuzat`): Fix **at most 3 key mistakes** and resubmit (mandatory "fix and send again").
5. **Review** (`Takrorla`): Spaced repetition at **1, 3, 7, 14, and 30 days**.

### Asri's 7 Arabic-Specific Advantages
- **Uzbek Bridge** (*O‘zbekcha ko‘prik*): Start from familiar Arabic-origin Uzbek words (*kitob → كِتَاب*, *ilm → عِلْم*).
- **Root & Pattern** (*Ildizlar*): 3-letter root breakdown so one root unlocks 5–10 words.
- **Harakat Fade** (*Harakatlarni yashirish*): Vowel marks shown early, gradually removed to match real exams.
- **Sound Pairs** (*Tovush juftliklari*): Focused ear + speech drills on pairs like `س/ص`, `ه/ح`, `ك/ق`, `ت/ط`, `ذ/ز/ظ`.
- **Grammar Colors**: Consistent color-coding for verbs, nouns, and endings across videos and texts.
- **Shadowing** (*Soya o‘qish*): Listen and speak alongside native/teacher audio.
- **Tap to Help**: Click any word during practice (disabled in Exam Mode) for meaning, audio, root, and grammar.

---

## 3. Step-by-Step Roadmap

### Phase 0 — Deploy, Validate & Lock Exam Specs (Weeks 1–2)
**Goal:** Turn the existing welcome app into a live data-gathering and validation funnel.
- [ ] Deploy current app (Render + Neon `DATABASE_URL`, `ADMIN_KEY`, `GEMINI_API_KEY` / `ANTHROPIC_API_KEY`).
- [ ] Share onboarding link with **30–50 real students** (partner Academy + social media) and inspect `/admin` & `teacherNote` data.
- [ ] Collect official structure, timing, scoring rubrics, and task types for the **Uzbekistan National Certificate (CEFR Arabic)** from official sources (`uzbmb.uz`) and verify them with Arabic teachers.
- [ ] Confirm Academy partnership terms: content review teachers, voice recording support, student pilot cohort, and data privacy (especially for under-14 learners).
- [ ] Add automated smoke tests for `server.js` and `plan.js` (validation, rule fallback, schema checks).

**Exit criteria:** Live app storing real applications, verified exam blueprint, and 30+ student responses showing real demand and price sensitivity.

---

### Phase 1 — Accounts, Placement Test & Stage 1 Starter (Weeks 3–6)
**Goal:** Let new users actually *start* learning on Asri right after receiving their personal plan.
- [ ] **Authentication & Student Workspace:** Login via Telegram / phone OTP (or magic link) so `/plan/:id` becomes a persistent student dashboard instead of a static page.
- [ ] **Placement / Diagnostic Test (`Stage 0: test`):** 10–15 minute test checking letter recognition, harakat reading, basic vocabulary, and Reading/Listening level so students who choose "unknown" get placed accurately.
- [ ] **Stage 1 — Letters & Reading (First 12 Lessons):**
  - Interactive exercises for the 28 letters, 4 shapes, short/long vowels, sukun, shadda, tanwin, sun/moon letters, and hard sounds.
  - First animated whiteboard-style video lessons (2–3 min, Uzbek narration) embedded directly in step ① (*Learn*), followed immediately by step ② (*Try*).
- [ ] **Free Growth Tools (No Login Required, SEO + Telegram):**
  - On-screen Arabic keyboard
  - Free Arabic level check
  - AI Harakat adder (paste unvoweled Arabic → get harakat)
  - CEFR Arabic exam guide & score calculator

**Exit criteria:** Students complete onboarding → take placement test → finish interactive Lesson 1–12 in Stage 1 without leaving the platform.

---

### Phase 2 — Exam Prep MVP: Reading, Listening, Vocabulary & Payments (Months 2–3)
**Goal:** Deliver core paid value for CEFR Arabic exam candidates.
- [ ] **Original Question Bank & Content Pipeline:**
  - Teacher-authored Reading and Listening passages & questions matching the verified exam format (never copied from third-party exams).
  - Double-review workflow + **"Report a mistake"** button on every item.
- [ ] **Mock Exams (Reading & Listening):**
  - Practice mode (0.75× slow audio, Tap-to-Help, Harakat toggle) vs. **Exam Mode** (strict timer, normal audio played once, no hints).
  - Post-test breakdown with Uzbek explanations of *why the right answer is right and why distractors look tempting*.
- [ ] **Vocabulary Lab & Mistake Notebook:**
  - Spaced-repetition flashcards (1 / 3 / 7 / 14 / 30 days) pulled from studied texts, with audio, harakat toggle, and 3-letter root.
  - Automatic Mistake Notebook (items retire only after 2 correct answers in a row).
- [ ] **Daily Plan Engine v2:** Dynamic daily checklist counting down to the student's exam date, allocating ~40% of study time to the weakest skill.
- [ ] **Local Payments:** Subscription checkout in UZS via **Click / Payme / Uzum** (2 weeks / 1 month / 3 months).

**Exit criteria:** Closed beta with 100–300 students (including Academy students) using daily plans, Reading/Listening mocks, and Vocabulary Lab; first paying subscribers.

---

### Phase 3 — AI Writing, AI Speaking, AI Tutor & Teacher Portal (Months 4–5)
**Goal:** Unlock Asri's highest-value differentiator — fast, strict, Uzbek-language AI grading for Writing and Speaking.
- [ ] **AI Writing Check:**
  - Timed letter/essay workspace with built-in Arabic keyboard.
  - Official-rubric score + **at most 3 prioritized fixes** (meaning → grammar → spelling → style) in simple Uzbek + 1 strength + mandatory **Rewrite & Resubmit** loop before showing a model answer.
- [ ] **AI Speaking Check:**
  - In-browser voice recording with exam prep timer.
  - Speech-to-text + pronunciation scoring focused on hard Arabic sounds (`ع ح ق ض ص ط ظ غ خ`), fluency, and grammar, plus visual articulation tips and side-by-side re-record comparison.
- [ ] **24/7 AI Tutor (Hint Ladder):**
  - Guides with a 3-step ladder (*Question → Hint → Full explanation in Uzbek*), never giving the answer on the first turn.
- [ ] **AI Quality & Calibration:**
  - Human Arabic teachers audit ~10% of AI Writing/Speaking grades during launch months to calibrate strictness and accuracy.
- [ ] **Academy / Teacher Portal:**
  - Organization invite links/QR codes, group roster, weekly student progress view, and homework assignment tied to the daily plan.

**Exit criteria:** Full 4-skill mock exams live; AI grading calibrated against human teacher scores.

---

### Phase 4 — Telegram Mini App, Localization & Scale (Month 6+)
**Goal:** Maximize daily retention and expand across Uzbekistan and Central Asia.
- [ ] **Telegram Bot & Mini App:** Daily 20-minute study reminders, 1-tap vocabulary review, and weekly progress reports sent directly in Telegram.
- [ ] **Full Multi-Language UI:** Complete Russian (`ru`) and English (`en`) platform localization alongside Uzbek (`uz`).
- [ ] **More Exams & Full Stage 1 (A1–A2):** University entrance Arabic tests, international Arabic prep, and complete 60-lesson Stage 1 path.
- [ ] **Score / Money-Back Guarantee:** Launch conditional guarantee *only after* 6+ months of verified exam outcomes confirm AI prediction accuracy.

---

## 4. Architecture & Technical Direction

Keep the architecture simple, fast, and aligned with what is already running:

| Layer | Current / Next Choice | Notes |
|---|---|---|
| **Backend & API** | Node.js 20 + Express (`server.js`) | Clean modular routes; expand into `/api/auth`, `/api/lessons`, `/api/mocks`, `/api/ai`, `/api/billing` (or migrate frontend to Next.js when multi-page dashboard complexity justifies it). |
| **Database** | PostgreSQL (Neon) via `pg` | Add migrations for `users`, `lessons`, `questions`, `attempts`, `vocab_cards`, `subscriptions`, `organizations`. |
| **AI Grading & Tutor** | Gemini / Claude + Speech-to-Text | Strict `zod` structured outputs (`plan.js` pattern) for rubrics, 3-fix limits, and Hint Ladder responses. |
| **Arabic Rendering** | `Noto Naskh Arabic`, RTL/BiDi isolation, Harakat stripper/toggler | Always validate Arabic text and prevent mixed Arabic/Latin tokens. |
| **Audio & Video** | Object storage (S3/R2) + CDN | Native/teacher recordings for Stage 1 sounds & Listening mocks; 0.75× playback in practice mode. |
| **Payments & Growth** | Click, Payme, Uzum + Telegram Bot API | UZS pricing; Telegram for retention loops. |

---

## 5. Monetization & Partnerships

| Tier | Access |
|---|---|
| **Free** | Onboarding + personal study plan, placement test, free SEO tools, first Stage 1 alphabet lessons, limited daily sample practice |
| **Pro / Exam Prep** | 2-week, 1-month, and 3-month plans (UZS via Click / Payme / Uzum): unlimited daily plan, full Reading/Listening/Writing/Speaking mocks, AI Writing & Speaking checks, 24/7 AI Tutor, Vocabulary Lab |
| **Partner Academies (B2B)** | Organization seats (sponsored or bundled into live courses), Teacher Portal, homework tracking, and "Book a live class" lead flow back to the Academy |

---

## 6. Success Metrics (6 Months Post-MVP Launch)

- **Primary habit metric:** Share of active learners studying **4+ days per week**
- **Retention:** D7 ≥ 25%, D30 ≥ 12%
- **Conversion:** 3–5% Free → Paid (outside sponsored Academy seats)
- **Partner usage:** 70%+ of enrolled Academy students active weekly
- **AI trust:** ≥ 90% agreement between audited AI scores and human Arabic teacher scores

---

## 7. Immediate Next Actions (This Week)

1. Deploy the current app to Render with Neon PostgreSQL (`DATABASE_URL`), `ADMIN_KEY`, and `GEMINI_API_KEY` / `ANTHROPIC_API_KEY`.
2. Send the welcome form to the first 30–50 students and review submissions + `teacherNote` insights in `/admin`.
3. Obtain and verify the official Uzbekistan CEFR Arabic exam specification (`uzbmb.uz`) with partner Arabic teachers.
4. Build the **Stage 0 Placement Test** and **Stage 1 Lessons 1–4** as the first clickable learning experience after `/plan/:id`.
