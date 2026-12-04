// Code-review fixes (Dec 2026): (1) progress saved before the database has loaded doesn't count as newer, and taps
// wait for it, so an old local copy can't overwrite the other device's answers; (2) a chat that ends while he is
// still writing keeps his draft below the report.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  // A device with yesterday's local copy; the database holds newer progress from the other device and answers after 1.5 s.
  const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1});
  p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{
    const old={v:4, updatedAt:1000, answered:5, correct:3, xp:40, gameInit:true};
    localStorage.setItem('exersez-progress-v1',JSON.stringify(old));
    window.__writes=[];
    const remote={v:4, updatedAt:5000, answered:50, correct:40, xp:900, gameInit:true, talk:{sessions:7}};
    const doc={get:()=>new Promise(r=>setTimeout(()=>r({exists:true, data:()=>JSON.parse(JSON.stringify(remote))}),1500)), set:async d=>{__writes.push(d)}};
    const s=async()=>''; s.json=async()=>null;
    window.claude={use:async n=>n==='sample'?s:n==='db'?{doc:()=>doc}:n==='user'?{id:async()=>'u1'}:null};
  });
  await p.goto(APP); await p.waitForTimeout(100);
  // Opening saved a new daily plan, but before the load: no fresh time stamp, nothing written.
  const before=await p.evaluate(()=>({ready:remoteReady, stamp:P.updatedAt, writes:__writes.length}));
  assert.deepStrictEqual(before,{ready:false, stamp:1000, writes:0});
  // A tap on Start now waits for the load and then runs.
  await p.click('[data-act="dailyStart"]'); await p.waitForTimeout(450);
  const mid=await p.evaluate(()=>({view, toast:(document.getElementById('toast')||{}).textContent||''}));
  assert.strictEqual(mid.view,'daily'); assert.ok(/Loading your progress/.test(mid.toast),mid.toast);
  await p.waitForTimeout(2000);
  const after=await p.evaluate(()=>({view, answered:P.answered, xp:P.xp, talk:P.talk.sessions, writes:__writes.map(w=>w.answered), toast:!!document.getElementById('toast')}));
  console.log('sync',JSON.stringify(after));
  assert.strictEqual(after.view,'session');                 // the waiting tap ran
  assert.deepStrictEqual([after.answered,after.xp,after.talk],[50,900,7]);   // the other device's progress won
  assert.ok(after.writes.every(n=>n===50),'never wrote the old copy');
  assert.ok(!after.toast);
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
