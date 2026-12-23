// Italian curriculum (docs/specs/other-languages.md, item 21): groups, topics and rules A1–B1 in level order, the
// rule keys the verb and noun drills use, daily groups, a new learner's picks start at A1, Practice and Rules render.
// Screenshots at 360×740: tests/out/italian-{practice,rules}-{light,dark}.png.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
const KEPT = ['pres-forms', 'past-pp', 'past-imperf', 'fut-forms', 'cond-forms', 'subj-forms', 'imp-forms', 'noun-plural', 'noun-art', 'noun-prep'];
const MUST = ['art', 'adj', 'poss', 'dem', 'pp', 'cine', 'refl', 'piac', 'pres', 'past', 'fut', 'cond', 'subj', 'imp', 'prep', 'comp', 'rel', 'neg', 'qw', 'num'];
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const look of ['light', 'dark']) {
    const p = await (await b.newContext({ viewport: { width: 360, height: 740 } })).newPage(); p.on('pageerror', e => errs.push(look + ': ' + e.message));
    await p.addInitScript(l => { window.claude = { use: async () => null }; try { localStorage.setItem('exersez-appearance', l) } catch (e) {} }, look);
    await p.goto(APP + '?lang=it'); await p.waitForTimeout(300);
    if (look === 'light') {
      const out = await p.evaluate(() => {
        const LV = ['A1', 'A2', 'B1'], keys = Object.keys(RULES), ids = TOPICS.map(t => t.id), grouped = GROUPS.flatMap(g => g.ids);
        const byLv = {}; keys.forEach(k => byLv[RULES[k].lv] = (byLv[RULES[k].lv] || 0) + 1);
        const r = Math.random; Math.random = () => 0.5; const first = pickRules(ids, 10); Math.random = r;
        const plan = buildDailyPlan('standard').filter(s => s.block === 'grammar').flatMap(s => s.rules);
        return {
          lang: LANG.code, n: keys.length, byLv, ids, grouped,
          badTopic: keys.filter(k => !ids.includes(RULES[k].t)), badLv: keys.filter(k => !LV.includes(RULES[k].lv)),
          noLabel: keys.filter(k => !RULES[k].label || !RULES[k].desc), empty: ids.filter(t => !keys.some(k => RULES[k].t === t)),
          // within a topic, rules go A1 → B1
          order: ids.filter(t => { const l = keys.filter(k => RULES[k].t === t).map(k => LV.indexOf(RULES[k].lv)); return l.some((x, i) => i && x < l[i - 1]) }),
          // Practice lists unseen topics in TOPICS order: A1 topics first
          topicLv: ids.map(t => LV.indexOf(RULES[keys.find(k => RULES[k].t === t)].lv)),
          firstLv: first.map(k => RULES[k].lv), daily: DAILY_GROUPS.map(g => g.join()), groupIds: GROUPS.map(g => g.ids.join()), plan,
        };
      });
      console.log('italian curriculum', out.n, 'rules', JSON.stringify(out.byLv), out.ids.length, 'topics; first picks', out.firstLv.join(' '));
      assert.strictEqual(out.lang, 'it');
      assert.ok(out.n >= 60 && out.n <= 90, 'rules: ' + out.n);
      ['A1', 'A2', 'B1'].forEach(l => assert.ok(out.byLv[l] >= 15, l + ': ' + out.byLv[l]));
      assert.deepStrictEqual(out.badTopic, []); assert.deepStrictEqual(out.badLv, []); assert.deepStrictEqual(out.noLabel, []);
      assert.deepStrictEqual(out.empty, []); assert.deepStrictEqual(out.order, []);
      MUST.forEach(t => assert.ok(out.ids.includes(t), 'topic ' + t));
      assert.deepStrictEqual(out.grouped.slice().sort(), out.ids.slice().sort(), 'every topic in exactly one group');
      assert.strictEqual(new Set(out.grouped).size, out.grouped.length);
      assert.ok(out.topicLv.every((x, i) => !i || x >= out.topicLv[i - 1]), 'topics by level: ' + out.topicLv.join());
      assert.deepStrictEqual(out.daily, out.groupIds);
      assert.ok(out.firstLv.every(l => l === 'A1'), 'a new learner starts at A1: ' + out.firstLv.join());
      assert.ok(out.plan.length >= 3, 'daily grammar slots: ' + out.plan.join());
      const kept = await p.evaluate(k => k.filter(x => !RULES[x]), KEPT); assert.deepStrictEqual(kept, [], 'kept keys');
    }
    for (const v of ['practice', 'rules']) {
      await p.evaluate(v => { view = v; render(); window.scrollTo(0, 0) }, v); await p.waitForTimeout(200);
      const txt = await p.evaluate(() => document.body.innerText);
      (v === 'practice' ? ['Articles and plurals', 'Present tense', 'Personal pronouns', 'Adjectives'] : ['Articles and plurals', 'Past tenses', 'ci and ne', 'Prepositions']).forEach(s => { if (!txt.includes(s)) errs.push(`${look} ${v}: no "${s}"`) });
      await p.screenshot({ path: `${OUT}/italian-${v}-${look}.png` });
    }
  }
  await b.close();
  console.log('errors', JSON.stringify(errs)); if (errs.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
