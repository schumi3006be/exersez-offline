// Weekly goal on Today (finished sets this week, never a missed-day message) and the effort tiers of the daily set:
// Tired (review only), Standard, Deep (plus a short text graded with minimal edits; its errors go to the notebook).
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const open=async(opts)=>{
    const ctx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:1,...opts});
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{window.__q=[]; window.__prompts=[]; const s=async()=>''; s.json=async(pr)=>{window.__prompts.push(pr); return window.__q.shift()}; window.claude={use:async n=>n==='sample'?s:null}});
    await p.goto(APP); await p.waitForTimeout(300); await p.evaluate(()=>{P.audio=false});
    return p;
  };
  for(const scheme of ['light','dark']){
    const p=await open({colorScheme:scheme});
    // Weekly goal: finished sets this week count; partial and frozen days don't.
    const wk=await p.evaluate(()=>{
      const keys=weekKeys(0), today=todayKey(), ti=keys.indexOf(today);
      for(const k in P.dailyLog)delete P.dailyLog[k];
      // two finished days before today in this week (where the week allows), one partial, one frozen
      const before=keys.slice(0,ti);
      before.slice(0,2).forEach(k=>P.dailyLog[k]={s:8,t:10});
      if(before[2])P.dailyLog[before[2]]={s:2,t:3,partial:true};
      if(before[3])P.dailyLog[before[3]]={frozen:true};
      // last week: goal reached (5 finished days)
      weekKeys(1).slice(0,5).forEach(k=>P.dailyLog[k]={s:9,t:10});
      P.weekGoal=5; view='daily'; render();
      return {mon:new Date(keys[0]+'T12:00').getDay(), n:weekCount(0), exp:Math.min(2,before.length), row:weeksInRow(), card:document.querySelector('.weekcard').innerText.replace(/\s+/g,' '), on:document.querySelectorAll('.wdots .on').length, today:document.querySelectorAll('.wdots .today').length};
    });
    console.log(scheme,'week',JSON.stringify(wk));
    assert.strictEqual(wk.mon,1,'week starts on Monday');
    assert.strictEqual(wk.n,wk.exp); assert.strictEqual(wk.on,wk.exp); assert.strictEqual(wk.today,1);
    assert.strictEqual(wk.row,1,'last week counts, this week is still open');
    assert.ok(new RegExp(`${wk.exp} of 5 this week`).test(wk.card),wk.card);
    assert.ok(!/miss|lost|broke/i.test(wk.card));
    await p.screenshot({path:`${OUT}/goal-today-${scheme}.png`,fullPage:true});
    // The sheet: change the goal to 3; the history and the card follow.
    await p.click('.weekcard'); await p.waitForTimeout(500);
    await p.click('#wordSheet [data-act="weekGoal"][data-g="3"]');
    const sh=await p.evaluate(()=>({g:P.weekGoal, pressed:document.querySelector('#wordSheet [aria-pressed="true"]').textContent, rows:document.querySelectorAll('.weekhist > div').length, txt:document.querySelector('#wordSheet').innerText.replace(/\s+/g,' ')}));
    assert.deepStrictEqual([sh.g,sh.pressed,sh.rows],[3,'3',4]);
    assert.ok(/don't count here/.test(sh.txt));
    await p.screenshot({path:`${OUT}/goal-sheet-${scheme}.png`});
    await p.click('#wordSheet [data-act="closeSheet"]');
    // Goal reached → no counting down.
    await p.evaluate(()=>{const k=weekKeys(0); k.slice(0,3).forEach(x=>P.dailyLog[x]={s:10,t:10}); render()});
    assert.ok(/Goal reached/.test(await p.evaluate(()=>document.querySelector('.weekcard').innerText)));

    // Tiers: switch before starting; tired = 5 review slots; deep = standard + a writing slot.
    await p.evaluate(()=>{P.daily=null; P.talkQueue=[]; render()});
    const std=await p.evaluate(()=>P.daily.plan.length);
    await p.click('[data-act="dailyTier"][data-t="tired"]');
    const tired=await p.evaluate(()=>({tier:P.daily.tier, n:P.daily.plan.length, blocks:[...new Set(P.daily.plan.map(s=>s.block))], line:document.querySelector('.hero-line').textContent}));
    console.log(scheme,'tired',JSON.stringify(tired));
    assert.strictEqual(tired.tier,'tired'); assert.strictEqual(tired.n,5);
    assert.ok(tired.blocks.every(b=>['warmup','words','nouns'].includes(b)),tired.blocks.join());
    assert.ok(/about 3 minutes/.test(tired.line));
    await p.screenshot({path:`${OUT}/tiers-tired-${scheme}.png`});
    await p.click('[data-act="dailyTier"][data-t="deep"]');
    const deep=await p.evaluate(()=>({n:P.daily.plan.length, last:P.daily.plan[P.daily.plan.length-1], bar:document.querySelectorAll('.blockbar > div').length}));
    assert.strictEqual(deep.n,std+1); assert.strictEqual(deep.last.block,'write'); assert.ok(typeof deep.last.write==='number');
    await p.screenshot({path:`${OUT}/tiers-deep-${scheme}.png`});
    // Talk errors already taken by the plan go back to the queue when the plan is rebuilt.
    const tq=await p.evaluate(()=>{const m=addMistake({type:'fix',prompt:'Eu merg la piață ieri.',ro:'Eu am mers la piață ieri.',answers:['Eu am mers la piață ieri.'],rules:['past-pc'],src:'talk'},'x');
      P.talkQueue=[{id:m.id,at:Date.now()}]; rebuildDaily('standard'); const a=P.daily.plan.filter(s=>s.talk).length, q1=P.talkQueue.length;
      rebuildDaily('tired'); return {a, q1, b:P.daily.plan.filter(s=>s.talk).length, q2:P.talkQueue.length}});
    assert.deepStrictEqual(tq,{a:1,q1:0,b:1,q2:0});
    // Once an answer is in, the tier is fixed.
    await p.evaluate(()=>{rebuildDaily('deep'); P.daily.results[0]=true; render()});
    assert.strictEqual(await p.evaluate(()=>document.querySelectorAll('[data-act="dailyTier"]').length),0);
    await p.evaluate(()=>{P.daily.results[0]=null; render()});

    // The writing exercise: Claude corrects with minimal edits; submitting counts; errors go to the notebook.
    const wi=await p.evaluate(()=>{const D=P.daily; const i=D.plan.findIndex(s=>s.block==='write'); D.plan.forEach((s,j)=>{if(j!==i){D.results[j]=true}}); render(); return i});
    await p.evaluate(()=>{const i=P.daily.plan.findIndex(s=>s.block==='write'); P.daily.idx=i; startDaily()});
    await p.waitForTimeout(200);
    const shown=await p.evaluate(()=>({type:S.items[S.idx].type, instr:document.querySelector('.instr').textContent, ta:!!document.querySelector('textarea.write'), flag:document.querySelector('#flagrow').innerHTML}));
    assert.deepStrictEqual([shown.type,shown.ta,shown.flag],['write',true,'']);
    await p.screenshot({path:`${OUT}/tiers-write-${scheme}.png`});
    const before=await p.evaluate(()=>({nb:P.mistakes.length, ans:P.answered}));
    await p.fill('#ans','Sâmbătă eu merg la munte cu prietenii. Am mâncat o ciorba buna. Duminică am stat acasă.');
    await p.evaluate(()=>__q.push({corrected:'Sâmbătă am mers la munte cu prietenii. Am mâncat o ciorbă bună. Duminică am stat acasă.',edits:[{from:'eu merg',to:'am mers',cat:'tense-mood',rule:'past-pc',why:'Last weekend is finished: perfect compus.',hint:'When did it happen?'},{from:'ciorba buna',to:'ciorbă bună',cat:'article',rule:'case-indef',why:'After o, no definite article: ciorbă bună.'}],feedback:'Clear and well ordered. Watch the past tense.'}));
    await p.click('[data-act="check"]'); await p.waitForTimeout(300);
    const fb=await p.evaluate(()=>({res:P.daily.results[S.idx], txt:document.querySelector('#fb').innerText.replace(/\s+/g,' '), nb:P.mistakes.slice(-2).map(m=>[m.item.prompt,m.item.ro,m.item.src]), ans:P.answered, prompt:__prompts[__prompts.length-1]}));
    console.log(scheme,'write fb',fb.txt.slice(0,160));
    assert.strictEqual(fb.res,true);
    assert.ok(/2 things to fix/.test(fb.txt)&&/2 sentences saved to your notebook/.test(fb.txt),fb.txt);
    assert.deepStrictEqual(fb.nb,[['Sâmbătă eu merg la munte cu prietenii.','Sâmbătă am mers la munte cu prietenii.','write'],['Am mâncat o ciorba buna.','Am mâncat o ciorbă bună.','write']]);
    assert.strictEqual(fb.ans,before.ans,'a free text does not change the % right');
    assert.ok(/as few changes as possible/.test(fb.prompt)&&/Task: /.test(fb.prompt));
    await p.screenshot({path:`${OUT}/tiers-write-fb-${scheme}.png`,fullPage:true});
    await p.click('[data-act="next"]'); await p.waitForTimeout(300);
    const done=await p.evaluate(()=>({talk:!!document.querySelector('.done-screen [data-v="talk"]'), tier:P.dailyLog[todayKey()].tier, recent:P.writeRecent.length}));
    assert.deepStrictEqual(done,{talk:true,tier:'deep',recent:1});
    await p.screenshot({path:`${OUT}/tiers-done-${scheme}.png`,fullPage:true});
    await p.context().close();
  }
  await b.close();
  console.log('errors',JSON.stringify(errs));
  if(errs.length)process.exit(1);
})().catch(e=>{console.error(e); process.exit(1)});
