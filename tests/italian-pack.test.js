// Italian pack skeleton, dictionary and verb tables (docs/specs/other-languages.md, item 19).
// 1. The site leaves the draft pack's files out (lang/it/; packs.json lists it as soon) unless --drafts is given.
// 2. Opened from disk with ?lang=it: Today shows without errors, look-ups work (stress marks gone, short forms).
// 3. The verb tables give the right forms in every tense for parlare, essere, andare, avere, fare, venire;
//    passato prossimo with essere agrees (siamo andati; andata accepted); a drill table is checked as right.
// Screenshots of the drill at 360×740, light and dark: tests/out/italian-drill-{light,dark}.png.
const assert = require('assert'), fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const { chromium, APP, OUT } = require('./helpers');
const ROOT = path.resolve(__dirname, '..'), SITE = path.join(OUT, 'it-site');
const site = (...a) => { execFileSync('node', [path.join(ROOT, 'scripts/build-site.js'), '--out', SITE, ...a]); return JSON.parse(fs.readFileSync(path.join(SITE, 'packs.json'), 'utf8')).packs.map(p => p.code + (p.soon ? ' soon' : '')) };
const WANT = {
  parlare: {present: 'parlo,parli,parla,parliamo,parlate,parlano', pp: 'ho parlato,hai parlato,ha parlato,abbiamo parlato,avete parlato,hanno parlato',
    imperfect: 'parlavo,parlavi,parlava,parlavamo,parlavate,parlavano', future: 'parlerò,parlerai,parlerà,parleremo,parlerete,parleranno',
    cond: 'parlerei,parleresti,parlerebbe,parleremmo,parlereste,parlerebbero', subj: 'che parli,che parli,che parli,che parliamo,che parliate,che parlino',
    imp: 'parla,parlate,non parlare,non parlate'},
  essere: {present: 'sono,sei,è,siamo,siete,sono', pp: 'sono stato,sei stato,è stato,siamo stati,siete stati,sono stati', imperfect: 'ero,eri,era,eravamo,eravate,erano',
    future: 'sarò,sarai,sarà,saremo,sarete,saranno', cond: 'sarei,saresti,sarebbe,saremmo,sareste,sarebbero', subj: 'che sia,che sia,che sia,che siamo,che siate,che siano',
    imp: 'sii,siate,non essere,non siate'},
  andare: {present: 'vado,vai,va,andiamo,andate,vanno', pp: 'sono andato,sei andato,è andato,siamo andati,siete andati,sono andati',
    future: 'andrò,andrai,andrà,andremo,andrete,andranno', cond: 'andrei,andresti,andrebbe,andremmo,andreste,andrebbero',
    subj: 'che vada,che vada,che vada,che andiamo,che andiate,che vadano', imp: 'vai,andate,non andare,non andate'},
  avere: {present: 'ho,hai,ha,abbiamo,avete,hanno', pp: 'ho avuto,hai avuto,ha avuto,abbiamo avuto,avete avuto,hanno avuto', future: 'avrò,avrai,avrà,avremo,avrete,avranno',
    subj: 'che abbia,che abbia,che abbia,che abbiamo,che abbiate,che abbiano', imp: 'abbi,abbiate,non avere,non abbiate'},
  fare: {present: 'faccio,fai,fa,facciamo,fate,fanno', pp: 'ho fatto,hai fatto,ha fatto,abbiamo fatto,avete fatto,hanno fatto', imperfect: 'facevo,facevi,faceva,facevamo,facevate,facevano',
    future: 'farò,farai,farà,faremo,farete,faranno', cond: 'farei,faresti,farebbe,faremmo,fareste,farebbero', subj: 'che faccia,che faccia,che faccia,che facciamo,che facciate,che facciano',
    imp: 'fai,fate,non fare,non fate'},
  venire: {present: 'vengo,vieni,viene,veniamo,venite,vengono', pp: 'sono venuto,sei venuto,è venuto,siamo venuti,siete venuti,sono venuti',
    future: 'verrò,verrai,verrà,verremo,verrete,verranno', cond: 'verrei,verresti,verrebbe,verremmo,verreste,verrebbero', subj: 'che venga,che venga,che venga,che veniamo,che veniate,che vengano',
    imp: 'vieni,venite,non venire,non venite'},
};
(async () => {
  // 1. draft pack not on the site
  assert.deepStrictEqual(site(), ['it soon', 'ro']);   // listed as Coming soon (item 37), files left out
  assert.ok(!fs.existsSync(path.join(SITE, 'lang/it')));
  assert.deepStrictEqual(site('--drafts'), ['it', 'ro']); assert.ok(fs.existsSync(path.join(SITE, 'lang/it/dict.js')));

  const b = await chromium.launch(); const errs = [];
  for (const look of ['light', 'dark']) {
    const p = await (await b.newContext({ viewport: { width: 360, height: 740 } })).newPage(); p.on('pageerror', e => errs.push(look + ': ' + e.message));
    await p.addInitScript(l => { window.claude = { use: async () => null }; try { localStorage.setItem('exersez-appearance', l) } catch (e) {} }, look);
    await p.goto(APP + '?lang=it'); await p.waitForTimeout(300);
    const out = await p.evaluate(async () => {
      const r = { code: LANG.code, draft: LANG.draft, brand: document.getElementById('brandLang').textContent, today: view + ' ' + /Start today's set/.test(document.body.innerText) };
      r.forms = {}; r.missing = [];
      for (const w of ['parlare', 'essere', 'andare', 'avere', 'fare', 'venire']) {
        const row = VERBS.findIndex(x => x.startsWith(w + '|')); if (row < 0 || row >= LANG.verbs.drillTop) r.missing.push(w + ' at ' + row);
        const v = verbRow(VERBS[row]); r.forms[w] = Object.fromEntries(Object.keys(LANG.verbs.tenses).map(t => [t, (conjForms(v, t) || []).join(',')]));
      }
      r.stress = VERBS.filter(x => /[àèéìòù][a-z]/.test(x.split('|').slice(4).join('|'))).slice(0, 3);   // an accent before the last letter: a stress mark left
      await loadDict(); r.look = ['parlavo', 'sono', 'perche', 'un', 'andati', 'fatto'].map(w => (dictFind(w) || [])[0]?.w || '');
      // a drill table: andare in the passato prossimo, typed right (andata, andate accepted), then the feminine
      const it = verbItems('pp', 150).find(x => x.verb === 'andare');
      S = { sid: 't', kind: 'drill', items: [it], idx: 0, results: [], total: 1, genDone: true, opts: { kind: 'drill' } }; view = 'session'; render();
      r.screen = document.querySelector('.verbhead').innerText.replace(/\s+/g, ' ') + ' | ' + [...document.querySelectorAll('#conjtbl label')].map(x => x.textContent).join(',');
      document.querySelectorAll('#conjtbl input').forEach((x, i) => x.value = it.forms[i].replace(/andat[oi]$/, i < 3 ? 'andata' : 'andate')); checkConj(it);
      r.ok = S.results[0]; r.fb = document.getElementById('fb').innerText.split('\n').slice(0, 2).join(' ');
      return r;
    });
    if (look === 'light') {
      console.log('it', out.code, out.brand, out.today, '| look', out.look.join(' '), '| drill', out.screen, out.ok, out.fb);
      assert.strictEqual(out.code, 'it'); assert.strictEqual(out.draft, true); assert.strictEqual(out.brand, 'Italiano'); assert.strictEqual(out.today, 'daily true');
      assert.deepStrictEqual(out.missing, []); assert.deepStrictEqual(out.stress, []);
      for (const [w, ts] of Object.entries(WANT)) for (const [t, f] of Object.entries(ts)) assert.strictEqual(out.forms[w][t], f, `${w} ${t}`);
      assert.deepStrictEqual(out.look, ['parlare', 'essere', 'perché', 'uno', 'andare', 'fare']);
      assert.strictEqual(out.screen, 'andareto go | io,tu,lui / lei,noi,voi,loro'); assert.ok(out.ok, 'feminine passato prossimo accepted');
    }
    await p.screenshot({ path: `${OUT}/italian-drill-${look}.png` });
  }
  await b.close();
  console.log('errors', JSON.stringify(errs)); if (errs.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1) });
