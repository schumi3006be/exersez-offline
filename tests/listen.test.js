// Listen (Talk hub): three texts heard without the text, a play limit, gist before details, a form, the answer
// check on the questions, and the transcript showing where each answer was. Fake speech engine as in read-aloud.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const run=async(scheme)=>{
    const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{
      window.PROMPTS=[];
      const s=async()=>''; s.json=async(pr)=>{ PROMPTS.push(pr);
        if(/Check a Romanian listening exercise/.test(pr)){
          if(/Gara de Nord/.test(pr))return {questions:[{n:1,ok:true},{n:5,ok:true,fields:[['linia a patra'],[]]}]};
          if(/Ana:/.test(pr))return {questions:[{n:3,ok:false,answer:'true'},{n:4,ok:false,drop:true,problem:'She says she buys the dessert.'}]};
          return {questions:[]};
        }
        if(/WORD LOOKUP|dictionary/i.test(pr))return {lemma:'tren',en:'train',info:'n.'};
        const k=/public announcement/.test(pr)?'announce':/voicemail message/.test(pr)?'voicemail':'dialogue';
        return JSON.parse(JSON.stringify(LS_FALLBACK[k]));
      };
      window.claude={use:async n=>n==='sample'?s:null};
      const V=[{name:'Test română',lang:'ro-RO',localService:true}]; window.SAID=[];
      const eng={speaking:false, cur:null, getVoices:()=>V, onvoiceschanged:null,
        speak(u){this.cur=u; this.speaking=true; SAID.push([u.text,+u.rate.toFixed(2),u.pitch])},
        cancel(){const u=this.cur; this.cur=null; this.speaking=false; if(u&&u.onerror)u.onerror({error:'interrupted'})}};
      window.endUtt=()=>{const u=eng.cur; eng.cur=null; eng.speaking=false; if(u&&u.onend)u.onend({})};
      Object.defineProperty(window,'speechSynthesis',{configurable:true,value:eng});
      window.SpeechSynthesisUtterance=function(t){this.text=t};
    });
    await p.goto(APP); await p.waitForTimeout(300);
    const listenThrough=async n=>{for(let i=0;i<n;i++){await p.evaluate(()=>endUtt()); await p.waitForTimeout(520)}};

    // The hub: Listen and Speak on the Talk tab; Speak is no longer under Practice.
    await p.evaluate(()=>{view='talk'; render()});
    const hub=await p.evaluate(()=>({cards:[...document.querySelectorAll('.hub .rowcard')].map(x=>x.dataset.v), tab:document.querySelector('#tabs [aria-current="page"]').dataset.v}));
    assert.deepStrictEqual(hub,{cards:['listen','speak'],tab:'talk'});
    await p.screenshot({path:`${OUT}/listen-hub-${scheme}.png`});
    await p.evaluate(()=>{view='practice'; render()});
    assert.strictEqual(await p.evaluate(()=>!!document.querySelector('[data-v="speak"]')),false);
    await p.evaluate(()=>{view='speak'; render()});
    assert.deepStrictEqual(await p.evaluate(()=>[document.querySelector('#tabs [aria-current="page"]').dataset.v, parentOf('speak'), parentOf('listen')]),['talk','talk','talk']);

    // Start a round: three texts are written, each checked by a second call.
    await p.evaluate(()=>{view='listen'; render()});
    await p.screenshot({path:`${OUT}/listen-intro-${scheme}.png`});
    await p.click('[data-act="lsStart"]'); await p.waitForTimeout(300);
    const st=await p.evaluate(()=>({n:LST.texts.length, kinds:LST.texts.map(t=>t.kind), ready:LST.texts.every(t=>t.data), checks:PROMPTS.filter(x=>/Check a Romanian listening/.test(x)).length, wait:!!document.querySelector('.qwait'), q:document.querySelectorAll('.qcard').length, text:!!document.querySelector('.ltrans')}));
    assert.deepStrictEqual(st,{n:3,kinds:['announce','voicemail','dialogue'],ready:true,checks:3,wait:true,q:0,text:false});
    // the check added an answer to the form, and fixed/dropped questions in the voicemail
    const chk=await p.evaluate(()=>({extra:LST.texts[0].data.questions[4].fields[0].answers.includes('linia a patra'), vq:LST.texts[1].data.questions.map(q=>q.type+':'+(q.answer||'')), vc:LST.texts[1].checked}));
    assert.ok(chk.extra);
    assert.deepStrictEqual(chk.vc,{fixed:1,dropped:1});
    assert.strictEqual(chk.vq.length,4);
    await p.screenshot({path:`${OUT}/listen-wait-${scheme}.png`});

    // First play: one line after another; at the end the gist question opens.
    await p.click('[data-act="lsPlay"]');
    await listenThrough(4);
    const g=await p.evaluate(()=>({said:SAID.length, heard:LST.texts[0].heard, plays:LST.texts[0].plays, q:document.querySelectorAll('.qcard').length, label:document.querySelector('.qcard .label').textContent}));
    assert.deepStrictEqual([g.said,g.heard,g.plays,g.q],[4,1,1,1]); assert.ok(/Main point/.test(g.label));
    // Second play, then no plays left; the slow play is separate and slower.
    await p.click('[data-act="lsPlay"]'); await listenThrough(4);
    assert.strictEqual(await p.evaluate(()=>document.querySelector('[data-act="lsPlay"]').disabled),true);
    await p.click('[data-act="lsSlow"]'); await p.waitForTimeout(50);
    const slow=await p.evaluate(()=>SAID[SAID.length-1][1]);
    assert.ok(slow<0.8,String(slow));
    await listenThrough(4);
    assert.strictEqual(await p.evaluate(()=>document.querySelector('[data-act="lsSlow"]').disabled),true);

    // Gist right → the details open. Typing in the form survives answering another question.
    const clickRight=async qi=>p.evaluate(qi=>{const t=lsCur(), q=t.data.questions[qi]; const opts=q.type==='tf'?LS_TF.map(x=>x[0]):q._o; const i=opts.findIndex(o=>norm(o)===norm(q.answer)); document.querySelector(`#lq${qi} [data-i="${i}"]`).click()},qi);
    await clickRight(0); await p.waitForTimeout(80);
    assert.strictEqual(await p.evaluate(()=>document.querySelectorAll('.qcard').length),5);
    await p.fill('#lf4_0','linia 4'); await p.fill('#lf4_1','10.15');
    await clickRight(1); await p.waitForTimeout(50);
    assert.deepStrictEqual(await p.evaluate(()=>[$('#lf4_0').value,$('#lf4_1').value]),['linia 4','10.15']);
    // a wrong answer on a true/false/not said
    await p.evaluate(()=>{const q=lsCur().data.questions[2]; const i=LS_TF.findIndex(x=>x[0]!==q.answer); document.querySelector(`#lq2 [data-i="${i}"]`).click()});
    await p.screenshot({path:`${OUT}/listen-questions-${scheme}.png`,fullPage:true});
    await p.click('[data-act="lsForm"]'); await p.waitForTimeout(50);
    await clickRight(3); await p.waitForTimeout(150);
    const done=await p.evaluate(()=>({done:LST.texts[0].done, right:LST.texts[0].right, form:LST.texts[0].data.questions[4].ok, trans:document.querySelectorAll('.ltrans .lline').length, where:document.querySelectorAll('[data-act="lsEv"]').length, seen:P.listen.seen, ok:P.listen.correct}));
    assert.deepStrictEqual(done,{done:true,right:4,form:true,trans:4,where:5,seen:5,ok:4});
    // "Where was it?" highlights the line and plays it slowly.
    await p.click('#lq2 [data-act="lsEv"]'); await p.waitForTimeout(80);
    const ev=await p.evaluate(()=>({on:document.querySelector('.ltrans .lline.on').dataset.l, said:SAID[SAID.length-1]}));
    assert.strictEqual(ev.on,'2'); assert.ok(/linia patru/.test(ev.said[0])&&ev.said[1]<0.8);
    await p.evaluate(()=>endUtt()); await p.waitForTimeout(300);
    await p.screenshot({path:`${OUT}/listen-transcript-${scheme}.png`,fullPage:true});
    // A word in the transcript opens the look-up sheet.
    await p.click('.ltrans .lline[data-l="1"] .w >> nth=0'); await p.waitForTimeout(200);
    assert.ok(await p.evaluate(()=>!!document.querySelector('#wordSheet')&&TAP.src==='listen'));
    await p.evaluate(()=>closeWordSheet());

    // Text 2 (voicemail), then 3 (dialogue: the second voice is pitched differently on a one-voice phone).
    const answerAll=async()=>{
      await p.evaluate(()=>{const t=lsCur(); if(!t.qOpen){t.qOpen=true; render()}});
      for(let qi=0;qi<await p.evaluate(()=>lsCur().data.questions.length);qi++){
        const form=await p.evaluate(qi=>!!lsCur().data.questions[qi].fields,qi);
        if(form){ await p.evaluate(qi=>{lsCur().data.questions[qi].fields.forEach((f,fi)=>{$(`#lf${qi}_${fi}`).value=f.answers[0]})},qi); await p.click(`#lq${qi} [data-act="lsForm"]`) }
        else await clickRight(qi);
        await p.waitForTimeout(60);
      }
    };
    await p.click('[data-act="lsNextText"]'); await p.waitForTimeout(80);
    await answerAll();
    await p.click('[data-act="lsNextText"]'); await p.waitForTimeout(80);
    assert.ok(await p.evaluate(()=>/Two voices: Elena and Mihai/.test(document.querySelector('.listen').innerText)));
    await p.click('[data-act="lsPlay"]'); await p.waitForTimeout(30); await listenThrough(1); await p.waitForTimeout(100);
    const pitch=await p.evaluate(()=>SAID.slice(-2).map(x=>x[2]));
    assert.ok(pitch[0]===1&&pitch[1]<1,JSON.stringify(pitch));
    await p.evaluate(()=>lsStop());
    await answerAll();
    await p.click('[data-act="lsNextText"]'); await p.waitForTimeout(80);
    const end=await p.evaluate(()=>({over:LST.over, sets:P.listen.sets, texts:P.listen.texts, rows:document.querySelectorAll('.dayplan li').length, hist:(P.history[todayKey()].t.listen||[])[0]}));
    assert.deepStrictEqual([end.over,end.sets,end.texts,end.rows],[true,1,3,3]); assert.ok(end.hist>=13);
    await p.screenshot({path:`${OUT}/listen-done-${scheme}.png`,fullPage:true});
    // The hub remembers: back on Talk, Listen shows texts heard.
    await p.evaluate(()=>{view='talk'; render()});
    assert.ok(/3 heard/.test(await p.evaluate(()=>document.querySelector('.hub [data-v="listen"]').innerText)));
    // Audio off: Listen explains instead of playing.
    await p.evaluate(()=>{P.audio=false; view='listen'; render()});
    assert.ok(/Listening needs the voice/.test(await p.evaluate(()=>document.querySelector('#view').innerText)));
    await p.close();
  };
  await run('light'); await run('dark');
  await b.close();
  console.log('errors',JSON.stringify(errs));
  if(errs.length)process.exit(1);
})().catch(e=>{console.error(e); process.exit(1)});
