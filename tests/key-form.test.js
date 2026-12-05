// Answer-key check (a second cheap call corrects keys, accepts other right answers, swaps broken exercises that
// aren't on screen) and the "Right meaning, wrong form" verdict (own label, word memory kept, daily combo kept).
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const open=async(opts)=>{
    const ctx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:1,...opts});
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{window.__q=[]; window.__prompts=[]; const s=async()=>''; s.json=async(pr,o)=>{window.__prompts.push({pr,o}); return window.__q.shift()}; window.claude={use:async n=>n==='sample'?s:null}});
    await p.goto(APP); await p.waitForTimeout(300); await p.evaluate(()=>{P.audio=false});
    return p;
  };
  const gap={type:'gap',instruction:'Fill in the gap.',prompt:'Culoarea ___ e frumoasă.',ro:'Culoarea casei e frumoasă.',en:'The colour of the house is beautiful.',answers:['casei'],rules:['case-gd-f'],hint:'casă, gen.'};
  const mc={type:'mc',instruction:'Choose.',prompt:'Eu ___ la munte.',ro:'Eu merg la munte.',options:['merg','mergi','merge'],answers:['merg'],rules:['pres-irregular']};
  const tr={type:'translate',instruction:'Translate into Romanian',prompt:'I give the book to the girl.',ro:'Îi dau cartea fetei.',answers:['Îi dau cartea fetei.'],rules:['case-gd-f']};
  { const p=await open({});
    // applyKey: the pure rules
    const u=await p.evaluate(([gap,mc])=>{const c=x=>JSON.parse(JSON.stringify(x));
      const a=c(gap), r1=applyKey(a,{ok:false,also:['locuinței']});
      const b=c(gap), r2=applyKey(b,{ok:false,key:['mașinii'],problem:'x'});
      const m=c(mc), r3=applyKey(m,{ok:false,also:['mergem']});
      const m2=c(mc), r4=applyKey(m2,{ok:false,key:['merge'],full:'El merge la munte.'});
      const m3=c(mc), r5=applyKey(m3,{ok:false,key:['mergeți']});
      return {r1,a:a.answers, r2,b:[b.answers,b.ro], r3, r4,m2:[m2.answers,m2.ro], r5, ok:applyKey(c(gap),{ok:true}), drop:applyKey(c(gap),{ok:false,drop:true})}},[gap,mc]);
    assert.deepStrictEqual(u,{r1:'fixed',a:['casei','locuinței'],r2:'fixed',b:[['mașinii'],'Culoarea mașinii e frumoasă.'],r3:'drop',r4:'fixed',m2:[['merge'],'El merge la munte.'],r5:'drop',ok:'ok',drop:'drop'});
    // In a session: item 0 is on screen (only its key may change), item 1 is swapped for a built-in one.
    const s=await p.evaluate(async([gap,mc])=>{ startSession({items:[gap,mc,gap]}); S.genDone=true;
      __q.push({items:[{n:1,ok:false,also:['locuinței']},{n:2,ok:false,drop:true,problem:'two options fit'},{n:3,ok:true}]});
      const it0=S.items[0]; await checkKeys(S,[0,1,2]);
      const call=__prompts[__prompts.length-1];
      return {same:S.items[0]===it0, a0:S.items[0].answers, ok0:S.items[0].keyOk, swapped:S.items[1].type!=='mc'||S.items[1].prompt!==mc.prompt, ok1:S.items[1].keyOk, ok2:S.items[2].keyOk, log:S.keyLog, tier:call.o.modelTier, hasKey:/"key":\["casei"\]/.test(call.pr)}},[gap,mc]);
    console.log('session check',JSON.stringify(s));
    assert.deepStrictEqual(s,{same:true,a0:['casei','locuinței'],ok0:true,swapped:true,ok1:true,ok2:true,log:{checked:3,fixed:1,dropped:1},tier:'quick',hasKey:true});
    // A drop verdict on the exercise on screen leaves it alone; checked items aren't checked again.
    const s2=await p.evaluate(async([mc])=>{ startSession({items:[mc]}); S.genDone=true; const it=S.items[0];
      __q.push({items:[{n:1,ok:false,drop:true}]}); await checkKeys(S,[0]); const n=__prompts.length;
      await checkKeys(S,[0]); return {same:S.items[0]===it, again:__prompts.length-n}},[mc]);
    assert.deepStrictEqual(s2,{same:true,again:1},'unchecked on drop-while-shown, so a later batch may ask again');
    // Daily set: the checked key is saved into today's set.
    const d=await p.evaluate(async g=>{P.daily=null; const D=ensureDaily(); const it=JSON.parse(JSON.stringify(g)); D.items[1]=JSON.parse(JSON.stringify(g));
      S={sid:'d',kind:'daily',items:D.plan.map((_,i)=>i===1?it:null),results:[],idx:0,total:D.plan.length,genDone:true,opts:{kind:'daily'}};
      __q.push({items:[{n:1,ok:false,also:['locuinței']}]}); await checkKeys(S,[1]); return [P.daily.items[1].answers, P.daily.items[1].keyOk]},gap);
    assert.deepStrictEqual(d,[['casei','locuinței'],true]);
    // The local answer still decides: the extra answer from the check is accepted.
    await p.evaluate(g=>{startSession({items:[g]}); S.genDone=true; S.items[0].answers.push('locuinței')},gap);
    await p.fill('#ans','locuinței'); await p.click('[data-act="check"]'); await p.waitForTimeout(200);
    assert.strictEqual(await p.evaluate(()=>S.results[0]),true);
    await p.context().close();
  }
  for(const scheme of ['light','dark']){
    const p=await open({colorScheme:scheme});
    // Gap: right stem, wrong ending → own verdict on the retry card, and on the final feedback.
    await p.evaluate(g=>{startSession({items:[g,{...g}]}); S.genDone=true},gap);
    await p.fill('#ans','casa'); await p.click('[data-act="check"]'); await p.waitForTimeout(200);
    const r=await p.evaluate(()=>document.querySelector('#fb').innerText.replace(/\s+/g,' '));
    assert.ok(/^Right meaning, wrong form\. Try once more/.test(r)&&/(Form: The words are right|Ending: Right word)/i.test(r),r);
    await p.screenshot({path:`${OUT}/form-retry-${scheme}.png`});
    await p.fill('#ans','casă'); await p.click('[data-act="check"]'); await p.waitForTimeout(200);
    const f=await p.evaluate(()=>document.querySelector('#fb .verdict').textContent);
    assert.strictEqual(f,'Right meaning, wrong form');
    await p.screenshot({path:`${OUT}/form-final-${scheme}.png`,fullPage:true});
    // A different word is just "Not quite".
    await p.click('[data-act="next"]'); await p.waitForTimeout(100);
    await p.fill('#ans','mașinii'); await p.click('[data-act="check"]'); await p.waitForTimeout(200);
    assert.ok(/^Not quite\. Try once more/.test(await p.evaluate(()=>document.querySelector('#fb').innerText)));
    await p.context().close();
  }
  { const p=await open({});
    // Word item: wrong form keeps the word's memory (seen +1, not right); the rule-free item gets no points.
    const w=await p.evaluate(()=>{P.words['casă']={en:'house',seen:3,correct:2,s:4,d:5,last:Date.now()-3*86400000,due:Date.now(),box:2};
      startSession({kind:'vocab',items:[{type:'word',instruction:'Translate',prompt:'the house',ro:'casa',answers:['casa'],words:[{ro:'casă',en:'house'}],theme:''}]}); S.genDone=true; return P.words['casă'].s});
    await p.fill('#ans','casei'); await p.click('[data-act="check"]'); await p.waitForTimeout(150);
    await p.fill('#ans','casele'); await p.click('[data-act="check"]'); await p.waitForTimeout(150);
    const w2=await p.evaluate(()=>({v:document.querySelector('#fb .verdict').textContent, s:P.words['casă'].s, seen:P.words['casă'].seen, c:P.words['casă'].correct, note:document.querySelector('#fb').innerText.includes('keeps its review level')}));
    console.log('word form',JSON.stringify(w2));
    assert.deepStrictEqual(w2,{v:'Right meaning, wrong form',s:w,seen:4,c:2,note:true});
    // Graded translation: "meaning":"same" with only a case edit → form; a word-choice edit → not.
    const g1=await p.evaluate(()=>readGrade('Îi dau cartea fata.',{verdict:'wrong',meaning:'same',corrected:'Îi dau cartea fetei.',edits:[{from:'fata',to:'fetei',cat:'case',rule:'case-gd-f',why:'Dative.'}]}));
    const g2=await p.evaluate(()=>readGrade('Îi dau masa fetei.',{verdict:'wrong',meaning:'different',corrected:'Îi dau cartea fetei.',edits:[{from:'masa',to:'cartea',cat:'word',why:'Book.'}]}));
    assert.deepStrictEqual([g1.form,g2.form],[true,false]);
    assert.ok(await p.evaluate(()=>/"meaning":"same"\|"different"/.test(gradePrompt({type:'translate',prompt:'x',answers:['y'],rules:[]},'z',false))));
    // Daily: the combo survives a right-meaning answer, without points.
    const c=await p.evaluate(tr=>{ensureDaily(); P.daily.combo=4; S={sid:'d',kind:'daily',items:[tr],results:[],idx:0,total:1,genDone:true,opts:{kind:'daily'}};
      const res={ok:false,form:true}; scoreAnswer(tr,res); return {combo:P.daily.combo, kept:res.keptCombo, gain:res.gain||0}},tr);
    assert.deepStrictEqual(c,{combo:4,kept:4,gain:0});
    await p.context().close();
  }
  await b.close();
  console.log('errors',JSON.stringify(errs));
  if(errs.length)process.exit(1);
})().catch(e=>{console.error(e); process.exit(1)});
