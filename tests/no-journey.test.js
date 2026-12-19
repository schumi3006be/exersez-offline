// The Journey was removed from the offline edition (Dec 2026, docs/specs/other-languages.md D6). Checks that
// progress from Exersez with a Journey position loads and keeps it, that finishing a daily set still counts it,
// and that Today, Progress and the finish screen show no Journey. Screenshots: tests/out/no-journey-*.png.
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch();
  const errs=[];
  for(const scheme of ['light','dark']){
    const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{
      window.claude={use:async()=>null};
      const d=new Date(), key=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
      const log={}, days=[]; for(let n=1;n<=5;n++){const x=new Date(d); x.setDate(d.getDate()-n); log[key(x)]={s:12,t:15,pts:150,combo:4}; days.push(key(x))}
      localStorage.setItem('exersez-progress-v1',JSON.stringify({v:4, jStep:39, journeyCount:52, gameInit:true, dailyLog:log, days,
        badges:{first:'2026-11-01', mare:'2026-12-01', transilvania:'2026-11-20'}, updatedAt:Date.now()}));
    });
    await p.goto(APP); await p.waitForTimeout(400);
    const loaded=await p.evaluate(()=>({jStep:P.jStep, count:P.journeyCount, badges:Object.keys(P.badges).sort().join(',')}));
    const shot=async name=>{await p.waitForTimeout(150); await p.screenshot({path:`${OUT}/no-journey-${name}-${scheme}.png`})};
    const noJourney=()=>p.evaluate(()=>!/journey|stop \d+ of/i.test(document.body.innerText)&&!document.querySelector('.mapsvg,.arrive'));
    await p.evaluate(()=>{view='daily'; render()}); const today=await noJourney(); await shot('today');
    await p.click('#tabs [data-v="progress"]'); const prog=await noJourney();
    const shown=await p.evaluate(()=>document.querySelector('.badges').innerText.includes('la mare')||document.querySelector('.badges').innerText.includes('Transilvania'));
    await p.evaluate(()=>window.scrollBy(0,900)); await shot('progress');
    // finish the daily set
    const fin=await p.evaluate(()=>{
      const D=ensureDaily(); const t=D.plan.length; for(let n=0;n<t;n++)D.results[n]=true; D.points=150;
      S={kind:'daily', items:[], idx:0, results:[], done:true}; view='session';
      document.getElementById('view').innerHTML=dailyDoneHTML();   // finishes the set (completeDaily) on first show
      return {jStep:P.jStep, count:P.journeyCount, reward:Object.keys(D.reward).sort().join(','), exp:JSON.parse(exportText()).progress.jStep};
    });
    const done=await noJourney(); await shot('finished');
    console.log(scheme, JSON.stringify({loaded, today, prog, badgeShown:shown, fin, done}));
    if(loaded.jStep!==39||loaded.count!==52||!today||!prog||shown||fin.jStep!==40||fin.exp!==40||!done) errs.push('journey removal check failed ('+scheme+')');
    await p.close();
  }
  console.log('errors', errs);
  await b.close();
})();
