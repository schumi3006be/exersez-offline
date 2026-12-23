// Italian cheat sheets (docs/specs/other-languages.md, item 22): every topic has a sheet, German notes only inside
// .de-box / .de-only (hidden when "I also speak German" is off), no "undefined" on the Rules screen.
// Screenshots at 360×740: tests/out/italian-sheet-{art,past,subj}-{light,dark}-{de,plain}.png.
const { chromium, APP, OUT } = require('./helpers');
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const look of ['light', 'dark']) for (const de of [false, true]) {
    const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2 })).newPage(); p.on('pageerror', e => errs.push(look + ': ' + e.message));
    await p.addInitScript(l => { window.claude = { use: async () => null }; try { localStorage.setItem('exersez-appearance', l) } catch (e) {} }, look);
    await p.goto(APP + '?lang=it'); await p.waitForTimeout(300);
    const out = await p.evaluate(de => {
      P.german = de; view = 'rules'; render(); document.querySelectorAll('details.sheet').forEach(d => d.open = true);
      const r = { lang: LANG.code, missing: [], leak: [], hidden: [], undef: document.body.innerText.includes('undefined') };
      TOPICS.forEach(t => {
        const s = document.getElementById('sheet-' + t.id), body = s && s.querySelector('.sheetbody');
        const plain = body && body.cloneNode(true); if (plain) plain.querySelectorAll('.de-box,.de-only').forEach(e => e.remove());
        if (!plain || plain.textContent.replace(/Practise.*$/s, '').trim().length < 200) r.missing.push(t.id);
        else if (/German|Deutsch/.test(plain.textContent)) r.leak.push(t.id);   // German notes outside their boxes
        if (body && !body.querySelector('.de-box,.de-only')) r.hidden.push(t.id + ' (no German note)');
        if (body) [...body.querySelectorAll('.de-box,.de-only')].forEach(e => { if ((e.offsetParent !== null || [...e.children].some(c => c.offsetParent !== null)) !== de) r.hidden.push(t.id + (de ? ' hidden' : ' shown')) });
      });
      return r;
    }, de);
    const tag = `${look}${de ? ' german' : ''}`;
    console.log(tag, 'missing', out.missing.length, 'leak', out.leak.length, 'visibility', out.hidden.length, 'undefined', out.undef);
    if (out.lang !== 'it') errs.push(tag + ': not the Italian pack');
    if (out.missing.length) errs.push(tag + ': no sheet ' + out.missing.join());
    if (out.leak.length) errs.push(tag + ': German outside a German note ' + out.leak.join());
    if (out.hidden.length) errs.push(tag + ': ' + out.hidden.join());
    if (out.undef) errs.push(tag + ': "undefined" on the Rules screen');
    for (const t of ['art', 'past', 'subj']) {
      await p.evaluate(t => { document.querySelectorAll('details.sheet').forEach(d => d.open = d.id === 'sheet-' + t); document.getElementById('sheet-' + t).scrollIntoView(); window.scrollBy(0, -90) }, t);
      await p.screenshot({ path: `${OUT}/italian-sheet-${t}-${look}-${de ? 'de' : 'plain'}.png` });
    }
  }
  await b.close();
  console.log('errors', JSON.stringify(errs)); if (errs.length) process.exit(1);
})().catch(e => { console.error(e); process.exit(1); });
