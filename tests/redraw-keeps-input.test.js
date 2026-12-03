const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:740}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}});
  await p.goto(APP); await p.waitForTimeout(300);
  const gap={type:'translate',rules:['cond-clitic'],prompt:'I would tell him the truth.',answers:['I-aș spune adevărul.']};
  await p.evaluate(it=>{P.audio=false; startSession({items:[it,{...it},{...it}]}); S.genDone=false},gap);
  await p.fill('#ans','I-aș spu'); await p.focus('#ans');
  // simulate generation finishing, then a forced redraw (e.g. audio toggle / item arriving)
  await p.evaluate(()=>{S.genDone=true; updateSessionBar(); render()});
  console.log('after forced redraw:', JSON.stringify(await p.inputValue('#ans')), 'focused:', await p.evaluate(()=>document.activeElement.id));
  await p.fill('#ans','I-aș spune adevărul.'); await p.click('[data-act="check"]');
  const v1=await p.textContent('.verdict'); await p.evaluate(()=>render());
  console.log('answered then redraw, verdict still shown:', await p.locator('.verdict').count(), v1.trim().slice(0,30));
  // next item starts empty
  await p.click('[data-act="next"]').catch(()=>{}); await p.waitForTimeout(50);
  console.log('next item box:', JSON.stringify(await p.inputValue('#ans')), 'idx', await p.evaluate(()=>S.idx));
  // tiles
  const tiles={type:'tiles',rules:['cond-clitic'],prompt:'I would tell him the truth.',ro:'I-aș spune adevărul',en:'I would tell him the truth.',answers:['I-aș spune adevărul'],tiles:['I-aș','spune','adevărul']};
  await p.evaluate(it=>{S=null; startSession({items:[it]})},tiles);
  const has=await p.locator('#tbank .tile').count();
  if(has){ await p.click('#tbank .tile >> nth=0'); await p.click('#tbank .tile >> nth=1'); const before=await p.evaluate(()=>S.tilePicks.slice()); await p.evaluate(()=>render());
    console.log('tiles before',before,'after',await p.evaluate(()=>S.tilePicks), 'line chips', await p.locator('#tline .tile').count()); } else console.log('no tile item rendered');
  console.log('errors',errs); await b.close();
})();
