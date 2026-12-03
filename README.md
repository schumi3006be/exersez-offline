# Exersez Română

A personal Romanian grammar and vocabulary trainer (A2–B1), built for an Android phone and published as a Claude artifact. It uses Claude to write fresh exercises, grade free answers and run role-play conversations.

**Features:** 22 grammar topics and themed vocabulary; gap fill, multiple choice, translation, word order, dictation and full conjugation tables; spaced repetition per rule and per word; a daily 10-minute set weighted to weak spots, with streak, points and badges; Talk (role-play) and Read (graded stories); a mistake notebook; mini-lessons; rule cheat sheets with German comparisons; and a "second opinion" button to dispute a correction.

## Layout

| Path | What |
|---|---|
| `app/exersez.html` | The whole app (one file, published as-is) |
| `tests/` | Playwright tests (`npm test`) |
| `scripts/check-syntax.js` | Syntax check of the app's script (`npm run check`) |
| `docs/feature-roadmap.md` | Research report with the prioritised feature ideas |
| `docs/research-notes/` | Notes behind the report |
| `CLAUDE.md` | Instructions and context for Claude Code |

The app only runs inside the Claude artifact runtime (AI, database and user identity come from it). Opened as a plain file, it loads but can only use its built-in sample exercises.
