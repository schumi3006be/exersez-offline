// Italian accent and apostrophe rules (docs/specs/other-languages.md, item 25; rule set in
// docs/research-notes/italian_specific.md §3). Opens the draft pack (?lang=it) and checks a table of real learner
// slips against compare(), each with the verdict it should get; then look-ups of elided words (dell'acqua, l'amico).
// Screenshots of an accent mistake at 360×740, light and dark: tests/out/italian-accent-{light,dark}.png.
const { chromium, APP, OUT } = require('./helpers');
// [typed, answer, verdict]: ok, diac (accepted, accents pointed out), typo (accepted, typo pointed out),
// accent (error: the accent makes another word), wrong
const SLIPS = [
  // accents that make another word
  ['Lui e qui', 'Lui è qui', 'accent'], ['e', 'è', 'accent'], ['Si, grazie', 'Sì, grazie', 'accent'], ['Il libro e la', 'Il libro è là', 'accent'],
  ['Lo metto li', 'Lo metto lì', 'accent'], ['Mi da il libro', 'Mi dà il libro', 'accent'], ['ne carne ne pesce', 'né carne né pesce', 'accent'],
  ['pensa solo a se', 'pensa solo a sé', 'accent'], ['un te freddo', 'un tè freddo', 'accent'], ['il pane è di Maria', 'il pane e di Maria', 'accent'],
  // a final accent that is the verb ending
  ['Domani parlero con lui', 'Domani parlerò con lui', 'accent'], ['sara bello', 'sarà bello', 'accent'], ['Non puo venire', 'Non può venire', 'accent'],
  ['andra', 'andrà', 'accent'],
  // other missing or wrong accents: accepted, pointed out
  ['la citta', 'la città', 'diac'], ['perche no', 'perché no', 'diac'], ['perchè no', 'perché no', 'diac'], ['un caffé', 'un caffè', 'diac'],
  ['di piu', 'di più', 'diac'], ['cosi', 'così', 'diac'],
  // apostrophe for an accent (keyboard habit), apostrophe for a space
  ["Lui e' qui", 'Lui è qui', 'diac'], ["di piu'", 'di più', 'diac'], ["perche' no", 'perché no', 'diac'], ['un pò', "un po'", 'diac'],
  ["Qual'è il tuo nome?", 'Qual è il tuo nome?', 'diac'], ["qual' è", 'qual è', 'diac'],
  // apostrophe words: the apostrophe is grammar, no typo forgiveness
  ["un'amico", 'un amico', 'wrong'], ['un amica', "un'amica", 'wrong'], ["dell'aqcua", "dell'acqua", 'wrong'], ["c'e", "c'è", 'diac'],
  ['ce un problema', "c'è un problema", 'wrong'], ["dov'e", "dov'è", 'diac'], ['lo amico', "l'amico", 'wrong'], ["l'amcio", "l'amico", 'wrong'],
  // double consonants and other one-letter slips: an error only when they make another word
  ['i capelli', 'i cappelli', 'wrong'], ['ho sete', 'ho sette', 'wrong'], ['la nonna', 'la nona', 'wrong'], ['bello', 'belo', 'wrong'],
  ['aimco', 'amico', 'typo'], ['dommani', 'domani', 'typo'], ['machina', 'macchina', 'typo'], ['Lui è qui', 'Lui è qui', 'ok'],
];
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const look of ['light', 'dark']) {
    const p = await (await b.newContext({ viewport: { width: 360, height: 740 } })).newPage(); p.on('pageerror', e => errs.push(look + ': ' + e.message));
    await p.addInitScript(l => { window.claude = { use: async () => null }; try { localStorage.setItem('exersez-appearance', l) } catch (e) {} }, look);
    await p.goto(APP + '?lang=it'); await p.waitForTimeout(300);
    const out = await p.evaluate(async slips => {
      await loadDict();
      const v = (u, a) => { const r = compare(u, [a]); return r.ok ? (r.typo ? 'typo' : r.diac ? 'diac' : 'ok') : r.article ? 'article' : r.accent ? 'accent' : 'wrong' };
      const got = slips.map(([u, a]) => v(u, a));
      const look = w => dictFind(w).map(e => e.w).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3).join(',');
      const gl = w => { const g = dictGloss(w); return g ? g.lemma + ' | ' + g.info : '' };
      const found = { "dell'acqua": look("dell'acqua"), "l'amico": look("l'amico"), "c'è": look("c'è"), "un'amica": look("un'amica"), "dov'è": look("dov'è"), "po'": look("po'"), "qual'è": look("qual'è") };
      const gloss = gl("dell'acqua");
      const S0 = { sid: 't', kind: 'grammar', items: [{ type: 'gap', rules: ['pres-forms'], instruction: 'Fill the gap', prompt: 'Domani ___ con lui.', ro: 'Domani parlerò con lui.', answers: ['parlerò'] }], idx: 0, results: [], total: 1, genDone: true, opts: { kind: 'grammar' } };
      S = S0; view = 'session'; render(); const res = compare('parlero', ['parlerò']); showFeedback(S.items[0], res, 'parlero');
      return { got, found, gloss, fb: document.getElementById('fb').innerText.replace(/\s+/g, ' ') };
    }, SLIPS);
    if (look === 'light') {
      SLIPS.forEach(([u, a, w], i) => { if (out.got[i] !== w) errs.push(`${u} for ${a}: ${out.got[i]}, should be ${w}`) });
      console.log('italian slips', SLIPS.map(([u], i) => u + '→' + out.got[i]).join(' · '));
      console.log('look-ups', JSON.stringify(out.found), '| tap:', out.gloss);
      const want = { "dell'acqua": "acqua,dell'", "l'amico": 'amico,amica,il', "c'è": 'essere,ci', "un'amica": 'amico,uno', "dov'è": 'essere,dove', "po'": 'poco', "qual'è": "essere,qual'" };
      for (const [w, f] of Object.entries(want)) if (!out.found[w].startsWith(f.split(',')[0]) || !f.split(',').every(x => out.found[w].includes(x))) errs.push(`look-up ${w}: ${out.found[w]}, should have ${f}`);
      if (!/also: dell'/.test(out.gloss)) errs.push('tap dell\'acqua should show both parts: ' + out.gloss);
      if (!/Not quite: the accent changes the word/.test(out.fb) || !/you wrote parlero, correct is parlerò/.test(out.fb)) errs.push('feedback: ' + out.fb);
      console.log('feedback:', out.fb.slice(0, 160));
    }
    await p.screenshot({ path: `${OUT}/italian-accent-${look}.png` });
  }
  await b.close();
  console.log('errors', JSON.stringify(errs)); if (errs.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1) });
