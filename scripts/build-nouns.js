// Builds the noun extract for the noun drill from Wiktionary (via kaikki.org).
//
//   NODE_USE_ENV_PROXY=1 node scripts/build-nouns.js [--lang ro] [--offline] [--extra words.txt]
//
// Reads data/<code>/nouns-core.txt (lemma | gloss | theme), fetches each word's kaikki.org JSONL once
// (cached in data/<code>/cache/, not committed), keeps only the declension-table forms, and writes
//   data/<code>/nouns.json                the extract (Wiktionary, CC BY-SA 4.0, adapted)
//   app/lang/<code>/pack.js               the same data between NOUNS:BEGIN / NOUNS:END
//   data/<code>/nouns-report.txt          words that were skipped or need a look
// The row layout is the pack's LANG.nouns.fields (first three: gender, gloss, theme; the rest are table cells) and
// the genders its LANG.nouns.genders; scripts/lang/<code>.js gives each cell's Wiktionary tags (nounCells).
// --offline uses the cache only. --extra adds lemmas (one per line, e.g. saved words).
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const C = require('./lang/' + (args.includes('--lang') ? args[args.indexOf('--lang') + 1] : 'ro') + '.js'), CODE = C.code;
const LIST = path.join(ROOT, `data/${CODE}/nouns-core.txt`);
const CACHE = path.join(ROOT, `data/${CODE}/cache`);
const OUT_JSON = path.join(ROOT, `data/${CODE}/nouns.json`);
const REPORT = path.join(ROOT, `data/${CODE}/nouns-report.txt`);
const APP = path.join(ROOT, `app/lang/${CODE}/pack.js`);
const OFFLINE = args.includes('--offline');
const extraIdx = args.indexOf('--extra');
fs.mkdirSync(CACHE, { recursive: true });

// The table shape from the pack (a plain browser script: run it with a stand-in window).
const sandbox = { window: {} }; vm.runInNewContext(fs.readFileSync(APP, 'utf8'), sandbox);
const NS = sandbox.window.EXERSEZ_PACK.LANG.nouns, FIELDS = NS.fields, ROW = FIELDS.slice(3), GENDERS = Object.keys(NS.genders);
// Cells kept for each noun: the singular if tables list it (checked against the lemma) and the row's cells. Tags are wiktextract's.
// C.nounExtra: row fields that C.nounFix(entry, cells, lemma, gender) fills itself (Italian: invariable plurals, plural gender).
const CELLS = [...(C.nounCells.sg ? [['sg', C.nounCells.sg]] : []), ...ROW.filter(k => !(C.nounExtra || []).includes(k)).map(k => { if (!C.nounCells[k]) throw new Error(`scripts/lang/${CODE}.js: no nounCells.${k}`); return [k, C.nounCells[k]]; })];
const BAD_TAGS = new Set(['alternative', 'archaic', 'obsolete', 'regional', 'dated', 'rare', 'nonstandard',
  'colloquial', 'table-tags', 'inflection-template', 'romanization', 'class', 'error-unknown-tag']);
const LATIN = new RegExp(`^[${C.nounLetters || C.letters} -]+$`, 'iu');

function readList(file) {
  return fs.readFileSync(file, 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'))
    .map(l => { const [lemma, gloss = '', theme = ''] = l.split('|').map(x => x.trim()); return { lemma, gloss, theme }; });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function fetchWord(w) {
  const file = path.join(CACHE, encodeURIComponent(w) + '.jsonl');
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  if (OFFLINE) return null;
  const chars = [...w];
  const url = `https://kaikki.org/dictionary/${encodeURIComponent(C.wiktName)}/meaning/${encodeURIComponent(chars[0])}/${encodeURIComponent(chars.slice(0, 2).join(''))}/${encodeURIComponent(w)}.jsonl`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'exersez-noun-extract (personal language-learning app)' } });
      if (r.status === 404) { fs.writeFileSync(file, ''); return ''; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const t = await r.text(); fs.writeFileSync(file, t); await sleep(400); return t;
    } catch (e) { if (attempt === 3) throw new Error(`${w}: ${e.message}`); await sleep(1500 * attempt); }
  }
}

function genderOf(entry, lemma) {
  for (const h of entry.head_templates || []) {
    const m = String(h.expansion || '').replace(lemma, '').match(new RegExp(`^\\s*(${GENDERS.join('|')})\\b`));
    if (m) return m[1];
  }
  const tags = new Set((entry.senses || []).flatMap(s => s.tags || []));
  return GENDERS.find(g => tags.has(NS.genders[g])) || '';
}
function glossScore(entry, gloss) {
  const want = gloss.toLowerCase().split(/[^a-z]+/).filter(x => x.length > 2);
  const text = (entry.senses || []).slice(0, 4).flatMap(s => s.glosses || []).join(' ').toLowerCase();
  return want.filter(x => text.includes(x)).length;
}
function cellsOf(entry) {
  const out = {};
  for (const f of entry.forms || []) {
    const tags = f.tags || [];
    if (!f.form || tags.some(t => BAD_TAGS.has(t)) || !LATIN.test(f.form)) continue;
    for (const [key, need] of CELLS) {
      if (!need.every(t => tags.includes(t))) continue;
      out[key] = out[key] || [];
      if (!out[key].includes(f.form)) out[key].push(f.form);
    }
  }
  return out;
}

