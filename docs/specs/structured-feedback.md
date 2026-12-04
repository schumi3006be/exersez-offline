# Structured minimal-edit feedback (roadmap item 2)

Status: decisions agreed with Chris on 4 Dec 2026; built (v1) the same day.
Background: `docs/feature-roadmap.md`, "Every correction should name its rule and change something".

## Goal

Every correction shows **exactly what changed**, **what kind of mistake** it was and **which rule** it breaks.
A "correction" that changes nothing is never shown. After a wrong typed answer he gets **one more try** with a
hint about the kind of mistake, before the answer is revealed.

## Decisions

| Question | Decision |
|---|---|
| Retry before reveal | All typed answers: gap, word, translate, correct-this-sentence, dictation (listen), noun drill (type the form, noun in a sentence). Not multiple choice, al/a/ai/ale, tiles, verb tables or noun tables. |
| Second try right | Counts as correct (score, combo, accuracy), **half points**. The rule/word box neither moves up nor resets; it is reviewed again after its current interval. Mistake-notebook items don't advance either. |
| Second try wrong, or "Show answer" | Counts as wrong, as today; the full feedback appears. |
| Example corrections | ~40 before/after pairs, mostly from his own notebook, in `data/feedback-examples.txt`; `scripts/build-examples.js` checks them and inlines them as `FB_EXAMPLES`. |
| Talk mode | Gets the same structured corrections. |
| Later (not in v1) | Second-pass verifier for generated exercises; "right meaning, wrong form" verdict. |

## The edit format

Claude returns, for translations, corrections and Talk messages:

```
{"verdict":"correct"|"wrong", "corrected":"…",
 "edits":[{"from":"…","to":"…","cat":"pronoun","rule":"cond-clitic","why":"…","hint":"…"}],
 "feedback":"…"}
```

- `from` is copied from his text (empty for a missing word); `to` from the correction (empty for an extra word).
- `cat` is one of: article, case, agreement, verb-form, tense-mood, pronoun, preposition, conjunction, order, word,
  slip. `slip` = typo or diacritic, shown but not counted (the agreed rules still apply: a final -ă ↔ -a is an
  article error, and so is a slip that changes an ending).
- `rule` is a key from `RULES`, or empty. `why` is one short English sentence. `hint` says what to look at
  without giving the answer ("Who receives? Check the case.").

## Checking what Claude says (`cleanEdits()`)

- Drop an edit whose `from` isn't in his text or whose `to` isn't in the correction.
- Drop an edit that changes nothing. An edit that only changes diacritics becomes a `slip`, unless it is the
  feminine article -ă / -a (then `article`).
- If the verdict is "wrong" but the correction equals what he wrote, ask once more. If it is still unchanged, the
  answer counts as **correct** ("The checker found nothing to change").
- If the verdict is "wrong" and no error edit survives, the edits are rebuilt from a word diff of his text and the
  correction (category unknown), so the feedback still shows what changed.
- If every surviving edit is a slip, the verdict becomes "correct, with small slips".
- Unknown rule keys are dropped. Rules named by error edits that aren't the exercise's own rules are recorded as
  missed (like Talk mode already does).

## Showing it

- **Diff:** his answer with the changed words marked, and the correction with the new words marked; inside a
  changed word only the differing letters are highlighted (casa → cas**ei**). Used for Claude's corrections and
  for every wrong typed answer checked locally (against the closest accepted answer).
- **Edit list:** one line per error: `from → to`, category, the reason, "Rule: … →" link. Slips are listed
  separately under "Small slips (not counted)".

## Retry before reveal

1. First wrong answer on a typed item: nothing is recorded yet. The card shows "Not quite, try once more" and:
   - his answer with the wrong words marked (no correct form shown);
   - the categories and hints (from Claude's edits, or from local checks: feminine article, wrong form of this
     noun, noun-drill hint if it doesn't reveal the form, "check the ending", "not this word");
   - his text stays in the box, editable. Buttons: **Check again**, **Show answer**, and the small
     "I wasn't finished" (takes back the first answer without using the retry, once per item, as today).
2. Second answer: checked locally first, also against Claude's correction from step 1 (no new call when he types
   it); otherwise graded by Claude again.
3. Result recorded once: right on the second try → correct, half points, boxes held; wrong → wrong, full
   feedback with the diff of the **second** answer.
- The retry state lives in `S.retry` and survives redraws; a redraw must never wipe the input.
- Daily set: `P.daily.results` is written only when the item is finished, so pausing during a retry resumes
  the item fresh.
- Second opinions ("appeals") work on the final answer as before.

## Talk mode

The check asks for the same edit list. Each corrected message shows the diff and the edit list; slip-only
messages count as clean. Notebook entries use the edits' reasons as the explanation.

## Few-shot examples

Each grading prompt carries up to 4 examples that share a rule with the exercise (else the most generic ones),
plus one "correct as written" and one "slips only" example, formatted as the JSON the grader must return.

## Tests (`tests/structured-feedback.test.js`)

- `cleanEdits`: drops invented and no-op edits, turns diacritic edits into slips, keeps -ă/-a as article.
- `diffWords` / highlighting on Chris's real mistakes.
- Grading: "wrong but unchanged" retries once then counts correct; slip-only → correct.
- Retry: first wrong shows hints and keeps the text; second right → correct, half points, box unchanged;
  second wrong → wrong; "Show answer"; "I wasn't finished" doesn't use the retry; MC and tiles reveal at once.
- Talk mode: edits rendered, no-change corrections dropped.
- Screenshots at 360×740, light and dark.
