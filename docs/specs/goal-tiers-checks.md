# Weekly goal, effort tiers, answer-key check, "right meaning, wrong form"

Four items from `docs/feature-roadmap.md` (P2), built together in December 2026.

## Weekly goal

- Shown on Today under the stats row (`weekHTML()`): seven day marks Monday–Sunday, a tick for each day whose daily set was **finished** (any tier), today ringed.
- Text: "3 of 5 this week", then "Goal reached" (with the count when above the goal). Right side: "N weeks in a row" from 2 weeks on.
- Only what was done is shown. There is no message about missed days, and the current week can't break the run before it has ended (`weeksInRow()` counts this week only once the goal is reached).
- Partial days and frozen days don't count (`setFinished()`): freezes protect the streak, not the week.
- Goal 3–7 days, default 5 (`P.weekGoal`, `WEEK_GOALS`), changed in the sheet that opens from the card (`weekSheetHTML()`, `data-act="weekGoal"`). The sheet also shows the last four weeks. Past weeks are measured against the current goal.

## Effort tiers

Chosen on Today with three buttons above Start (`.seg.tiers`, `data-act="dailyTier"`), only before the first answer or skip. The choice is stored per day in `P.daily.tier` and in `P.dailyLog[day].tier`. Each new day starts at Standard.

| Tier | Plan (`buildDailyPlan(tier)`) |
|---|---|
| Tired (about 3 min) | Review only: the warm-up (Talk errors, yesterday's mistakes, due rules), due words, noun forms; 5 exercises |
| Standard (about 10 min) | Unchanged |
| Deep (about 15 min) | Standard plus a **Writing** block (one exercise), and on the finish screen a "Keep going in Talk" card |

- Changing the tier rebuilds the plan with `rebuildDaily(tier)`. Talk errors the old plan had taken off `P.talkQueue` go back first. Talk's own "today-rebuild" uses the same helper and keeps the tier.
- A short set counts like any other for the streak, the week, the journey and freezes. The +50 perfect-day bonus still needs at least 10 exercises.

### The writing exercise (`type:'write'`)

- Built locally (`writeItem()`), so it is ready at once: one of `WRITE_TASKS` (16 English prompts, each with a rule to try). `pickWrite()` prefers a weak rule and skips the last six used (`P.writeRecent`).
- A textarea (Enter is a new line); at least 4 words. Claude corrects it with as few changes as possible (`writePrompt()`, `gradeWrite()`, quick tier), with the same edit format as the grader (`FB_EDIT_SPEC`, `readGrade()`).
- Submitting counts as right (20 points, like the challenge). It doesn't change the "% right" total and records no rule.
- Each sentence with a real (non-slip) error goes to the notebook as a "Correct this sentence" item, at most 3 (`writeMistakes()`, `src:'write'`, chip "From your writing").
- Feedback: `writeFeedbackHTML()` shows a diff, edits, slips, a two-sentence coach note and "Listen to the corrected text". There is no second opinion (no verdict to appeal) and no retry.
- Without Claude, or if the check fails twice, the text is still accepted ("Saved: well done for writing").

## Answer-key check

- After each batch of generated exercises (daily set: `generateDaily()` workers; other sessions: `generateBatches()`), `checkKeys(sess, idxs)` sends them in **one** quick call (`keyPrompt()`) and runs in the background.
- Checked: the key and the full sentence are correct Romanian; the key is the only right answer (mc: one correct option; gap: other forms that fit); the English matches.
- Reply per exercise: `ok`, or `key`/`full` (corrected key), `also` (other right answers), `drop`. Applied by `applyKey()`:
  - corrected key: replaces `answers` (and `ro`; for gaps it is rebuilt from the prompt). For mc, the new key must be one of the options, else drop. For tiles: drop.
  - `also`: added to `answers` (gap, word, translate, listen). For mc and tiles, a second right answer means drop.
  - drop: the exercise is replaced by a built-in one with an overlapping rule (`keyFallback()`), but **never** while it is on screen.
- Answered exercises are never re-marked. The exercise on screen only gets its key changed (same object, no redraw). The daily set saves the result. `keyOk` marks checked items so they aren't sent again; `keyFix` keeps the reason.
- Not checked: noun drills (decided by the tables), saved-word gap cards, notebook items, verb tables, writing.
- Not built: storing flagged items to keep them out of future generation.

## "Right meaning, wrong form"

- Its own verdict when the words are right but a form is wrong (ending, article, case, agreement, person, tense):
  - typed answers checked locally: `formOnly(given, closest answer)`, the same number of words with each changed word sharing its stem (at least the first 3 letters, more for long words). Also the feminine-article slip, the "Right word" hint on word items, and a noun-drill answer that is another form of the same noun.
  - Claude-graded answers: `"meaning":"same"` in the grader's reply and only form edits (`FORM_CATS`).
- Shown as "Right meaning, wrong form" on the retry card (with a "Form" hint) and in the final feedback, with a "Right meaning" note.
- Scoring: still a miss for the rule (FSRS Again) and no points. A vocabulary word keeps its memory (`formHold()`: seen +1, not right, stability unchanged), and the daily combo isn't broken (`res.keptCombo`).
- Vowel changes in the stem (fată → fete) are not caught locally. Claude's grading catches them in translations.

Tests: `tests/goal-tiers.test.js`, `tests/key-form.test.js`.
