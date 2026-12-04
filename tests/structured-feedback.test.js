// Structured feedback (roadmap item 2): edit checking, diff highlighting, grading, retry before reveal, Talk mode.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const open=async(opts={})=>{
    const ctx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:2,...opts});
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{
      // Stubbed Claude: replies are queued by the test; every prompt is kept.
      window.__q=[]; window.__prompts=[];
      const s=async()=>''; s.json=async prompt=>{ window.__prompts.push(prompt); const r=window.__q.shift(); return typeof r==='function'?r(prompt):r };
      window.claude={use:async n=>n==='sample'?s:null};
    });
    await p.goto(APP); await p.waitForTimeout(300);
    await p.evaluate(()=>{P.audio=false});
    return p;
  };
  const p=await open();

  // 1. cleanEdits: invented, no-op and empty edits go; diacritic-only becomes a slip; -ă/-a is the article.
  const ce=await p.evaluate(()=>{
    const a=cleanEdits('L-aș spune să vine cu noi','I-aș spune să vină cu noi',[
      {from:'L-aș',to:'I-aș',cat:'pronoun',rule:'cond-clitic',why:'Dative.'},
      {from:'vine',to:'vină',cat:'tense-mood',rule:'subj-forms',why:'Subjunctive.',hint:'Use vină here'},
      {from:'merge',to:'meargă',cat:'verb-form',why:'invented'},
      {from:'cu',to:'cu',cat:'word',why:'no-op'}, {from:'noi',to:'Noi',cat:'word',why:'capital only'},
      {from:'',to:'',cat:'word'}, {from:'spune',to:'spun',cat:'verb-form',rule:'bogus',why:'not in the correction'}, 'junk']);
    const slip=cleanEdits('Vreau sa vin','Vreau să vin',[{from:'sa',to:'să',cat:'word',why:''}]);
    const art=cleanEdits('Închideți fereastră','Închideți fereastra',[{from:'fereastră',to:'fereastra',cat:'slip',why:''}]);
    const fake=cleanEdits('Vreau să vine','Vreau să vină',[{from:'vine',to:'vină',cat:'slip',why:''}]);
    const typo=cleanEdits('Propietarul vrea','Proprietarul vrea',[{from:'Propietarul',to:'Proprietarul',cat:'slip',why:''}]);
    return {a:a.map(e=>[e.from,e.to,e.cat,e.rule,e.hint]), slip:slip[0].cat, art:art[0].cat, fake:fake[0].cat, typo:typo[0].cat};
  });
  console.log('cleanEdits', JSON.stringify(ce));
  assert.deepStrictEqual(ce.a,[['L-aș','I-aș','pronoun','cond-clitic',''],['vine','vină','tense-mood','subj-forms','']]);
  assert.strictEqual(ce.slip,'slip'); assert.strictEqual(ce.art,'article'); assert.strictEqual(ce.fake,'other'); assert.strictEqual(ce.typo,'slip');

  // Pronoun clusters are not typos: s-a for și-a, l-aș for i-aș are errors; ordinary typos still pass.
  const cl=await p.evaluate(()=>[compare('Sora mea s-a cumpărat o geacă',['Sora mea și-a cumpărat o geacă']).ok, compare('L-aș spune',['I-aș spune']).ok, compare('Propietarul vrea',['Proprietarul vrea']).ok]);
  assert.deepStrictEqual(cl,[false,false,true]);

  // 2. Diff highlighting on real mistakes.
  const df=await p.evaluate(()=>({
    refl:diffHTML('Ieri sora mea s-a cumpărat un palton nou.','Ieri sora mea și-a cumpărat un palton nou.'),
    gd:diffHTML('casa','casei'),
    ins:diffHTML('Merg la bancă să schimb niște euro','Merg la bancă ca să schimb niște euro.'),
    del:diffHTML('Recomandarea al chelnerului a fost bună','Recomandarea chelnerului a fost bună'),
    punct:diffHTML('Ploua, deci am rămas acasă','ploua deci am rămas acasă.'),
    noisy:diffHTML('Mă duc acasă acum','Vreau să cumpăr o pâine mare')}));
  console.log('diff', df.refl.fixed, '|', df.gd.mine, '→', df.gd.fixed, '|', df.ins.mine);
  assert.ok(df.refl.fixed.includes('<ins class="dx">și</ins>-a')&&df.refl.changed===1);
  assert.strictEqual(df.gd.fixed,'cas<ins class="dx">ei</ins>'); assert.strictEqual(df.gd.mine,'cas<del class="dx">a</del>');
  assert.ok(df.ins.fixed.includes('<ins class="dx">ca</ins>')&&df.ins.mine.includes('dgap'));
  assert.ok(df.del.mine.includes('<del class="dx">al</del>')&&!df.del.fixed.includes('al '));
  assert.strictEqual(df.punct.changed,0); assert.ok(df.noisy.noisy);

  // 3. Grading: examples in the prompt, "wrong but unchanged" asks again, then counts as correct.
  const gr=await p.evaluate(async()=>{
    const item={type:'translate',prompt:'I would tell him to come with us.',answers:['I-aș spune să vină cu noi.'],rules:['cond-clitic','subj-forms']};
    __q.push({verdict:'wrong',corrected:'I-aș spune să vină cu noi.',edits:[],feedback:''},{verdict:'wrong',corrected:'I-aș spune să vină cu noi',edits:[]});
    const same=await gradeWithClaude(item,'I-aș spune să vină cu noi');
    const prompts=__prompts.slice(); __prompts.length=0;
    __q.push({verdict:'wrong',corrected:'I-aș spune să vine cu noi.',edits:[]},{verdict:'wrong',corrected:'I-aș spune să vină cu noi.',edits:[{from:'vine',to:'vină',cat:'tense-mood',rule:'subj-forms',why:'After să: subjunctive.'}]});
    const second=await gradeWithClaude(item,'I-aș spune să vine cu noi');
    __q.push({verdict:'wrong',corrected:'I-aș spune să vină cu noi.',edits:[{from:'vina',to:'vină',cat:'slip',why:''}]});
    const slips=await gradeWithClaude(item,'I-as spune sa vina cu noi');
    __q.push({verdict:'wrong',corrected:'I-aș spune să vină cu noi.',edits:[]});
    const nowhy=await gradeWithClaude(item,'I-aș spune să vine cu noi');
    return {same, n:prompts.length, again:prompts[1].includes('Important: a previous check'), ex:prompts[0].includes('Learner wrote: L-aș spune să vine cu noi la lac.'),
      spec:prompts[0].includes('"cat" = one of'), second, slips, nowhy};
  });
  console.log('grade', JSON.stringify({same:gr.same.ok, n:gr.n, second:[gr.second.ok,gr.second.edits.length], slips:[gr.slips.ok,gr.slips.claudeSlips], nowhy:gr.nowhy.edits}));
  assert.ok(gr.same.ok&&/nothing to change/.test(gr.same.claude)); assert.strictEqual(gr.n,2); assert.ok(gr.again&&gr.ex&&gr.spec);
  assert.strictEqual(gr.second.ok,false); assert.strictEqual(gr.second.edits[0].rule,'subj-forms');
  assert.ok(gr.slips.ok&&gr.slips.claudeSlips);
  assert.strictEqual(gr.nowhy.ok,false); assert.deepStrictEqual(gr.nowhy.edits.map(e=>[e.from,e.to]),[['vine','vină']]);

  // 4. Retry before reveal on a translation: hints, his text kept, then right on the second try.
  const tr={type:'translate',instruction:'Translate into Romanian.',prompt:'I would tell him to come with us.',ro:'I-aș spune să vină cu noi.',answers:['I-aș spune să vină cu noi.'],rules:['cond-clitic','subj-forms'],explain:'Dative clitic and subjunctive.'};
  await p.evaluate(it=>{P.rules['cond-clitic']={seen:5,correct:3,box:2,due:0}; P.xp=0; window.__answered=P.answered; startSession({items:[it,{...it}]}); S.genDone=true},tr);
  await p.evaluate(()=>__q.push({verdict:'wrong',corrected:'I-aș spune să vină cu noi.',edits:[
    {from:'L-aș',to:'I-aș',cat:'pronoun',rule:'cond-clitic',why:'"Tell him" takes the dative: i-aș.',hint:'Him as receiver: which case?'},
    {from:'vine',to:'vină',cat:'tense-mood',rule:'subj-forms',why:'After să: să vină.',hint:'What follows să?'}],feedback:''}));
  await p.fill('#ans','L-aș spune să vine cu noi.'); await p.click('#checkBtn'); await p.waitForTimeout(80);
  const r1=await p.evaluate(()=>({fb:document.querySelector('#fb').textContent, marks:[...document.querySelectorAll('#fb mark.dx')].map(m=>m.textContent),
    val:document.querySelector('#ans').value, dis:document.querySelector('#ans').disabled, res:S.results[0], answered:P.answered-window.__answered, show:!!document.querySelector('[data-act="showAnswer"]')}));
  console.log('retry card', JSON.stringify(r1.marks), r1.fb.replace(/\s+/g,' ').slice(0,200));
  assert.ok(/Try once more/.test(r1.fb)&&/Pronoun/.test(r1.fb)&&/What follows să/.test(r1.fb));
  assert.deepStrictEqual(r1.marks,['L-aș','vine']); assert.ok(!r1.fb.includes('I-aș')&&!r1.fb.includes('vină'),'no answer in the retry card');
  assert.strictEqual(r1.val,'L-aș spune să vine cu noi.'); assert.strictEqual(r1.dis,false); assert.strictEqual(r1.res,undefined); assert.strictEqual(r1.answered,0); assert.ok(r1.show);
  await p.locator('#fb').scrollIntoViewIfNeeded(); await p.screenshot({path:OUT+'/fb-retry.png'});
  // a redraw (an exercise arriving, sync) keeps the card and his text
  await p.fill('#ans','I-aș spune să vină cu no'); await p.evaluate(()=>render()); await p.waitForTimeout(30);
  assert.strictEqual(await p.inputValue('#ans'),'I-aș spune să vină cu no'); assert.ok(/Try once more/.test(await p.textContent('#fb')));
  await p.fill('#ans','I-aș spune să vină cu noi'); await p.click('#checkBtn'); await p.waitForTimeout(80);
  const r2=await p.evaluate(()=>({fb:document.querySelector('#fb').textContent, res:S.results[0], box:P.rules['cond-clitic'].box, seen:P.rules['cond-clitic'].seen, correct:P.rules['cond-clitic'].correct, xp:P.xp, calls:__prompts.length, undo:!!document.querySelector('[data-act="retryItem"]')}));
  console.log('second try', JSON.stringify({...r2, fb:r2.fb.replace(/\s+/g,' ').slice(0,90)}));
  assert.strictEqual(r2.res,true); assert.ok(/Second try/.test(r2.fb)); assert.strictEqual(r2.box,2); assert.strictEqual(r2.seen,6); assert.strictEqual(r2.correct,4); assert.strictEqual(r2.xp,3);

  // 5. Gap: wrong twice → wrong, full feedback with the letters that differ; memory drops (FSRS lapse); no extra take-back.
  const gap={type:'gap',instruction:'Fill in the gap.',prompt:'Culoarea ___ e frumoasă.',ro:'Culoarea casei e frumoasă.',answers:['casei'],rules:['case-gd-f']};
  await p.evaluate(it=>{P.rules['case-gd-f']={seen:4,correct:4,box:3,due:0}; S=null; startSession({items:[it,{...it},{...it}]}); S.genDone=true},gap);
  await p.fill('#ans','casa'); await p.press('#ans','Enter'); await p.waitForTimeout(40);
  const g1=await p.evaluate(()=>({fb:document.querySelector('#fb').textContent, mine:document.querySelector('#fb .mine .ro').innerHTML}));
  console.log('gap retry', g1.mine, '|', g1.fb.replace(/\s+/g,' ').slice(0,140));
  assert.ok(/Ending/.test(g1.fb)&&!g1.fb.includes('casei')); assert.strictEqual(g1.mine,'cas<mark class="dx">a</mark>');
  await p.press('#ans','Enter'); await p.waitForTimeout(40);
  const g2=await p.evaluate(()=>({fb:document.querySelector('#fb').innerHTML, res:S.results[0], box:P.rules['case-gd-f'].box, undo:!!document.querySelector('[data-act="retryItem"]')}));
  assert.strictEqual(g2.res,false); assert.ok(g2.box<3,'lower memory level after a lapse'); assert.ok(g2.fb.includes('cas<ins class="dx">ei</ins>')); assert.ok(!g2.undo,'the retry replaced the take-back');
  await p.locator('#fb').scrollIntoViewIfNeeded(); await p.screenshot({path:OUT+'/fb-gap-wrong.png'});
  // "Show answer" on the retry card
  await p.click('[data-act="next"]'); await p.fill('#ans','casa'); await p.click('#checkBtn'); await p.click('[data-act="showAnswer"]'); await p.waitForTimeout(30);
  assert.strictEqual(await p.evaluate(()=>S.results[1]),false);
  // "I wasn't finished" takes back the first answer without using the retry, once
  await p.click('[data-act="next"]'); await p.fill('#ans','ca'); await p.click('#checkBtn'); await p.waitForTimeout(30);
  await p.click('[data-act="notFinished"]'); await p.waitForTimeout(30);
  const nf=await p.evaluate(()=>({fb:document.querySelector('#fb').textContent, val:document.querySelector('#ans').value, check:!!document.querySelector('#checkBtn')}));
  assert.strictEqual(nf.fb,''); assert.strictEqual(nf.val,'ca'); assert.ok(nf.check);
  await p.fill('#ans','casă'); await p.click('#checkBtn'); await p.waitForTimeout(30);
  const nf2=await p.evaluate(()=>({fb:document.querySelector('#fb').textContent, link:!!document.querySelector('[data-act="notFinished"]')}));
  assert.ok(/Try once more/.test(nf2.fb)&&!nf2.link);

  // 6. Multiple choice and tiles reveal at once; tiles show the word diff.
  const tiles={type:'tiles',prompt:'The waiter\'s recommendation was good.',ro:'Recomandarea chelnerului a fost bună',answers:['Recomandarea chelnerului a fost bună'],tiles:['Recomandarea','al','chelnerului','a','fost','bună'],rules:['case-al']};
  await p.evaluate(it=>{S=null; startSession({items:[it]}); S.genDone=true; const t=S.items[0]._tiles; ['Recomandarea','al','chelnerului','a','fost','bună'].forEach(w=>S.tilePicks.push(t.indexOf(w)))},tiles);
  await p.click('#checkBtn'); await p.waitForTimeout(30);
  const tf=await p.evaluate(()=>document.querySelector('#fb').innerHTML);
  assert.ok(!/Try once more/.test(tf)&&tf.includes('<del class="dx">al</del>'));

  // 7. Half points in the daily set.
  const dp=await p.evaluate(()=>{ S={kind:'daily'}; P.daily=Object.assign(P.daily||{},{combo:0,points:0}); const r1={ok:true,second:true}, r2={ok:true}; scoreAnswer({block:'grammar'},r1); scoreAnswer({block:'challenge'},r2); return [r1.gain,r2.gain,P.daily.combo] });
  console.log('daily gains', dp); assert.deepStrictEqual(dp,[5,20,2]);
  await p.evaluate(()=>{S=null; view='home'; render()});

  // 8. Talk mode (accuracy): edits shown with categories; invented and no-op edits dropped; a no-change "correction" is clean.
  await p.evaluate(()=>{ __q.push({check:null,reply:'Bună seara! Ce doriți?',reply_en:'Good evening! What would you like?'}); TALK_MODE='accuracy'; startChat(SCENARIOS.find(s=>s.id==='restaurant')) });
  await p.waitForTimeout(60);
  await p.evaluate(()=>__q.push({check:{ok:false,corrected:'Aș vrea o ciorbă și nota, vă rog.',edits:[
    {from:'Vreau',to:'Aș vrea',cat:'word',rule:'cond-polite',why:'Aș vrea is the polite way to ask.'},
    {from:'factura',to:'nota',cat:'word',rule:'ff-en',why:'In a restaurant the bill is nota.'},
    {from:'ciorbă',to:'ciorbă',cat:'article',why:'no-op'},{from:'apă',to:'apa',cat:'article',why:'invented'}]},reply:'Imediat!',reply_en:'Right away!'}));
  await p.fill('#chatIn','Vreau o ciorbă și factura, vă rog.'); await p.press('#chatIn','Enter'); await p.waitForTimeout(40);
  // Enter in the Talk box is a new line, not Send (agreed rule for textareas)
  if(await p.evaluate(()=>CHAT.turns.some(t=>t.role==='me'))) throw new Error('Enter sent the Talk message');
  await p.fill('#chatIn','Vreau o ciorbă și factura, vă rog.'); await p.click('[data-act="chatSend"]'); await p.waitForTimeout(80);
  const tk=await p.evaluate(()=>({corr:document.querySelector('.corr').innerText, items:document.querySelectorAll('.corr .edits li').length, ins:document.querySelectorAll('.corr ins.dx').length, mist:P.mistakes.filter(m=>m.item.src==='talk').length}));
  console.log('talk', JSON.stringify(tk));
  assert.strictEqual(tk.items,2); assert.ok(/WORD CHOICE|Word choice/.test(tk.corr)); assert.ok(tk.ins>=2); assert.strictEqual(tk.mist,0);   // the notebook only gets errors picked for the end-of-chat report
  await p.screenshot({path:OUT+'/fb-talk.png'});
  await p.evaluate(()=>__q.push({check:{ok:false,corrected:'Mulțumesc frumos!',edits:[]},reply:'Cu plăcere!',reply_en:'You are welcome!'}));
  await p.fill('#chatIn','Mulțumesc frumos!'); await p.click('[data-act="chatSend"]'); await p.waitForTimeout(80);
  const clean=await p.evaluate(()=>CHAT.turns.filter(t=>t.role==='me').map(t=>t.check.ok));
  assert.deepStrictEqual(clean,[false,true]);

  // 9. Dark mode screenshots of the retry card and the final feedback.
  const d=await open({colorScheme:'dark'});
  await d.evaluate(it=>{startSession({items:[it]}); S.genDone=true; __q.push({verdict:'wrong',corrected:'Ieri sora mea și-a cumpărat un palton nou.',edits:[{from:'s-a',to:'și-a',cat:'pronoun',rule:'refl-past',why:'"Bought herself" is a dative reflexive: și-a cumpărat.',hint:'For herself: which reflexive pronoun?'}]},
    {verdict:'wrong',corrected:'Ieri sora mea și-a cumpărat un palton nou.',edits:[{from:'s-a',to:'și-a',cat:'pronoun',rule:'refl-past',why:'"Bought herself" is a dative reflexive: și-a cumpărat.'},{from:'paltonul',to:'un palton',cat:'article',rule:'case-def',why:'"A new coat": un palton, without the article.'}]})},
    {type:'translate',instruction:'Translate into Romanian.',prompt:'Yesterday my sister bought herself a new coat.',ro:'Ieri sora mea și-a cumpărat un palton nou.',answers:['Ieri sora mea și-a cumpărat un palton nou.'],rules:['refl-past']});
  await d.fill('#ans','Ieri sora mea s-a cumpărat un palton nou'); await d.click('#checkBtn'); await d.waitForTimeout(80);
  await d.locator('#fb').scrollIntoViewIfNeeded(); await d.screenshot({path:OUT+'/fb-retry-dark.png'});
  await d.fill('#ans','Ieri sora mea s-a cumpărat paltonul nou'); await d.click('#checkBtn'); await d.waitForTimeout(80);
  const dk=await d.evaluate(()=>({res:S.results[0], items:document.querySelectorAll('#fb .edits li').length}));
  assert.strictEqual(dk.res,false); assert.strictEqual(dk.items,2);
  await d.locator('#fb .diff').scrollIntoViewIfNeeded(); await d.screenshot({path:OUT+'/fb-final-dark.png'});

  console.log('errors',errs); assert.deepStrictEqual(errs,[]);
  await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
