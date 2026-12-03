// The phone's back gesture should walk up the app's screens and never leave the app,
// even when a screen closes and a new one opens straight away.
const { chromium, APP } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:740}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}});
  await p.goto(APP); await p.waitForTimeout(300);
  await p.evaluate(()=>{view='progress'; render()}); await p.waitForTimeout(100);
  await p.evaluate(()=>{view='notebook'; render()}); await p.waitForTimeout(100);
  await p.goBack(); await p.waitForTimeout(200);
  console.log('back from notebook ->', await p.evaluate(()=>view));
  // close a session and start a new one in the same tick (the race that used to leave the app)
  await p.evaluate(()=>{P.audio=false; startDaily(); S=null; view='daily'; render(); startDaily()});
  await p.waitForTimeout(1000);
  console.log('still in app:', await p.evaluate(()=>typeof render==='function'), '| view', await p.evaluate(()=>view), '| depth', await p.evaluate(()=>HDEPTH));
  await p.goBack(); await p.waitForTimeout(300);
  console.log('back from session ->', await p.evaluate(()=>view));
  console.log('errors',errs); await b.close();
})();
