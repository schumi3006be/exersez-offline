// Italian contrasts, word items, Listen texts, write tasks, scenarios (docs/specs/other-languages.md, item 24),
// all without AI: a contrast session runs on built-ins and counts on the Contrasts screen; a vocab session and the
// daily set's word slots get Italian word items; a Listen round plays the built-in texts and its questions open.
// Screenshots at 360×740: tests/out/italian-content-{vocab,contrasts,listen}-{light,dark}.png.
const { chromium, APP, OUT } = require('./helpers');
(async () => {
  const b = await chromium.launch(); const errs = [];
  const open = async (look) => {
    const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: look ? 2 : 1 })).newPage();
    p.on('pageerror', e => errs.push((look || 'run') + ': ' + e.message));
    await p.addInitScript(l => {
      window.claude = { use: async () => null }; try { if (l) localStorage.setItem('exersez-appearance', l) } catch (e) {}
      const V = [{ name: 'Test italiano', lang: 'it-IT', localService: true }]; window.SAID = [];
      const eng = { speaking: false, cur: null, getVoices: () => V, onvoiceschanged: null,
        speak(u) { this.cur = u; this.speaking = true; SAID.push(u.text) },
        cancel() { const u = this.cur; this.cur = null; this.speaking = false; if (u && u.onerror) u.onerror({ error: 'interrupted' }) } };
      window.endUtt = () => { const u = eng.cur; eng.cur = null; eng.speaking = false; if (u && u.onend) u.onend({}) };
      Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: eng });
      window.SpeechSynthesisUtterance = function (t) { this.text = t };
    }, look);
    await p.goto(APP + '?lang=it'); await p.waitForTimeout(300); return p;
  };
  const learnContrasts = () => { const now = Date.now(); CONTRASTS.forEach(c => c.rules.forEach(k => { P.rules[k] = { seen: 5, correct: 5, s: 6, d: 5, last: now, due: now + 5 * 864e5, box: 2 } })) };

  const p = await open('');
  const info = await p.evaluate(() => {
    const th = {}; FALLBACK_VOCAB.forEach(x => th[x.theme] = (th[x.theme] || 0) + 1);
    return { lang: LANG.code, con: CONTRASTS.length, badKeys: CONTRASTS.flatMap(c => c.rules.filter(k => !RULES[k])),
      vocab: FALLBACK_VOCAB.length, invalid: FALLBACK_VOCAB.filter(x => !validVocab(JSON.parse(JSON.stringify(x)), x.theme)).length,
      thin: VOCAB.filter(v => (th[v.id] || 0) < 3).map(v => v.id), write: WRITE_TASKS.length, sc: SCENARIOS.length,
      ls: LS_KINDS.map(([k]) => !!(LS_FALLBACK[k] && validListen(JSON.parse(JSON.stringify(LS_FALLBACK[k]))))) };
  });
  console.log('content', info.lang, info.con, 'contrasts,', info.vocab, 'word items,', info.write, 'write tasks,', info.sc, 'scenarios, listen', info.ls.join());
  if (info.lang !== 'it') errs.push('not the Italian pack');
  if (info.con < 6 || info.badKeys.length) errs.push('contrasts: ' + info.con + ', unknown keys ' + info.badKeys);
  if (info.invalid) errs.push(info.invalid + ' word items validVocab() refuses');
  if (info.thin.length) errs.push('themes with fewer than 3 word items: ' + info.thin);
  if (info.write < 10 || info.sc < 6) errs.push('write tasks or scenarios missing');
  if (info.ls.some(x => !x)) errs.push('Listen built-ins missing or invalid');
  // AI prompts for Listen name the pack's language; the loading line says "an announcement"
  const pr = await p.evaluate(() => { startListen(); const t = lsCur(), was = t.loading; t.loading = true; const h = listenHTML(); t.loading = was;
    return { a: listenPrompt('announce', 'B1', []) + listenPrompt('dialogue', 'A2', []), c: lsCheckPrompt(LS_FALLBACK.announce), h } });
  if (/Romanian|păi|patru/.test(pr.a + pr.c) || !/Write an Italian listening/.test(pr.a)) errs.push('Listen prompt not in Italian: ' + ((pr.a + pr.c).match(/.{30}(Romanian|păi|patru).{30}/) || [pr.a.slice(0, 80)])[0]);
  if (!/Check an Italian listening/.test(pr.c)) errs.push('Listen check prompt not in Italian');
  if (!/Writing an announcement/.test(pr.h)) errs.push('loading line: ' + (pr.h.match(/Writing[^<]*/) || [''])[0]);

  // a contrast session on built-ins: items from the pair's rules, answered right, counted for the pair
  const con = await p.evaluate(async () => {
    const now = Date.now(); CONTRASTS.forEach(c => c.rules.forEach(k => { P.rules[k] = { seen: 5, correct: 5, s: 6, d: 5, last: now, due: now + 5 * 864e5, box: 2 } }));
    const c = contrastById('pp-imperf'); startSession({ rules: c.rules.slice(), contrast: c.id, back: 'contrasts', title: c.label });
    const n = S.items.length, off = S.items.filter(x => !x.rules.every(k => c.rules.includes(k)) || x.contrast !== c.id).length;
    const it = S.items[0]; if (it.type === 'mc') [...document.querySelectorAll('.opt')].find(o => o.textContent === it.answers[0]).click();
    else if (it.type === 'tiles') { for (const w of it.answers[0].replace(/[.,!?;:]/g, '').split(/\s+/)) [...document.querySelectorAll('#tbank .tile:not(.used)')].find(x => x.textContent.toLowerCase() === w.toLowerCase()).click(); document.getElementById('checkBtn').click() }
    else { document.getElementById('ans').value = it.answers[0]; document.getElementById('checkBtn').click() }
    await new Promise(r => setTimeout(r, 50));
    return { n, off, ok: S.results[0], st: P.contrasts[c.id] };
  });
  console.log('contrast session', con.n, 'items; off the pair', con.off, '; counted', JSON.stringify(con.st));
  if (con.n !== 10 || con.off) errs.push('contrast session: ' + con.n + ' items, ' + con.off + ' off the pair');
  if (!con.ok || !con.st || con.st.seen !== 1 || con.st.correct !== 1) errs.push('contrast answer not counted for the pair');

  // vocab sessions: a theme gives its own items, no theme 10 mixed items
  const voc = await p.evaluate(() => {
    startSession({ kind: 'vocab', theme: 'food' }); const a = { n: S.items.length, off: S.items.filter(x => x.theme !== 'food').length };
    startSession({ kind: 'vocab', review: [] }); return Object.assign(a, { all: S.items.length, words: S.items.every(x => x.words && x.words.length) });
  });
  console.log('vocab food', voc.n, 'items (', voc.off, 'other ), mixed', voc.all);
  if (voc.n < 3 || voc.off) errs.push('theme session: ' + voc.n + ' items, ' + voc.off + ' from other themes');
  if (voc.all !== 10 || !voc.words) errs.push('mixed vocab session: ' + voc.all + ' items');

  // the daily set: word slots get Italian word items; with pairs learned, the contrast slots count for their pair
  const d = await p.evaluate(() => {
    const now = Date.now(); CONTRASTS.forEach(c => c.rules.forEach(k => { P.rules[k] = { seen: 5, correct: 5, s: 6, d: 5, last: now, due: now + 5 * 864e5, box: 2 } }));
    P.daily = null; ensureDaily(); startDaily(); const D = P.daily;
    const w = D.plan.map((s, i) => [s, S.items[i]]).filter(([s]) => s.block === 'words');
    const c = D.plan.map((s, i) => [s, S.items[i]]).filter(([s]) => s.block === 'contrast');
    return { words: w.length, wordItems: w.filter(([, it]) => it && it.words && it.words.length && FALLBACK_VOCAB.some(v => v.ro === it.ro)).length,
      contrast: c.length, tagged: c.filter(([s, it]) => it && it.contrast === s.contrast).length };
  });
  console.log('daily word slots', d.words, '→ word items', d.wordItems, '; contrast slots', d.contrast, 'tagged', d.tagged);
  if (!d.words || d.wordItems !== d.words) errs.push('daily word slots without word items: ' + (d.words - d.wordItems) + '/' + d.words);
  if (!d.contrast || d.tagged !== d.contrast) errs.push('daily contrast slots: ' + d.tagged + '/' + d.contrast + ' tagged');

  // Listen on built-ins: three Italian texts; the first plays through and its gist question opens
  const ls = await p.evaluate(async () => {
    P.audio = true; startListen(); await new Promise(r => setTimeout(r, 100)); SAID.length = 0;
    return { n: LST.texts.length, built: LST.texts.every(t => t.builtIn && t.data), first: LST.texts[0].data.lines[0].ro };
  });
  await p.click('[data-act="lsPlay"]');
  for (let i = 0; i < 4; i++) { await p.evaluate(() => endUtt()); await p.waitForTimeout(520) }
  const ls2 = await p.evaluate(() => ({ said: SAID.slice(0, 1), q: document.querySelectorAll('.qcard').length }));
  console.log('listen', ls.n, 'built-in texts; heard', JSON.stringify(ls2.said), '; question cards', ls2.q);
  if (ls.n !== 3 || !ls.built) errs.push('Listen round not on built-ins');
  if (ls2.said[0] !== 'Attenzione, prego.' || ls2.q !== 1) errs.push('Listen: played ' + ls2.said + ', ' + ls2.q + ' question cards');

  // screenshots: a word exercise, the Contrasts screen, Listen's first question
  for (const look of ['light', 'dark']) {
    const q = await open(look);
    await q.evaluate(() => { startSession({ kind: 'vocab', items: [FALLBACK_VOCAB.find(x => x.type === 'gap' && x.theme === 'food')] }) });
    await q.waitForTimeout(150); await q.screenshot({ path: `${OUT}/italian-content-vocab-${look}.png` });
    await q.evaluate(learnContrasts); await q.evaluate(() => { CONTRASTS.slice(4).forEach(c => c.rules.forEach(k => { P.rules[k].seen = 1 })); view = 'contrasts'; render() });
    await q.waitForTimeout(150); await q.screenshot({ path: `${OUT}/italian-content-contrasts-${look}.png` });
    await q.evaluate(() => { P.audio = true; startListen() }); await q.waitForTimeout(150);
    await q.click('[data-act="lsPlay"]'); for (let i = 0; i < 4; i++) { await q.evaluate(() => endUtt()); await q.waitForTimeout(520) }
    await q.screenshot({ path: `${OUT}/italian-content-listen-${look}.png` });
  }
  await b.close();
  console.log('errors', JSON.stringify(errs)); if (errs.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
