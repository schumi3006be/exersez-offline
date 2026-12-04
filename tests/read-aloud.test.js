// Read aloud (roadmap item 4): sentence-by-sentence playback with highlighting, the slow → natural → fast
// ladder, and "Listen first" (text hidden until the questions are answered). Uses a fake speech engine
// whose utterances end only when the test says so.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
const STORY_JSON={title:'La piață',title_en:'At the market',
  paragraphs:['Sâmbătă dimineața Ana merge la piață. Vrea să cumpere roșii și brânză.','Vânzătorul este foarte vorbăreț! Îi spune toată viața lui.','În final, Ana uită roșiile. Râde și se întoarce.'],
  questions:[{q:'Unde merge Ana?',options:['La piață','La școală','La bancă','Acasă'],answer:'La piață',explain:'She goes to the market.'},
             {q:'Ce uită Ana?',options:['Roșiile','Brânza','Banii','Geanta'],answer:'Roșiile',explain:'She forgets the tomatoes.'}]};
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const run=async(scheme)=>{
    const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(story=>{
      const s=async()=>''; s.json=async()=>JSON.parse(JSON.stringify(story)); window.claude={use:async n=>n==='sample'?s:null};
      const V=[{name:'Test română',lang:'ro-RO',localService:true}]; window.SAID=[];
      const eng={speaking:false, cur:null, getVoices:()=>V, onvoiceschanged:null,
        speak(u){this.cur=u; this.speaking=true; SAID.push([u.text,u.rate])},
        cancel(){const u=this.cur; this.cur=null; this.speaking=false; if(u&&u.onerror)u.onerror({error:'interrupted'})}};
      window.endUtt=()=>{const u=eng.cur; eng.cur=null; eng.speaking=false; if(u&&u.onend)u.onend({})};
      Object.defineProperty(window,'speechSynthesis',{configurable:true,value:eng});
      window.SpeechSynthesisUtterance=function(t){this.text=t};
    },STORY_JSON);
    await p.goto(APP); await p.waitForTimeout(300);
    const endAll=async n=>{for(let i=0;i<n;i++){await p.evaluate(()=>endUtt()); await p.waitForTimeout(10)}};

    // Sentence split keeps the text intact.
    const split=await p.evaluate(()=>[splitSentences('Bună! Ce faci? Bine… mulțumesc. „Da.” Gata'), splitSentences('Fără punct')]);
    assert.deepStrictEqual(split,[['Bună! ','Ce faci? ','Bine… ','mulțumesc. ','„Da.” ','Gata'],['Fără punct']]);

    // Read page: Listen first switch.
    await p.evaluate(()=>{view='read'; render()});
    await p.click('[data-act="listenFirst"]');
    assert.strictEqual(await p.evaluate(()=>P.listenFirst),true);
    await p.screenshot({path:`${OUT}/read-page-${scheme}.png`});
    await p.click('[data-act="storyGo"]'); await p.waitForTimeout(150);
    const st0=await p.evaluate(()=>({n:STORY.data.sents.length, hidden:!!document.querySelector('.hidden-text'), q:document.querySelectorAll('.qcard').length, wait:!!document.querySelector('.qwait'),
      steps:[...document.querySelectorAll('[data-act="aStep"]')].map(x=>x.disabled)}));
    assert.deepStrictEqual(st0,{n:6, hidden:true, q:0, wait:true, steps:[false,true,true]});
    // Play: first sentence at 0.7 and highlighted.
    await p.click('[data-act="aPlay"]');
    await endAll(2); await p.waitForTimeout(300);
    const mid=await p.evaluate(()=>({said:SAID.map(x=>x[0]), rate:SAID[0][1], on:document.querySelector('.sent.on').dataset.s, label:document.querySelector('#player .pinfo').innerText}));
    assert.deepStrictEqual(mid.said,['Sâmbătă dimineața Ana merge la piață.','Vrea să cumpere roșii și brânză.','Vânzătorul este foarte vorbăreț!']);
    assert.strictEqual(mid.rate,.7); assert.strictEqual(mid.on,'2'); assert.ok(/Sentence 3 of 6/.test(mid.label),mid.label);
    await p.screenshot({path:`${OUT}/read-listen-first-${scheme}.png`});
    // Pause, then continue from the same sentence.
    await p.click('[data-act="aPlay"]');
    const paused=await p.evaluate(()=>({playing:AUD.playing, i:AUD.i, btn:document.querySelector('[data-act="aPlay"]').getAttribute('aria-label')}));
    assert.deepStrictEqual(paused,{playing:false,i:2,btn:'Continue'});
    await p.click('[data-act="aPlay"]');
    assert.strictEqual(await p.evaluate(()=>SAID[SAID.length-1][0]),'Vânzătorul este foarte vorbăreț!');
    await endAll(4);
    // One full listen: questions open, Natural opens, text still hidden.
    const after=await p.evaluate(()=>({heard:STORY.heard, q:document.querySelectorAll('.qcard').length, hidden:!!document.querySelector('.hidden-text'), listens:P.reading.listens,
      steps:[...document.querySelectorAll('[data-act="aStep"]')].map(x=>x.disabled), playing:AUD.playing}));
    assert.deepStrictEqual(after,{heard:[true,false,false], q:2, hidden:true, listens:1, steps:[false,false,true], playing:false});
    // Natural at 1.0; stopping half-way doesn't count as a full listen.
    await p.click('[data-act="aStep"][data-k="1"]'); await p.click('[data-act="aPlay"]');
    assert.strictEqual(await p.evaluate(()=>SAID[SAID.length-1][1]),1);
    await endAll(6);
    // Answer the questions: text appears, Fast opens.
    await p.click('[data-act="sq"][data-q="0"]:has-text("La piață")'); await p.click('[data-act="sq"][data-q="1"]:has-text("Brânza")');
    const fin=await p.evaluate(()=>({hidden:!!document.querySelector('.hidden-text'), steps:[...document.querySelectorAll('[data-act="aStep"]')].map(x=>x.disabled), done:document.querySelector('.story').innerText.includes('Heard in full at Slow, Natural speed')}));
    assert.deepStrictEqual(fin,{hidden:false, steps:[false,false,false], done:true});
    await p.click('[data-act="aStep"][data-k="2"]'); await p.click('[data-act="aPlay"]');
    assert.strictEqual(await p.evaluate(()=>SAID[SAID.length-1][1]),1.15);
    await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(300); await p.screenshot({path:`${OUT}/read-fast-${scheme}.png`});
    // Leaving the story stops the voice.
    await p.click('[data-act="storyCancel"]');
    assert.deepStrictEqual(await p.evaluate(()=>[AUD.playing, speechSynthesis.speaking, view]),[false,false,'read']);

    // Without Listen first: the text shows at once, a paragraph button plays from there.
    await p.click('[data-act="listenFirst"]'); await p.click('[data-act="storyGo"]'); await p.waitForTimeout(150);
    await p.click('[data-act="sayPara"][data-i="2"]');
    const pl=await p.evaluate(()=>({hidden:!!document.querySelector('.hidden-text'), q:document.querySelectorAll('.qcard').length, said:SAID[SAID.length-1][0], i:AUD.i}));
    assert.deepStrictEqual(pl,{hidden:false, q:2, said:'În final, Ana uită roșiile.', i:4});
    await p.evaluate(()=>window.scrollTo(0,0)); await p.waitForTimeout(300); await p.screenshot({path:`${OUT}/read-normal-${scheme}.png`});
    // Audio off: no player, no Listen first switch.
    await p.click('#audioBtn');
    const off=await p.evaluate(()=>({player:!!document.querySelector('#player'), playing:AUD.playing}));
    await p.evaluate(()=>{view='read'; render()});
    const sw=await p.evaluate(()=>!!document.querySelector('[data-act="listenFirst"]'));
    assert.deepStrictEqual([off.player,off.playing,sw],[false,false,false]);
    console.log(scheme,'ok', JSON.stringify(after));
    await p.close();
  };
  await run('light'); await run('dark');
  console.log('errors',errs); await b.close();
})();
