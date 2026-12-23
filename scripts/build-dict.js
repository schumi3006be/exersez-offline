// Builds the offline dictionary and the verb tables from Wiktionary (via kaikki.org) and a frequency list.
//
//   node scripts/build-dict.js [--lang ro] [--size 10000] [--verbs 400]
//
// The language's own rules (letters, cedilla fixes, guessed noun forms, verbs to skip, tense tags) are in
// scripts/lang/<code>.js. Needs data/<code>/cache/<code>-wikt.jsonl (run scripts/fetch-wiktionary.js --lang <code>
// once) and data/<code>/cache/<code>_50k.txt (FrequencyWords, OpenSubtitles 2018, CC BY-SA 4.0:
//  https://raw.githubusercontent.com/hermitdave/FrequencyWords/master/content/2018/<code>/<code>_50k.txt).
// Writes
//   app/lang/<code>/dict.js    window.<dictVar>: the most frequent lemmas with short English glosses and every
//                           inflected form (loaded on the first look-up; cached by the service worker)
//   app/lang/<code>/pack.js    VERBS between /* VERBS:BEGIN */ and /* VERBS:END */ (conjugation tables for the verb drill;
//                           skipped with a warning when the pack or its markers don't exist yet)
//   data/<code>/dict-report.txt    counts, frequent words with no entry, verbs left out
// Data: Wiktionary contributors, CC BY-SA 4.0 (adapted: glosses shortened, forms selected).
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d };
const C = require('./lang/' + arg('--lang', 'ro') + '.js'), CODE = C.code;
const WIKT = path.join(ROOT, `data/${CODE}/cache/${CODE}-wikt.jsonl`), FREQ = path.join(ROOT, `data/${CODE}/cache/${CODE}_50k.txt`);
const OUT_DICT = path.join(ROOT, `app/lang/${CODE}/dict.js`), APP = path.join(ROOT, `app/lang/${CODE}/pack.js`);
const REPORT = path.join(ROOT, `data/${CODE}/dict-report.txt`);
const SIZE = +arg('--size', 10000), NVERBS = +arg('--verbs', 400);
const WORD = new RegExp(`^[${C.letters}-]+$`), PLAIN = new RegExp(`^[${C.letters}]+$`);
for (const f of [WIKT, FREQ]) if (!fs.existsSync(f)) { console.error('Missing ' + f + ' (see the comment at the top).'); process.exit(1) }

const fix = C.fix;
const POS = { noun: 'n', verb: 'v', adj: 'adj', adv: 'adv', pron: 'pron', det: 'det', num: 'num', prep: 'prep', conj: 'conj',
  intj: 'intj', article: 'art', particle: 'part', contraction: 'contr', phrase: 'phr', prep_phrase: 'phr' };
const SKIP_TAGS = /\b(proscribed|archaic|obsolete|dated|rare|regional)\b/;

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
  if (p === 'n') e.f.push(...C.nounForms(e.w, e.h, e.f));
  const k = e.w + '|' + p, old = lemmas.get(k);
  if (old) { for (const s of gl) if (!old.g.includes(s)) old.g.push(s); old.f.push(...e.f); continue }
  lemmas.set(k, { w: e.w, p, h: e.h, g: gl, f: e.f });
}
const byWord = new Map(); for (const L of lemmas.values()) { if (!byWord.has(L.w)) byWord.set(L.w, []); byWord.get(L.w).push(L) }

