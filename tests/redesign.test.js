// Redesign (Dec 2026): theme switch, tab bar, and the main screens at phone size in light and dark.
// Fills progress with sample data, then saves screenshots to tests/out/redesign-*.png.
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch();
  const errs=[];
  for(const scheme of ['light','dark']){
    const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{window.claude={use:async()=>null}});
    await p.goto(APP); await p.waitForTimeout(300);
    await p.evaluate(()=>{
      // sample progress: rules with mixed accuracy, a streak of finished daily sets, some mistakes
      const now=Date.now(), keys=Object.keys(RULES); let i=0;
      for(const k of keys.slice(0,40)){const seen=4+(i*7)%15, correct=Math.round(seen*(.3+((i*13)%60)/100)); P.rules[k]={seen,correct,box:1+i%4,due:now,last:now}; P.answered+=seen; P.correct+=correct; i++}
      const d=new Date(); for(let n=1;n<=18;n++){const x=new Date(d); x.setDate(d.getDate()-n); P.dailyLog[dayKey(x)]={s:11+n%4,t:15,pts:180,combo:6}; if(!P.days.includes(dayKey(x)))P.days.push(dayKey(x))}
      P.xp=2655; P.freezes=2; P.sessions=45; P.bestCombo=14; P.journeyCount=18; checkBadges();
      const D=ensureDaily(); for(let n=0;n<9;n++)D.results[n]=n!==4; D.points=110; D.combo=2; D.maxCombo=5;
      view='daily'; render();
    });
    const shot=async name=>{await p.waitForTimeout(150); await p.screenshot({path:`${OUT}/redesign-${name}-${scheme}.png`})};
    await shot('today');
    console.log(scheme,'tabs', await p.$$eval('#tabs button',bs=>bs.map(x=>x.textContent.trim()+(x.getAttribute('aria-current')==='page'?'*':'')).join(' ')));
    await p.click('#tabs [data-v="practice"]'); await shot('practice');
    await p.evaluate(()=>window.scrollTo(0,9999)); await shot('practice-end');
    await p.click('#tabs [data-v="progress"]'); await shot('progress');
    await p.evaluate(()=>window.scrollBy(0,620)); await shot('progress-2');
    await p.click('#tabs [data-v="talk"]'); await shot('talk');
    console.log(scheme,'talk tab current', await p.$eval('#tabs [data-v="talk"]',x=>x.getAttribute('aria-current')));
    // Appearance sheet
    await p.evaluate(()=>{view='daily'; render(); window.scrollTo(0,0)});
    await p.click('[data-act="appearance"]'); await shot('appearance');
    await p.click('[data-act="look"][data-m="dark"]');
    const t1=await p.evaluate(()=>[document.documentElement.getAttribute('data-theme'), localStorage.getItem('exersez-appearance'), !!document.querySelector('#wordSheet .themes')]);
    await p.click('[data-act="look"][data-m="light"]');
    const t2=await p.evaluate(()=>document.documentElement.getAttribute('data-theme'));
    await p.click('[data-act="look"][data-m="device"]');
    const t3=await p.evaluate(()=>document.documentElement.getAttribute('data-theme'));
    const a0=await p.evaluate(()=>P.audio); await p.click('[data-act="audioToggle"]');
    const a1=await p.evaluate(()=>[P.audio, $('#audioBtn').getAttribute('aria-pressed'), !!document.querySelector('#wordSheet .themes')]);
    await p.click('[data-act="audioToggle"]');
    console.log(scheme,'theme dark/light/device', JSON.stringify([t1,t2,t3]), 'audio', a0, JSON.stringify(a1));
    await p.click('[data-act="closeSheet"].close');
    // exercise screen with a retry card, then the finish screen
    await p.evaluate(()=>{
      const it={type:'gap',prompt:'Ieri sora mea ___ cumpărat un palton nou.',answers:['și-a'],en:'Yesterday my sister bought herself a new coat.',rules:[Object.keys(RULES)[0]],ro:'Ieri sora mea și-a cumpărat un palton nou.'};
      S={sid:'d1',opts:{kind:'daily',back:'daily'},kind:'daily',items:[],idx:9,results:P.daily.results.slice(),total:15,genDone:false,genError:null,offline:false,answered:false,ctl:null,skip:[]};
      for(let n=0;n<15;n++)S.items.push(n<=9?it:null);
      view='session'; render();
    });
    await shot('exercise');
    await p.evaluate(()=>{S.items=S.items.map(x=>x||S.items[0]); S.results=Array(15).fill(true).map((x,i)=>i%5!==4); S.idx=15; S.genDone=true; P.daily.results=S.results.slice(); P.daily.points=210; P.daily.maxCombo=8; view='session'; render()});
    await shot('done');
    await p.close();
  }
  // a saved choice is applied on load, before the first render
  const p=await b.newPage({viewport:{width:360,height:740},colorScheme:'light'});
  await p.addInitScript(()=>{window.claude={use:async()=>null}; try{localStorage.setItem('exersez-appearance','dark')}catch(e){}});
  await p.goto(APP); await p.waitForTimeout(200);
  console.log('saved dark on load:', await p.evaluate(()=>document.documentElement.getAttribute('data-theme')+' '+getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()));
  console.log('errors',errs); await b.close();
})();
