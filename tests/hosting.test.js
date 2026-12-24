// Hosting under a sub-path and the update flow (docs/specs/other-languages.md, item 31; offline step 7).
// Builds several versions of the site (each app copy and pack carry a marker), serves the current one at
// /exersez-offline/ like a GitHub Pages project site, and checks: install and offline under the sub-path; a broken
// deploy (a pack file missing) leaves the installed version working; a good deploy installs in the background and
// waits (the open exercise keeps its typed input, a "new version" toast offers Reload); Reload switches; a later
// deploy arrives when the app is next opened; shell and pack always match; progress is kept.
const assert = require('assert'), fs = require('fs'), path = require('path'), http = require('http');
const { execFileSync } = require('child_process');
const { chromium, OUT } = require('./helpers');
const ROOT = path.resolve(__dirname, '..'), BASE = '/exersez-offline/';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };

function build(mark, drop) {
  const app = path.join(OUT, 'host-app-' + mark), site = path.join(OUT, 'host-site-' + mark);
  fs.rmSync(app, { recursive: true, force: true }); fs.cpSync(path.join(ROOT, 'app'), app, { recursive: true });
  fs.rmSync(path.join(app, 'lang/it'), { recursive: true, force: true });   // Romanian only: faster
  fs.appendFileSync(path.join(app, 'exersez.html'), `\n<script>window.BUILD='${mark}'</script>\n`);
  fs.appendFileSync(path.join(app, 'lang/ro/pack.js'), `\nwindow.PACKMARK='${mark}';\n`);
  execFileSync('node', [path.join(ROOT, 'scripts/build-site.js'), '--app', app, '--out', site]);
  if (drop) fs.rmSync(path.join(site, drop));
  return { site, ver: JSON.parse(fs.readFileSync(path.join(site, 'packs.json'), 'utf8')).packs.find(p => p.code === 'ro').version };
}
let cur = null, offline = false, port = 0;
const server = http.createServer((q, r) => {
  if (offline) return q.socket.destroy();
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (!u.startsWith(BASE)) { r.writeHead(404); return r.end() }
  const f = path.join(cur, u.slice(BASE.length).replace(/^$|\/$/, m => m + 'index.html'));
  if (!f.startsWith(cur) || !fs.existsSync(f)) { r.writeHead(404); return r.end() }
  // GitHub Pages sends max-age=600: the update must not mix files from the HTTP cache with a new build.
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'max-age=600' }); r.end(fs.readFileSync(f));
});

