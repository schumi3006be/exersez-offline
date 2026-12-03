# Noun drill (roadmap item 1)

Status: design agreed with Chris on 3 Dec 2026; built (v1) the same day.
Background: `docs/research-notes/wiktionary_kaikki.md` (data source) and `dexonline_licence.md` (why not dexonline).

## Goal

Drill Romanian noun forms (articles, plural, genitive-dative, al/a/ai/ale) with **answers the app knows for
certain**. Forms come from a bundled Wiktionary extract, not from the AI. Claude only writes sentences around
a form. The app decides what is correct.

## Decisions

| Question | Decision |
|---|---|
| Data | Wiktionary via kaikki.org, CC BY-SA 4.0. Extract bundled in the app with credit. No dexonline. |
| Formats (all four in v1) | type the form · gap in a sentence · al/a/ai/ale buttons · mini table |
| Nouns | Chris's saved words first (when the extract has them), topped up from a core list of ~400 A2–B1 nouns |
| Diacritics | Strict when it changes the form; other missing diacritics accepted and pointed out |
| Placement | "Noun drill" screen in Practice (next to Verb drill) **and** a short noun block in the daily set |

## The forms we drill

For each noun the extract keeps gender and these cells (the vocative stays in its own topic for now):

| cell | example (casă) | example (oraș) | rule key |
|---|---|---|---|
| `pl` plural | case | orașe | `case-plural` |
| `def` the … (sg) | casa | orașul | `case-def` |
| `defpl` the … (pl) | casele | orașele | `case-def` |
| `gd` of/to the … (sg) | casei | orașului | `case-gd-f` / `case-gd-m` |
| `gdpl` of/to the … (pl) | caselor | orașelor | `case-gd-pl` |
| `igd` of/to a … | unei case | unui oraș | `case-indef` |
| `igdpl` of/to some … | unor case | unor orașe | `case-indef` |

Each answer updates the existing Leitner box of its rule (`P.rules`). Weak spots, review, the 2-minute lessons and
the mistake notebook work without changes. A light per-noun record (`P.nouns[lemma] = {seen, correct, last}`,
added to `freshProgress()` and `normalize()`) avoids repeating the same noun too soon and favours nouns he misses.

## Formats

1. **Type the form.** Lemma + gender + an English cue ("of the house / to the house") → one form. Fast reps.
2. **Gap in a sentence.** Claude gets the lemma and the cell and returns a short A2–B1 sentence with one gap plus
   an English translation. The answer is always the extract's form. A sentence is rejected (and regenerated or
   replaced by a built-in one) if it has no gap, more than one gap, or the target form appears elsewhere in it.
   Built-in carrier sentences per cell are the offline fallback (e.g. gen-dat: *Culoarea ___ e frumoasă.*;
   dative: *Am dat un cadou ___.*).
3. **al / a / ai / ale.** Generated from the extract: an indefinite owned noun + gap + an owner in the genitive
   (*o carte ___ profesorului* → *a*). Four buttons. Feedback names the owned noun's gender and number.
4. **Mini table.** One noun, four cells (`def`, `defpl`, `gd`, `gdpl`), like the verb drill's "one table each".
   Each cell counts as its own answer.

A session has 10 items, mixing formats and weighted towards his weakest rules (about 5 minutes).
The daily set gets a "Noun forms" block of 3 items (one form, one sentence, one al/a/ai/ale); the grammar mix gives up one of its two weak-rule slots for it.
Gap items use concrete nouns (people and everyday objects) so that the built-in sentences make sense too.

## Checking and feedback

- Compare against the target cell **with diacritics**.
  - Exact match: correct.
  - Matches only without diacritics, and that diacritic-less spelling is **not** another cell of this noun:
    accepted, diacritic pointed out (*carti* for *cărți*).
  - Equals **another cell** of the same noun, with or without diacritics (*casa* for *casă*, *casa* for *casei*):
    wrong, and named. "*casa* is 'the house'. 'Of/to the house' is *casei*."
  - Other one-letter typos are **not** forgiven here: the ending is the point.
- Feedback shows the noun's small table with the target cell highlighted, plus the rule's one-line description
  from `RULES` and the "2-minute lesson" link.
- Known error patterns get a specific hint: article on the wrong base (*casaul*), masculine ending on a feminine
  noun (*casului*), singular stem in the plural (*fatele* for *fetele*).
- The existing "I wasn't finished, let me try again" and flag/second-opinion work as for other items
  (an appeal can't override the extract, but it can catch a bad extract entry. Those get logged for fixing).

## Data pipeline (development time only)

- `data/nouns-core.txt`: the core list, one lemma per line, optionally with an English gloss to pick the right
  homonym. Claude drafts it from the app's `VOCAB` themes and A2–B1 needs; Chris checks it once.
- `scripts/build-nouns.js`: fetches each word's kaikki.org JSONL politely (cached in `data/cache/`, ignored by git),
  takes only the declension-table forms (no `alternative`/`archaic`/`regional`/Cyrillic, no extra plural
  variants), keeps gender and the cells above, and writes:
  - `data/nouns.json`: the extract (CC BY-SA 4.0, credited),
  - the same data inlined into `app/exersez.html` between `/* NOUNS:BEGIN */` and `/* NOUNS:END */`,
    so the app stays one file.
- Words that fail extraction (no table, odd gender) are listed for review, not guessed.
- About 400 nouns × 7 cells ≈ 30 KB.
- Credit in the app (Rules page footer and the noun drill screen): "Noun forms from Wiktionary (CC BY-SA 4.0),
  adapted." with links.

**Saved words not in the extract** can't be looked up at runtime (Claude is the only reachable service), so they
are simply skipped. To cover them, run the build with his exported word list (Progress → Save file) as an extra input.

## Tests

- Extract sanity: every noun has all cells; spot checks for irregulars (om, zi, stea, tată, carte, ochi).
- Checker: exact, diacritic-only, other-cell and typo cases, including *casa*/*casă*/*casei*.
- al/a/ai/ale generation for all genders and both numbers (neuter plural → *ale*).
- Gap validation: rejects bad AI sentences; offline fallback works.
- Session and daily block run end to end with stubbed AI; screenshots at 360×740, light and dark.

## Build order

1. Data pipeline + extract + tests.
2. Type the form + mini table + al/a/ai/ale (no AI needed) + Noun drill screen.
3. Gap sentences (AI + fallback) + daily-set block.
4. Publish to the dev artifact for Chris to try, then stable when he says so.

## Later

Adjective agreement in cases (`case-adj`, Wiktionary has adjective tables), vocative drills (`voc-*`),
possessives in gen-dat (`poss-gd`), demonstratives in gen-dat (`tt-oblique`).
