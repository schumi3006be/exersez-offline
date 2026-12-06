# Offline grading of typed answers and "I was right" (for Exersez offline, step 5)

Method note: page fetching was blocked in this session (aclanthology.org, arxiv.org, blog.duolingo.com and paperswithcode could not be resolved), so every finding below comes from web-search result extracts of the cited pages, not from reading them in full. Numbers are quoted as the extracts gave them; where an extract hedged, that is said. Context checked in the repo: today `compare()`/`matchOne()` in `app/exersez.html` (lines ~2442–2500) only accept an answer with the **same number of words in the same order** as one accepted string, forgiving diacritics and one-letter typos (not in the last two letters, not in hyphenated clitic clusters) and flagging final -a/-ă as an article error. `norm()` already maps cedilla ş/ţ to comma ș/ț. So word order, optional words (subject pronouns), and alternatives inside a sentence are the gaps.

## 1. How Duolingo builds and maintains accepted-answer sets (STAPLE 2020, reports pipeline)

### Takeaway
Duolingo grades against a large human-curated list of accepted translations per sentence (hundreds on average, thousands for some), written in a compact bracket/slash notation, and grows it from learner "My answer should have been accepted" reports, of which only ~15% turn out to be right; an ML model ranks which reports reviewers look at first.

### Cited Findings
- STAPLE (Simultaneous Translation and Paraphrase for Language Education), Mayhew, Bicknell, Brust, McDowell, Monroe, Settles, 4th Workshop on Neural Generation and Translation 2020, pp. 232–243: given a prompt, generate a diverse set of correct translations that learners are likely to produce — [ACL Anthology 2020.ngt-1.28](https://aclanthology.org/2020.ngt-1.28); [paper PDF](https://research.duolingo.com/papers/mayhew.staple20.pdf)
- Languages: English prompts into Portuguese, Hungarian, Japanese, Korean, Vietnamese. Metric: weighted macro F1 against the accepted set, each accepted translation weighted by Learner Response Frequency (LRF), counted from real learner answers collected Oct–Nov 2019; accepted translations no learner ever typed get less weight — [STAPLE paper](http://sharedtask.duolingo.com/papers/mayhew.staple20.pdf); [shared-task site](https://sharedtask.duolingo.com)
- Size of accepted sets: per-language means reported by the JHU team range roughly from 56 to 342 accepted translations per prompt (e.g. Hungarian mean 63, median 36; the extract did not map every column to a language) — [JHU submission](https://sharedtask.duolingo.com/papers/khayrallah.staple20.pdf). A later paper reusing the data says "average 300" per sentence (approximate) — via search extract of [Mayhew et al.](https://research.duolingo.com/papers/mayhew.staple20.pdf)
- JHU placed first in all five language tracks — [ACL Anthology 2020.ngt-1.22](https://aclanthology.org/2020.ngt-1.22)
- Dataset is public (also mirrored on Hugging Face) — [SEACrowd/duolingo_staple_2020](https://huggingface.co/datasets/SEACrowd/duolingo_staple_2020)
- Duolingo blog: one Spanish sentence has 2,156 acceptable English translations; the policy is to accept every possible way of translating when there is no single exact translation; a commercial MT system (Amazon Translate) scores far below the best STAPLE system because it returns a single output — [Duolingo blog, "Is Google Translate wrong?"](https://blog.duolingo.com/is-google-translate-wrong/)
- Duolingo grading = comparing the learner's response against a list of acceptable translations curated by expert translators; sources quoted range from "more than 200 on average" to "upwards of 200,000" for some sentences — search extract of [Duolingo blog](https://blog.duolingo.com/is-google-translate-wrong/) and [using AI to open up bottlenecks](https://blog.duolingo.com/using-ai-to-open-up-bottlenecks-in-course-content-creation/)
- Compact notation in the (former) Incubator: one string such as "[He/She] went to the park" stands for both sentences — [Duolingo fandom wiki, Course contributor guide](https://duolingo.fandom.com/wiki/Course_contributor_guide) (fan wiki, not official)
- Reports: ~200,000 learner reports per day; "My answer should have been accepted" is the most common type (>150,000 per day; 72% of all reports on average); of the tens of thousands reviewed daily, only ~15% are judged correct and become a new accepted translation — [Duolingo blog, "How user reports improve course content"](https://blog.duolingo.com/how-user-reports-improve-course-content)
- Triage model: trained on accepted and rejected reports, it ranks reports for contributors; the old method (sort by number of reports) had ROC AUC ≈ 0.59 and the model beat it on every course — [Duolingo blog, "How machine learning helps Duolingo prioritize course improvements"](https://blog.duolingo.com/how-machine-learning-helps-duolingo-prioritize-course-improvements)
- Older research grading (Hacker's CMU thesis proposal, ~2012): METEOR score against translations other students had rated correct — [Hacker, thesis proposal](https://www.cs.cmu.edu/~shacker/thesis/proposal.pdf) (historical, not current)
- Typo rule attributed to Luis von Ahn: a typo is accepted only if it is one letter off **and the result is not a real word** ("te" passes for "the", "he" does not) — [Duolingo fandom wiki FAQ](https://duolingo.fandom.com/wiki/Frequently_asked_questions/Courses) (fan wiki quoting him); a 2026 reviewer observed one wrong letter passed as "You have a typo" while two wrong letters in a word failed, and a wrong article gender was let through as a typo — [copycatcafe review](https://copycatcafe.com/blog/duolingo-for-italian), [copycatcafe French review](https://copycatcafe.com/blog/duolingo-review)
- Coverage is still incomplete: a study of Chinese–English exercises found Duolingo often offers only one accepted translation — [ARPG paper](https://www.arpgweb.com/pdf-files/ellr11(1)10-16.pdf)

### Inferences
- The "not a real word" typo rule fits Exersez directly: the offline dictionary's form index (`dictFind()`, all inflected forms) can tell whether a one-letter slip produces **another valid Romanian form** (casa/casă, merg/merge, l-/i-). That generalises the current hand rules (last-two-letters, `ART_EXEMPT`, hyphen clusters) into one principled check: forgive a one-edit slip only if the typed word is not a form in `RO_DICT`; if it is, diagnose it (wrong form) instead of forgiving it. `nounCheck()` already applies this idea for nouns ("diacritics forgiven only when they don't make another form").
- With one learner, Duolingo's 15% figure means most "I was right" taps will be wrong; the override must be cheap to undo and the "accepted" list it creates should be reviewable (see §4).
- LRF weighting suggests a small-scale analogue: log every typed answer per exercise; the answers he types most often that are marked wrong are the best candidates to review and add to the bank.

### Gaps
- No source gave the turnaround time for a Duolingo report or how it is stored/compiled (graph, FST) internally; a search for a Duolingo "grader" FST/lattice found nothing.
- STAPLE overall scores (exact weighted F1 of winners) could not be read because the PDFs were not fetchable.

## 2. How other apps grade typed input

### Takeaway
Nobody outside Duolingo publicly does more than normalised exact match against a list: ignore punctuation/case, optionally ignore accents (a strictness switch), parentheses for optional words, slashes for alternatives, and a one-edit typo allowance; learner-added alternatives (Clozemaster, Memrise) and an "I was right" button (Memrise) cover the rest.

### Cited Findings
- Memrise (official help): parentheses make words optional ("I love (Memrise)" accepts "I love" and "I love Memrise"); punctuation, ¿¡ and accents are ignored unless the course creator marked the course strict; hyphens and apostrophes are disregarded; slashes and semicolons let you answer with one item of a list — [Memrise help, Guide to typing tests](https://memrise.zendesk.com/hc/en-us/articles/360015886897-A-Guide-to-Typing-Tests-Tapping-Tests-and-Memrise-Punctuation)
- Memrise: course editors add alternative answers, accepted only in typing tests — [Memrise help, alternatives](https://memrise.zendesk.com/hc/en-us/articles/360015973458-How-can-I-add-alternative-words-as-correct-answers)
- Memrise: after a wrong typed answer it shows the answer in red with an "Actually, I was right!" button and then shows the card again; the reviewer noted it did not say which word was wrong or why — [copycatcafe Memrise review 2026](https://copycatcafe.com/blog/memrise). Users complained some answers auto-accept and some don't — [Memrise community thread](https://community.memrise.com/t/memrise-release-notes-28-nov-2017-update-on-changes-to-typing-test/19386?page=12). A fan userscript "Forgive accidental typos" existed because the official checker did not — [Memrise users wiki](https://memrise-users.fandom.com/wiki/Forgive_accidental_typos)
- Babbel: ignores missing accents by default; a "strict spelling mode" setting makes them count; ships its own keyboard with accented letters and no autocorrect — [Crashed Culture Babbel review](https://crashedculture.com/babbel-review/) (review, not official)
- Rosetta Stone: the user chooses whether case, punctuation and diacritics are required on typing screens — [Rosetta Stone help](https://resources.rosettastone.com/V4/help/en-US/Content/RSV4Help/typing.htm); Knoword sets accent strictness separately from case and punctuation — [Knoword blog](https://knoword.com/blog/2023/12/08/granular-strictness)
- Clozemaster: one answer accepted by default, users add their own alternatives — [Show HN: Clozemaster](https://news.ycombinator.com/item?id=13676105); bugs where a trailing space in an alternative made it fail — [Clozemaster forum](https://forum.clozemaster.com/t/adding-a-hint-also-changes-alternative-answers/17995), and deleting alternatives didn't stick (2025) — [Clozemaster forum](https://forum.clozemaster.com/t/cannot-delete-alternative-answer/61776); typing scores double multiple choice (8 vs 4 points) — [Together We Learn More review](https://togetherwelearnmore.com/clozemaster-complete-review/)
- Zeeguu (open source): a cloze answer within one edit per four letters is shown as a typo to correct (not accepted), and other words trigger a check whether the typed word also fits before marking wrong — [zeeguu/web PR #1317](https://github.com/zeeguu/web/pull/1317)
- Ling app: help page "why do you only accept certain answers and how to report alternatives" (report-to-add model) — [Ling help](https://help.ling-app.com/en-us/faqs/why-do-you-only-accept-certain-answers-and-how-to-report-alternatives)
- Anki type-in-the-answer: compares character by character and shows a diff; forum reports show combining accents splitting from base letters (Russian, Tamil) and formatting stripped; the Answer Set add-on handles several accepted answers in any order (e.g. "depart, go, leave"), groups combining marks with their base letter, matches each given answer to the closest correct one, and offers lenient validation — [scott2000/answerset](https://www.github.com/scott2000/answerset); [Anki forum, Russian accents](https://forums.ankiweb.net/t/russian-accents-type-in-the-answer-error/46629)
- Moodle "Regular Expression Short-Answer" (qtype_regexp, J. Rézeau): alternatives written as `(cheaper|less expensive)`, optional parts as `\(usually\)`; double square brackets with underscores mark words whose **order may be permuted**, expanded into every ordering when saved; at most two permutation sets per answer, not nested; the docs warn the number of answers grows exponentially and recommend 2–3 permuted items; answers must form a finite set — [Moodle docs](https://docs.moodle.org/en/question/type/regexp); [French docs](https://docs.moodle.org/3x/fr/question/type/regexp)
- LingoDeer: no official documentation of its typing checker found; a 2026 user thread reports typed answers marked wrong over punctuation, fixed by an update — [r/lingodeer thread](https://libreddit.winscloud.net/r/lingodeer/comments/1o21092/what_am_i_doing_wrong)

### Inferences
- Exersez is already stricter and more informative than Memrise/Babbel (diacritics pointed out, article -a/-ă counted). What it lacks compared with Memrise/Moodle is **optional words, inline alternatives and order permutation inside one answer string**.
- Exersez needs no strictness switch: the agreed rule (forgive and point out diacritics) is already a "lenient but shown" mode.

### Gaps
- No primary source found for Busuu's or LingoDeer's typed-answer checking (Busuu's free writing is peer-corrected by the community, but no source for that was retrieved in this session).
- No published accuracy numbers for any app's checker (false-reject rates), apart from Duolingo's report statistics.

## 3. Compact representation of many valid translations, and grading near-misses

### Takeaway
Write each translation once in a small pattern language (alternatives, optional tokens, free-order groups), expand or match it as a word graph at grading time, and on failure align the input to the **closest** path token by token to say which words differ; this is what Duolingo's bracket notation, Memrise's parentheses and Moodle's regexp permutations do, and it fits Romanian well if the free-order groups are kept small.

### Cited Findings
- Duolingo: "[He/She] went to the park" (alternation inside one string) — [Duolingo fandom wiki](https://duolingo.fandom.com/wiki/Course_contributor_guide)
- Memrise: parentheses = optional, slash = alternatives — [Memrise help](https://memrise.zendesk.com/hc/en-us/articles/360015886897-A-Guide-to-Typing-Tests-Tapping-Tests-and-Memrise-Punctuation)
- Moodle regexp: alternation, optional, permutation sets; exponential growth warning; limit of two sets — [Moodle docs](https://docs.moodle.org/en/question/type/regexp)
- Anki Answer Set: pick the closest correct answer for each given answer before diffing — [answerset](https://www.github.com/scott2000/answerset)
- jsdiff (`npm diff`, v8): `diffWords` tokenises words and punctuation and ignores whitespace; `diffChars` per code point; `ignoreCase` option — [jsdiff GitHub](https://github.com/kpdecker/jsdiff); [npm](https://www.npmjs.com/diff)
- fastest-levenshtein (MIT, `distance`, `closest`) — [npm](https://npmjs.com/package/fastest-levenshtein); Damerau variants: `damerau-levenshtein` (returns steps/relative/similarity), `damerau-levenshtein-js`; `damerau-levenshtein-git` is GPLv2 — [npm damerau-levenshtein-js](https://www.npmjs.com/package/damerau-levenshtein-js), [socket.dev damerau-levenshtein](https://socket.dev/npm/package/damerau-levenshtein/overview/1.0.8/test/test.js), [npm damerau-levenshtein-git](https://www.npmjs.org/package/damerau-levenshtein-git)
- STAPLE showed that even the best neural systems could not generate the full human set, especially for Japanese and Korean, i.e. hand-curated sets plus additions from real learner answers remain the practical method — [Duolingo blog](https://blog.duolingo.com/is-google-translate-wrong/)

### Inferences (implementation sketch for Exersez; my design, not from a source)
- **Bank syntax extension** (in `data/bank/*.txt`, compiled by `build-bank.js`, so the app ships a ready structure):
  - `(eu) merg acasă.` optional token(s) — covers dropped subject pronouns.
  - `{am văzut / văzusem}` inline alternation of words/phrases (current ` / ` between whole sentences stays).
  - `<ieri | am mers | la piață>` a free-order group: chunks that may appear in any order (Romanian adverbials and subject position). Cap at 3–4 chunks (≤24 orders), as Moodle advises; clitic clusters stay inside one chunk so "i-am dat" can never be split.
  - Build step validates: every expansion ends with punctuation, contains no cedilla, total expansions ≤ e.g. 500 per exercise, and reports the count per exercise (like `bank-report.txt`).
- **Matching without expanding**: compile each pattern to a small word DAG (nodes = word slots; optional = epsilon edge; alternation = parallel edges; free-order group = expand only the group's permutations). Grade by dynamic programming over the DAG with per-word cost: 0 exact, small cost for diacritic-only or forgiven typo (existing `matchOne()` per-word logic), high cost for substitution/insertion/deletion. Accept if the best path has only zero/forgiven costs. This is word-level edit distance against a lattice, which handles free order (via the group) without O(n!) at runtime for typical sentences (5–12 words).
- **Near-miss feedback**: the best path also gives the alignment, so the app can show "1 word differs: *merg* → *mergem*" with the existing `diffWords()`/`diffHTML()` and the retry hint (`retryHints()`), and only reveal the closest accepted sentence (not the first in the list) — as Anki's Answer Set does.
- **Order-only errors**: if the multiset of words equals some path's words but the order differs (outside a free group), report "all words right, order different" — a useful, cheap diagnosis (and a candidate for "I was right").
- **Tokenisation for Romanian**: treat hyphenated clitic clusters (s-a, l-am, într-o, dă-mi) as single tokens (the code already keeps hyphens joined in `norm()`); split "nu-l"/"nu l" consistently. Normalise apostrophe/hyphen variants (already done).

### Gaps
- No open-source JavaScript library was found that implements Duolingo-style answer lattices for language learning; it would be custom code (estimated a few hundred lines). Moodle's regexp plugin is PHP.
- No evidence found on how well bracket-notation sets cover learner answers for a morphologically rich language like Romanian.

## 4. Self-grading / "I was right": designs, effect on learning and honesty, feeding back into content

### Takeaway
"I was right" buttons are common (Memrise) and reports are Duolingo's main source of new accepted answers, but learners are usually wrong when they claim to be right (~85% of Duolingo reports rejected) and self-graders are overconfident (~20% overestimation in flashcard studies), so the override should be easy but bounded: it saves a local alternative, restores the score, is logged visibly, and is reviewable/undoable.

### Cited Findings
- Memrise "Actually, I was right!" button after a wrong typed answer — [copycatcafe Memrise review](https://copycatcafe.com/blog/memrise)
- Duolingo: ~85% of "should have been accepted" reports are rejected after review; reports are ranked by a model trained on past accept/reject decisions — [Duolingo blog, reports](https://blog.duolingo.com/how-user-reports-improve-course-content); [Duolingo blog, ML prioritisation](https://blog.duolingo.com/how-machine-learning-helps-duolingo-prioritize-course-improvements)
- Learners practising retrieval on their own often have difficulty evaluating the correctness of their responses; Grimaldi & Karpicke (2014) compared self-scoring with an automated scorer (QuickScore) and tested whether objective scoring during practice improves learning — [Grimaldi & Karpicke 2014, J. Educ. Psych.](https://learninglab.psych.purdue.edu/downloads/2014/2014_Grimaldi_Karpicke_JEDP.pdf)
- Individual flashcard learners overestimated learning by about 20% in two experiments; partner flashcards and overt (spoken/typed) retrieval reduced overconfidence (preprint-style) — [Individual vs paired flashcard learning 2024](https://sc-pan.github.io/pdf/IZWP_2024.pdf)
- Quizlet notes self-graded cards risk being "too easy on yourself", while typing forces producing the term — [Quizlet blog](https://quizlet.com/blog/selecting-question-formats-to-maximize-the-testing-effect) (company blog)
- Clozemaster and Memrise let users add their own alternatives (local override lists) — [Show HN: Clozemaster](https://news.ycombinator.com/item?id=13676105); [Memrise help](https://memrise.zendesk.com/hc/en-us/articles/360015973458-How-can-I-add-alternative-words-as-correct-answers); Clozemaster bugs show user lists need trimming/normalising and reliable delete — [Clozemaster forum](https://forum.clozemaster.com/t/cannot-delete-alternative-answer/61776)

### Inferences (design proposal)
- Tap "I was right" on a wrong verdict → the item is re-scored right (full or second-try points as applicable), FSRS uses the overruled grade (perhaps Hard rather than Good, since a disagreement signals uncertainty), and the normalised typed answer is stored in `P.accepted[exerciseId]` (new field in `freshProgress()`/`normalize()`, included in export). Next time the same answer is accepted silently, marked "accepted by you".
- Guardrails: (a) refuse/warn when the overruled answer differs from the closest accepted answer only in a grammar-carrying spot the checker knows (article -a/-ă, a different valid dictionary form, a different clitic) — show "This changes *casa* (the house) to *casă* (a house); still sure?"; (b) a list "Answers you accepted" on Progress with Undo; (c) export them in a form that can be pasted into `data/bank/*.txt` (so the content improves, like Duolingo's report loop with Chris/the maintainer as reviewer).
- Since the existing "I wasn't finished, let me try again" already exists, keep the two separate: "try again" takes back an answer, "I was right" claims it.
- Count overrules per rule; a rule with many overrules points to a thin answer set in the bank (analogue of Duolingo's report ranking).

### Gaps
- No study found that measures the learning effect of an "I was right" override button specifically, or abuse rates for a single honest learner.

## 5. Useful feedback without an AI: rule-based error diagnosis

### Takeaway
ICALL research (Heift's German Tutor/E-Tutor, mal-rules, constraint relaxation) shows that rule-based diagnosis with short, prioritised, metalinguistic feedback works without AI; for a closed exercise bank the cheaper equivalent is to precompute expected errors per exercise (tagged wrong answers) and to diagnose word-level differences with the morphology tables already in the app.

### Cited Findings
- Heift's German Tutor / E-Tutor: ICALL system for beginner to advanced German exercises with error diagnosis and feedback; an HPSG parser modified for error diagnosis; mal-rules or constraint relaxation identify ill-formed parts; a filtering module ranks errors in an Error Priority Queue so the learner gets one error at a time; explanations kept brief ("enough information to correct the error, but not an overwhelming amount") — [Heift 2003, CALICO Journal 20(3) 533–548](https://sifnos.iwm-tuebingen.de/dm/papers/Heift-03.pdf); [Heift & Schulze 2007, Errors and Intelligence in CALL](https://books.google.gl/books?id=ZVh_AgAAQBAJ); [EUROCALL Review book review](https://polipapers.upv.es/index.php/eurocall/article/download/16352/14328/0)
- Heift (2004) "Corrective feedback and learner uptake in CALL", ReCALL 16, 416–431 (DOI 10.1017/S0958344004001120) studied feedback types and uptake — citation confirmed via [Hawaii LLT reference list](https://scholarspace.manoa.hawaii.edu/bitstream/10125/44683/1/23_02_10125-44683.pdf); results not retrieved. Later reviewers note a Heift (2010) automated metalinguistic feedback study lacked a control group — same source.
- Meaning-based content assessment in ICALL (Bailey's dissertation on comparing learner answers to target answers by alignment) — [Bailey, OhioLINK ETD](https://etd.ohiolink.edu/acprod/odb_etd/ws/send_file/send?accession=osu1204556485&disposition=inline)
- Zeeguu: check whether another typed word also fits before calling it wrong — [zeeguu/web PR #1317](https://github.com/zeeguu/web/pull/1317)

### Inferences (concrete techniques for Exersez)
- **Word-level diagnosis from the dictionary**: after aligning to the closest accepted path (§3), for each differing word look up both in `RO_DICT`. Same lemma, different form → name the feature from the forms table (case, number, article, person, tense): "right verb, wrong person: *merge* (he) → *merg* (I)". Different lemma → meaning error ("*a lua* vs *a duce*"). Not a word → spelling. This is a lookup, not a parser, so it is cheap and reliable. `formOnly()` and `nounHint()` already do parts of this.
- **Bank-tagged expected errors (mal-answers)**: allow `x:`-style tagged wrong answers per exercise in the bank, e.g. `! îi am dat = clitic order: i-am`, so a known wrong answer gets its exact explanation (the classic "mal-rule" idea, precomputed). The bank already has distractors (`x:`), which are a natural source.
- **Priority**: show only the first error by a fixed order (article/case > verb form > clitic > word order > diacritics), as in Heift's priority queue; keep the "one more try with a hint, never the answer" rule.
- **Order errors**: "all words right, different order" is diagnosable without any grammar.

### Gaps
- TAGARELA (Amaral & Meurers, Portuguese ICALL) and its answer-matching design were not retrieved in this session.
- No quantitative effect size for metalinguistic vs. generic feedback was retrieved (Heift 2004 results not accessible).

## 6. Libraries for a browser app, and Romanian-specific concerns

### Takeaway
No library is needed beyond what Exersez already has (its own OSA distance and diff); if one is wanted, jsdiff and fastest-levenshtein are small MIT options. Romanian needs cedilla→comma normalisation (Unicode NFC does not do it), clitic clusters as single tokens, and free-order groups kept small.

### Cited Findings
- jsdiff (`diff`, v8.0.2): `diffChars`, `diffWords` (words and punctuation tokens, whitespace ignored), `ignoreCase` — [jsdiff](https://github.com/kpdecker/jsdiff)
- fastest-levenshtein: `distance`, `closest`, MIT, v1.0.16, claims up to 10× faster than others; a third party rates it inactive (no release in 12 months) — [npm](https://npmjs.com/package/fastest-levenshtein); [Snyk advisor](https://dev.snyk.io/advisor/npm-package/fastest-levenshtein)
- ș/ț (U+0219/U+021B, comma below) and ş/ţ (U+015F/U+0163, cedilla) have different canonical decompositions, so they are distinct to Unicode (normalisation won't merge them) — [Unicode mailing list 2002](https://unicode.org/mail-arch/unicode-ml/y2002-m02/0426.html); Windows-1250 and Mac Romanian used the cedilla code points, so much Romanian text uses them; the "Romanian (Legacy)" Windows keyboard still types cedilla, the standard one types comma — same thread and [Red Hat bug 327501](https://bugzilla.redhat.com/show_bug.cgi?id=327501); the Romanian Academy considers the cedilla forms incorrect — [Wikipedia, Romanian alphabet](https://en.wikipedia.com/wiki/Romanian_alphabet)
- Anki issue with combining accents being split from their letters (NFD input) — [Anki forum](https://forums.ankiweb.net/t/russian-accents-type-in-the-answer-error/46629)

### Inferences
- Exersez's `norm()` already does NFC + cedilla→comma + quote/dash unification; keep `â`/`î` distinct (they are separate letters, and some Android keyboards offer `î` where `â` belongs in older orthography — e.g. "sînt" vs "sunt", "cînd" vs "când"): consider accepting pre-1993 î-spellings as a pointed-out spelling note rather than an error.
- Romanian free word order: subject can follow the verb ("A venit Ion" / "Ion a venit"), adverbials move freely, subject pronouns are optional — handled by optional tokens and free-order groups. Clitics are not free: their position is fixed relative to the verb (and imperative/gerund place them after) — so they belong inside a chunk, and a clitic in the wrong place is a real error to diagnose, not tolerate.
- Typo forgiveness should consult the dictionary (§1): many one-letter changes in Romanian produce another valid form (endings -e/-i/-ă/-a, -m/-ți, a/ă articles), which is why the current "not in the last two letters" heuristic exists; a dictionary check is more precise and also catches slips inside stems that create a different word (e.g. *mare*/*mere*).

### Gaps
- Not verified which keyboard Chris's Android phone uses (Gboard Romanian types comma ș/ț by default, per general knowledge, not sourced here).
