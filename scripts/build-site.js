#!/usr/bin/env node
// Builds the installable offline site into site/ from app/:
//   site/index.html            the app, with a proper <head> (charset, viewport, manifest, icons) and the service-worker registration
//   site/manifest.webmanifest  name, colours, icons (installable on Android: "Add to home screen" / "Install app")
//   site/sw.js                 caches every file of the site, so it opens without a network after the first visit
//   site/packs.json            the language packs: code, name, own name, flag, version (hash of its files), files, size
//   site/lang/<code>/pack.js and dict.js (language packs, not precached: each is cached on choice in its own cache), site/icons/*
// Usage: node scripts/build-site.js [--app <dir>] [--out <dir>] [--drafts]  (--drafts: also packs marked LANG.draft)   (then host site/ on any static host over HTTPS, e.g. GitHub Pages or Netlify)
const fs=require('fs'), path=require('path'), crypto=require('crypto'), vm=require('vm');
const arg=n=>{ const i=process.argv.indexOf(n); return i>0?path.resolve(process.argv[i+1]):null };
const root=path.join(__dirname,'..'), app=arg('--app')||path.join(root,'app'), out=arg('--out')||path.join(root,'site');
fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out,{recursive:true});

function copyDir(from,to){ fs.mkdirSync(to,{recursive:true}); const files=[];
  for(const f of fs.readdirSync(from)){ const s=path.join(from,f); if(fs.statSync(s).isFile()){ fs.copyFileSync(s,path.join(to,f)); files.push(f) } }
  return files }
fs.copyFileSync(path.join(root,'LICENSE'),path.join(out,'LICENSE.txt'));   // code MIT, packs CC BY-SA 4.0 (item 30)
const icons=copyDir(path.join(app,'icons'),path.join(out,'icons')).map(f=>'icons/'+f);
const sha=bufs=>{ const h=crypto.createHash('sha256'); for(const b of bufs)h.update(b); return h.digest('hex').slice(0,12) };
// Language packs (D4): copied, listed in packs.json, downloaded by the service worker only when chosen.
// A pack with LANG.draft (not checked by a native speaker yet) is left out unless --drafts is given.
const packLang=code=>{ const win={}; vm.runInNewContext(fs.readFileSync(path.join(app,'lang',code,'pack.js'),'utf8'),{window:win}); return win.EXERSEZ_PACK.LANG };
const drafts=process.argv.includes('--drafts');
// Without --drafts a draft is still listed as "Coming soon" (item 37): code, names and flag only, no files.
const codes=fs.readdirSync(path.join(app,'lang')).sort();
const soon=codes.filter(code=>!drafts&&packLang(code).draft).map(code=>{ const L=packLang(code); return {code, name:L.name, own:L.own, flagSvg:L.flagSvg, soon:true} });
const packs=codes.filter(code=>drafts||!packLang(code).draft).map(code=>{
  const dir=path.join(out,'lang',code), files=copyDir(path.join(app,'lang',code),dir).sort(), bufs=files.map(f=>fs.readFileSync(path.join(dir,f)));
  const L=packLang(code); if(L.code!==code) throw new Error(`lang/${code}/pack.js says its code is ${L.code}`);
  return {code, name:L.name, own:L.own, flagSvg:L.flagSvg, version:sha(bufs), files, size:bufs.reduce((n,b)=>n+b.length,0)};
});
fs.writeFileSync(path.join(out,'packs.json'),JSON.stringify({packs:[...packs,...soon].sort((a,b)=>a.code<b.code?-1:1)},null,1)+'\n');

