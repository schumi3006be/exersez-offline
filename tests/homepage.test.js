// Homepage to choose the language (docs/specs/other-languages.md, items 34–37) on built site copies.
// Checks: packs.json carries a flag per pack and lists the draft (Italian) as soon without its files; a first visit, on
// the site and in Claude's viewer (stubbed window.claude), shows the homepage with every pack's flag and names; Italian
// is "Coming soon" and can't be tapped (tappable with --drafts); a tap on Romanian opens it; a chosen language and old
// Romanian progress go straight in; ?lang= works; "All languages" in Appearance opens the homepage (also from disk).
// Screenshots at 360×740, light and dark: tests/out/home-{first,sheet,appearance}-{light,dark}.png.
const assert = require('assert'), fs = require('fs'), path = require('path'), http = require('http');
const { execFileSync } = require('child_process');
const { chromium, APP, OUT } = require('./helpers');
const ROOT = path.resolve(__dirname, '..');
const build = (dir, ...a) => { const s = path.join(OUT, dir); execFileSync('node', [path.join(ROOT, 'scripts/build-site.js'), '--out', s, ...a]); return s };
const SITE = build('home-site'), SITED = build('home-site-drafts', '--drafts');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
const serve = site => http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = path.join(site, u.replace(/\/$/, '/index.html'));
  if (!f.startsWith(site) || !fs.existsSync(f)) { r.writeHead(404); return r.end() }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(fs.readFileSync(f));
});
const VIEWER = () => { window.claude = { use: async () => null } };

