// Answer-checking rules from the language settings (docs/specs/other-languages.md, item 5).
// Romanian: the -ă / -a article rule, hyphen clusters, typos outside the ending, all from LANG.
// Italian rules (agreed 19 Dec 2026, docs/research-notes/italian_specific.md §3) are tried by switching LANG's
// checking fields for a moment: accent pairs that make another word, apostrophe for accent, no typos in apostrophe
// words, and "a typo that makes another real word" (shown with the Romanian dictionary: parte for carte).
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:740}}); const errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}});
  await p.goto(APP); await p.waitForTimeout(300);
  const out=await p.evaluate(async()=>{
    const v=(u,a)=>{ const r=compare(u,[a]); return r.ok?(r.typo?'typo':r.diac?'diac':'ok'):r.article?'article':r.accent?'accent':'wrong' };
    const ro=[['casa','casa','ok'],['casă','casa','article'],['casa','casă','diac'],['cartea','carte','wrong'],['stiu','știu','diac'],
      ['prietin','prieten','wrong'],['maișna','mașina','typo'],['mașnia','mașina','wrong'],['s-a','și-a','wrong'],['l-as','l-aș','diac'],['sa','să','diac'],
      ['Mi-ar placea','Mi-ar plăcea','diac'],['frumoasă','frumoasa','article'],['o gara','o gară','diac'],['o gară','o gara','article'],['carte','parte','typo']]
      .map(([u,a,w])=>[u,a,w,v(u,a)]);
    // the same Romanian check for slips Claude reports (structured feedback)
    const kinds=[['casă','casa'],['stiu','știu'],['cartea','carte']].map(([f,t])=>slipKind(f,t,true));
    // Italian rules, for a moment
    const keep={slip:LANG.slip,pairs:LANG.pairs,aposAccent:LANG.aposAccent,typoRealWord:LANG.typoRealWord,noTypo:LANG.noTypo};
    Object.assign(LANG,{slip:[],pairs:[['e','è'],['si','sì'],['se','sé'],['ne','né'],['da','dà'],['la','là'],['li','lì'],['te','tè'],['parlo','parlò'],['faro','farò']],aposAccent:true,noTypo:/'/});
    PAIR_SET=null;
    const it=[['e','è','accent'],['è','e','accent'],['Lui e qui','Lui è qui','accent'],['parlo','parlò','accent'],['farò','faro','accent'],
      ['citta','città','diac'],['perchè','perché','diac'],["e'",'è','diac'],["piu'",'più','diac'],['pò',"po'",'diac'],
      ["un'amico",'un amico','wrong'],["dell'aqcua","dell'acqua",'wrong'],['aimco','amico','typo'],['amcio','amico','wrong'],['casa','casà','diac']]
      .map(([u,a,w])=>[u,a,w,v(u,a)]);
    const itKind=slipKind('e','è',true);
    // feedback for an accent mistake
    S={sid:'t',kind:'grammar',items:[{type:'gap',rules:['pp-dat-clitic'],instruction:'Fill the gap',prompt:'Lui ___ qui.',ro:'Lui è qui.',answers:['è']}],idx:0,results:[],total:1,genDone:true,opts:{kind:'grammar'}};
    view='session'; render();
    const res=compare('e',['è']); showFeedback(S.items[0],res,'e'); const fb=document.getElementById('fb').innerText.replace(/\s+/g,' ');
    const hints=retryHints(S.items[0],res,'e').hints.map(h=>h.label);
    // typo that makes another word, with the dictionary loaded
    await loadDict(); LANG.typoRealWord=true;
    const real=[['parte','carte'],['cxrte','carte']].map(([u,a])=>[u,a,v(u,a)]);
    Object.assign(LANG,keep); PAIR_SET=null;
    const back=v('casă','casa');
    return {ro, kinds, it, itKind, fb, hints, real, back};
  });
  for(const [u,a,w,g] of out.ro.concat(out.it)) if(w!==g) errs.push(`${u} for ${a}: ${g}, should be ${w}`);
  if(out.kinds.join()!=='article,slip,') errs.push('slipKind: '+out.kinds.join());
  if(out.itKind!=='') errs.push('slipKind e/è should be a real error');
  if(!/Not quite: the accent changes the word/.test(out.fb)||!/Accent: you wrote e, correct is è/.test(out.fb)) errs.push('feedback: '+out.fb);
  if(!out.hints.includes('Accent')) errs.push('retry hint: '+out.hints.join());
  if(out.real.map(x=>x[2]).join()!=='wrong,typo') errs.push('typo that makes a word: '+JSON.stringify(out.real));
  if(out.back!=='article') errs.push('Romanian rules not restored');
  console.log('romanian', out.ro.map(x=>x[0]+'→'+x[3]).join(' · '));
  console.log('italian', out.it.map(x=>x[0]+'→'+x[3]).join(' · '));
  console.log('real-word typos', JSON.stringify(out.real), '| feedback:', out.fb.slice(0,160));
  await p.screenshot({path:`${OUT}/answer-rules-accent.png`});
  console.log('errors', errs);
  await b.close();
})();