const body=fs.readFileSync(path.join(app,'exersez.html'),'utf8');
const head=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#FBF3E8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1A1314" media="(prefers-color-scheme: dark)">
<meta name="description" content="A grammar and vocabulary trainer that works offline.">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icons/icon-180.png">
`;
const reg=`
<script>
// Offline edition: cache the whole site so it opens without a network (sw.js). Only over http(s), never inside a Claude artifact.
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.claude){
  // A new build installs in the background and waits (sw.js); it takes over when the app is next opened, or at once
  // when the learner taps Reload on the toast, never in the middle of an exercise.
  addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(reg=>{
    const ready=w=>{ if(!w||!navigator.serviceWorker.controller||typeof toast!=='function')return;
      toast('A new version is ready.','Reload',()=>{ navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload()); w.postMessage({type:'skipWaiting'}) },864e5) };
    ready(reg.waiting);
    reg.addEventListener('updatefound',()=>{ const w=reg.installing; if(w)w.addEventListener('statechange',()=>{ if(w.state==='installed')ready(w) }) });
  }).catch(()=>{}));
}
</script>
</body>
</html>
`;
const html=head+body.replace(/<style>/,'</head>\n<body>\n<style>')+reg;
// The <style> opens the artifact's body; check the split landed where expected.
if(!/<\/head>\n<body>\n<style>/.test(html)) throw new Error('could not find the first <style> in app/exersez.html');
fs.writeFileSync(path.join(out,'index.html'),html);

const manifest={
  name:'Exersez', short_name:'Exersez', description:'Grammar and vocabulary practice, offline.',
  start_url:'./', scope:'./', display:'standalone', orientation:'any',
  background_color:'#FBF3E8', theme_color:'#B4471F', lang:'en',
  icons:[{src:'icons/icon-192.png',sizes:'192x192',type:'image/png',purpose:'any maskable'},
         {src:'icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'},
         {src:'icons/icon.svg',sizes:'any',type:'image/svg+xml'}]
};
fs.writeFileSync(path.join(out,'manifest.webmanifest'),JSON.stringify(manifest,null,2)+'\n');

// App shell (no lang/): cache name changes whenever any of its files changes, so a new build replaces the old cache.
// packs.json is part of the shell, so a changed pack also brings a new service worker, which fetches the new pack version.
const files=['./','index.html','manifest.webmanifest','packs.json',...icons];
const ver=sha(files.slice(1).map(f=>fs.readFileSync(path.join(out,f))));
const sw=`// Generated by scripts/build-site.js — do not edit.
const CACHE='exersez-shell-${ver}', PK='exersez-pack-';
const FILES=${JSON.stringify(files)};
const PACKS=${JSON.stringify(Object.fromEntries(packs.map(p=>[p.code,{version:p.version,files:p.files}])))};
const packName=code=>PK+code+'-'+PACKS[code].version;
const packKeys=code=>caches.keys().then(ks=>ks.filter(k=>k.startsWith(PK+code+'-')));
const cachedCodes=()=>caches.keys().then(ks=>[...new Set(ks.filter(k=>k.startsWith(PK)).map(k=>k.slice(PK.length).replace(/-[^-]*$/,'')))]);
// Delete a pack's other versions, but only once its current version is complete (an old pack is never dropped for nothing).
const prune=code=>packKeys(code).then(ks=>ks.includes(packName(code))&&Promise.all(ks.filter(k=>k!==packName(code)).map(k=>caches.delete(k))));
const busy={};
// Download a pack's current version into its own cache. All files are fetched before the cache is created, so a
// cache that exists is complete, and a failed download leaves none.
async function fillPack(code){
  const name=packName(code); if((await caches.keys()).includes(name))return;
  const urls=PACKS[code].files.map(f=>'lang/'+code+'/'+f);
  const res=await Promise.all(urls.map(u=>fetch(u,{cache:'no-cache'}).then(r=>{ if(!r.ok)throw new Error(u+' '+r.status); return r })));
  const c=await caches.open(name); await Promise.all(urls.map((u,i)=>c.put(u,res[i])));
}
function cachePack(code,keepOld){
  if(!PACKS[code])return Promise.reject(new Error('no pack '+code));
  return busy[code]=busy[code]||fillPack(code)
    .catch(err=>caches.delete(packName(code)).then(()=>{throw err}))
    .then(()=>keepOld||prune(code)).finally(()=>{delete busy[code]});
}
// A pack file: the current version's cache first, else an older one (offline after a failed update), else the network.
async function packMatch(code,r){
  const ks=await packKeys(code), cur=PACKS[code]&&packName(code);
  for(const k of [...ks.filter(k=>k===cur),...ks.filter(k=>k!==cur).reverse()]){ const hit=await (await caches.open(k)).match(r,{ignoreSearch:true}); if(hit)return {hit,cur:k===cur} }
  return {};
}
// Install = the whole new shell and the new versions of the packs already downloaded; if any file fails (offline, a
// broken deploy) the install fails and the old version keeps running with its caches. No skipWaiting here: the new
// version waits until the app is closed, or the learner taps Reload ({type:'skipWaiting'}), so an open app never
// switches shell under an exercise. cache:'reload' so no file comes from an older build in the HTTP cache.
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))
  .then(cachedCodes).then(cs=>Promise.all(cs.filter(c=>PACKS[c]).map(c=>cachePack(c,true))))
  .catch(err=>caches.delete(CACHE).then(()=>{throw err}))) });   // old pack versions stay until activate
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith('exersez-')&&!k.startsWith(PK)&&k!=='exersez-fonts').map(k=>caches.delete(k))))
  .then(cachedCodes).then(cs=>Promise.all(cs.filter(c=>PACKS[c]).map(prune))).then(()=>self.clients.claim())) });
// The app asks: {type:'cachePack', code} → reply {ok}. (Removing is done by the app itself with the Cache API.)
self.addEventListener('message',e=>{ const d=e.data||{}, port=e.ports&&e.ports[0];
  if(d.type==='skipWaiting') self.skipWaiting();
  if(d.type==='cachePack') e.waitUntil(cachePack(d.code).then(()=>({ok:true}),err=>({ok:false,error:String(err&&err.message||err)})).then(m=>port&&port.postMessage(m))) });
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url);
  const lp=u.origin===location.origin&&u.pathname.match(/\\/lang\\/([a-z]{2,3})\\/[^/]+$/);
  if(lp){ const code=lp[1], m=packMatch(code,r);
    e.respondWith(m.then(x=>x.hit||fetch(r)));
    // Loading a pack's file caches the pack (its current version), so it works offline from then on.
    e.waitUntil(m.then(x=>x.cur||!PACKS[code]?0:cachePack(code)).catch(()=>{}));
    return;
  }
  // Google Fonts: keep a copy once loaded (stale-while-revalidate), so the fonts work offline too.
  if(u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){
    e.respondWith(caches.open('exersez-fonts').then(c=>c.match(r).then(hit=>{
      const net=fetch(r).then(res=>{ if(res.ok||res.type==='opaque')c.put(r,res.clone()); return res }).catch(()=>hit);
      return hit||net })));
    return;
  }
  if(u.origin!==location.origin)return;
  // The app's own files: this version's cache first (not a newer build's that is installed and waiting).
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true})).then(hit=>hit||fetch(r)));
});
`;
fs.writeFileSync(path.join(out,'sw.js'),sw);
console.log(`site/ built: index.html (${Math.round(html.length/1024)} KB), ${packs.length} language pack(s) (${packs.map(p=>p.code+' '+Math.round(p.size/1024)+' KB').join(', ')}), ${icons.length} icons, cache ${ver}`);
