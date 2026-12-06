// Offline edition, step 4: the exercise bank (data/bank.js). Grammar, contrast, vocabulary and daily sessions draw
// from it without an AI, least recently seen first; slots that want a dictation or word tiles get one built from it.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  for(const scheme of ['light','dark']){
    const ctx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{   // a Romanian voice, so dictation slots are offered
      const V=[{name:'Test română',lang:'ro-RO',localService:true}];
      Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,getVoices:()=>V,onvoiceschanged:null,speak(){},cancel(){}}});
      window.SpeechSynthesisUtterance=function(t){this.text=t};
    });
    await p.goto(APP); await p.waitForTimeout(300);

    // The bank loads and covers every rule; every exercise survives the app's own validation.
    const info=await p.evaluate(async()=>{ await loadBank();
      const thin=Object.keys(RULES).filter(k=>(BANK.by[k]||[]).length<12);
      const mcOk=BANK.all.filter(x=>x.type==='mc').every(x=>x.options.includes(x.answers[0]));
      const gapOk=BANK.all.filter(x=>x.type==='gap').every(x=>x.prompt.split('___').length===2&&x.ro===x.prompt.replace('___',x.answers[0]));
      return {n:BANK.all.length, raw:window.RO_BANK.length, thin, mcOk, gapOk, ids:new Set(BANK.all.map(x=>x.bid)).size} });
    console.log(scheme,'bank',JSON.stringify(info));
    assert.ok(info.n>=1300); assert.strictEqual(info.n,info.raw); assert.deepStrictEqual(info.thin,[]);
    assert.ok(info.mcOk&&info.gapOk); assert.strictEqual(info.ids,info.n);

    // Type conversions: a translation with distractors becomes word tiles, any sentence with English a dictation.
    const conv=await p.evaluate(()=>{ const tr=BANK.all.find(x=>x.type==='translate'&&x.x); const t=bankAs(tr,'tiles'); const l=bankAs(BANK.all.find(x=>x.type==='gap'),'listen');
      return {tiles:t.type, hasX:tr.x.every(d=>t.tiles.includes(d)), ans:t.answers.length>0&&t.answers.includes(tr.ro), valid:!!validGrammar(JSON.parse(JSON.stringify(t))), listen:l.type, lro:l.answers[0]===l.ro, lvalid:!!validGrammar(l)} });
    console.log(scheme,'convert',JSON.stringify(conv));
    assert.deepStrictEqual(conv,{tiles:'tiles',hasX:true,ans:true,valid:true,listen:'listen',lro:true,lvalid:true});

    // A grammar session on one topic: ten exercises from the bank, no repeats, all on that topic's rules.
    const g=await p.evaluate(async()=>{ P.bankSeen={}; startSession({kind:'grammar', topics:['pp']}); await new Promise(r=>setTimeout(r,300));
      const ro=S.items.map(x=>x.ro);
      return {n:S.items.length, bank:S.items.every(x=>x.bid), topic:S.items.every(x=>x.rules.some(k=>RULES[k].t==='pp')), uniq:new Set(ro).size, types:[...new Set(S.items.map(x=>x.type))].sort(), seen:Object.keys(P.bankSeen).length, bids:S.items.map(x=>x.bid)} });
    console.log(scheme,'grammar',JSON.stringify({n:g.n,bank:g.bank,topic:g.topic,uniq:g.uniq,types:g.types,seen:g.seen}));
    assert.strictEqual(g.n,10); assert.ok(g.bank&&g.topic); assert.strictEqual(g.uniq,10); assert.ok(g.types.length>=3); assert.strictEqual(g.seen,10);
    await p.screenshot({path:`${OUT}/bank-grammar-${scheme}.png`});

    // The same session again prefers exercises not seen yet.
    const again=await p.evaluate(async(first)=>{ startSession({kind:'grammar', topics:['pp'], rules:['pp-nom','pp-acc-clitic','pp-acc-strong','pp-dat-clitic','pp-dat-strong']}); await new Promise(r=>setTimeout(r,200));
      return {n:S.items.length, repeat:S.items.filter(x=>first.includes(x.bid)).length, only:S.items.every(x=>x.rules.some(k=>['pp-nom','pp-acc-clitic','pp-acc-strong','pp-dat-clitic','pp-dat-strong'].includes(k)))} },g.bids);
    console.log(scheme,'again',JSON.stringify(again));
    assert.strictEqual(again.n,10); assert.ok(again.only); assert.ok(again.repeat<=4,'mostly new exercises');

    // One rule asked for: only that rule, as many as there are (up to ten).
    const one=await p.evaluate(async()=>{ startSession({kind:'grammar', rules:['case-gd-f']}); await new Promise(r=>setTimeout(r,200));
      return {n:S.items.length, all:S.items.every(x=>x.rules.includes('case-gd-f')), have:BANK.by['case-gd-f'].length} });
    console.log(scheme,'one rule',JSON.stringify(one));
    assert.ok(one.all); assert.strictEqual(one.n,Math.min(10,one.have));

    // A contrast set: both sides, every exercise marked with the contrast.
    const con=await p.evaluate(async()=>{ const c=contrastById('pc-imperf'); startSession({rules:c.rules.slice(), contrast:c.id, back:'contrasts', title:c.label}); await new Promise(r=>setTimeout(r,200));
      return {n:S.items.length, marked:S.items.every(x=>x.contrast==='pc-imperf'), sides:[...new Set(S.items.flatMap(x=>x.rules))].sort()} });
    console.log(scheme,'contrast',JSON.stringify(con));
    assert.ok(con.n>=8); assert.ok(con.marked); assert.deepStrictEqual(con.sides,['past-imperf','past-pc']);

    // Answering a bank gap exercise through the screen: right answer → right.
    const gi=await p.evaluate(async()=>{ startSession({kind:'grammar', rules:['neg-niciun']}); await new Promise(r=>setTimeout(r,200));
      const i=S.items.findIndex(x=>x.type==='gap'); S.idx=i; S.renderedIdx=-1; render(); return {i, ans:S.items[i].answers[0]} });
    await p.fill('#ans',gi.ans); await p.click('[data-act="check"]'); await p.waitForTimeout(200);
    assert.strictEqual(await p.evaluate(i=>S.results[i],gi.i),true);

    // Vocabulary from the noun tables: a theme, its words, meaning and word exercises; due words come first.
    const v=await p.evaluate(async()=>{ P.words['pâine']={en:'bread',theme:'food',seen:1,correct:0,s:1,d:5,last:Date.now()-5*86400000,due:Date.now()-86400000,box:0};
      startSession({kind:'vocab', theme:'food'}); await new Promise(r=>setTimeout(r,200));
      return {n:S.items.length, words:S.items.every(x=>x.words&&x.words.length), theme:S.items.filter(x=>x.theme==='food').length, types:[...new Set(S.items.map(x=>x.type))].sort(),
        first:S.items[0].words[0].ro, mcOk:S.items.filter(x=>x.type==='mc').every(x=>x.options.length===4&&x.options.includes(x.answers[0]))} });
    console.log(scheme,'vocab',JSON.stringify(v));
    assert.strictEqual(v.n,10); assert.ok(v.words); assert.strictEqual(v.theme,10); assert.deepStrictEqual(v.types,['mc','word']); assert.strictEqual(v.first,'pâine'); assert.ok(v.mcOk);
    await p.screenshot({path:`${OUT}/bank-vocab-${scheme}.png`});

    // The daily set: every slot filled at once, grammar from the bank, a dictation (audio on), words from the tables.
    const d=await p.evaluate(async()=>{ S=null; P.audio=true; P.daily=null; ensureDaily(); startDaily(); await new Promise(r=>setTimeout(r,300));
      const D=P.daily;
      return {n:D.plan.length, filled:S.items.every(Boolean), genDone:S.genDone,
        grammar:D.plan.map((s,i)=>s.rules&&!s.nb?S.items[i]:null).filter(Boolean).every(x=>x.bid),
        listen:D.plan.map((s,i)=>s.block==='listen'?S.items[i].type:null).filter(Boolean),
        words:D.plan.map((s,i)=>s.block==='words'?S.items[i]:null).filter(Boolean).every(x=>x.words&&x.words.length),
        labels:D.plan.map(slotLabel).filter(l=>/Mini-text/.test(l)).length,
        saved:D.items.filter(Boolean).length} });
    console.log(scheme,'daily',JSON.stringify(d));
    assert.ok(d.filled&&d.genDone&&d.grammar&&d.words); assert.ok(d.listen.includes('listen')); assert.strictEqual(d.labels,0); assert.strictEqual(d.saved,d.n);
    await p.screenshot({path:`${OUT}/bank-daily-${scheme}.png`});

    // Audio off: the listening slot becomes word tiles.
    const t=await p.evaluate(async()=>{ S=null; P.audio=false; P.daily=null; ensureDaily(); startDaily(); await new Promise(r=>setTimeout(r,300));
      const i=P.daily.plan.findIndex(s=>s.block==='listen'&&s.type!=='reading'&&s.type!=='mc'&&s.type!=='gap');
      return {type:i>=0?S.items[i].type:null, tiles:i>=0?S.items[i].tiles.length:0} });
    console.log(scheme,'audio off',JSON.stringify(t));
    assert.strictEqual(t.type,'tiles'); assert.ok(t.tiles>=4);
    await ctx.close();
  }
  console.log('errors',errs); await b.close();
})();
