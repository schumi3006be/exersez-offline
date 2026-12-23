// Builds the offline dictionary and the verb tables from Wiktionary (via kaikki.org) and a frequency list.
//
//   node scripts/build-dict.js [--size 10000] [--verbs 400]
//
// Needs data/ro/cache/ro-wikt.jsonl (run scripts/fetch-wiktionary.js once) and data/ro/cache/ro_50k.txt
// (FrequencyWords, OpenSubtitles 2018, CC BY-SA 4.0:
//  https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/ro/ro_50k.txt).
// Writes
//   app/lang/ro/dict.js        window.RO_DICT: the most frequent lemmas with short English glosses and every
//                           inflected form (loaded on the first look-up; cached by the service worker)
//   app/lang/ro/pack.js        VERBS between /* VERBS:BEGIN */ and /* VERBS:END */ (conjugation tables for the verb drill)
//   data/ro/dict-report.txt    counts, frequent words with no entry, verbs left out
// Data: Wiktionary contributors, CC BY-SA 4.0 (adapted: glosses shortened, forms selected).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const WIKT = path.join(ROOT, 'data/ro/cache/ro-wikt.jsonl'), FREQ = path.join(ROOT, 'data/ro/cache/ro_50k.txt');
const OUT_DICT = path.join(ROOT, 'app/lang/ro/dict.js'), APP = path.join(ROOT, 'app/lang/ro/pack.js');
const REPORT = path.join(ROOT, 'data/ro/dict-report.txt');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? +process.argv[i + 1] : d };
const SIZE = arg('--size', 10000), NVERBS = arg('--verbs', 400);
for (const f of [WIKT, FREQ]) if (!fs.existsSync(f)) { console.error('Missing ' + f + ' (see the comment at the top).'); process.exit(1) }

const fix = s => s.replace(/ş/g, 'ș').replace(/Ş/g, 'Ș').replace(/ţ/g, 'ț').replace(/Ţ/g, 'Ț');
const POS = { noun: 'n', verb: 'v', adj: 'adj', adv: 'adv', pron: 'pron', det: 'det', num: 'num', prep: 'prep', conj: 'conj',
  intj: 'intj', article: 'art', particle: 'part', contraction: 'contr', phrase: 'phr', prep_phrase: 'phr' };
const SKIP_TAGS = /\b(proscribed|archaic|obsolete|dated|rare|regional)\b/;

// Many noun entries in the dump list only the plural. For the look-up index (form → lemma) the usual articled and
// genitive-dative forms are added by rule; a wrong guess only means a form that never matches anything.
function nounForms(w, h, f) {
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
}
// ---------- read Wiktionary
const lemmas = new Map();   // key word|pos → {w, p, h, g[], f[[form,tags]]}
const formOf = new Map();   // form → Set(lemma word) from "form of" entries
for (const line of fs.readFileSync(WIKT, 'utf8').split('\n')) {
  if (!line) continue; const e = JSON.parse(line); const p = POS[e.p]; if (!p) continue;
  for (const l of e.of) if (!l.includes(' ') || e.w.includes(' ')) { if (!formOf.has(e.w)) formOf.set(e.w, new Set()); formOf.get(e.w).add(l) }
  const gl = [];
  for (const { g, t } of e.g) {
    if (t.some(x => ['archaic', 'obsolete', 'rare', 'dated', 'regional'].includes(x))) continue;
    if (/ – | - /.test(g) || /^(Used|Forms|Connects|Alternative|The \w+ letter)/.test(g) || /^(\w+ )?(form|spelling) of /i.test(g)) continue;
    let s = g.replace(/\s*\([^)]{25,}\)/g, '').replace(/\.$/, '').trim();
    if (s.length > 60) s = s.slice(0, 57).replace(/[ ,;]+\S*$/, '') + '…';
    if (s && !gl.includes(s)) gl.push(s);
  }
  // Wiktionary sometimes marks every sense of a common word as old (nimic, curând): keep the first one then.
  if (!gl.length && e.g.length && !/ – /.test(e.g[0].g) && !/(form|spelling) of /i.test(e.g[0].g)) gl.push(e.g[0].g.replace(/^synonym of /, '').replace(/\.$/, ''));
  if (!gl.length) continue;
  if (p === 'n') e.f.push(...nounForms(e.w, e.h, e.f));
  const k = e.w + '|' + p, old = lemmas.get(k);
  if (old) { for (const s of gl) if (!old.g.includes(s)) old.g.push(s); old.f.push(...e.f); continue }
  lemmas.set(k, { w: e.w, p, h: e.h, g: gl, f: e.f });
}
const byWord = new Map(); for (const L of lemmas.values()) { if (!byWord.has(L.w)) byWord.set(L.w, []); byWord.get(L.w).push(L) }

