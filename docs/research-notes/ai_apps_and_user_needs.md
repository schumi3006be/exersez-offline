# AI-native language-learning apps and learner needs (2024–2026)

Research date: 2026-12-02. Scope: features of AI-first language apps, recurring learner wishes/complaints, B1-specific needs, and LLM feedback pitfalls, as input for a personal Romanian trainer that already uses an LLM to generate exercises.

Source-quality note: several sources are vendor blogs or written by competitors (StoryLearning, SpeakShark, Lingopie, Oxford English Global, LanguaTalk). This is flagged where relevant. I could not access Reddit threads directly; Reddit sentiment below is second-hand.

## Q1. What features do AI-first apps offer?

### Takeaway
The common pattern in 2025–2026 is voice-first role-play with an AI character, configurable correction (live, subtle, or a post-chat report), spaced-repetition review built from the learner's own mistakes or saved words, and import of the learner's own content (PDFs, photos, podcasts, video subtitles). Cross-session "tutor memory" exists but is mostly a premium feature and is often shallow: saved context, not a real error model.

### Cited Findings
**Speak**
- The winter release (10 Dec 2025) added a redesigned, personalised home screen, "adaptive lessons" that adjust to goals and pace, voice-first "Learn" lessons with real-time voice, immersive audio role-play with hints, feedback and level adjustment (Free Talk tab), vocabulary "side quests" tailored to current content, "unit refreshers" for resuming after a break, a "Speak Level" speaking-ability metric (full rollout planned for 2026), and streak freeze and repair — [Speak blog, Dec 2025](https://www.speak.com/blog/winter-2025)
- Premium Plus reportedly includes custom review built from the learner's past mistakes, which shapes later lessons. Source is a competitor's comparison page, checked Oct 2026 — [SpeakShark, Oct 2026](https://speakshark.com/blog/english-speaking-apps-with-teacher-memory)

**Duolingo Max**
- Features: Roleplay (everyday scenarios with feedback on the accuracy and complexity of replies) and Video Call with "Lily" (adjusts to level, doesn't penalise mistakes). "Explain My Answer" (grammar and vocabulary explanation of a lesson answer) has been free for most learners since 1 Jan 2026. A coached Video Call with "Falstaff" was announced for iOS in Jan 2026 — [StoryLearning review, updated 28 Nov 2026](https://storylearning.com/duolingo-max-review) (the reviewer runs a competing app)
- Criticisms: calls last about 1–3 minutes, "Lily doesn't correct your grammar while you talk," no new lessons, mobile only, Video Call covers only six languages — [StoryLearning, Nov 2026](https://storylearning.com/duolingo-max-review)
- Video Call launched on Android in Jan 2025 — [Duolingo investor release, 16 Jan 2025](https://investors.duolingo.com/news-releases/news-release-details/duolingo-launches-ai-powered-video-call-android)

**Babbel**
- "Babbel Speak" (open beta 16 Sep 2025): a voice-led tab with level-appropriate real-life dialogues. Language experts design the progression and AI handles conversational flow. Its calm UI and timing cues aim to reduce speaking anxiety, and learners get "clear objectives upfront" plus feedback. Only for English, Spanish, French, Italian and German — [Babbel press release, Sep 2025](https://www.babbel.com/press/en-us/releases/babbel-speak)
- Design point: a hybrid model where humans design the curriculum and the LLM handles the conversation — [same source](https://www.babbel.com/press/en-us/releases/babbel-speak)

**Langua (LanguaTalk)**
- Unlimited AI conversation in 20+ languages with a hands-free Call Mode, role-plays, debates, grammar practice and free talk. Corrections are instant with explanations, there's a detailed report after each chat, and the correction mode is configurable (subtle, every error, or afterwards; v2.3.0). Also offers spaced-repetition flashcards with cloze and voice or keyboard answers, a slow-audio control, import of PDFs, Word documents and photos ("turn a photographed page into a lesson," v2.4.0), and podcasts with interactive transcripts. "Memory actions" appear in settings, and a reviewer (Sep 2025) praises context memory across conversations — [App Store listing, accessed Dec 2026](https://apps.apple.com/us/app/langua-ai-language-learning/id6737520234?uo=4)
- Complaints in the visible reviews: price and short trial (Jan 2025), the AI keeps asking questions when the user tries to end, and speech too fast for beginners even on the slowest setting — [same](https://apps.apple.com/us/app/langua-ai-language-learning/id6737520234?uo=4)

**Memrise**
- "AI Buddies" are role-specific chatbots: Grammar Buddy (sentence building), Role Play Buddy, Translator Buddy, Culture Buddy, Conjugation Buddy, Assistant Buddy and a Pronunciation Buddy. Pro subscription only, limited languages (no Romanian listed), and the help article is undated — [Memrise help centre](https://memrisebeta.zendesk.com/hc/en-us/articles/29222065964817-Introducing-AI-buddies)

**Praktika**
- Tutor memory is a Premium feature that "remembers progress and adjusts study plans" using goals, level and interests — [SpeakShark comparison, Oct 2026](https://speakshark.com/blog/english-speaking-apps-with-teacher-memory)
- Users like the instant pronunciation and fluency rating. Complaints from Oct reviews: the tutor uses an American accent for Spanish, robotic or garbled speech, no corrections during speech, and corrections of German word order or case endings "without explaining the rules." There are also subscription and refund complaints — [Trustpilot, page 4, Oct (2025 or 2026; the year isn't shown in the extract)](https://www.trustpilot.com/review/praktika.ai?page=4)

**Loora**
- Saves vocabulary, takeaways, past conversations and progress for the learner to review. The comparison found no evidence that past personal facts shape future conversations — [SpeakShark, Oct 2026](https://speakshark.com/blog/english-speaking-apps-with-teacher-memory)

**ChatGPT and general LLM voice used for tutoring**
- What works: natural voice that handles interruptions, and level, dialect and correction style can persist via memory or Projects. A suggested routine is to end each chat with "list my top 5 mistakes." It's also useful for simplified summaries, chunk extraction and breaking down complex sentences — [LanguaTalk blog, updated 2 Nov 2026](https://languatalk.com/blog/chatgpt-for-language-learning/) (vendor of a competing app)
- What doesn't work: no speed control, an American-sounding accent across languages, no dialect menu, "slow down" only works briefly. It forgets to correct, over-explains, sometimes gets corrections wrong, flags non-errors, "fixes" a sentence by repeating it unchanged, and turns natural phrasing into stiff textbook prose. It doesn't track saved words or recurring mistakes, so the learner has to keep that list — [LanguaTalk, Nov 2026](https://languatalk.com/blog/chatgpt-for-language-learning/)
- An academic's test of ChatGPT and Copilot voice for Japanese: transcripts and replayable AI turns are useful for review, but the learner's own audio isn't kept (so no self-listening), the AI won't reliably slow down, replies are too long, turn-taking is poor in quiz mode, it strays from the assigned reading's vocabulary and sometimes gives wrong information. Verdict: promising for intermediate-or-higher learners only — [Takeuchi, Substack, 10 Aug 2025](https://jaetakeuchi.substack.com/p/ai-voice-mode-for-language-learners)

**Learn from your own content: Language Reactor**
- Works on YouTube and Netflix plus uploaded videos. Clicking a word shows a translation, an AI explanation and example sentences. There's a vocabulary-difficulty slider for videos and a text-only AI chatbot. It's free, with a Pro tier at $5/month. Main criticism: you can't select multi-word phrases or collocations (only whole lines), YouTube transcripts are unreliable, and the chatbot is weak — [Mezzoguild review, 23 Feb 2025](https://www.mezzoguild.com/language-reactor-review/)

### Inferences
- The most widely copied features are (a) scenario role-play with a short goal, (b) a post-conversation error report, (c) SRS review built from the learner's mistakes and saved words, (d) configurable correction intensity, and (e) "import anything" turned into a lesson. All of these fit a personal LLM-based Romanian trainer.
- No major AI-first app above lists Romanian for its flagship AI features (Babbel Speak, Duolingo Video Call and Memrise Buddies all exclude it). A personal Romanian trainer fills a real gap. Langua's "20+ languages" may include Romanian, but this wasn't verified.
- "Tutor memory" in commercial apps is mostly saved context. A persistent, structured error log (by grammar category, such as cases, the genitive-dative article, or subjunctive *să*) that drives exercise generation would go beyond what reviewers describe.

### Gaps
- Univerbal, Talkpal and Gemini Live: no primary source was fetched within the tool budget, so their feature sets are unverified.
- Pronunciation scoring internals (phoneme-level scoring and which engines are used): no source found. Praktika's "pronunciation/fluency rating" is the only user-level mention.
- Whether Langua, Talkpal or Praktika support Romanian: not verified.

## Q2. What do learners repeatedly ask for or complain about?

### Takeaway
Recurring themes are too little real speaking, feedback that doesn't explain *why*, gamification and streaks valued over learning, distrust of AI-generated content quality, voices with the wrong accent or speed, and stalling at the intermediate level. Users want explanations, control (over speed, correction style and the end of a session) and real content.

### Cited Findings
- Reddit sentiment as summarised by a third party: Duolingo is weak on open speaking and its feedback "rarely explains why an answer is wrong." Babbel's speaking practice is scripted, TalkPal's correction lets errors pass, Speak lacks grammar structure and is expensive, and Duolingo is "frequently criticised for stalling intermediate learners." The usual advice is to pair a structured app with a speaking app and real conversation — [Oxford English Global, 12 Jun 2026](https://oxfordenglishglobal.com/blog/best-language-learning-app-reddit/) (no thread links, and the publisher promotes its own pick, so treat this as weak evidence)
- AI quality distrust: after Duolingo's "AI-first" memo (Apr 2025), users predicted "inaccurate, lower-quality content," said the app was "now complete rubbish," asked it to "bring back humans," and abandoned streaks of 530–900 days — [The 74, 3 Jun 2025](https://www.the74million.org/article/as-duolingo-turns-to-ai-some-users-say-language-app-has-joined-the-dark-side/)
- Duolingo launched 148 AI-built courses (30 Apr 2025), mostly beginner level. Von Ahn said AI cut course creation from about 12 years to about 1 year. The article describes no human QA process — [TechCrunch, 30 Apr 2025](https://techcrunch.com/2025/04/30/duolingo-launches-148-courses-created-with-ai-after-sharing-plans-to-replace-contractors-with-ai)
- Corrections without rules: "fixes German mistakes (word order, case endings) without explaining the rules." Expected live corrections didn't happen. Wrong-accent TTS — [Trustpilot Praktika reviews, Oct](https://www.trustpilot.com/review/praktika.ai?page=4)
- AI is too fast for beginners and keeps asking questions when the user wants to stop — [Langua App Store reviews, 2025](https://apps.apple.com/us/app/langua-ai-language-learning/id6737520234?uo=4)
- Duolingo Max calls are too short (1–3 minutes) and have no live grammar correction. More speaking doesn't fix a listening-comprehension bottleneck — [StoryLearning, Nov 2026](https://storylearning.com/duolingo-max-review)
- Phrase-level saving is missing in content tools (Language Reactor) — [Mezzoguild, Feb 2025](https://www.mezzoguild.com/language-reactor-review/)
- Learners drift toward enjoyable activities and neglect writing and speaking. Low-effort options help on tired days. Waiting and intimidation at the writing step are dropout points — [Holophrase/Polygloss interview, 2 Nov 2024](https://holophrase.substack.com/p/how-do-we-cross-the-intermediate)

### Inferences
- For a personal app, the features most often wished for are: every correction carries a short rule explanation (the "Explain my answer" pattern), adjustable speed and correction strictness, an explicit "end session and summarise" control, and listening practice, not just speaking.
- Effort tiers ("5-minute easy mode" vs "deep session") address the consistency problem without relying on streak pressure.

### Gaps
- Primary Reddit threads (r/languagelearning, r/duolingo) weren't fetched directly, so the sentiment above is second-hand. No quantitative survey of learner complaints for 2025–2026 was found.

## Q3. What do intermediate (B1) learners need that beginner apps miss?

### Takeaway
B1 learners need to move from scripted scenarios to talking about things that matter to them, with authentic input at the right difficulty, phrase- and collocation-level vocabulary, explicit grammar explanations for errors, and a balanced plan that forces neglected skills. Beginner apps stall them: most AI course expansions (Duolingo's 148 courses, Babbel Speak) explicitly target beginners.

### Cited Findings
- Intermediate learners get stuck repeating introductions and small talk. Beginner material is "too easy or too boring" while open conversation feels too hard. They need prompts on topics they care about, formats with different levels of effort, and a deliberate balance of skills — [Holophrase, Nov 2024](https://holophrase.substack.com/p/how-do-we-cross-the-intermediate)
- Duolingo is frequently cited for stalling intermediate learners, and Langua is recommended for intermediate learners who want input-based learning (reading, listening, podcasts) — [Oxford English Global, Jun 2026](https://oxfordenglishglobal.com/blog/best-language-learning-app-reddit/)
- Duolingo's AI courses are mostly beginner level, with advanced content only "planned" — [TechCrunch, Apr 2025](https://techcrunch.com/2025/04/30/duolingo-launches-148-courses-created-with-ai-after-sharing-plans-to-replace-contractors-with-ai)
- Babbel Speak targets "first-time learners who don't know how to start speaking" — [Babbel, Sep 2025](https://www.babbel.com/press/en-us/releases/babbel-speak)
- LLM voice mode is judged suitable mainly for intermediate-or-higher learners — [Takeuchi, Aug 2025](https://jaetakeuchi.substack.com/p/ai-voice-mode-for-language-learners)
- Saving multi-word chunks and collocations is essential, and its absence makes a tool "mostly useless" for the reviewer — [Mezzoguild, Feb 2025](https://www.mezzoguild.com/language-reactor-review/)
- LLMs help intermediate readers through simplified summaries, chunk extraction and breaking down complex sentences — [LanguaTalk, Nov 2026](https://languatalk.com/blog/chatgpt-for-language-learning/)

### Inferences
- For a B1 Romanian learner, valuable features include: graded rewrites of authentic Romanian texts (news, articles) with chunk extraction into SRS, discussion prompts based on the learner's own interests and work, writing tasks with minimal-edit correction, debates and opinion tasks (Langua offers debates), and targeted drills on persistent B1 errors.

### Gaps
- No source specific to Romanian learners at B1, and no research-grade evidence on which interventions break the plateau.

## Q4. LLM-generated exercises and feedback: known pitfalls and mitigations

### Takeaway
Documented failure modes are over-correction (rewriting whole sentences into native-like prose), false-positive errors, "corrections" that change nothing, wrong explanations, inconsistency (forgetting to correct), drifting off target vocabulary, and long replies. Mitigations include minimal-edit correction (best achieved by fine-tuning on about 500 curated examples rather than prompting alone), human-designed curricula with the LLM handling only the conversation, and structured post-session reports.

### Cited Findings
- LLMs "tend to rewrite the whole sentence" to sound native. This hides the actual error, erases the learner's voice and adds vocabulary above their level. Prompting kept drifting back to over-correction however carefully worded, while fine-tuning "won, decisively" and gave stable minimal edits. About 500 high-quality examples delivered most of the benefit. Recommendation: minimal, targeted corrections — [Sumner, CASS blog, 3 Aug 2026; paper: Sumner & Dillon 2026, *Language Education & Assessment* 9, 103750](https://cass.lancs.ac.uk/when-less-is-more-ai-feedback-for-language-learners/)
- ChatGPT tutoring flags errors that aren't there, "fixes" sentences by repeating them unchanged, gets corrections wrong, forgets to correct, over-explains, and makes phrasing stiff — [LanguaTalk, Nov 2026](https://languatalk.com/blog/chatgpt-for-language-learning/)
- Voice mode strays from the assigned content and vocabulary, sometimes gives wrong information, claims to display text it can't, and ignores slow-down and brevity instructions — [Takeuchi, Aug 2025](https://jaetakeuchi.substack.com/p/ai-voice-mode-for-language-learners)
- Feedback-generation research (2025) evaluates LLM feedback on "relevance, factuality, and comprehensibility" and compares keyword-guided, keyword-free and template-guided generation. Results weren't available in the abstract page — [Coyne et al., arXiv 2508.06810, Aug 2025](https://arxiv.org/abs/2508.06810v1)
- Mitigation in practice: Babbel uses expert-designed progression, with AI only for conversational flow — [Babbel, Sep 2025](https://www.babbel.com/press/en-us/releases/babbel-speak). Duolingo's Roleplay gives feedback after the conversation instead of live correction — [StoryLearning, Nov 2026](https://storylearning.com/duolingo-max-review)
- Public trust risk: Duolingo's AI content push drew accusations of lower quality, and TechCrunch reported no QA process in its coverage — [The 74, Jun 2025](https://www.the74million.org/article/as-duolingo-turns-to-ai-some-users-say-language-app-has-joined-the-dark-side/); [TechCrunch, Apr 2025](https://techcrunch.com/2025/04/30/duolingo-launches-148-courses-created-with-ai-after-sharing-plans-to-replace-contractors-with-ai)

### Inferences
- Practical mitigations for a personal Romanian trainer:
  - Ask the LLM for structured JSON corrections (original span, corrected span, error category, a one-line rule) and reject outputs where corrected equals original.
  - Enforce minimal edits with a few-shot set of curated Romanian examples.
  - Run a second-pass "verifier" prompt or another model on generated exercises, such as checking that the answer key is unique and grammatical.
  - Validate morphology deterministically where possible, for example against a Romanian inflection dictionary (DEXonline data) for noun cases and verb conjugations.
  - Let the user flag a wrong exercise and store the flags.
  - Constrain generation to a vocabulary and grammar list for the target level.
- Romanian is a lower-resource language than Spanish or German, so error rates are likely higher (this is an inference; no Romanian-specific evaluation was found).

### Gaps
- No published evaluation of LLM grammar accuracy *for Romanian* was found.
- No detailed public description of how Speak, Langua or Praktika internally validate generated content. Only Babbel's "experts design, AI converses" statement is on record.
