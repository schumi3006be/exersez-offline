// Progress export/import: save as file, copy as text, paste or load a file in a fresh copy, undo.
const assert = require('assert');
const fs = require('fs');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const open=async(opts={})=>{
    const ctx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:2,acceptDownloads:true,...opts});
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    // Stub runtime: only the `downloads` capability; window.SAVE_FAIL makes the next save reject with that code.
    await p.addInitScript(()=>{window.SAVES=[]; window.claude={use:async n=>n==='downloads'?{save:async r=>{if(window.SAVE_FAIL){const code=window.SAVE_FAIL; window.SAVE_FAIL=null; throw {code,message:code}} window.SAVES.push(r); return {status:'saved'}}}:null}});
    await p.goto(APP); await p.waitForTimeout(300); return p;
  };

  // Source app with some progress.
  const src=await open();
  await p_seed(src);
  await src.evaluate(()=>{view='progress'; render()});
  await src.locator('#xferBox').scrollIntoViewIfNeeded();
  await src.screenshot({path:OUT+'/xfer-progress.png'});

  // Save as file through the downloads capability.
  await src.click('[data-act="xferSave"]'); await src.waitForTimeout(50);
  const sv=await src.evaluate(()=>SAVES[0]);
  const file=OUT+'/'+sv.filename; fs.writeFileSync(file,sv.data);
  const saved=JSON.parse(sv.data);
  assert.ok(/^exersez-progress-\d{4}-\d\d-\d\d\.json$/.test(sv.filename));
  assert.strictEqual(saved.app,'exersez'); assert.strictEqual(saved.format,1);
  assert.strictEqual(saved.progress.answered,42); assert.ok(saved.progress.words['casă']);
  console.log('saved', sv.filename, 'answered', saved.progress.answered);
  // Declined: nothing happens. App can't save files: falls back to selectable text.
  await src.evaluate(()=>{SAVE_FAIL='declined'}); await src.click('[data-act="xferSave"]'); await src.waitForTimeout(50);
  assert.strictEqual(await src.locator('#xferOut').count(),0);
  await src.evaluate(()=>{SAVE_FAIL='host_unavailable'}); await src.click('[data-act="xferSave"]'); await src.waitForTimeout(50);
  assert.strictEqual(JSON.parse(await src.inputValue('#xferOut')).progress.answered,42);
  console.log('host_unavailable fallback:', (await src.textContent('#xferBox')).includes("can't save files"));
  await src.click('[data-act="xferCancel"]');

  // Copy as text when the clipboard is blocked: shows selectable text instead.
  await src.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('blocked'))}})});
  await src.click('[data-act="xferCopy"]'); await src.waitForTimeout(50);
  const copied=await src.inputValue('#xferOut');
  assert.strictEqual(JSON.parse(copied).progress.answered,42);
  console.log('copy fallback shows text:', copied.length, 'chars');

  // Fresh copy: paste the text, confirm.
  const dst=await open({colorScheme:'dark'});
  await dst.evaluate(()=>{P.answered=3; P.words={'masă':{en:'table',seen:1,correct:1,box:1,due:0,last:0}}; save(); view='progress'; render()});
  await dst.click('[data-act="xferPaste"]');
  await dst.fill('#xferIn','not json'); await dst.click('[data-act="xferPasteGo"]');
  console.log('bad text:', (await dst.textContent('#xferBox')).includes("isn't valid"));
  assert.strictEqual(await dst.evaluate(()=>P.answered),3);
  await dst.click('[data-act="xferPaste"]');
  await dst.fill('#xferIn',JSON.stringify({hello:1})); await dst.click('[data-act="xferPasteGo"]');
  assert.ok((await dst.textContent('#xferBox')).includes("doesn't look like Exersez"));
  await dst.click('[data-act="xferPaste"]'); await dst.fill('#xferIn',copied); await dst.click('[data-act="xferPasteGo"]');
  await dst.screenshot({path:OUT+'/xfer-confirm-dark.png'});
  assert.strictEqual(await dst.evaluate(()=>P.answered),3,'nothing changes before confirming');
  await dst.click('[data-act="xferYes"]');
  const after=await dst.evaluate(()=>({answered:P.answered, words:Object.keys(P.words), rule:P.rules['art-def'], stored:JSON.parse(localStorage.getItem('exersez-progress-v1')).answered, fresh:Date.now()-P.updatedAt<5000}));
  console.log('after import', JSON.stringify(after));
  assert.strictEqual(after.answered,42); assert.ok(after.words.includes('casă')); assert.strictEqual(after.rule.box,3);
  assert.strictEqual(after.stored,42); assert.ok(after.fresh,'updatedAt is new so the import wins the sync');

  // Undo brings back what was there, also after a reload.
  await dst.reload(); await dst.waitForTimeout(300); await dst.evaluate(()=>{view='progress'; render()});
  assert.strictEqual(await dst.evaluate(()=>P.answered),42);
  await dst.click('[data-act="xferUndo"]');
  assert.strictEqual(await dst.evaluate(()=>P.answered),3);
  assert.strictEqual(await dst.locator('[data-act="xferUndo"]').count(),0);
  console.log('undo restored answered =', await dst.evaluate(()=>P.answered));

  // Load from file.
  await dst.setInputFiles('#xferFile',file); await dst.waitForTimeout(100);
  await dst.click('[data-act="xferYes"]');
  assert.strictEqual(await dst.evaluate(()=>P.answered),42);
  console.log('file import answered =', await dst.evaluate(()=>P.answered));

  console.log('errors',errs); await b.close();
})().catch(e=>{console.error(e); process.exit(1)});

async function p_seed(p){
  await p.evaluate(()=>{
    P.answered=42; P.correct=35; P.sessions=6;
    P.words['casă']={en:'house',info:'f.',theme:'family',seen:4,correct:3,box:2,due:Date.now()+86400000,last:Date.now()};
    P.rules['art-def']={seen:10,correct:8,box:3,due:Date.now(),last:Date.now()};
    P.dailyLog[todayKey()]={t:5,c:4}; save();
  });
}