// Every single-word form of a lemma → that lemma (forms with "să"/"nu" lose them: "să meargă" → meargă).
const formsOf = L => {
  const s = new Set();
  for (const [f, tags] of L.f) {
    if (SKIP_TAGS.test(tags)) continue;
    const x = f.replace(/^(să|nu|a) /, '');
    if (!x.includes(' ') && x !== L.w && x !== 'verb' && /^[a-zăâîșț-]+$/.test(x)) s.add(x);
  }
  return [...s];
};
const index = new Map();   // form → Set(lemma key)
const addIx = (f, k) => { if (!index.has(f)) index.set(f, new Set()); index.get(f).add(k) };
for (const [k, L] of lemmas) { addIx(L.w, k); for (const f of formsOf(L)) addIx(f, k) }
for (const [f, ls] of formOf) for (const l of ls) for (const L of byWord.get(l) || []) addIx(f, L.w + '|' + L.p);

// Subtitle spellings often drop diacritics (stiu, multumesc): fall back to the folded form.
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const folded = new Map(); for (const [f, ks] of index) { const x = fold(f); if (!folded.has(x)) folded.set(x, new Set()); for (const k of ks) folded.get(x).add(k) }
// ---------- frequency → lemma scores
// Two passes. A form shared by several lemmas (la: the preposition and "a la", to wash) is split in proportion to
// how often each lemma's own, unshared forms occur, so a rare homograph doesn't ride on a common word.
const freq = [], missing = [];
let rank = 0;
for (const line of fs.readFileSync(FREQ, 'utf8').split('\n')) {
  const [w0, n0] = line.trim().split(/\s+/); if (!w0) continue; rank++;
  const w = fix(w0.toLowerCase()), n = +n0;
  const ks = index.get(w) || folded.get(fold(w));
  if (!ks) { if (rank <= 5000 && /^[a-zăâîșț]+$/.test(w)) missing.push(w); continue }
  freq.push([[...ks], n]);
}
const own = new Map(); for (const [ks, n] of freq) if (ks.length === 1) own.set(ks[0], (own.get(ks[0]) || 0) + n);
const score = new Map();
for (const [ks, n] of freq) {
  const wts = ks.map(k => (own.get(k) || 0) + 1), tot = wts.reduce((a, b) => a + b, 0);
  ks.forEach((k, i) => score.set(k, (score.get(k) || 0) + n * wts[i] / tot));
}
const chosen = [...score.entries()].sort((a, b) => b[1] - a[1]).slice(0, SIZE).map(([k]) => lemmas.get(k));

// ---------- short grammar info per lemma
function info(L) {
  const h = L.h.replace(/^a /, '').replace(L.w, '').trim();
  if (L.p === 'n') { const g = (h.match(/^(m|f|n)\b/) || [])[1]; const pl = (h.match(/plural ([^\s,)]+)/) || [])[1]; return [g && g + '.', pl && 'pl. ' + pl].filter(Boolean).join(' ') }
  if (L.p === 'adj') { const f = (h.match(/feminine singular ([^\s,)]+)/) || [])[1]; return f ? 'f. ' + f : '' }
  if (L.p === 'v') { const part = (h.match(/past participle ([^\s,)]+)/) || [])[1], pres = (h.match(/present ([^\s,)]+)/) || [])[1];
    return [pres && 'el ' + pres, part && 'part. ' + part].filter(Boolean).join(', ') }
  return '';
}

// ---------- dictionary file: one line per lemma: word \t pos \t gloss; gloss \t info \t forms
const lines = chosen.map(L => [L.w, L.p, L.g.slice(0, 3).join('; '), info(L), formsOf(L).join(' ')].join('\t'));
fs.mkdirSync(path.dirname(OUT_DICT), { recursive: true });
fs.writeFileSync(OUT_DICT, `// Generated by scripts/build-dict.js — do not edit.
// Romanian → English: the ${lines.length} most frequent lemmas (frequency: FrequencyWords / OpenSubtitles 2018, CC BY-SA 4.0).
// Glosses and forms: Wiktionary contributors (via kaikki.org), CC BY-SA 4.0, adapted (shortened, selected).
// Line: lemma \\t part of speech \\t glosses \\t grammar note \\t inflected forms (space-separated)
window.RO_DICT=${JSON.stringify(lines.join('\n'))};
`);

