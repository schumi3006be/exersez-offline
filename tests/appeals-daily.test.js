const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:740}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}});
  await p.goto(APP); await p.waitForTimeout(300);
  const out=await p.evaluate(async()=>{
    P.audio=false; startDaily(); // no sampleFn -> built-in set
    const D=P.daily; const r={n:S.items.length};
    // answer first wrong
    const first=S.items[0]; r.type=first.type;
    // offline edition: the flag row only shows when an AI is there
    window.VERDICT={learnerCorrect:false,exerciseFaulty:true,correctAnswer:'x',explanation:'bad'};
    const f=async()=>window.VERDICT; f.json=f; sampleFn=f; render();
    finishItem(first,{ok:false},'xxx'); r.after={ans:P.answered, res:D.results[0], mist:P.mistakes.length};
    const fr=document.querySelector('[data-act="flag"]'); fr.click(); document.querySelector('[data-act="flagSend"]').click();
    await new Promise(r=>setTimeout(r,300));
    r.faulty={ans:P.answered, res:D.results[0], skip:(D.skip||[]).slice(), mist:P.mistakes.length, Sres:S.results[0], status:P.appeals[0].status, outcome:P.appeals[0].outcome};
    // move on; resume skips index 0
    document.querySelector('[data-act="next"]').click(); S=null; view='daily'; render(); startDaily(); r.resumeIdx=S.idx;
    // skip before answering idx1
    document.querySelector('[data-act="flag"]').click(); document.querySelector('[data-act="flagSend"]').click(); await new Promise(r=>setTimeout(r,300));
    r.skip2=(P.daily.skip||[]).slice(); r.dailyText=(S=null,view='daily',render(),document.querySelector('#view .card').textContent.replace(/\s+/g,' ').slice(0,80));
    return r });
  console.log(JSON.stringify(out,null,1)); console.log('errors',errs); await b.close();
})();
