// Language packs on the built site (docs/specs/other-languages.md, item 12): packs.json, one cache per pack, offline.
// Builds a copy of the site with a second, tiny test pack (Greek, only in this copy) into tests/out/, serves it over
// http and checks: the first visit caches the Romanian pack and not the Greek one; the shell precache has no lang/;
// offline, a reload works with look-ups; a changed pack is fetched anew (old version deleted); the Greek pack is
// downloaded only when asked and removed on request; the pack in use can't be removed.
const assert = require('assert'), fs = require('fs'), path = require('path'), http = require('http');
const { execFileSync } = require('child_process');
const { chromium, OUT } = require('./helpers');
const ROOT = path.resolve(__dirname, '..'), APPCOPY = path.join(OUT, 'packs-app'), SITE = path.join(OUT, 'packs-site');

function build() { execFileSync('node', [path.join(ROOT, 'scripts/build-site.js'), '--app', APPCOPY, '--out', SITE]); return JSON.parse(fs.readFileSync(path.join(SITE, 'packs.json'), 'utf8')).packs }
fs.rmSync(APPCOPY, { recursive: true, force: true }); fs.cpSync(path.join(ROOT, 'app'), APPCOPY, { recursive: true });
fs.mkdirSync(path.join(APPCOPY, 'lang/el'));
fs.writeFileSync(path.join(APPCOPY, 'lang/el/pack.js'), "window.EXERSEZ_PACK={LANG:{code:'el',name:'Greek',own:'Ελληνικά'}};\n");
fs.writeFileSync(path.join(APPCOPY, 'lang/el/dict.js'), "window.RO_DICT='';\n");

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
let port = 0, server;
function serve() {
  return new Promise(res => {
    server = http.createServer((q, r) => {
      const f = path.join(SITE, decodeURIComponent(new URL(q.url, 'http://x').pathname).replace(/\/$/, '/index.html'));
      if (!f.startsWith(SITE) || !fs.existsSync(f)) { r.writeHead(404); return r.end() }
      r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(fs.readFileSync(f));
    }).listen(port, '127.0.0.1', () => { port = server.address().port; res() });
  });
}
const stop = () => new Promise(res => { server.closeAllConnections(); server.close(res) });

