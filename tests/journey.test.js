// Journey across Romania, second edition: 40 stops back and forth, migration from the 13-stop route,
// the accurate map with tappable stops, place pages (facts, long text, tap to look up and save), and the
// arrival snippet on the finish screen linking to the place page.
const assert = require('assert');
const { chromium, APP, OUT } = require('./helpers');
(async()=>{
  const b=await chromium.launch(); const errs=[];
  const run=async(scheme)=>{
    const p=await b.newPage({viewport:{width:360,height:740},deviceScaleFactor:1,colorScheme:scheme});
    p.on('pageerror',e=>errs.push(e.message));
    await p.addInitScript(()=>{
      window.__looks=[];
      const s=async()=>''; s.json=async prompt=>{ const m=/taps the (?:word|phrase) "([^"]+)"/.exec(prompt); if(m){__looks.push(m[1]); return {lemma:'cetate',en:'citadel, fortress',info:'f., pl. cetăți'}} return null };
      window.claude={use:async n=>n==='sample'?s:null};
    });
    await p.goto(APP); await p.waitForTimeout(300);
    await p.evaluate(()=>{P.audio=false});

    // 1. Route maths and migration.
    const m=await p.evaluate(()=>({n:JOURNEY.length, ends:[JOURNEY[0].name,JOURNEY[39].name],
      at:[0,39,40,77,78,79].map(stopAt), laps:[0,1,39,40,78,79].map(lapAt),
      mig:[0,1,5,13,19].map(c=>normalize({journeyCount:c,gameInit:true}).jStep),
      kept:normalize({journeyCount:4,gameInit:true,jStep:17}).jStep,
      regions:[...new Set(JOURNEY.map(s=>s.region))].length}));
    console.log(scheme,'route',JSON.stringify(m));
    assert.deepStrictEqual(m.ends,['București','Constanța']); assert.strictEqual(m.n,40); assert.strictEqual(m.regions,9);
    assert.deepStrictEqual(m.at,[0,39,38,1,0,1]); assert.deepStrictEqual(m.laps,[1,1,1,2,2,3]);
    assert.deepStrictEqual(m.mig,[-1,0,8,39,9]);   // old route: 5 sets = Sighișoara, 13 = Constanța, 19 = Sibiu (lap 2)
    assert.strictEqual(m.kept,17);

    // 2. Progress card and Journey page at stop 12 (Horezu).
    await p.evaluate(()=>{P.jStep=12; view='progress'; render()});
    await p.evaluate(()=>document.querySelector('.mapsvg').scrollIntoView({block:'center'})); await p.waitForTimeout(60);
    await p.screenshot({path:`${OUT}/journey-card-${scheme}.png`});
    await p.evaluate(()=>{view='journey'; render(); window.scrollTo(0,0)}); await p.waitForTimeout(60);
    const jp=await p.evaluate(()=>({rows:document.querySelectorAll('.stoprow').length, locked:document.querySelectorAll('.stoplist li.locked').length,
      here:document.querySelector('.stoprow.here .nm b').textContent, away:document.querySelectorAll('.stoplist li.locked small')[1].textContent}));
    console.log(scheme,'journey',JSON.stringify(jp));
    assert.deepStrictEqual(jp,{rows:13,locked:27,here:'Horezu',away:'Oltenia · 2 daily sets away'});
    await p.screenshot({path:`${OUT}/journey-page-${scheme}.png`});

    // 3. Tap on the map near Brașov → its page; a stop not reached yet does nothing.
    const tapStop=async i=>{ const pt=await p.evaluate(i=>{const svg=document.querySelector('.mapsvg'), s=JOURNEY[i], W=320,H=232;
        const x=14+(s.lon-20.1)/(29.9-20.1)*(W-28), y=12+(48.45-s.lat)/(48.45-43.5)*(H-24); const q=new DOMPoint(x,y).matrixTransform(svg.getScreenCTM()); return {x:q.x,y:q.y}},i);
      await p.mouse.click(pt.x,pt.y); await p.waitForTimeout(60) };
    await tapStop(30); assert.strictEqual(await p.evaluate(()=>view),'journey');
    await tapStop(6);
    const pl=await p.evaluate(()=>({view, i:PLACE.i, h:document.querySelector('.place .h2').textContent, facts:document.querySelectorAll('.facts dt').length,
      paras:document.querySelectorAll('.ptext p.ro').length, pic:!!document.querySelector('.place .pic svg'), back:document.querySelector('[data-act="placeBack"]').textContent}));
    console.log(scheme,'place',JSON.stringify(pl));
    assert.deepStrictEqual(pl,{view:'place',i:6,h:'Brașov',facts:3,paras:4,pic:true,back:'‹ Journey'});
    await p.screenshot({path:`${OUT}/journey-place-${scheme}.png`});
    await p.evaluate(()=>window.scrollTo(0,520)); await p.waitForTimeout(60);
    await p.screenshot({path:`${OUT}/journey-place-2-${scheme}.png`});

    // 4. Tap a word in the text: look-up sheet, explicit save with the sentence, source "journey".
    const pt=await p.evaluate(()=>{ const el=document.querySelectorAll('.ptext p.ro')[1], tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); let n;
      while((n=tw.nextNode())){const i=n.textContent.indexOf('Piața'); if(i>=0){const r=document.createRange(); r.setStart(n,i+1); r.setEnd(n,i+2); const q=r.getBoundingClientRect(); return {x:q.left+q.width/2,y:q.top+q.height/2}}} });
    await p.mouse.click(pt.x,pt.y); await p.waitForTimeout(80);
    assert.deepStrictEqual(await p.evaluate(()=>[TAP&&TAP.src, tapPhrase()]),['journey','Piața']);
    await p.click('[data-act="tapSave"]');
    const w=await p.evaluate(()=>P.words['cetate']&&P.words['cetate'].ctx);
    assert.ok(w&&w.src==='journey'&&/^Inima orașului este Piața Sfatului/.test(w.s),JSON.stringify(w));
    await p.click('[data-act="closeSheet"].close');
    // Next / previous among reached stops; back to the Journey page.
    await p.click('.place [data-act="place"][style*="margin-left"]'); assert.strictEqual(await p.evaluate(()=>PLACE.i),7);
    await p.click('[data-act="placeBack"]'); assert.strictEqual(await p.evaluate(()=>view),'journey');

    // 5. Finishing the daily set at stop 39: arrival snippet at Constanța, "Read more" opens its page.
    await p.evaluate(()=>{
      P.jStep=38; P.daily=null; ensureDaily();
      const it={type:'gap',prompt:'Ieri ___ la mare.',answers:['am fost'],en:'Yesterday I was at the seaside.',rules:[Object.keys(RULES)[0]],ro:'Ieri am fost la mare.'};
      S={sid:'d1',opts:{kind:'daily',back:'daily'},kind:'daily',items:Array(15).fill(it),idx:15,results:Array(15).fill(true),total:15,genDone:true,genError:null,offline:false,answered:false,ctl:null,skip:[]};
      P.daily.results=S.results.slice(); P.daily.points=180; view='session'; render();
    });
    await p.waitForTimeout(80);
    const fin=await p.evaluate(()=>({k:P.jStep, arrived:P.daily.reward.arrived, txt:document.querySelector('.arrive').innerText.replace(/\s+/g,' '), badge:!!P.badges.mare}));
    console.log(scheme,'finish',JSON.stringify({k:fin.k,arrived:fin.arrived,badge:fin.badge}));
    assert.ok(fin.k===39&&fin.arrived===39&&/Constanța/.test(fin.txt)&&/Ai ajuns la mare/.test(fin.txt)&&fin.badge,fin.txt);
    await p.evaluate(()=>document.querySelector('.arrive').scrollIntoView({block:'center'})); await p.waitForTimeout(60);
    await p.screenshot({path:`${OUT}/journey-arrive-${scheme}.png`});
    await p.click('.arrive [data-act="place"].rulelink'); await p.waitForTimeout(60);
    assert.deepStrictEqual(await p.evaluate(()=>[view,PLACE.i,PLACE.from,document.querySelector('[data-act="placeBack"]').textContent]),['place',39,'session','‹ Back']);
    await p.click('[data-act="placeBack"]'); await p.waitForTimeout(60);
    assert.ok(await p.evaluate(()=>view==='session'&&!!document.querySelector('.arrive')),'back to the finish screen');
    // Lap 2 goes back: the next stop is Techirghiol; the whole route is unlocked.
    await p.evaluate(()=>{P.jStep=40; view='journey'; render()});
    assert.deepStrictEqual(await p.evaluate(()=>[journeyPos().cur, journeyPos().lap, document.querySelectorAll('.stoplist li.locked').length]),[38,2,0]);
    // An old reward (first edition, no step) still shows the right place.
    assert.ok(/Brașov/.test(await p.evaluate(()=>rewardHTML({points:0,reward:{arrived:3,lap:1,badges:[]}}))));
    await p.close();
  };
  await run('light'); await run('dark');
  console.log('errors',errs); await b.close();
})();
