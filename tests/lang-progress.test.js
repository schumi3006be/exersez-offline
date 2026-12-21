// Progress per language (D5): Romanian keeps exersez-progress-v1 and opens unchanged; another language code uses
// its own key; export carries lang; old files count as Romanian; another language's file is refused.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const ctx=await b.newContext({viewport:{width:360,height:740}});
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}});

  // Romanian progress as saved by the app before this change, put straight into its old key.
  await p.goto(APP); await p.waitForTimeout(300);
  const saved=await p.evaluate(()=>{P.answered=42; P.correct=30; P.days=['2026-12-19','2026-12-20']; P.weekGoal=4;
    P.words['casă']={en:'house',seen:3,correct:2,box:2,due:1797867007743,last:1797000000000,s:3.2,d:5.6}; P.rules['art-def']={seen:5,correct:4,box:3,due:1797867007743,last:1797000000000,s:7,d:4.6}; save();
    return localStorage.getItem('exersez-progress-v1')});
  await p.evaluate(()=>localStorage.clear());
  await p.evaluate(s=>localStorage.setItem('exersez-progress-v1',s),saved);
  await p.reload(); await p.waitForTimeout(300);
  const back=await p.evaluate(()=>{const strip=o=>{const c=JSON.parse(JSON.stringify(o)); delete c.daily; delete c.updatedAt; return JSON.stringify(c)};
    return {same:strip(P)===strip(JSON.parse(localStorage.getItem('exersez-progress-v1'))), opened:strip(P), keys:Object.keys(localStorage).sort(), shared:JSON.parse(localStorage.getItem('exersez-shared-v1'))}});
  const strip=s=>{const c=JSON.parse(s); delete c.daily; delete c.updatedAt; return JSON.stringify(c)};
  assert.strictEqual(back.opened,strip(saved),'Romanian progress opens unchanged');
  assert.ok(back.same); assert.deepStrictEqual(back.shared,{lang:'ro',ok:'ro'});
  assert.ok(!back.keys.some(k=>/^exersez-progress-.+-v1$/.test(k)),'no other language key: '+back.keys);
  console.log('romanian unchanged', back.keys.join(','));

  // Export has lang; an old file (no lang) and a bare progress object load as Romanian.
  const exp=await p.evaluate(()=>JSON.parse(exportText()));
  assert.strictEqual(exp.lang,'ro'); assert.strictEqual(exp.progress.answered,42);
  const old=JSON.stringify({app:'exersez',format:1,exportedAt:'2026-11-01',progress:{...exp.progress,answered:7}});
  assert.strictEqual(await p.evaluate(t=>parseImport(t).answered,old),7);
  assert.strictEqual(await p.evaluate(t=>parseImport(t).answered,JSON.stringify(exp.progress)),42);

  // Another language's file is refused through the UI, with a clear message; nothing changes.
  const it=JSON.stringify({...exp,lang:'it',progress:{...exp.progress,answered:99}});
  await p.evaluate(()=>{view='progress'; render()});
  await p.click('[data-act="xferPaste"]'); await p.fill('#xferIn',it); await p.click('[data-act="xferPasteGo"]');
  const msg=await p.textContent('#xferBox');
  assert.ok(msg.includes('Italian progress') && msg.includes('Nothing was changed'),msg);
  assert.strictEqual(await p.evaluate(()=>P.answered),42);
  assert.strictEqual(await p.locator('[data-act="xferYes"]').count(),0);
  await p.locator('#xferBox').scrollIntoViewIfNeeded(); await p.screenshot({path:OUT+'/lang-import-refused.png'});
  console.log('other language refused');

  // A temporary other language code reads and writes its own key; Romanian's stays as it was.
  const other=await p.evaluate(t=>{const roBefore=localStorage.getItem('exersez-progress-v1');
    LANG.code='it'; P=loadProgress(); const fresh=P.answered;
    P.answered=5; save();
    const r={fresh, it:JSON.parse(localStorage.getItem('exersez-progress-it-v1')).answered, roSame:localStorage.getItem('exersez-progress-v1')===roBefore,
      exp:JSON.parse(exportText()).lang, name:exportName(), itImport:parseImport(t).answered};
    let roErr=''; try{parseImport(JSON.stringify({app:'exersez',format:1,progress:JSON.parse(roBefore)}))}catch(e){roErr=e.message}
    r.roErr=roErr; LANG.code='ro'; r.roAgain=loadProgress().answered; return r},it);
  console.log('other language', JSON.stringify(other));
  assert.strictEqual(other.fresh,0); assert.strictEqual(other.it,5); assert.ok(other.roSame);
  assert.strictEqual(other.exp,'it'); assert.ok(/^exersez-progress-it-\d{4}/.test(other.name));
  assert.strictEqual(other.itImport,99); assert.ok(/Romanian progress/.test(other.roErr)); assert.strictEqual(other.roAgain,42);

  console.log('errors',errs); assert.deepStrictEqual(errs,[]); await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
