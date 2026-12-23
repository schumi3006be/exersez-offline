// Italian exercise bank (docs/specs/other-languages.md, item 23; offline step 4): every rule has 8+ built-in items
// in the engine's shape; topic sessions and the daily set run on them without AI (10 items from the session's rules,
// each daily slot an item for its own rule); right answers and their alternatives are accepted, typical slips are not.
// Screenshots at 360×740: tests/out/italian-bank-{gap,mc,tiles}-{light,dark}.png.
const { chromium, APP, OUT } = require('./helpers');
(async () => {
  const b = await chromium.launch(); const errs = [];
  const open = async (look) => {
    const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: look ? 2 : 1 })).newPage();
    p.on('pageerror', e => errs.push((look || 'run') + ': ' + e.message));
    await p.addInitScript(l => { window.claude = { use: async () => null }; try { if (l) localStorage.setItem('exersez-appearance', l) } catch (e) {} }, look);
    await p.goto(APP + '?lang=it'); await p.waitForTimeout(300); return p;
  };
  // answers the current item right through the screen, then taps Next; returns false when the session is over
  const answer = async p => p.evaluate(async () => {
    const it = S.items[S.idx]; if (!it || S.idx >= S.items.length) return false;
    const a = it.answers[0];
    if (it.type === 'mc') [...document.querySelectorAll('.opt')].find(o => o.textContent === a).click();
    else if (it.type === 'tiles') { for (const w of a.replace(/[.,!?;:]/g, '').split(/\s+/)) [...document.querySelectorAll('#tbank .tile:not(.used)')].find(x => x.textContent.toLowerCase() === w.toLowerCase()).click(); document.getElementById('checkBtn').click() }
    else { document.getElementById('ans').value = a; document.getElementById('checkBtn').click() }
    await new Promise(r => setTimeout(r, 30));
    const n = document.querySelector('[data-act="next"]'); if (n) n.click(); return true;
  });

  const p = await open('');
  const info = await p.evaluate(() => {
    const by = {}, bad = []; FALLBACK.forEach((x, i) => { x.rules.forEach(k => by[k] = (by[k] || 0) + 1); if (!validGrammar(JSON.parse(JSON.stringify(x)))) bad.push(i) });
    return { lang: LANG.code, n: FALLBACK.length, few: Object.keys(RULES).filter(k => (by[k] || 0) < 8), bad };
  });
  console.log('bank', info.lang, info.n, 'items; rules under 8:', info.few.length, '; invalid:', info.bad.length);
  if (info.lang !== 'it') errs.push('not the Italian pack');
  if (info.few.length) errs.push('rules with fewer than 8 items: ' + info.few.join());
  if (info.bad.length) errs.push('items validGrammar() refuses: ' + info.bad.join());

  // topic sessions on built-ins, answered right on screen
  for (const topics of [['past'], ['pp', 'cine'], ['art', 'adj', 'subj']]) {
    const s = await p.evaluate(t => { startSession({ kind: 'grammar', topics: t }); return { n: S.items.length, off: S.items.filter(x => !x.rules.some(k => t.includes(RULES[k].t))).length, rules: new Set(S.items.flatMap(x => x.rules)).size } }, topics);
    let steps = 0; while (steps < 12 && await answer(p)) steps++;
    const res = await p.evaluate(() => ({ ok: S.results.filter(Boolean).length, n: S.results.length, summary: view === 'session' && S.idx >= S.items.length }));
    console.log('session', topics.join('+'), s.n, 'items,', s.rules, 'rules,', res.ok + '/' + res.n, 'right');
    if (s.n !== 10) errs.push(topics + ': ' + s.n + ' items, not 10');
    if (s.off) errs.push(topics + ': ' + s.off + ' items from other topics');
    if (s.rules < Math.min(4, topics.length * 2)) errs.push(topics + ': only ' + s.rules + ' rules');
    if (res.ok !== 10 || res.n !== 10) errs.push(topics + ': right answers marked wrong (' + res.ok + '/' + res.n + ')');
  }

  // a daily set on built-ins: every slot filled, grammar slots with an item for their rule
  const d = await p.evaluate(() => {
    P.daily = null; ensureDaily(); startDaily();
    const D = P.daily, miss = [], off = [];
    D.plan.forEach((s, i) => { const it = S.items[i]; if (!it) miss.push(i); else if (s.rules && s.block !== 'listen' && !s.rules.some(k => (it.rules || []).includes(k))) off.push(s.block + ' ' + s.rules) });
    return { n: D.plan.length, miss, off };
  });
  let steps = 0; while (steps < 30 && await answer(p).catch(e => { errs.push('daily step ' + steps + ': ' + e.message); return false })) steps++;
  console.log('daily', d.n, 'slots; empty', d.miss.length, '; not for their rule', d.off.length, '; answered', steps);
  if (d.miss.length) errs.push('daily: empty slots ' + d.miss.join());
  if (d.off.length) errs.push('daily: items not for their rule ' + d.off.join(' | '));

  // right answers and alternatives accepted, typical slips refused (true = accepted, also when pointed out)
  const cases = [
    ['Ho sete.', 'Io ho sete', true], ['Ho sete.', 'ho sete', true], ['Ho sete.', 'Sono sete', false],
    ['Abito qui da tre anni.', 'Vivo qui da tre anni', true], ['Abito qui da tre anni.', 'Ho abitato qui per tre anni', false],
    ['Ti piace il mare?', 'Le piace il mare?', true], ['Ti piace il mare?', 'Ti piacciono il mare?', false],
    ['Lo zio di Anna abita a Roma.', 'il', false], ['Lo zio di Anna abita a Roma.', 'Lo', true],
    ['Ho un\'idea!', 'un', false], ['Marta è molto gentile.', 'e', false],
    ['Domani parlerò con il direttore.', 'parlero', false], ['Domani parlerò con il direttore.', 'parlerò', true],
    ['Mi sono piaciute le canzoni.', 'Mi sono piaciuti le canzoni', false],
    ['Gliel\'ho dato.', 'Glielo ho dato', true], ['Gliel\'ho dato.', 'Gli l\'ho dato', false],
    ['È la città più bella d\'Italia.', 'È la città più bella dell\'Italia', true], ['È la città più bella d\'Italia.', 'È la citta più bella d\'Italia', true],
    ['Questa è la pizza migliore di Napoli.', 'Questa è la migliore pizza di Napoli', true], ['Questa è la pizza migliore di Napoli.', 'Questa è la pizza meglio di Napoli', false],
    ['Penso che sia vero.', 'è', false], ['Non vedo nessuno.', 'qualcuno', false],
    ['Do you speak English?', 'Parla inglese?', true], ['Dimmi!', 'Mi dica!', true],
  ];
  const got = await p.evaluate(cases => cases.map(([ro, input, want]) => {
    const it = FALLBACK.find(x => x.ro === ro || x.prompt === ro); if (!it) return 'no item ' + ro;
    const ok = !!compare(input, it.answers).ok; return ok === want ? '' : `${ro}: "${input}" ${ok ? 'accepted' : 'refused'}`;
  }), cases);
  const wrong = got.filter(Boolean); console.log('answers', cases.length - wrong.length + '/' + cases.length, 'as expected');
  wrong.forEach(w => errs.push('answer: ' + w));

  // screenshots of three exercise types, light and dark
  for (const look of ['light', 'dark']) {
    const q = await open(look);
    for (const type of ['gap', 'mc', 'tiles']) {
      await q.evaluate(type => { const it = FALLBACK.find(x => x.type === type && x.rules[0] === { gap: 'past-agree', mc: 'noun-art', tiles: 'subj-opinion' }[type]);
        startSession({ kind: 'grammar', items: [it] }) }, type);
      await q.waitForTimeout(150); await q.screenshot({ path: `${OUT}/italian-bank-${type}-${look}.png` });
    }
  }
  await b.close();
  console.log('errors', JSON.stringify(errs)); if (errs.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
