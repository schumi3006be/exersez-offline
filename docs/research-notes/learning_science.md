# Learning science and SLA research for a self-study practice app (adult A2–B1 learner)

Evidence-strength scale used below: **Strong** = several meta-analyses that agree; **Moderate** = one or two meta-analyses, or meta-analyses with notable heterogeneity or few studies; **Weak/Contested** = single studies, studies with a conflict of interest, or meta-analyses that disagree.

## Spaced repetition and scheduling algorithms (SM-2, FSRS, Leitner): what is the evidence, and what does modern scheduling add?

### Takeaway
Spacing is one of the most robust findings in learning science (**Strong**). The best gap between reviews grows with how long you need to remember the material, so an app should use expanding, adaptive intervals rather than fixed ones. FSRS predicts recall better than SM-2 on nearly every user's data in a large open benchmark. The practical gain is fewer reviews for the same retention plus a target-retention setting the user can choose. The benchmark comes from FSRS's own developers, so treat it as **Moderate**.

### Cited Findings
- Cepeda et al. (2006) meta-analysed 839 assessments of distributed practice from 317 experiments in 184 articles on verbal recall. They found that the inter-study interval (ISI) and the retention interval interact: the ISI that gives the best retention grows as the retention interval grows. They also looked at expanding ISI schedules. — [PubMed: Cepeda et al. 2006, Psychological Bulletin](https://pubmed.ncbi.nlm.nih.gov/16719566/)
- In L2 incidental vocabulary learning, encounters spread over several sessions gave larger gains than encounters massed in one session. The advantage was clearer on delayed posttests, and spacing was one of only two moderators still relevant for delayed gains. — [Webb, Uchihara & Yanagisawa 2023, Language Teaching meta-analysis](https://core-prod.cambridgecore.org/core/product/E38E3468FD2090B1FA3051051DE8E70C)
- Open spaced-repetition benchmark: about 10,000 Anki collections and about 350 million reviews after filtering (about 727 million before). Metrics are log loss, RMSE (bins) and AUC. — [Expertium, Benchmark of Spaced Repetition Algorithms](https://expertium.github.io/Benchmark.html)
- In that benchmark FSRS-6 beats SM-2 by log loss for 99.6% of users. FSRS-6 beats FSRS-5 in 88.2% of collections, and FSRS-6 with optimised parameters beats default parameters in 84.3%. — [Expertium benchmark](https://expertium.github.io/Benchmark.html)
- Caveats from the benchmark itself:
  - SM-2 was not designed to output recall probabilities, so the author had to add an approximate converter. That makes the SM-2 comparison "not fair".
  - The author co-develops FSRS.
  - Leitner and fixed intervals are not benchmarked.
  - Proprietary SuperMemo versions cannot be tested.
  - Duolingo's half-life regression (HLR) model reached an AUC of only 0.633.
  - A neural model (RWKV) beats FSRS on all three metrics.
  
  — [Expertium benchmark](https://expertium.github.io/Benchmark.html)
- Anki ships FSRS as an alternative to its SM-2-derived default (Anki FAQ on algorithms). — [Anki docs](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm.md); history of FSRS adoption — [LessWrong: the history of FSRS for Anki](https://www.lesswrong.com/posts/G7fpGCi8r7nCKXsQk/the-history-of-fsrs-for-anki)

### Inferences
- **Feature:** Schedule every reviewable item (word, chunk, grammar pattern) with FSRS, for which open-source implementations exist. Let the user set a target retention (for example 85–90%) instead of hard-coding intervals. Re-optimise parameters per user once they have enough reviews; per-user optimisation beat defaults in 84% of collections.
- **Feature:** Use a modern scheduler for whole grammar exercises and sentence patterns too, not only for flashcards.
- The main benefit of modern scheduling over SM-2 is efficiency: more accurate predictions mean fewer reviews for the same retention. It does not change whether spacing works at all. A Leitner box is an acceptable fallback for a minimum viable product (MVP).
- Plan for missed days. A model that tracks memory state handles late reviews more gracefully than SM-2's fixed multipliers, and that fits the self-learner's irregular schedule.

### Gaps
- I found no head-to-head learning-outcome trials (as opposed to prediction-accuracy benchmarks) comparing FSRS, SM-2 and Leitner. The benchmark measures prediction, not proficiency.
- I could not open the full Cepeda 2006 text to get optimal-gap ratios. The commonly quoted rule of thumb is a gap of about 10–20% of the retention interval, from Cepeda et al. 2008, but I did not verify it in this session.
- Independent (non-developer) replication of the FSRS benchmark was not found.

## Retrieval practice, interleaving, desirable difficulties, generation effect: effect sizes and translation to exercise design

### Takeaway
Retrieval practice is strongly supported (**Strong**): g ≈ 0.5 versus restudying and ≈ 0.6–0.7 overall. Interleaving is **Moderate and contested for language**: it helps with confusable categories but *hurt* word learning in the main meta-analysis. Exercises should therefore make the learner produce answers. Romanian grammar categories that are easy to confuse should be interleaved, but brand-new vocabulary should not be mixed indiscriminately.

### Cited Findings
- Adesope, Trevisan & Sundararajan (2017) meta-analysed 118 articles with 272 effect sizes and 15,427 participants. Practice tests beat all comparison conditions: g = 0.61 with a fixed-effects model and 0.70 with random effects. — [Adesope et al. 2017, Review of Educational Research (PDF)](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/)
- Within that meta-analysis:

  | Comparison or moderator | Hedges' g |
  |---|---|
  | Practice tests vs restudying | 0.51 (k = 195) |
  | Practice tests vs filler or no activity | 0.93 |
  | Mixed formats | 0.80 |
  | Multiple-choice | 0.70 |
  | Free recall | 0.62 |
  | Cued recall | 0.58 |
  | Short answer | 0.48 |
  | Retention interval 1–6 days | 0.82 |
  | Retention interval 7–42 days | 0.69 |
  | Retention interval under 1 day | 0.56 |
  | Feedback given | 0.63 |
  | No feedback | 0.60 |

  The difference between feedback and no feedback was not significant (Q = 0.46). Fail-safe N values suggest publication bias is unlikely. — [Adesope et al. 2017](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/)
- Brunmair & Richter (2019) meta-analysed interleaving: 59 studies with 238 effect sizes. Interleaved practice beat blocked practice at g = 0.42 overall, g = 0.67 for paintings and g = 0.34 for maths. **For words, blocking beat interleaving (g = −0.39).** Interleaving helps more when items from different categories look similar, when items within a category look less alike, and when the material is complex. — [PubMed: Brunmair & Richter 2019, Psychological Bulletin](https://pubmed.ncbi.nlm.nih.gov/31556629/)

### Inferences
- **Feature, retrieval first:** The default exercise should be "produce the answer". Examples: type the correct article or case ending, conjugate the verb, translate a sentence from German or English into Romanian. Re-reading or recognising should not be the default.
- **Feature, mixed formats:** Rotate exercise formats (cloze, multiple choice, typing, sentence building), since mixed formats had the largest effect (g = 0.80).
- **Feature, interleave confusable grammar:** Mix exercises on contrasts that are easy to confuse once each has been introduced. For Romanian these include:
  - definite vs indefinite article
  - nominative/accusative vs genitive/dative forms
  - the "să" subjunctive vs the infinitive
  - the perfect compus vs the imperfect
  
  The meta-analysis found interleaving works best when categories are hard to tell apart. This is an inference from non-language materials.
- **Caution:** Introduce new vocabulary in blocked or thematic sets first, and interleave only at review time. The meta-analysis found blocking better for words.
- Desirable difficulty: make retrieval effortful but achievable. A high but not perfect target retention (about 85–90%) in the scheduler puts this into practice.

### Gaps
- I did not retrieve a meta-analysis of the generation effect in this session. Bertsch et al. (2007, Memory & Cognition) is commonly cited at about d = 0.40, but this is unverified here and should be checked before quoting.
- Bjork's "desirable difficulties" framework is conceptual. I did not find a single pooled effect size for it.
- There is little SLA-specific evidence on interleaving *grammar* categories (as opposed to vocabulary). Most interleaving work uses maths or visual categories.

## Corrective feedback in SLA: recasts vs explicit correction vs metalinguistic feedback (best for grammar?)

### Takeaway
Corrective feedback (CF) reliably helps grammar development, with durable effects (**Strong**). Which type works best is **contested**. Classroom meta-analyses favour prompts and explicit or metalinguistic feedback over recasts, but some later syntheses find recasts strong. For a text-based app, explicit correction plus a short metalinguistic explanation is the best-supported design. Immediate feedback is the safer default in text and computer-mediated settings.

### Cited Findings
- Lyster & Saito (2010) meta-analysed 15 classroom studies (N = 827). CF had "significant and durable effects". Prompts produced larger effects than recasts, and effects were largest on free constructed-response measures. Longer treatments produced larger effects. Younger learners benefited more than older ones. Second- vs foreign-language setting did not matter. — [Cambridge: Lyster & Saito 2010, SSLA](https://www.cambridge.org/core/product/4999EE1C8379B2BF026B148EAF373CA1)
- A meta-analysis of 15 studies with Korean EFL learners found these effect sizes (Cohen's d):

  | Feedback type | d |
  |---|---|
  | Written metalinguistic | 1.99 |
  | Direct written correction | 1.54 |
  | Oral recasts | 1.08 |
  | Oral metalinguistic | 0.89 |
  | Indirect written | 0.88 |
  | Elicitation | 0.36 |

  Recasts beat prompts there, the opposite of Lyster & Saito. Explicit written feedback was strongest for complex features such as articles and hypothetical conditionals. Direct and indirect written CF were *negative* for the simple past (d = −0.31 and −0.59). — [Asian-Pacific Journal of Second and Foreign Language Education, 2020 (Springer)](https://link.springer.com/article/10.1186/s40862-020-00097-9)
- Goo & Mackey (2013) argue that "making a case against recasts is neither convincing nor useful", which shows the recast debate is unresolved. — cited in [Springer 2020 article](https://link.springer.com/article/10.1186/s40862-020-00097-9)
- On timing, a systematic review of 20 studies (2006–2021) found:
  - About half the studies favoured immediate over delayed CF, 7 found no difference, and 3 favoured delayed CF. The 3 pro-delayed studies had validity problems.
  - Text-based computer-mediated communication (CMC) generally favoured immediate feedback.
  - With explicit CF, most studies found no difference between timings.
  - Implicit and hybrid CF favoured immediate feedback.
  
  The review concludes there is "no definite answer" on timing. — [Frontiers in Psychology 2023, systematic review of CF timing](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1026174/full)
- Practice-testing meta-analysis: whether feedback was present did not significantly moderate the testing effect (g = 0.63 with feedback vs 0.60 without). Retrieval itself carries most of the benefit. — [Adesope et al. 2017](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/)

### Inferences
- **Feature, elaborated feedback:** On a wrong answer, show four things:
  1. the correct form, highlighting the exact characters or ending that differ
  2. a one-line metalinguistic rule (for example "feminine noun + genitive → -ei")
  3. a link to a fuller explanation
  4. a re-try or prompt step *before* revealing the answer, as an option, which builds the "prompt" effect into the app
- **Feature, error tagging:** Classify errors by grammar category (case, gender agreement, verb tense, clitic order) and feed those categories back into the scheduler and into targeted drills.
- Use immediate feedback for typed drills. For freer writing or speaking tasks, an end-of-task feedback summary is defensible, since evidence on delays for explicit CF shows no difference.
- An app cannot do natural conversational recasts well unless it uses an LLM tutor. If it adds a chat tutor, it could offer reformulations (recasts) with an option to "explain why".

### Gaps
- I did not retrieve Li (2010, Language Learning; 33 studies). It is widely reported to find a medium overall CF effect, with explicit feedback stronger immediately and implicit feedback holding up or growing at delayed tests. This is not verified in this session.
- Most CF meta-analyses use classroom or lab learners of English. I found no evidence specific to Romanian or to app-delivered CF for adults.
- There is little research on LLM-generated CF quality and its effect on learning.

## Comprehensible input, extensive reading/listening, narrow reading, graded readers; output hypothesis, pushed output; shadowing

### Takeaway
Meaning-focused input does produce incidental vocabulary learning, with large effects, but learners pick up only about 6–18% of unknown target words per exposure session (**Moderate–Strong**). Reading, listening and reading-while-listening work about equally well, and video viewing works less well. Input should be graded, spaced and paired with deliberate study. Interactive speaking practice with dialogue systems shows medium gains (**Moderate**).

### Cited Findings
- Webb, Uchihara & Yanagisawa (2023) meta-analysed 24 studies with 2,771 participants on incidental vocabulary learning from meaning-focused input:
  - Overall effects were large on immediate and delayed posttests.
  - Learners acquired 9–18% of target words on immediate posttests and 6–17% on delayed posttests.
  - Gains were similar for reading, listening, and reading-while-listening, and smaller for viewing.
  - Spaced exposure beat massed exposure.
  - Proficiency, text type and audience moderated immediate gains.
  
  — [Webb et al. 2023, Language Teaching](https://core-prod.cambridgecore.org/core/product/E38E3468FD2090B1FA3051051DE8E70C)
- Hou & Min (2025) meta-analysed dialogue-based CALL for L2 speaking: 16 studies with 89 effect sizes.
  - The overall effect was medium (g = 0.61, 95% CI [0.34, 0.89]).
  - Beginners showed large effects and intermediate learners medium effects.
  - Whether corrective feedback was present was not a significant moderator.
  - Most systems were rule-based, and LLM chatbots were not tested.
  
  — [Hou & Min 2025, ReCALL](https://www.cambridge.org/core/product/31847710516602398819C5E594038E7B)
- Extensive reading (ER): a meta-analysis exists in *Reading in a Foreign Language*: "The effectiveness of ER on reading proficiency: A meta-analysis" (Jeon & Day 2016). I could not retrieve its effect sizes because of an access block. — [NFLRC / Reading in a Foreign Language](https://nflrc.hawaii.edu/rfl/item/354); an ER meta-analysis using propensity-score methods — [PMC7188915](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7188915/)

### Inferences
- **Feature, graded micro-readers:** Write short Romanian texts at A2–B1 that reuse target vocabulary and grammar, with optional audio. Reading-while-listening is as effective as reading and also trains listening.
- **Feature, narrow reading:** Offer several short texts on the same topic, such as a series on "la piață" or on "Bucharest transport". Recycled vocabulary raises the number of encounters, and spacing these texts across days strengthens delayed retention.
- **Feature, tap-to-gloss and "add to deck":** Incidental uptake is low (about 10% per word), so turn unknown words met while reading into spaced-repetition items. This links input to deliberate study.
- **Feature, pushed output:** After reading, have the learner write 2–3 sentences that use the new structures, then give explicit feedback. Swain's output hypothesis supports this (citation not retrieved, see Gaps). It also links to the CF section above.
- **Feature, conversation practice:** Offer an LLM-based dialogue partner with role-play scenarios. Dialogue-based CALL shows g ≈ 0.61, and beginners and intermediates benefit most.

### Gaps
- I did not retrieve primary sources for these claims, all unverified in this session:
  - Krashen's Input Hypothesis, which is theoretically contested and hard to test directly
  - Swain's Output Hypothesis
  - Nation and Hu's text-coverage thresholds: the commonly cited figures are 95% known words for adequate comprehension and 98% for unassisted reading
- I found no meta-analysis of **shadowing** in this session. Shadowing research for pronunciation and listening appears to consist mostly of small studies, often with Japanese EFL learners, so treat it as **Weak**.
- Narrow reading has a plausible mechanism (more repeated encounters), but I found no meta-analytic support for it.

## Vocabulary acquisition: number of encounters, context vs lists, collocations/chunks, frequency lists

### Takeaway
No fixed "magic number" of encounters exists. Knowledge grows incrementally, and spaced encounters beat massed ones (**Moderate**). Combine deliberate study of high-frequency words and chunks (which retrieval and spacing make efficient) with encounters in context (which deepen knowledge).

### Cited Findings
- Webb et al. (2023) do not identify a threshold number of encounters. They stress that vocabulary knowledge develops incrementally and that measured gains capture only part of what is learned about a word. — [Webb et al. 2023](https://core-prod.cambridgecore.org/core/product/E38E3468FD2090B1FA3051051DE8E70C)
- Uchihara, Webb & Yanagisawa (2019) meta-analysed correlations between frequency of exposure and incidental vocabulary learning. They found older learners were better able to use frequency effects. — cited in [Webb et al. 2023](https://core-prod.cambridgecore.org/core/product/E38E3468FD2090B1FA3051051DE8E70C)
- Only 6–17% of target words were retained on delayed tests after incidental exposure, so input alone is slow. — [Webb et al. 2023](https://core-prod.cambridgecore.org/core/product/E38E3468FD2090B1FA3051051DE8E70C)
- Retrieval practice beats restudying (g = 0.51), which argues for active recall over passively reviewing a list. — [Adesope et al. 2017](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/)
- Blocked practice beat interleaved practice for word learning (g = −0.39). — [Brunmair & Richter 2019](https://pubmed.ncbi.nlm.nih.gov/31556629/)

### Inferences
- **Feature, frequency-ordered core deck:** Seed vocabulary from a Romanian frequency list (for example the top 2,000–3,000 lemmas), skipping words the B1 learner already knows. A placement test can mark those as known.
- **Feature, cards built from sentences and chunks:** Each card shows the word inside a short example sentence or collocation, such as "a lua o decizie", "a-i fi dor de", "îmi place". Use cloze-style recall in context rather than bare L1→L2 pairs, and store the gender, plural and genitive forms on noun cards.
- **Feature, track encounters:** Count how often a word has appeared in readers and exercises, and surface words that have rarely been met in context.
- Introduce new words in small thematic batches, which follows the blocking advantage for words. Interleave them in later reviews.

### Gaps
- I did not verify Nation's figures in this session: the commonly cited 8–12+ encounters, the high-frequency vocabulary thresholds (about 2,000–3,000 word families), and the 95–98% coverage figures.
- I found no meta-analytic evidence comparing chunk or collocation-focused instruction with single-word learning.
- I did not verify a Romanian-specific frequency resource. The candidate corpora, such as CoRoLa or OpenSubtitles frequency lists, still need checking.

## Motivation: gamification, streaks, goal setting (benefits and harms)

### Takeaway
Gamification shows large average effects on learning in education meta-analyses. Those results vary widely and are not specific to language learning (**Moderate, heterogeneous**). Streaks measurably increase persistence, but a *broken* streak reduces it, especially when the learner blames themselves (**Moderate**: a JCR paper with seven experiments). Design streaks to be forgiving and tied to the right behaviour.

### Cited Findings
- Li, Ma & Shi (2023) meta-analysed gamification in education: 41 studies, 49 samples, more than 5,071 participants. The overall effect was g = 0.822 (95% CI 0.567–1.078). Effects varied significantly by learner level, discipline, design principles, duration and environment. — [Frontiers in Psychology 2023, PMC10591086](https://pmc.ncbi.nlm.nih.gov/articles/PMC10591086/)
- Barasch & Silverman (Journal of Consumer Research) ran seven experiments with more than 4,000 participants, including simulated language-learning apps.
  - Showing an intact streak increased continuation even when the underlying behaviour was identical. For example, 66.2% vs 57.9% chose another exercise.
  - Showing a *broken* streak reduced persistence, more so when people blamed themselves.
  - Offering a repair weakened the negative effect.
  - Nearly half of participants would watch an ad to keep or repair a streak, so streaks become a goal in themselves.
  
  — [INSEAD Knowledge summary](https://knowledge.insead.edu/marketing/consumer-streaks-are-motivating-the-key-is-keeping-them-alive-19011)
- The researchers' design recommendations:
  - Do not notify users about broken streaks.
  - Define streaks more broadly, such as weekly or across multiple activities.
  - Frame breaks as partly external.
  - Allow repairs, such as a "streak freeze".
  
  — [INSEAD Knowledge](https://knowledge.insead.edu/marketing/consumer-streaks-are-motivating-the-key-is-keeping-them-alive-19011)
- Duolingo describes the streak as a habit-building tool on its own blog. This is industry, non-peer-reviewed material. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- "Streak creep" commentary describes gamified engagement mechanics backfiring. This is practitioner opinion, not empirical. — [The Decision Lab](https://thedecisionlab.com/fr-CA/insights/consumer-insights/streak-creep-the-perils-of-too-much-gamification)

### Inferences
- **Feature, weekly goal instead of a daily-only streak:** For example "4 of 7 days" or "60 minutes this week". This fits an adult with an irregular schedule, avoids streak anxiety and keeps a challenge.
- **Feature, free streak freezes and repairs**, plus no guilt-inducing broken-streak notifications.
- **Feature, tie rewards to learning, not app time:** Count retrieval reviews completed, items matured past 21 days, or minutes of reading. Do not count "XP" earned on easy re-tries, which could encourage shallow practice.
- **Feature, progress visibility:** Show a forecast of reviews due and counts of mastered grammar topics. These give competence feedback without loss-aversion pressure.

### Gaps
- I found no peer-reviewed, language-app-specific study that quantifies "streak anxiety" harms. The evidence is mostly theses and practitioner commentary. Two student theses turned up in search but were not reviewed (Lund University and Utrecht University).
- Gamification meta-analyses mix very different designs and outcomes. The g = 0.82 figure is probably inflated by short, novelty-driven studies, which is my inference.
- I did not retrieve goal-setting research such as implementation intentions in this session.

## Speaking practice and pronunciation feedback (ASR for L2 learners)

### Takeaway
ASR-based pronunciation training gives a medium overall effect (g = 0.69). It works best for individual sounds and when feedback is explicit, and only after about 5 or more weeks of use (**Moderate**: 15 studies, no delayed posttests). Dialogue-based speaking systems also give medium gains (g = 0.61).

### Cited Findings
- Ngo, Chen & Lai (ReCALL, about 2023) meta-analysed ASR in ESL/EFL pronunciation: 15 studies with 38 effect sizes. Overall g = 0.69 (95% CI 0.31–1.08). — [Cambridge ReCALL](https://www.cambridge.org/core/journals/recall/article/effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-metaanalysis/A915444CF252B61D14961D2FE733822D)

  | Moderator | Level | g |
  |---|---|---|
  | Target | Segmental (individual sounds) | 0.82 |
  | Target | Suprasegmental (stress, intonation, rhythm) | 0.37 |
  | Feedback | Explicit corrective | 0.86 |
  | Feedback | Indirect | 0.50 |
  | Duration | 1–4 weeks | 0.07 (negligible) |
  | Duration | 5–8 weeks | 1.01 |
  | Duration | 9+ weeks | 0.72 |
  | Proficiency | Intermediate | 0.80 |

- Limitations of that meta-analysis: only 15 studies, no delayed posttests, no publication-bias test, and English-only targets. — [Ngo et al.](https://www.cambridge.org/core/journals/recall/article/effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-metaanalysis/A915444CF252B61D14961D2FE733822D)
- Dialogue-based CALL for speaking showed g = 0.61. The authors note that ASR limits may restrict utterance length and complexity. — [Hou & Min 2025, ReCALL](https://www.cambridge.org/core/product/31847710516602398819C5E594038E7B)
- App efficacy context: Jiang et al. (2021) studied 225 US adults who used only Duolingo for beginning Spanish or French. They reached ACTFL Intermediate Low in reading and Novice High in listening, comparable to university students after four semesters. Only reading and listening were assessed, and one co-author was affiliated with Duolingo. — [Foreign Language Annals 2021, NAU](https://experts.nau.edu/en/publications/evaluating-the-reading-and-listening-outcomes-of-beginning-level-/)

### Inferences
- **Feature, targeted Romanian sounds:** Run minimal-pair and word-level drills with ASR or phoneme scoring for hard segments: ă /ə/, â/î /ɨ/, ș, ț, and the diphthongs ea and oa. Give explicit feedback on which sound was wrong, the condition with the largest effect.
- **Feature, plan for sustained use:** Effects appeared only after about 5 weeks, so present pronunciation as a short daily module rather than a one-off.
- **Feature, record and compare:** Play the learner's recording next to a native model. This is low-tech, works for stress and intonation where ASR is weak, and doubles as shadowing practice.
- Be cautious with Romanian ASR quality. The meta-analytic evidence is for English, and ASR for less-resourced languages may give less reliable feedback.
- Duolingo's results suggest app-only study can build receptive skills to roughly A2. Productive skills need deliberate output practice, which supports adding speaking and writing tasks.

### Gaps
- I found no evaluation of Romanian ASR or pronunciation-scoring accuracy for L2 speakers.
- I found no meta-analysis of shadowing.
- The effects of LLM voice tutors (2024–2026) on speaking proficiency are not yet covered by meta-analyses.
- I did not retrieve newer Duolingo studies on speaking or on courses beyond the beginning level, nor independent replications of Jiang et al.
