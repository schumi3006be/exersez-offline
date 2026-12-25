// Language picker (docs/specs/other-languages.md, item 13) on a built site copy with a second pack ("Greek": the
// Romanian content under the code el, only in this copy). Checks: first run asks; a failed download offers Retry and
// changes nothing; offline, a pack that isn't downloaded is refused; choosing Greek opens Greek with its own progress;
// switching back finds Romanian progress untouched; a pack that fails to load at start offers the last language that
// worked; saved Romanian progress skips the first-run screen.
const assert = require('assert'), fs = require('fs'), path = require('path'), http = require('http');
const { execFileSync } = require('child_process');
const { chromium, OUT } = require('./helpers');
const ROOT = path.resolve(__dirname, '..'), APPCOPY = path.join(OUT, 'picker-app'), SITE = path.join(OUT, 'picker-site');

fs.rmSync(APPCOPY, { recursive: true, force: true }); fs.cpSync(path.join(ROOT, 'app'), APPCOPY, { recursive: true });
fs.mkdirSync(path.join(APPCOPY, 'lang/el'));
fs.writeFileSync(path.join(APPCOPY, 'lang/el/pack.js'), fs.readFileSync(path.join(APPCOPY, 'lang/ro/pack.js'), 'utf8') +
  "\nwindow.EXERSEZ_PACK.LANG=Object.assign({},window.EXERSEZ_PACK.LANG,{code:'el',name:'Greek',own:'Ελληνικά'});\n");
fs.writeFileSync(path.join(APPCOPY, 'lang/el/dict.js'), "window.RO_DICT='';\n");
execFileSync('node', [path.join(ROOT, 'scripts/build-site.js'), '--app', APPCOPY, '--out', SITE]);

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
let failEl = false;
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = path.join(SITE, u.replace(/\/$/, '/index.html'));
  if ((failEl && u.startsWith('/lang/el/')) || !f.startsWith(SITE) || !fs.existsSync(f)) { r.writeHead(failEl ? 500 : 404); return r.end() }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(fs.readFileSync(f));
});

