# Other languages: what is needed, and the backlog

Status: analysis and backlog only, nothing built yet (19 Dec 2026).

Goal: the offline trainer can teach a language other than Romanian, without forking the app for each one. Romanian
stays the first language and keeps working exactly as it does now. Everything in this plan has to work without an
AI, like the rest of the offline edition.

## Decisions needed before starting

These change the size of the work. The backlog below assumes the **recommended** answer.

| # | Question | Recommended | Why |
|---|---|---|---|
| D1 | Which **target languages**, and which one first? | **Decided 19 Dec 2026: Italian** is the pilot, then more | Proves the separation on a second language before writing a lot of content |
| D2 | Is the **interface and explanation language** still English? | Yes, English for now; a translated interface is a later, separate track (phase 5) | The interface is ~6,500 lines of templates with English text in them; translating it is a different job from adding a target language |
| D3 | Who learns? Still Chris only, or other people too? | Design for other learners; keep Chris's settings as the default | Decides whether the German comparisons (`de-box`) stay fixed to German or become "comparison with your language" |
| D4 | One app with a **language switch**, or one site per language? | One app; each language is a **language pack** (its own files, loaded like `data/dict.js`) | One code base, one set of tests, and the service worker caches only the packs that are used |
| D5 | Progress: **one per language**, or shared? | One progress per language (words, rules, daily set, notebook); streak, badges and settings shared on the device | Rule keys and lemmas mean nothing across languages; a streak is about the habit, not the language |
| D6 | Does every language need a **Journey**? | Optional per pack; without one, the Today screen just leaves the map out | The Journey is 40 written places, photos and a map per country: the most expensive content of all |
| D7 | Scripts other than Latin (Russian, Greek) or right-to-left (Arabic, Hebrew), languages without spaces (Chinese, Japanese)? | Latin only in the first round; Cyrillic/Greek later; right-to-left and no-space languages out of scope | Word splitting, typo rules, keyboard and layout all change |

## What is Romanian-specific today

Found by going through `app/exersez.html` and `scripts/`. **Engine** = code that works for any language once its
Romanian details come from a pack. **Content** = has to be written (or generated) again for each language.

### Engine with Romanian details built in

| Where | What is Romanian | Change needed |
|---|---|---|
| `norm()`, `fold()`, `CED` | ş/ţ (cedilla) → ș/ț | Pack gives its own character fixes (German: none; old typing habits such as `ae` → `ä` are a pack choice) |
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
| Look: tricolour stripe, folk ornament, finish burst (`dailyDoneHTML()`), `RO_OUTLINE` map | Romanian flag and folk art | Pack gives its three accent colours and an ornament (or none) |
| `LS='exersez-progress-v1'`, `exportText()` | one progress | See phase 1 (progress per language) |

### Content (written or generated per language)

| Content | Size for Romanian | How it was made | Per new language |
|---|---|---|---|
| `GROUPS`, `TOPICS`, `RULES` | 22 topics, 115 rules | written | Curriculum A1–B1 for that language (CEFR lists help) |
| `SHEETS` (cheat sheets with German links) | ~400 lines of HTML | written | Write again; comparisons with the learner's language (D3) |
| `CONTRASTS` | 8 pairs | written | Confusable pairs of that language |
| `FALLBACK`, `FALLBACK_VOCAB`, `FALLBACK_DRILL` | 12 + 8 + few | written | Replaced by the exercise bank (offline step 4): **build the bank per language from the start** |
| `VOCAB` themes, `THEMES` | 13 themes | written | Mostly translatable (themes are universal); words per language |
| `NOUNS` | 423 nouns | `build-nouns.js` from `data/nouns-core.txt` + kaikki | Core list + same script with the pack's table shape |
| `VERBS` | 400 verbs | `build-dict.js` from kaikki | Same script, pack's tense tags |
| `app/data/dict.js` | 10,000 lemmas, 1.4 MB | `build-dict.js` from kaikki + FrequencyWords | Same script with `--lang` |
| `LS_FALLBACK` (Listen) | 3 texts | written | Part of the Read/Listen library (offline step 6) |
| `WRITE_TASKS`, `SCENARIOS`, `SC_ICONS` | 16 tasks, 8 scenarios | written | Translate prompts; scenarios mostly universal |
| `JOURNEY`, map, `places/*.webp`, `photos.txt` | 40 stops, 4 text files, photos | `build-journey.js` | Optional (D6) |
| `BADGES`, `nextGoal()` texts | a few mention Romania | written | Neutral wording |
| `data/feedback-examples.txt` | grader examples | AI mode only | Only if AI mode is kept |
| `docs/research-notes/romanian_specific.md` | research | — | A note per language: what's hard for a German/English speaker |

