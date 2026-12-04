# Read aloud: audio-first stories with a speed ladder (roadmap item 4)

Built December 2026. Code: `playerHTML()`, `audPlay()`/`audNext()`/`audStop()`/`audUI()`, `LADDER`,
`stepOpen()`, `ladderHint()`, `splitSentences()`, `storyHTML()`; test `tests/read-aloud.test.js`.

## What it does

- Every story gets a **player card** under the title when audio is on and the device has a Romanian voice
  (`listeningOn()`). With audio off there is no player and no "Listen first" (agreed rule: no listening
  exercises when audio is off).
- **Sentence by sentence.** The story is split into sentences (`STORY.data.sents`, `{p, text, k}`); each one is
  its own utterance. The sentence being read is highlighted, and the page scrolls along only when the reader
  was looking at the previous sentence. Short utterances also avoid Android's habit of stalling on long text;
  a watchdog moves on if a voice never fires `onend`.
- **Pause / Continue** cancels speech and keeps the sentence (Android's `pause()` is unreliable); Continue
  repeats that sentence. "From the start" restarts. The paragraph speaker buttons play from that paragraph.
  Leaving the story or switching audio off stops the voice.
- **Speed ladder** (absolute rates, independent of the voice-speed setting):
  - Slow 0.7×: always open.
  - Natural 1×: after one full listen at Slow, or once the questions are answered.
  - Fast 1.15×: after a full listen at Natural and the questions answered.
  A "full listen" means every sentence was heard at that speed (pausing is fine; skipping is not).
  Each full listen counts in `P.reading.listens` and marks the day as practised.
- **Listen first** (switch on the Read page, `P.listenFirst`, per user): the text is blurred, the questions
  open after one full listen ("Show the questions now" skips that), and the text appears once the questions
  are answered ("Show the text now" skips that).

## Not done / later

- Word-level highlighting via `onboundary` (not reliable with Android voices).
- Using the ladder in the daily set's listening block.
