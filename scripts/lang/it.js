// Italian settings for scripts/fetch-wiktionary.js and scripts/build-dict.js (items 16, 19). Rules from
// docs/research-notes/italian_specific.md §4–5: stress marks cleaned up, first form per cell, per-verb auxiliary,
// accent and apostrophe spellings of the frequency list merged before counting.
const SKIP_TAGS = /\b(proscribed|archaic|obsolete|dated|rare|regional|literary|poetic|dialectal)\b/;
// Monosyllables that keep their written accent (è, dà, sì …); Wiktionary's và, fà, sò, stà become va, fa, so, sta.
const KEEP = new Set(['è', 'dà', 'sì', 'sé', 'né', 'là', 'lì', 'già', 'più', 'può', 'giù', 'ciò', 'tè']);
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
// Wiktionary writes the stress on every form (pàrlo, sóno, èssere): standard spelling keeps an accent only on a
// final stressed vowel, grave except on é (perché); a monosyllable only in the KEEP set.
function unstress(f) {
  const z = f.slice(-1); let s = plain(f.slice(0, -1)) + ({ 'ó': 'ò', 'í': 'ì', 'ú': 'ù' }[z] || z);
  const b = plain(s).slice(0, -1);
  if (s !== plain(s) && !/[aeo]|[iu][^aeiou]/.test(b) && !KEEP.has(s)) s = plain(s);   // monosyllable: và → va
  return s;
}
const GRAVE = { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù' };
const P6 = [['first-person', 'singular'], ['second-person', 'singular'], ['third-person', 'singular'], ['first-person', 'plural'], ['second-person', 'plural'], ['third-person', 'plural']];
module.exports = {
  unstress,
  code: 'it',
  wiktName: 'Italian',
  letters: 'a-zàèéìíîòóùú',
  badTags: [],
  dictVar: 'EXERSEZ_DICT',
  nounCells: { pl: ['plural'] },        // entries list only the plural; the lemma is the singular (item 20)
  nounExtra: ['gp'],                    // plural gender when it differs (l'uovo → le uova), filled by nounFix
  // Item 20 (research note §4): the plural of the noun itself, not of its feminine counterpart (dio: dei, not dee);
  // invariable nouns (città, re, foto) and plurals only in the headword (braccio: braccia f) come from the headword.
  nounFix(e, c, lemma, g) {
    const head = (e.head_templates || []).map(h => h.expansion || '').join(' '), other = g === 'm' ? 'feminine' : 'masculine';
    const forms = (e.forms || []).filter(f => !(f.tags || []).some(t => SKIP_TAGS.test(t) || t === 'error-unknown-tag'));
    const twin = forms.some(f => f.tags.includes(other) && !f.tags.includes('plural'));
    // "m or f by sense" (collega, turista): drilled as masculine, so the feminine plural is left out
    const common = twin || /\bm or f\b/.test(head);
    let pl = forms.filter(f => f.tags.includes('plural') && !(common && f.tags.includes(other)));
    if (pl.length) {
      if (pl[0].tags.includes(other)) pl = pl.filter(f => f.tags.includes(other));   // le ginocchia, not le ginocchi
      c.pl = [...new Set(pl.map(f => unstress(f.form)))];
      if (pl[0].tags.includes(other)) c.gp = [other[0]];
      return;
    }
    const m = head.match(/\(plural (?:\([^)]*\) )?([^\s,()]+)(?: ([mf])\b)?/);
    if (m) { c.pl = [unstress(m[1])]; if (m[2] && m[2] !== g) c.gp = [m[2]]; c.note = `plural from the headword: ${c.pl[0]}${c.gp ? ' ' + c.gp[0] : ''}`; return; }
    if (/invariable/.test(head) || /[àèéìòù]$/.test(lemma)) { c.pl = [lemma]; return; }   // final accent: always invariable (felicità)
    if (/[^aeiouàèéìòù]$/.test(lemma)) { c.pl = [lemma]; c.note = 'no plural listed; a foreign word ending in a consonant, taken as invariable'; }
    else delete c.pl;
  },
  cleanForm: unstress,
  firstPerCell: true,                  // every Wiktionary form, before indexing and the verb tables
  // Frequency list: e' / piu' / perche' are accent spellings (e' → è); po' stays.
  fix: s => s === "po'" ? s : s.replace(/([aeiou])'$/, (m, v) => GRAVE[v]),
  // Subtitles drop accents (perche 489k > perché 418k, and perche is also a plural of perca): a plain token's count
  // goes to the accented spelling with the same letters, except for the pairs where both are everyday words.
  mergeAccents: true,
  keepPlain: ['e', 'si', 'la', 'li', 'da', 'ne', 'se', 'te', 'papa'],
  goodSpelling: w => unstress(w) === w,   // only a standard spelling takes the counts (not quì, dì, ché)
  // "apocopic form of uno: a, an", "alternative form of e …", "contraction of di l'": the short word is a form of the
  // full one, so un, quel, aver, ben, ed count for uno, quello, avere, bene, e (and look them up).
  shortOf: g => (g.match(/^(?:apocopic|elided|alternative|apheretic) form of ([^\s:;,/]+)/) || [])[1],
  formChain: true,
  formOfPos: true,
  headwordFirst: true,
  formPrefix: /^(che|non) /,
  auxVerbs: /^$/,
  nounForms: () => [],                  // Italian entries list their plurals; articles are separate words
  info(L) {
    const h = L.h.replace(/\(.*$/, m => m.replace(/[^\s(),]+/g, unstress)), x = h.replace(/^\S+/, '').trim();
    if (L.p === 'n') { const g = (x.match(/^(m|f)\b/) || [])[1]; const pl = (x.match(/plural ([^\s,)]+)/) || [])[1]; return [g && g + '.', pl && 'pl. ' + pl, /invariable/.test(x) && 'invariable'].filter(Boolean).join(' ') }
    if (L.p === 'adj') { const f = (x.match(/feminine ([^\s,)]+)/) || [])[1]; return f ? 'f. ' + f : '' }
    if (L.p === 'v') { const a = (x.match(/auxiliary ([^\s,)]+)/) || [])[1], part = (x.match(/past participle ([^\s,)]+)/) || [])[1];
      return [part && 'part. ' + part, a && 'aux. ' + a].filter(Boolean).join(', ') }
    return '';
  },
  drillSkip: [],
  verbRank: 'score',
  verbGloss: { essere: 'be' },          // first senses that the gloss filter drops ("Used as a copula. to be")
  verbRowNote: 'infinitive | gloss | auxiliary (avere / essere, the first listed) | past participle | presente ×6 | imperfetto ×6 | futuro ×6 | condizionale ×6 | congiuntivo presente ×6 (without "che") | imperativo tu,voi',
  verbRow(L) {
    // first form of each cell (later ones are old or regional variants without tags: fare fò, fòne, fàzzo)
    const want = (...need) => { for (const [f, tags] of L.f) { const t = tags.split(' '); if (!SKIP_TAGS.test(tags) && need.every(x => t.includes(x)) && !t.includes('negative') && !t.includes('formal')) return f.replace(/^che /, '') } return null };
    const six = (...tags) => P6.map(p => want(...tags, ...p));
    const aux = want('auxiliary'), part = want('participle', 'past'), pres = six('indicative', 'present'), impf = six('indicative', 'imperfect'),
      fut = six('indicative', 'future'), cond = six('conditional'), subj = six('subjunctive', 'present'),
      imp = [want('imperative', 'second-person', 'singular'), want('imperative', 'second-person', 'plural')];
    // reflexive verbs (mi alzo) and impersonal ones (no full table) are left out
    if (!part || !/^(avere|essere)$/.test(aux) || [...pres, ...impf, ...fut, ...cond, ...subj].some(x => !x || x.includes(' '))) return null;
    const en = this.verbGloss[L.w] || (L.g.find(g => /^to /.test(g)) || L.g[0]).replace(/^to /, '').replace(/, to /g, ', ');
    return [L.w, en, aux, part, pres.join(','), impf.join(','), fut.join(','), cond.join(','), subj.join(','), imp.map(x => x || '').join(',')];
  },
};
