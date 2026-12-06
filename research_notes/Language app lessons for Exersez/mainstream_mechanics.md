# Core loops and mechanics of mainstream language apps (as of Dec 2026), for Exersez offline

Research date: 6 December 2026. This builds on `docs/research-notes/mainstream_app_features.md` (feature lists, Romanian support, AI tutors), which these notes don't repeat.

**Method caveat.** In this session, page fetching was blocked for `blog.duolingo.com` and `barchart.com` (the host didn't resolve inside the sandbox). That means every finding below comes from search-engine summaries of the cited pages, not from reading each page in full. Numbers are quoted as the summaries gave them. Treat exact figures as "reported by the cited page, not re-checked here". Throughout, **[fact]** means a vendor or primary-source statement, **[opinion]** means reviewer or user commentary, and **[old]** means the source is from before 2024.

## 1. Core session loop: length, exercise types, order, new vs review mix

### Takeaway
The leading apps converge on short units (3–5 min for Busuu, Duolingo-style lessons, and 10–15 min for Babbel), built from a **fixed course skeleton with a pool of exercises per lesson**. Review is either folded into lessons (Duolingo) or kept as a separate queue fed by finished lessons (Babbel Review Manager, Busuu Smart Review, LingQ/Clozemaster SRS). The cloze-on-real-sentences apps (Clozemaster, Lingvist) have no "lesson" at all: a round is just N sentences, mixing new and due items.

### Cited Findings
- **Duolingo [fact]:** each course has "a predetermined course structure, with a specific sequence of lessons and a pool of exercises available for each of those lessons". AI only chooses *which* exercises from the pool a learner sees. — [Duolingo blog: Introducing Birdbrain](https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain); [IEEE Spectrum: How Duolingo's AI learns what you need to learn](https://spectrum.ieee.org/duolingo)
- **Busuu [fact/review]:** CEFR levels A1, A2, B1 and B2 (C1 for some courses such as Spanish and English), split into levels and units. Lessons are typically **3–5 minutes**, with about 10 minutes a day suggested, and there is a review lesson ("essentially a mock test") at the end of each stage. — [FluentU Busuu review](https://www.fluentu.com/blog/busuu-review/); [Top Ten Reviews: Busuu](https://www.toptenreviews.com/busuu-review)
- **Busuu Smart Review [fact]:** it "saves all the grammar and vocab you learn in lessons" in one place. Premium Grammar Review and Vocabulary Review bring back the items the learner struggled with. — [Busuu App Store listing](https://apps.apple.com/us/app/busuu-language-learning-app/id379968583); [LingQ blog: Busuu review (vendor, competitor)](https://www.lingq.com/blog/busuu-review/)
- **Babbel [fact]:** each completed lesson adds its new vocabulary to the Review Manager. A well-known word may come up only about once a month. Review runs in **four modes**, including flashcards, and custom collections are possible. Babbel calls SRS "a memorization tool, not a teaching tool". — [Babbel support: Memorizing vocabulary](https://support.babbel.com/hc/en-us/articles/360037496932-Memorizing-vocabulary); [Babbel: spaced repetition](https://www.babbel.com/spaced-repetition-language-learning)
- **Clozemaster [fact/review]:** the user sets the number of sentences per round (Pro). The **Fluency Fast Track** has levels of 1,000 sentences per 1,000 words, ordered by frequency. Each target word appears **once** per deck, whereas the Frequency decks can show a word in up to 10 sentences. — [Clozemaster Pro](https://clozemaster.com/pro); [Clozemaster forum: Fast Track or Common Words?](https://forum.clozemaster.com/t/fast-track-or-common-words/49559)
- **Clozemaster [opinion]:** users call the Fast Track's single appearance per word too thin ("seeing a word just 4 times is certainly not enough"). — [Clozemaster forum](https://forum.clozemaster.com/t/fast-track-or-common-words/49559)

### Inferences
- Exersez's daily set (blocks: warm-up, contrast, nouns, words…) already matches the "fixed skeleton + exercise pool" model. Duolingo's lesson pool per node is the same idea as `BANK.by[rule]`.
- Babbel's "SRS is for memorising, not teaching" framing supports keeping new-rule introduction (sheets, first exposures) separate from FSRS review in Exersez.
- The Clozemaster complaint suggests each rule and word needs **several different sentences** before it counts as known. Exersez's ≥12 bank items per rule already gives that variety; just avoid repeating the same sentence for successive reviews (the `P.bankSeen` least-recent pick already does this).

### Gaps
- Babbel's exact lesson-internal order (presentation → practice → review) and Mondly/Drops session mechanics weren't found in this pass. Drops' 5-minute timer loop is widely described but no source was retrieved here.
- No official statement was found of how Duolingo mixes review into path lessons in 2025–2026 (Practice Hub vs "legendary" vs personalised practice).

## 2. How each app decides what to show next

### Takeaway
Three families: (a) **population-trained difficulty or recall models**: Duolingo's half-life regression (HLR, 2016) for word strength plus Birdbrain (an exercise-difficulty predictor) feeding a Session Generator, and Lingvist's per-word recall model targeting about 80% recall; (b) **user-tunable SRS**: Anki FSRS, Clozemaster's fixed mastery ladder (1/10/30/180 days, editable on Pro), Babbel and LingQ (undisclosed); (c) **frequency-first ordering** for new material: Clozemaster Fast Track, Lingvist. No vendor except Duolingo has published its algorithm.

### Cited Findings
- **Duolingo HLR [fact, old (2016)]:** Settles & Meeder, "A Trainable Spaced Repetition Model for Language Learning", ACL 2016. Tested on more than 12 million practice sessions, HLR beat Leitner, Pimsleur and logistic regression. Duolingo's blog says its error is "nearly half" that of the Leitner method it used before. In a live user study, HLR improved **daily student engagement by 12%**. Code and data are public. — [ACL Anthology P16-1174](https://preview.aclanthology.org/landing_page/P16-1174); [Duolingo blog: How we learn how you learn](https://blog.duolingo.com/how-we-learn-how-you-learn); [mailing-list quote of abstract](https://www.mail-archive.com/mnemosyne-proj-users@googlegroups.com/msg09645.html)
- **Independent re-evaluation [fact]:** Zaidi et al. 2020 (Cambridge) report MAE of 0.214 for Leitner, 0.195 for HLR and 0.130 for HLR with lexeme tags. Word complexity is "highly informative": complex words have steeper forgetting curves. — [Zaidi et al. 2020](https://www.cl.cam.ac.uk/~apc38/pubs/zaidi_et-al_2020.pdf)
- **2026 follow-up [fact]:** a mixed-effects HLR, with random effects fed into a random forest, for explainable and personalised spacing on Duolingo data. — [PMLR v339: Revisiting HLR](https://proceedings.mlr.press/v339/ilidio26a.html)
- **Birdbrain [fact, old (2020)]:** predicts the probability that *this* learner gets *this* exercise right. The Session Generator uses those predictions to choose exercises from the lesson pool at the right difficulty and to skip mastered topics. It first ran in "shadow mode" (predictions only logged). It is reported to retrain nightly on the previous day's ~500M exercises. Its share of personalised lessons was ">20%" per Duolingo vs 12% per VentureBeat (conflicting, 2020). — [Duolingo blog: Birdbrain](https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain); [VentureBeat 2020](https://venturebeat.com/2020/08/18/how-duolingo-uses-ai-in-every-part-of-its-app/); [IEEE Spectrum](https://spectrum.ieee.org/duolingo)
- **Lingvist [fact, vendor]:** schedules a repetition when predicted recall falls to about **80%**. The model starts from a population forgetting curve and "every single answer you submit becomes an input for your personal model". — [Lingvist blog: spaced repetition](https://lingvist.com/blog/spaced-repetition-in-learning/). A Lingvist talk deck describes predicting already-known words from similar learners' histories (to skip them) and fitting forgetting curves for interval choice. — [SlideShare: Lingvist statistical methods](https://www.slideshare.net/slideshow/lingvist-statistical-methods-in-language-learning/72735203) [old]
- **Clozemaster [fact]:** mastery steps of 0/25/50/75/100%. Default review intervals are **1, 10, 30 and 180 days**, based on how many correct answers in a row. A miss can drop a sentence back to 0%, which a user calls "a bit too drastic". Pro users can edit the intervals. — [Clozemaster FAQ](https://www.clozemaster.com/faq); [Clozemaster forum](https://forum.clozemaster.com/t/the-100-learned-issue-and-suggested-solutions/9655/29); [Clozemaster Pro](https://clozemaster.com/pro). StoryLearning says 100% comes on the 4th correct answer (about day 41), which conflicts with the FAQ's framing. — [StoryLearning](https://storylearning.com/clozemaster-review)
- **Babbel [fact]:** spaced repetition with an undisclosed algorithm. — [Babbel support](https://support.babbel.com/hc/en-us/articles/360037496932-Memorizing-vocabulary)
- **LingQ [opinion]:** users say the SRS promotes words too aggressively and that the queue outgrows what they can review when many words are saved. Heavy users find it "fundamentally useless" next to Anki. — [LingQ forum: Illusion of Learning](https://forum.lingq.com/t/lingq-the-illusion-of-learning/975663); [LingQ forum: cancelling after 6 months](https://forum.lingq.com/t/why-im-cancelling-my-subscription-after-6-months-of-devoted-usage/73112); [LingQ forum: flashcard algorithm](https://forum.lingq.com/t/has-the-flashcard-review-algorithm-changed/25479)

### Inferences
- Exersez's FSRS per rule and word is at least as principled as anything the commercial apps disclose. Lingvist's 80% target sits below Exersez's 0.85–0.95 choices, which is fine for one motivated learner.
- **Copyable, offline:** a tiny Birdbrain-like step. Exersez already knows per-rule recall (`fRecall()`), so when several bank items are eligible it could prefer items whose *type* (gap vs translation vs tiles) suits current strength: recognition (MC, tiles) when stability is low, production (typed translation) when high. That is "right difficulty" without a population model.
- Zaidi's finding (complex words forget faster) supports giving long or irregular nouns and verbs a higher initial FSRS difficulty.
- **Avoid:** Clozemaster's "one miss → back to 0%" and LingQ's unbounded queue. FSRS already handles the first. For the second, cap new words saved per day, or warn when the forecast load exceeds X/day (`reviewsPerDay()` exists).

### Gaps
- Whether Duolingo still uses HLR in 2026, or has replaced it with Birdbrain or transformer models, couldn't be confirmed: the Duolingo blog was unreachable.
- Memrise's 2025 scheduler and Busuu's Smart Review algorithm aren't public.

## 3. How course content is produced and structured

### Takeaway
Duolingo is the only app with public data. It builds a base course and adapts it across languages ("shared content"), now generated and validated with generative AI: 148 new courses in April 2025, mostly A1–A2. Grading compares answers to expert-curated lists of accepted translations (more than 200 per exercise on average), which are grown by learner reports triaged by machine learning. Busuu and Babbel are CEFR-labelled and editor-written. Clozemaster uses mined sentence corpora (Tatoeba-style) ordered by word frequency.

### Cited Findings
- **Accepted answers [fact]:** an average Duolingo translation exercise has **more than 200** acceptable answers; long sentences can have up to **30,000**. Learners file about **200,000 reports a day**, most often "my answer should have been accepted". An ML model ranks reports by how likely they are to be valid so staff review those first; accepted ones are added to the list. — [Duolingo blog: How user reports improve course content](https://blog.duolingo.com/how-user-reports-improve-course-content); [Duolingo blog: ML prioritises course improvements](https://blog.duolingo.com/how-machine-learning-helps-duolingo-prioritize-course-improvements)
- **Criticism [fact, study]:** a 2026 study of Duolingo's Chinese–English course found translations that kept the meaning but were rejected because they didn't match the predefined format. — [BINUS: Evaluating the Chinese–English translations in Duolingo (Apr 2026)](https://english.binus.ac.id/2026/04/27/evaluating-the-chinese-english-translations-in-duolingo/)
- **AI-built courses [fact]:** on 30 Apr 2025 Duolingo launched **148 courses created with generative AI**, more than doubling its catalogue, mostly at CEFR **A1–A2**, with higher levels "planned". Its stated method is "using generative AI to create and validate content" from a shared base course. — [TechCrunch, 30 Apr 2025](https://techcrunch.com/2025/04/30/duolingo-launches-148-courses-created-with-ai-after-sharing-plans-to-replace-contractors-with-ai); [Bloomberg Law](https://news.bloomberglaw.com/ip-law/duolingo-more-than-doubles-courses-as-ai-firstpush-draws-heat)
- **Backlash [opinion]:** users worried about inaccurate content and about the "AI-first" memo replacing contractors; some deleted the app. No independent quality evaluation was found. — [The 74](https://www.the74million.org/article/as-duolingo-turns-to-ai-some-users-say-language-app-has-joined-the-dark-side/); [TechCrunch](https://techcrunch.com/2025/04/30/duolingo-launches-148-courses-created-with-ai-after-sharing-plans-to-replace-contractors-with-ai)
- **Busuu [fact]:** courses are CEFR-labelled A1–B2 (C1 for some). — [FluentU Busuu review](https://www.fluentu.com/blog/busuu-review/)
- **Memrise [fact]:** the 2025 "new experience" supports **only official content**. Community courses were kept on a separate site through 2025, and user Wordlists were reworked after backlash. — [Memrise: new experience](https://explore.memrise.com/new-experience); [Memrise blog: changes](https://www.memrise.com/blog/changes-to-the-memrise-app)
- **Ling (small competitor) [fact]:** has the same "report an alternative answer" flow. — [Ling help](https://help.ling-app.com/en-us/faqs/why-do-you-only-accept-certain-answers-and-how-to-report-alternatives)

### Inferences
- The accepted-answer problem is the main hazard for Exersez's offline step 5 (local grading). Duolingo needs about 200 alternatives per sentence even for short items. Exersez should prefer **constrained production** (gap fill, tiles, single inflected forms, which `nounCheck()`/`verbItems()` already handle well) over open translations, and keep a lightweight **"I was right" → add to local accepted list** button. That is a one-user version of Duolingo's report queue; it could also be exported so new bank alternatives can be added at the next build.
- Duolingo's ML triage isn't needed for one user. A simple log of overridden answers (`P` field), reviewed when the bank is rebuilt, achieves the same thing.

### Gaps
- Sentence-bank sizes for Babbel, Busuu and Lingvist aren't published. Clozemaster's source corpora (Tatoeba, OpenSubtitles) are widely reported but weren't confirmed here.

## 4. Motivation design: what works and what backfires

### Takeaway
Duolingo's published numbers show that **streak mechanics move retention by a few percent per tweak**, and that one-off "comeback" events can be large: Streak Revival (June 2026) brought back about 15.4M learners. The 2025 switch from Hearts (mistakes cost lives) to **Energy** (every exercise costs energy) was framed as "don't punish mistakes" but was widely resented as a free-tier throttle. Leagues and XP draw the most consistent criticism: they reward farming easy lessons over learning, especially past A2.

### Cited Findings
- **Daily goal separated from streak [fact, A/B]:** +3.3% Day-14 retention, +1% daily active learners, +10.5% share of daily learners on a streak (relative changes). Just over half of daily learners have a 7+-day streak, up from about a third a year earlier. — [Duolingo blog: Improving the streak](https://blog.duolingo.com/improving-the-streak)
- **Streak animation [fact, A/B]:** +1.7% chance that a brand-new learner is still active on day 7. — [Duolingo blog: How the streak builds habit](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- **Streak Freeze [fact, no number]:** keeps learners going through a skipped day or two; later up to 2 freezes can be equipped. No published A/B figure was found; a 21% churn-reduction claim in a portfolio case study has no primary source. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit); [portfolio case study (unverified)](https://jiwonvyoo.github.io/portfolio/case/duolingo/duo.html)
- **Correlational [fact, not causal]:** learners with a 7-day streak are 2.4× more likely to come back the next day. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit); interview summary: [Lenny's Newsletter: behind Duolingo streaks](https://www.lennysnewsletter.com/p/behind-the-product-duolingo-streaks)
- **Friend Streak [fact]:** a product write-up exists — [Duolingo blog: product lessons from Friend Streak](https://blog.duolingo.com/product-lessons-friend-streak/) (not fetched).
- **HLR → engagement [fact, old]:** better review scheduling alone raised daily engagement 12%. — [ACL 2016](https://preview.aclanthology.org/landing_page/P16-1174)
- **2026 investor data [fact]:** Q4 2025 DAU 52.7M (+30% YoY), with management saying it would prioritise user growth over monetisation in 2026. Q2 2026 DAU 58.7M (+23% YoY). **Streak Revival**: a one-time June 2026 event let learners restore their longest-ever streak by doing three lessons; about 15.4M revived, nearly 8M of whom had no active streak. Current-user retention rate is at an all-time high of 84%, attributed to a feature called "Green Machine" (not described in the summary). — [Duolingo Q4/FY2025 shareholder letter](https://investors.duolingo.com/node/11661/html); [Duolingo Q2 2026 results (Barchart/GlobeNewswire)](https://www.barchart.com/story/news/3672969/duolingo-reports-second-quarter-2026-results); [The Next Web](https://thenextweb.com/news/duolingo-engagement-over-monetization-ai-language)
- **Hearts → Energy [fact]:** testing began about 3 July 2025. Free users get 25 energy instead of 5 hearts. Energy is used on **every exercise regardless of correctness** (wrong answers still cost). It refills via gems, and Super/Max have unlimited energy. Duolingo's rationale: one heart lost per mistake "was not the most effective way to support learning". — [Duolingo blog: Energy](https://blog.duolingo.com/duolingo-energy/); [Duolingo fandom wiki: Energy](https://duolingo.fandom.com/wiki/Energy)
- **Energy backlash [opinion]:** several Change.org petitions; a reviewer quit, saying free users "can no longer meaningfully learn". — [Android Authority: quitting over energy](https://www.androidauthority.com/quitting-duolingo-energy-system-3599842/); [Change.org petition](https://www.change.org/p/duolingo-hearts-not-energy)
- **Gamification misuse [fact, study]:** a 2022 qualitative study documents learners fixating on gamification (XP, leagues) at the expense of learning. — [arXiv 2203.16175](https://ar5iv.labs.arxiv.org/html/2203.16175)
- **Leagues and XP [opinion]:** users describe repeating easy phrases for league XP and becoming "good at Duolingo" rather than French. PCWorld: you end up caring about streaks and leagues instead of learning milestones. — [PCWorld: Why I fell out of love with Duolingo](https://www.pcworld.com/article/2924235/why-i-fell-out-of-love-with-duolingo.html); [dev.to analysis](https://dev.to/pocket_linguist/why-duolingos-gamification-works-and-when-it-doesnt-1d4); [Hacker News thread](https://news.ycombinator.com/item?id=44100035)
- **Counterpoint [opinion]:** even critics credit the streak with making study habitual for millions. — [dev.to](https://dev.to/pocket_linguist/why-duolingos-gamification-works-and-when-it-doesnt-1d4)

### Inferences
- **Copy:** daily goal kept separate from the streak (a streak day = any meaningful practice; the goal = the full set). Exersez already distinguishes `setFinished()` from partial and frozen days. Small celebration animations (evidence +1.7% D7) are cheap. Freezes plus a weekly goal are already built. A **"revive your longest streak by doing 3 sets"** comeback offer after a long break is a proven, cheap, offline mechanic (Streak Revival) worth considering if Chris ever lapses.
- **Avoid:** anything that throttles or punishes mistakes (Hearts, Energy). Leagues are pointless for one learner, and XP for easy items invites farming. Exersez's points could be weighted by difficulty and retrievability (more points for recalling a low-recall rule) rather than by volume.
- HLR's +12% engagement result suggests **good scheduling is itself a motivation feature**: items at the right difficulty feel rewarding. This is consistent with FSRS's retention setting.

### Gaps
- What "Green Machine" is couldn't be confirmed; the letter text wasn't fetched.
- No published A/B data was found on notifications (Duolingo's bandit-based reminder research exists but wasn't retrieved this pass), on leagues, or on Energy's effect on learning.

## 5. What works offline

### Takeaway
Offline support is weak across the market and getting weaker as apps move to cloud AI. Memrise's 2025 new app has **no offline mode at all**. Busuu offline is a Premium feature. Duolingo offline is limited (a few downloaded lessons in the current unit, streak syncs later, speech recognition online-only), and its rules are documented mostly by unofficial sources. Anki is the reference for full offline use. A fully offline, no-account PWA is itself a differentiator.

### Cited Findings
- **Memrise [fact]:** the new app "relies on cloud-based tools, so an internet connection is required… there will be no offline mode at this time". — [Memrise: new experience FAQ](https://explore.memrise.com/new-experience)
- **Busuu [review]:** lessons can be downloaded; offline mode, review tools and certificates are Premium. — [FluentU Busuu review](https://www.fluentu.com/blog/busuu-review/); [Top Ten Reviews](https://www.toptenreviews.com/busuu-review)
- **Duolingo [unofficial, conflicting]:** some lessons in the current unit can be done offline (claims range from "up to 3" to "about an hour"). XP is earned offline, but the streak only updates after reconnecting. Speech exercises need the server. Sources disagree on whether offline needs Super. — [Candid.Technology](https://candid.technology/does-duolingo-work-offline/); [GIGA (German)](https://www.giga.de/artikel/duolingo-offline-modus-so-funktioniert-es/); [Duolingo Guides](https://duolingoguides.com/duolingo-offline-mode/)
- **Mondly [vendor]:** works offline (from the earlier notes). — [Ling blog](https://ling-app.com/blog/apps-to-learn-romanian/)

### Inferences
- Exersez's "streak counts offline, no sync wait" is better than Duolingo's offline behaviour. Keep the date logic local-device-time and never make streak credit depend on a server.
- Anki, AnkiDroid and Clozemaster offline behaviour wasn't verified in this pass. AnkiDroid is generally known to work fully offline with optional AnkiWeb sync (unverified here).

### Gaps
- No official Duolingo help-centre page was retrieved; the exact offline lesson types and cap are unconfirmed.
- Babbel, Lingvist, LingQ and Clozemaster offline support weren't confirmed in this pass.

## 6. What intermediate (A2–B2) adult users criticise

### Takeaway
The common thread is a **plateau after the beginner path**: content thins out (Duolingo's new AI courses stop at A2; Romanian ends around A2), gamification turns into obligation, and grading rejects valid answers. Memrise users lost their custom decks and offline use in the 2025 rebuild. LingQ users find the SRS weak and the review queue overwhelming. Clozemaster users find mastery resets harsh and Fast Track repetition too thin.

### Cited Findings
- **Duolingo [opinion]:** progress "becomes slower and less visible" at B1+, and gamification "feel[s] more like obligations than rewards". Learners report plateaus after months of use. — [dev.to](https://dev.to/pocket_linguist/why-duolingos-gamification-works-and-when-it-doesnt-1d4); [G2 Learn: Does Duolingo work?](https://learn.g2.com/does-duolingo-work)
- **Duolingo [opinion]:** after paying for Super, the app felt too easy and less meaningful. — [PCWorld](https://www.pcworld.com/article/2924235/duolingo-got-easier-when-i-paid-for-it-that-was-the-problem.html)
- **Duolingo [fact]:** valid answers are rejected when they don't match the predefined format. — [BINUS 2026](https://english.binus.ac.id/2026/04/27/evaluating-the-chinese-english-translations-in-duolingo/)
- **Memrise [opinion]:** early-2025 reviews complain about losing self-made decks and the total-words-known count; one user would "pay $20 for Memrise Classic". — [unitQ scorecard](https://unitq.com/unitq-scorecards/memrise); [Memrise blog: team update Q&A](https://www.memrise.com/blog/team-update-questions)
- **LingQ [opinion]:** steep learning curve and unintuitive navigation; the SRS queue grows faster than it can be cleared; known-word counts get inflated; the paywall is needed for real progress. Users praise watching the known-word count climb. — [Lingopie LingQ review](https://lingopie.com/blog/lingq-review/); [LingQ forum](https://forum.lingq.com/t/lingq-the-illusion-of-learning/975663); [All Language Resources](https://www.alllanguageresources.com/lingq-review/)
- **Clozemaster [opinion]:** a miss resetting to 0% is too drastic; Fast Track exposure is too thin. — [forum](https://forum.clozemaster.com/t/the-100-learned-issue-and-suggested-solutions/9655/29); [forum](https://forum.clozemaster.com/t/fast-track-or-common-words/49559). Reviews say it "shouldn't be used alone" (no grammar teaching). — [FluentU Clozemaster review](https://fluentu.com/blog/reviews/clozemaster)
- **Busuu [opinion, mixed]:** users praise practice that targets weak words. Free-tier limits (ads, locked review and offline) are the main complaint. — [Trustpilot Busuu](https://uk.trustpilot.com/review/busuu.com); [Top Ten Reviews](https://www.toptenreviews.com/busuu-review)
- **New entrants [fact]:** the 2025–2026 newcomers are AI-tutor-first (Praktika: avatar tutors with distinct accents, $35.5M raised May 2024; Speak: "AI Tutor Call" for Premium Plus, EN/ES first). Neither offers Romanian or offline use according to the listings found. — [Praktika App Store](https://apps.apple.com/us/app/-/id1624701477); [CB Insights](https://www.cbinsights.com/compare/praktikaai-vs-speak-2); [Android Authority: Speak AI Tutor Call](https://androidauthority.com/speak-ai-tutor-call-3725246)

### Inferences
- For an A2–B1 learner, Exersez's strengths (explicit Romanian grammar rules, contrast sets, case and article tables, forgiving-but-noted diacritics) address the exact plateau complaints. Its risks mirror them:
  1. Rejecting valid alternatives in typed translations: add "I was right" plus an accepted-list log.
  2. Making the bank feel repetitive once all ~1,400 items have been seen: track `P.bankSeen` coverage per rule and surface "you've seen every item for rule X" so new items can be written in.
  3. Gamification becoming the goal: keep points secondary to visible skill progress (recall per rule, known words).
- LingQ's loved metric, a climbing known-word count, is cheap offline: count words with FSRS stability above a threshold and show it on Progress (it may already be partly covered by totals).
- Keep custom input (saved words from Read and the Journey) under the user's control: Memrise's loss of user decks was its most resented change.

### Gaps
- Direct r/languagelearning threads weren't retrieved (search returned secondary summaries). Reddit evidence here is therefore second-hand and anecdotal.
- No A2–B2-specific satisfaction survey was found for any app.
- Mondly/Drops user criticism and Babbel intermediate criticism weren't covered in this pass.
