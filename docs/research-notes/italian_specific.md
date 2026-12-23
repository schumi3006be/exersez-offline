# Italian-specific learning: difficulties, levels, spelling rules and data sources (19 Dec 2026)

Research for the Italian pack (backlog item 2 in `docs/specs/other-languages.md`). Learners: adults, A1–B1, English
interface, optional notes for German speakers (decision D3). The Wiktionary and frequency checks below were run from
this repository's cloud session; the scripts are not committed (they are the start of items 16–17).

## 1. What learners find hard

### Cited findings
- No published error-frequency study built on a corpus of English speakers learning Italian turned up. The CELI corpus
  of L2 Italian exists (used in a CLiC-it 2024 paper) but its error findings weren't visible. — [CLiC-it 2024](https://aclanthology.org/2024.clicit-1.44.pdf)
- **Auxiliary choice (avere / essere)** in compound tenses: instructed and uninstructed learners make a
  "non-negligible" share of auxiliary errors, also with core verbs. — Rastelli, *Linguistica e Filologia* 25 (2007),
  [aisberg.unibg.it](https://aisberg.unibg.it/bitstream/10446/103/2/LeF25%282007%29Rastelli.pdf)
- For **German speakers** auxiliary selection has been studied experimentally (Frascarelli; only the introduction was
  read). German also chooses between *haben* and *sein*, so the concept is familiar, but the verb lists differ (rule of
  thumb: movement → essere; *rimanere* also essere). — [Frascarelli, Roma TrE Press](https://romatrepress.uniroma3.it/wp-content/uploads/2025/04/25.-Mara-Frascarelli.pdf),
  [de.wikibooks Italienisch/Perfekt](https://de.wikibooks.org/wiki/Italienisch/_Perfekt)
- English speakers default to *avere* for every perfect, because English always uses "have". — [Elon.io](https://elon.io/grammar/italian/errors/auxiliary-selection)
- Teaching sites (not corpus-based) list the same recurring errors: *essere* where Italian uses *avere* (*ho freddo*,
  not *sono freddo*), *piacere* turned round (the liked thing is the subject), a subject pronoun before every verb,
  the indicative instead of the subjunctive after *penso che*, *per* vs *da* with time, *potere* for every "can"
  (*sapere* for skills), double consonants, false friends (*fattoria* ≠ factory). —
  [dailyitalianwords.com](https://dailyitalianwords.com/mistakes-english-speakers-make-in-italian/),
  [Elon.io overview](https://elon.io/grammar/italian/errors/overview)

### Background knowledge (not checked against a fetched source; check before writing the sheets)
- **Articles**: seven definite forms chosen by gender, number *and the next sound* (il / lo / l' / la / i / gli / le;
  lo and gli before s+consonant, z, gn, ps, x, y and i+vowel). The article follows the word right after it, so
  *il nuovo studente* but *lo studente*.
- **Articulated prepositions**: di/a/da/in/su + article fuse (del, allo, dall', negli, sulle); 35 forms.
- **Passato prossimo vs imperfetto** (aspect), the participle agreeing with the subject after *essere* and with a
  preceding *lo/la/li/le* after *avere* (*le ho viste*).
- **Clitic pronouns** and their combinations (*glielo*, *me ne*), *ci* and *ne*.
- **Congiuntivo** after verbs of opinion, wish and doubt and after some conjunctions (*benché*, *prima che*).
- **Gender surprises**: *-a* masculines (*il problema*, *il programma*), *la mano*, plurals that change gender
  (*l'uovo → le uova*, *il braccio → le braccia*), invariable nouns (*la città → le città*, *la foto*, *il bar*).
- **Double consonants** change the word: *caro/carro, pala/palla, sete/sette, capelli/cappelli, nono/nonno*.
- Pronunciation: c/g before e/i, *gl*, *gn*, *sc*; stress is not written except on a final vowel.
- **For German speakers**: haben/sein perfect, *Präteritum* vs *Perfekt* is not the same split as imperfetto vs passato
  prossimo; *Konjunktiv I/II* help with the idea of the subjunctive but not with where Italian needs it; separable
  verbs have no Italian counterpart.

## 2. Levels

- The reference description is the **Profilo della lingua italiana** (Spinelli & Parizzi, La Nuova Italia 2010,
  A1–B2: functions, grammar, vocabulary per level). Not online in full. — [Università per Stranieri di Perugia](https://www.unistrapg.it/en/node/6981)
- The certification bodies publish syllabi (CILS, CELI, PLIDA). The joint A1 reference syllabus and level content
  lists from Italian cultural institutes are online and good enough to order the curriculum (item 21). —
  [Sillabo A1 (UniGe)](https://unige.it/sites/unige.it/files/documents/sillabo_300920.pdf),
  [IIC Buenos Aires A1](https://iicbuenosaires.esteri.it/wp-content/uploads/2025/05/Contenuti-Livello-A1.pdf),
  [A2](https://iicbuenosaires.esteri.it/wp-content/uploads/2025/05/Contenuti-Livello-A2.pdf),
  [B1](https://iicbuenosaires.esteri.it/wp-content/uploads/2025/05/Contenuti-Livello-B1.pdf),
  [Provinz Bozen A1](https://www.provinz.bz.it/formazione-lingue/languages/downloads/Contenuti_A1.pdf),
  [A2](https://www.provinz.bz.it/formazione-lingue/languages/downloads/Contenuti_A2.pdf)
- Usual order (background, to confirm against those lists): A1 — articles, gender and plural, present (regular,
  *essere/avere/andare/fare*, *-isc-*), *c'è/ci sono*, possessives with articles, *piacere*, numbers, simple
  prepositions; A2 — passato prossimo with both auxiliaries, reflexives, direct and indirect pronouns, articulated
  prepositions, imperfetto, future, *ci* and *ne*, comparisons; B1 — conditional, congiuntivo presente (and passato),
  combined pronouns, imperative with pronouns, relative pronouns (*che, cui, il quale*), *si* impersonal and passive,
  trapassato prossimo.

## 3. Spelling: what counts as an error (agreed 19 Dec 2026; rule set for item 25)

Today's rule for Romanian: missing diacritics and one-letter typos are accepted but pointed out, except where the
difference is grammar (-ă/-a). The Italian equivalent:

| Difference | Example | Proposal |
|---|---|---|
| Accent that makes another word | è/e, sì/si, sé/se, né/ne, dà/da, là/la, lì/li, tè/te | **Error** (list in the pack, like `ART_EXEMPT` the other way round) |
| Final accent that marks a tense | parlò/parlo, farò/faro, sarà/sara | **Error**: the accent is the ending |
| Other missing final accent | città → citta, perché → perche, più → piu | Accepted, pointed out |
| Wrong accent direction | perchè (for perché), caffé (for caffè) | Accepted, pointed out (very common: *perchè* is word 397 of the subtitle list, 72k times) |
| Apostrophe typed instead of accent | e' → è, piu' → più, perche' → perché | Accepted, pointed out (common keyboard habit, see §5) |
| Wrong apostrophe | pò (for po'), qual' è (for qual è), un'amico (for un amico) | po'/qual: pointed out; **un'/un is an error** (it marks the gender) |
| Elision missing or extra | lo amico (for l'amico), dell'acqua → della acqua | **Error** where the article form is the exercise; else pointed out |
| Double consonant | capelli/cappelli, sete/sette | **Error when the result is another word in the dictionary**, otherwise a one-letter typo (accepted, pointed out). Same idea as the noun drill's "diacritics forgiven only when they don't make another form" |
| Capital letter | Lei (formal) | Not checked, as today |

How these map to the settings (item 5, built): accent pairs → `LANG.pairs` (the tense pairs like parlò/parlo to be generated from the dictionary); apostrophe for accent → `LANG.aposAccent`; *un'*/*un*: different word counts, so a mistake already; double consonant that makes a word → `LANG.typoRealWord`; apostrophe words → `LANG.noTypo:/'/`. Built 23 Dec 2026 (item 25): *qual'è* through `LANG.aposSpace`; missing elision (*lo amico*) is still a plain mistake (needs the noun drill to know when the article is the exercise).

Typo forgiveness stays off inside apostrophe clusters (*l'ho / l'hai*, *c'è / ce*), like the Romanian hyphen clusters.
The last letters carry the grammar in Italian too (parl-o/-a/-i/-ano), so `isTypo()`'s rule of "not in the last
two letters" fits as it is.

## 4. Wiktionary (kaikki.org) coverage

- kaikki.org's Italian: ~590,000 word forms; senses: ~139,000 noun, ~80,000 adjective, ~470,000 verb (mostly
  "form of" senses for conjugated forms), ~480 pronoun. The whole-language file is 743 MB and marked deprecated
  (like Romanian's); per-word files work: `https://kaikki.org/dictionary/Italian/meaning/<c>/<ca>/<word>.jsonl`.
  Licence as for Romanian: CC BY-SA 4.0 (see `wiktionary_kaikki.md`).
- **Nouns** (17 checked: amico, bar, braccio, casa, città, crisi, foto, gnocco, libro, mano, problema, ragazzo,
  sport, studente, uomo, uovo, zio): gender in the headword for all; plural as a tagged form for 13; *invariable* in
  the headword for città, crisi, foto, sport. Two have the plural **only in the headword text**: *braccio* (braccia f /
  bracci m, by meaning) and *bar*. The gender change of *uova* is tagged (`feminine, plural`). There are no article
  forms: the article has to be **derived by rule** — the rule (§1) gave the right singular and plural article for all
  17 (l'amico/gli amici, lo gnocco/gli gnocchi, lo sport, lo zio/gli zii, l'uovo/le uova, la mano/le mani).
- **Verbs** (andare, essere, fare, parlare, finire, piacere, alzarsi): full tables (`source: conjugation`) for every
  tense the drill needs plus passato remoto, with the **auxiliary as a tagged form** (finire: avere/essere, piacere:
  essere). After the clean-up below, present, imperfect, future, conditional and present subjunctive came out
  correct for all six non-reflexive verbs, e.g. finire: finisco, finisci, finisce, finiamo, finite, finiscono.
  Reflexive verbs are separate entries with the pronoun in the forms (*mi alzo*, *si alzano*, imperative *alzati*).
- Things to handle when extracting:
  - **Stress marks.** Wiktionary writes stress on every form (*pàrlo, sóno, èssere, finìsco, casìna*). Standard
    spelling keeps an accent only on a final stressed vowel. Remove accents from non-final vowels; on monosyllables
    keep it only for the standard set (è, dà, sì, sé, né, là, lì, già, più, può, giù, ciò, tè): Wiktionary's *và, fà,
    sò* must become *va, fa, so*. Final *-ó/-í* become *-ò/-ì*.
  - **Variants without tags.** Many old or regional forms are listed with no `archaic`/`dialectal` tag (fare: *fò,
    fòne, fàzzo*). Take the **first** form of each cell in the first conjugation table and drop forms with
    archaic/literary/dialectal/regional/poetic/obsolete tags.
  - **Imperative**: lists several forms (fare: *fai, fa', fà*) and the negative infinitive; take the standard one
    plus *fa'/va'/da'/sta'/di'* as accepted second forms (`VERB_ALSO`).
  - **Plural from the headword** when no tagged plural exists; meaning-dependent double plurals (*braccia/bracci*)
    go to a small exception list.
  - Article exceptions to keep by hand: *gli dei*, words starting with foreign *w/h/j* (*il weekend*, *lo yogurt*),
    *pn-* (*lo/il pneumatico*: accept both).

## 5. Frequency list (FrequencyWords, OpenSubtitles 2018, CC BY-SA 4.0)

- `https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/it/it_50k.txt`: 50,000 words,
  same format as the Romanian list. Top words: *e, non, che, di, la, il, un, a, per, è*.
- **Subtitles drop accents**: *perche* (489k) is more frequent than *perché* (418k); *piu* ≈ *più*, *cosi* ≈ *così*,
  *citta* ≈ *città*. Apostrophe spellings are common too (*e'* 78k, *piu'* 30k, *perche'* 28k) and the wrong
  *perchè* is word 397. `build-dict.js` must **fold accents and apostrophe spellings before counting**, or
  everyday words lose half their weight and wrong spellings become entries.
- Elided forms are separate tokens (*l'* 1.8M, *un'*, *dell'*, *all'*, *c'*), so tapping *dell'acqua* can look up
  *dell'* (→ di + lo) and *acqua* separately.

## 6. Voices

Background, to check on a phone (item 26): Android's Google text-to-speech ships Italian (`it-IT`) voices, and Google
speech recognition supports Italian. Italian voices are far more common on phones than Romanian ones, so "no voice"
should be rare.

## 7. What this means for the backlog

- Item 5 (checking rules from the pack) needs: a list of accent pairs that are errors, final accents as endings,
  apostrophe ↔ accent equivalence, and "double consonant is an error when it makes a dictionary word".
- Item 6 (noun table shape): Italian cells are **singular + article, plural + article**, with the article computed
  by rule; articulated prepositions can be a gap exercise (*___ (in + il) cassetto*).
- Item 7 (verb tenses): a per-verb **auxiliary column** (avere / essere / both) and participle agreement in the
  `compound()` hook; reflexive verbs always take essere.
- Item 16 (`build-dict.js --lang it`): stress-mark clean-up, first-form-per-cell rule, folded frequency counting,
  plural from the headword.
- Curriculum (item 21): order from the IIC/CILS level lists; contrast pairs to start with: passato prossimo vs
  imperfetto, avere vs essere, indicativo vs congiuntivo after *penso che*, *di/da*, *per/da* with time,
  *potere/sapere*, *ci/ne*, *lo/gli/le* as pronouns.

## Gaps

- No corpus-based ranking of errors by English (or German) speakers was found; the error list is from teaching sites.
- The Profilo della lingua italiana itself was not read; the level order above is background knowledge.
- Only 17 nouns and 7 verbs were checked; the full build will report misses the way `data/dict-report.txt` does.
- Voices and speech recognition were not tested on a device.
