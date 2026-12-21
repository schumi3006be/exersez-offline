// Noun drill: the Wiktionary extract, the checker, item generation, and a full session with stubbed AI.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const open=async(opts={}, claude)=>{
    const ctx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:2,...opts});
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(claude||(()=>{window.claude={use:async()=>null}}));
    await p.goto(APP); await p.waitForTimeout(300); return p;
  };
  const p=await open();

  // 1. Extract: size and irregular nouns.
  const ex=await p.evaluate(()=>({n:Object.keys(NOUNS).length,
    om:['pl','def','defpl','gd','gdpl','igd'].map(c=>nounForms('om',c)[0]),
    zi:['def','gd'].map(c=>nounForms('zi',c)[0]), stea:nounForms('stea','def')[0], tata:nounForms('tată','gd')[0],
    carte:['pl','gd','igd','igdpl'].map(c=>nounForms('carte',c)[0]), sora:nounForms('soră','gdpl')[0],
    missing:Object.keys(NOUNS).filter(l=>['pl','def','defpl','gd','gdpl','igd'].some(c=>!nounForms(l,c)[0]))}));
  console.log('nouns', ex.n, 'om', ex.om.join(' '), '| zi', ex.zi.join(' '), '| carte', ex.carte.join(' '));
  assert.ok(ex.n>=400); assert.deepStrictEqual(ex.missing,[]);
  assert.deepStrictEqual(ex.om,['oameni','omul','oamenii','omului','oamenilor','unui om']);
  assert.deepStrictEqual(ex.zi,['ziua','zilei']); assert.strictEqual(ex.stea,'steaua'); assert.strictEqual(ex.tata,'tatălui');
  assert.deepStrictEqual(ex.carte,['cărți','cărții','unei cărți','unor cărți']); assert.strictEqual(ex.sora,'surorilor');

  // 2. Checker.
  const chk=await p.evaluate(()=>{const c=(l,cell,g)=>{const r=nounCheck(l,cell,g); return [r.ok,!!r.diac,r.other||'',r.hint?'hint':'']};
    return {
      exact:c('casă','gd','casei'), caps:c('casă','gd','Casei'), diac:c('carte','gd','cartii'),
      otherNom:c('casă','gd','casa'), sgForDef:c('casă','def','casă'), plForGd:c('casă','gd','case'),
      typo:c('casă','gd','casie'), femUl:c('casă','gd','casului'), mascEi:c('oraș','gd','orașei'),
      stem:c('fată','defpl','fatele'), noArt:c('casă','igd','case'), wrongArt:c('oraș','igd','unei oraș'),
      defForGdpl:c('casă','gdpl','casele'), variant:c('tavan','pl','tavanuri'),
      hintFem:nounCheck('casă','gd','casului').hint, hintStem:nounCheck('fată','defpl','fatele').hint };
  });
  console.log('checker', JSON.stringify(chk));
  assert.deepStrictEqual(chk.exact,[true,false,'','']); assert.deepStrictEqual(chk.caps,[true,false,'','']);
  assert.deepStrictEqual(chk.diac,[true,true,'','']);
  assert.deepStrictEqual(chk.otherNom,[false,false,'def','']); assert.deepStrictEqual(chk.sgForDef,[false,false,'sg','']);
  assert.strictEqual(chk.plForGd[0],false); assert.strictEqual(chk.typo[0],false);
  assert.deepStrictEqual(chk.femUl,[false,false,'','hint']); assert.deepStrictEqual(chk.mascEi,[false,false,'','hint']);
  assert.deepStrictEqual(chk.stem,[false,false,'','hint']); assert.deepStrictEqual(chk.noArt,[false,false,'','hint']);
  assert.deepStrictEqual(chk.wrongArt,[false,false,'','hint']); assert.deepStrictEqual(chk.defForGdpl,[false,false,'defpl','']);
  assert.deepStrictEqual(chk.variant,[true,false,'','']);
  assert.ok(/Feminine nouns never take -ul/.test(chk.hintFem)); assert.ok(/fete/.test(chk.hintStem));

  // 3. al / a / ai / ale and gap sentences.
  const al=await p.evaluate(()=>[LANG.nouns.al.pick('m',false),LANG.nouns.al.pick('n',false),LANG.nouns.al.pick('f',false),LANG.nouns.al.pick('m',true),LANG.nouns.al.pick('n',true),LANG.nouns.al.pick('f',true)]);
  assert.deepStrictEqual(al,['al','al','a','ai','ale','ale']);
  const gaps=await p.evaluate(()=>({ok:nounGapSentence('Culoarea casei este albă.','casei','casă'), start:nounGapSentence('Casa e mare.','casa','casă'),
    twice:nounGapSentence('Casei îi trebuie un acoperiș, casei vechi.','casei','casă'), missing:nounGapSentence('Culoarea casa este albă.','casei','casă'),
    otherForm:nounGapSentence('Casa și culoarea casei.','casei','casă'), phrase:nounGapSentence('Am găsit fotografia unei case vechi.','unei case','casă'),
    sub:nounGapSentence('Casele noastre sunt mari.','case','casă')}));
  console.log('gaps', JSON.stringify(gaps));
  assert.strictEqual(gaps.ok,'Culoarea ___ este albă.'); assert.strictEqual(gaps.start,'___ e mare.');
  assert.strictEqual(gaps.twice,null); assert.strictEqual(gaps.missing,null); assert.strictEqual(gaps.otherForm,null);
  assert.strictEqual(gaps.phrase,'Am găsit fotografia ___ vechi.'); assert.strictEqual(gaps.sub,null);

  // 4. Item generation for every focus.
  const gen=await p.evaluate(()=>Object.keys(LANG.nouns.focus).map(f=>{const it=buildNounItems(f,10);
    return [f,it.length,it.map(x=>x.type).join(','),it.every(x=>x.answers&&x.answers[0]&&x.rules.every(k=>RULES[k]))]}));
  console.log('generation', JSON.stringify(gen));
  gen.forEach(([f,n,,ok])=>{assert.strictEqual(n,10); assert.ok(ok,f)});
  const alCheck=await p.evaluate(()=>{const out=[]; for(let i=0;i<40;i++){const it=nounAlItem(new Set()); const g=nounGender(it.noun.l); out.push(it.answers[0]===LANG.nouns.al.pick(g,it.noun.ownedPl)&&it.ro.includes(' '+it.answers[0]+' '))} return out.every(Boolean)});
  assert.ok(alCheck);

  // 5. A session in the UI: Practice → Noun drill → mixed. Answer the first items, one wrong.
  await p.evaluate(()=>{P.words['casă']={en:'house',seen:1,correct:1,box:1,due:0,last:0}; view='practice'; render()});
  await p.click('[data-act="tab"][data-v="ndrill"]'); await p.waitForTimeout(50);
  console.log('screen mentions saved words:', (await p.textContent('#view')).includes('including 1 of your saved words'));
  await p.screenshot({path:OUT+'/noun-screen.png'});
  await p.click('[data-act="ndrill"][data-f=""]'); await p.waitForTimeout(50);
  const shots={};
  for(let i=0;i<10;i++){
    const it=await p.evaluate(()=>({type:S.items[S.idx].type, answers:S.items[S.idx].answers, noun:S.items[S.idx].noun}));
    const wrong=i===0||i===3;
    if(it.type==='nal'){ const idx=['al','a','ai','ale'].indexOf(it.answers[0]); await p.click(`[data-act="mc"][data-i="${wrong?(idx+1)%4:idx}"]`) }
    else if(it.type==='ntable'){ for(let c=0;c<it.answers.length;c++) await p.fill('#c'+c, wrong&&c===1?'xx':it.answers[c]); await p.click('#checkBtn') }
    else { await p.fill('#ans', wrong?(await p.evaluate(l=>nounForms(l,'def')[0]==S.items[S.idx].answers[0]?nounForms(l,'sg')[0]:nounForms(l,'def')[0],it.noun.l)):it.answers[0]); if(!shots[it.type+(wrong?'-q':'')]){shots[it.type+(wrong?'-q':'')]=1; await p.screenshot({path:OUT+`/noun-${it.type}-question.png`})} await p.click('#checkBtn') }
    await p.waitForTimeout(30);
    if(wrong&&it.type!=='nal'&&it.type!=='ntable'){
      // A typed wrong answer first gets one more try: the card names the kind of form, not the answer.
      const tr=await p.textContent('#fb'); assert.ok(/Try once more/.test(tr)&&/is the form for/.test(tr),'retry card: '+tr.slice(0,160));
      assert.ok(!tr.includes(it.answers[0]),'retry card must not give the answer');
      if(!shots[it.type+'-retry']){shots[it.type+'-retry']=1; await p.locator('#fb').scrollIntoViewIfNeeded(); await p.screenshot({path:OUT+`/noun-${it.type}-retry.png`})}
      await p.click('[data-act="showAnswer"]'); await p.waitForTimeout(30);
    }
    const fb=await p.textContent('#fb');
    if(!shots[it.type]){shots[it.type]=1; await p.locator('#fb').scrollIntoViewIfNeeded(); await p.screenshot({path:OUT+`/noun-${it.type}${wrong?'-wrong':''}.png`})}
    if(wrong&&it.type!=='nal'&&it.type!=='ntable') assert.ok(/is “/.test(fb),'wrong answer names the other form: '+fb.slice(0,120));
    await p.click('[data-act="next"]'); await p.waitForTimeout(30);
  }
  const after=await p.evaluate(()=>({res:S.results.filter(x=>x===false).length, nouns:Object.keys(P.nouns).length, def:!!P.rules['case-def']||!!P.rules['case-plural'], mist:P.mistakes.filter(m=>m.item.noun).length, summary:document.querySelector('#view').textContent.includes('Session complete')}));
  console.log('session', JSON.stringify(after));
  assert.strictEqual(after.res,2); assert.ok(after.nouns>=8); assert.ok(after.summary); assert.ok(after.mist>=1);

  // 6. Mistake notebook item still renders and checks.
  const nb=await p.evaluate(()=>{const m=P.mistakes.find(m=>m.item.noun); startSession({kind:'notebook', items:[m.item]}); return S.items[0].type});
  console.log('notebook item type', nb);

  // 7. AI gap sentences: accepted when they contain the form once, otherwise the built-in sentence stays.
  const q=await open({colorScheme:'dark'},()=>{
    const s=async()=>'';
    s.json=async(prompt)=>{ const items=[...prompt.matchAll(/i=(\d+): form "([^"]+)"/g)].map(m=>({i:+m[1],form:m[2]}));
      return {items:items.map((x,k)=>k%2?{i:x.i,ro:'Nimic aici.',en:'Nothing here.'}:{i:x.i,ro:`Mă gândesc des la ${x.form} noastre.`,en:'AI sentence.'})} };
    window.claude={use:async n=>n==='sample'?s:null};
  });
  await q.waitForTimeout(200);
  await q.evaluate(()=>startSession({kind:'nouns', focus:'gd'})); await q.waitForTimeout(300);
  const ai=await q.evaluate(()=>S.items.filter(x=>x.type==='ngap').map(x=>x.src));
  console.log('gap sources', ai.join(','));
  assert.ok(ai.includes('ai')&&ai.includes('built-in'));
  // the first exercise on screen was never changed
  const gi=await q.evaluate(()=>{const i=S.items.findIndex(x=>x.type==='ngap'&&x.src==='ai'); S.idx=i; S.answered=false; render(); return i});
  await q.screenshot({path:OUT+'/noun-ngap-ai-dark.png'});
  await q.fill('#ans','x'); await q.click('#checkBtn'); await q.waitForTimeout(30);
  await q.click('[data-act="showAnswer"]'); await q.waitForTimeout(30);
  await q.locator('#fb').scrollIntoViewIfNeeded(); await q.screenshot({path:OUT+'/noun-feedback-dark.png'});

  // 8. Daily set: a "Noun forms" block of three items, ready without the AI.
  const d=await open();
  const daily=await d.evaluate(()=>{P.daily=null; startDaily();
    const D=P.daily, idx=D.plan.map((s,i)=>s.block==='nouns'?i:-1).filter(i=>i>=0);
    return {n:D.plan.length, idx, types:idx.map(i=>S.items[i]&&S.items[i].type), labels:idx.map(i=>slotLabel(D.plan[i])), saved:idx.every(i=>D.items[i]&&D.items[i].noun)}});
  console.log('daily', JSON.stringify(daily));
  assert.strictEqual(daily.idx.length,3); assert.deepStrictEqual(daily.types,['nform','ngap','nal']); assert.ok(daily.saved);
  await d.evaluate(i=>{S.idx=i; S.answered=false; render()},daily.idx[1]);
  await d.screenshot({path:OUT+'/noun-daily-gap.png'});
  await d.evaluate(()=>{S.idx=S.items.length; S.genDone=true; view='daily'; S=null; render()});
  console.log('daily plan lists noun block:', (await d.textContent('#view')).includes('Nouns'));

  console.log('errors',errs); await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