(async () => {
  // packs.json: every pack has a flag; the draft is listed as soon, without files.
  const list = JSON.parse(fs.readFileSync(path.join(SITE, 'packs.json'), 'utf8')).packs;
  assert.ok(list.length >= 2 && list.every(p => /^<svg [^>]*viewBox/.test(p.flagSvg) && p.name && p.own), 'flag and names per pack');
  const it = list.find(p => p.code === 'it');
  assert.ok(it && it.soon && !it.files && !fs.existsSync(path.join(SITE, 'lang/it')));
  assert.ok(!JSON.parse(fs.readFileSync(path.join(SITED, 'packs.json'), 'utf8')).packs.some(p => p.soon));
  assert.ok(!/"it"/.test(fs.readFileSync(path.join(SITE, 'sw.js'), 'utf8').match(/const PACKS=.*/)[0]), 'no soon pack in the service worker');

  const s1 = serve(SITE), s2 = serve(SITED);
  await new Promise(res => s1.listen(0, '127.0.0.1', res)); await new Promise(res => s2.listen(0, '127.0.0.1', res));
  const URL0 = `http://127.0.0.1:${s1.address().port}/`, URLD = `http://127.0.0.1:${s2.address().port}/`;
  const b = await chromium.launch(), errs = [];
  const page = async (init) => { const p = await (await b.newContext({ viewport: { width: 360, height: 740 } })).newPage();
    p.on('pageerror', e => { if (!/language pack missing/.test(e.message)) errs.push(e.message) }); if (init) await p.addInitScript(init); return p };
  const ready = (p, c) => p.waitForFunction(c => { try { return LANG.code === c && document.querySelector('nav') } catch (e) { return false } }, c);
  const code = p => p.evaluate(() => { try { return LANG.code } catch (e) { return null } });
  const rows = p => p.$$eval('.packscreen .langrow', rs => rs.map(r => ({ text: r.innerText.replace(/\s+/g, ' '), flag: !!r.querySelector('img.flag[src^="data:image/svg+xml"]'),
    off: r.querySelector('[data-act=pickLang]').disabled })));
  const shot = async (p, name) => { await p.waitForTimeout(400); for (const c of ['light', 'dark']) { await p.emulateMedia({ colorScheme: c }); await p.screenshot({ path: path.join(OUT, `home-${name}-${c}.png`) }) } await p.emulateMedia({ colorScheme: 'light' }) };

  // First visit, on the site and in the viewer: the homepage with flags and names; Italian is coming soon.
  for (const init of [null, VIEWER]) {
    const p = await page(init); await p.goto(URL0); await p.waitForSelector('.packscreen .langrow');
    const r = await rows(p); console.log(init ? 'viewer' : 'site', JSON.stringify(r));
    assert.strictEqual(await code(p), null);
    assert.ok(/offline/i.test(await p.textContent('.packscreen')) && /stays on this device/.test(await p.textContent('.packscreen')));
    assert.ok(r.length === list.length && r.every(x => x.flag));
    for (const q of list) assert.ok(r.some(x => x.text.includes(q.own) && x.text.includes(q.name)), q.code);
    assert.deepStrictEqual(r.filter(x => x.off).map(x => /Coming soon/.test(x.text) && /Italiano/.test(x.text)), [true]);
    if (!init) await shot(p, 'first');
    await p.click('[data-act=pickLang][data-c=it]', { force: true }); await p.waitForTimeout(300);
    assert.strictEqual(await code(p), null, 'Italian opened while coming soon');
    await p.click('[data-act=pickLang][data-c=ro]'); await ready(p, 'ro');
    await p.evaluate(() => { P.mark = 'kept'; save() });
    // Chosen language: straight in. "All languages" opens the homepage; Romanian is current; tapping it goes back.
    await p.reload(); await ready(p, 'ro');
    await p.click('header [data-act=appearance]'); await p.waitForSelector('[data-act=homeOpen]');
    if (!init) await shot(p, 'appearance');
    if (!init) { await p.click('[data-act=langOpen]'); await p.waitForSelector('#wordSheet .langrow img.flag'); await shot(p, 'sheet');
      assert.ok(await p.$('#wordSheet .langrow.soon [data-act=pickLang]:disabled')); await p.click('#wordSheet [data-act=closeSheet]'); await p.click('header [data-act=appearance]') }
    await p.click('[data-act=homeOpen]'); await p.waitForSelector('.packscreen .langrow [aria-current]');
    assert.strictEqual(await code(p), null);
    await p.click('[data-act=pickLang][data-c=ro]'); await ready(p, 'ro');
    assert.strictEqual(await p.evaluate(() => P.mark), 'kept');
  }

  // Viewer with old Romanian progress and no saved lang: straight into Romanian, lang saved.
  const o = await page(VIEWER); await o.goto(URL0 + 'packs.json');
  await o.evaluate(() => localStorage.setItem('exersez-progress-v1', JSON.stringify({ mark: 'old' })));
  await o.goto(URL0); await ready(o, 'ro');
  assert.deepStrictEqual(await o.evaluate(() => [P.mark, JSON.parse(localStorage.getItem('exersez-shared-v1')).lang]), ['old', 'ro']);

  // ?lang= still works in the viewer (Italian only on the --drafts site, where it's a normal row).
  const l = await page(VIEWER); await l.goto(URLD + '?lang=it'); await ready(l, 'it');
  const d = await page(VIEWER); await d.goto(URLD); await d.waitForSelector('.packscreen .langrow');
  assert.ok((await rows(d)).every(x => !x.off && !/Coming soon/.test(x.text)));
  await d.click('[data-act=pickLang][data-c=it]'); await ready(d, 'it');

  // From disk (no packs.json): the app's own list, with flags.
  const f = await page(VIEWER); await f.goto(APP); await ready(f, 'ro');
  await f.click('header [data-act=appearance]'); await f.click('[data-act=homeOpen]'); await f.waitForSelector('.packscreen .langrow');
  const fr = await rows(f); console.log('from disk', JSON.stringify(fr));
  assert.ok(fr.length === 2 && fr.every(x => x.flag) && fr.find(x => /Italiano/.test(x.text)).off);

  await b.close(); s1.close(); s2.close();
  console.log('errors', errs);
})().catch(e => { console.error(e); process.exit(1) });