(async () => {
  let packs = build(); const ro1 = packs.find(p => p.code === 'ro');
  assert.deepStrictEqual(packs.filter(p => p.soon).map(p => [p.code, p.files]), [['it', undefined]]);   // draft: Coming soon (item 37)
  packs = packs.filter(p => !p.soon);
  assert.deepStrictEqual(packs.map(p => [p.code, p.name, p.own]), [['el', 'Greek', 'Ελληνικά'], ['ro', 'Romanian', 'Română']]);
  assert.ok(ro1.size > 1e6 && ro1.files.includes('dict.js') && /^[0-9a-f]{12}$/.test(ro1.version));
  await serve();
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 360, height: 740 } });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  const keys = () => p.evaluate(() => caches.keys());
  // poll an async check in the page (waitForFunction doesn't wait for a promise's value)
  const until = async (fn, arg, what) => { for (let i = 0; i < 100; i++) { if (await p.evaluate(fn, arg).catch(() => false)) return; await p.waitForTimeout(200) } throw new Error('timed out: ' + what) };
  const URL0 = `http://127.0.0.1:${port}/`;

  // First visit: Romanian pack cached in its own cache, Greek not; shell cache without lang/.
  await p.goto(URL0 + '?lang=ro'); await p.waitForFunction(() => window.LANG || document.querySelector('nav'));
  await until(v => caches.keys().then(ks => ks.includes('exersez-pack-ro-' + v)), ro1.version, 'Romanian pack cached');
  let ks = await keys(); console.log('first visit', ks);
  assert.ok(!ks.some(k => k.startsWith('exersez-pack-el-')), 'Greek pack not downloaded until asked');
  const shell = await p.evaluate(async () => { const k = (await caches.keys()).find(k => k.startsWith('exersez-shell-')); return (await (await caches.open(k)).keys()).map(r => new URL(r.url).pathname) });
  console.log('shell', shell);
  assert.ok(shell.includes('/packs.json') && !shell.some(u => u.includes('/lang/')));
  const ro = await p.evaluate(async () => (await (await caches.open((await caches.keys()).find(k => k.startsWith('exersez-pack-ro-')))).keys()).map(r => new URL(r.url).pathname).sort());
  assert.deepStrictEqual(ro, ['/lang/ro/dict.js', '/lang/ro/pack.js']);

  // The picker's functions: list, download the Greek pack, remove it; the pack in use stays.
  let list = await p.evaluate(() => packList());
  assert.deepStrictEqual(list.filter(x => !x.soon).map(x => [x.code, x.cached]), [['el', false], ['ro', true]]);
  assert.strictEqual(await p.evaluate(() => packDownload('el')), true);
  list = await p.evaluate(() => packList()); assert.deepStrictEqual(list.filter(x => !x.soon).map(x => [x.code, x.cached]), [['el', true], ['ro', true]]);
  assert.strictEqual(await p.evaluate(() => packRemove('ro')), false);
  assert.strictEqual(await p.evaluate(() => packRemove('el')), true);
  ks = await keys(); console.log('after remove', ks);
  assert.ok(!ks.some(k => k.startsWith('exersez-pack-el-')) && ks.includes('exersez-pack-ro-' + ro1.version));

  // Offline: the server is gone; a reload opens the app and looks words up from the cached pack.
  await p.evaluate(() => localStorage.setItem('exersez-progress-v1', JSON.stringify({ ...JSON.parse(localStorage.getItem('exersez-progress-v1') || '{}'), mark: 'kept' })));
  await stop();
  await p.reload(); await p.waitForTimeout(500);
  const off = await p.evaluate(async () => { await loadDict(); return { code: LANG.code, n: RD && RD.E.length, fetei: dictFind('fetei').map(e => dictLemma(e)), nav: !!document.querySelector('nav') } });
  console.log('offline', JSON.stringify(off));
  assert.strictEqual(off.code, 'ro'); assert.ok(off.n >= 9000 && off.fetei.includes('fată') && off.nav);

  // A new build with a changed Romanian pack: after Reload on the update toast the app fetches the new version and deletes the old one.
  fs.appendFileSync(path.join(APPCOPY, 'lang/ro/pack.js'), '\n// changed\n');
  packs = build().filter(p => !p.soon); const ro2 = packs.find(x => x.code === 'ro'); assert.notStrictEqual(ro2.version, ro1.version);
  // (item 31) the new version installs in the background and waits; the toast's Reload switches to it
  await serve(); await p.reload();
  await until(() => /new version/.test((document.getElementById('toast') || {}).textContent || ''), null, 'update toast');
  await Promise.all([p.waitForNavigation(), p.click('#toast button')]);
  await until(([a, b]) => caches.keys().then(ks => ks.includes('exersez-pack-ro-' + b) && !ks.includes('exersez-pack-ro-' + a)), [ro1.version, ro2.version], 'new Romanian version');
  ks = await keys(); console.log('after update', ks);
  assert.strictEqual(ks.filter(k => k.startsWith('exersez-shell-')).length, 1);
  await p.reload(); await p.waitForTimeout(500);
  const kept = await p.evaluate(() => JSON.parse(localStorage.getItem('exersez-progress-v1')).mark);
  assert.strictEqual(kept, 'kept', 'progress kept');
  const body = await p.evaluate(async () => (await (await caches.open((await caches.keys()).find(k => k.startsWith('exersez-pack-ro-')))).match('lang/ro/pack.js')).text());
  assert.ok(body.endsWith('// changed\n'));

  await stop(); await b.close();
  console.log('errors', errs);
})().catch(e => { console.error(e); process.exit(1) });
