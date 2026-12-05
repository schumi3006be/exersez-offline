# Listen: listening comprehension (first version, Dec 2026)

## Where it lives

The **Talk** tab is now the hub for spoken Romanian. At the top, under "Listen & speak", are two cards:

- **Listen** (new).
- **Speak**, moved here from Practice.

Below them, under "Conversations", is the Talk scenario list as before. The tab bar still has four tabs. Back from Listen or Speak goes to Talk (`parentOf()`, `TABOF`).

## A round

A round is three texts, about 5–8 minutes:

1. A **public announcement**: station, airport, supermarket, museum, bus or ferry. One speaker, with times, platforms, prices or delays.
2. A **voicemail**: a friend, a surgery, a landlord, a delivery. A reason for calling, a change and something to do.
3. A **conversation** between a woman and a man in an everyday place. The second speaker gets the phone's other Romanian voice if there is one; otherwise the same voice at a different pitch.

The level is A2 or B1, shared with Read (`P.storyLevel`).

- A2 texts are 5–7 short sentences.
- B1 texts are 8–11 sentences, with fillers (*păi, deci, adică, mă rog*) and contractions (*n-am, mi-a zis*).
- Numbers are written as words, so the voice says them the way people do.

Claude writes each text and its questions as JSON (`listenPrompt()`, `validListen()`). All three are requested at once when the round starts. Without Claude, three built-in texts are used (`LS_FALLBACK`). If one fails to generate, he can try again or use the built-in text of that kind.

## Listening and answering (per text)

- **Play limit:** 2 plays and 1 slow play (about 0.7× his voice speed). A play is used when it starts. After all answers, playing is unlimited (`lsPlay()`, `LS_PLAYS`, `LS_SLOWS`).
- The text plays line by line. Each line is one utterance with the speaker's voice, with a short pause, longer when the speaker changes (`lsNext()`, `lsVoice()`). A watchdog moves on when an Android voice never fires its end event, as in Read.
- **Gist first:** the questions are hidden until one full listen. Then the main-point question opens. The detail questions open once it is answered. "Show the questions now" is the way out if audio doesn't work.
- **Question types**, in English, so the test is about listening rather than reading:
  - `gist`: 4 options;
  - `detail`: 4 options;
  - `tf`: True / False / Not said;
  - `form`: 2–3 short fields such as platform, time, price or day. Not for conversations.
- **Form checking:** a field is right if it matches any accepted answer, ignoring "ora / la ora / linia / peronul / poarta" at the start and treating 14.30, 14,30 and 14h30 as 14:30 (`lsNorm()`). Otherwise the normal `compare()` applies, with diacritics and one-letter typos forgiven. Wrong fields show the expected answer.
- **Never wipe typing:** answering a question redraws only its own card. Playback updates only the player and the transcript highlight. Full redraws happen only when nothing can be typed yet: when the questions open, when the gist is answered, and when the text is done. Turning audio on or off redraws Listen only if no form field is being filled in.
- **Scoring:** each question is +10 points and counts in the "% right" total and in today's history (topic `listen`). `P.listen` holds `{seen, correct, texts, sets, listens, titles}`.

## After the last answer

- The title appears and the **transcript** is shown. Each line has a button to hear it slowly. Words can be tapped to look them up and "Save with this sentence" (`src:'listen'`). The first review is then "Fill the gap in a sentence you heard".
- Each question gets **"Where was it?"**, which highlights the line holding the answer, scrolls to it and plays it slowly.
- The score for the text. If the answer check changed anything, a note says how many questions it corrected.
- After three texts, a round summary with a score per text.

## Answer check

When a text arrives, a second, cheap call (`lsCheckPrompt()`, quick tier) reads the transcript and the questions. It judges, from the transcript alone, whether each answer is right, and especially whether "not said" really isn't said. It also adds other ways to write form answers.

`applyLsCheck()`:
- corrects an answer (for multiple choice, it must be one of the options);
- adds form answers;
- drops a question that can't be fixed, but never the gist and never once the questions are open;
- never changes an answered question.

Built-in texts aren't checked.

Tests: `tests/listen.test.js`.

## Roadmap: what this version leaves out

Roughly in the order I'd build them:

1. **Numbers by ear:** a 2-minute drill. Hear a price, time, date, phone number or age and type it in digits (*patruzeci și șapte*, *o mie nouă sute optzeci*, *douăzeci și unu de lei*). Built locally from a number-to-words function, so no AI is needed and the key is always right. It could also be a daily slot.
2. **"Which part did you miss?":** after a text, tap a transcript line he didn't catch. It goes into a listening review list and comes back later as a short dictation of that line, with the FSRS schedule like words.
3. **Listening in the daily set:** now and then, one Listen & read slot becomes a short announcement or voicemail with two questions, instead of the dictation.
4. **More text types:**
   - a weather forecast and a short news item (B1);
   - instructions (a recipe, directions, a ticket machine) with an "order the steps" question using tiles;
   - a Journey stop told by a guide, when he arrives there;
   - Talk scenarios replayed as dialogues he only hears.
5. **Inference questions** for B1: "What will he probably do next?", "Is she pleased?", using tone words like *din păcate* and *în sfârșit*.
6. **Speed ladder:** Slow / Natural / Fast as in Read. Natural opens after a round with most answers right at Slow, and the round remembers the speed.
7. **Topics from weak rules:** for example, a voicemail full of conditionals when the conditional is weak. Questions that depend on the rule's form ("Did she say she *would* come or she *will* come?").
8. **Shadowing:** a "Say this line" button on the transcript, linked to Speak (dictation shows what it heard).
9. **Romanian questions as an option** (as in Read), for when English questions feel too easy.
10. **Progress page:** listening accuracy over time and by text type, next to reading.
11. **Better audio, if it becomes possible:** a second voice for every dialogue, background sounds such as a station hall or a café, and accents. This depends on what the artifact runtime and the phone's speech engine allow. Today it is device text-to-speech only.
12. **Checking the Romanian of the transcript:** the answer check reads the questions, not the grammar of the text itself. A second pass could fix unnatural Romanian before playback.
