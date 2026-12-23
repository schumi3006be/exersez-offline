// Item 14: "I also speak German" — off for new learners, on for existing Romanian progress, hides German notes in sheets.
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const page=async(init, dark)=>{ const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:2, colorScheme:dark?'dark':'light'});
    p.on('pageerror',e=>errs.push(e.message)); await p.addInitScript(init); await p.goto(APP); await p.waitForTimeout(300); return p };
  const shown=p=>p.evaluate(()=>{ rulesTarget='ff'; view='rules'; render(); const s=document.getElementById('sheet-ff');
    const vis=sel=>[...s.querySelectorAll(sel)].some(e=>(e.firstElementChild||e).offsetParent!==null); return {german:P.german, box:vis('.de-box'), traps:vis('.de-only')} });
  const fresh=await page(()=>{window.claude={use:async()=>null}});
  const a=await shown(fresh); console.log('new learner', JSON.stringify(a)); if(a.german||a.box||a.traps) errs.push('new learner sees German notes');
  await fresh.screenshot({path:OUT+'/german-off.png'});
  await fresh.evaluate(()=>{view='home'; render()}); await fresh.click('[data-act="appearance"]'); await fresh.click('[data-act="germanToggle"]');
  await fresh.screenshot({path:OUT+'/german-switch.png'});
  const c=await shown(fresh); console.log('after switch', JSON.stringify(c)); if(!c.german||!c.box||!c.traps) errs.push('switch does not show notes');
  const old=await page(()=>{window.claude={use:async()=>null}; if(!localStorage.getItem('t'))localStorage.setItem('exersez-progress-v1', JSON.stringify({answered:40, correct:30, updatedAt:1}))}, true);
  const d=await shown(old); console.log('existing Romanian', JSON.stringify(d)); if(!d.german||!d.box) errs.push('existing learner lost German notes');
  await old.screenshot({path:OUT+'/german-on-dark.png'});
  console.log('errors',errs); await b.close();
})();