## Architecture (recommended)

- **Language pack** = `app/lang/<code>/pack.js` (sets `window.LANG_PACK`), plus `app/lang/<code>/dict.js` and
  optional `places/`. `pack.js` holds the language's settings (name, BCP-47 tag, letters, accent pairs, typo rules,
  abbreviations, colours, sample phrase, placeholders), its hooks (`compound(v, tense, person)`, noun table shape)
  and its content (topics, rules, sheets, contrasts, vocab, nouns, verbs, exercise bank, scenarios, write tasks,
  listen texts, journey).
- The app keeps the engine. At start it reads the chosen language (localStorage `exersez-lang`, default `ro`),
  loads that pack with a script tag (works from `file://`, like `loadDict()`), then renders. The Romanian pack is
  the current content moved out, so nothing changes for Chris.
- Generators (`build-dict.js`, `build-nouns.js`, `build-journey.js`, `build-examples.js`) write into the pack file
  between markers instead of into `app/exersez.html`, and take `--lang`.
- `build-site.js` copies every pack; the service worker caches the app plus the packs of languages that have
  been opened (not all of them), so installing stays small.
- Progress: `exersez-progress-v1` stays Romanian's (no migration for Chris); other languages use
  `exersez-progress-<code>-v1`. Export carries `lang`; import refuses (or asks) when it doesn't match.

## Backlog

Sizes: S = an evening, M = a few sessions, L = a week or more of sessions. Each item ends with the tests passing
and, for UI items, a 360×740 screenshot (light and dark).

### Phase 0 – decisions and groundwork

1. **Answer D1–D7** with Chris. (S)
2. **Research note for the pilot language**, like `romanian_specific.md`: what is hard for German/English speakers,
   which spelling differences are errors, Wiktionary (kaikki) coverage of noun and verb tables, FrequencyWords list
   available. (S)

### Phase 1 – separate the engine from Romanian (no visible change)

3. **`LANG` settings object** with the Romanian values; replace the hard-coded `ro-RO`, `/^ro/`, `DICT_LANG`,
   `DIAC_RE`, `CED`, `WORD_RE`, `ART_EXEMPT`, final-letters rule, placeholders and `lang="ro"` with reads from it.
   Test: the whole suite passes unchanged. (M)
4. **Answer-checking rules from the pack**: `articleSlip()` becomes "meaningful accent pairs and endings" driven by
   `LANG`; `isTypo()` takes the pack's final-letter count and never-forgive patterns. Romanian cases in
   `tests/` keep their results; add a table test per rule. (M)
5. **Move the content out** of `app/exersez.html` into `app/lang/ro/pack.js` (TOPICS … BADGES texts, NOUN_* sets,
   VERBS, NOUNS, JOURNEY, LS_FALLBACK, WRITE_TASKS, SCENARIOS, CONTRASTS, FALLBACK*), loaded before the first
   render. Generators write into the pack. Update CLAUDE.md's code map. (L)
6. **Noun drill table shape from the pack** (`NCELL`, `NCELL_ORDER`, row layout, cue texts, gap carriers),
   `nounCheck()`/`nounHint()` reading it. Romanian unchanged. (M)
7. **Verb drill tenses from the pack** (`TENSES`, `PERSONS`, `AUX`, a `compound()` hook, `conjExplain()` texts). (M)
8. **Progress per language**: storage key per language, `exportText()`/`parseImport()` with `lang`, shared device
   settings and streak (D5). Chris's existing progress untouched — test it explicitly. (M)
9. **Neutral branding**: app title, header shows the language, manifest name/description, flag colours and
   ornament from the pack. (S)
10. **Pack check script** `scripts/check-pack.js --lang ro`: every rule key referenced exists, every built-in
    exercise's answer passes `compare()` against itself, options contain the answer, tiles make the sentence,
    contrasts point at real rules, no empty sheets. Run in `npm test`. (M)

### Phase 2 – tools that build a new language

