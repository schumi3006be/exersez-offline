// Item 29 (docs/specs/other-languages.md): About page, opened from Appearance, back returns; shows the pack's credits,
// the licences and the privacy text for ro and it; a pack without credits fails check-pack; the Level row sets P.level.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium, APP, OUT } = require('./helpers');
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const lang of ['ro', 'it']) for (const dark of [false, true]) {
    const p = await b.newPage({ viewport: { width: 360, height: 740 }, colorScheme: dark ? 'dark' : 'light' });
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(() => { window.claude = { use: async () => null } });
    await p.goto(APP + '?lang=' + lang); await p.waitForTimeout(300);
    // Level row in Appearance
    await p.click('[data-act="appearance"]'); await p.click('.lvlseg [data-l="B1"]');
    const lv = await p.evaluate(() => ({ level: P.level, story: P.storyLevel, sheet: !!document.querySelector('#wordSheet .lvlseg'), pressed: document.querySelector('.lvlseg [aria-pressed=true]').dataset.l }));
    if (JSON.stringify(lv) !== '{"level":"B1","story":"B1","sheet":true,"pressed":"B1"}') errs.push(lang + ' level row: ' + JSON.stringify(lv));
    if (!dark) await p.screenshot({ path: path.join(OUT, `about-level-${lang}.png`) });
    else if (lang === 'ro') await p.screenshot({ path: path.join(OUT, 'about-level-dark.png') });
    // About from Appearance, then back
    await p.click('[data-act="aboutOpen"]'); await p.waitForTimeout(200);
    const t = await p.evaluate(() => ({ view, depth: depthOf(view), text: document.querySelector('.about').innerText, links: [...document.querySelectorAll('.about a')].map(a => a.href) }));
    console.log(lang, dark ? 'dark' : 'light', t.view, t.depth, t.links.length, 'links');
    if (t.view !== 'about' || t.depth !== 2) errs.push(lang + ' about not opened: ' + t.view);
    for (const re of [/never uploaded/, /Move your progress/, /phone's own voices/, /Wiktionary contributors/, /FrequencyWords/, /CC BY-SA 4\.0/, /MIT/, new RegExp(lang === 'ro' ? 'Romanian pack' : 'Italian pack')])
      if (!re.test(t.text)) errs.push(lang + ' about lacks ' + re);
    if (!t.links.some(h => /kaikki\.org/.test(h)) || !t.links.some(h => /LICENSE\.txt$/.test(h))) errs.push(lang + ' about links: ' + t.links);
    await p.screenshot({ path: path.join(OUT, `about-${lang}-${dark ? 'dark' : 'light'}.png`), fullPage: true });
    await p.goBack(); await p.waitForTimeout(300);
    const back = await p.evaluate(() => view); if (back !== 'progress') errs.push(lang + ' back went to ' + back);
    await p.close();
  }
  await b.close();
  // A pack without credits is caught by check-pack.
  const src = fs.readFileSync(path.join(__dirname, '../app/lang/ro/pack.js'), 'utf8'), bad = path.join(OUT, 'pack-no-credits.js');
  fs.writeFileSync(bad, src.replace(/\n  credits:\[[\s\S]*?\}\],\n/, '\n'));
  let out = ''; try { execFileSync('node', [path.join(__dirname, '../scripts/check-pack.js'), '--lang', 'ro', '--pack', bad], { encoding: 'utf8', env: process.env, stdio: 'pipe' }); errs.push('check-pack passed a pack without credits') }
  catch (e) { out = String(e.stdout) + e.stderr; if (!/LANG\.credits/.test(out)) errs.push('check-pack failed for another reason: ' + out.slice(0, 300)) }
  console.log('errors', errs);
})();
