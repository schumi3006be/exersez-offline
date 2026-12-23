// Romanian settings for scripts/fetch-wiktionary.js and scripts/build-dict.js (item 16). Everything in those scripts
// that only holds for Romanian lives here; a new language gets its own scripts/lang/<code>.js with the same names.
const SKIP_TAGS = /\b(proscribed|archaic|obsolete|dated|rare|regional)\b/;
module.exports = {
  code: 'ro',
  wiktName: 'Romanian',                 // kaikki.org's language name (URL and dump file name)
  letters: 'a-zăâîșț',                  // lower-case letters of a word (forms with other letters are dropped)
  badTags: ['Cyrillic', 'Moldavian'],   // form tags to drop on top of the shared ones (old scripts, spelling variants)
  dictVar: 'RO_DICT',                   // the global app/lang/ro/dict.js sets
  // scripts/build-nouns.js (item 17): Wiktionary table tags of the singular and of each cell in LANG.nouns.fields.
  nounLetters: 'a-zăâîșțéèü',           // letters of a noun table form (a few loanwords keep é, è, ü)
  nounCells: {
    sg:    ['nominative', 'indefinite', 'singular'],
    pl:    ['nominative', 'indefinite', 'plural'],
    def:   ['nominative', 'definite', 'singular'],
    defpl: ['nominative', 'definite', 'plural'],
    gd:    ['genitive', 'definite', 'singular'],
    gdpl:  ['genitive', 'definite', 'plural'],
    igd:   ['genitive', 'indefinite', 'singular'],   // bare form after unei/unui
  },
  // Old or wrong code points in the frequency list → the standard ones (cedilla → comma below).
  fix: s => s.replace(/ş/g, 'ș').replace(/Ş/g, 'Ș').replace(/ţ/g, 'ț').replace(/Ţ/g, 'Ț'),
  formPrefix: /^(să|nu|a) /,            // words a dump form starts with that aren't part of it ("să meargă" → meargă)
  auxVerbs: /^(a|am|ai|au|ați|aș|ar|voi|vei|va|vom|veți|vor)$/,   // auxiliary forms that are verb entries too: never drilled

  // Many noun entries in the dump list only the plural. For the look-up index (form → lemma) the usual articled and
  // genitive-dative forms are added by rule; a wrong guess only means a form that never matches anything.
  nounForms(w, h, f) {
    if (f.some(([, t]) => t.includes('definite'))) return [];
    const g = (h.replace(w, '').trim().match(/^(m|f|n)\b/) || [])[1], pl = (f.find(([, t]) => t === 'plural') || [])[0];
    if (!g || !pl || pl.includes(' ')) return [];
    const out = [];
    if (g === 'f') {
      out.push(w.endsWith('ie') ? w.slice(0, -1) + 'a' : w.endsWith('ă') ? w.slice(0, -1) + 'a' : w.endsWith('e') ? w.slice(0, -1) + 'ea' : w.endsWith('a') ? w + 'ua' : w);
      out.push(w.endsWith('ie') ? w + 'i' : pl + 'i');   // casei, datoriei
      out.push(pl + 'le', pl + 'lor');
    } else {
      out.push(/[^aeiouăâî]$/.test(w) ? w + 'ul' : w.endsWith('u') ? w + 'l' : w.endsWith('e') ? w + 'le' : w);
      out.push(/[^aeiouăâî]$/.test(w) ? w + 'ului' : w.endsWith('u') ? w + 'lui' : w.endsWith('e') ? w + 'lui' : w);
      if (pl.endsWith('i') && !(g === 'n' && pl.endsWith('uri'))) out.push(pl + 'i', pl + 'lor'); else out.push(pl + 'le', pl + 'lor');
    }
    return out.map(x => [x, 'guessed']);
  },

  // Short grammar note per lemma, from the head line.
  info(L) {
    const h = L.h.replace(/^a /, '').replace(L.w, '').trim();
    if (L.p === 'n') { const g = (h.match(/^(m|f|n)\b/) || [])[1]; const pl = (h.match(/plural ([^\s,)]+)/) || [])[1]; return [g && g + '.', pl && 'pl. ' + pl].filter(Boolean).join(' ') }
    if (L.p === 'adj') { const f = (h.match(/feminine singular ([^\s,)]+)/) || [])[1]; return f ? 'f. ' + f : '' }
    if (L.p === 'v') { const part = (h.match(/past participle ([^\s,)]+)/) || [])[1], pres = (h.match(/present ([^\s,)]+)/) || [])[1];
      return [pres && 'el ' + pres, part && 'part. ' + part].filter(Boolean).join(', ') }
    return '';
  },

  // Impersonal or (almost always) reflexive verbs: a plain eu…ei table would teach forms nobody uses.
  drillSkip: ['trebui', 'întâmpla', 'teme', 'bucura', 'descurca', 'aminti', 'ploua', 'ninge', 'cuveni', 'păsa', 'căsători', 'îndrăgosti', 'sinucide', 'odihni', 'grăbi', 'comporta', 'concentra', 'calma', 'liniști', 'relaxa', 'îngrijora', 'întâmpina', 'ima', 'crăciuni', 'referi', 'apropia', 'trezi'],

  // Tense tag mapping: one VERBS row (LANG.verbs.fields in the pack), or null when the table isn't complete.
  verbRowNote: 'infinitive (without "a") | gloss | past participle | present ×6 | imperfect ×6 | subjunctive ×6 (without "să") | imperative tu,voi',
  verbRow(L) {
    const want = (...need) => { for (const [f, tags] of L.f) { const t = tags.split(' '); if (!SKIP_TAGS.test(tags) && need.every(x => t.includes(x)) && !t.includes('negative')) return f.replace(/^să /, '') } return null };
    const P6 = [['first-person', 'singular'], ['second-person', 'singular'], ['third-person', 'singular'], ['first-person', 'plural'], ['second-person', 'plural'], ['third-person', 'plural']];
    const part = want('participle'), pres = P6.map(p => want('indicative', 'present', ...p)),
      impf = P6.map(p => want('indicative', 'imperfect', ...p)), subj = P6.map(p => want('subjunctive', 'present', ...p)),
      imp = [want('imperative', 'second-person', 'singular'), want('imperative', 'second-person', 'plural')];
    // reflexive and impersonal verbs (no full table) are left out
    if (!part || [...pres, ...impf, ...subj].some(x => !x || x.includes(' '))) return null;
    return [L.w, L.g[0].replace(/^to /, ''), part, pres.join(','), impf.join(','), subj.join(','), imp.map(x => x || '').join(',')];
  },
};