11. **`fetch-wiktionary.js --lang`** (kaikki URL by language name) and **`build-dict.js --lang`**: language name,
    output paths and the Romanian-only parts (`fix()` cedillas, `nounForms()` guessing articled forms,
    `DRILL_SKIP`, tense tag mapping) moved into a small per-language config in `scripts/lang/<code>.js`. (L)
12. **`build-nouns.js --lang`** with the pack's table shape and a `data/<code>/nouns-core.txt`. (M)
13. **Per-language data folders**: `data/<code>/…` (core lists, reports, exercise bank sources, journey texts);
    Romanian's current files move to `data/ro/`. (S)
14. **Language picker**: first-run choice and a row in Settings/Appearance ("Language you're learning"), switching
    reloads the pack and the progress; `?lang=` for testing. Hidden while only one pack exists. (M)

### Phase 3 – the pilot language: Italian

First notes on what the Italian pack needs (to be confirmed by the research note, item 2):

- **Letters and accents:** à è é ì ò ù. Accents that change the word count as errors, like Romanian -ă/-a:
  è/e (is/and), sì/si, là/la, lì/li, dà/da, né/ne, sé/se, perché with é. Elsewhere missing accents are forgiven
  but pointed out, as in Romanian.
- **Apostrophes:** l', dell', un', c'è, dov'è are part of the grammar (un'amica vs un amico). Typo forgiveness must not
  cover them, like the Romanian hyphen clusters; tapping `dell'acqua` looks up both parts.
- **Noun drill shape:** gender, plural, definite article (il / lo / l' / la / i / gli / le) and the joined
  prepositions (del, nella, sugli …) instead of Romanian's cases.
- **Verb drill:** presente, passato prossimo with **avere or essere** (and participle agreement with essere),
  imperfetto, futuro semplice, condizionale presente, congiuntivo presente, imperativo. The auxiliary choice is
  per verb, so the verb table needs an `aux` column.
- **Contrasts to expect:** passato prossimo vs imperfetto, avere vs essere, congiuntivo vs indicativo, di vs da,
  ne / ci.
- **German link** (D3) works well for Italian too: essere/sein as auxiliary, das Perfekt.
- **Voice:** Android has Italian text-to-speech (`it-IT`) and speech recognition on most phones; to be checked on
  Chris's device.
- **Journey (D6):** leave out in the pilot.


15. **Dictionary and verb tables** for the pilot: run phase 2 tools, check the report. (M)
16. **Noun list and noun drill** for the pilot. (M)
17. **Curriculum**: groups, topics and rules A1–B1 (aim for ~60–80 rules at first). (L)
18. **Cheat sheets** for those rules, with comparisons for the learner's language (D3). (L)
19. **Exercise bank** for the pilot (offline step 4 done per language): ~10 items per rule, checked by
    `check-pack.js`, several accepted answers each. (L)
20. **Contrasts, vocab themes, write tasks, scenarios, Listen texts** for the pilot. (M)
21. **Accent and spelling rules** of the pilot in the pack (item 4), with a test table of real learner slips. (S)
22. **Voices**: check that Android has a TTS voice and speech recognition for the pilot; note it in the pack. (S)
23. **Journey** for the pilot (optional, D6): route, texts, photos, map. (L)

### Phase 4 – more languages

24. Repeat phase 3 per language; keep a short "adding a language" checklist in this file, updated after the pilot. (L each)
25. **Cyrillic / Greek** (if wanted, D7): `\p{L}` word splitting already from item 3; typo and fold rules for the
    script; optional Latin-keyboard input. (M)

### Phase 5 – interface in other languages (only if D2 says so)

26. **String table** for the interface (`t('key')`), English first, extracted from the templates; then German. A
    pack's cheat sheets would need versions per explanation language too. (L, large)

## Risks and notes

- **Licences**: Wiktionary (CC BY-SA 4.0) and FrequencyWords (CC BY-SA 4.0) cover most European languages; each
  pack needs its own credits line like Romanian's. Photos per place keep their own licences.
- **Size**: each dictionary is ~1–2 MB; only the chosen languages are cached.
- **Quality**: the built-in content is what the learner sees with no AI to fix it, so every pack needs a native or
  careful check before it is offered — the same "written in and checked" standard as the Journey texts.
- **Agreed rules** in CLAUDE.md (diacritics forgiven, -ă/-a counts, no typo forgiveness in clusters) are Romanian;
  their equivalents for another language need agreeing per language before item 21.
