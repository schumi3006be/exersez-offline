# Other languages: what is needed, and the backlog

Status: decisions taken, backlog ready, nothing built yet (19 Dec 2026).

Goal: the offline trainer becomes a public app that can teach languages other than Romanian, without forking it
for each one. Romanian stays a language and keeps working as it does now (minus the Journey, removed 19 Dec 2026, D6). Everything in
this plan has to work without an AI, like the rest of the offline edition.

## Decisions (all taken 19 Dec 2026)

| # | Question | Decision | What follows from it |
|---|---|---|---|
| D1 | Which target language first? | **Italian** is the pilot, then more | Phase 4 is Italian |
| D2 | Interface and explanation language? | **English** stays the only interface language | No string table; phase 5 dropped. Every pack's rules, sheets and hints are written in English |
| D3 | Who learns? | **Other people too; the app is public** | No Chris-specific text or defaults in the app; first-run setup; privacy and credits page; German comparisons become optional notes ("I also speak German"); hosting and licences matter (phase 4) |
| D4 | One app or one site per language? | **One app with a language switch; a pack is downloaded only when its language is chosen** | The service worker precaches the app shell only; packs come from a small `packs.json` index and get their own cache (phase 2) |
| D5 | Progress shared or per language? | **One progress per language** | Storage key per language; streak, badges and device settings stay shared (item 9) |
| D6 | Journey? | **Removed from this app**; it stays in Exersez (`schumi3006be/exersez`) | Removed first (item 3), so no pack ever needs a country map or place texts |
| D7 | Other scripts? | **Latin only for now, built so that Greek (or Cyrillic) can be added easily** | No Latin-only assumptions in the engine; a small test pack in Greek proves it (item 8) |

## What is Romanian-specific today

Found by going through `app/exersez.html` and `scripts/`. **Engine** = code that works for any language once its
Romanian details come from a pack. **Content** = has to be written (or generated) again for each language.

### Engine with Romanian details built in

| Where | What is Romanian | Change needed |
|---|---|---|
| `norm()`, `fold()`, `CED` | ş/ţ (cedilla) → ș/ț; punctuation list (strips `;`); `toLowerCase()`; accents removed by stripping combining marks | Pack gives its character fixes, punctuation (Greek `;` is a question mark) and extra folds (Greek final ς → σ); lower-casing with `toLocaleLowerCase(LANG.code)` |
| `DIAC_RE`, `isEnglishText()`, `renderSession()` (`isRo`) | the letters ă â î ș ț | Pack gives its special letters; "is this target-language text" uses them |
| `WORD_RE`, `WORD_G` (tap to look up) | Romanian letters, hyphen clusters (s-a, mi-ar) | Use `\p{L}` and a pack rule for what joins words (French l', qu', German none) |
| `articleSlip()`, `ART_EXEMPT`, `ARTICLE_RULES` | final -ă ↔ -a is an error (casă / casa) | Pack lists **meaningful accent pairs** (French a/à, ou/où; Spanish tu/tú, si/sí, el/él; German nothing like it) and words exempt from them |
| `isTypo()` | the last two letters carry grammar; no typos in hyphen clusters | Pack sets how many final letters carry grammar (German endings, French silent endings) and what is never forgiven |
| `formOnly()` | "same stem" = same first letters | Mostly fine; German separable verbs and umlaut plurals need a pack hook |
| `splitSentences()` | splits at every . ! ? (fine for Romanian texts) | Pack list of abbreviations that don't end a sentence (German z. B., French M.) |
| `speak()`, `lsPlay()`, `audNext()`, `loadVoices()` | `u.lang='ro-RO'`, voice filter `/^ro/`, test phrase "Bună ziua, ce mai faci?" | Pack gives the BCP-47 tag and a sample phrase; the chosen voice is stored per language (`exersez-voice-<lang>`) |
| `DICT_LANG`, `dictLoad()` (speech recognition) | asks for `ro`, then `ro-RO` | From the pack |
| `lang="ro"` attributes, placeholders ("In Romanian", "Write in Romanian…", "Scrie aici…") | ~40 places | From the pack (`LANG.code`, `LANG.name`, `LANG.writeHere`) |
| Item field `ro` (138 uses), `TOPICS[].ro`, `VOCAB[].ro`, `words[{ro,en}]` | the name says Romanian | Keep the field name `ro` as "the target-language text" (renaming touches saved progress, the notebook and exports); document it. Optional later rename with a migration in `normalize()` |
| `NCELL`, `NF`, `NOUNS` rows, `nounCheck()`, `nounHint()`, `NOUN_MASS`, `NOUN_PERSONS`, `NOUN_OWNED`, `NOUN_FOCUS`, `NOUN_CARRIERS` | Romanian noun table: article, cases, gen-dat with unui/unei | The noun drill reads its **table shape** from the pack: cell ids, cues, which cells a gap sentence can ask for. German: der/die/das + plural (+ case later); French/Italian/Spanish: gender + plural (+ article) |
| `TENSES`, `PERSONS`, `AUX`, `VERB_ALSO`, `conjForms()`, `conjExplain()`, `verbItems()`, `DRILL_SKIP` | Romanian tenses, compound tenses with am/voi/aș/o să | Pack declares its tenses, persons, auxiliaries and how compound tenses are built (a small function per pack) |
| `QUALITY`, `COMMON`, every prompt (`gradePrompt()`, `listenPrompt()`, story, Talk) | "Romanian", "Setting: Romania" | Only used when an AI is present; take the language name and country from the pack, or keep AI mode Romanian-only (offline edition has no AI) |
| `<title>`, header wordmark, `manifest.webmanifest` (`build-site.js`) | "Exersez Română", "Romanian grammar and vocabulary, offline." | Neutral app name, language shown in the header; manifest per site or neutral |
| Look: tricolour stripe, folk ornament, finish burst (`dailyDoneHTML()`) | Romanian flag and folk art | Pack gives its three accent colours and an ornament (or none) |
| `LS='exersez-progress-v1'`, `exportText()` | one progress | See phase 1 (progress per language) |

### Content (written or generated per language)

