// Checks a language pack (docs/specs/other-languages.md, item 11): node scripts/check-pack.js --lang ro [--pack file]
// Loads the engine in headless Chromium (compare() lives there) and lists every problem; exit 1 if any.
// --pack swaps in another pack file (used to test that broken packs fail).
const path = require('path'), fs = require('fs');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(process.env.PLAYWRIGHT_PATH); }
const a = process.argv, arg = n => a.includes(n) ? a[a.indexOf(n) + 1] : null;
const lang = arg('--lang') || 'ro', packFile = arg('--pack') || path.resolve(__dirname, `../app/lang/${lang}/pack.js`);
// Known problems in today's pack: "where: message" prefixes that are allowed. Keep empty unless explained in the spec.
const ALLOW = [];

(async () => {
  const b = await pw.chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const p = await b.newPage();
  await p.route(/lang\/[a-z]+\/pack\.js$/, r => r.fulfill({ path: packFile, contentType: 'text/javascript' }));
  await p.addInitScript(() => { window.claude = { use: async () => null } });
  await p.goto('file://' + path.resolve(__dirname, '../app/exersez.html')); await p.waitForTimeout(300);
  const probs = await p.evaluate(() => {
    const out = [], bad = (w, m) => out.push(w + ': ' + m);
    const topics = new Set(TOPICS.map(t => t.id)), rule = k => RULES[k];
    if (!(LANG.credits || []).length) bad('LANG.credits', 'missing: the About page lists the pack\'s sources (item 29)');
    (LANG.credits || []).forEach((c, i) => { if (!c.what || !c.who || !/^https:\/\//.test(c.url || '')) bad('LANG.credits #' + i, 'needs what, who and an https url') });
    const fl = String(LANG.flagSvg || '');   // item 34: the homepage draws it as an <img>
    if (!/^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*viewBox="[^"]+"[^>]*>[\s\S]*<\/svg>$/.test(fl) || /<script|\son\w+=|href=/i.test(fl)) bad('LANG.flagSvg', 'missing or not a plain SVG (xmlns, viewBox, no scripts or links): the homepage shows it (item 34)');
    const need = (w, keys) => (keys || []).forEach(k => { if (!rule(k)) bad(w, 'unknown rule key "' + k + '"') });
    for (const [k, r] of Object.entries(RULES)) if (!topics.has(r.t)) bad('RULES ' + k, 'unknown topic "' + r.t + '"');
    for (const [k, h] of Object.entries(SHEETS)) { if (!topics.has(k) && !RULES[k]) bad('SHEETS ' + k, 'key is neither a topic nor a rule'); if (!String(h).replace(/<[^>]*>/g, '').trim()) bad('SHEETS ' + k, 'empty sheet') }
    TOPICS.forEach(t => { if (!SHEETS[t.id]) bad('TOPICS ' + t.id, 'no sheet') });
    (CONTRASTS || []).forEach(c => { if (!c.rules || c.rules.length < 2) bad('CONTRASTS ' + c.id, 'needs two or more rules'); need('CONTRASTS ' + c.id, c.rules) });
    (WRITE_TASKS || []).forEach((t, i) => need('WRITE_TASKS #' + i, [t[1]]));
    [[FALLBACK, 'FALLBACK'], [FALLBACK_VOCAB, 'FALLBACK_VOCAB'], [FALLBACK_DRILL, 'FALLBACK_DRILL']].forEach(([L, n]) => (L || []).forEach((x, i) => {
      const w = n + ' #' + i + ' (' + (x.ro || x.verb || '') .slice(0, 30) + ')';
      need(w, x.rules);
      if (typeof x.de !== 'undefined' && (typeof x.de !== 'string' || x.de !== x.de.trim())) bad(w, 'German note not a trimmed string');
      if (x.type === 'conj') { if (!x.forms || x.forms.length !== (x.tense === 'imp' ? 4 : 6) || x.forms.some(f => !f)) bad(w, 'conj needs 6 forms (4 for the imperative)'); return }
      const ans = x.answers; if (!ans || !ans.length || ans.some(s => !s || !String(s).trim())) return bad(w, 'no answers');
      ans.forEach(s => { const r = compare(s, ans); if (!r.ok) bad(w, 'answer "' + s + '" fails compare() against itself') });
      if (x.type === 'gap' && String(x.prompt).split('___').length !== 2) bad(w, 'gap prompt needs one ___');
      if (x.type === 'mc') {
        if (!x.options || new Set(x.options).size !== x.options.length) bad(w, 'options missing or repeated');
        else if (!ans.some(s => x.options.includes(s))) bad(w, 'options do not contain the answer');
      }
      if (x.type === 'tiles') ans.forEach(s => {
        const pool = (x.tiles || []).slice();
        s.replace(/[.,!?;:]/g, '').split(/\s+/).filter(Boolean).forEach(wd => { const i = pool.findIndex(t => t.toLowerCase() === wd.toLowerCase()); if (i < 0) bad(w, 'tiles lack "' + wd + '" for answer "' + s + '"'); else pool.splice(i, 1) });
      });
    }));
    Object.entries(LS_FALLBACK || {}).forEach(([k, t]) => (t.questions || []).forEach((q, i) => {
      if (q.options && !q.options.includes(q.answer)) bad('LS_FALLBACK ' + k + ' q' + i, 'options do not contain the answer');
      if (q.line != null && !t.lines[q.line]) bad('LS_FALLBACK ' + k + ' q' + i, 'line ' + q.line + ' does not exist');
    }));
    return out;
  });
  await b.close();
  const left = probs.filter(m => !ALLOW.some(a => m.startsWith(a)));
  if (left.length) { console.log(`check-pack ${lang}: ${left.length} problem(s)\n` + left.map(m => ' - ' + m).join('\n')); process.exit(1) }
  console.log(`check-pack ${lang}: ok`);
})().catch(e => { console.error(e); process.exit(1) });
