// Save words and phrases with their sentence (roadmap item 5): look-up sheet in Read and Talk, growing a
// phrase, explicit saving, and the first review as a gap in the saved sentence (word session and daily set).
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
const STORY_JSON={title:'Departe de casă',title_en:'Far from home',
  paragraphs:['Ana locuiește de un an la Zürich. Îi este dor de mama ei.','Duminica o sună pe mama și vorbesc o oră.'],
  questions:[{q:'Unde locuiește Ana?',options:['La Zürich','La Cluj','La Iași','La Paris'],answer:'La Zürich',explain:'She lives in Zürich.'}]};
const LOOK={'dor':{lemma:'dor',en:'longing',info:'n., pl. doruri'},'Îi este dor de':{lemma:'a-i fi dor de',en:'to miss (someone)',info:'expression: îmi e dor de tine'},
  'mama':{lemma:'mamă',en:'mother',info:'f., pl. mame'},'doriți':{lemma:'a dori',en:'to wish, to want',info:'prezent, dumneavoastră'},
  'nota':{lemma:'notă',en:'the bill',info:'f., pl. note'}};
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const run=async(scheme)=>{
    const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(([story,look])=>{
      window.__q=[]; window.__looks=[];
      const s=async()=>''; s.json=async prompt=>{
        const m=/taps the (?:word|phrase) "([^"]+)"/.exec(prompt);
        if(m){ __looks.push(m[1]); return look[m[1]]||null }
        if(/short story in Romanian/.test(prompt))return JSON.parse(JSON.stringify(story));
        const r=__q.shift(); return typeof r==='function'?r(prompt):r };
      window.claude={use:async n=>n==='sample'?s:null};
    },[STORY_JSON,LOOK]);
    await p.goto(APP); await p.waitForTimeout(300);
    await p.evaluate(()=>{P.audio=false});
    const sheet=()=>p.evaluate(()=>{const el=document.querySelector('#wordSheet .tapsheet'); return el?el.innerText:''});

    // Read: tapping shows the meaning but saves nothing.
    await p.evaluate(()=>{view='read'; render()}); await p.click('[data-act="storyGo"]'); await p.waitForTimeout(150);
    await p.click('.story .w:text-is("dor")'); await p.waitForTimeout(50);
    assert.ok(/longing/.test(await sheet()));
    assert.strictEqual(await p.evaluate(()=>Object.keys(P.words).length),0);
    // Grow it into the phrase "Îi este dor de".
    await p.click('[data-act="tapGrow"][data-d="-1"]'); await p.click('[data-act="tapGrow"][data-d="-1"]'); await p.click('[data-act="tapGrow"][data-d="1"]');
    await p.waitForTimeout(700);
    const grown=await p.evaluate(()=>({ph:tapPhrase(), sel:[...document.querySelectorAll('.w.sel')].map(x=>x.textContent).join(' '), before:document.querySelector('[data-act="tapGrow"][data-d="-1"]').disabled}));
    assert.deepStrictEqual(grown,{ph:'Îi este dor de', sel:'Îi este dor de', before:true});
    assert.ok(/to miss/.test(await sheet())&&/a-i fi dor de/.test(await sheet()));
    await p.screenshot({path:`${OUT}/save-phrase-${scheme}.png`});
    await p.click('[data-act="tapSave"]');
    assert.ok(/Saved for review with this sentence/.test(await sheet()));
    // "Just dor" goes back to the single word.
    await p.click('[data-act="tapReset"]'); await p.waitForTimeout(30);
    assert.strictEqual(await p.evaluate(()=>tapPhrase()),'dor');
    await p.click('[data-act="closeSheet"].close');
    await p.click('.story .sent[data-s="2"] .w:text-is("mama")'); await p.waitForTimeout(30); await p.click('[data-act="tapSave"]'); await p.click('[data-act="closeSheet"].close');
    const saved=await p.evaluate(()=>({keys:Object.keys(P.words), ctx:P.words['a-i fi dor de'].ctx, mama:P.words['mamă'].ctx.f, count:$('#tapCount').textContent, marked:[...document.querySelectorAll('.story .w.tapped')].map(x=>x.textContent)}));
    console.log(scheme,'saved',JSON.stringify(saved));
    assert.deepStrictEqual(saved.keys,['a-i fi dor de','mamă']);
    assert.strictEqual(saved.ctx.s,'Îi este dor de mama ei.'); assert.strictEqual(saved.ctx.f,'Îi este dor de'); assert.strictEqual(saved.ctx.src,'read');
    assert.strictEqual(saved.mama,'mama'); assert.ok(/^2 saved/.test(saved.count));
    assert.deepStrictEqual(saved.marked,['Îi','este','dor','de','mama','mama']);   // the phrase only where it was saved
    await p.evaluate(()=>window.scrollTo(0,0)); await p.screenshot({path:`${OUT}/save-story-${scheme}.png`});

    // Practise the saved words: both come back as gaps in their own sentence, first.
    await p.click('[data-act="q"], [data-act="sq"][data-q="0"]:has-text("La Zürich")');
    await p.click('[data-act="storyWords"]'); await p.waitForTimeout(150);
    const items=await p.evaluate(()=>S.items.map(x=>({prompt:x.prompt, answers:x.answers, hint:x.hint, card:!!x.ctxCard})));
    console.log(scheme,'cards',JSON.stringify(items));
    assert.deepStrictEqual(items.slice(0,2),[{prompt:'___ mama ei.',answers:['Îi este dor de'],hint:'to miss (someone): a-i fi dor de',card:true},
      {prompt:'Duminica o sună pe ___ și vorbesc o oră.',answers:['mama'],hint:'mother: mamă',card:true}]);
    await p.screenshot({path:`${OUT}/save-card-${scheme}.png`});
    await p.fill('#ans','Îi este dor de'); await p.click('[data-act="check"]'); await p.waitForTimeout(80);
    const after=await p.evaluate(()=>({used:P.words['a-i fi dor de'].ctxUsed, box:P.words['a-i fi dor de'].box, mamaUsed:P.words['mamă'].ctxUsed, again:!!ctxCard('a-i fi dor de')}));
    assert.deepStrictEqual(after,{used:true, box:2, mamaUsed:false, again:false});   // FSRS: a first Good gives about 3 days, box 2
    // Fresh review prompts carry the saved sentence as context.
    assert.ok(/met in: "Duminica o sună pe mama/.test(await p.evaluate(()=>buildVocabPrompt('',['mamă'],5,[],[]))));

    // Daily set: the due saved word's slot is its own-sentence card.
    await p.evaluate(()=>{S=null; P.daily=null; ensureDaily(); startDaily()}); await p.waitForTimeout(80);
    const daily=await p.evaluate(()=>P.daily.plan.map((s,i)=>s.words?{w:s.words[0], card:!!(S.items[i]&&S.items[i].ctxCard)}:null).filter(Boolean));
    console.log(scheme,'daily',JSON.stringify(daily));
    assert.ok(daily.some(x=>x.w==='mamă'&&x.card));

    // Talk: words in the partner's message and in a correction can be looked up and saved.
    await p.evaluate(()=>{S=null; TALK_MODE='accuracy'; __q.push({check:null,reply:'Bună seara! Ce doriți să comandați?',reply_en:'Good evening!'}); startChat(SCENARIOS.find(s=>s.id==='restaurant'))});
    await p.waitForTimeout(80);
    const clickWord=async(sel,word)=>{ const pt=await p.evaluate(([sel,word])=>{const el=[...document.querySelectorAll(sel)].pop(); const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); let n;
        while((n=tw.nextNode())){const i=n.textContent.indexOf(word); if(i>=0){const r=document.createRange(); r.setStart(n,i+1); r.setEnd(n,i+2); const b=r.getBoundingClientRect(); return {x:b.left+b.width/2,y:b.top+b.height/2}}} return null},[sel,word]);
      await p.mouse.click(pt.x,pt.y); await p.waitForTimeout(50) };
    await clickWord('.bubble.ai .ro','doriți');
    const t1=await p.evaluate(()=>({src:TAP.src, ph:tapPhrase(), s:TAP.sentence}));
    assert.deepStrictEqual(t1,{src:'talk', ph:'doriți', s:'Ce doriți să comandați?'});
    await p.click('[data-act="tapSave"]'); await p.click('[data-act="closeSheet"].close');
    await p.evaluate(()=>__q.push({check:{ok:false,corrected:'Aș vrea nota, vă rog.',edits:[{from:'factura',to:'nota',cat:'word',rule:'ff-en',why:'The bill is nota.'}]},reply:'Imediat.',reply_en:'Right away.'}));
    await p.fill('#chatIn','Vreau factura, vă rog.'); await p.click('[data-act="chatSend"]'); await p.waitForTimeout(100);
    await clickWord('.corr .ro','nota');
    const t2=await p.evaluate(()=>({ph:tapPhrase(), s:TAP.sentence}));
    assert.deepStrictEqual(t2,{ph:'nota', s:'Aș vrea nota, vă rog.'});
    await p.click('[data-act="tapSave"]');
    await p.screenshot({path:`${OUT}/save-talk-${scheme}.png`});
    const tw=await p.evaluate(()=>({dori:P.words['a dori'].ctx, nota:P.words['notă'].ctx.f}));
    assert.deepStrictEqual([tw.dori.src,tw.dori.s,tw.dori.f,tw.nota],['talk','Ce doriți să comandați?','doriți','nota']);
    const looks=await p.evaluate(()=>__looks); console.log(scheme,'ok lookups',JSON.stringify(looks));
    assert.deepStrictEqual(looks,['dor','Îi este dor de','mama','doriți','nota']);   // one look-up once the phrase stops growing
    await p.close();
  };
  await run('light'); await run('dark');
  console.log('errors',errs); await b.close();
})();
