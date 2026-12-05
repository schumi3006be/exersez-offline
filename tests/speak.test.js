// Speak (roadmap item 7): listen → record → compare, self-rating, the on-device journal, the experimental
// "what it heard" check, the recorder sheet from exercise feedback, and a blocked microphone.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const open=async(scheme,opts={})=>{
    const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(o=>{
      window.SEQ=[]; window.STOPPED=0; window.DSTART=0; window.DLANG='';
      if(o.policy)Object.defineProperty(document,'permissionsPolicy',{configurable:true,value:{allowsFeature:f=>f!=='microphone'}});
      const V=[{name:'Test română',lang:'ro-RO',localService:true}];
      const eng={speaking:false, getVoices:()=>V, onvoiceschanged:null, cancel(){this.speaking=false},
        speak(u){SEQ.push('model:'+u.text); this.speaking=true; setTimeout(()=>{this.speaking=false; u.onend&&u.onend({})},15)}};
      Object.defineProperty(window,'speechSynthesis',{configurable:true,value:eng});
      window.SpeechSynthesisUtterance=function(t){this.text=t};
      Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getUserMedia:async()=>{ if(o.block){const e=new Error('blocked'); e.name='NotAllowedError'; throw e} return {getTracks:()=>[{stop(){STOPPED++}}]} }}});
      window.MediaRecorder=class{constructor(s){this.stream=s; this.state='inactive'; this.mimeType='audio/webm'} start(){this.state='recording'} stop(){this.state='inactive'; setTimeout(()=>{this.ondataavailable&&this.ondataavailable({data:new Blob(['take'],{type:'audio/webm'})}); this.onstop&&this.onstop()},5)}};
      window.Audio=class{constructor(u){this.src=u} play(){SEQ.push('mine'); setTimeout(()=>this.onended&&this.onended(),15); return Promise.resolve()} pause(){}};
      let fin=null, st=null;
      window.DICT_SAY=text=>{fin&&fin({text})};
      const dict={start(opt){DSTART++; DLANG=opt&&opt.language||''; st&&st({state:'listening'}); return Promise.resolve()}, stop(){st&&st({state:'idle',reason:'stopped'}); return Promise.resolve()},
        onPartial(){}, onFinal(f){fin=f}, onState(f){st=f}};
      const s=async()=>''; s.json=async()=>null;
      window.claude={use:async n=>n==='sample'?s:n==='dictation'?dict:null};
    },opts);
    await p.goto(APP); await p.waitForTimeout(300);
    return p;
  };
  const run=async(scheme)=>{
    const p=await open(scheme);
    await p.evaluate(()=>{
      P.speak.again=[{ro:'Mi-ar plăcea să vin cu voi mâine.',en:'I would like to come with you tomorrow.',at:Date.now()}];
      P.words['a-i fi dor de']={en:'to miss',info:'expression',seen:0,correct:0,box:0,due:Date.now(),last:0,ctx:{s:'Îi este dor de mama ei.',f:'Îi este dor de',src:'read',at:Date.now()},ctxUsed:false};
      P.mistakes.push({id:'m1',at:Date.now(),key:'x',given:'Vreau factura.',item:{type:'translate',ro:'Aș vrea nota, vă rog.',en:'I would like the bill, please.',rules:['cond-polite']}});
      view='practice'; render();
    });
    await p.click('[data-act="tab"][data-v="speak"]'); await p.waitForTimeout(80);
    await p.screenshot({path:`${OUT}/speak-start-${scheme}.png`});
    await p.click('[data-act="speakGo"]'); await p.waitForTimeout(40);
    const items=await p.evaluate(()=>SPK.items.map(x=>x.src+': '+x.ro));
    console.log(scheme,'items',JSON.stringify(items.slice(0,4)), items.length);
    assert.deepStrictEqual(items.slice(0,3),['again: Mi-ar plăcea să vin cu voi mâine.','saved: Îi este dor de mama ei.','mistake: Aș vrea nota, vă rog.']);
    assert.strictEqual(items.length,8);
    // No rating before a take; listen, record, stop, compare.
    assert.strictEqual(await p.evaluate(()=>$('#spkRate').hidden),true);
    await p.click('[data-act="recPlay"][data-w="model"]'); await p.waitForTimeout(60);
    await p.click('[data-act="recStart"]'); await p.waitForTimeout(30);
    assert.strictEqual(await p.evaluate(()=>REC.state),'rec');
    await p.screenshot({path:`${OUT}/speak-recording-${scheme}.png`});
    await p.click('[data-act="recStop"]'); await p.waitForTimeout(40);
    const done=await p.evaluate(()=>({state:REC.state, url:!!REC.url, stopped:STOPPED, rate:$('#spkRate').hidden}));
    assert.deepStrictEqual(done,{state:'done',url:true,stopped:1,rate:false});
    await p.evaluate(()=>{SEQ.length=0}); await p.click('[data-act="recPlay"][data-w="compare"]'); await p.waitForTimeout(500);
    assert.deepStrictEqual(await p.evaluate(()=>SEQ),['model:Mi-ar plăcea să vin cu voi mâine.','mine']);
    // Experimental check: dictation hears one word wrong.
    await p.click('#asrCard summary'); await p.click('[data-act="asrGo"]');
    await p.evaluate(()=>DICT_SAY('Mi-ar plăcea să vine cu voi mâine')); await p.click('[data-act="asrStop"]'); await p.waitForTimeout(40);
    const heard=await p.evaluate(()=>({start:DSTART, text:document.querySelector('#asrCard').innerText, del:document.querySelectorAll('#asrCard .heard del').length}));
    console.log(scheme,'heard',heard.text.replace(/\s+/g,' '));
    assert.ok(heard.start===1&&heard.del===1&&/6 of 7 words match/.test(heard.text));
    await p.screenshot({path:`${OUT}/speak-take-${scheme}.png`});
    await p.evaluate(()=>window.scrollTo(0,9999)); await p.waitForTimeout(50); await p.screenshot({path:`${OUT}/speak-heard-${scheme}.png`});
    // Rate: "Sounded right" removes it from the redo list; the take goes to the journal.
    await p.click('[data-act="speakRate"][data-g="1"]'); await p.waitForTimeout(80);
    assert.deepStrictEqual(await p.evaluate(()=>[P.speak.again.length,P.speak.said,SPK.idx]),[0,1,1]);
    // Second sentence: "Needs work" after a take → comes back.
    await p.click('[data-act="recStart"]'); await p.waitForTimeout(20); await p.click('[data-act="recStop"]'); await p.waitForTimeout(40);
    await p.click('[data-act="speakRate"][data-g="0"]'); await p.waitForTimeout(80);
    assert.deepStrictEqual(await p.evaluate(()=>P.speak.again.map(x=>x.ro)),['Îi este dor de mama ei.']);
    for(let i=0;i<6;i++){await p.click('[data-act="speakRate"][data-g="skip"]'); await p.waitForTimeout(20)}
    await p.waitForTimeout(250);
    const end=await p.evaluate(()=>({text:document.querySelector('.stack').innerText, j:document.querySelectorAll('ul.journal li').length, sessions:P.speak.sessions, rec:REC}));
    console.log(scheme,'end',JSON.stringify({j:end.j,sessions:end.sessions}));
    assert.ok(/1\s*sounded right, 1\s*needs work/.test(end.text.replace(/\s+/g,' ')),end.text);
    assert.strictEqual(end.j,2); assert.strictEqual(end.sessions,1); assert.strictEqual(end.rec,null);
    await p.screenshot({path:`${OUT}/speak-done-${scheme}.png`});
    await p.evaluate(()=>{SEQ.length=0}); await p.click('[data-act="jPlay"]'); assert.deepStrictEqual(await p.evaluate(()=>SEQ),['mine']);
    await p.click('[data-act="jDel"]'); await p.waitForTimeout(150);
    assert.strictEqual(await p.evaluate(()=>document.querySelectorAll('ul.journal li').length),1);

    // Exercise feedback: a mic next to the full sentence opens the recorder sheet; leaving it keeps the take.
    const it={type:'gap',instruction:'Fill in the gap.',prompt:'Ieri ___ la bunici.',ro:'Ieri am mers la bunici.',en:'Yesterday I went to my grandparents.',answers:['am mers'],rules:['past-pc']};
    await p.evaluate(it=>{startSession({items:[it,{...it}]}); S.genDone=true},it);
    await p.fill('#ans','am mers'); await p.click('[data-act="check"]'); await p.waitForTimeout(60);
    await p.click('#fb [data-act="recOpen"]'); await p.waitForTimeout(30);
    await p.click('#wordSheet [data-act="recStart"]'); await p.waitForTimeout(20); await p.click('#wordSheet [data-act="recStop"]'); await p.waitForTimeout(40);
    await p.screenshot({path:`${OUT}/speak-sheet-${scheme}.png`});
    await p.click('#wordSheet [data-act="closeSheet"]'); await p.waitForTimeout(200);
    const after=await p.evaluate(async()=>{ JOURNAL=null; await journalLoad(); return {n:JOURNAL.length, ro:JOURNAL[0].ro, typed:$('#ans')&&$('#ans').value} });
    assert.deepStrictEqual([after.n,after.ro],[2,'Ieri am mers la bunici.']);
    // Audio off: no mic button, and the Speak page asks for audio.
    await p.evaluate(()=>{P.audio=false; view='speak'; render()});
    assert.ok(/Turn audio on/.test(await p.textContent('.stack')));
    await p.close();

    // A blocked microphone: the card switches to "say it and see what it heard"; he can still listen slowly and rate.
    const q=await open(scheme,{block:true});
    await q.evaluate(()=>{view='speak'; render()}); await q.click('[data-act="speakGo"]');
    await q.click('[data-act="recStart"]'); await q.waitForTimeout(40);
    const bl=await q.evaluate(()=>({msg:$('.recmsg').textContent, rate:$('#spkRate').hidden, slow:!!document.querySelector('[data-act="recPlay"][data-w="slow"]'), st:MIC_STATUS, mic:!!document.querySelector('#recCard [data-act="asrGo"]')}));
    assert.ok(/Recording isn't possible here/.test(bl.msg)&&bl.rate===false&&bl.slow&&bl.st==='denied'&&bl.mic,JSON.stringify(bl));
    await q.screenshot({path:`${OUT}/speak-blocked-${scheme}.png`});
    await q.close();

    // The Claude viewer withholds the microphone from the page (permissions policy) but dictation works:
    // no recorder or journal; the big button listens, and what it heard is shown against the sentence.
    const v=await open(scheme,{policy:true});
    await v.evaluate(()=>{P.speak.again=[{ro:'Mi-ar plăcea să vin cu voi mâine.',en:'',at:Date.now()}]; view='speak'; render()});
    const intro=await v.evaluate(()=>({txt:document.querySelector('.stack').innerText, journal:!!document.querySelector('#journal')}));
    assert.ok(/see what speech recognition heard/.test(intro.txt)&&!intro.journal,JSON.stringify(intro));
    await v.click('[data-act="speakGo"]'); await v.waitForTimeout(30);
    assert.ok(await v.evaluate(()=>!document.querySelector('[data-act="recStart"]')&&!document.querySelector('#asrCard')&&!$('#spkRate').hidden));
    await v.click('#recCard [data-act="asrGo"]'); await v.waitForTimeout(20);
    assert.strictEqual(await v.evaluate(()=>[DSTART, DLANG].join()),'1,ro');
    await v.evaluate(()=>DICT_SAY('Mi-ar plăcea să vine cu voi mâine')); await v.click('#recCard [data-act="asrStop"]'); await v.waitForTimeout(40);
    const hv=await v.evaluate(()=>({t:document.querySelector('#recCard').innerText.replace(/\s+/g,' '), del:document.querySelectorAll('#recCard .heard del').length, said:P.speak.said}));
    console.log(scheme,'policy heard',hv.t);
    assert.ok(/6 of 7 words came through/.test(hv.t)&&hv.del===1&&hv.said===1,JSON.stringify(hv));
    await v.screenshot({path:`${OUT}/speak-dictation-${scheme}.png`});
    // the sheet from exercise feedback works the same way
    await v.evaluate(()=>{speakQuit(); recOpen('Ieri am mers la bunici.')}); await v.waitForTimeout(30);
    await v.click('#wordSheet [data-act="asrGo"]'); await v.evaluate(()=>DICT_SAY('Ieri am mers la bunici')); await v.click('#wordSheet [data-act="asrStop"]'); await v.waitForTimeout(40);
    assert.ok(/5 of 5 words came through. Well said/.test(await v.evaluate(()=>document.querySelector('#wordSheet').innerText.replace(/\s+/g,' '))));
    await v.screenshot({path:`${OUT}/speak-dictation-sheet-${scheme}.png`});
    await v.close();
  };
  await run('light'); await run('dark');
  console.log('errors',errs); await b.close();
})();
