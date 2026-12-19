# Backlog

Items agreed with Chris that aren't in the research roadmap (`docs/feature-roadmap.md`). Newest last.

## UI rework

Status: first pass built 4 Dec 2026 (palette, theme switch, glass bars, tab bar, Today, Practice, Progress, finish screen). Second pass 4 Dec 2026: ideas 5 and 8 and the feedback length. Third pass 4 Dec 2026: ideas 3, 6, 7 and 9 (test: `tests/ui-second-pass.test.js`). All nine ideas are built. Added 3 Dec 2026.

Rework the app's look and layout.

### Agreed direction (4 Dec 2026)

Mockups: design canvas https://claude.ai/artifact/GAmSNgt1mb41obo4vn8AYU (Home, Exercise + feedback, Appearance,
Practice, Progress, daily set finished). Chris liked them, **with the tab bar**.

- **Warm palette.** Light: cream background `#FBF3E8`, terracotta accent `#B4471F`, dark-brown ink `#2A1D17`,
  gold `#8A5A00`, soft orange/amber glow blobs behind content. Dark: `#1A1314` background, accent `#F08A5D`,
  ink `#F6ECE4`, gold `#F2C066`.
- **Romanian flag colours only as small details:** a thin blue/yellow/red stripe under the wordmark and a folk
  cross-stitch ornament band on the Today card. Not as accent colours, not in gradients.
- **Glass (Android style) only on bars and sheets:** the floating tab bar, the exercise header, the feedback and
  retry sheets. Cards stay mostly opaque so text stays readable.
- **Theme switch:** Follow device / Light / Dark, on an Appearance sheet together with read-aloud and voice speed.
- **Tab bar:** Today, Practice, Talk, Progress (floating glass pill, active tab filled with the accent).
- **Fonts:** a clean sans for the interface, a serif for Romanian sentences and headings. No emoji, no illustrations.
- Touch targets at least 44px; 360px wide first.

### Further ideas (proposed 4 Dec 2026, not yet decided)

1. **Practice tab:** quick-drill tiles (verbs, nouns, words, mistake notebook), Read card, grammar topics sorted
   weakest first with a ring each. *Built.*
2. **Progress tab:** calendar, totals, right answers per topic, badge shelf, next badge, streak freezes. *Built*
   (the month calendar keeps its score colours).
3. **Talk tab:** scenario cards, corrections folded under each message, "End and summarise" (roadmap item 3). *Built*
   (cards with an icon, the Romanian title and how often each was done; in Accuracy each correction is one line,
   "✓ Correct · +5" or "✎ 2 things to fix · +2", the newest open, older ones a tap away).
4. **Finishing the daily set:** a full ring with a small tricolour burst, the day's numbers, streak and next
   badge. *Built* (with "Done"; the rules to review stay listed below).
5. **Short vibration** on Android for right / wrong (`navigator.vibrate`), with a switch to turn it off. *Built*
   (short tap right, double tap wrong and on the retry hint; on by default; switch in Appearance, per device).
6. **Springy motion** for sheets and the ring, switched off when the phone asks for reduced motion. *Built* (sheets
   spring up, feedback and new chat messages pop in, the Today ring grows when its value changes).
7. **Tablet layout:** side rail instead of the tab bar; exercise and feedback side by side. *Built* for screens
   900 px and wider (landscape tablet); portrait tablets keep the bottom bar and one column. The exercise is one
   column until answered, then the feedback and Next sit on the right.
8. **Text size slider** and a **"less glass"** switch (solid bars) for readability. *Built* as four steps
   (Small / Normal / Large / Larger, easier to hit than a slider) and a "Solid bars" switch, both in Appearance, per device.
9. **Streak-freeze shields** shown on Home next to the streak. *Built* (two slots, filled for each freeze held;
   tapping the streak explains freezes and shows progress to the next one).

Observations from the 360×740 screenshots (Dec 2026), as starting points only:

- *Addressed (second pass):* the correct answer is marked inside the full sentence instead of a separate
  "Correct" row, points sit as a pill next to the verdict, "I wasn't finished" is a one-line link at the end, the
  hint and look-up buttons disappear once answered, and chips stay on one line.
- **Feedback is long on a phone.** After an answer, the verdict, explanation, table, audio line and "I wasn't
  finished" button often push **Next** to the bottom edge, and the exercise itself scrolls out of view.
- **Repeated information.** Feedback can say the same thing twice (e.g. "Correct: …" plus a full-sentence line).
- **Chip clutter.** The exercise header can carry 3–4 chips (block, topic, rule) that wrap onto two lines.
- **Long instructions** wrap to two lines at 360px ("Fill the gap with the right form of the noun").
- **Practice hub** is a long list of cards; the most-used entries aren't distinguished.
- **The header** (title + audio toggle + ornament band) takes about 70px on every screen, including sessions.

Constraints that stay: 360px width and thumb use first, light and dark themes, never wipe typed input
(see "Rules agreed with Chris" in CLAUDE.md), one HTML file.

## Journey across Romania, second edition

**Removed from this offline edition on 19 Dec 2026** (decision D6 in `docs/specs/other-languages.md`); it stays in Exersez, where its spec and data live on. Agreed 4 Dec 2026. *Built 4 Dec 2026, photos included* (40 credited Wikimedia Commons photos in `app/places/`; see `docs/specs/journey.md`). Today: 13 stops București → Constanța (`JOURNEY`), one per finished daily set,
a 29-point outline map (`mapSVG()`), and a short Romanian text per stop on the finish screen and the Journey page.

- **About 40 stops** through every historical region (Muntenia, Oltenia, Banat, Crișana, Maramureș, Bucovina,
  Moldova, the Delta, Dobrogea, Transilvania), roughly 6 weeks per lap; the second lap goes the other way round.
  His current `journeyCount` carries over: nothing is lost, he continues from the matching point.
- **Better map:**
  - an accurate border from Natural Earth (public domain, via the `world-atlas` npm package), simplified;
  - region names, the Danube, the Carpathian arc and the Black Sea;
  - the route solid behind him and dashed ahead;
  - every reached stop can be tapped to open its page.
- **The arrival snippet stays** on the finish screen. Tapping it (or a reached stop on the map or in the Journey
  list) opens a **place page** with:
  - a **picture**: a freely licensed photo from Wikimedia Commons, made small for the phone and shipped as a file
    beside the app, with photographer and licence shown;
  - a **fact line**: region, known for, a local dish or regional word;
  - a **longer text in easy Romanian** (A2–B1, about 120–180 words) with Listen, Show in English, and tappable
    words that can be saved with their sentence.
- Texts and facts are **written into the app and checked**, not generated.
- Needs: this session's network to reach commons.wikimedia.org and upload.wikimedia.org (for the photos only).
  The photos make the artifact more than one file: the HTML stays one file, and the images sit in `app/places/`
  and are published beside it.

## Other languages

Status: decisions taken (Italian first, public app, packs downloaded on choice, Journey removed here), not started. Added 19 Dec 2026.

Open the trainer for languages other than Romanian through language packs. The analysis, the open decisions and the full backlog are in `docs/specs/other-languages.md`.
