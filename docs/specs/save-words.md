# Save words and phrases with their sentence (roadmap item 5)

Built December 2026. Code: `openTap()`, `tapHTML()`, `tapLookup()`, `tapSave()`, `saveWord()`, `tapStoryWord()`
(Read), `tapAt()`/`tapTextAt()` (Talk), `wordToks()`, `ctxCard()`, `ctxLine()`; test `tests/save-words.test.js`.

## Agreed with Chris

- **Saving is explicit.** Tapping a word only shows its meaning; "Save with this sentence" adds it to review.
  (Before, every tapped word in Read went straight into the word list.)
- **Phrases grow from the tapped word**: "+ word before" / "+ word after" in the sheet, "Just “word”" goes back.
  The look-up runs once the taps stop (600 ms), so growing a phrase costs one call.
- **First review in his own sentence**, later reviews in fresh sentences.
- **Talk**: words in the partner's messages and in the corrected versions of his sentences can be tapped.

## How it works

- The sheet shows the phrase, the sentence with the phrase marked, the meaning, and the dictionary form
  (Claude, `modelTier:'quick'`, cached per phrase and sentence in `LOOK_CACHE`). For phrases Claude gives the
  expression's dictionary form (*îi este dor de* → *a-i fi dor de*).
- Saving stores `P.words[lemma]` as before plus `ctx {s: sentence, f: form as it appeared, src: read|talk, at}`
  and `ctxUsed:false`; it is due at once. Saving a word already in the list brings it back (box − 1, due now)
  with the new sentence.
- Read: words are spans with `data-n` (place in the sentence) inside `.sent[data-s]`. A saved single word is
  marked wherever it appears in the story; a saved phrase only where it was saved (`STORY.marks`).
- Talk: the bubbles and the marked-up corrections keep their markup; the tapped word is found from the touch
  point (`caretRangeFromPoint`) in the element's text.
- `ctxCard(key)` turns a saved word into a gap item in its sentence asking for the form `f`, hint = English
  meaning (+ dictionary form when it differs). It is used:
  - in word sessions (`startSession` kind `vocab`): own-sentence cards first (up to 8), Claude writes the rest;
    without Claude they stay in front of the built-in set;
  - in the daily set: a `words` slot whose word has an unused sentence is built locally in `startDaily()`.
  Answering it (right or wrong) sets `ctxUsed`, so later reviews are Claude's fresh sentences, whose prompts
  include the saved sentence as context ("met in: …").
