// FSRS scheduling and contrast sets (roadmap item 6): the FSRS maths, second try keeps memory, Leitner migration,
// target retention, the Progress page memory card, and contrast pairs in the daily set and their own sessions.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
const near=(a,b,eps=0.02)=>Math.abs(a-b)<=eps;
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const run=async(scheme)=>{
    const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{
      window.__prompts=[]; window.__lines='';
      const s=async(prompt,opts)=>{ __prompts.push(prompt); if(opts&&opts.onText)opts.onText({delta:__lines}); return __lines };
      s.json=async()=>null; window.claude={use:async n=>n==='sample'?s:null};
    });
    await p.goto(APP); await p.waitForTimeout(300);
    await p.evaluate(()=>{P.audio=false});

    // 1. FSRS maths (FSRS-5 default weights).
    const m=await p.evaluate(()=>{
      const D=86400000, t0=Date.now(), o={}; fsrsStep(o,3,t0); const first={s:o.s,d:o.d,days:(o.due-t0)/D,box:o.box};
      const t1=t0+3*D; fsrsStep(o,3,t1); const second={s:o.s,days:(o.due-t1)/D};
      const t2=t1+40*D; const before=o.s; fsrsStep(o,1,t2); const lapse={s:o.s,before};
      const n={}; fsrsStep(n,1,t0); const again={s:n.s,mins:(n.due-t0)/60000};
      const r90=fInterval(10,.9), r95=fInterval(10,.95);
      return {first,second,lapse,again,r90,r95};
    });
    console.log(scheme,'fsrs',JSON.stringify(m));
    assert.ok(near(m.first.s,3.173)&&near(m.first.days,3.173)&&m.first.box===2);
    assert.ok(m.second.s>m.first.s*2,'a Good review after 3 days more than doubles stability');
    assert.ok(m.lapse.s<m.lapse.before/2,'a lapse cuts stability');
    assert.ok(near(m.again.s,0.40255)&&m.again.mins>500,'wrong on a new item: back in about 10 hours');
    assert.ok(near(m.r90,10,0.01)&&m.r95<5.5&&m.r95>4.5);

    // 2. Right on the second try keeps the memory; 3. Leitner → FSRS migration.
    const h=await p.evaluate(()=>{
      const k='past-pc'; P.rules[k]={seen:4,correct:3,box:2,due:0,last:Date.now()-5*86400000,s:4,d:5};
      record({type:'gap',rules:[k]},true,true); const held={s:P.rules[k].s,d:P.rules[k].d,seen:P.rules[k].seen};
      const q=normalize({v:3,rules:{'past-imperf':{seen:10,correct:8,box:3,due:12345,last:999}},words:{'casă':{seen:2,correct:1,box:1,due:5,last:4},'nou':{seen:0,correct:0,box:0,due:7,last:0}}});
      return {held, mig:q.rules['past-imperf'], w:q.words['casă'], fresh:q.words['nou'].s, v:q.v, ret:q.retention};
    });
    assert.deepStrictEqual(h.held,{s:4,d:5,seen:5});
    assert.ok(h.mig.s===7&&near(h.mig.d,4.6)&&h.mig.due===12345&&h.mig.last===999);
    assert.ok(h.w.s===1.2&&h.fresh===undefined&&h.v===4&&h.ret===.9);

    // 4. Sample memory for the Progress page.
    await p.evaluate(()=>{
      const D=86400000, now=Date.now(); P.rules={}; P.words={};
      const keys=Object.keys(RULES); keys.slice(0,24).forEach((k,i)=>{const s=[.6,2,5,12,30][i%5], last=now-((i*37)%11)*D; P.rules[k]={seen:4+i%7,correct:3+i%4,s,d:5,last,due:last+Math.round(fInterval(s)*D),box:boxOf(s)}});
      ['casă','fereastră','a închiria','chiria','bunica','gară','a ninge','socru','rețetă','mere','pâine'].forEach((w,i)=>{const s=[.4,1.5,3,8,20][i%5], last=now-((i*5)%9)*D; P.words[w]={en:['house','window','to rent','the rent','grandma','station','to snow','father-in-law','prescription','apples','bread'][i],seen:2,correct:1,s,d:6,last,due:last+Math.round(fInterval(s)*D),box:boxOf(s)}});
      P.rules['past-pc']=Object.assign(P.rules['past-pc']||{},{seen:6,correct:5}); P.rules['past-imperf']={seen:5,correct:4,s:6,d:5,last:now-D,due:now+5*D,box:2};
      view='progress'; render();
    });
    const pg=await p.evaluate(()=>({days:document.querySelectorAll('.fcday').length, risk:document.querySelectorAll('ul.risk li').length, recall:document.querySelectorAll('.recall').length,
      ret:[...document.querySelectorAll('[data-act="retention"]')].map(x=>x.innerText.replace(/\s+/g,' ')), total:forecast().reduce((n,d)=>n+d.w+d.r,0)}));
    console.log(scheme,'progress',JSON.stringify(pg));
    assert.strictEqual(pg.days,7); assert.ok(pg.risk>=3&&pg.risk<=6); assert.ok(pg.recall>=1); assert.ok(pg.total>0);
    await p.evaluate(()=>document.querySelector('.memory').scrollIntoView({block:'start'})); await p.evaluate(()=>window.scrollBy(0,-70));
    await p.click('.fcday[data-i="2"]'); assert.ok(/: /.test(await p.textContent('#fcCap')));
    await p.waitForTimeout(100); await p.screenshot({path:`${OUT}/memory-${scheme}.png`});
    await p.evaluate(()=>window.scrollBy(0,420)); await p.waitForTimeout(80); await p.screenshot({path:`${OUT}/memory-2-${scheme}.png`});
    const r95=await p.evaluate(()=>{const o=P.rules['past-imperf'], before=o.due; setRetention(.95); return {after:o.due, before, ret:retention()}});
    assert.ok(r95.after<r95.before&&r95.ret===.95);
    await p.evaluate(()=>setRetention(.9));
    // At-risk rules start a session on exactly those rules.
    const riskRules=await p.evaluate(()=>atRisk(6).filter(x=>x.kind==='rule').map(x=>x.k));
    if(riskRules.length){ await p.evaluate(()=>{view='progress'; render()}); await p.click('[data-act="riskRules"]'); assert.deepStrictEqual(await p.evaluate(()=>S.opts.rules),riskRules); await p.evaluate(()=>{S=null}) }

    // 5. Contrast pairs: ready once both sides are learned; then a 2-slot block in the daily set, same length.
    const plan=await p.evaluate(()=>{
      P.mistakes=[]; P.talkQueue=[]; const ready=CONTRASTS.filter(contrastReady).map(c=>c.id);
      P.daily=null; const D=ensureDaily(); const con=D.plan.filter(s=>s.block==='contrast');
      return {ready, n:D.plan.length, con:con.map(s=>[s.type,s.contrast]), grammar:D.plan.filter(s=>s.block==='grammar').length, labels:con.map(slotLabel),
        prompt:dailyPrompt(D,D.plan.map((_,i)=>i)).includes('CONTRAST SET: Perfect compus vs imperfect'), nos:blockScores(D).map(x=>x.b+':'+blockNo(D,x.b))};
    });
    console.log(scheme,'daily',JSON.stringify(plan));
    assert.ok(plan.ready.includes('pc-imperf'));
    assert.deepStrictEqual(plan.con,[['mc','pc-imperf'],['gap','pc-imperf']]); assert.strictEqual(plan.grammar,3); assert.strictEqual(plan.n,17);
    assert.strictEqual(plan.labels[0],'Contrast: Perfect compus vs imperfect'); assert.ok(plan.prompt);
    assert.strictEqual(plan.nos[2],'contrast:3');
    await p.evaluate(()=>{view='daily'; render()}); await p.waitForTimeout(100); await p.screenshot({path:`${OUT}/contrast-daily-${scheme}.png`});

    // 6. Contrasts screen and a contrast session: items keep only the rule they use, results count for the pair.
    await p.evaluate(()=>{view='practice'; render()});
    await p.click('[data-act="tab"][data-v="contrasts"]'); await p.waitForTimeout(60);
    await p.screenshot({path:`${OUT}/contrasts-${scheme}.png`});
    assert.ok(await p.evaluate(()=>document.querySelector('[data-c="pc-imperf"] .pill')!==null));
    await p.evaluate(()=>{ __lines=[
      {type:'gap',rules:['past-imperf','pres-irregular'],instruction:'Fill in the gap.',prompt:'Când eram mic, ___ în fiecare vară la bunici.',en:'When I was little, I went to my grandparents every summer.',ro:'Când eram mic, mergeam în fiecare vară la bunici.',answers:['mergeam'],hint:'a merge (eu)',explain:'A habit in the past: imperfect.'},
      {type:'gap',rules:['past-pc'],instruction:'Fill in the gap.',prompt:'Ieri ___ la bunici.',en:'Yesterday I went to my grandparents.',ro:'Ieri am mers la bunici.',answers:['am mers'],hint:'a merge (eu)',explain:'One finished event: perfect compus.'}
    ].map(x=>JSON.stringify(x)).join('\n')+'\n' });
    await p.click('[data-act="contrastGo"][data-c="pc-imperf"]'); await p.waitForTimeout(150);
    const cs=await p.evaluate(()=>({rules:S.items.slice(0,2).map(x=>x.rules), con:S.items.slice(0,2).map(x=>x.contrast), back:sessionBack(), prompt:__prompts[__prompts.length-1].includes('CONTRAST SET: Perfect compus vs imperfect')}));
    assert.deepStrictEqual(cs,{rules:[['past-imperf'],['past-pc']], con:['pc-imperf','pc-imperf'], back:'contrasts', prompt:true});
    await p.fill('#ans','mergeam'); await p.click('[data-act="check"]'); await p.waitForTimeout(60);
    await p.screenshot({path:`${OUT}/contrast-session-${scheme}.png`});
    assert.deepStrictEqual(await p.evaluate(()=>[P.contrasts['pc-imperf'].seen,P.contrasts['pc-imperf'].correct]),[1,1]);
    await p.close();
  };
  await run('light'); await run('dark');
  console.log('errors',errs); await b.close();
})();
