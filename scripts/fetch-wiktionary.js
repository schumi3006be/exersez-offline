// Streams kaikki.org's Wiktionary dump for one language (Romanian: ~430 MB) and keeps only what the offline
// dictionary and verb tables need, in data/<code>/cache/<code>-wikt.jsonl (not committed, about 1/10 of the size).
// The language's name, letters and extra tags to drop are in scripts/lang/<code>.js. Run once:
//   NODE_USE_ENV_PROXY=1 node scripts/fetch-wiktionary.js [--lang ro]
// Data: Wiktionary via kaikki.org (wiktextract), CC BY-SA 4.0.
const fs = require('fs'), path = require('path'), readline = require('readline'), { Readable } = require('stream');
const i = process.argv.indexOf('--lang'), C = require('./lang/' + (i > 0 ? process.argv[i + 1] : 'ro') + '.js');
const ROOT = path.resolve(__dirname, '..'), CACHE = path.join(ROOT, `data/${C.code}/cache`);
const URL = `https://kaikki.org/dictionary/${C.wiktName}/kaikki.org-dictionary-${C.wiktName.replace(/ /g, '')}.jsonl`;
const OUT = path.join(CACHE, `${C.code}-wikt.jsonl`);
const BAD = new Set(['alternative', 'archaic', 'obsolete', 'regional', 'dated', 'rare', 'nonstandard', 'table-tags',
  'inflection-template', 'romanization', 'class', 'error-unknown-tag', ...C.badTags]);
const LATIN = new RegExp(`^[${C.letters}' -]+$`, 'i');
(async () => {
  fs.mkdirSync(CACHE, { recursive: true });
  const r = await fetch(URL, { headers: { 'User-Agent': 'exersez-offline-dictionary (personal language-learning app)' } });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const out = fs.createWriteStream(OUT + '.part');
  const rl = readline.createInterface({ input: Readable.fromWeb(r.body), crlfDelay: Infinity });
  let n = 0, kept = 0;
  for await (const line of rl) {
    n++; if (!line) continue;
    let e; try { e = JSON.parse(line) } catch { continue }
    if (e.lang_code !== C.code || !e.word || !LATIN.test(e.word)) continue;
    const of = new Set(), gl = [];
    for (const s of e.senses || []) {
      for (const f of s.form_of || []) if (f.word) of.add(f.word);
      if ((s.form_of || []).length || (s.tags || []).includes('form-of')) continue;
      const g = (s.glosses || [])[s.glosses && s.glosses.length > 1 ? 1 : 0];
      if (g && gl.length < 4) gl.push({ g, t: (s.tags || []).filter(t => ['archaic', 'obsolete', 'rare', 'regional', 'dated', 'slang', 'colloquial', 'informal', 'vulgar', 'figuratively'].includes(t)) });
    }
    const forms = [];
    for (const f of e.forms || []) {
      const tags = f.tags || []; if (!f.form || tags.some(t => BAD.has(t)) || !LATIN.test(f.form)) continue;
      if (tags.includes('canonical')) continue;
      forms.push([f.form, tags.join(' ')]);
    }
    const head = ((e.head_templates || [])[0] || {}).expansion || '';
    out.write(JSON.stringify({ w: e.word, p: e.pos, h: head, g: gl, of: [...of], f: forms }) + '\n'); kept++;
    if (n % 100000 === 0) console.log(n, 'lines,', kept, 'kept');
  }
  await new Promise(res => out.end(res)); fs.renameSync(OUT + '.part', OUT);
  console.log('done:', n, 'lines,', kept, 'kept →', OUT);
})().catch(e => { console.error(e); process.exit(1) });