(async () => {
  await new Promise(res => server.listen(0, '127.0.0.1', res));
  const URL0 = `http://127.0.0.1:${server.address().port}/`;
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 360, height: 740 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => { if (!/language pack missing/.test(e.message)) errs.push(e.message) });
  const shot = async (name) => { await p.waitForTimeout(600); for (const c of ['light', 'dark']) { await p.emulateMedia({ colorScheme: c }); await p.screenshot({ path: path.join(OUT, `picker-${name}-${c}.png`) }) } await p.emulateMedia({ colorScheme: 'light' }) };
  const code = () => p.evaluate(() => { try { return LANG.code } catch (e) { return null } });
  const ready = (c) => p.waitForFunction(c => { try { return LANG.code === c && document.querySelector('nav') } catch (e) { return false } }, c);
  const shared = () => p.evaluate(() => JSON.parse(localStorage.getItem('exersez-shared-v1') || '{}'));
  const openLangs = async () => { await p.click('header [data-act=appearance]'); await p.click('[data-act=langOpen]'); await p.waitForSelector('#wordSheet .langs .langrow') };

  // First run: the picker, no pack loaded.
  await p.goto(URL0); await p.waitForSelector('.packscreen .langrow');
  const rows = await p.$$eval('.packscreen .langrow', rs => rs.map(r => r.innerText.replace(/\s+/g, ' ')));
  console.log('first run', rows);
  assert.strictEqual(await p.textContent('.packscreen h1'), 'What are you learning?');
  const soon = rows.filter(t => /Coming soon/.test(t)), open = rows.filter(t => !/Coming soon/.test(t));   // Italian: a draft (item 37)
  assert.ok(soon.length === 1 && /Italiano/.test(soon[0]));
  assert.ok(open.length === 2 && open.every(t => / MB download/.test(t)) && open.some(t => /Ελληνικά/.test(t)));
  assert.strictEqual(await code(), null);
  await shot('first');
  await p.click('[data-act=pickLang][data-c=ro]'); await ready('ro');
  await p.evaluate(() => { P.mark = 'ro-kept'; save() });
  assert.deepStrictEqual(await shared(), { lang: 'ro', ok: 'ro' });

  // Settings row → sheet. A failed download: error with Retry, still Romanian.
  await p.click('header [data-act=appearance]'); await p.waitForSelector('[data-act=langOpen]');
  assert.ok(/Română/.test(await p.textContent('[data-act=langOpen]')));
  await shot('appearance');
  await p.click('[data-act=langOpen]'); await p.waitForFunction(() => document.querySelector('#wordSheet .langrow [aria-current]') && /On this device|In use/.test(document.querySelector('#wordSheet').innerText));
  await shot('sheet');
  failEl = true; await p.click('#wordSheet [data-act=pickLang][data-c=el]');
  await p.waitForSelector('.langerr [data-act=pickLang][data-c=el]');
  console.log('failed download:', await p.textContent('.langerr p'));
  await shot('failed');
  assert.strictEqual(await code(), 'ro'); assert.strictEqual((await shared()).lang, 'ro');

  // Offline, Greek isn't downloaded: refused, nothing changes.
  failEl = false; await ctx.setOffline(true);
  await p.click('#wordSheet .langrow [data-act=pickLang][data-c=el]');
  await p.waitForFunction(() => /offline/.test((document.querySelector('.langerr') || {}).innerText || ''));
  assert.ok(!(await p.$('.langerr [data-act=pickLang]')), 'no Retry when offline');
  assert.strictEqual(await code(), 'ro'); assert.strictEqual((await shared()).lang, 'ro');
  await ctx.setOffline(false);

  // Choose Greek: downloads, reopens in Greek with its own (fresh) progress.
  await p.click('#wordSheet .langrow [data-act=pickLang][data-c=el]'); await ready('el');
  assert.strictEqual(await p.evaluate(() => P.mark), undefined, 'Greek progress is its own');
  await p.evaluate(() => { P.mark = 'el-kept'; save() });
  assert.strictEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('exersez-progress-v1')).mark), 'ro-kept');

  // Back to Romanian (on the device): Romanian progress untouched; Greek can be removed, Romanian (in use) can't.
  await openLangs();
  assert.ok(await p.$('#wordSheet [data-act=packRemove][data-c=ro]') && !(await p.$('#wordSheet [data-act=packRemove][data-c=el]')));
  await p.click('#wordSheet .langrow [data-act=pickLang][data-c=ro]'); await ready('ro');
  assert.strictEqual(await p.evaluate(() => P.mark), 'ro-kept');
  assert.strictEqual(await p.evaluate(() => JSON.parse(localStorage.getItem('exersez-progress-el-v1')).mark), 'el-kept');
  await openLangs(); await p.click('#wordSheet [data-act=packRemove][data-c=el]');
  await p.waitForFunction(() => !document.querySelector('#wordSheet [data-act=packRemove]') && /MB download/.test(document.querySelector('#wordSheet').innerText));
  assert.ok(!(await p.evaluate(() => caches.keys())).some(k => k.startsWith('exersez-pack-el-')));

  // Greek (removed) chosen at start while offline: a friendly screen offering Romanian; going back works offline.
  await ctx.setOffline(true);
  await p.goto(URL0 + '?lang=el'); await p.waitForSelector('.packscreen [data-act=goBack]');
  const msg = await p.textContent('.packscreen'); console.log('failed start:', msg.replace(/\s+/g, ' ').trim());
  assert.ok(/Greek didn't open/.test(msg) && /offline/.test(msg) && /Go back to Romanian/.test(msg));
  await shot('failstart');
  await p.click('[data-act=goBack]'); await ready('ro');
  assert.strictEqual(await p.evaluate(() => P.mark), 'ro-kept'); assert.ok(!/lang=/.test(p.url()));
  await ctx.setOffline(false);

  // Saved Romanian progress from before the picker (no shared state): straight into Romanian.
  const ctx2 = await b.newContext({ viewport: { width: 360, height: 740 } }); const p2 = await ctx2.newPage();
  p2.on('pageerror', e => errs.push(e.message));
  await p2.goto(URL0 + 'packs.json'); await p2.evaluate(() => localStorage.setItem('exersez-progress-v1', JSON.stringify({ mark: 'old' })));
  await p2.goto(URL0); await p2.waitForFunction(() => typeof LANG !== 'undefined' && document.querySelector('nav'));
  assert.deepStrictEqual(await p2.evaluate(() => [LANG.code, P.mark, !!document.querySelector('.packscreen')]), ['ro', 'old', false]);

  await b.close(); server.closeAllConnections(); server.close();
  console.log('errors', errs);
})().catch(e => { console.error(e); process.exit(1) });
