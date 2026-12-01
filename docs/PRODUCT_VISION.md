# Asri — Product Vision & Experience Plan

> **Asri** (عصري) = "modern". Arabic, learned the modern way.
> This document covers *what the learner sees and feels*. The business side (sponsors, pricing, marketing, team) lives in [`PLAN.md`](./PLAN.md).

---

## 1. The big idea

Most Arabic apps are either **dusty textbooks put online** or **Duolingo clones** with an Arabic skin. Asri should feel like a **game you rank up in**: dark, fast, competitive, with a ".gg" energy. Underneath, it should teach the things that are *unique to Arabic* in ways no other app does.

**One-liner:** *Asri turns Arabic into a game you level up in. You unlock roots, climb ranks, and travel the caravan road from Samarkand to Cairo.*

### Design pillars
1. **Arabic-native, not translated.** Every feature exists *because* Arabic works that way (roots, letter shapes, harakat, makharij). No generic flashcard app can copy this.
2. **Competitive and social.** Ranks, duels, clans, seasons. Learning is something you *play*, not something you *do*.
3. **Show, don't tell.** Animation explains grammar and sounds. Text comes second.
4. **2-minute sessions.** Every activity can be finished on a bus ride.
5. **"You already know more than you think."** Start from the hundreds of Arabic words already in Uzbek, Russian, Turkish, etc.

---

## 2. Signature features (what makes Asri unrepeatable)

### 2.1 🌳 The Root Tree (جذر — *jizr*)
Arabic words grow from 3-letter roots. Asri makes this the **core progression map**.
- Each root is a **glowing node** in a constellation. When you unlock ك-ت-ب (k-t-b), the branches light up: كِتَاب *kitāb* (book), مَكْتَب *maktab* (office/school), كَاتِب *kātib* (writer), مَكْتُوب *maktūb* (written)…
- **Pattern lenses (أوزان):** pick a pattern like مَفْعَل (place of…) and watch it apply across every root you know. *One rule → dozens of new words.*
- Your Root Tree is your **profile flex**. "I've unlocked 214 roots" is something people share.

### 2.2 🔤 Shapeshifter Letters
Arabic letters change shape by position (isolated, start, middle, end).
- Interactive **morph animations**: drag a letter along a word and watch it transform and connect.
- **Calligraphy tracing**: draw the letter with your finger or mouse. The app checks stroke direction and order, with real-time feedback.
- Mini-game **"Connect or Break"**: which letters refuse to connect to the left (ا د ذ ر ز و)? Built as a fast reflex game.

### 2.3 🗣️ Sound Lab (مخارج — *makharij*)
The sounds Uzbek and Russian speakers struggle with: ع ح ق ض ظ ط ص غ خ.
- **Animated throat/mouth cross-section** shows exactly where each sound is made.
- **Record and compare**: your waveform next to a native speaker's, plus a pronunciation score (speech recognition).
- **Minimal-pair battles**: سَ vs صَ, هَ vs حَ, كَ vs قَ. Hear it, pick it, against the clock.

### 2.4 👓 Harakat Fade ("training wheels")
Beginners see full vowel marks. As your accuracy grows, Asri **automatically fades harakat out** word by word, until you read unvowelled text like a native. There is always a "peek" button. Your **"Harakat-free %"** is a visible skill stat.

### 2.5 🐪 The Caravan Road (story mode)
The course is a **journey map** along historic routes: **Samarkand → Bukhara → Merv → Baghdad → Damascus → Jerusalem → Cairo → Fez**.
- Each city = one level (A0 → C1), with its own art style, music and characters.
- Every city has a **story chapter**. Example: help a merchant in Baghdad's Bayt al-Hikma find a lost manuscript by al-Khwarizmi. Every task is the language skill you just learned.
- It ties the learner's own heritage (Bukhari, Ibn Sina, al-Khwarizmi, Ulugh Beg) to the language. That builds emotional connection no foreign app has.

### 2.6 🌉 Cognate Bridge ("You already speak Arabic")
Onboarding hook: show users **how many Arabic words they already know** from their own language.
- Uzbek: *kitob, maktab, ilm, vaqt, dunyo, hayot, sabr, fikr, hukumat, millat, adolat…*
- Result screen: **"You already know ~300 Arabic words. Let's learn to read them."** This is an instant win and very shareable.

### 2.7 ⚔️ Ranked Duels & Seasons
- **1v1 real-time duels** (60–90 sec): vocab, listening, letter recognition, root guessing. You get matched by skill rating.
- **Rank ladder themed on Arabic itself:**
  `حرف Letter → كلمة Word → جملة Sentence → فقرة Paragraph → نص Text → بلاغة Eloquence`
  (with tiers I–III in each, and the top 100 get a special "Ustoz" title).
- **Seasons** (6–8 weeks) with themed cosmetics: Ramadan season, Silk Road season, Calligraphy season.
- **Halaqa (clans):** study groups and schools compete in weekly clan wars. This plugs straight into the partner academy's classes.

### 2.8 📊 The Asri Score (level check)
A free **adaptive level test (A0–C1)** that takes 10–15 minutes and gives a beautiful **shareable result card**: level, strongest skill, roots known, rank. Retake every 30 days to see growth. This works as both a growth engine and a progress tracker.

### 2.9 🤖 AI Conversation Characters
Chat or talk with **characters from the Caravan Road**: a Cairo taxi driver, a Damascus bookseller, a Baghdad scholar.
- Starts with simple, guided replies. Later becomes open conversation.
- Mistakes are explained in the learner's language. Grammar is highlighted with the same colors as the animations.
- MSA (فصحى) first. Dialect packs (Egyptian, Levantine, Gulf) come later as an expansion.