| Content | Size for Romanian | How it was made | Per new language |
|---|---|---|---|
| `GROUPS`, `TOPICS`, `RULES` | 22 topics, 115 rules | written | Curriculum A1–B1 for that language (CEFR lists help) |
| `SHEETS` (cheat sheets with German links) | ~400 lines of HTML | written | Write again in English; German links become optional notes, shown to learners who say they speak German (D3) |
| `CONTRASTS` | 8 pairs | written | Confusable pairs of that language |
| `FALLBACK`, `FALLBACK_VOCAB`, `FALLBACK_DRILL` | 12 + 8 + few | written | Replaced by the exercise bank (offline step 4): **build the bank per language from the start** |
| `VOCAB` themes, `THEMES` | 13 themes | written | Mostly translatable (themes are universal); words per language |
| `NOUNS` | 423 nouns | `build-nouns.js` from `data/nouns-core.txt` + kaikki | Core list + same script with the pack's table shape |
| `VERBS` | 400 verbs | `build-dict.js` from kaikki | Same script, pack's tense tags |
| `app/data/dict.js` | 10,000 lemmas, 1.4 MB | `build-dict.js` from kaikki + FrequencyWords | Same script with `--lang` |
| `LS_FALLBACK` (Listen) | 3 texts | written | Part of the Read/Listen library (offline step 6) |
| `WRITE_TASKS`, `SCENARIOS`, `SC_ICONS` | 16 tasks, 8 scenarios | written | Translate prompts; scenarios mostly universal |
| ~~`JOURNEY`, map, photos~~ | removed 19 Dec 2026 | — | None (D6) |
| `BADGES`, `nextGoal()` texts | a few mention Romania | written | Neutral wording |
| `data/feedback-examples.txt` | grader examples | AI mode only | Only if AI mode is kept |
| `docs/research-notes/romanian_specific.md` | research | — | A note per language: what's hard for an English speaker (and a German speaker, for the optional notes) |

## Architecture

- **Language pack** = a folder `app/lang/<code>/` with `pack.js` (sets `window.EXERSEZ_PACK`) and `dict.js`.
  `pack.js` holds the language's settings (code, English name, own name, BCP-47 tag, script, letters, accent pairs,
  typo rules, punctuation, abbreviations, colours, sample phrase, placeholders), its hooks (`compound(v, tense,
  person)`, noun table shape) and its content (topics, rules, sheets with optional German notes, contrasts, vocab,
  nouns, verbs, exercise bank, scenarios, write tasks, Listen texts).
- **`packs.json`** (written by `build-site.js`) lists each pack: code, names, script, version (hash of its files),
  download size, file list. Shipped with the app shell.
- **Downloads only on choice (D4).** The service worker precaches the shell (`index.html`, icons, manifest,
  `packs.json`) and nothing from `lang/`. Choosing a language fetches its files into a cache of their own
  (`exersez-pack-<code>-<version>`); after that it works offline. A newer version in `packs.json` is downloaded in
  the background and switched to on the next start. "Remove downloaded language" frees the space and keeps the
  progress. From `file://` (tests) packs load with a script tag, like `loadDict()` today.
- **Start-up:** read `exersez-lang`; if its pack is in the cache, load it and render; if none is chosen, show the
  first-run setup; if the chosen pack isn't there and there's no network, say so and offer the languages that are.
- **Progress (D5):** `exersez-progress-v1` stays Romanian's, so existing progress needs no migration; other languages
  use `exersez-progress-<code>-v1`. Streak, badges, weekly goal and appearance are device-wide in
  `exersez-shared-v1`. Export carries `lang` (and can hold all languages); import asks when it doesn't match.
- **Script-neutral engine (D7):** words are `\p{L}\p{M}` runs; letters, punctuation, folds and joining marks
  (Romanian hyphen clusters, Italian apostrophes) come from the pack; fonts are chosen per script by the pack
  (with a fallback that covers Greek).
- Generators (`build-dict.js`, `build-nouns.js`, `build-examples.js`) take `--lang` and write into the pack.

## Backlog

Sizes: S = an evening, M = a few sessions, L = a week or more of sessions. Each item ends with the tests passing
and, for UI items, a 360×740 screenshot (light and dark).

### Usage estimates (20 Dec 2026)

Each open item in phases 1–3 carries an estimate. How they were made:

- **Measured** from this repository's session log (Claude Code records the tokens of every call): item 4 took 20 tool
  calls, 5.2M tokens read from cache, 226k written to cache and 17k output; item 5 took 16 calls, 4.7M / 262k / 18k;
  the Journey removal 25 calls, 5.4M / 53k / 12k. Nearly all of it is the conversation being re-read on every call.
- **Weighted tokens** count what each kind costs relative to fresh input (API price ratios): cache reads ×0.1, cache
  writes ×1.25, output ×5. Items 4 and 5 were ~0.89M weighted each.
- **Model for an item in a fresh session:** the session starts at ~45k tokens (instructions, CLAUDE.md, tools) and
  grows ~6–8k per call; ~950 output tokens per call; the number of calls is judged from the item's size and the
  measured items. Uncertainty: about ±40 %.
- **Percent of a week**, recalibrated 21 Dec 2026 from the usage records of items 6, 7 and 8 (6: $3.12, ~0.90M
  weighted incl. a later check of item 7; 7: $1.41, ~0.43M; 8: $1.58, ~0.53M). Items 7 and 8 together (~0.96M
  weighted, ~$3) were reported as **2 % of the weekly limit**, so a week is about **48M weighted (~$150)**, and
  **~$3.1 per million weighted**. The first calibration (20 Dec: 73 % shown, week ~5.5M weighted) was wrong: most of
  that 73 % came from other usage, not from the one long session, so percentages came out ~8× too high. The
  per-item token estimates held up (actuals 0.75–1.4× the estimate; small items came out above, so S items were
  nudged up). The new rate rests on a single "2 %" reading, so it is approximate (the rounding alone is ±25 %).
  The 5-hour window was not recalibrated.
- **Totals for phases 1–3:** items 6–8 are done (actual ~1.9M weighted, ~4 % of a week). The open items 9–18 add up
  to ~38M tokens, ~7.5M weighted, **~16 % of a week (~$23)** when each gets its own fresh session; the whole of
  phases 1–3 is ~9.4M weighted, ~20 % of a week. Continuing in one long session (context already ~270k) costs
  about twice as much.
- **Cheapest way to work:** one fresh session per item, starting from the backlog; avoid long pauses in the middle of
  an item (after an hour the cache expires and the whole context is written again). Every message in a long session
  re-reads it all. Running the mechanical items (11, 14, 15, 18) on a smaller model should also count less against
  the limit.

### Phase 0 – groundwork

1. ~~**Decisions D1–D7**~~ — taken 19 Dec 2026 (table above).
2. ~~**Research note for Italian**~~ — done 19 Dec 2026: `docs/research-notes/italian_specific.md` (hard points,
   level order, spelling rules proposal, Wiktionary and frequency-list checks).

### Phase 1 – separate the engine from Romanian

3. ~~**Remove the Journey**~~ — done 19 Dec 2026. (D6): `JOURNEY`/`RO_OUTLINE` block, map (`mapSVG()`, `DANUBE`, `CARPATHIANS`,
   `MAP_REGIONS`, `SEA`), place view (`placeHTML()`, `openPlace()`), Today map card, the arrival in
   `dailyDoneHTML()`, journey badges, `app/places/`, `scripts/build-journey.js`, `data/journey/`,
   `tests/journey.test.js`, the journey parts of `build-site.js`, CLAUDE.md and `docs/specs/journey.md` (note that
   it lives on in Exersez). `P.jStep`/`P.journeyCount` stay in `normalize()` untouched, so progress imported from
   Exersez keeps them and a later export gives them back. Words saved with `ctx.src='journey'` keep working. (M)
