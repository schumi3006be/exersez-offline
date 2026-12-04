// Talk (roadmap item 3): fluency mode hides corrections, "End and summarise" report, top errors to the
// notebook and the next daily set's warm-up.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const open=async(opts={})=>{
    const ctx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:1,...opts});
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{
      window.__q=[]; window.__prompts=[];
      const s=async()=>''; s.json=async prompt=>{ window.__prompts.push(prompt); const r=window.__q.shift(); return typeof r==='function'?r(prompt):r };
      window.claude={use:async n=>n==='sample'?s:null};
    });
    await p.goto(APP); await p.waitForTimeout(300);
    await p.evaluate(()=>{P.audio=false});
    return p;
  };
  const say=async(p,text,reply)=>{ await p.evaluate(r=>__q.push(r),reply); await p.fill('#chatIn',text); await p.click('[data-act="chatSend"]'); await p.waitForTimeout(80) };
  const wrong=(corrected,edits)=>({check:{ok:false,corrected,edits},reply:'Bine.',reply_en:'Good.'});

  const run=async(scheme)=>{
    const p=await open({colorScheme:scheme});
    // Talk page: Fluency is selected by default.
    await p.evaluate(()=>{view='talk'; render()});
    const def=await p.$eval('[data-act="talkMode"][aria-pressed="true"]',x=>x.dataset.m);
    assert.strictEqual(def,'fluency');
    await p.screenshot({path:`${OUT}/talk-page-${scheme}.png`});
    // Today's set was opened but not started.
    await p.evaluate(()=>{ensureDaily(); __q.push({check:null,reply:'Bună seara! Ce doriți?',reply_en:'Good evening!'}); startChat(SCENARIOS.find(s=>s.id==='restaurant'))});
    await p.waitForTimeout(60);
    await say(p,'Vreau o ciorbă și factura, vă rog.',wrong('Aș vrea o ciorbă și nota, vă rog.',[
      {from:'Vreau',to:'Aș vrea',cat:'word',rule:'cond-polite',why:'Aș vrea is the polite way to ask.'},{from:'factura',to:'nota',cat:'word',rule:'ff-en',why:'In a restaurant the bill is nota.'}]));
    // Fluency: no correction shown, nothing in the notebook yet.
    const hidden=await p.evaluate(()=>({corr:document.querySelectorAll('.corr').length, nb:P.mistakes.length, btn:document.querySelector('[data-act="chatEnd"]').textContent}));
    assert.deepStrictEqual(hidden,{corr:0, nb:0, btn:'End and summarise'});
    await say(p,'Aș vrea și o apă minerală.',{check:{ok:true,corrected:'Aș vrea și o apă minerală.',edits:[]},reply:'Plată sau minerală?',reply_en:'Still or sparkling?'});
    await say(p,'Mai vreau o bere.',wrong('Aș mai vrea o bere.',[{from:'Mai vreau',to:'Aș mai vrea',cat:'word',rule:'cond-polite',why:'Polite: aș mai vrea.'}]));
    await say(p,'Cât costă meniul la zi?',wrong('Cât costă meniul zilei?',[{from:'la zi',to:'zilei',cat:'case',rule:'case-gen',why:'"Of the day": genitive, zilei.'}]));
    await say(p,'Am plătit cu cardul ieri si azi.',wrong('Am plătit cu cardul ieri și azi.',[{from:'si',to:'și',cat:'slip',why:''}]));
    await p.screenshot({path:`${OUT}/talk-fluency-${scheme}.png`});
    // Mid-chat switch to accuracy shows the corrections, and back.
    await p.click('[data-act="chatMode"]');
    const shown=await p.evaluate(()=>document.querySelectorAll('.corr').length);
    await p.click('[data-act="chatMode"]');
    assert.ok(shown>=3);
    // End and summarise.
    await p.evaluate(()=>__q.push({well:'You ordered clearly and kept the conversation going.',keep:{ro:'Aș vrea nota, vă rog.',en:'I would like the bill, please.'},next:'Use aș vrea for polite requests.'}));
    await p.click('[data-act="chatEnd"]'); await p.waitForTimeout(120);
    const rep=await p.evaluate(()=>({
      picks:CHAT.report.picks.map(x=>CHAT.turns[x.i].text), n:CHAT.report.picks.map(x=>x.n), where:CHAT.report.where,
      nb:P.mistakes.filter(m=>m.item.src==='talk').map(m=>m.item.prompt), queue:P.talkQueue.length,
      warm:P.daily.plan.filter(s=>s.block==='warmup').map(s=>!!s.talk),
      text:document.querySelector('.report').innerText, corr:document.querySelectorAll('.corr').length}));
    console.log(scheme,'report', JSON.stringify({picks:rep.picks, n:rep.n, where:rep.where, nb:rep.nb.length, queue:rep.queue, warm:rep.warm, corr:rep.corr}));
    // Polite-request group (2 errors) first, then the genitive; the clean message and the slip-only one are not picked.
    assert.deepStrictEqual(rep.picks,['Vreau o ciorbă și factura, vă rog.','Cât costă meniul la zi?','Mai vreau o bere.']);
    assert.strictEqual(rep.where,'today');
    assert.strictEqual(rep.nb.length,3);
    assert.deepStrictEqual(rep.warm,[true,true,true]);   // today's set wasn't started: rebuilt with them as the warm-up
    assert.ok(/Aș vrea nota/.test(rep.text)&&/today's daily set/.test(rep.text));
    assert.ok(rep.corr>=3);                              // the finished chat shows every correction inline
    await p.evaluate(()=>{document.querySelector('.report').scrollIntoView({block:'start'}); window.scrollBy(0,-140)}); await p.screenshot({path:`${OUT}/talk-report-${scheme}.png`});
    await p.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await p.screenshot({path:`${OUT}/talk-report-end-${scheme}.png`});
    const lab=await p.evaluate(()=>slotLabel(P.daily.plan[0]));
    assert.ok(/^From a conversation/.test(lab), lab);
    // The warm-up item is the corrected sentence.
    await p.evaluate(()=>{CHAT=null; startDaily()});
    const it=await p.evaluate(()=>({type:S.items[0].type, ro:S.items[0].ro}));
    assert.strictEqual(it.type,'fix');
    // A new conversation starts in fluency again; a started daily set sends errors to tomorrow.
    await p.evaluate(()=>{S.results[0]=true; P.daily.results[0]=true; S=null; TALK_MODE='accuracy'; __q.push({check:null,reply:'Bună!',reply_en:'Hi!'}); startChat(SCENARIOS[0])});
    await p.waitForTimeout(60);
    const mode=await p.evaluate(()=>[CHAT.mode, TALK_MODE]);
    await say(p,'Mă doare capul de ieri.',wrong('Mă doare capul de ieri.',[]));
    await say(p,'Eu am febră mare.',wrong('Am febră mare.',[{from:'Eu am',to:'Am',cat:'pronoun',rule:'',why:'Leave out eu.'}]));
    await p.evaluate(()=>__q.push(null));
    await p.click('[data-act="chatEnd"]'); await p.waitForTimeout(120);
    const r2=await p.evaluate(()=>({where:CHAT.report.where, picks:CHAT.report.picks.length, note:CHAT.report.note, q:P.talkQueue.length}));
    console.log(scheme,'second', JSON.stringify(mode), JSON.stringify(r2));
    assert.deepStrictEqual(mode,['accuracy','fluency']);
    assert.strictEqual(r2.where,'tomorrow'); assert.strictEqual(r2.picks,1); assert.strictEqual(r2.note,null); assert.strictEqual(r2.q,1);
    // Tomorrow's plan takes it as the first warm-up slot.
    const tom=await p.evaluate(()=>{const p0=buildDailyPlan(); return [p0[0].talk, P.talkQueue.length]});
    assert.deepStrictEqual(tom,[true,0]);
    // Ending with no message just closes.
    await p.evaluate(()=>{__q.push({check:null,reply:'Salut!',reply_en:'Hi!'}); startChat(SCENARIOS[1])}); await p.waitForTimeout(60);
    await p.click('[data-act="chatEnd"]');
    assert.strictEqual(await p.evaluate(()=>view),'talk');
  };
  await run('light'); await run('dark');
  console.log('errors',errs); await b.close();
})();
