# Speaking practice: record and compare (roadmap item 7)

Built December 2026. Test: `tests/speak.test.js`.

## Agreed with Chris

- **Speak screen on the Talk tab** (under Practice until Dec 2026, now on the "Listen & speak" hub), plus a mic button in exercise feedback (next to the full sentence) and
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

Found on Chris's phone (5 Dec 2026): the Claude viewer does not give the artifact's page the microphone, so
recording ("Microphone not available") can't work there. Dictation does work, because the platform holds the
microphone itself and hands the page only the words. No capability gives a page recorded audio.

`recordOK()` = the browser can record (`canRecord()`), the frame's permissions policy allows the microphone
(`micAllowed()`), and recording wasn't refused (`MIC_STATUS`). When it is false:
- **with dictation or browser recognition** (`dictMode()`): the recorder card's big button listens instead of
  recording (`asrGo`/`asrStop`). Below it, `heardHTML()` shows what it heard against the sentence (word diff,
  "N of M words came through", "Well said!" when all match). Listen and Slowly stay; rating is available at once;
  a heard take counts in `P.speak.said`. The same card is used in the "Say it yourself" sheet. No journal, and
  no separate "Check what it heard" card.
- **without either**: the recorder says so and keeps Listen / Slowly, rating is available at once, and the Speak
  screen shows a banner.

There is no mic UI at all when audio is off (`listeningOn()`).

## Recognition check

- Dictation (`dictLoad()`) is asked for Romanian first (`DICT_LANG='ro'`); if the platform answers `unavailable`,
  the next tap uses the viewer's default language.
- Otherwise the browser's `SpeechRecognition` with `lang='ro-RO'`.
- Where recording works, recognition stays a collapsed "Experimental" card (`asrHTML()`) below the recorder.
- What it heard is information, never a score: recognition errors and accent both show up as marked words.

## State

`P.speak = {said, good, sessions, again:[{ro, en, at}]}` (in `freshProgress()` and `normalize()`).
Audio lives only in IndexedDB `exersez-audio` / `clips` `{id, at, ro, secs, blob}`.

## Later

- If the `tts` capability's Romanian voice is better than the device voice, use it for the model.
- If recognition works for ro-RO, use it for a "said it right" hint, or for spoken answers in Talk.