4. ~~**`LANG` settings object**~~ — done 19 Dec 2026 (`tests/lang-settings.test.js` compares answer checks, word splits and look-ups with the version before; only change: words with letters outside Romanian's alphabet, like *café*, are no longer cut). Content and AI prompts still say Romanian (item 10). with the Romanian values; replace the hard-coded `ro-RO`, `/^ro/`, `DICT_LANG`,
   `DIAC_RE`, `CED`, `WORD_RE`, punctuation, `ART_EXEMPT`, final-letters rule, placeholders and `lang="ro"` with
   reads from it; words as `\p{L}\p{M}`. Test: the whole suite passes unchanged. (M)
5. ~~**Answer-checking rules from the pack**~~ — done 19 Dec 2026: `LANG.slip` (a list of rules with their own texts), `LANG.pairs` (accent pairs → own verdict "the accent changes the word"), `LANG.aposAccent`, `LANG.typoRealWord` (uses the dictionary), `LANG.noTypo`, `LANG.ending`. Test: `tests/answer-rules.test.js` (Romanian table unchanged; the Italian rules tried with Italian settings). Not built: *qual'è* for *qual è* and *lo amico* for *l'amico* are still plain mistakes (the agreed "pointed out" needs a word-joining rule; revisit with the Italian pack, item 25). Original item:: `articleSlip()` becomes "meaningful accent pairs and endings" driven
   by `LANG`; `isTypo()` takes the pack's final-letter count and never-forgive patterns (hyphen clusters,
   apostrophes). Romanian cases keep their results; a table test per rule. (M)
6. ✓ **Noun drill table shape from the pack** (built 20 Dec 2026): `LANG.nouns` holds the row layout (`fields`),
   genders, the cells (row field or `make()` rule, words before the form by gender, plural flag, rule per gender, cue,
   table label, English role), the table rows, the drill focuses, daily noun slots, gap carriers, the optional
   al / a / ai / ale items (`al`) and the hint function. `nounForms()`/`nounCheck()`/`nounHint()`, the item builders and
   the noun screens read it. Romanian unchanged (`tests/noun-shape.test.js` hashes 55,119 results against the old code;
   screenshots identical); a made-up 2×2 Italian-like shape with the article by rule works.
   *Actual:* ~0.90M weighted for item 6 (with a later check of item 7), $3.12 ≈ 2% of a week (estimate was 0.66M).
7. ✓ **Verb drill tenses from the pack** (built 21 Dec 2026): `LANG.verbs` holds the `VERBS` row layout (`fields`,
   `lists`; an `aux` field picks the auxiliaries per verb), persons, infinitive labels (`inf`, `infEn`), `drillTop`,
   the auxiliaries (`aux`: a list, or one list per aux value such as avere / essere), the `compound()` hook (e.g.
   participle agreement), second forms (`also`) and the tenses in chooser order, each with label, example, rule, AI note,
   `prefix`, own `persons`, `forms(v)`, `explain(v)` and extra rules `more(v)`. `TENSES`, `PERSONS`, `AUX` and
   `VERB_ALSO` are gone (`VT()` reads the tenses). Romanian unchanged (`tests/verb-shape.test.js` hashes 3,635 results —
   forms, explanations, seeded drill items, the AI drill prompt, chooser, drill screen and feedback — against the old
   code); a made-up Italian-like shape (avere / essere per verb, participle agreeing with essere) works. Not moved:
   `scripts/build-dict.js` still writes the Romanian row (item 16) and the AI drill prompt text still names Romanian
   (item 10).
   *Actual:* ~0.43M weighted, $1.41 ≈ 1% of a week (estimate was 0.57M).
8. ✓ **Greek test pack** in `tests/` (a few rules, nouns, verbs, exercises; not shipped): proves word splitting,
   folding (tonos, ς), `;` as a question mark, lower-casing and fonts with a non-Latin script. (S)
   *Built 21 Dec 2026:* `tests/greek-pack.test.js` writes a copy of the app with a Greek `LANG` to `tests/out/greek.html`
   (so the regexes built at load are Greek too) and checks 13 answers, `lower()`, `WORD_RE`, `DIAC_RE` and an exercise
   screenshot. Found: word splitting, tonos folding (NFD strips it like any diacritic), `;` and U+037E (NFC turns it
   into `;`), and `toLocaleLowerCase('el')` (ΟΔΟΣ → οδος with final ς) already worked; Literata draws Greek. The one
   engine change: `LANG.fold` (extra letters treated alike when diacritics are forgiven, Greek `{'ς':'σ'}`, applied in
   `fold()`; empty for Romanian). Also fixed: the empty-map fallback of `FIX_RE`/`FOLD_RE` was the text `\u0000`, a class matching `u` and `0` (latent for `fix`; caught by the noun-shape hash). The Greek letter settings sit on top of the Romanian `LANG`, so noun and verb table shapes stay Romanian; Greek nouns and verbs are tried as answers. Still Romanian-only, for items 10–13: the header brand "Română", rule/topic content,
   the "Diacritics" label (Greek would say accent/tonos).
   *Actual:* ~0.53M weighted, $1.58 ≈ 1% of a week (estimate was 0.38M).
9. ✓ **Progress per language** (D5): storage key per language, shared device-wide part, export/import with `lang`.
   Romanian progress from today opens unchanged — tested explicitly. (M)
   *Built 21 Dec 2026:* `progKey()` (`exersez-progress-v1` for Romanian, `exersez-progress-<code>-v1` otherwise), `loadProgress()`, `exersez-shared-v1` = `{lang}` (the language last open). Decided: streak, badges and weekly goal stay in each language's progress for now (moving them would change Romanian's saved progress; item 13 can combine `days` across languages for one streak). Export has `lang`; a file without it is Romanian; another language's file is refused ("Nothing was changed"); no all-languages export yet. The undo-import backup is per language. Test: `tests/lang-progress.test.js`.
   *Usage estimate:* ~3.2M tokens (~0.66M weighted, ~25 tool calls) ≈ **1.4% of a week** in a fresh session.
10. ~~**Move the content out**~~ — done 21 Dec 2026. Built: `app/lang/ro/pack.js` sets `window.EXERSEZ_PACK` (`LANG` and all content: topics, rules, sheets, vocab, nouns, verbs, contrasts, built-in exercises, Listen texts, write tasks, scenarios, noun word sets, daily groups, article rules, badges); the app loads it with a script tag before its own script and takes the names from it (a missing pack shows a message instead of the app). The dictionary moved to `app/lang/ro/dict.js`, `loadDict()` reads `lang/<LANG.code>/dict.js`. `build-nouns.js` and `build-dict.js` write their blocks into the pack; `build-site.js` copies every pack and lists it for the service worker; `npm run check` also checks each pack. Content, answer checks, noun checks, verb tables and look-ups hash the same as before; the pack path is still fixed to `ro` (language choice: items 12–13). Original item: Move the content out of `app/exersez.html` into `app/lang/ro/pack.js` (topics, rules, sheets, vocab, nouns,
    verbs, contrasts, built-in exercises, Listen texts, write tasks, scenarios, noun word sets, badge texts) and
    `app/lang/ro/dict.js`; the app renders only after a pack is loaded. Generators write into the pack. Update
    CLAUDE.md's code map. (L)
    *Usage estimate:* ~10.6M tokens (~1.73M weighted, ~45 tool calls) ≈ **3.6% of a week** in a fresh session.
