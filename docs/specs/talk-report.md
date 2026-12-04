# Talk: end-of-chat report and fluency/accuracy switch

Roadmap item 3 (`docs/feature-roadmap.md`, P1 and P2 in the Talk section). Built Dec 2026.

## Decisions agreed with Chris

- **Fluency by default.** Every new conversation starts in Fluency mode: no corrections while chatting, all of
  them in the report at the end. The Talk page has a Fluency / Accuracy toggle that applies to the next
  conversation only; inside a chat, "Show them as I go" / "Save them for the end" switches for that chat.
- **Report = top errors + short coach note.** 3–5 errors worth fixing, grouped by rule, plus 2–3 lines from
  Claude: what went well, one phrase worth keeping (with audio), what to focus on next.
- **Feeding:** only the reported errors go into the mistake notebook (as "Correct this sentence" items,
  `src:'talk'`) and into the warm-up of the next daily set. If today's set hasn't started, it is rebuilt with
  them; otherwise they go into tomorrow's.

## How it works

- Every message is still checked as before (same call that writes the reply), in both modes; Fluency only hides
  the result. Rule statistics (`missRule`) and points are updated per message as before.
- "End and summarise" (the chat bar's button, the back gesture, or the partner ending the role-play) calls
  `finishChat()`: `pickReportErrors()` groups the non-slip edits of corrected messages by rule (or by kind when
  there is no rule), most frequent first, one message per group, at most 5, topped up to 3 with other corrected
  messages. Slip-only messages are never picked.
- The picked messages go to `addMistake()` and their ids to `P.talkQueue` (`{id, at}`). `talkTarget()` decides
  today vs tomorrow; an unstarted daily set is rebuilt at once.
- `buildDailyPlan()` fills the warm-up with up to 3 queued Talk errors (`{block:'warmup', nb, talk:true}`,
  labelled "From a conversation"), then yesterday's misses, then due rules: the warm-up stays 3 slots. Leftovers
  stay queued; entries older than 8 days or already learned are dropped.
- `coachNote()` is one extra Claude call; if it fails the report simply has no note.
- After the chat ends, every correction is shown inline above the report.

## Tests

`tests/talk-report.test.js`: default mode, hidden corrections, mid-chat switch, the ranking, notebook and queue,
today vs tomorrow, the warm-up item, no-message close; light and dark screenshots.