(async () => {
  const items = readList(LIST).filter(x => x.theme !== '-' && !x.lemma.includes(' '));
  if (extraIdx >= 0) for (const w of readList(path.resolve(args[extraIdx + 1]))) if (!items.some(x => x.lemma === w.lemma)) items.push({ lemma: w.lemma, gloss: w.gloss, theme: 'mine' });
  const seen = new Map();
  for (const it of items) { if (seen.has(it.lemma)) seen.get(it.lemma).gloss += '; ' + it.gloss; else seen.set(it.lemma, it); }
  const nouns = {}, report = [];
  for (const it of seen.values()) {
    let raw; try { raw = await fetchWord(it.lemma); } catch (e) { report.push(`FETCH ${e.message}`); continue; }
    if (raw == null) { report.push(`NOCACHE ${it.lemma}`); continue; }
    const entries = raw.split('\n').filter(Boolean).map(l => JSON.parse(l)).filter(e => e.pos === 'noun' && e.word === it.lemma);
    const usable = entries.map(e => ({ e, c: cellsOf(e), g: genderOf(e, it.lemma) })).map(x => (C.nounFix && C.nounFix(x.e, x.c, it.lemma, x.g), x)).filter(x => CELLS.every(([k]) => x.c[k]) && x.g);
    if (!usable.length) { report.push(`SKIP ${it.lemma}: no full declension table (${entries.length} noun entries)`); continue; }
    usable.sort((a, b) => glossScore(b.e, it.gloss) - glossScore(a.e, it.gloss));
    const best = usable[0];
    if (usable.length > 1) {
      const differ = usable.some(x => CELLS.some(([k]) => x.c[k][0] !== best.c[k][0]) || x.g !== best.g);
      if (differ) report.push(`CHECK ${it.lemma}: ${usable.length} entries with different forms; chose ${best.g} pl=${best.c.pl[0]} for "${it.gloss}" (${(best.e.senses || [{}])[0].glosses})`);
    }
    if (best.c.note) report.push(`NOTE ${it.lemma}: ${best.c.note}`);
    if (best.c.sg && best.c.sg[0] !== it.lemma) report.push(`CHECK ${it.lemma}: table singular is ${best.c.sg.join('/')}`);
    for (const [k] of CELLS) if (best.c[k].length > 1) report.push(`NOTE ${it.lemma}: ${k} has variants ${best.c[k].join(' / ')} (first is the answer, others accepted)`);
    // Compact row in the pack's field order; variants joined with "/".
    nouns[it.lemma] = [best.g, it.gloss, it.theme, ...ROW.map(k => (best.c[k] || []).join('/'))];
  }
  const data = { source: 'Wiktionary (en.wiktionary.org), extracted with wiktextract via kaikki.org; adapted',
    licence: 'CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/)', built: new Date().toISOString().slice(0, 10),
    fields: ['gender', 'gloss', 'theme', ...ROW], nouns };
  fs.writeFileSync(OUT_JSON, JSON.stringify(data, null, 0).replace(/("[^"]+":\[)/g, '\n$1') + '\n');
  fs.writeFileSync(REPORT, report.join('\n') + '\n');
  const html = fs.readFileSync(APP, 'utf8');
  const a = html.indexOf('/* NOUNS:BEGIN'), b = html.indexOf('/* NOUNS:END */');
  if (a < 0 || b < 0) throw new Error(`NOUNS markers not found in app/lang/${CODE}/pack.js`);
  const block = `/* NOUNS:BEGIN — generated by scripts/build-nouns.js from data/${CODE}/nouns-core.txt; do not edit by hand.\n` +
    `   Noun forms from Wiktionary (https://en.wiktionary.org), via kaikki.org, adapted. Licence: CC BY-SA 4.0\n` +
    `   (https://creativecommons.org/licenses/by-sa/4.0/). Row: [gender, gloss, theme, ${ROW.join(', ')}]. */\n` +
    `const NOUNS=${JSON.stringify(nouns).replace(/,("[^"]+":\[)/g, ',\n$1')};\n`;
  fs.writeFileSync(APP, html.slice(0, a) + block + html.slice(b));
  console.log(`${Object.keys(nouns).length} nouns written, ${report.length} report lines (data/${CODE}/nouns-report.txt)`);
})().catch(e => { console.error(e); process.exit(1); });