11. **Pack check script** `scripts/check-pack.js --lang ro`: every rule key referenced exists, every built-in
    exercise's answer passes `compare()` against itself, options contain the answer, tiles make the sentence,
    contrasts point at real rules, no empty sheets, German notes well-formed. Run in `npm test`. (M)
    **Done 21 Dec 2026.** Built: `scripts/check-pack.js --lang ro [--pack file]` runs the engine in headless Chromium and
    checks rule keys (rules→topics, sheets, contrasts, write tasks, built-in exercises), answers against `compare()`,
    mc options, tiles (case-insensitive, punctuation ignored), conj form counts (4 for the imperative), Listen question
    options/lines and trimmed German notes. `tests/pack.test.js` runs it in `npm test`. Romanian pack passes with an
    empty allow-list; a broken copy (`--pack`) fails.
    *Usage estimate:* ~2.3M tokens (~0.51M weighted, ~20 tool calls) ≈ **1.1% of a week** in a fresh session.

### Phase 2 – language switch and downloads

12. ✓ **`packs.json` and pack caches** (D4): `build-site.js` writes the index and leaves `lang/` out of the precache;
    the service worker caches a pack when it is chosen, updates it when its version changes, removes it on request. (M)
    *Built 21 Dec 2026:* `site/packs.json` = `{packs:[{code, name, own, version, files, size}]}` (version = hash of the
    pack's files, names from its `LANG`). The shell cache `exersez-shell-<hash>` holds `index.html`, manifest,
    `packs.json` and icons, no `lang/`; `packs.json` is in the shell, so a changed pack brings a new `sw.js`, whose
    install downloads the new version of every pack already on the device (old one kept until activate, and kept for
    good if the download fails). Each pack lives in `exersez-pack-<code>-<version>`; all its files are fetched before
    the cache is created, so a cache that exists is complete. Pack files are served from the current version, else an
    older one, else the network; loading a pack file caches its pack. App: the loader writes the pack's script tag from
    `exersez-shared-v1`'s `lang` (else `ro`), works from `file://`; `packList()`, `packDownload(code)` (message to the
    service worker, `true` without one), `packRemove(code)` (Cache API; never the pack in use); the pack in use is
    cached at start (the first visit isn't controlled yet). `build-site.js --app/--out` builds a copy (used by the
    test). Test: `tests/packs-site.test.js` (built site over http with a tiny Greek pack: first visit caches Romanian
    only, shell has no `lang/`, list/download/remove, offline reload with look-ups, a changed pack replaces the old
    version, progress kept). The failed-load message became item 13's "didn't open" screen.
    *Usage estimate:* ~3.2M tokens (~0.66M weighted, ~25 tool calls) ≈ **1.4% of a week** in a fresh session.
