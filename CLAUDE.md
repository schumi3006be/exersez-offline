# Exersez Română

A personal Romanian grammar and vocabulary trainer for one learner (Chris): adult, A2–B1, native German speaker, fluent in English and French, also uses Duolingo. He uses the app ~99% on an Android phone or tablet and has a Romanian keyboard. Every design decision should work at 360px width with a thumb.

## What the app is

- **One self-contained file:** `app/exersez.html` (HTML + CSS + one big `<script>`), ~250 KB. No build step yet.
- **Published as a Claude artifact**, not hosted anywhere else. It depends on the artifact runtime, so it does not work as a normal web page:
  - `window.claude.use('sample')` → `sampleFn(prompt, opts)` (streaming, `onText({delta})`) and `sampleFn.json(prompt, opts)`. `modelTier:'quick'` is used for cheap calls (word look-up, grading). This is the only AI and the only reachable network service.
  - `window.claude.use('db')` + `use('user')` → progress document at `data/users/<uid>/progress`. Each artifact has its **own** database, so a new artifact URL starts with empty progress.
  - `window.claude.use('downloads')` → `save({filename, data})` for "Save file" (page-started downloads are blocked in the artifact viewer).
  - Capabilities declared at publish: `sample`, `db`, `user`, `downloads`, `dictation` (Speak's recognition check), on both artifacts.
- **Artifacts:**
  - Stable app (what Chris uses daily): https://claude.ai/artifact/VhaxWajsAf3Q4XEVpDoSYJ — Version 17 = the first commit of this repo; Version 19 = progress export/import (PR #2). Version 20 (4 Dec 2026) = the dev build after PR #5: noun drill, structured feedback and the redesign. Version 22 (4 Dec 2026) = main after PR #13 (everything up to the Journey second edition, with `places/*.webp` photos); `dictation` declared there too. Version 23 (4 Dec 2026) = main after PR #15 (UI third pass and the code-review fixes).
  - Development builds go to a **separate** artifact so the stable one keeps working: https://claude.ai/artifact/Gtc7LXcqyqeiCnMixisKXv ("Exersez Română (dev)"). Don't publish to the stable URL unless Chris asks.
- The daily 17:59 reminder is a push notification from a scheduled task outside the app, not app code.

## Code map (search for these names in `app/exersez.html`)

- **Content:** `NOUNS` (generated noun tables, see below), `GROUPS`, `TOPICS`, `RULES` (grammar rules, each with topic `t` and `label`), `SHEETS` (rule cheat sheets with German comparisons), `VOCAB` (themes), `FALLBACK*` (built-in exercises when AI is unavailable), `TENSES`, `PERSONS`, `JOURNEY`, `BADGES`.
- **Progress state `P`:** `freshProgress()` / `normalize()` define every field — always add new fields to both. Saved via `save()` → localStorage (`exersez-progress-v1`) + debounced `flush()` to the db. Remote vs local resolved by `updatedAt`. Until the db has loaded (`remoteReady`, set by `syncDone()`), `save()` doesn't bump `updatedAt` (`preSync`) and `flush()` doesn't write, so an old local copy can't win; taps other than `SYNC_FREE` wait via `waitForSync()` ("Loading your progress…", gives up after 8 s). `flushNow()` sends at once when the page is hidden.
- **Spaced repetition (FSRS-5, Dec 2026):** per rule (`P.rules`) and word (`P.words`) `s` stability, `d` difficulty, `last`, `due`; `fsrsStep()`, `bump()` (wrong = Again, right = Good), `holdBox()` (second try: memory unchanged), `record()`, `migrateMem()` (old Leitner boxes), `P.retention` (0.85/0.9/0.95, `setRetention()`), `fRecall()`. `box` is still kept, derived from `s` (`boxOf()`). Progress page `memoryHTML()`: `forecast()`, `atRisk()`, `reviewsPerDay()`.
- **Contrast sets:** `CONTRASTS` (pairs of confusable rules), `contrastReady()`, `contrastText()` (prompt), `contrastItem()`, `P.contrasts`; daily block `contrast` (2 slots, `blockNo()`), view `contrasts` (`contrastsHTML()`). Spec: `docs/specs/fsrs-contrasts.md`.
- **Sessions:** `S` = current session `{sid, kind: grammar|vocab|drill|daily|notebook, items, idx, results, genDone, ...}`. `startSession()`, `generateBatches()`/`runGen()` (normal), `startDaily()`/`generateDaily()` (daily, batches of 5, two workers).
- **Daily set:** `ensureDaily()`, `P.daily` `{date, plan[slots], items, results, skip, idx, points, combo}`, `BLOCKS`/`BLOCK_ORDER`, `completeDaily()`, `P.dailyLog`.
- **Answer checking:** `compare()` → `matchOne()`; `gradeWithClaude()` for free translations; `finishItem()` records, scores, shows feedback.
- **Structured feedback:** Claude returns minimal `edits` `{from, to, cat, rule, why, hint}` (`gradePrompt()`, `FB_EDIT_SPEC`, `FB_CATS`); `cleanEdits()` drops invented/no-op edits and keeps the slip rules; `readGrade()` asks again when "wrong" changes nothing. `diffWords()`/`diffHTML()` mark changed words and letters; `editsHTML()` lists them. Retry before reveal: `RETRY_TYPES`, `startRetry()`/`renderRetry()`/`retryHints()`, `S.retry`, `S.retryUsed`; second-try right = `res.second` (half points, boxes held via `record(item, ok, hold)`). Few-shot examples `FB_EXAMPLES` between `/* FBEX:BEGIN */` and `/* FBEX:END */` are generated by `scripts/build-examples.js` from `data/feedback-examples.txt` (never edit by hand). Talk mode uses the same edits. Spec: `docs/specs/structured-feedback.md`.
- **Second opinion ("appeals"):** `flagSend()`, `runAppeals()`, `applyAppeal()`, `P.appeals`.
- **Rendering:** `render()` dispatches on `view`; `renderSession()` keeps typed input across redraws (`S.renderedIdx`). Click handling is one delegated listener on `data-act`.
- **Back gesture:** `parentOf()`/`depthOf()`/`syncHistory()` mirror the screen hierarchy in browser history.
- **Noun drill:** `NOUNS` rows `[gender, gloss, theme, pl, def, defpl, gd, gdpl, igd]` between `/* NOUNS:BEGIN */` and `/* NOUNS:END */` are generated by `scripts/build-nouns.js` from `data/nouns-core.txt` (Wiktionary via kaikki.org, CC BY-SA 4.0; never edit by hand). Session kind `nouns`, view `ndrill`, item types `nform`, `ngap`, `nal`, `ntable` with `item.noun`. `nounCheck()` decides correctness from the tables (diacritics forgiven only when they don't make another form; no typo forgiveness), `nounHint()` diagnoses, `upgradeNounGaps()` swaps built-in sentences for Claude's only when the sentence contains the exact form once. `P.nouns` per-noun stats. Daily block `nouns` (3 slots, built in `startDaily()`). Spec: `docs/specs/noun-drills.md`.
- **Export/import:** `xferHTML()` (card on the Progress page), `exportText()` (`{app:'exersez', format:1, exportedAt, progress}`), `parseImport()`, `xferApply()` (keeps the replaced progress in localStorage `exersez-progress-before-import` for Undo), `xferSave()` / `xferCopy()` with a selectable-text fallback.
- **Look (Dec 2026 redesign):** CSS tokens at the top of `<style>` (`--accent` terracotta, `--right` green for correct answers, `--gold`, `--glass`), light/dark via `data-theme` on `<html>`. Appearance choice (Follow device / Light / Dark) is per device in localStorage `exersez-appearance` (`lookMode()`, `applyLook()`, `appearanceHTML()`, header button `data-act="appearance"`). Also per device in Appearance: text size (`SIZES`, `textSize()`, localStorage `exersez-textsize`, scales the root font), solid bars (`solidBars()`, `data-glass="solid"`, `exersez-glass`) and vibration on answers (`buzz()`, `buzzOn()`, `exersez-haptics`). Compact feedback: `inFull()` marks the answer inside the full sentence; `.vrow` verdict + points pill. Motion: CSS `sheetUp`/`popIn`/`ringGrow` (`ringSVG(…, from)`, `HERO_RING`), all off under `prefers-reduced-motion`. Wide tablet (≥900px): tab bar becomes a left rail; session stack `.exstack` turns two-column once `#fb` has content. Streak freezes on Today: `slotsHTML()`, sheet `freezeSheetHTML()` (`data-act="freezeInfo"`). Glass only on the header, tab bar, session bar and sheets. Tab bar: Today / Practice / Talk / Progress (Rules sits under Practice). Screens: `dailyHTML()` (hero card with ring, block bar, folk ornament), `practiceHTML()` (drill tiles, topics weakest first), `progressHTML()` (calendar, totals, `topicBarsHTML()`, badges, `nextGoal()`), `dailyDoneHTML()` (ring with tricolour burst). Mockups: https://claude.ai/artifact/GAmSNgt1mb41obo4vn8AYU.
- **Talk report (roadmap item 3):** `TALK_MODE` / `CHAT.mode` (`fluency` default for every new chat, `accuracy`); scenario cards (`SC_ICONS`, `P.talk.by` counts per scenario); corrections folded to one line (`corrHTML()`, `t.open`, `corrToggle`); new bubbles pop (`CHAT.seen`); Enter in `#chatIn` is a new line (Send button only); a draft left when the chat ends is kept below the report (`.leftover`, `copyDraft`); `finishChat()` → `pickReportErrors()` (top 3–5 by rule), `addMistake()` (returns the entry), `P.talkQueue` → warm-up slots `{nb, talk:true}` in `buildDailyPlan()`; `talkTarget()` (today if the set hasn't started, else tomorrow); `coachNote()`, `reportHTML()`. Spec: `docs/specs/talk-report.md`.
- **Read aloud (roadmap item 4):** story player `playerHTML()`, `audPlay()`/`audNext()`/`audStop()`, sentences `STORY.data.sents` from `splitSentences()`, speed ladder `LADDER` (0.7/1/1.15) unlocked by `stepOpen()`, `P.listenFirst` (text hidden until the questions are answered), `P.reading.listens`. Spec: `docs/specs/read-aloud.md`.
- **Save words with their sentence (roadmap item 5):** tap sheet `openTap()`/`tapHTML()`/`tapLookup()`/`tapSave()` (`TAP`, phrase grown with `tapGrow`), Read via `tapStoryWord()`, Talk via `tapAt()` (caret position, so bubbles and corrections keep their markup). `saveWord()` stores `P.words[lemma].ctx {s, f, src, at}` + `ctxUsed`; `ctxCard()` = first review as a gap in that sentence (word sessions and daily `words` slots), later reviews fresh with `ctxLine()` context. Spec: `docs/specs/save-words.md`.
- **Speak (roadmap item 7):** view `speak` (`speakHTML()`, round `SPK` from `speakPool()`, `speakRate()`), recorder `REC` (`recStart`/`recStop`/`recPlay`/`recCommit`, `recHTML()`, sheet `recOpen()` from exercise feedback and the tap sheet), `MIC_STATUS` when recording is blocked, journal in IndexedDB `exersez-audio` (`journalAdd()`/`journalLoad()`, last 50, never uploaded), experimental recognition card `asrHTML()` (`dictation` capability via `dictLoad()`, else browser ro-RO). `P.speak` `{said, good, sessions, again}`. Spec: `docs/specs/speaking.md`.
- **Journey across Romania (2nd edition):** `JOURNEY` (40 stops) + `RO_OUTLINE` between `/* JOURNEY:BEGIN */` and `/* JOURNEY:END */`, generated by `scripts/build-journey.js` from `data/journey/*.txt` (texts written in and checked; never edit the block by hand). `P.jStep` (route step, −1 = not started; first-edition positions migrated in `normalize()` via `OLD_JOURNEY_MAP`), `stopAt()`/`lapAt()` (laps go back and forth), `journeyPos()`, `stopReached()`. Map `mapSVG({big,tap,focus})` (border, `DANUBE`, `CARPATHIANS`, `MAP_REGIONS`, `SEA`), `mapTap()`. Place page view `place` (`placeHTML()`, `openPlace()`, `PLACE {i, from}`) with facts, long text (tap to look up, saves with `ctx.src='journey'`) and credited photo (`st.photo {f,by,lic,src}` from `data/journey/photos.txt`, files `app/places/<id>.webp` published beside `index.html`; a focus map if missing). Spec: `docs/specs/journey.md`.
- **Audio:** device text-to-speech only (`speak()`, `roVoices`, voice choice per device in localStorage `exersez-voice`, speed in `P.voiceRate`).

## Rules agreed with Chris (don't change without asking)

- UI and explanations in **English**; German comparisons where they help.
- Missing/wrong diacritics and one-letter typos (outside the last 2 letters) are **accepted but pointed out**. Exceptions: a final **-ă ↔ -a** change (feminine article: casă vs casa) **counts as an error** (`articleSlip`, with exemptions in `ART_EXEMPT`); no typo forgiveness in hyphenated pronoun clusters (s-a / și-a, l-aș / i-aș).
- A wrong typed answer gets **one more try** with a hint about the kind of mistake (never the answer); right on the second try = correct, half points, memory unchanged (FSRS stability and difficulty kept).
- **Never wipe what he's typing.** Generation finishing, sync, toasts or verdicts must not redraw the current exercise's input.
- **Never lose progress.** Errors keep the daily plan; failures offer retry/skip/built-in fallback.
- Tapping a word only looks it up; saving to review is explicit ("Save with this sentence").
- Talk: every new conversation starts in **Fluency** (corrections only in the end-of-chat report); only the reported top errors go into the notebook and the next daily set's warm-up.
- Enter does not submit in textareas. "I wasn't finished, let me try again" takes back one wrong answer.
- No listening exercises when audio is off.
- Second opinions run in the background and correct the score automatically when they side with him.
- Sessions are 5–10 minutes; exercises are freshly generated by the AI.

## Working on it

- **Grader examples:** edit `data/feedback-examples.txt`, then `node scripts/build-examples.js` (validates every example; `--check` only validates).
- **Journey texts:** edit `data/journey/*.txt` (photo credits in `photos.txt`), then `node scripts/build-journey.js` (`--check` only validates). Publish with `publish_files`: `index.html` plus every `places/*.webp`.
- **Noun data:** `NODE_USE_ENV_PROXY=1 node scripts/build-nouns.js` (needs kaikki.org; `--offline` uses `data/cache/`). Check `data/nouns-report.txt` after a rebuild.

- **Syntax check:** `npm run check`
- **Tests:** `npm test` runs every `tests/*.test.js` (Playwright, headless Chromium). Tests load the file from disk with a stubbed `window.claude`, call the app's own functions, and print results; a non-empty `errors [...]` line or a thrown error fails the run. Screenshots go to `tests/out/` (ignored).
  - In Claude's cloud sessions Playwright is pre-installed: set `PLAYWRIGHT_PATH` to its module path and `CHROMIUM_PATH=/opt/pw-browsers/chromium` if `npm install` isn't wanted.
- Check every UI change at 360×740 (phone) with a screenshot, and in dark mode for anything colourful.
- Keep the app one file when publishing. If the source gets split into modules, add a build step that inlines everything back into one HTML file.
- Artifact rules: external scripts only from cdnjs/jsdelivr/unpkg with exact versions; wrap localStorage in try/catch.

## Roadmap

`docs/feature-roadmap.md` is the research report the next features come from (sources in `docs/research-notes/`). Its top recommendations, in order:

1. ~~Noun-phrase drills~~ — built with Wiktionary data instead of dexonline (see `docs/research-notes/dexonline_licence.md`). Later: adjective agreement, vocative, possessives and demonstratives in gen-dat.
2. ~~Structured minimal-edit feedback~~ — built (edits with category and rule, diff highlighting, retry before reveal, Talk mode). Later: verifier for generated exercises, "right meaning, wrong form" verdict.
3. ~~Talk mode "End and summarise" report feeding the mistake notebook and daily set; fluency/accuracy switch~~ — built (fluency by default, top errors + coach note, reported errors into the notebook and the next daily set's warm-up).
4. ~~Audio-first Read mode with a slow → natural speed ladder~~ — built (sentence highlighting, Slow/Natural/Fast ladder, "Listen first").
5. ~~Save words and phrases with their sentence from Read and Talk into review~~ — built (explicit save, phrases grown from the tapped word, first review as a gap in the saved sentence).
6. ~~FSRS scheduling for words and rules, plus interleaved contrast sets~~ — built (FSRS-5, target recall 90% adjustable, forecast + at-risk + recall per rule, 8 contrast pairs in the daily set and on a Contrasts screen).
7. ~~Record-and-compare speaking practice (microphone), then test browser speech recognition for ro-RO~~ — built (Speak screen, mic buttons in feedback and the tap sheet, on-device journal, self-rating, experimental "Check what it heard"). Still to find out on his phone: whether the viewer allows the microphone, and how well ro-RO recognition works.

Other agreed items, outside the research report, are in `docs/backlog.md` (the UI rework's first pass is built; its remaining ideas are listed there).

Progress **export/import** (JSON) is on the Progress page → "Move your progress", in both the stable and dev artifacts.
