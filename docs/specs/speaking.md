# Speaking practice: record and compare (roadmap item 7)

Built December 2026. Test: `tests/speak.test.js`.

## Agreed with Chris

- **Speak screen under Practice**, plus a mic button in exercise feedback (next to the full sentence) and
  "Say this sentence yourself" in the Read/Talk tap sheet.
- Recordings are **kept on this device only**: the last 50 takes, in IndexedDB. They are never uploaded and are
  not part of the progress export.
- **Self-rating, no points.** "Needs work" sentences come back first in the next round.
- Speech recognition is an **experimental check** ("Check what it heard") on the Speak screen, not a grade.

## Flow

Each round has 8 sentences of 3–16 words, picked by `speakPool()` in this order:
1. last round's "Needs work" (`P.speak.again`, up to 4);
2. saved words' own sentences (`ctx.s`, up to 2);
3. corrected mistakes (up to 2);
4. sentences from recent exercises (up to 8);
5. built-in sentences.

For each sentence:
- **Listen** plays the model (device TTS). **Slowly** plays it at 0.7×.
- **Record** (`recStart`) uses `getUserMedia` + `MediaRecorder`, up to 20 s. Stop with the same button.
- **Compare** plays the model, then his take. **Play only mine** plays just the take.
- Rating appears after a take, or at once when recording isn't possible.
  - "Sounded right" takes the sentence off the redo list.
  - "Needs work" puts it on.
  - "Skip this sentence" records nothing.
- The last take of each sentence goes to the journal (`recCommit()` → `journalAdd()`). Older takes beyond
  `J_MAX` = 50 are deleted. The journal list (play/delete) is on the Speak start and end screens.

The recorder sheet (`recOpen(text)`) is the same recorder (`REC.host='sheet'`). Closing the sheet keeps the take
in the journal. It never touches the exercise's typed input.

## When the microphone is blocked

The artifact viewer may not allow recording, and Chris may refuse permission. In both cases (`MIC_STATUS`):
- the recorder says so and keeps Listen / Slowly;
- rating is available at once;
- the Speak screen shows a banner the next time.

There is no mic UI at all when audio is off (`listeningOn()`).

## Recognition check

`asrHTML()` is a collapsed card ("Experimental").
- It uses the artifact's `dictation` capability if present (`dictLoad()`). That capability has no language
  setting, so it may transcribe Romanian poorly.
- Otherwise it uses the browser's `SpeechRecognition` with `lang='ro-RO'`.
- It shows what it heard with the word diff (`diffHTML`) and "N of M words match". This is information, never
  a score: the point is to find out whether ro-RO recognition is good enough on his phone to build on later.

## State

`P.speak = {said, good, sessions, again:[{ro, en, at}]}` (in `freshProgress()` and `normalize()`).
Audio lives only in IndexedDB `exersez-audio` / `clips` `{id, at, ro, secs, blob}`.

## Later

- If the `tts` capability's Romanian voice is better than the device voice, use it for the model.
- If recognition works for ro-RO, use it for a "said it right" hint, or for spoken answers in Talk.
