// Italian noun drill (docs/specs/other-languages.md, item 20): the generated NOUNS block, the article chosen by rule
// (il / lo / l' / la / i / gli / le), articulated prepositions (del, nella, sugli), invariable and irregular plurals,
// the checker (lo amico for l'amico and della acqua for dell'acqua are errors, with a hint), items and daily slots.
// Screenshots of a noun-drill exercise and its feedback at 360×740: tests/out/italian-nouns-{q-,}{light,dark}.png.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
// [lemma, cell, form]
const TABLE = [
  ['studente', 'def', 'lo studente'], ['studente', 'defpl', 'gli studenti'], ['zio', 'defpl', 'gli zii'], ['zio', 'def', 'lo zio'],
  ['amica', 'def', "l'amica"], ['amica', 'defpl', 'le amiche'], ['amico', 'def', "l'amico"], ['amico', 'defpl', 'gli amici'],
  ['problema', 'def', 'il problema'], ['problema', 'defpl', 'i problemi'], ['città', 'def', 'la città'], ['città', 'defpl', 'le città'],
  ['uomo', 'def', "l'uomo"], ['uomo', 'defpl', 'gli uomini'], ['mano', 'def', 'la mano'], ['mano', 'defpl', 'le mani'],
  ['uovo', 'def', "l'uovo"], ['uovo', 'defpl', 'le uova'], ['braccio', 'def', 'il braccio'], ['braccio', 'defpl', 'le braccia'],
  ['re', 'defpl', 'i re'], ['caffè', 'defpl', 'i caffè'], ['foto', 'defpl', 'le foto'], ['gnocco', 'defpl', 'gli gnocchi'],
  ['psicologo', 'def', 'lo psicologo'], ['yogurt', 'def', 'lo yogurt'], ['dio', 'defpl', 'gli dei'], ['sport', 'pl', 'sport'],
  ['città', 'in', 'nella città'], ['studente', 'supl', 'sugli studenti'], ['libro', 'di', 'del libro'], ['acqua', 'di', "dell'acqua"],
  ['zio', 'a', 'allo zio'], ['amico', 'dapl', 'dagli amici'], ['casa', 'dipl', 'delle case'], ['uovo', 'inpl', 'nelle uova'],
];
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const look of ['light', 'dark']) {
    const p = await (await b.newContext({ viewport: { width: 360, height: 740 } })).newPage(); p.on('pageerror', e => errs.push(look + ': ' + e.message));
    await p.addInitScript(l => { window.claude = { use: async () => null }; try { localStorage.setItem('exersez-appearance', l) } catch (e) {} }, look);
    await p.goto(APP + '?lang=it'); await p.waitForTimeout(300);
    const out = await p.evaluate(table => {
      const c = (l, cell, g) => { const r = nounCheck(l, cell, g); return [r.ok, !!r.diac, r.hint || ''] };
      const items = buildNounItems('', 10), prep = buildNounItems('prep', 10);
      const plan = buildDailyPlan('standard').filter(s => s.block === 'nouns').map(s => s.noun);
      return {
        n: Object.keys(NOUNS).length, got: table.map(([l, cell]) => nounForms(l, cell)[0]),
        missing: Object.keys(NOUNS).filter(l => nOrder().some(cell => !nounForms(l, cell)[0])),
        loAmico: c('amico', 'def', 'lo amico'), dellaAcqua: c('acqua', 'di', 'della acqua'), ilStudente: c('studente', 'def', 'il studente'),
        gliUova: c('uovo', 'defpl', 'gli uova'), laProblema: c('problema', 'def', 'la problema'), citta: c('città', 'def', 'la citta'),
        right: c('uovo', 'defpl', 'le uova'), caps: c('zio', 'defpl', 'Gli zii'),
        kinds: items.map(x => x.type), noCell: items.concat(prep).filter(x => !x.answers || !x.answers[0]).length,
        prepCells: prep.filter(x => x.noun.cell).map(x => x.noun.cell), plan,
        rules: [...new Set(items.concat(prep).flatMap(x => x.rules))].filter(k => !RULES[k]),
      };
    }, TABLE);
    if (look === 'light') {
      console.log('italian nouns', out.n, TABLE.map(([l, c], i) => out.got[i]).join(' · '));
      assert.ok(out.n >= 300, 'nouns: ' + out.n); assert.deepStrictEqual(out.missing, []);
      TABLE.forEach(([l, c, f], i) => { if (out.got[i] !== f) errs.push(`${l} ${c}: ${out.got[i]}, should be ${f}`) });
      console.log('checker', JSON.stringify({ loAmico: out.loAmico, dellaAcqua: out.dellaAcqua, ilStudente: out.ilStudente, gliUova: out.gliUova, laProblema: out.laProblema }));
      assert.strictEqual(out.loAmico[0], false); assert.match(out.loAmico[2], /drop their vowel: l'amico/);
      assert.strictEqual(out.dellaAcqua[0], false); assert.match(out.dellaAcqua[2], /dell'acqua/);
      assert.strictEqual(out.ilStudente[0], false); assert.match(out.ilStudente[2], /lo \/ gli: lo studente/);
      assert.strictEqual(out.gliUova[0], false); assert.match(out.gliUova[2], /feminine in the plural: le uova/);
      assert.strictEqual(out.laProblema[0], false); assert.match(out.laProblema[2], /problema is masculine: il problema/);
      assert.deepStrictEqual(out.citta, [true, true, '']); assert.deepStrictEqual(out.right, [true, false, '']); assert.deepStrictEqual(out.caps, [true, false, '']);
      assert.strictEqual(out.noCell, 0); assert.deepStrictEqual(out.rules, []);
      assert.ok(out.kinds.includes('ntable') && out.kinds.includes('ngap'), out.kinds.join());
      assert.ok(out.prepCells.every(x => /^(di|a|da|in|su)(pl)?$/.test(x)), out.prepCells.join());
      assert.deepStrictEqual(out.plan, ['form', 'gap']);
    }
    // A drill exercise with its feedback after a wrong article.
    await p.evaluate(() => {
      S = { sid: 't', kind: 'nouns', opts: { kind: 'nouns' }, items: [nounItem('form', 'uovo', 'defpl')], idx: 0, results: [], total: 1, genDone: true };
      view = 'session'; render();
    });
    await p.screenshot({ path: `${OUT}/italian-nouns-q-${look}.png` });
    await p.fill('#ans', 'gli uova'); await p.click('#checkBtn'); await p.waitForTimeout(100);
    if (await p.$('#ans')) { await p.fill('#ans', 'gli uova'); await p.click('#checkBtn') }   // the second try
    await p.waitForTimeout(200);
    const fb = await p.evaluate(() => (document.getElementById('fb') || {}).innerText || '');
    if (look === 'light') { console.log('feedback:', fb.replace(/\s+/g, ' ').slice(0, 220)); if (!/le uova/.test(fb)) errs.push('feedback should show le uova: ' + fb) }
    await p.evaluate(() => document.getElementById('fb').scrollIntoView()); await p.waitForTimeout(150);
    await p.screenshot({ path: `${OUT}/italian-nouns-${look}.png` });
  }
  await b.close();
  console.log('errors', JSON.stringify(errs)); if (errs.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
