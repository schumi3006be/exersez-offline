// Backlog UI ideas 3, 6, 7 and 9: Talk scenario cards and folded corrections, springy motion (off with reduced
// motion), the wide-tablet rail with exercise and feedback side by side, streak-freeze slots on Today.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const open=async(opts)=>{
    const ctx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:1,...opts});
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{window.__q=[]; const s=async()=>''; s.json=async()=>window.__q.shift(); window.claude={use:async n=>n==='sample'?s:null}});
    await p.goto(APP); await p.waitForTimeout(300); await p.evaluate(()=>{P.audio=false});
    return p;
  };
  const gap={type:'gap',instruction:'Fill in the gap.',prompt:'Culoarea ___ e frumoasă.',ro:'Culoarea casei e frumoasă.',en:'The colour of the house is beautiful.',answers:['casei'],rules:['case-gd-f'],hint:'casă, gen.',explain:'Whose colour: genitive, casei.'};
  for(const scheme of ['light','dark']){
    const p=await open({colorScheme:scheme});
    // 9. Today: two freeze slots next to the streak; tapping opens the explanation with progress to the next one.
    await p.evaluate(()=>{P.freezes=1; P.freezeProg=4; view='daily'; render()});
    const h=await p.evaluate(()=>({full:document.querySelectorAll('.streakstat .shield:not(.empty)').length, empty:document.querySelectorAll('.streakstat .shield.empty').length}));
    assert.deepStrictEqual(h,{full:1,empty:1});
    await p.screenshot({path:`${OUT}/ui2-today-${scheme}.png`});
    await p.click('.streakstat'); await p.waitForTimeout(600);
    const sh=await p.evaluate(()=>document.querySelector('#wordSheet').innerText.replace(/\s+/g,' '));
    assert.ok(/1 of 2/.test(sh)&&/4 of 7/.test(sh),sh);
    await p.screenshot({path:`${OUT}/ui2-freezes-${scheme}.png`});
    await p.click('#wordSheet [data-act="closeSheet"]');
    await p.evaluate(()=>{P.freezes=2; render()});
    assert.strictEqual(await p.evaluate(()=>document.querySelectorAll('.streakstat .shield.empty').length),0);

    // 6. Motion: the sheet springs up and the Today ring grows to a new value, but only when it changes.
    const anim=await p.evaluate(()=>{ openAppearance(); const a=getComputedStyle(document.querySelector('#wordSheet')).animationName; closeWordSheet();
      P.daily.results[0]=true; render(); const g=!!document.querySelector('.hero circle.grow'); render(); const again=!!document.querySelector('.hero circle.grow');
      P.daily.results[0]=null; render(); return {a,g,again}});
    assert.deepStrictEqual(anim,{a:'sheetUp',g:true,again:false});

    // 3. Talk: scenario cards with how often each was done.
    await p.evaluate(()=>{P.talk.by={restaurant:2}; view='talk'; render()});
    const cards=await p.evaluate(()=>({n:document.querySelectorAll('.sccards .tile2').length, tag:document.querySelector('[data-s="restaurant"] .tag').textContent, icons:document.querySelectorAll('.sccards .ticon svg').length}));
    assert.deepStrictEqual(cards,{n:8,tag:'2×',icons:8});
    await p.screenshot({path:`${OUT}/ui2-talk-${scheme}.png`});
    // Accuracy chat: each correction is one line; the newest opens, the older ones fold; a tap opens one.
    await p.evaluate(()=>{TALK_MODE='accuracy'; __q.push({check:null,reply:'Bună seara!',reply_en:'Good evening!'}); startChat(SCENARIOS.find(s=>s.id==='restaurant'))});
    await p.waitForTimeout(60);
    assert.strictEqual(await p.evaluate(()=>P.talk.by.restaurant),3);
    const say=async(t,r)=>{await p.evaluate(r=>__q.push(r),r); await p.fill('#chatIn',t); await p.click('[data-act="chatSend"]'); await p.waitForTimeout(80)};
    const wrong=(c,e)=>({check:{ok:false,corrected:c,edits:e},reply:'Bine.',reply_en:'Good.'});
    await say('Vreau o ciorbă.',wrong('Aș vrea o ciorbă.',[{from:'Vreau',to:'Aș vrea',cat:'word',rule:'cond-polite',why:'Polite request.'}]));
    await say('Si o apă, vă rog.',{check:{ok:true,corrected:'Și o apă, vă rog.',edits:[{from:'Si',to:'Și',cat:'slip'}]},reply:'Imediat.',reply_en:'Right away.'});
    await say('Mai vreau o bere.',wrong('Aș mai vrea o bere.',[{from:'Mai vreau',to:'Aș mai vrea',cat:'word',rule:'cond-polite',why:'Polite request.'}]));
    const st=()=>p.evaluate(()=>[...document.querySelectorAll('.corr')].map(c=>(c.classList.contains('open')?'open:':'')+c.querySelector('.corrsum').innerText.replace(/\s+/g,' ').replace(/ [⌃⌄]$/,'')));
    assert.deepStrictEqual(await st(),['✎ 1 thing to fix · +2','✓ Correct · +5 · small slips fixed','open:✎ 1 thing to fix · +2']);
    await p.click('.corr >> nth=0 >> .corrsum');
    const s2=await st(); assert.ok(s2[0].startsWith('open:')&&s2[2].startsWith('open:'),JSON.stringify(s2));
    assert.strictEqual(await p.evaluate(()=>document.querySelectorAll('.bubble.pop').length),0,'old bubbles do not pop again');
    await p.screenshot({path:`${OUT}/ui2-chat-${scheme}.png`,fullPage:true});
    await p.context().close();
  }

  // 6. Reduced motion: no animation on sheets.
  { const p=await open({reducedMotion:'reduce'});
    const a=await p.evaluate(()=>{openAppearance(); return getComputedStyle(document.querySelector('#wordSheet')).animationName});
    assert.strictEqual(a,'none'); await p.context().close() }

  // 7. Wide tablet: a rail on the left; once answered, exercise and feedback side by side. Narrower: unchanged.
  for(const [w,h,wide] of [[1024,768,true],[800,1280,false]]){
    const p=await open({viewport:{width:w,height:h}});
    await p.evaluate(()=>{view='daily'; render()});
    const rail=await p.evaluate(()=>{const r=document.querySelector('nav.tabs .inner').getBoundingClientRect(), m=document.querySelector('main .stack').getBoundingClientRect(); return {tall:r.height>r.width, clear:m.left>r.right}});
    assert.deepStrictEqual(rail,wide?{tall:true,clear:true}:{tall:false,clear:false});
    await p.screenshot({path:`${OUT}/ui2-rail-${w}.png`});
    await p.evaluate(g=>{startSession({items:[g,{...g}]}); S.genDone=true},gap);
    const before=await p.evaluate(()=>document.querySelector('#fb').getBoundingClientRect().top>document.querySelector('article.card').getBoundingClientRect().bottom);
    await p.fill('#ans','casa'); await p.click('[data-act="check"]'); await p.waitForTimeout(500);
    const side=await p.evaluate(()=>{const c=document.querySelector('article.card').getBoundingClientRect(), f=document.querySelector('#fb').getBoundingClientRect(), n=document.querySelector('#act').getBoundingClientRect();
      return {side:f.left>=c.right, top:Math.abs(f.top-c.top)<4, nextVisible:n.bottom<innerHeight, typed:document.querySelector('#ans').value}});
    console.log(w,'tablet',JSON.stringify(side));
    assert.ok(before); assert.strictEqual(side.side,wide); assert.strictEqual(side.top,wide); assert.ok(side.nextVisible); assert.strictEqual(side.typed,'casa');
    await p.screenshot({path:`${OUT}/ui2-exercise-${w}.png`});
    await p.context().close();
  }
  console.log('errors',errs); await b.close();
})();