// Every single-word form of a lemma → that lemma (Romanian forms with "să"/"nu" lose them: "să meargă" → meargă).
const formsOf = L => {
  const s = new Set();
  for (const [f, tags] of L.f) {
    if (SKIP_TAGS.test(tags)) continue;
    const x = f.replace(C.formPrefix, '');
    if (!x.includes(' ') && x !== L.w && x !== 'verb' && WORD.test(x)) s.add(x);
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
  if (!ks) { if (rank <= 5000 && PLAIN.test(w)) missing.push(w); continue }
  freq.push([[...ks], n]);
}
const own = new Map(); for (const [ks, n] of freq) if (ks.length === 1) own.set(ks[0], (own.get(ks[0]) || 0) + n);
const score = new Map();
for (const [ks, n] of freq) {
  const wts = ks.map(k => (own.get(k) || 0) + 1), tot = wts.reduce((a, b) => a + b, 0);
  ks.forEach((k, i) => score.set(k, (score.get(k) || 0) + n * wts[i] / tot));
}
const chosen = [...score.entries()].sort((a, b) => b[1] - a[1]).slice(0, SIZE).map(([k]) => lemmas.get(k));


// ---------- dictionary file: one line per lemma: word \t pos \t gloss; gloss \t info \t forms
const lines = chosen.map(L => [L.w, L.p, L.g.slice(0, 3).join('; '), C.info(L), formsOf(L).join(' ')].join('\t'));
fs.mkdirSync(path.dirname(OUT_DICT), { recursive: true });
fs.writeFileSync(OUT_DICT, `// Generated by scripts/build-dict.js — do not edit.
// ${C.wiktName} → English: the ${lines.length} most frequent lemmas (frequency: FrequencyWords / OpenSubtitles 2018, CC BY-SA 4.0).
// Glosses and forms: Wiktionary contributors (via kaikki.org), CC BY-SA 4.0, adapted (shortened, selected).
// Line: lemma \\t part of speech \\t glosses \\t grammar note \\t inflected forms (space-separated)
window.${C.dictVar}=${JSON.stringify(lines.join('\n'))};
`);

// ---------- verb tables for the drill
const DRILL_SKIP = new Set(C.drillSkip);
const verbs = [], leftOut = [];
// Verbs are ranked by their own, unshared forms only (not the homographs of la, care, parcă, cină).
for (const [k] of [...score.entries()].filter(([k]) => k.endsWith('|v')).sort((a, b) => (own.get(b[0]) || 0) - (own.get(a[0]) || 0))) {
  if (verbs.length >= NVERBS) break;
  const L = lemmas.get(k); if (L.p !== 'v' || L.w.includes(' ') || C.auxVerbs.test(L.w)) continue;
  if (DRILL_SKIP.has(L.w)) { leftOut.push(L.w); continue }
  const row = C.verbRow(L); if (!row) { leftOut.push(L.w); continue }   // no full table: reflexive or impersonal
  verbs.push(row.join('|'));
}
const app = fs.existsSync(APP) ? fs.readFileSync(APP, 'utf8') : '';
const block = `/* VERBS:BEGIN */
// Generated by scripts/build-dict.js from Wiktionary (CC BY-SA 4.0) — do not edit.
// Row: ${C.verbRowNote}
const VERBS=${JSON.stringify(verbs).replace(/","/g, '",\n"')};
/* VERBS:END */`;
if (!/\/\* VERBS:BEGIN \*\/[\s\S]*?\/\* VERBS:END \*\//.test(app)) console.warn(`VERBS not written: no pack or no VERBS markers in app/lang/${CODE}/pack.js`);
else fs.writeFileSync(APP, app.replace(/\/\* VERBS:BEGIN \*\/[\s\S]*?\/\* VERBS:END \*\//, () => block));

fs.writeFileSync(REPORT, `Dictionary: ${lines.length} lemmas, ${Math.round(fs.statSync(OUT_DICT).size / 1024)} KB
Verbs with full tables: ${verbs.length}
Frequent words (top 5000) with no Wiktionary entry (${missing.length}):
${missing.join(' ')}

Frequent verbs left out (no full table, often reflexive or impersonal):
${leftOut.join(' ')}
`);
console.log(`dict.js: ${lines.length} lemmas (${Math.round(fs.statSync(OUT_DICT).size / 1024)} KB), VERBS: ${verbs.length}, missing frequent words: ${missing.length}`);
