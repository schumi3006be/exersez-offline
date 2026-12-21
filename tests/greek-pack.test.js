// Greek test pack (docs/specs/other-languages.md, item 8; not shipped): proves the engine works with a non-Latin script.
// A copy of the app with Greek LANG letter settings is written to tests/out/ and opened, so the
// regexes built from LANG at load (WORD_RE, PUNCT_RE, DIAC_RE, FIX_RE, FOLD_RE) are Greek too.
// Checks word splitting, tonos forgiven like diacritics, final ς = σ, ";" as the question mark, lower-casing
// (Σ → σ / ς), and a font that shows Greek (screenshot of an exercise at 360×740, light mode).
const fs = require('fs'), path = require('path');
const { chromium, OUT } = require('./helpers');
const GREEK = `Object.assign(LANG,{
  code:'el', name:'Greek', own:'Ελληνικά', tts:'el-GR',
  special:'άέήίόύώϊϋΐΰ', fix:{'µ':'μ'}, punct:'.,!;:«»()…·"', join:'', fold:{'ς':'σ'},
  ending:2, noTypo:null, slip:[], pairs:[], aposAccent:false, typoRealWord:false,
  say:{sample:'Καλημέρα, τι κάνεις;', greet:['Καλημέρα','Καλησπέρα','Καλησπέρα'], writeHere:'Γράψε εδώ…', perfect:'Τέλεια μέρα!', done:'Τέλος για σήμερα!'},
});
`;
(async()=>{
  const src = fs.readFileSync(path.resolve(__dirname, '../app/exersez.html'), 'utf8');
  const html = src.replace(/(const LANG=\{[\s\S]*?\n\};\n)/, '$1'+GREEK);   // Greek letter settings over the Romanian ones (noun and verb table shapes stay Romanian)
  if (html === src) throw new Error('LANG block not found');
  const file = path.join(OUT, 'greek.html'); fs.writeFileSync(file, html);
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:740}}); const errs=[];
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}; try{localStorage.setItem('exersez-appearance','light')}catch(e){}});
  await p.goto('file://'+file); await p.waitForTimeout(300);
  const out=await p.evaluate(async()=>{
    const v=(u,a)=>{ const r=compare(u,[a]); return r.ok?(r.typo?'typo':r.diac?'diac':'ok'):'wrong' };
    // a few rules, nouns (with articles), verbs and exercises
    RULES['el-art']={t:'pp',label:'Definite article',ex:'ο, η, το'};
    RULES['el-pres']={t:'pp',label:'Present tense',ex:'γράφω, γράφεις, γράφει'};
    const nouns=[['ο δρόμος','road'],['η θάλασσα','sea'],['το παιδί','child']], verbs=['γράφω','γράφεις','γράφει','γράφουμε','γράφετε','γράφουν'];
    const checks=[
      ['ο δρόμος','ο δρόμος','ok'],['ο δρομος','ο δρόμος','diac'],['Ο ΔΡΟΜΟΣ','ο δρόμος','diac'],  // tonos left out (capitals carry none)
      ['ο δρόμοσ','ο δρόμος','diac'],['Πού είναι η θάλασσα;','Πού είναι η θάλασσα','ok'],         // final σ for ς; ";" is punctuation
      ['Πού είναι η θάλασσα\u037E','Πού είναι η θάλασσα;','ok'],                                  // Greek question mark U+037E
      ['το παιδι','το παιδί','diac'],['γραφουμε','γράφουμε','diac'],['γρφουμε','γράφουμε','typo'],
      ['γράφει','γράφεις','wrong'],['γράφετε','γράφουμε','wrong'],['το µωρό','το μωρό','ok'],      // micro sign → μ
      ['η θαλασσα','ο δρόμος','wrong']];
    const res=checks.map(([u,a,w])=>[u,a,w,v(u,a)]);
    const low=[lower('ΟΔΟΣ'),lower('ΣΟΦΟΣ ΠΑΙΔΙ'),fold('Ο ΔΡΌΜΟΣ'),norm('Τι κάνεις;')];
    const words='Καλημέρα, τι κάνεις; Είμαι καλά.'.split(WORD_RE).filter((x,i)=>i%2);
    const diacT=[DIAC_RE.test('δρόμος'),DIAC_RE.test('δρομος'),DIAC_RE.test('Ά')];
    // an exercise on screen
    S={sid:'t',kind:'grammar',items:[{type:'gap',rules:['el-pres'],instruction:'Fill the gap',prompt:'Εμείς ___ ένα γράμμα.',ro:'Εμείς γράφουμε ένα γράμμα.',answers:['γράφουμε']}],idx:0,results:[],total:1,genDone:true,opts:{kind:'grammar'}};
    view='session'; render();
    const inp=document.querySelector('input.answer'); if(inp) inp.value='γραφουμε';
    const r=compare('γραφουμε',['γράφουμε']); showFeedback(S.items[0],r,'γραφουμε');
    await document.fonts.ready;
    const el=document.querySelector('.sentence'), fam=el?getComputedStyle(el).fontFamily:'';
    // missing glyphs draw as same-width boxes, so different widths for ι and μ mean real Greek letters (the screenshot shows which font)
    const c=document.createElement('canvas').getContext('2d'); c.font='20px '+fam;
    const wG=c.measureText('γράφουμε').width, wI=c.measureText('ιιιιιιιι').width, wM=c.measureText('μμμμμμμμ').width;
    return {res, low, words, diacT, fam, glyphs:wG>0&&wI!==wM, fb:(document.getElementById('fb')||{}).innerText||'', nouns:nouns.length, verbs:verbs.length,
      lang:document.querySelector('.sentence')?.closest('[lang]')?.getAttribute('lang')||document.querySelector('[lang="el"]')?'el':''};
  });
  for(const [u,a,w,g] of out.res) if(w!==g) errs.push(`${u} for ${a}: ${g}, should be ${w}`);
  if(out.low.join('|')!=='οδος|σοφος παιδι|ο δρομοσ|τι κάνεις') errs.push('lower/fold/norm: '+out.low.join('|'));
  if(out.words.join(' ')!=='Καλημέρα τι κάνεις Είμαι καλά') errs.push('WORD_RE: '+out.words.join(' '));
  if(out.diacT.join()!=='true,false,true') errs.push('DIAC_RE: '+out.diacT.join());
  if(!out.glyphs) errs.push('Greek letters have no glyphs in '+out.fam);
  if(!/γράφουμε/.test(out.fb)) errs.push('feedback: '+out.fb.slice(0,120));
  console.log('greek', out.res.map(x=>x[0]+'→'+x[3]).join(' · '));
  console.log('lower', out.low.join(' | '), '| words', out.words.join(' / '), '| font', out.fam, '| lang', out.lang);
  await p.screenshot({path:`${OUT}/greek-exercise.png`});
  console.log('errors', errs);
  await b.close();
})();