(async () => {
  const A = build('A'), C = build('C', 'lang/ro/dict.js'), B = build('B'), D = build('D');
  await new Promise(res => server.listen(0, '127.0.0.1', () => { port = server.address().port; res() }));
  const URL0 = `http://127.0.0.1:${port}${BASE}`;
  const b = await chromium.launch(), errs = [];
  for (const scheme of ['light', 'dark']) {
    cur = A.site; offline = false;
    const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, colorScheme: scheme });
    const open = async () => { const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL0 + '?lang=ro'); await p.waitForFunction(() => document.querySelector('nav')); return p };
    const until = async (p, fn, arg, what) => { for (let i = 0; i < 150; i++) { if (await p.evaluate(fn, arg).catch(() => false)) return; await p.waitForTimeout(200) } throw new Error('timed out: ' + what) };
    const state = p => p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration();
      return { build: window.BUILD, pack: window.PACKMARK, scope: r && r.scope, waiting: !!(r && r.waiting), installing: !!(r && r.installing), keys: await caches.keys(),
        mark: (JSON.parse(localStorage.getItem('exersez-progress-v1') || '{}')).mark } });
    const update = p => p.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update()).catch(() => {}));
    const settled = p => until(p, () => navigator.serviceWorker.getRegistration().then(r => !r.installing), null, 'install settled');

    // 1. First visit under the sub-path: scope, manifest, shell and pack cached.
    let p = await open();
    await until(p, v => caches.keys().then(ks => ks.includes('exersez-pack-ro-' + v)), A.ver, 'pack A cached');
    await until(p, () => !!navigator.serviceWorker.controller, null, 'controlled');
    const man = await p.evaluate(async () => { const l = document.querySelector('link[rel=manifest]').href, m = await (await fetch(l)).json();
      return { start: new URL(m.start_url, l).pathname, scope: new URL(m.scope, l).pathname, icon: new URL(m.icons[0].src, l).pathname, iconOk: (await fetch(new URL(m.icons[0].src, l))).ok } });
    assert.deepStrictEqual(man, { start: BASE, scope: BASE, icon: BASE + 'icons/icon-192.png', iconOk: true });
    await p.evaluate(() => { const k = 'exersez-progress-v1'; localStorage.setItem(k, JSON.stringify({ ...JSON.parse(localStorage.getItem(k) || '{}'), mark: 'kept' })) });
    let s = await state(p); console.log(scheme, 'installed', JSON.stringify(s));
    assert.strictEqual(s.scope, URL0); assert.strictEqual(s.build, 'A'); assert.strictEqual(s.pack, 'A');
    const shellA = s.keys.filter(k => k.startsWith('exersez-shell-'));

    // 2. Offline: a reload opens the app and looks words up.
    offline = true; await p.reload(); await p.waitForFunction(() => document.querySelector('nav'));
    const look = await p.evaluate(async () => { await loadDict(); return dictFind('fetei').map(e => dictLemma(e)) });
    assert.ok(look.includes('fată')); assert.strictEqual((await state(p)).build, 'A'); offline = false;

    // 3. A broken deploy (dict.js missing): the new version fails to install, A keeps working, online and offline.
    cur = C.site; await p.reload(); await p.waitForFunction(() => document.querySelector('nav')); await update(p); await settled(p); await p.waitForTimeout(300);
    s = await state(p); console.log(scheme, 'broken deploy', JSON.stringify(s));
    assert.ok(!s.waiting, 'broken build not waiting'); assert.strictEqual(s.build, 'A'); assert.strictEqual(s.pack, 'A');
    assert.ok(s.keys.includes('exersez-pack-ro-' + A.ver));
    assert.deepStrictEqual(s.keys.filter(k => k.startsWith('exersez-shell-')), shellA, 'only the working shell cache: the broken one neither took over nor stayed');
    offline = true; await p.reload(); await p.waitForFunction(() => document.querySelector('nav'));
    s = await state(p); assert.deepStrictEqual([s.build, s.pack], ['A', 'A']);
    assert.ok((await p.evaluate(async () => { await loadDict(); return dictFind('fetei').length })) > 0, 'dictionary still offline');
    offline = false;

    // 4. A good deploy while an exercise is open: installs in the background, waits, the typed answer stays, a toast offers Reload.
    cur = B.site;
    await p.evaluate(() => startSession({ kind: 'drill', tense: 'osa' })); await p.waitForSelector('#conjtbl input');
    await p.fill('#conjtbl input', 'o să f');
    await update(p); await until(p, () => /new version/.test((document.getElementById('toast') || {}).textContent || ''), null, 'update toast');
    s = await state(p); console.log(scheme, 'waiting', JSON.stringify(s));
    assert.ok(s.waiting); assert.deepStrictEqual([s.build, s.pack], ['A', 'A']);
    assert.ok(s.keys.includes('exersez-pack-ro-' + A.ver) && s.keys.includes('exersez-pack-ro-' + B.ver), 'old pack kept until the new one takes over');
    assert.strictEqual(await p.inputValue('#conjtbl input'), 'o să f', 'typed input kept');
    // the old version still serves its own pack to the open app (a look-up loads A's dict, not B's)
    assert.strictEqual(await p.evaluate(async () => (await fetch('lang/ro/pack.js')).text().then(t => t.trim().slice(-20))), "window.PACKMARK='A';");
    await p.screenshot({ path: `${OUT}/update-toast-${scheme}.png` });
    // Reload → B
    await Promise.all([p.waitForNavigation(), p.click('#toast button')]); await p.waitForFunction(() => document.querySelector('nav'));
    await until(p, v => caches.keys().then(ks => !ks.includes('exersez-pack-ro-' + v)), A.ver, 'old pack pruned');
    s = await state(p); console.log(scheme, 'after reload', JSON.stringify(s));
    assert.deepStrictEqual([s.build, s.pack, s.mark], ['B', 'B', 'kept']);
    assert.strictEqual(s.keys.filter(k => k.startsWith('exersez-shell-')).length, 1);

    // 5. Another deploy, the app closed and opened again: D arrives on the next launch; offline afterwards too.
    cur = D.site; await update(p); await until(p, () => navigator.serviceWorker.getRegistration().then(r => !!r.waiting), null, 'D waiting');
    await p.close(); await new Promise(r => setTimeout(r, 500));
    p = await open(); s = await state(p); console.log(scheme, 'next launch', JSON.stringify(s));
    if (s.build !== 'D') { await p.reload(); await p.waitForFunction(() => document.querySelector('nav')); s = await state(p) }   // the controller swaps as the last client goes; the first page may still be the old one
    assert.deepStrictEqual([s.build, s.pack, s.mark], ['D', 'D', 'kept']);
    offline = true; await p.reload(); await p.waitForFunction(() => document.querySelector('nav'));
    s = await state(p); assert.deepStrictEqual([s.build, s.pack], ['D', 'D']);
    assert.ok((await p.evaluate(async () => { await loadDict(); return dictFind('fetei').length })) > 0);
    offline = false;
    await ctx.close();
  }
  await b.close(); server.closeAllConnections(); server.close();
  console.log('errors', errs);
})().catch(e => { console.error(e); process.exit(1) });
