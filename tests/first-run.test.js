// Item 28 (docs/specs/other-languages.md): no personal traces. On the built site a first run asks for the language,
// then the level on Today (once); the fresh learner's screens and AI prompts name no one and assume no German; old
// progress never sees the level question and keeps its settings (level A2, German notes, story level).
const assert = require('assert'), fs = require('fs'), path = require('path'), http = require('http');
const { execFileSync } = require('child_process');
const { chromium, OUT } = require('./helpers');
const ROOT = path.resolve(__dirname, '..'), SITE = path.join(OUT, 'firstrun-site');
execFileSync('node', [path.join(ROOT, 'scripts/build-site.js'), '--out', SITE]);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = path.join(SITE, u.replace(/\/$/, '/index.html'));
  if (!f.startsWith(SITE) || !fs.existsSync(f)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
});
const PERSONAL = /Chris|native German|you speak German|Duolingo/i;

(async () => {
  await new Promise(res => server.listen(0, '127.0.0.1', res));
  const URL0 = `http://127.0.0.1:${server.address().port}/`;
  const b = await chromium.launch(); const errs = [];
  const shot = async (p, name) => { await p.waitForTimeout(400); for (const c of ['light', 'dark']) { await p.emulateMedia({ colorScheme: c }); await p.screenshot({ path: path.join(OUT, `firstrun-${name}-${c}.png`) }) } await p.emulateMedia({ colorScheme: 'light' }) };

  // A stranger: language first, then the level.
  const ctx = await b.newContext({ viewport: { width: 360, height: 740 } }); const p = await ctx.newPage();
  p.on('pageerror', e => { if (!/language pack missing/.test(e.message)) errs.push(e.message) });
  await p.goto(URL0); await p.waitForSelector('.packscreen .langrow');
  assert.strictEqual(await p.textContent('.packscreen h1'), 'What are you learning?');
  await shot(p, 'language');
  await p.click('[data-act=pickLang][data-c=ro]');
  await p.waitForFunction(() => { try { return LANG.code === 'ro' && document.querySelector('.lvlq') } catch (e) { return false } });
  console.log('level question:', (await p.textContent('.lvlq h2')), await p.$$eval('.lvlq [data-act=setLevel]', bs => bs.map(x => x.dataset.l)));
  assert.strictEqual(await p.evaluate(() => P.level), null);
  await shot(p, 'level');
  // Before answering: screens and prompts name no one, assume no German.
  const seen = await p.evaluate(() => { const out = []; for (const v of ['daily', 'practice', 'talk', 'progress']) { view = v; render(); out.push(document.body.innerText) }
    view = 'daily'; render(); return out.join('\n') });
  assert.ok(!PERSONAL.test(seen), 'personal text on a fresh learner\'s screens: ' + (seen.match(PERSONAL) || [])[0]);
  const pr = await p.evaluate(() => buildGrammarPrompt(Object.keys(RULES).slice(0, 2), 5));
  assert.ok(/level A1–A2/.test(pr) && !/German/.test(pr.split('\n')[0]), 'grammar prompt: ' + pr.split('\n')[0]);
  await p.click('[data-act=setLevel][data-l=B1]');
  const after = await p.evaluate(() => ({ level: P.level, story: P.storyLevel, card: !!document.querySelector('.lvlq'), saved: JSON.parse(localStorage.getItem('exersez-progress-v1')).level, range: lvlRange() }));
  console.log('after choosing B1', JSON.stringify(after));
  assert.deepStrictEqual(after, { level: 'B1', story: 'B1', card: false, saved: 'B1', range: 'B1–B2' });
  await p.reload(); await p.waitForFunction(() => { try { return LANG.code === 'ro' && document.querySelector('nav') } catch (e) { return false } });
  assert.ok(!(await p.$('.lvlq')), 'level asked again after reload');
  await shot(p, 'today');

  // Old Romanian progress (saved before the question): never asked, settings kept.
  const c2 = await b.newContext({ viewport: { width: 360, height: 740 } }); const o = await c2.newPage();
  o.on('pageerror', e => errs.push(e.message));
  await o.addInitScript(() => { if (!sessionStorage.getItem('t')) { sessionStorage.setItem('t', 1);
    localStorage.setItem('exersez-shared-v1', JSON.stringify({ lang: 'ro', ok: 'ro' }));
    localStorage.setItem('exersez-progress-v1', JSON.stringify({ answered: 40, correct: 30, updatedAt: 1, storyLevel: 'B1', weekGoal: 4, voiceRate: 1 })) } });
  await o.goto(URL0); await o.waitForFunction(() => { try { return LANG.code === 'ro' && document.querySelector('nav') } catch (e) { return false } });
  const old = await o.evaluate(() => ({ card: !!document.querySelector('.lvlq'), level: P.level, german: P.german, story: P.storyLevel, week: P.weekGoal, rate: P.voiceRate, answered: P.answered,
    prompt: buildGrammarPrompt(Object.keys(RULES).slice(0, 2), 5).split('\n')[0] }));
  console.log('old progress', JSON.stringify(old));
  assert.deepStrictEqual({ ...old, prompt: undefined }, { card: false, level: 'A2', german: true, story: 'B1', week: 4, rate: 1, answered: 40, prompt: undefined });
  assert.ok(/level A2–B1\. They speak English and German\./.test(old.prompt), old.prompt);

  console.log('errors', errs); await b.close(); server.close();
})().catch(e => { console.error(e); process.exit(1) });
