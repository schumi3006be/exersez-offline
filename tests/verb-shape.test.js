// Verb drill tenses from the language settings (docs/specs/other-languages.md, item 7).
// 1. Romanian results are unchanged: every verb's forms and explanation in every tense, seeded drill items,
//    the drill prompt, the chooser and the drill screen are hashed and compared with the hash taken from the
//    app before the tenses moved into LANG.verbs.
// 2. A small made-up shape (Italian-like: avere / essere per verb, a participle that agrees, a short row) works
//    through the same engine, by swapping LANG.verbs and VERBS for a moment.
const assert = require('assert');
const { chromium, APP } = require('./helpers');
const RO_HASH = 'ce1c48a4';   // taken from the app before item 7 (same evaluation, old TENSES/AUX code)
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const p=await (await b.newContext({viewport:{width:360,height:740}})).newPage(); p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}});
  await p.goto(APP); await p.waitForTimeout(300);

  const ro=await p.evaluate(()=>{
    P.level='A2';   // item 28: prompts follow the learner's level; A2 (old progress) reads as before
    let h=0x811c9dc5, n=0; const add=s=>{ s=JSON.stringify(s); for(let i=0;i<s.length;i++){h^=s.charCodeAt(i); h=Math.imul(h,16777619)>>>0} n++ };
    const tenses=['present','perfect','imperfect','future','osa','subj','cond','imp'];
    for(const r of VERBS){ const v=verbRow(r); add(v); for(const t of tenses) add([t,conjForms(v,t),conjExplain(v,t)]) }
    let seed=7; const rnd=Math.random; Math.random=()=>(seed=(seed*16807)%2147483647)/2147483647;
    for(const t of ['',...tenses]) add(verbItems(t,20));
    add(buildDrillPrompt(tenses,5)); add(drillHTML());
    for(const t of tenses){
      const it=verbItems(t,1)[0]; add(validDrill(JSON.parse(JSON.stringify(it))));
      S={sid:'t',kind:'drill',items:[it],idx:0,results:[],total:1,genDone:true,opts:{kind:'drill'}}; view='session'; render();
      add(document.querySelector('.verbhead').innerText+'|'+[...document.querySelectorAll('#conjtbl label')].map(x=>x.textContent).join(','));
      document.querySelectorAll('#conjtbl input').forEach((x,i)=>x.value=it.forms[i]); checkConj(it);
      add(document.querySelector('#fb').innerText.split('\n').slice(0,3));
    }
    Math.random=rnd; S=null; view='today'; render();
    return {hash:h.toString(16).padStart(8,'0'), n};
  });
  console.log('romanian', ro.n, 'results, hash', ro.hash);
  assert.strictEqual(ro.hash, RO_HASH);

  // 2. A made-up shape: row infinitive|gloss|aux|participle|present, avere / essere per verb, participle agrees with essere.
  const mk=await p.evaluate(()=>{
    const keepL=LANG.verbs, keepV=VERBS.slice();
    VERBS.length=0; VERBS.push('parlare|speak|avere|parlato|parlo,parli,parla,parliamo,parlate,parlano','andare|go|essere|andato|vado,vai,va,andiamo,andate,vanno');
    LANG.verbs={
      fields:['w','en','aux','part','pres'], lists:['pres'], persons:['io','tu','lui / lei','noi','voi','loro'],
      inf:w=>w, infEn:g=>'to '+g, drillTop:150,
      aux:{pp:{avere:['ho','hai','ha','abbiamo','avete','hanno'], essere:['sono','sei','è','siamo','siete','sono']}},
      compound:(a,base,v,i)=>a+' '+(v.aux==='essere'&&i>=3?base.replace(/o$/,'i'):base),
      tenses:{
        present:{label:'Presente', ex:'parlo', rule:'pres-irregular', note:'', forms:v=>v.pres, explain:v=>`io ${v.pres[0]}, loro ${v.pres[5]}.`},
        pp:{label:'Passato prossimo', ex:'ho parlato', rule:'past-pc', note:'', forms:v=>verbAux('pp',v,v.part), explain:v=>`${v.aux} + ${v.part}.`},
      },
    };
    const out={
      forms:VERBS.map(verbRow).map(v=>conjForms(v,'pp').join(',')), explain:conjExplain(verbRow(VERBS[1]),'pp'), none:conjForms(verbRow(VERBS[0]),'cond'),
      items:verbItems('',2).map(x=>[x.verb,x.verbEn,x.tense,x.rules.join('+'),x.forms.length].join(':')).sort(),
      valid:!!validDrill(verbItems('pp',1)[0]),
    };
    const it=verbItems('pp',2).find(x=>x.verb==='andare');
    S={sid:'t',kind:'drill',items:[it],idx:0,results:[],total:1,genDone:true,opts:{kind:'drill'}}; view='session'; render();
    out.screen=[...document.querySelectorAll('#conjtbl label')].map(x=>x.textContent).join(',')+' | '+document.querySelector('.verbhead').innerText.replace(/\s+/g,' ');
    document.querySelectorAll('#conjtbl input').forEach((x,i)=>x.value=it.forms[i]); checkConj(it); out.ok=S.results[0];
    view='drill'; render(); out.chooser=[...document.querySelectorAll('.chooser .choice')].map(x=>x.innerText.replace(/\s+/g,' ')).join(' / ');
    LANG.verbs=keepL; VERBS.length=0; VERBS.push(...keepV); S=null; view='today'; render();
    out.back=conjForms(VERBS.map(verbRow).find(x=>x.w==='face'),'perfect')[2];
    return out;
  });
  console.log('made-up', JSON.stringify(mk));
  assert.deepStrictEqual(mk.forms,['ho parlato,hai parlato,ha parlato,abbiamo parlato,avete parlato,hanno parlato','sono andato,sei andato,è andato,siamo andati,siete andati,sono andati']);
  assert.strictEqual(mk.explain,'essere + andato.'); assert.strictEqual(mk.none,null);
  assert.strictEqual(mk.items.length,2); assert.ok(mk.items.every(x=>/^(parlare|andare):to (speak|go):(present|pp):[a-z-]+:6$/.test(x)));
  assert.ok(mk.valid); assert.strictEqual(mk.ok,true);
  assert.strictEqual(mk.screen,'io,tu,lui / lei,noi,voi,loro | andareto go');
  assert.ok(/^Presente parlo/.test(mk.chooser)&&/Passato prossimo ho parlato/.test(mk.chooser), mk.chooser);
  assert.strictEqual(mk.back,'a făcut');
  console.log('errors', JSON.stringify(errs)); if(errs.length)process.exit(1);
  await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
