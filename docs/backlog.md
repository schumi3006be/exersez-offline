# Backlog

Items agreed with Chris that aren't in the research roadmap (`docs/feature-roadmap.md`). Newest last.

## UI rework

Status: idea, scope not decided yet. Added 3 Dec 2026.

Rework the app's look and layout. What exactly to change is still to be agreed with Chris; start by asking him
what bothers him most, then sketch options before building.

Observations from the 360×740 screenshots (Dec 2026), as starting points only:

- **Feedback is long on a phone.** After an answer, the verdict, explanation, table, audio line and "I wasn't
  finished" button often push **Next** to the bottom edge, and the exercise itself scrolls out of view.
- **Repeated information.** Feedback can say the same thing twice (e.g. "Correct: …" plus a full-sentence line).
- **Chip clutter.** The exercise header can carry 3–4 chips (block, topic, rule) that wrap onto two lines.
- **Long instructions** wrap to two lines at 360px ("Fill the gap with the right form of the noun").
- **Practice hub** is a long list of cards; the most-used entries aren't distinguished.
- **The header** (title + audio toggle + ornament band) takes about 70px on every screen, including sessions.

Constraints that stay: 360px width and thumb use first, light and dark themes, never wipe typed input
(see "Rules agreed with Chris" in CLAUDE.md), one HTML file.
