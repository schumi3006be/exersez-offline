// (1) Offline edition: progress stays on the device, no database; (2) a chat that ends while he is
// still writing keeps his draft below the report (only with an AI).
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  // Offline edition: progress lives on the device. Even when a page offers a database (inside a Claude artifact),
  // it is never read or written; the local copy is used at once and taps don't wait.
  const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1});
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{
    const old={v:4, updatedAt:1000, answered:5, correct:3, xp:40, gameInit:true};
    localStorage.setItem('exersez-progress-v1',JSON.stringify(old));
    window.__dbUsed=0;
    const doc={get:async()=>{__dbUsed++; return {exists:false}}, set:async()=>{__dbUsed++}};
    window.claude={use:async n=>n==='db'?{doc:()=>doc}:n==='user'?{id:async()=>'u1'}:null};
  });
  await p.goto(APP); await p.waitForTimeout(150);
  const before=await p.evaluate(()=>({ready:remoteReady, answered:P.answered}));
  assert.deepStrictEqual(before,{ready:true, answered:5});
  await p.click('[data-act="dailyStart"]'); await p.waitForTimeout(150);
  const after=await p.evaluate(()=>({view, db:__dbUsed, saved:JSON.parse(localStorage.getItem('exersez-progress-v1')).answered}));
  console.log('offline storage',JSON.stringify(after));
  assert.deepStrictEqual(after,{view:'session', db:0, saved:5});
  await p.close();

  // Chat ends while he is typing: the report comes, his draft stays below it with Copy.
  const q=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1});
  q.on('pageerror',e=>errs.push(e.message));
  await q.addInitScript(()=>{window.__q=[]; const s=async()=>''; s.json=async()=>window.__q.shift(); window.claude={use:async n=>n==='sample'?s:null}});
  await q.goto(APP); await q.waitForTimeout(300);
  await q.evaluate(()=>{P.audio=false; __q.push({check:null,reply:'Bună ziua!',reply_en:'Hello!'}); startChat(SCENARIOS[0])}); await q.waitForTimeout(60);
  let release; await q.evaluate(()=>{window.__q.push(new Promise(r=>{window.__end=r}))});
  await q.fill('#chatIn','Mă doare gâtul.'); await q.click('[data-act="chatSend"]'); await q.waitForTimeout(40);
  await q.fill('#chatIn','Și am și febră de trei'); await q.waitForTimeout(20);
  await q.evaluate(()=>__end({check:{ok:true,corrected:'Mă doare gâtul.',edits:[]},reply:'Însănătoșire grabnică! La revedere.',reply_en:'Get well soon!',done:true}));
  await q.waitForTimeout(120);
  const d=await q.evaluate(()=>({done:CHAT.done, left:(document.querySelector('.leftover .ro')||{}).textContent||''}));
  assert.deepStrictEqual(d,{done:true,left:'Și am și febră de trei'});
  await q.evaluate(()=>document.querySelector('.leftover').scrollIntoView({block:'center'}));
  await q.screenshot({path:`${OUT}/chat-leftover.png`});
  console.log('errors',errs); await b.close();
})();
