// Italian settings for scripts/fetch-wiktionary.js and scripts/build-dict.js (item 16). A first try only, to show
// the config works: the Italian build proper is Phase 4 (see docs/research-notes/italian_specific.md: folded
// frequency counting of perche / perche' / perché, stress-mark clean-up, first form per cell, per-verb auxiliary).
const SKIP_TAGS = /\b(proscribed|archaic|obsolete|dated|rare|regional|literary|poetic)\b/;
module.exports = {
  code: 'it',
  wiktName: 'Italian',
  letters: 'a-zàèéìíîòóùú',
  badTags: [],
  dictVar: 'EXERSEZ_DICT',
  nounCells: { pl: ['plural'] },        // entries list only the plural; the lemma is the singular (first try, Phase 4)
  fix: s => s,
  formPrefix: /^(che|non) /,
  auxVerbs: /^$/,
  nounForms: () => [],                  // Italian entries list their plurals; articles are separate words
  info(L) {
    const h = L.h.replace(L.w, '').trim();
    if (L.p === 'n') { const g = (h.match(/^(m|f)\b/) || [])[1]; const pl = (h.match(/plural ([^\s,)]+)/) || [])[1]; return [g && g + '.', pl && 'pl. ' + pl].filter(Boolean).join(' ') }
    if (L.p === 'adj') { const f = (h.match(/feminine ([^\s,)]+)/) || [])[1]; return f ? 'f. ' + f : '' }
    return '';
  },
  drillSkip: [],
  verbRowNote: 'infinitive | gloss | past participle | presente ×6 | imperfetto ×6 | congiuntivo presente ×6 | imperative tu,voi',
  verbRow(L) {
    const want = (...need) => { for (const [f, tags] of L.f) { const t = tags.split(' '); if (!SKIP_TAGS.test(tags) && need.every(x => t.includes(x)) && !t.includes('negative')) return f.replace(/^che /, '') } return null };
    const P6 = [['first-person', 'singular'], ['second-person', 'singular'], ['third-person', 'singular'], ['first-person', 'plural'], ['second-person', 'plural'], ['third-person', 'plural']];
    const part = want('participle', 'past'), pres = P6.map(p => want('indicative', 'present', ...p)),
      impf = P6.map(p => want('indicative', 'imperfect', ...p)), subj = P6.map(p => want('subjunctive', 'present', ...p)),
      imp = [want('imperative', 'second-person', 'singular'), want('imperative', 'second-person', 'plural')];
    if (!part || [...pres, ...impf, ...subj].some(x => !x || x.includes(' '))) return null;
    return [L.w, L.g[0].replace(/^to /, ''), part, pres.join(','), impf.join(','), subj.join(','), imp.map(x => x || '').join(',')];
  },
};