// ---------- verb tables for the drill
const want = (L, ...need) => { for (const [f, tags] of L.f) { const t = tags.split(' '); if (!SKIP_TAGS.test(tags) && need.every(x => t.includes(x)) && !t.includes('negative')) return f.replace(/^să /, '') } return null };
const P6 = [['first-person', 'singular'], ['second-person', 'singular'], ['third-person', 'singular'], ['first-person', 'plural'], ['second-person', 'plural'], ['third-person', 'plural']];
// Impersonal or (almost always) reflexive verbs: a plain eu…ei table would teach forms nobody uses.
const DRILL_SKIP = new Set(['trebui', 'întâmpla', 'teme', 'bucura', 'descurca', 'aminti', 'ploua', 'ninge', 'cuveni', 'păsa', 'căsători', 'îndrăgosti', 'sinucide', 'odihni', 'grăbi', 'comporta', 'concentra', 'calma', 'liniști', 'relaxa', 'îngrijora', 'întâmpina', 'ima', 'crăciuni', 'referi', 'apropia', 'trezi']);
const verbs = [], leftOut = [];
// Verbs are ranked by their own, unshared forms only (not the homographs of la, care, parcă, cină).
for (const [k] of [...score.entries()].filter(([k]) => k.endsWith('|v')).sort((a, b) => (own.get(b[0]) || 0) - (own.get(a[0]) || 0))) {
  if (verbs.length >= NVERBS) break;
  const L = lemmas.get(k); if (L.p !== 'v' || L.w.includes(' ') || /^(a|am|ai|au|ați|aș|ar|voi|vei|va|vom|veți|vor)$/.test(L.w)) continue;
  if (DRILL_SKIP.has(L.w)) { leftOut.push(L.w); continue }
  const part = want(L, 'participle'), pres = P6.map(p => want(L, 'indicative', 'present', ...p)),
    impf = P6.map(p => want(L, 'indicative', 'imperfect', ...p)), subj = P6.map(p => want(L, 'subjunctive', 'present', ...p)),
    imp = [want(L, 'imperative', 'second-person', 'singular'), want(L, 'imperative', 'second-person', 'plural')];
  // reflexive and impersonal verbs (no full table) are left out
  if (!part || [...pres, ...impf, ...subj].some(x => !x || x.includes(' '))) { leftOut.push(L.w); continue }
  const gl = L.g[0].replace(/^to /, '');
  verbs.push([L.w, gl, part, pres.join(','), impf.join(','), subj.join(','), imp.map(x => x || '').join(',')].join('|'));
}
const app = fs.readFileSync(APP, 'utf8');
const block = `/* VERBS:BEGIN */
// Generated by scripts/build-dict.js from Wiktionary (CC BY-SA 4.0) — do not edit.
// Row: infinitive (without "a") | gloss | past participle | present ×6 | imperfect ×6 | subjunctive ×6 (without "să") | imperative tu,voi
const VERBS=${JSON.stringify(verbs).replace(/","/g, '",\n"')};
/* VERBS:END */`;
if (!/\/\* VERBS:BEGIN \*\/[\s\S]*?\/\* VERBS:END \*\//.test(app)) { console.error('VERBS markers missing in app/lang/ro/pack.js'); process.exit(1) }
fs.writeFileSync(APP, app.replace(/\/\* VERBS:BEGIN \*\/[\s\S]*?\/\* VERBS:END \*\//, () => block));

fs.writeFileSync(REPORT, `Dictionary: ${lines.length} lemmas, ${Math.round(fs.statSync(OUT_DICT).size / 1024)} KB
Verbs with full tables: ${verbs.length}
Frequent words (top 5000) with no Wiktionary entry (${missing.length}):
${missing.join(' ')}

Frequent verbs left out (no full table, often reflexive or impersonal):
${leftOut.join(' ')}
`);
console.log(`dict.js: ${lines.length} lemmas (${Math.round(fs.statSync(OUT_DICT).size / 1024)} KB), VERBS: ${verbs.length}, missing frequent words: ${missing.length}`);
