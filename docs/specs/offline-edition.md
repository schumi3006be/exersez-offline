# Exersez offline: plan and status

Goal: the same trainer without any AI at runtime, so it runs without a Claude subscription or an API key, installs on an Android phone and works offline. Exersez (the Claude-artifact app, repository `schumi3006be/exersez`) stays as it is.

## Steps

| # | Step | Status |
|---|---|---|
| 1 | Separate private repository, copied from Exersez with its history | done (Dec 2026) |
| 2 | No runtime AI, progress on the device, installable offline web app (PWA) | done (Dec 2026) |
| 3 | Offline dictionary and verb tables from Wiktionary | done (Dec 2026) |
| 4 | A pre-built exercise bank (written once with AI help, checked, stored in the repo) | second pass done (Dec 2026): 1,390 exercises, at least 12 per rule |
| 5 | Local grading: several accepted answers per exercise, "I was right" to overrule a verdict | next |
| 6 | Read/Listen libraries (pre-written texts with questions) and scripted role-plays for Talk | |
| 7 | Hosting on a free static host, update flow | |
| 8 | Optional: Play Store release (Trusted Web Activity first, Capacitor if native features are needed) | later |

## Step 2: what changed

- `initRuntimeInner()` no longer opens the database: progress stays in localStorage, `syncDone()` runs at once. "Move your progress" (export/import) is the backup and the way to another device.
- In the hosted app `window.claude` doesn't exist, so `sampleFn` stays `null` and every existing fallback is used. Where the file runs inside a Claude artifact (and in the tests) the `sample` AI is still used as an extra.
- Hidden without an AI: Talk conversations (a note says scripted role-plays are planned; Listen and Speak stay), Read in Practice, the Deep tier, the second-opinion row, "2-minute lesson" links (the weak-spots list links to Rules instead). The "needs Claude" banners are gone.
- PWA: `scripts/build-site.js` → `site/` with `manifest.webmanifest`, icons (`app/icons/`), `sw.js` (cache-first for the app's files, a new cache name whenever a file changes; Google Fonts cached once loaded). The registration only runs over http(s) and never inside an artifact.

Until step 4 the daily set and grammar sessions drew on the 12 built-in grammar exercises and 8 vocabulary items, so they repeated quickly (step 4 below). Noun drills (tables), verb drills (tables, below), saved words, the notebook, contrast sets, Listen (3 built-in texts), Speak and the Journey work as before.

## Step 3: dictionary and verb tables

Sources:
- Wiktionary (via kaikki.org's wiktextract dump), CC BY-SA 4.0: glosses, inflected forms, conjugation tables. `scripts/fetch-wiktionary.js` streams the ~430 MB dump into a ~80 MB extract in `data/cache/` (not committed).
- FrequencyWords Romanian (OpenSubtitles 2018), CC BY-SA 4.0: which lemmas to include. Forms shared by several lemmas are split in proportion to each lemma's unshared forms, so a rare homograph (a la "to wash") doesn't ride on a common word (la "at").

`scripts/build-dict.js` writes:
- `app/data/dict.js`: the 10,000 most frequent lemmas (~1.4 MB, loaded on the first look-up, cached by the service worker). Noun entries that list only the plural get their articled and genitive-dative forms by rule, for the look-up index only.
- `VERBS` in `app/exersez.html`: 400 verbs with participle, present, imperfect, subjunctive and imperative. Compound tenses are built from the auxiliaries (perfect compus, future with voi, o să, conditional). Impersonal and mostly reflexive verbs are left out (`DRILL_SKIP`).
- `data/dict-report.txt`: frequent words with no entry (mostly names, interjections and vocatives) and the verbs left out.

In the app:
- Tapping a word (Read, Listen transcript, Talk, Journey) looks it up in the dictionary: meaning, dictionary form, part of speech, gender and plural or participle, and other lemmas with the same form ("also: …"). Words typed without diacritics are found (stiu → a ști); a clitic cluster uses its longest part. "Save with this sentence" works as before. A phrase that isn't an entry says so.
- The look-up sheet works both ways: Romanian → English, and English → Romanian (close meanings first, at most five). The exercise's own answer stays hidden as before.
- Verb drill: five verbs from the 150 most frequent, in the chosen tense (or mixed), checked like the AI-written tables. The explanation names the pattern (participle, subjunctive third person, imperfect stem).

Tests: `tests/offline.test.js` (plus the inherited suite).

## Step 4: the exercise bank

The exercises are written in plain text, one per line, in `data/bank/*.txt` (pronouns, verbs, nouns, linking words and false friends), under a `## rule-key` heading per rule. `scripts/build-bank.js` checks every line and writes `app/data/bank.js` (`window.RO_BANK`, about 450 KB) and `data/bank-report.txt` (count per rule and type); nothing is written when a line is wrong. Format (fields separated by `|`, alternatives by ` / `):

```
gap | Am dat cartea ___. | fetei | I gave the book to the girl. | fata (dative) | explanation | German (optional)
mc  | Îmi place casa ___. | *aceea / acea / acel / aceia | I like that house. | hint | explanation | German
mc  | Romanian sentence (no ___) | *English meaning / wrong / wrong | | hint | explanation     ← "choose the meaning"
tr  | English | Romanian / other Romanian | hint | explanation | German | x: wrong, wrong
```

`gap+prep-gen` adds a second rule. `x:` (translations only) gives 2–3 wrong words, so the sentence can also be a word-tile exercise. The check refuses unknown rules, a cedilla ş/ţ, a gap without exactly one `___`, a multiple choice without exactly one `*` or with repeated options, a translation without end punctuation, a distractor that is a word of the answer, and the same sentence twice.

First pass: 700 exercises, 6 for each of the 115 rules. Second pass (Dec 2026): 6 more per rule, so 1,390 in all: at least 12 per rule (4 gap, 4 multiple choice, 4 translations, most with distractors; false friends 18 each), written to the rules' descriptions and checked by reading. The report lists any rule with fewer than 12 (`THIN` in the build script). Multiple-choice distractors are chosen so that none of them also makes a correct sentence for the English given.

In the app (without an AI):
- `loadBank()` loads the file at start-up (a script tag, works from `file://`); sessions that start before it has loaded wait for it.
- `bankPick(rules, type)` takes the least recently seen exercise for those rules (`P.bankSeen`: id → day), preferring the wanted type. A dictation slot turns any sentence with an English meaning into a dictation, a word-order slot turns a translation with distractors into word tiles (`bankAs()`).
- Grammar sessions: ten exercises from the chosen rules in turn, then from the same topics (`bankSession()`); a rule asked for from the Rules page stays on that rule (as many as there are, up to ten); contrast sets mix both rules.
- Daily set: every slot is filled at once. The mini-text slot gets a multiple choice instead (the bank has no texts yet; its label follows). The challenge slot takes a translation that covers both rules if there is one, else one for the first.
- Words: due words, then new nouns of the theme from the noun tables (`nounWord()`: English → Romanian with un/o, or Romanian → meaning with three other nouns of the theme as options). Vocabulary sessions work the same way (`vocabItems()`).
- Speak takes its sentences from the bank too.
- The 12 + 8 built-in exercises stay as a last resort if the bank file is missing.

Still to do: more exercises for the rules that come up most (20 or more, so a common rule doesn't repeat a sentence within a few weeks), mini-texts with a question (with step 6), and writing tasks with a model answer for the Deep tier.

Tests: `tests/bank.test.js`.

## Tech stack and architecture (agreed direction, Dec 2026)

Stay with web technology (JavaScript, TypeScript over time) as an installable web app; no native rewrite. Everything the app needs on the phone (offline cache, install, text-to-speech, microphone, vibration) works in Android Chrome. In order of value:

1. Ask the browser to keep the storage (`navigator.storage.persist()`) and remind about backups ("never lose progress").
2. Content as data: the exercise bank (step 4), Read/Listen texts and role-plays as JSON files under `app/data/`, loaded when needed, cached by the service worker, each with a schema checked by a build script (like `build-examples.js`, `build-journey.js`).
3. Split `app/exersez.html` into ES modules with a small build step (esbuild or Vite), one area at a time: `core/` (FSRS, `compare()`/`nounCheck()`, conjugation, daily plan; pure logic), `content/`, `ui/`, `platform/` (storage, speech, microphone, service worker; the only part a native wrapper would replace). `build-site.js` bundles them, so hosting doesn't change.
4. Unit tests for the pure logic with `node:test` (fast, before step 5); Playwright stays for the screens.
5. TypeScript gradually (JSDoc types or `.ts` files once there is a build step), starting with `P` and the content schemas.
6. Later, if progress grows: IndexedDB instead of localStorage (~5 MB limit, blocks the page while saving).

## Play Store (step 8, optional)

The app can go on Google Play without changing the architecture.

Two ways to package it:
- **Trusted Web Activity** (Bubblewrap or PWABuilder): an Android app bundle that opens the hosted site full screen in Chrome; works offline through the service worker as now. Updates ship by updating the website; a new Play release only when the icon or name changes. First choice.
- **Capacitor**: the web files packed into an Android project. Only if a native feature becomes worth it: automatic backups to a file (a web app can't write one on its own), on-device speech recognition (Chrome's recognition sends audio to Google, so Speak dictation needs a connection). Every update is a Play release.

Needed:
1. Hosting first (step 7): HTTPS, plus `/.well-known/assetlinks.json` (Digital Asset Links) so the app and the site prove they belong together.
2. A Play developer account: 25 USD once, identity verification. New personal accounts must run a closed test with at least 12 testers for 14 days before going public; an organization account (needs a D-U-N-S number) doesn't.
3. A privacy policy page and the Data safety form: no account, no server, progress and recordings stay on the device; state the microphone and that speech recognition sends audio to Google.
4. A credits screen: Wiktionary data and the FrequencyWords list (CC BY-SA 4.0), Journey photos (CC BY-SA 2.0/3.0, public domain; credited per photo already). Commercial use is allowed with attribution; derived data stays CC BY-SA.
5. Enough real content to pass Play's "minimum functionality" rule (drills, dictionary and the Journey already are).

Worth doing if other people will use it:
- A first-run screen: the app is tuned for one learner (German comparisons, A2–B1, the rules agreed with Chris); later perhaps a choice of explanation language. The UI doesn't name him.
- Storage persistence and backup reminders (item 1 above) matter more for strangers, who won't know about export.
- Name, icon and a store listing; screenshots from the 360px Playwright setup.