13. ✓ **Language picker**: first-run choice (with download size), a "Language you're learning" row in Settings,
    switching loads the pack and its progress; no-network and failed-download states that never lose progress;
    `?lang=` for tests. (M)
    *Built 21 Dec 2026:* the loader picks `?lang=`, else shared `lang`; with neither and no saved progress for any
    language, on the site, no pack loads and `packScreen()` asks "What are you learning?" (packs from `packs.json`,
    own name, download size). From `file://` the default stays Romanian and the picker hides (no `packs.json`).
    Appearance sheet row "Language you're learning" → sheet (`openLangs()`, `langsHTML()`: current, on this device,
    download size, Remove for downloaded packs not in use). `pickLang()`: offline with the pack not downloaded → refused
    with a message; download (`packDownload` now gives up after 60 s) failing → message with Retry; otherwise saves the
    progress, sets `lang` and reloads without `?lang`. Shared state now also keeps `ok` (the last language that
    loaded); a pack that fails at start shows "<Language> didn't open" with "Go back to <ok>" and Try again (the list if
    there's no `ok`). Not done: one streak across languages (still per language). Test: `tests/lang-picker.test.js`;
    `tests/packs-site.test.js` now opens with `?lang=ro`.
    *Usage estimate:* ~4.8M tokens (~0.91M weighted, ~30 tool calls) ≈ **1.9% of a week** in a fresh session.
14. ✓ **German notes switch** (D3): "I also speak German" in Settings (off by default) shows the pack's German notes
    in cheat sheets and explanations; sheets without it read complete. (S)
    *Built 23 Dec 2026:* `P.german` (saved with the progress, so it moves with export/import): `null` in
    `freshProgress()`, set by `normalize()` to true for existing Romanian progress (answers, sessions or a save) and
    false otherwise. Switch row in the Appearance sheet under "Language you're learning" (`data-act="germanToggle"`).
    `render()` sets `data-de` on `<html>`; without it CSS hides `.de-box` (not `.tip`), `.de-only` (wraps the
    "Traps for German speakers" table in the false-friends sheet) and `.de-note` (the "German link" line in exercise
    feedback). Not done: the AI prompts still say the learner speaks German, and the `ff-de` rule ("German false
    friends") is still offered. Test: `tests/german-notes.test.js`.
    *Usage estimate:* ~1.4M tokens (~0.40M weighted, ~12 tool calls) ≈ **0.8% of a week** in a fresh session.
15. ✓ **Neutral branding**: app name without "Română", header shows the language, manifest name/description, flag
    colours and ornament from the pack. (S)
    *Built 23 Dec 2026:* page title "Exersez"; the header's small label is `LANG.own` (else `LANG.name`), set at start
    (`#brandLang`). `LANG.flag` (3 colours: header and finish-title stripe via `--flag1..3`), `LANG.burst` (finish
    rays, defaults to `flag`, then accent/gold/green), `LANG.ornament` (a 20×10 SVG path → `--ornament` mask on the
    Today card). A pack without `flag`/`ornament` gets no stripe/ornament (`data-noflag`, `data-noorn`). Manifest
    name "Exersez", description and `<meta name="description">` neutral. Romanian looks the same (checked at 360×740,
    light and dark). Not done: the AI prompts and some UI texts still name Romanian where `LANG.name` isn't used yet.
    *Usage estimate:* ~1.7M tokens (~0.45M weighted, ~14 tool calls) ≈ **0.9% of a week** in a fresh session.

### Phase 3 – tools that build a new language

16. ✓ **`fetch-wiktionary.js --lang`** (kaikki URL by language name) and **`build-dict.js --lang`**: language name,
    output paths and the Romanian-only parts (`fix()` cedillas, `nounForms()` guessing articled forms,
    `DRILL_SKIP`, tense tag mapping) moved into a per-language config `scripts/lang/<code>.js`. (L)
    *Built 23 Dec 2026:* `scripts/lang/ro.js` holds `wiktName` (kaikki URL), `letters`, `badTags`, `dictVar`, `fix`,
    `formPrefix`, `auxVerbs`, `nounForms()`, `info()` (grammar note), `drillSkip` and `verbRow()` (tense tags → one
    VERBS row, with `verbRowNote` for the generated comment). Both scripts take `--lang <code>` (default `ro`) and use
    `data/<code>/cache/<code>-wikt.jsonl`, `<code>_50k.txt`, `app/lang/<code>/dict.js` and `pack.js` (VERBS skipped
    with a warning when the pack has no markers). Romanian refetched and rebuilt: `dict.js`, VERBS and
    `dict-report.txt` byte-identical. The app also reads `window.EXERSEZ_DICT` (the neutral name new languages use).
    Italian tried with a first `scripts/lang/it.js`: the whole dump (624k entries) fetched, 10,000 lemmas and 400 full
    verb tables built (not committed). Still to do in Phase 4, as the research note says: stress marks in forms
    (sóno, hò), elided words (un, quel, aver) counted as missing, folded frequency counting.
    *Usage estimate:* ~7.8M tokens (~1.34M weighted, ~40 tool calls) ≈ **2.8% of a week** in a fresh session.
17. ✓ **`build-nouns.js --lang`** with the pack's table shape and `data/<code>/nouns-core.txt`. (M)
    *Built 23 Dec 2026:* `--lang <code>` (default `ro`) reads `data/<code>/nouns-core.txt`, writes `data/<code>/`
    `nouns.json`/`nouns-report.txt` and the pack's NOUNS block. The row layout and genders come from the pack itself
    (`LANG.nouns.fields`/`genders`, read by running `app/lang/<code>/pack.js` in a `vm` sandbox); each cell's
    Wiktionary tags and the allowed letters are in `scripts/lang/<code>.js` (`nounCells`, `nounLetters`; `sg` optional,
    for dumps that list only plurals); kaikki URL from `wiktName`. Romanian refetched and rebuilt: pack and report
    byte-identical, `nouns.json` the same apart from its build date. Italian tried with a throwaway pack
    (`fields:[g,gloss,theme,pl]`) and 5 words: libro/libri, casa/case, uomo/uomini, mano/mani right; invariable
    città skipped (no plural form in the dump; Phase 4).
    *Usage estimate:* ~2.6M tokens (~0.57M weighted, ~22 tool calls) ≈ **1.2% of a week** in a fresh session.
18. ✓ **Per-language data folders**: `data/<code>/…` (core lists, reports, exercise bank sources); Romanian's files
    move to `data/ro/`. (S)
    *Built 23 Dec 2026:* `data/ro/` now holds `nouns-core.txt`, `nouns.json`, `nouns-report.txt`, `dict-report.txt`,
    `feedback-examples.txt` and the download cache `data/ro/cache/` (ignored: `data/*/cache/`). `build-dict.js`,
    `build-nouns.js`, `fetch-wiktionary.js` and `build-examples.js` use the new paths (still fixed to `ro`; `--lang`
    is items 16–17); the "generated from" headers in the pack and app say `data/ro/…`. Also fixed:
    `build-examples.js` read the rule keys from `app/exersez.html`, where they no longer are since item 10; now from
    the pack (rebuild gives the same 38 examples). Not re-run: the noun and dictionary builds (need kaikki.org, items 16–17).
    *Usage estimate:* ~0.9M tokens (~0.30M weighted, ~8 tool calls) ≈ **0.6% of a week** in a fresh session.

### Phase 4 – Italian

What the Italian pack needs (details and sources in `docs/research-notes/italian_specific.md`):

- **Letters and accents:** à è é ì ò ù. Accents that change the word count as errors, like Romanian -ă/-a:
  è/e (is/and), sì/si, là/la, lì/li, dà/da, né/ne, sé/se, perché with é. Elsewhere missing accents are forgiven
  but pointed out, as in Romanian.
- **Apostrophes:** l', dell', un', c'è, dov'è are part of the grammar (un'amica vs un amico). Typo forgiveness must
  not cover them, like the Romanian hyphen clusters; tapping `dell'acqua` looks up both parts.
- **Noun drill shape:** gender, plural, definite article (il / lo / l' / la / i / gli / le) and the joined
  prepositions (del, nella, sugli …) instead of Romanian's cases.
- **Verb drill:** presente, passato prossimo with **avere or essere** (and participle agreement with essere),
  imperfetto, futuro semplice, condizionale presente, congiuntivo presente, imperativo.
- **Contrasts to expect:** passato prossimo vs imperfetto, avere vs essere, congiuntivo vs indicativo, di vs da,
  ne / ci.
- **German notes** (D3) fit Italian well: essere/sein as auxiliary, das Perfekt.
- **Voice:** most Android phones have Italian text-to-speech (`it-IT`) and speech recognition.
- **Data:** Wiktionary has gender, plural and full verb tables with the auxiliary, but writes stress marks on every
  form (*pàrlo*), lists old variants without tags and has no article forms (derived by rule). The subtitle frequency
  list often drops accents (*perche* > *perché*), so counts are merged before ranking.
- **Double consonants** (*capelli/cappelli*) count as errors only when they make another word.
- **Spelling rules agreed** 19 Dec 2026: the table in section 3 of the research note is the rule set for item 25.

19. ✓ **Dictionary and verb tables** for Italian: run phase 3 tools, check the report. (M)
    *Built 23 Dec 2026:* the Italian pack skeleton `app/lang/it/pack.js` (`LANG` it / Italian / Italiano, `it-IT`,
    à è é ì ò ù, the apostrophe joins words; verb shape: presente, passato prossimo with a per-verb **avere/essere**
    column and participle agreement with essere (siamo andati; andata/andate accepted through a new per-tense
    `alt(v)` hook in `verbItems()`), imperfetto, futuro semplice, condizionale presente, congiuntivo presente (with
    *che*), imperativo (va', fa', da', sta', dì as second forms); 7 verb rules and 3 vocab themes, every other list
    empty), the generated VERBS block (400 verbs: essere, avere, andare, fare, potere … in the top ten) and
    `app/lang/it/dict.js` (10,000 lemmas, 1.4 MB). `LANG.draft:true`: `scripts/build-site.js` leaves draft packs out
    of `packs.json` and `site/` unless `--drafts`. `scripts/lang/it.js` switches on Italian-only steps in
    `build-dict.js` (all off for Romanian, whose rebuild is byte-identical): `cleanForm` (stress marks: pàrlo → parlo,
    và → va, keeps è dà sì più può …), `firstPerCell` (untagged old variants: fare fò, suonare sòno), `mergeAccents`
    with `keepPlain`/`goodSpelling` (perche/perche' → perché before ranking, but e/è, si/sì … stay apart),
    `shortOf` (apocopic un, quel, aver, ben, ed count for uno, quello, avere …), `formChain` (andati → andato →
    andare, written into dict.js), `formOfPos` (sono → the verb essere, not the noun), `headwordFirst` (noi is the
    pronoun, not a form of noiare), `verbRank:'score'` and `verbGloss`. `data/it/dict-report.txt`: 448 frequent
    words with no entry, nearly all names and English words; the verbs left out are reflexive or clitic forms
    (andarsene, farlo). Test: `tests/italian-pack.test.js`. Left for later: verbs with both auxiliaries (finire)
    take the first listed (avere) only; *sono* also looks up suonare (an old form-of entry); a few junk glosses
    ("See Category:…").
20. ✓ **Noun list and noun drill** for Italian. (M)
    *Built 23 Dec 2026:* `data/it/nouns-core.txt` (A1–B1 nouns by theme, chosen from the frequency list) → 436 nouns
    in the pack's generated NOUNS block (`build-nouns.js --lang it`). Italian `LANG.nouns`: row `[g, gloss, theme,
    pl, gp]` (`gp` = plural gender when it differs: l'uovo / le uova, il braccio / le braccia, le ginocchia, le dita);
    cells: singular and plural without article, the definite article and di / a / da / in / su + the article
    (del, allo, dell', nella, sugli …), all built by rule in the pack (`art()`: lo / gli before s + consonant, z, gn,
    ps, pn, x, y, i + vowel; l' before a vowel or h; le never elided; exception gli dei). `scripts/lang/it.js`
    `nounFix()` (with `nounExtra:['gp']`, a new optional hook in `build-nouns.js`; Romanian unaffected) takes the
    plural of the noun itself (dio: dei, not the feminine dee; "m or f by sense" nouns like collega are drilled as
    masculine), invariable nouns from the headword or a final accent (città, re, caffè, foto, felicità), the plural
    from the headword when no form is tagged (braccia f), and foreign words ending in a consonant as invariable
    (bar). Chooser: Mixed, The … (articles), Plurals, Preposition + the …; built-in gap sentences; daily slots
    form + gap (tired: form). Three rules under a new "Articles and plurals" topic (`noun-plural`, `noun-art`,
    `noun-prep`) and hand lists `NOUN_MASS`/`NOUN_PERSONS`/`NOUN_OWNED`. In the noun drill the article is the
    exercise, so *lo amico* for *l'amico* and *della acqua* for *dell'acqua* are errors with a hint (the pack's
    `hint()` also explains lo / gli, l', le uova and il problema). Test: `tests/italian-nouns.test.js`. Romanian noun
    data rebuilt byte-identical. Left out: the indefinite article (un / uno / una / un'), a space after the
    apostrophe (*l' amico*) counts as wrong, feminine forms of "m or f" nouns, cheat sheets for the new rules (22);
    `data/it/nouns-report.txt` lists entries chosen among several (riso, auto, moto, radio …).
21. ✓ **Curriculum**: groups, topics and rules A1–B1 (aim for ~60–80 rules at first). (L)
    *Built 23 Dec 2026:* 83 rules (A1 26, A2 37, B1 20) in 21 topics and 4 groups (Nouns, numbers & adjectives; Verbs;
    Pronouns & determiners; Linking words), ordered from the research note's level lists: articles (definite,
    indefinite, partitive, articulated prepositions), gender and plurals, adjective agreement and bello / buono,
    numbers, time and dates, comparison; presente (regular, essere / avere, avere expressions, irregular, -isc-,
    stare + gerundio, present + da), modals and sapere / conoscere, reflexives and si, piacere, passato prossimo
    (avere or essere, agreement with the subject and with lo / la / li / le, irregular participles), imperfetto and
    PP vs imperfetto, trapassato, futuro (irregular, guesses), imperativo (irregular, with pronouns, Lei), condizionale
    (vorrei, forms, passato), congiuntivo (forms, irregular, opinion, wishes, conjunctions, vs indicative); subject,
    direct, indirect, stressed and combined pronouns, Lei, possessives (family nouns), questo / quello, question
    words, negation, c'è, ci and ne, che / cui / chi; di, a, in, da, per / fra / fa, verbs + a / di. Every earlier key
    (the 7 verb rules, noun-plural, noun-art, noun-prep) and topic id kept. Each rule has a level `lv`; `pickRules()`
    gives unseen rules of a higher level a lower start (A2 −0.6, B1 −1.2; packs without `lv`, Romanian, unchanged),
    so a new learner's daily set and topic sessions begin at A1; TOPICS are in level order (Practice lists unseen
    topics in that order), GROUPS keep rules by subject. `DAILY_GROUPS` = the four groups. Test:
    `tests/italian-curriculum.test.js`. Left for later: sheets (22; `check-pack.js --lang it` reports the 21 missing
    sheets and nothing else, and an opened topic on the Rules screen reads "undefined" until then, as before), exercises (23).
22. ✓ **Cheat sheets** for those rules, in English, with optional German notes. (L)
    *Built 23 Dec 2026:* `SHEETS` in the Italian pack for all 21 topics, in the Romanian sheets' shape (tables for
    paradigms, examples with translations, a "Traps" section). Prose-heavy lists are wrapped lines rather than tables,
    because `.tbl` cells don't wrap at 360px. Each sheet ends with a German note in a `.de-box` (essere / sein,
    Perfekt vs passato prossimo, Konjunktiv vs congiuntivo, gefallen = piacere, seit = da, genders, halb drei …),
    hidden when "I also speak German" is off; the sheet reads complete without it. Two rule descs fixed (`adj-bello`:
    buon libro, buono studente, buona sera, buon'amica; `fut-prob`: Quando arriverò, ti chiamerò). Engine: a topic
    without a sheet shows nothing instead of "undefined" (`rulesHTML()`, the rule card, the grader's sheet text).
    `check-pack.js --lang it` passes and runs in `npm test` (`tests/pack.test.js`). Test:
    `tests/italian-sheets.test.js` (every topic has a sheet, no German outside the German notes, notes shown only
    with the switch on, no "undefined"; screenshots `tests/out/italian-sheet-*`). Not native-checked (item 27).
23. ✓ **Exercise bank** for Italian (offline step 4 done per language): ~10 items per rule, several accepted
    answers each, checked by `check-pack.js`. (L)
    *Built 23 Dec 2026:* `FALLBACK` in the Italian pack: 830 items, 10 for each of the 83 rules — 390 gap fills,
    283 multiple choice, 89 translations, 68 word tiles (transforms are gap fills with the cue in the instruction:
    "Fill in partire (passato prossimo)"). English prompts, A1–B1 words. Written in a shorthand at the top of the
    bank (`Fi`/`Ch`/`Ti`/`Tr`); a typed answer is a pattern with `(optional words)` and `{either|or}`, expanded into
    every accepted answer (pronoun dropped or not, tu / Lei / voi where English "you" is open, word order,
    d'Italia / dell'Italia, Gliel'ho / Glielo ho …); the first expansion is the key shown. Elided answers join the
    next vowel in the full sentence (un'idea, but di' la verità). Engine: a grammar session on built-ins now takes 10
    items, one per session rule in turn (`bankPick()`; before, it took every item of the topics, or all of them);
    a daily slot takes an item for its own rule and type when there is one, and a word slot a grammar item when
    the pack has no word list yet (Italian until item 24; before, it crashed). `check-pack.js` also checks that a
    gap prompt has one `___`. Test: `tests/italian-bank.test.js` (every rule ≥ 8 items, all pass `validGrammar()`;
    three topic sessions and a daily set answered right on screen; 24 answers and slips; screenshots
    `tests/out/italian-bank-*`). Not native-checked (item 27).
24. ✓ **Contrasts, vocab themes, write tasks, scenarios, Listen texts** for Italian. (M)
    *Built 23 Dec 2026:* the Italian pack now has 8 `CONTRASTS` (passato prossimo / imperfetto, avere / essere in the
    past, essere / avere for "be", congiuntivo / indicativo, di / da, ci / ne, lo / gli, che / cui), 13 `VOCAB` themes
    (the noun themes' ids) with 78 built-in word items, 6 per theme (`FALLBACK_VOCAB`, written with `VM`/`VI`/`VW`/`VG`
    above the list: meaning, Italian, write it, gap), 16 `WRITE_TASKS`, 8 `SCENARIOS` (the Romanian ids, so the icons
    match), the 3 Listen built-ins (`LS_FALLBACK`: a delayed train at Roma Termini, Giulia's voicemail, at the
    chemist's) and 6 more badges (Romanian's, without article20: Italian has no `ARTICLE_RULES`). Engine, offline
    only: a vocab session takes 10 built-in items (before: the whole list); built-in items in a contrast session or a
    daily contrast slot now count for their pair on the Contrasts screen; a Listen round on built-ins now draws its
    texts (before, it stayed on "Writing a announcement…"). Test: `tests/italian-content.test.js` (contrast session,
    theme and mixed vocab sessions, daily word and contrast slots, a Listen round played; screenshots
    `tests/out/italian-content-*`). Not native-checked (item 27).
25. ✓ **Accent and apostrophe rules** in the Italian pack (item 5), with a test table of real learner slips. (S)
    *Built 23 Dec 2026:* the Italian `LANG` now has the agreed rule set (research note §3). `pairs`: è/e, sì/si, là/la,
    lì/li, dà/da, né/ne, sé/se, tè/te, dì/di, papà/papa, plus every VERBS form whose final accent is the ending
    (parlerò, sarà, può …, added below the VERBS block): an error with the accent verdict. Other accents (città,
    perché/perchè, più, così, caffé) are forgiven and pointed out. `aposAccent` (e', piu', perche', pò). `noTypo:/'/`
    (un'amico, dell'aqcua, l'amcio are mistakes). `typoRealWord` (capelli/cappelli, sete/sette, nona/nonna): the
    dictionary now loads at start when a pack wants it, and a slip listed under the answer's own entry (machina for
    macchina) stays a typo (`realWord(u, a)`). New `aposSpace` (qual'è for qual è: pointed out only). Look-up of an
    elided word: `dictFind()` takes the parts (dell'acqua → acqua, also dell'; c'è → essere, ci) and `LANG.elided`
    names the full word of an elided part the dictionary lacks (l' → il, un' → una, po' → poco). Romanian answer
    checking is unchanged. Test: `tests/italian-rules.test.js` (42 slips). Left as plain mistakes: *lo amico* for
    *l'amico* and *della acqua* (the note's "error where the article is the exercise, else pointed out" needs the
    noun drill, item 20); passato remoto pairs (parlò/parlo) are not in the verb tables, so only the forms in VERBS
    count; the forgiven-accent note still says "Diacritics".
26. **Voices**: check Italian TTS and speech recognition on an Android phone; note it in the pack. (S)
27. **Native check** of the Italian pack before it is listed in `packs.json`. (M)

### Phase 5 – going public (D3)

28. ✓ **No personal traces**: remove Chris-specific text and defaults from the app (CLAUDE.md stays the developer's
    note); first-run setup asks for the language and level only. (S)
    **Built 24 Dec 2026.** The screens and pack content already named no one; the AI prompts described one learner
    ("adult, A2–B1, speaks English and German"). Now they read the learner's level (`lvlRange()`: A1 → A1–A2,
    A2 → A2–B1, B1 → B1–B2) and add German only when `P.german` is on. New `P.level` (`LEVELS` A1/A2/B1, `null` =
    not asked): a fresh learner, after the language picker, gets "What's your level in …?" on Today (`levelHTML()`,
    `setLevel`: sets the level and the story level, rebuilds an unstarted daily set); `pickRules()` treats rules up to
    that level as basics (packs with `lv`). Progress saved before this (no `level` key, some activity) becomes A2,
    never sees the question, and its prompts read exactly as before. Test: `tests/first-run.test.js`. Left out: a way
    to change the level later (only the Read/Listen level switch exists).
29. ✓ **About page**: what the app is, that progress never leaves the device, credits and licences per pack
    (Wiktionary and FrequencyWords, CC BY-SA 4.0), the source of each voice (the phone's). (S)
    **Built 24 Dec 2026.** View `about` (`aboutHTML()`, under Progress in the back hierarchy), opened from the last
    row of Appearance (`aboutOpen`): what Exersez is, that progress stays in this browser and is never uploaded
    (recordings too; "Move your progress" is the backup), voices and recognition are the phone's own, the current
    pack's credits and the licences (code MIT → `LICENSE.txt`, packs CC BY-SA 4.0). Credits come from the pack:
    `LANG.credits` `[{what, who, url}]` (Romanian and Italian: Wiktionary via kaikki.org, FrequencyWords);
    `scripts/check-pack.js` fails a pack without them. Also a **Level** row in Appearance (A1/A2/B1, the same
    `setLevel` as the first-run question; the sheet stays open). Test: `tests/about.test.js`. Left out: credits of
    the other packs in `packs.json` (only the current pack is loaded); `nounSourceHTML()` is unchanged. Sheets (`.sheetpop`) now scroll within 92% of the screen height: the longer Appearance sheet had pushed its top off a 740px screen.
30. ✓ **Licence of the packs**: packs derived from Wiktionary are shared under CC BY-SA 4.0; say so in each pack and
    in the repository; choose a licence for the code. (S)
    **Built 24 Dec 2026.** Code: MIT (chosen by the user), `LICENSE` at the root, `"license": "MIT"` in
    `package.json`; `LICENSE` also says the packs are CC BY-SA 4.0. Each `pack.js` has a licence and credits line at
    its top (the generated `dict.js` already had one); README has a Licence section; `scripts/build-site.js` copies
    `LICENSE` to `site/LICENSE.txt`. Test: `tests/licence.test.js` (every pack in `app/lang/` must carry the line).
31. ✓ **Hosting** (offline step 7) on a public static host with its own domain or path, and an update flow that
    never breaks a learner's offline copy. (M)
    **Built 24 Dec 2026.** GitHub Pages, deployed by `.github/workflows/pages.yml` (push to `main` or by hand:
    `node scripts/build-site.js` without `--drafts`, then the official Pages actions) at a project path
    (`https://schumi3006be.github.io/exersez-offline/`); manifest, service worker, `packs.json`, packs and icons were
    already relative and are now tested under a sub-path. Update flow in `sw.js`: a new build installs in the
    background and **waits** (no `skipWaiting` on install); it takes over when the app is next opened, or when the
    learner taps **Reload** on the calm "A new version is ready." toast (the registration script in `index.html`;
    the toast never redraws the exercise). The install fetches every shell file with `cache:'reload'` (no stale
    file from the HTTP cache) and the new version of every downloaded pack; if any file fails (offline, a 404 in a
    broken deploy) the install fails, its half-filled shell cache is deleted and the old version keeps its shell
    and packs. The old version serves its own shell cache, not a waiting build's. README: "Hosting" section with
    the user's steps (repository public or Pro; Settings → Pages → Source: GitHub Actions). Test:
    `tests/hosting.test.js` (four builds at `/exersez-offline/`: install, offline, broken deploy, update while an
    exercise is open, Reload, next launch); `tests/packs-site.test.js` now takes the update via the toast. Left out:
    custom domain.

Proposed (found during phase 5, not agreed yet):
- **One origin for every project site:** caches and localStorage on `schumi3006be.github.io` are shared by every
  Pages site there; a second Exersez build on that origin (e.g. a dev copy) would delete the other's `exersez-*`
  caches on activate and share its progress. Use a custom domain or a separate account before hosting a dev copy.
- **Credits of every pack on About:** only the current pack's are listed (`LANG.credits`); others would need
  `packs.json` to carry them.

### Phase 6 – a homepage to choose the language (added 25 Dec 2026)

Today the hosted site already shows a plain "What are you learning?" card on a first visit (`packScreen()`), but it
has no flags, says little about the app, and is skipped in three cases: inside Claude's viewer (`window.claude`), when
the browser holds any Exersez progress, and with `?lang=`. A newcomer, or anyone in the test artifact, lands straight in
Romanian. These items turn the first screen into an English homepage that lists the available languages with their
flags and names. Existing learners keep opening their own language directly.

34. **Flags in the pack list**: each pack brings a small flag (`LANG.flagSvg`: an inline SVG of the real flag,
    e.g. Romania's and Italy's vertical tricolours; not emoji, which Windows doesn't draw), and `build-site.js` copies
    it with the English and own name into `packs.json`, so the homepage can draw every language without downloading
    its pack. `check-pack.js` requires it. Test: `packs.json` carries a valid flag per listed pack. (S, ~$1)
    **Built 25 Dec 2026**: `LANG.flagSvg` in both packs (3:2 vertical tricolours), copied into `packs.json`, drawn as an
    `<img>` from a data URL (the SVG can't run anything); `check-pack.js` refuses a pack without a plain SVG flag.
    Tests: `tests/homepage.test.js`, `tests/pack.test.js`.
35. **Homepage**: the first-run screen becomes a proper homepage in English: the app's name and one line on what it
    is (offline, free, no account), then the languages as large rows with flag, English name, own name (Română,
    Italiano) and "On this device" / download size; tapping one downloads it and opens it (`pickLang()`). A short
    footer: progress stays on this device, link to About. Works offline when `packs.json` is cached (it is part of the
    shell) and says so when the list can't load. 360px, light and dark, both themes follow the device. The language
    sheet in Appearance uses the same rows with flags. Test: first visit shows the homepage with every listed pack's
    flag and name; a tap opens that language; screenshots. (M, ~$3)
    **Built 25 Dec 2026**: `packScreen()`'s first-run card is the homepage (brand, one line on the app, rows with flag,
    own and English name, size, footer line on privacy and credits; About needs a pack, so it isn't linked).
    `langsHTML()` draws the same rows in the Appearance sheet. Test: `tests/homepage.test.js` (`home-*.png`).
36. **When the homepage shows**: on the first visit (no `lang` chosen) and from a new "All languages" / home entry
    in the app (Appearance, next to the language row), never for a learner whose language is set. Old Romanian
    progress without a saved `lang` (from before item 13) still opens Romanian and gets `lang:'ro'` saved, as today.
    Decided 25 Dec 2026: Claude's viewer (the test artifact) shows the homepage too when there is no progress there,
    instead of opening Romanian. Test: first visit → homepage; chosen language → straight in; old progress →
    Romanian; `?lang=it` still works. (S, ~$1.5)
    **Built 25 Dec 2026**: the loader shows the homepage wherever the page isn't opened from disk (`file://` keeps
    opening Romanian, as the tests rely on), so in Claude's viewer too; old progress → Romanian, `lang:'ro'` saved.
    "All languages" in Appearance (`homeOpen`) saves and opens `?home`. Where `packs.json` can't be read (`file://`,
    the viewer) `packList()` uses the app's own `PACKS_KNOWN`. Test: `tests/homepage.test.js`.
37. **Coming-soon languages**: list draft packs (Italian until its native check, item 27) on the homepage as
    "Coming soon", greyed and not tappable, without shipping their files (`packs.json` gets their code, names and flag
    with `soon:true`; `build-site.js` still leaves the files out without `--drafts`). Decided 25 Dec 2026: show them.
    (S, ~$1)
    **Built 25 Dec 2026**: `soon` rows are disabled ("Coming soon") and `pickLang()` refuses them; not in `sw.js`.
    Tests: `tests/homepage.test.js`, `tests/italian-pack.test.js`.

### Later

32. **More languages**: repeat phase 4 per language; turn this file's lessons into an "adding a language" checklist
    after Italian. (L each)
33. **Greek** (D7): a real Greek pack on the ground prepared in items 4, 5 and 8, plus input help for learners
    without a Greek keyboard. (L)

## Risks and notes

- **Licences**: Wiktionary (CC BY-SA 4.0) and FrequencyWords (CC BY-SA 4.0) cover most European languages; each
  pack needs its own credits line like Romanian's (items 29–30).
- **Size**: each pack is ~1.5–2.5 MB (mostly the dictionary) and is downloaded only when chosen.
- **Quality**: the built-in content is what the learner sees with no AI to fix it, so every pack needs a native or
  careful check before it is listed (item 27).
- **The repository is private** today; a public app can still be hosted from it, but the licence choice (item 30)
  decides whether the source can be opened later.
- **Agreed rules** in CLAUDE.md (diacritics forgiven, -ă/-a counts, no typo forgiveness in clusters) are Romanian;
  their equivalents for another language need agreeing per language before item 21.
