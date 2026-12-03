const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:2});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(()=>{window.claude={use:async()=>null}});
  await p.goto(APP); await p.waitForTimeout(300);
  await p.evaluate(()=>{ window.VERDICT={learnerCorrect:true,exerciseFaulty:false,correctAnswer:'Acela e fratele meu.',explanation:'Both are fine.'};
    const f=async()=>{await new Promise(r=>setTimeout(r,600)); return window.VERDICT}; f.json=f; sampleFn=f; P.audio=false });
  const rk=await p.evaluate(()=>Object.keys(RULES)[0]);
  const it=(ro)=>({type:'gap',rules:[rk],prompt:'___ e fratele meu.',ro,answers:[ro],hint:''});
  await p.evaluate(items=>startSession({items}),[it('Acesta e fratele meu.'),it('Aceea e sora mea.'),it('Asta e casa.')]);
  const before=await p.evaluate(rk=>({ans:P.answered,cor:P.correct,xp:P.xp,mist:P.mistakes.length,rule:JSON.stringify(P.rules[rk]||null)}),rk);
  await p.fill('#ans','Acela'); await p.click('[data-act="check"]'); await p.waitForTimeout(100);
  const afterWrong=await p.evaluate(rk=>({ans:P.answered,cor:P.correct,xp:P.xp,mist:P.mistakes.length,rule:JSON.stringify(P.rules[rk])}),rk);
  await p.click('[data-act="flag"]'); await p.fill('#flagNote','acela should work'); await p.screenshot({path:OUT+'/flag-box.png'});
  await p.click('[data-act="flagSend"]');
  console.log('pill:', await p.textContent('#apl'), '| retry btn gone:', await p.locator('[data-act="retryItem"]').count()===0);
  await p.click('[data-act="next"]'); await p.fill('#ans','Aceea e sor'); // typing while verdict lands
  await p.waitForTimeout(900);
  console.log('typed kept:', await p.inputValue('#ans'), '| toast:', await p.textContent('#toast span').catch(()=>'none'));
  await p.screenshot({path:OUT+'/flag-toast.png'});
  const afterWin=await p.evaluate(rk=>({ans:P.answered,cor:P.correct,xp:P.xp,mist:P.mistakes.length,rule:JSON.stringify(P.rules[rk]),res:S.results.slice()}),rk);
  console.log({before,afterWrong,afterWin});
  // skip before answering, verdict: faulty
  await p.evaluate(()=>{window.VERDICT={learnerCorrect:null,exerciseFaulty:true,correctAnswer:'Aceea e sora mea.',explanation:'Ambiguous.'}});
  await p.fill('#ans',''); await p.click('[data-act="flag"]'); await p.click('[data-act="flagSend"]');
  const ans2=await p.evaluate(()=>P.answered);
  console.log('skipped: fb', (await p.textContent('#fb')).trim().slice(0,30),'answered unchanged', ans2===afterWin.ans, 'dots', await p.evaluate(()=>[...document.querySelectorAll('#dots i')].map(i=>i.className).join(',')));
  await p.click('[data-act="next"]'); await p.waitForTimeout(900);
  // third: wrong answer, appeal, verdict stands
  await p.evaluate(()=>{window.VERDICT={learnerCorrect:false,exerciseFaulty:false,correctAnswer:'Asta e casa.',explanation:'Casa needs the article.'}});
  await p.fill('#ans','Asta e casă'); await p.click('[data-act="check"]'); await p.click('[data-act="flag"]'); await p.click('[data-act="flagSend"]');
  await p.click('[data-act="next"]'); await p.waitForTimeout(1000);
  console.log('summary:', (await p.textContent('#view')).replace(/\s+/g,' ').slice(0,400));
  await p.screenshot({path:OUT+'/flag-summary.png',fullPage:true});
  await p.evaluate(()=>{S=null; view='appeals'; render()}); await p.screenshot({path:OUT+'/flag-list.png',fullPage:true});
  console.log('mistakes now', await p.evaluate(()=>P.mistakes.map(m=>m.key)));
  console.log('errors',errs); await b.close();
})();
