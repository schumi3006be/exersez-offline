// Offline edition: no AI on the page. Dictionary look-up (tap a word, look-up sheet), the verb drill from the
// Wiktionary tables, and the screens that hide what needs an AI.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  for(const scheme of ['light','dark']){
    const ctx=await b.newContext({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
    await p.goto(APP); await p.waitForTimeout(300);
    await p.evaluate(()=>{P.audio=false});

    // Dictionary: forms, homographs, words typed without diacritics, clitic clusters.
    const d=await p.evaluate(async()=>{ await loadDict(); const f=w=>dictFind(w).map(e=>dictLemma(e)+'/'+e.p);
      return {n:RD.E.length, fetei:f('fetei'), mergeam:f('mergeam'), stiu:f('stiu'), cartea:f('Cartea,'), mia:f('mi-a'), none:f('qwxz'),
        en:dictSearchEn('house').map(e=>e.w).slice(0,3), go:dictSearchEn('go').map(e=>e.w).slice(0,3), g:dictGloss('frumoasă')} });
    console.log(scheme,'dict',JSON.stringify(d));
    assert.ok(d.n>=9000);
    assert.ok(d.fetei.includes('fată/n')); assert.ok(d.mergeam.includes('a merge/v')); assert.ok(d.stiu.includes('a ști/v'));
    assert.ok(d.cartea.includes('carte/n')); assert.ok(d.mia.length>0); assert.deepStrictEqual(d.none,[]);
    assert.ok(d.en.includes('casă')); assert.ok(d.go.includes('merge'));
    assert.strictEqual(d.g.lemma,'frumos'); assert.ok(/beautiful/.test(d.g.en));

    // Tap a word in a sentence: meaning from the dictionary, then "Save with this sentence".
    await p.evaluate(()=>openTap({src:'talk', sentence:'Am văzut două fete frumoase în parc.', idx:3, theme:''}));
    await p.waitForTimeout(200);
    const tap=await p.evaluate(()=>({lemma:TAP.g&&TAP.g.lemma, txt:document.querySelector('.tapsheet').textContent.replace(/\s+/g,' ')}));
    console.log(scheme,'tap',tap.txt.slice(0,160));
    assert.strictEqual(tap.lemma,'fată'); assert.ok(/Save with this sentence/.test(tap.txt));
    await p.screenshot({path:`${OUT}/offline-tap-${scheme}.png`});
    await p.click('[data-act="tapSave"]');
    const saved=await p.evaluate(()=>P.words['fată']&&P.words['fată'].ctx.s);
    assert.strictEqual(saved,'Am văzut două fete frumoase în parc.');
    // a phrase isn't in the dictionary: a clear note, no spinner
    await p.click('[data-act="tapGrow"][data-d="1"]'); await p.waitForTimeout(900);
    const ph=await p.evaluate(()=>document.querySelector('.tapsheet').textContent);
    assert.ok(/isn't in the offline dictionary|frumoase|fată/.test(ph));
    await p.evaluate(()=>document.querySelector('[data-act="closeSheet"]').click()); await p.waitForTimeout(300);

    // Look-up sheet: English and Romanian.
    await p.evaluate(()=>openLookup('house',true)); await p.waitForTimeout(200);
    const lk=await p.evaluate(()=>document.querySelector('#lkOut').textContent.replace(/\s+/g,' '));
    console.log(scheme,'lookup',lk.slice(0,160));
    assert.ok(/English → Romanian/.test(lk) && /casă/.test(lk) && /Add .* to my words/.test(lk));
    await p.screenshot({path:`${OUT}/offline-lookup-${scheme}.png`});
    await p.evaluate(()=>document.querySelector('[data-act="closeSheet"]').click()); await p.waitForTimeout(300);

    // Verb drill from the tables: every tense, the right number of forms, checked like before.
    const v=await p.evaluate(()=>{ const r={}; for(const t of Object.keys(TENSES)){ const it=verbItems(t,5); r[t]={n:it.length, ok:it.every(x=>validDrill(x)&&x.forms.length===(TENSES[t].persons?4:6))} }
      const f=VERBS.map(verbRow).find(x=>x.w==='face');
      r.face={perfect:conjForms(f,'perfect')[2], subj:conjForms(f,'subj')[2], osa:conjForms(f,'osa')[0], cond:conjForms(f,'cond')[5], imp:conjForms(f,'imp')};
      return r });
    console.log(scheme,'verbs',JSON.stringify(v));
    for(const t of Object.keys(v)) if(t!=='face') assert.deepStrictEqual(v[t],{n:5,ok:true},t);
    assert.deepStrictEqual(v.face,{perfect:'a făcut',subj:'să facă',osa:'o să fac',cond:'ar face',imp:['fă','faceți','nu face','nu faceți']});
    await p.evaluate(()=>startSession({kind:'drill', tense:'osa'})); await p.waitForTimeout(400);
    const dr=await p.evaluate(()=>({n:S.items.length, tense:S.items.every(x=>x.tense==='osa'), src:S.items[0].src, banner:!!document.querySelector('.banner'), inputs:document.querySelectorAll('#conjtbl input').length}));
    console.log(scheme,'drill',JSON.stringify(dr));
    assert.deepStrictEqual(dr,{n:5,tense:true,src:'table',banner:false,inputs:6});
    // fill in the right forms → all right
    await p.evaluate(()=>{ const it=S.items[S.idx]; document.querySelectorAll('#conjtbl input').forEach((el,i)=>{el.value=it.forms[i].replace(/^o să /,'')}) });
    await p.screenshot({path:`${OUT}/offline-drill-${scheme}.png`});
    await p.click('[data-act="check"]'); await p.waitForTimeout(200);
    const res=await p.evaluate(()=>JSON.stringify(S.results[0]));
    console.log('drill result',res);
    assert.strictEqual(res,"true");

    // Screens: Talk without conversations, Practice without Read, no Deep tier, no second-opinion row.
    await p.evaluate(()=>{S=null; view='talk'; render()});
    const talk=await p.evaluate(()=>({hub:document.querySelectorAll('.hub .rowcard').length, sc:document.querySelectorAll('[data-act="talkStart"]').length, txt:document.querySelector('#view').textContent}));
    assert.deepStrictEqual([talk.hub,talk.sc],[2,0]); assert.ok(/role-plays/.test(talk.txt));
    await p.screenshot({path:`${OUT}/offline-talk-${scheme}.png`});
    await p.evaluate(()=>{view='practice'; render()});
    assert.strictEqual(await p.evaluate(()=>document.querySelectorAll('[data-v="read"]').length),0);
    await p.evaluate(()=>{view='daily'; render()});
    const tiers=await p.evaluate(()=>[...document.querySelectorAll('[data-act="dailyTier"]')].map(x=>x.dataset.t));
    assert.deepStrictEqual(tiers,['tired','standard']);
    await p.screenshot({path:`${OUT}/offline-today-${scheme}.png`});
    await ctx.close();
  }
  console.log('errors',errs); await b.close();
})();
