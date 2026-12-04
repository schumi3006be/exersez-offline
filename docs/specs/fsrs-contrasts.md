# FSRS scheduling and contrast sets (roadmap item 6)

Built December 2026. Test: `tests/fsrs-contrasts.test.js`.

## Agreed with Chris

- Target recall **90%**, adjustable to 85% or 95% on the Progress page (each option shows the estimated reviews a day).
- Progress page shows a **7-day review forecast**, an **at-risk list**, and **recall % + next review** on rule rows
  (replacing the 5-dot memory level).
- Contrast pairs appear **in the daily set and on a Contrasts screen** under Practice.

## FSRS

- FSRS-5 with the default weights (`FW`), no per-user optimisation (too little review history per item).
  Each rule (`P.rules[k]`) and word (`P.words[w]`) keeps `s` (stability, days), `d` (difficulty 1–10), `last`, `due`.
  `fsrsStep(o, grade, now)`: first review → initial s/d; same-day reviews use the short-term formula; later reviews
  the recall/forget formulas with the predicted recall at that moment.
- Grades: wrong = Again (1), right = Good (3). **Right on the second try keeps the memory** (`holdBox`: s and d
  unchanged, next review recomputed from now), so the agreed rule "review box unchanged" still holds.
- Next review = when predicted recall falls to `retention()` (`fInterval()`), at least 10 minutes away. Changing
  the target recomputes every due date (`setRetention()`).
- `box` is still stored, derived from s (`boxOf`: <1 day 0, 1+ 1, 3+ 2, 7+ 3, 14+ 4, 30+ 5), so badges, "well
  known" counts and rule weighting keep working.
- **Migration** (`migrateMem()`, run by `normalize()` on any practised entry without `s`): box → stability
  (0.4, 1.2, 3.2, 7, 14, 30 days), accuracy → difficulty, due date kept. `P.v` is now 4.
- Second opinions: `preStats()` snapshots the full memory; "you were right" re-grades from that snapshot as Good,
  "faulty exercise" restores it.
- Due words are reviewed lowest predicted recall first.

## Progress page (`memoryHTML()`)

- Forecast (`forecast()`): words and rules coming due today (incl. overdue) and on each of the next 6 days;
  tap a day for the split. At-risk (`atRisk()`): lowest predicted recall below the target, with "Practise N rules" /
  "Review N words". Target recall control with `reviewsPerDay()` estimates.

## Contrast sets (`CONTRASTS`)

- Pairs (one set has three rules): perfect compus vs imperfect, definite vs indefinite article, nominative vs
  genitive-dative, să + subjunctive vs infinitive, accusative vs dative pronouns, mă vs îmi, care vs pe care,
  positive vs negative imperative.
- Ready when every rule in the pair has 3+ answers and 60%+ right (`contrastReady()`).
- Prompt (`contrastText()`): mix the sides, the context decides, nothing in the instruction/hint/options gives the
  side away, the other side is always an mc option, `rules` = only the side used, `explain` says why.
  `contrastItem()` keeps only the pair's rules on the item and tags it `contrast`; results go to `P.contrasts[id]`.
- Daily set: if a pair is ready, the pair mixed least recently gets a 2-slot **Contrast** block (mc + gap); the
  weakest-rule grammar slot and one grammar group (rotating by day) make room, so the set stays 17 exercises.
  Block numbers follow the blocks actually in the plan (`blockNo()`); with 7 blocks the bar uses short labels.
- Contrasts screen (`contrastsHTML()`, view `contrasts` under Practice): every pair with its status; any pair can be
  practised (10 mixed exercises), ready or not.

## Later

- At-risk view next to a weekly chart; introducing new words in blocks and interleaving only at review (P3 in the
  roadmap); per-user FSRS optimisation once there is enough history.
