# Exersez offline: plan and status

Goal: the same trainer without any AI at runtime, so it runs without a Claude subscription or an API key, installs on an Android phone and works offline. Exersez (the Claude-artifact app, repository `schumi3006be/exersez`) stays as it is.

## Steps

| # | Step | Status |
|---|---|---|
| 1 | Separate private repository, copied from Exersez with its history | done (Dec 2026) |
| 2 | No runtime AI, progress on the device, installable offline web app (PWA) | done (Dec 2026) |
| 3 | Offline dictionary and verb tables from Wiktionary | done (Dec 2026) |
| 4 | A pre-built exercise bank (written once with AI help, checked, stored in the repo) | next |
| 5 | Local grading: several accepted answers per exercise, "I was right" to overrule a verdict | |
| 6 | Read/Listen libraries (pre-written texts with questions) and scripted role-plays for Talk | |
| 7 | Hosting on a free static host, update flow | done (Dec 2026) |

## Step 2: what changed

- `initRuntimeInner()` no longer opens the database: progress stays in localStorage, `syncDone()` runs at once. "Move your progress" (export/import) is the backup and the way to another device.
- In the hosted app `window.claude` doesn't exist, so `sampleFn` stays `null` and every existing fallback is used. Where the file runs inside a Claude artifact (and in the tests) the `sample` AI is still used as an extra.
- Hidden without an AI: Talk conversations (a note says scripted role-plays are planned; Listen and Speak stay), Read in Practice, the Deep tier, the second-opinion row, "2-minute lesson" links (the weak-spots list links to Rules instead). The "needs Claude" banners are gone.
- PWA: `scripts/build-site.js` → `site/` with `manifest.webmanifest`, icons (`app/icons/`), `sw.js` (cache-first for the app's files, a new cache name whenever a file changes; Google Fonts cached once loaded). The registration only runs over http(s) and never inside an artifact.

Known limit until step 4: the daily set and grammar sessions draw on the 12 built-in grammar exercises and 8 vocabulary items, so they repeat quickly. Noun drills (tables), verb drills (tables, below), saved words, the notebook, contrast sets, Listen (3 built-in texts) and Speak work as before. (The Journey was removed from this edition on 19 Dec 2026; it stays in Exersez.)

## Step 3: dictionary and verb tables

Sources:
- Wiktionary (via kaikki.org's wiktextract dump), CC BY-SA 4.0: glosses, inflected forms, conjugation tables. `scripts/fetch-wiktionary.js` streams the ~430 MB dump into a ~80 MB extract in `data/cache/` (not committed).
- FrequencyWords Romanian (OpenSubtitles 2018), CC BY-SA 4.0: which lemmas to include. Forms shared by several lemmas are split in proportion to each lemma's unshared forms, so a rare homograph (a la "to wash") doesn't ride on a common word (la "at").

`scripts/build-dict.js` writes:
- `app/lang/ro/dict.js`: the 10,000 most frequent lemmas (~1.4 MB, loaded on the first look-up, cached by the service worker). Noun entries that list only the plural get their articled and genitive-dative forms by rule, for the look-up index only.
- `VERBS` in `app/exersez.html`: 400 verbs with participle, present, imperfect, subjunctive and imperative. Compound tenses are built from the auxiliaries (perfect compus, future with voi, o să, conditional). Impersonal and mostly reflexive verbs are left out (`DRILL_SKIP`).
- `data/dict-report.txt`: frequent words with no entry (mostly names, interjections and vocatives) and the verbs left out.

In the app:
- Tapping a word (Read, Listen transcript, Talk) looks it up in the dictionary: meaning, dictionary form, part of speech, gender and plural or participle, and other lemmas with the same form ("also: …"). Words typed without diacritics are found (stiu → a ști); a clitic cluster uses its longest part. "Save with this sentence" works as before. A phrase that isn't an entry says so.
- The look-up sheet works both ways: Romanian → English, and English → Romanian (close meanings first, at most five). The exercise's own answer stays hidden as before.
- Verb drill: five verbs from the 150 most frequent, in the chosen tense (or mixed), checked like the AI-written tables. The explanation names the pattern (participle, subjunctive third person, imperfect stem).

Tests: `tests/offline.test.js` (plus the inherited suite).

## Step 7: hosting and updates (24 Dec 2026)

- GitHub Pages at a project path, deployed by `.github/workflows/pages.yml` on every push to `main` (or by hand). The user's steps are in the README ("Hosting").
- Updates never break the installed copy: a new build installs in the background (whole shell plus the new versions of the downloaded packs, nothing from the HTTP cache) and waits. It takes over when the app is next opened, or at once when the learner taps Reload on the "A new version is ready." toast. A failed or broken deploy (a missing file) fails the install and changes nothing. Until the switch the open app keeps its own shell and pack versions.
- Test: `tests/hosting.test.js` (details in `docs/specs/other-languages.md`, item 31).
