// Backlog: shorter feedback on a phone (answer merged into the full sentence, points as a pill, hint/look-up
// buttons gone once answered, chips on one line), vibration on answers, text size and solid bars (per device).
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const run=async(scheme)=>{
    const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{
      window.BUZZ=[]; Object.defineProperty(navigator,'vibrate',{configurable:true,value:x=>{BUZZ.push(x); return true}});
      const s=async()=>''; s.json=async()=>null; window.claude={use:async n=>n==='sample'?s:null};
    });
    await p.goto(APP); await p.waitForTimeout(300);
    await p.evaluate(()=>{P.audio=false});
    const gap={type:'gap',instruction:'Fill in the gap.',prompt:'Culoarea ___ e frumoasă.',ro:'Culoarea casei e frumoasă.',en:'The colour of the house is beautiful.',
      answers:['casei'],rules:['case-gd-f'],hint:'casă, gen.',explain:'Whose colour: genitive, casei.'};
    await p.evaluate(g=>{startSession({items:[g,{...g},{...g}]}); S.genDone=true},gap);

    // Wrong twice: the second verdict shows "You wrote" and the full sentence with the answer marked, no separate "Correct" row.
    await p.fill('#ans','casa'); await p.click('[data-act="check"]'); await p.waitForTimeout(60);
    if(await p.evaluate(()=>!!S.retry)){ await p.fill('#ans','casa'); await p.click('[data-act="check"]'); await p.waitForTimeout(60) }
    const w=await p.evaluate(()=>({fb:$('#fb').innerText.replace(/\s+/g,' '), full:document.querySelector('#fb .full').innerText.replace(/\s+/g,' '),
      rows:document.querySelectorAll('#fb .diff p').length, ins:document.querySelectorAll('#fb .full ins, #fb .full .ins, #fb .full b, #fb .full mark').length,
      hints:[...document.querySelectorAll('#view article.card .hintbtn')].filter(x=>x.offsetParent).length, buzz:BUZZ.slice()}));
    console.log(scheme,'wrong',JSON.stringify(w));
    assert.strictEqual(w.rows,1); assert.ok(/^Correct Culoarea casei e frumoasă\./i.test(w.full),w.full);
    assert.strictEqual((w.fb.split('Whose colour')[0].match(/casei/g)||[]).length,1,'the answer appears once');
    assert.strictEqual(w.hints,0);
    assert.deepStrictEqual(w.buzz,[[35,70,35],[35,70,35]]);   // retry hint + final verdict
    assert.ok(!/I wasn't finished/.test(w.fb),'not offered after the retry');
    await p.screenshot({path:`${OUT}/compact-wrong-${scheme}.png`});

    // Right: verdict with a points pill on the same line.
    await p.click('[data-act="next"]'); await p.waitForTimeout(60);
    await p.fill('#ans','casei'); await p.click('[data-act="check"]'); await p.waitForTimeout(60);
    const r=await p.evaluate(()=>{const v=document.querySelector('#fb .vrow'); return {pill:v.querySelector('.gain')?.innerText||'', full:document.querySelector('#fb .full').innerText.replace(/\s+/g,' '), last:BUZZ[BUZZ.length-1]}});
    console.log(scheme,'right',JSON.stringify(r));
    assert.ok(/^\+\d+/.test(r.pill)); assert.strictEqual(r.full,"Culoarea casei e frumoasă."); assert.strictEqual(r.last,18);
    await p.screenshot({path:`${OUT}/compact-right-${scheme}.png`});

    // Chips stay on one line in the daily set.
    await p.evaluate(()=>{S=null; P.daily=null; ensureDaily(); startDaily()}); await p.waitForTimeout(100);
    const ch=await p.evaluate(()=>{const c=document.querySelector('#view .chips'); return c?{h:c.getBoundingClientRect().height, n:c.children.length}:null});
    if(ch){ console.log(scheme,'chips',JSON.stringify(ch)); assert.ok(ch.h<34,'one line') }
    await p.evaluate(()=>{S=null; view='home'; render()});

    // Appearance: text size, solid bars, vibration switch (per device).
    await p.click('[data-act="appearance"]'); await p.waitForTimeout(80);
    await p.click('[data-act="textSize"][data-s="1.25"]');
    await p.click('[data-act="solidBars"]');
    await p.click('[data-act="buzzToggle"]');
    const ap=await p.evaluate(()=>({fs:getComputedStyle(document.documentElement).fontSize, glass:document.documentElement.dataset.glass,
      blur:getComputedStyle(document.querySelector('header.top')).backdropFilter, ls:[localStorage.getItem('exersez-textsize'),localStorage.getItem('exersez-glass'),localStorage.getItem('exersez-haptics')],
      on:buzzOn()}));
    console.log(scheme,'appearance',JSON.stringify(ap));
    assert.deepStrictEqual([ap.fs,ap.glass,ap.blur,ap.on],['20px','solid','none',false]);
    await p.screenshot({path:`${OUT}/compact-appearance-${scheme}.png`});
    await p.evaluate(()=>{BUZZ.length=0; buzz(true)}); assert.deepStrictEqual(await p.evaluate(()=>BUZZ),[]);
    // Survives a reload.
    await p.reload(); await p.waitForTimeout(300);
    assert.deepStrictEqual(await p.evaluate(()=>[getComputedStyle(document.documentElement).fontSize, document.documentElement.dataset.glass]),['20px','solid']);
    await p.evaluate(()=>{view='practice'; render()}); await p.waitForTimeout(60);
    await p.screenshot({path:`${OUT}/compact-large-${scheme}.png`});
    await p.close();
  };
  await run('light'); await run('dark');
  console.log('errors',errs); await b.close();
})();
