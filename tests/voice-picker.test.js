const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:2});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}; window.SPOKEN=[];
    const V=[{name:'Google română',lang:'ro-RO',localService:false},{name:'Romanian (Romania)',lang:'ro_RO',localService:true},{name:'English',lang:'en-US',localService:true}];
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>V,cancel(){},speak(u){window.SPOKEN.push([u.text,u.rate,u.voice&&u.voice.name])},onvoiceschanged:null}});
    window.SpeechSynthesisUtterance=function(t){this.text=t}});
  await p.goto(APP); await p.waitForTimeout(300);
  await p.evaluate(()=>{view='progress'; render()});
  await p.locator('[data-act="voiceTest"]').scrollIntoViewIfNeeded(); await p.screenshot({path:OUT+'/voice.png'});
  await p.click('[data-act="voicePick"][data-i="1"]'); await p.click('[data-act="voiceRate"][data-r="0.75"]');
  await p.reload(); await p.waitForTimeout(300);
  console.log('after reload voice:', await p.evaluate(()=>roVoice.name), 'rate', await p.evaluate(()=>voiceRate()));
  await p.evaluate(()=>{speak('x'); S={items:[{ro:'y'}],idx:0}; }); 
  console.log(await p.evaluate(()=>SPOKEN));
  console.log('errors',errs); await b.close();
})();