### 2.10 📜 Daily Decode
One short authentic text a day: a proverb, a line of poetry, a news headline, or (optional track) an ayah or hadith. You **decode it word by word** using your Root Tree. It takes 2 minutes and keeps your streak alive.

---

## 3. Animation videos — plan

Animation is a core part of Asri, not a decoration. There are **two kinds**:

### 3.1 Interactive animations (inside lessons)
Built with **Rive** or **Lottie**, so they are small, smooth and tappable:
- letter morphing and connecting
- throat/mouth cross-sections for makharij
- root → word "growing" animation
- sentence building blocks (verb, subject, object snapping together, with case endings lighting up)

These are **reusable components**. One animation system works for all 28 letters and hundreds of roots, and is generated from data instead of being drawn by hand each time.

### 3.2 Short explainer videos (60–120 seconds)
A recurring animated series with a **mascot** (proposal: a young falcon named **"Sóqr"** صقر, or a camel calf, to be decided in branding). The same videos get cut down for TikTok, Reels and Shorts, so they double as marketing.

**First season — 12 episodes (beginner):**
| # | Topic | Hook |
|---|---|---|
| 1 | Why Arabic is written right-to-left | "Your eyes are about to flip." |
| 2 | The 28 letters: only ~17 basic shapes | "It's easier than it looks." |
| 3 | Letters that change shape | Shapeshifter transformation scene |
| 4 | The 6 letters that won't hold hands | ا د ذ ر ز و as "loners" |
| 5 | Harakat: the tiny vowels | Vowels as little flying birds |
| 6 | Sun & Moon letters (ال) | Literal sun and moon characters |
| 7 | Sounds from the throat (ع ح) | Journey inside the throat |
| 8 | Heavy vs light letters (ص vs س) | Weightlifting gag |
| 9 | Roots: the secret of Arabic | Tree growing from 3 seeds |
| 10 | Patterns (awzan): word factories | Factory assembly line |
| 11 | Arabic words you already know | Uzbek market scene |
| 12 | Your first sentence | Caravan arrives in Baghdad |

**Season 2 (grammar):** gender, dual, broken plurals, verb forms I–X, i'rab (case endings) as "costumes"…

### 3.3 Production pipeline
1. **Script** (methodologist + writer), checked by an Arabic teacher.
2. **Storyboard**, then **voice-over** (native Arabic + Uzbek/Russian narration).
3. **Animation** in After Effects or Rive. Code-generated animations handle letter and root visuals.
4. **Review**: Arabic accuracy, then cultural and religious sensitivity.
5. **Publish** inside the lesson + cut a vertical version for social media.

Target: **1 episode per week** once the pipeline runs. A small team (1 animator + 1 writer + voice talent) can sustain this.

---

## 4. Look & feel

- **Dark mode first** (gaming feel), with a light mode too.
- **Palette:** deep night-blue/ink background, **gold** accent (calligraphy, manuscripts), **turquoise** (Samarkand tiles) for success states.
- **Typography:** modern sans for UI (Inter / Manrope). Arabic in **Noto Naskh Arabic** or **Amiri** for reading, and a display Kufic font for headings and ranks.
- **Motifs:** geometric girih patterns as subtle backgrounds, and glowing constellations for the Root Tree.
- **Sound design:** satisfying clicks, oud-like "level up" chime, haptics on mobile.

---

## 5. Core screens

1. **Landing page:** hero with an animated root tree, a "Check your Arabic level" button, and a cognate counter.
2. **Onboarding:** native language → goal (reading, Quran reading, conversation, exam, travel) → Cognate Bridge result → placement.
3. **Home / Caravan Map:** current city, today's quests, streak, rank.
4. **Lesson player:** animation, then practice, then reward.
5. **Root Tree:** explore roots, patterns and words.
6. **Sound Lab:** record, compare and score.
7. **Duel arena:** matchmaking, live duel, rank change.
8. **Leaderboards & Halaqa:** global, country, clan, friends.
9. **Profile:** rank badge, Root Tree preview, stats, shareable card.
10. **Teacher dashboard** (for partner academies): classes, assignments, progress.

---

## 6. Build order

| Phase | What we build | Why first |
|---|---|---|
| **0. Prototype** (2–3 wks) | Landing page + Cognate Bridge + alphabet module with Shapeshifter animations | Shows the "wow" immediately. Usable for investors, sponsors and early sign-ups. |
| **1. MVP** (2–3 months) | Accounts, A0–A1 Caravan path (Samarkand + Bukhara), Root Tree v1, Harakat Fade, flashcards with spaced repetition, streaks + XP, Asri Score test, first 6 animated episodes | A complete beginner can go from zero to reading |
| **2. Social** | Ranked duels, leagues, Halaqa clans, teacher dashboard | Retention + academy partnership |
| **3. Voice & AI** | Sound Lab with scoring, AI conversation characters | Biggest differentiators, need more engineering |
| **4. Scale** | Mobile apps, Telegram Mini App, A2–C1 cities, dialect packs, exam prep | Growth |

**Tech (short version):** Next.js + Tailwind (web/PWA, RTL-ready), Supabase (auth, Postgres, storage), Rive/Lottie for animations, Web Audio + speech API for Sound Lab, WebSockets for duels. Details are in `PLAN.md` §6.

---

## 7. Open decisions

1. **Interface language at launch:** Uzbek, Russian, English, or several?
2. **Main audience:** total beginners, people focused on Quran reading, students and exam takers, or all of them?
3. **Arabic variety:** MSA only at launch (recommended), with dialects later?
4. **Mascot:** falcon, camel calf, or something else?
5. **Team and budget:** who builds and who animates?
