// Noun drill table shape from the language settings (docs/specs/other-languages.md, item 6).
// 1. Romanian results are unchanged: every form, check, hint, rule, English role and table of every noun is hashed
//    and compared with the hash taken from the app before the shape moved into LANG.nouns.
// 2. A small made-up shape (Italian-like: singular / plural, definite article built by rule, two cells in the table)
//    works through the same engine, by swapping LANG.nouns for a moment.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
const RO_HASH = '70f5dc62';   // taken from the app before item 6 (same evaluation, old NCELL/NF code)
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const ctx=await b.newContext({viewport:{width:360,height:740}});
  const p=await ctx.newPage(); p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}});
  await p.goto(APP); await p.waitForTimeout(300);

  const ro=await p.evaluate(()=>{
    const cells=['sg','pl','def','defpl','gd','gdpl','igd','igdpl'];
    let h=0x811c9dc5, n=0; const add=s=>{ s=JSON.stringify(s); for(let i=0;i<s.length;i++){h^=s.charCodeAt(i); h=Math.imul(h,16777619)>>>0} n++ };
    for(const l of Object.keys(NOUNS).sort()){
      add(nounTableHTML(l,['def']));
      const forms=cells.map(c=>nounForms(l,c));
      for(const c of cells){
        add([c,nounForms(l,c),nounRule(l,c),nounCellEn(l,c)]);
        const tries=new Set([l,l+'ul',l+'ului',l+'a',l+'lor',l+'le',l+'i',...forms.flat(),...forms.flat().map(fold),...forms.flat().map(w=>w.split(' ').pop())]);
        for(const t of tries){ const r=nounCheck(l,c,t); add([c,t,r.ok,!!r.diac,r.other||'',r.correct||'',r.hint||'',!!r.diacClash]) }
      }
    }
    return {hash:h.toString(16).padStart(8,'0'), n};
  });
  console.log('romanian', ro.n, 'results, hash', ro.hash);
  assert.strictEqual(ro.hash, RO_HASH);

  // The engine reads LANG.nouns (not hard-coded cells)
  const engine=await p.evaluate(()=>({cells:Object.keys(LANG.nouns.cells), fields:LANG.nouns.fields.length, focus:Object.keys(LANG.nouns.focus)}));
  console.log('LANG.nouns', JSON.stringify(engine));

  // 2. A made-up shape: 2×2 table, definite article by rule, no genitive, no al / a / ai / ale.
  const mk=await p.evaluate(()=>{
    const keep=LANG.nouns, rows={libro:['m','book','','libri'], casa:['f','house','','case'], studente:['m','student','','studenti']};
    Object.assign(NOUNS,rows);
    const art=(w,g,pl)=>g==='f'?(pl?'le ':'la '):/^(s[^aeiou]|z|gn|ps|x)/.test(w)?(pl?'gli ':'lo '):(pl?'i ':'il ');
    LANG.nouns={
      fields:['g','gloss','theme','pl'], genders:{m:'maschile',f:'femminile'},
      cells:{
        sg:{cue:'singular', row:'—', en:'a {g}', rule:'case-gender'},
        pl:{from:'pl', pl:true, cue:'plural', row:'—', en:'{p}', rule:'case-plural'},
        def:{make:(l,r)=>art(l,r[0],false)+l, cue:'the … (singular)', row:'the …', en:'the {g}', rule:'case-def'},
        defpl:{make:(l,r)=>r[3].split('/').map(x=>art(x,r[0],true)+x).join('/'), pl:true, cue:'the … (plural)', row:'the …', en:'the {p}', rule:'case-def'},
      },
      table:[['sg','pl'],['def','defpl']], tableHead:['singolare','plurale'], tableItem:{cells:['def','defpl'], mass:['def']}, safe:['def'],
      intro:'Articles and plurals.', focus:{'':{label:'Mixed', cells:['pl','def','defpl'], mix:['form','gap','table','al','form']}, def:{label:'The …', cells:['def','defpl'], mix:['form','form'], ex:'il libro', rules:['case-def']}},
      daily:['form','gap','al'], dailyTired:['form'],
      carriers:{def:[['Dov\'è ___?','Where is the {g}?','']]},
    };
    const out={
      forms:['libro','casa','studente'].map(l=>Object.keys(LANG.nouns.cells).map(c=>nounForms(l,c)[0]).join(' ')),
      checks:[['studente','defpl','gli studenti'],['studente','defpl','i studenti'],['libro','def','i libri'],['casa','pl','case'],['libro','def','il libro']]
        .map(([l,c,t])=>{const r=nounCheck(l,c,t); return [t,r.ok,r.other||'',r.correct||''].join(':')}),
      rule:nounRule('casa','defpl'), en:nounCellEn('studente','defpl'),
      table:(t=>({rows:t.querySelectorAll('tbody tr').length, cols:t.querySelectorAll('tbody tr:first-child td').length, head:t.querySelector('thead').textContent.trim(), cap:t.querySelector('caption').textContent}))
        (Object.assign(document.createElement('div'),{innerHTML:nounTableHTML('studente',['defpl'])}).firstElementChild),
      gapNoCarrier:nounItem('gap','casa','pl').type, gap:nounItem('gap','casa','def'), tableItem:nounTableItem('libro'),
      daily:['form','gap','al'].map(k=>{const it=nounDailyItem(k,new Set()); return it&&it.type}),
    };
    // a session and a screen with the made-up shape (only the three nouns above can be picked)
    const real=Object.keys(NOUNS).filter(l=>!rows[l]), saved={}; real.forEach(l=>{saved[l]=NOUNS[l]; delete NOUNS[l]});
    const items=buildNounItems('',5); out.session=items.map(x=>x.type+':'+(x.noun.cell||(x.noun.cells||[]).join('+')));
    out.okCells=items.every(x=>(x.noun.cells||[x.noun.cell]).every(c=>LANG.nouns.cells[c]));
    S={sid:'t',kind:'nouns',items:[nounItem('form','studente','defpl')],idx:0,results:[],total:1,genDone:true,opts:{kind:'nouns'}};
    view='session'; render();
    out.screen=document.querySelector('.verbhead').innerText.replace(/\s+/g,' ')+' | '+document.querySelector('.ncue').innerText;
    view='ndrill'; render(); out.chooser=[...document.querySelectorAll('.chooser .choice b')].map(x=>x.textContent);
    Object.assign(NOUNS,saved); for(const k in rows)delete NOUNS[k]; LANG.nouns=keep; S=null; view='today'; render();
    out.back=nounForms('carte','igd')[0];
    return out;
  });
  console.log('made-up forms', mk.forms.join(' | '));
  console.log('made-up checks', mk.checks.join(' · '));
  console.log('made-up table', JSON.stringify(mk.table), '| session', mk.session.join(' '), '| screen', mk.screen, '| chooser', mk.chooser.join(', '));
  assert.deepStrictEqual(mk.forms,['libro libri il libro i libri','casa case la casa le case','studente studenti lo studente gli studenti']);
  assert.deepStrictEqual(mk.checks,['gli studenti:true::','i studenti:false::gli studenti','i libri:false:defpl:il libro','case:true::','il libro:true::']);
  assert.strictEqual(mk.rule,'case-def'); assert.strictEqual(mk.en,'the students');
  assert.deepStrictEqual(mk.table,{rows:2, cols:2, head:'singolareplurale', cap:'studente maschile · student'});
  assert.strictEqual(mk.gapNoCarrier,'nform');   // no sentence for that cell: a form item instead
  assert.strictEqual(mk.gap.type,'ngap'); assert.strictEqual(mk.gap.ro,"Dov'è la casa?");
  assert.deepStrictEqual(mk.tableItem.noun.cells,['def','defpl']); assert.deepStrictEqual(mk.tableItem.answers,['il libro','i libri']);
  assert.ok(mk.daily.every(t=>t&&t!=='nal'));    // no al / a / ai / ale in this shape
  assert.ok(mk.okCells); assert.ok(!mk.session.some(x=>x.startsWith('nal')));
  assert.strictEqual(mk.screen,'studentemaschile · student | the … (plural)');
  assert.deepStrictEqual(mk.chooser,['The …']);
  assert.strictEqual(mk.back,'unei cărți');
  console.log('errors', JSON.stringify(errs)); if(errs.length)process.exit(1);
  await b.close();
})().catch(e=>{console.error(e); process.exit(1)});
