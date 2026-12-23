// Language settings (docs/specs/other-languages.md, item 4): the engine reads LANG instead of Romanian details
// spread through the code. Runs a table of answer checks, word splits and look-ups and prints one JSON line,
// so the same table can be compared against an older copy of the app (node tests/lang-settings.test.js <file>).
const path = require('path');
const { chromium, APP } = require('./helpers');
const FILE = process.argv[2] ? 'file://' + path.resolve(process.argv[2]) : APP;
const CASES = [
  ['casa','casa'],['casă','casa'],['casa','casă'],['casa','casă',true],['Casa.','casa'],['fata','fată'],['fata','fata'],
  ['stiu','știu'],['ştiu','știu'],['TRENUL','trenul'],['merge','mergi'],['prieteni','prietenii'],['prietin','prieten'],
  ['s-a','și-a'],['l-as','l-aș'],['mi-ar','mi-ar'],['lucreaza','lucrează'],['dupa','după'],['sa','să'],
  ['Îmi place muzica','Îmi place muzica.'],['Imi place muzica','Îmi place muzica'],['„Bună ziua!”','Bună ziua'],
  ['cartea','carte'],['mașina mea','masina mea'],['o gară','o gara'],['frumoasa','frumoasă'],['frumoasă','frumoasa'],
];
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage(); const errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}});
  await p.goto(FILE); await p.waitForTimeout(300);
  const out=await p.evaluate(async cases=>{
    const res=cases.map(([u,a,d])=>{ const r=d?articleSlip(norm(u),norm(a),true):compare(u,[a]); return d?{slip:r===true||(typeof r==='number'&&r>=0)}:{ok:!!r.ok,diac:!!r.diac,typo:!!r.typo,article:!!r.article} });
    const words=wordToks('Mi-ar plăcea să-ți dau cartea, știi? Ş-a dus la Brașov – și-a luat café.').map(t=>t.t);
    const split=('Dă-mi pâinea, te rog!').split(WORD_RE).filter((x,i)=>i%2).join('|');
    const eng=['I will go to the shop.','Merg la magazin.','Am văzut the house'].map(isEnglishText);
    await loadDict(); const look=['știu','stiu','ştiu','s-a','fetei','Casa,'].map(w=>(dictFind(w)||[]).map(e=>e.lemma||e.w||e[0]).slice(0,2).join('/'));
    view='session'; S={sid:'t',kind:'grammar',items:[{type:'gap',rules:['pp-dat-clitic'],instruction:'x',prompt:'___ place.',ro:'Îmi place.',answers:['Îmi']}],idx:0,results:[],total:1,genDone:true,opts:{kind:'grammar'}}; render();
    const langs=[...document.querySelectorAll('[lang]')].map(e=>e.getAttribute('lang')).filter(l=>l!=='en').sort().filter((x,i,a)=>a.indexOf(x)===i);
    return {res, words, split, eng, look, langs, norm:norm(' „ŞTIU”, Ţara… '), greet:greeting().length>0};
  },CASES);
  console.log('lang-table', JSON.stringify(out));
  if(!process.argv[2]){   // the app in this repository: a few results that must hold
    const r=out.res, want=[[0,'ok',true],[1,'article',true],[2,'diac',true],[3,'slip',true],[13,'ok',false],[14,'ok',true],[26,'article',true]];
    for(const [i,k,v] of want) if(r[i][k]!==v) errs.push(`case ${i} ${CASES[i].join(' / ')}: ${k} should be ${v}`);
    if(out.words.join(' ')!=='Mi-ar plăcea să-ți dau cartea știi Ş-a dus la Brașov și-a luat café') errs.push('word split: '+out.words.join(' '));
    if(out.langs.join()!=='ro') errs.push('lang attributes: '+out.langs.join());
    if(out.norm!=='știu țara') errs.push('norm: '+out.norm);
    if(out.look[1]!==out.look[0]||out.look[2]!==out.look[0]) errs.push('look-up without or with old diacritics: '+out.look.join());
  }
  console.log('errors', errs);
  await b.close();
})();
