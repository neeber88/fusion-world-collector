/* Fusion World Collector v1.8.9 – local-first static application */
(()=>{'use strict';
const $=id=>document.getElementById(id);const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeColor=s=>/^#[0-9a-fA-F]{6}$/.test(s||'')?s:'#7daef4';
const safeImage=s=>{try{if(!s)return '';const u=new URL(s,location.href);return ['https:','http:'].includes(u.protocol)||u.origin===location.origin&&u.protocol==='file:'?u.href:''}catch{return ''}};
// Pack palettes and main figures individually checked against published starter pack fronts.
// Images are remotely requested, never bundled or redistributed as original image files.
const PACKS={
 FS01:{accent:'#ff6651',glow:'#ffb34e',shadow:'#5a1729',figure:'Son Goku · Super Saiyan',url:'https://en.dragon-ball-official.com/dragonball/jp/news/2024/02/t240216274-4.jpg?_=1773925380',size:'512px 512px',pos:'-42px -2px'},
 FS02:{accent:'#28caff',glow:'#537dff',shadow:'#0b2458',figure:'Vegeta · Super Saiyan',url:'https://en.dragon-ball-official.com/dragonball/jp/news/2024/02/t240216274-4.jpg?_=1773925380',size:'512px 512px',pos:'-299px -2px'},
 FS03:{accent:'#71f248',glow:'#c5ff5d',shadow:'#0b4539',figure:'Broly',url:'https://en.dragon-ball-official.com/dragonball/jp/news/2024/02/t240216274-4.jpg?_=1773925380',size:'512px 512px',pos:'-42px -260px'},
 FS04:{accent:'#c88aff',glow:'#ffd963',shadow:'#412065',figure:'Frieza',url:'https://en.dragon-ball-official.com/dragonball/jp/news/2024/02/t240216274-4.jpg?_=1773925380',size:'512px 512px',pos:'-299px -260px'},
 FS05:{accent:'#ff70a3',glow:'#9b6bef',shadow:'#4c1941',figure:'Bardock',url:'https://www.breakthecase.de/cdn/shop/files/00340434636747979837_8.png?v=1751116933&width=2048',size:'512px 512px',pos:'-6px -252px'},
 FS06:{accent:'#ff5879',glow:'#ffa0e2',shadow:'#51142c',figure:'Son Goku (Mini)',url:'https://www.breakthecase.de/cdn/shop/files/00340434636747979837_8.png?v=1751116933&width=2048',size:'512px 512px',pos:'-126px -252px'},
 FS07:{accent:'#42caff',glow:'#d0f5ff',shadow:'#0a395e',figure:'Vegeta (Mini)',url:'https://www.breakthecase.de/cdn/shop/files/00340434636747979837_8.png?v=1751116933&width=2048',size:'512px 512px',pos:'-253px -252px'},
 FS08:{accent:'#ffd45b',glow:'#4bd9ef',shadow:'#5c4113',figure:'Vegeta (Mini) · Super Saiyan 3',url:'https://www.breakthecase.de/cdn/shop/files/00340434636747979837_8.png?v=1751116933&width=2048',size:'512px 512px',pos:'-375px -252px'},
 FS09:{accent:'#62b9ff',glow:'#ffc65b',shadow:'#192b59',figure:'Shallot',url:'https://fr.dragon-ball-official.com/dragonball/jp/news/2025/06/t250614124-2.jpg?_=1775538420',size:'310px 310px',pos:'-34px -25px'},
 FS10:{accent:'#aaf852',glow:'#f558ae',shadow:'#263c22',figure:'Giblet',url:'https://fr.dragon-ball-official.com/dragonball/jp/news/2025/06/t250614124-2.jpg?_=1775538420',size:'310px 310px',pos:'-155px -25px'},
 FS11:{accent:'#ffad52',glow:'#f44b3f',shadow:'#572416',figure:'Son Goku · Super Saiyan 3',url:'https://shop.r10s.jp/suns-online-store/cabinet/tradingcard/11840152/imgrc0127276210.jpg',size:'310px 310px',pos:'-32px -25px'},
 FS12:{accent:'#ffe05b',glow:'#7bdf9e',shadow:'#4d3817',figure:'Son Goku · Super Saiyan',url:'https://shop.r10s.jp/suns-online-store/cabinet/tradingcard/11840152/imgrc0127276210.jpg',size:'310px 310px',pos:'-153px -25px'},
 FB01:{accent:'#35bdf5',glow:'#a9e6ff',shadow:'#102746',figure:'Son Goku · Super Saiyan Blue',leader:'FB01-001'},
 FB02:{accent:'#ed4d35',glow:'#ffb956',shadow:'#4b1826',figure:'Son Goku · Super Saiyan God',leader:'FB02-001'},
 FB03:{accent:'#e9ae44',glow:'#fff18e',shadow:'#47301b',figure:'Son Goku · GT',leader:'FB03-104'},
 FB04:{accent:'#8b67e8',glow:'#9ee2ff',shadow:'#281a59',figure:'Son Goku · Ultra Instinct',leader:'FB04-001'},
 FB05:{accent:'#e79939',glow:'#79e4ff',shadow:'#553b1b',figure:'Son Goku (Mini) · DA',leader:'FB05-001'},
 FB06:{accent:'#63ca64',glow:'#a9ed86',shadow:'#224b34',figure:'Broly · BR',leader:'FB06-048'},
 FB07:{accent:'#4fae99',glow:'#e6cf6d',shadow:'#193d3c',figure:'Shenron',leader:'FB07-097'},
 FB08:{accent:'#cb6b72',glow:'#ffc37b',shadow:'#4f2635',figure:'Son Gohan · Adolescence',leader:'FB08-001'},
 FB09:{accent:'#bc75ec',glow:'#7addf5',shadow:'#392557',figure:'Gogeta · BR',leader:'FB09-001'},
 FB10:{accent:'#6f9ef4',glow:'#e57cc6',shadow:'#202d60',figure:'Son Goku',leader:'FB10-001'},
 FB11:{accent:'#e7a64d',glow:'#ffca7a',shadow:'#583025',figure:'Son Goku · Legends',leader:'FB11-001'},
 FB12:{accent:'#62ceff',glow:'#93e8ff',shadow:'#18376d',figure:'Vegeta · Reach the God',leader:'FB12-001'}
};
function getPack(id){return PACKS[id]||{accent:'#ff9753',glow:'#ffdc5e',shadow:'#412a49',figure:'Fusion World',url:'',size:'cover',pos:'center'}}
function packVisual(id,mini=false){const p=getPack(id);const number=p.leader||((id.startsWith('FS')||id.startsWith('FB'))?id+'-01':'');const entry=cards.find(c=>c.set===id&&c.number===number&&c.variant==='NORMAL')||cards.find(c=>c.set===id&&c.number===number);const fallback=number?`https://www.dbs-cardgame.com/fw/images/cards/card/en/${number}${number.endsWith('-01')?'_f':''}.webp`:'';const src=safeImage(entry?.image||fallback);return `<div class="pack-art ${mini?'mini':''}" aria-hidden="true"><div class="pack-silhouette">${escapeHtml(id)}</div>${src?`<img class="character-portrait" src="${escapeHtml(src)}" alt="" loading="lazy" onerror="this.style.display='none'">`:''}</div>`}
function applyTheme(){
 const current=(view==='collection'&&selectedSet!=='ALL'&&PACKS[selectedSet])?selectedSet:'';
 const t=current?getPack(current):{accent:'#ff9f47',glow:'#ffdf62',shadow:'#2b1849'};
 const r=document.documentElement;
 r.style.setProperty('--theme',t.accent);
 r.style.setProperty('--theme-glow',t.glow);
 r.style.setProperty('--theme-shadow',t.shadow);
 r.style.setProperty('--page-figure',current?`url("https://static.dotgg.gg/dragonball/card/${getPack(current).leader||current+'-01'}.webp")`:'none');
 if(document.body) document.body.dataset.currentSet=current||'dashboard';
}

const DEFAULT={schema:1,quantities:{},prices:{},marketPrices:{},marketPriceUpdated:'',marketPriceUrl:'',marketPriceChecked:'',marketPriceStats:{},imageOverrides:{},purchases:[],gridColumns:3,ownedIds:[],favorites:[],localCards:[],unbackedAdds:[],catalogOverride:null,remoteUrl:'',lastChecked:'',lastBackup:'',preimport:[],seedApplied:false};
let db=null, storageMode='indexeddb',state=null,catalog=null,cards=[],sets=[],cardById=new Map(),view='dashboard',category='Starter',selectedSet='FS03',mode='gallery',visibleLimit=90,search='',ownedFilter='all',variantFilter='all',rarityFilter='all',typeFilter='all',toastTimer=null,modal=false,updateBusy=false;
function unique(a){return [...new Set(a)]}
function catalogCoverageLabel(s){return s&&s.complete?'Alle Varianten katalogisiert':'Varianten-/Namensprüfung offen'}
function percent(a,b){return b>0?Math.round(100*a/b):0}
function countStat(arr){const normal=arr.filter(x=>x.variant==='NORMAL'),alt=arr.filter(x=>x.variant!=='NORMAL');return{total:arr.length,owned:arr.filter(x=>isOwned(x.id)).length,base:normal.length,baseOwned:normal.filter(x=>isOwned(x.id)).length,alts:alt.length,altsOwned:alt.filter(x=>isOwned(x.id)).length}}
function quantity(id){return state.ownedIds.includes(id)?Math.max(1,state.quantities[id]||1):0}function isOwned(id){return quantity(id)>0}function isFav(id){return state.favorites.includes(id)}
function dbOpen(){return new Promise((resolve,reject)=>{const req=indexedDB.open('fusion-world-collector',1);req.onupgradeneeded=()=>{const d=req.result;if(!d.objectStoreNames.contains('data'))d.createObjectStore('data')};req.onsuccess=()=>{db=req.result;resolve()};req.onerror=()=>reject(req.error)})}
function dbRead(){return new Promise((res,rej)=>{const tx=db.transaction('data','readonly'),req=tx.objectStore('data').get('state');req.onsuccess=()=>res(req.result);req.onerror=()=>rej(req.error)})}
function dbSave(v){return new Promise((res,rej)=>{const tx=db.transaction('data','readwrite');tx.objectStore('data').put(v,'state');tx.oncomplete=res;tx.onerror=()=>rej(tx.error)})}
async function loadState(){try{await dbOpen();return await dbRead()}catch(e){storageMode='localstorage';try{return JSON.parse(localStorage.getItem('fusionWorldCollectorState')||'null')}catch{storageMode='volatile';return null}}}
let writeSerial=Promise.resolve();function save(){const snapshot=JSON.parse(JSON.stringify(state));writeSerial=writeSerial.catch(()=>{}).then(async()=>{try{if(storageMode==='indexeddb')await dbSave(snapshot);else if(storageMode==='localstorage')localStorage.setItem('fusionWorldCollectorState',JSON.stringify(snapshot))}catch(e){console.error('Save failed',e);notify('Speichern fehlgeschlagen – bitte Backup exportieren')}})}
function normalizeCatalog(c){if(!c||!Array.isArray(c.sets)||!Array.isArray(c.cards))throw Error('Ungültiger Katalog: sets/cards fehlen.');if(c.cards.length>30000)throw Error('Katalog überschreitet die Grenze von 30.000 Karten.');const ids=new Set();const ss=new Set();const normSets=c.sets.map(s=>{if(!s.id||!s.name||!s.category)throw Error('Set ohne Pflichtfelder');if(ss.has(s.id))throw Error('Doppelte Set-ID '+s.id);ss.add(s.id);return{id:String(s.id),name:String(s.name),category:String(s.category),color:safeColor(s.color),hero:String(s.hero||''),complete:!!s.complete}});const normCards=c.cards.map(x=>{if(!x.id||!x.number||!x.set||!x.name||!x.variant)throw Error('Karte ohne Pflichtfelder');if(ids.has(x.id))throw Error('Doppelte Karten-ID '+x.id);ids.add(x.id);if(!ss.has(x.set))throw Error('Karte ohne gültiges Set: '+x.id);return{id:String(x.id),number:String(x.number),name:String(x.name),set:String(x.set),variant:String(x.variant),rarity:String(x.rarity||''),type:String(x.type||''),image:safeImage(x.image||''),source:String(x.source||'imported'),print_label:String(x.print_label||''),print_origin:String(x.print_origin||''),tcgplayer_product_id:Number(x.tcgplayer_product_id||x.tcgplayerProductId)||null}});return{schema_version:1,version:String(c.version||'importiert'),sets:normSets,cards:normCards}}
function mergeCatalog(base,incoming){const s=new Map(base.sets.map(x=>[x.id,x]));for(const entry of incoming.sets)s.set(entry.id,{...s.get(entry.id),...entry});const c=new Map(base.cards.map(x=>[x.id,x]));for(const entry of incoming.cards)c.set(entry.id,{...c.get(entry.id),...entry});return{schema_version:1,version:incoming.version,sets:[...s.values()],cards:[...c.values()]}}
const HIDDEN_STARTER_PRINTINGS={
 FS06:new Set(['FS01-14#ALT-1','FB01-024#ALT-1']),
 FS07:new Set(['FS02-05#ALT-1','FS02-10#ALT-2','FB01-048#ALT-1','FB02-062#ALT-1'])
};
function isWrongStarterPrinting(c){return !!HIDDEN_STARTER_PRINTINGS[c.set]?.has(c.id)}
function rebuild(){migrateAliases();let cc=normalizeCatalog(window.FW_CATALOG);if(state.catalogOverride){try{cc=mergeCatalog(cc,normalizeCatalog(state.catalogOverride))}catch(e){console.error(e)}}catalog=cc;sets=cc.sets;const custom=state.localCards.filter(x=>!cc.cards.some(c=>c.id===x.id));cards=[...cc.cards,...custom];const canonical=new Map(window.FW_CATALOG.cards.map(c=>[c.id,c]));cards=cards.map(c=>{const v=canonical.get(c.id);return v?{...c,set:v.set,print_label:v.print_label||c.print_label,print_origin:v.print_origin||c.print_origin}:c});const order=new Map(sets.map((s,i)=>[s.id,i]));cards.sort((a,b)=>(order.get(a.set)??999)-(order.get(b.set)??999)||(parseInt(a.number.split('-').pop(),10)||0)-(parseInt(b.number.split('-').pop(),10)||0)||(a.variant==='NORMAL'?-1:b.variant==='NORMAL'?1:0)||a.id.localeCompare(b.id));cards=cards.filter(c=>!window.FW_CATALOG.aliases?.[c.id]&&!isWrongStarterPrinting(c));cardById=new Map(cards.map(c=>[c.id,c]));if(!sets.some(s=>s.id===selectedSet))selectedSet=sets[0]?.id||''}
function toast(t){const el=$('toast');el.textContent=t;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{el.hidden=true},2700)}function notify(t){toast(t)}
function applySeed(){if(state.seedApplied)return;const data=window.FW_SEED;state.ownedIds=unique([...state.ownedIds,...data.owned_ids.filter(id=>cardById.has(id))]);state.preimport=data.unresolved||[];state.seedApplied=true;save()}
// v1.8.2: card double-tap marks/unmarks ownership; a single card tap opens details after the
// double-tap window. Check buttons still require two taps. No collection changes on scrolling.
const DOUBLE_TAP_MS=520;
let pendingCardTap=null,pendingCardTimer=null;
function clearPendingCard(){
 if(pendingCardTimer!==null)clearTimeout(pendingCardTimer);
 pendingCardTimer=null;
 pendingCardTap?.el?.classList?.remove('tap-armed');
 pendingCardTap=null;
}
function requestCardTap(id,el,kind){
 if(!cardById.has(id))return;
 const now=performance.now();
 if(pendingCardTap&&pendingCardTap.id===id&&now-pendingCardTap.at<=DOUBLE_TAP_MS){
  clearPendingCard();changeOwned(id);return;
 }
 clearPendingCard();
 pendingCardTap={id,at:now,el,kind};
 el?.classList?.add('tap-armed');
 pendingCardTimer=setTimeout(()=>{
  const pending=pendingCardTap;
  if(!pending||pending.id!==id||pending.el!==el)return;
  clearPendingCard();
  if(kind==='detail'&&el.isConnected)openDetail(id);
 },DOUBLE_TAP_MS+50);
}
function changeOwned(id){if(!cardById.has(id))return;const had=isOwned(id);if(had){state.ownedIds=state.ownedIds.filter(x=>x!==id);state.quantities[id]=0}else{state.ownedIds.push(id);state.quantities[id]=1;if(!state.unbackedAdds.includes(id))state.unbackedAdds.push(id)}save();render();toast(had?'Als fehlend markiert':'✓ Karte vorhanden')}
function toggleHeart(id){state.favorites=isFav(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();render();toast(isFav(id)?'Auf die Wunschliste gesetzt':'Von Wunschliste entfernt')}
function visibleCards(){let v=cards;if(view==='collection')v=v.filter(c=>c.set===selectedSet);if(view==='missing')v=v.filter(c=>!isOwned(c.id));if(view==='wishlist')v=v.filter(c=>isFav(c.id));if(view==='missing'||view==='wishlist')v=v.filter(c=>(category==='Alle'||sets.some(s=>s.id===c.set&&s.category===category))&&(selectedSet==='ALL'||c.set===selectedSet));if(search.trim()){let q=search.toLocaleLowerCase().trim();v=v.filter(c=>[c.number,c.name,c.set,c.id].some(t=>t.toLocaleLowerCase().includes(q)))}if(ownedFilter==='owned')v=v.filter(c=>isOwned(c.id));if(ownedFilter==='missing')v=v.filter(c=>!isOwned(c.id));if(variantFilter==='alt')v=v.filter(c=>c.variant!=='NORMAL');if(variantFilter==='normal')v=v.filter(c=>c.variant==='NORMAL');if(rarityFilter!=='all')v=v.filter(c=>(c.rarity||'unbekannt')===rarityFilter);if(typeFilter!=='all')v=v.filter(c=>(c.type||'unbekannt')===typeFilter);return v}
function bar(n,d){return `<div class="meter"><span style="width:${percent(n,d)}%"></span></div>`}
function backupPrompt(){return state.unbackedAdds.length>=25?`<div class="backup-banner"><strong>⚠ Backup empfohlen</strong><br>Du hast seit dem letzten Export ${state.unbackedAdds.length} verschiedene Karten als vorhanden markiert. <button class="text-link" data-action="export">Jetzt sichern →</button></div>`:''}
(function(){if(typeof document.createElement!=='function')return;const style=document.createElement('style');style.textContent=".fw-compact{padding:14px 16px;margin-bottom:13px}.fw-summarytop{display:flex;align-items:center;justify-content:space-between;margin-bottom:9px}.fw-count{display:flex;align-items:baseline;gap:5px}.fw-count b{font-size:29px;line-height:1.2}.fw-count span{color:#a7b4c9;font-size:14px}.fw-percent{font-size:25px;color:#ffc966}.fw-smallstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-top:10px}.fw-smallstats span{font-size:11px;color:#a4b0c4}.fw-smallstats b{display:block;font-size:13px;color:#eef2fb;margin-top:2px}.fw-valuebar{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:11px;border-top:1px solid #ffffff1f;padding-top:10px}.fw-valuebar div{min-width:0}.fw-valuebar small{display:block;color:#9fabc2;font-size:11px}.fw-valuebar b{display:block;font-size:18px;color:#ffc977;white-space:nowrap}.fw-pricehint{margin:5px 0 0;font-size:10px;color:#8494ae}.fw-podiumtitle{display:flex;align-items:baseline;justify-content:space-between;gap:5px;margin-bottom:10px}.fw-podiumtitle h2{font-size:17px;margin:0}.fw-podiumtitle span{font-size:10px;color:#a9b6cb}.fw-podium{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:end;gap:8px;padding:9px 0 0}.fw-step{min-width:0;border:0;background:none;color:inherit;display:flex;flex-direction:column;align-items:stretch;padding:0;position:relative;text-align:center;cursor:pointer}.fw-step.first{z-index:2}.fw-rank{position:absolute;z-index:3;top:-9px;left:50%;transform:translateX(-50%);font-size:12px;font-weight:900;border-radius:18px;padding:2px 9px;background:linear-gradient(#ffe99d,#bf7926);color:#35200a;box-shadow:0 0 12px #ffbe4b55}.fw-cardart{height:142px;background:radial-gradient(ellipse at center,#5a4775,#131c31);border:1px solid #67728e;border-radius:10px 10px 3px 3px;overflow:hidden;display:flex;justify-content:center}.fw-cardart img{height:100%;width:100%;object-fit:contain}.fw-step.first .fw-cardart{height:174px;border-color:#d8a04d;box-shadow:0 0 20px #f3ab3c3d}.fw-cardlabel{display:flex;flex-direction:column;gap:2px;background:#131c30;border:1px solid #39445d;border-top:0;padding:6px 3px 7px;min-height:66px}.fw-cardlabel strong{font-size:11px;line-height:1.2;overflow-wrap:anywhere}.fw-cardlabel small{font-size:9px;color:#a2b1cc}.fw-cardlabel b{font-size:13px;color:#ffd074}.fw-plinth{height:34px;display:grid;place-items:center;background:linear-gradient(145deg,#4e344e,#1d263d);border:1px solid #675174;border-top:2px solid #a58291;border-radius:0 0 11px 11px;font-size:15px;font-weight:900;color:#e8c9a4}.fw-step.first .fw-plinth{height:59px;background:linear-gradient(145deg,#935527,#34304d);border-color:#bb8e57}.fw-step.third .fw-plinth{height:24px}.fw-empty{height:160px;display:grid;place-items:center;padding:5px;color:#8591a9;font-size:11px;background:#111a2a;border:1px solid #39445d;border-radius:9px}.fw-step.first .fw-empty{height:200px}@media(max-width:400px){.fw-cardart{height:115px}.fw-step.first .fw-cardart{height:147px}.fw-compact{padding:12px}.fw-cardlabel strong{font-size:10px}.fw-podium{gap:5px}.fw-valuebar b{font-size:16px}}";document.head.appendChild(style)})();
(function(){if(typeof document.createElement!=='function')return;const st=document.createElement('style');st.textContent=".fw-podium{gap:6px;padding-top:5px}.fw-cardart{height:108px}.fw-step.first .fw-cardart{height:128px}.fw-cardlabel{min-height:51px;padding:4px 3px 5px;gap:1px}.fw-cardlabel strong{font-size:10px}.fw-cardlabel small{font-size:9px}.fw-cardlabel b{font-size:12px}.fw-plinth{height:24px}.fw-step.first .fw-plinth{height:38px}.fw-step.third .fw-plinth{height:17px}.fw-compact{padding:12px 14px;margin-bottom:10px}.fw-podiumtitle{margin-bottom:7px}@media(max-width:400px){.fw-cardart{height:95px}.fw-step.first .fw-cardart{height:116px}.fw-cardlabel{min-height:48px}.fw-step.first .fw-plinth{height:32px}.fw-plinth{height:20px}.fw-step.third .fw-plinth{height:15px}}";document.head.appendChild(st)})();
function dash(){
 const t=countStat(cards),v=valueTotals(),owned=cards.filter(c=>isOwned(c.id));
 const copies=owned.reduce((sum,c)=>sum+quantity(c.id),0);
 const top=owned.filter(c=>unitPrice(c.id)!==null).sort((a,b)=>unitPrice(b.id)-unitPrice(a.id)||a.id.localeCompare(b.id)).slice(0,3);
 const podium=[top[1],top[0],top[2]].map((c,i)=>{
 const rank=[2,1,3][i],height=['second','first','third'][i];
 if(!c)return `<div class="fw-step ${height}"><div class="fw-empty">Noch keine Karte mit Preis</div><div class="fw-plinth">#${rank}</div></div>`;
 const img=cardImage(c);
 return `<button class="fw-step ${height}" data-action="detail" data-id="${escapeHtml(c.id)}" aria-label="Platz ${rank}: ${escapeHtml(c.name)}"><div class="fw-rank">${rank}</div><div class="fw-cardart">${img?`<img src="${escapeHtml(img)}" alt="${escapeHtml(c.name)}" loading="lazy" onerror="this.style.display='none'">`:''}</div><div class="fw-cardlabel"><strong>${escapeHtml(c.name)}</strong><small>${escapeHtml(c.number)}</small><b>${money(unitPrice(c.id))}</b></div><div class="fw-plinth">#${rank}</div></button>`}).join('');
 return `<div class="page-heading be-dashboard-heading"><h1>Dashboard</h1><button class="be-add-button" data-action="openBoosterEntry" aria-label="Karten hinzufügen" title="Karten hinzufügen">+</button></div>${backupPrompt()}
 <section class="fw-compact panel"><div class="fw-summarytop"><div><span class="summary-label">ERFASSTER KARTENBESTAND</span><div class="fw-count"><b>${t.owned}</b><span>/ ${t.total}</span></div></div><strong class="fw-percent">${percent(t.owned,t.total)} %</strong></div>${bar(t.owned,t.total)}
 <div class="fw-smallstats"><span>Normal <b>${t.baseOwned} / ${t.base}</b></span><span>ALT <b>${t.altsOwned} / ${t.alts}</b></span><span>Exemplare <b>${copies}</b></span></div>
 <div class="fw-valuebar"><div><small>Wert ohne Dubletten</small><b>${money(v.single)}</b></div><div><small>Inkl. Dubletten</small><b>${money(v.total)}</b></div></div>
 ${v.priced<v.count?`<p class="fw-pricehint">Teilwerte: ${v.count-v.priced} Varianten ohne Preis</p>`:''}</section>
 <section class="fw-podiumblock"><div class="fw-podiumtitle"><h2>Top 3 wertvollste Karten</h2><span>Marktwert · USD</span></div><div class="fw-podium">${podium}</div></section>`;
}
function selectWidget(){const categories=['Starter','Booster','Promo','Energy'],available=sets.filter(s=>category==='Alle'||s.category===category);return `<div class="selector-row"><div class="field"><label>Kategorie</label><select data-field="category"><option value="Alle" ${category==='Alle'?'selected':''}>Alle Kategorien</option>${categories.map(c=>`<option value="${c}" ${c===category?'selected':''}>${c}</option>`).join('')}</select></div><div class="field"><label>Set / Pack</label><select data-field="selectedSet">${view!=='collection'?`<option value="ALL" ${selectedSet==='ALL'?'selected':''}>Alle Sets</option>`:''}${available.map(s=>`<option value="${escapeHtml(s.id)}" ${selectedSet===s.id?'selected':''}>${escapeHtml(s.id)} · ${escapeHtml(s.name)}</option>`).join('')}</select></div></div>`}
function activeFilterCount(){return [search.trim()!=='',ownedFilter!=='all',variantFilter!=='all',rarityFilter!=='all',typeFilter!=='all'].filter(Boolean).length}
function filterWidget(){const n=activeFilterCount();return `<div class="filter-topline"><button class="filter-launch" type="button" data-action="openFilters" aria-haspopup="dialog"><span class="filter-glyph">⚙</span><span>Filter & Suche</span>${n?`<span class="filter-bubble">${n}</span>`:''}<span class="filter-chevron">›</span></button>${n?`<button class="filter-clear" data-action="clearFilters" aria-label="Alle Filter zurücksetzen">Zurücksetzen ×</button>`:''}</div>`}
function openFilters(){
 if(modal)return;
 beginDialog('filters');
 const rarities=unique(cards.map(c=>c.rarity||'unbekannt')).sort();
 const types=unique(cards.map(c=>c.type||'unbekannt')).sort();
 const opt=(name,list,value)=>`<select name="${name}" id="filter-${name}">${list.map(([v,label])=>`<option value="${escapeHtml(v)}" ${v===value?'selected':''}>${escapeHtml(label)}</option>`).join('')}</select>`;
 const filterOptions=[['all','Alle Karten'],['owned','Vorhanden'],['missing','Fehlend']];
 const variantOptions=[['all','Normal + ALT'],['normal','Nur Normal'],['alt','Nur ALT']];
 const host=$('modalHost');
 host.innerHTML=`<div class="modal-backdrop filter-backdrop"><div class="modal filter-modal" role="dialog" aria-modal="true" aria-labelledby="filterHeading"><div class="filter-modal-head"><div><span class="label">KARTEN ANZEIGEN</span><h2 id="filterHeading">Filter & Suche</h2></div><button type="button" class="filter-x" id="filterClose" aria-label="Schließen">×</button></div><form id="filterForm"><label for="filter-search">Name oder Kartennummer</label><input id="filter-search" name="search" type="search" autocomplete="off" placeholder="z. B. Broly oder FS03-07" value="${escapeHtml(search)}"><div class="filter-modal-grid"><div><label for="filter-owned">Besitz</label>${opt('owned',filterOptions,ownedFilter)}</div><div><label for="filter-variant">Variante</label>${opt('variant',variantOptions,variantFilter)}</div><div><label for="filter-rarity">Seltenheit</label>${opt('rarity',[['all','Alle'],...rarities.map(x=>[x,x])],rarityFilter)}</div><div><label for="filter-type">Kartentyp</label>${opt('type',[['all','Alle'],...types.map(x=>[x,x])],typeFilter)}</div></div><div class="filter-actions"><button type="button" class="btn" id="filterReset">Zurücksetzen</button><button type="submit" class="btn primary">✓ Anwenden</button></div></form></div></div>`;
 const form=$('filterForm');
 const close=closeModal;
 $('filterClose').addEventListener('click',close);
 host.querySelector('.filter-backdrop').addEventListener('click',e=>{if(e.target.classList.contains('filter-backdrop'))close()});
 $('filterReset').addEventListener('click',()=>{form.elements.namedItem('search').value='';form.elements.namedItem('owned').value='all';form.elements.namedItem('variant').value='all';form.elements.namedItem('rarity').value='all';form.elements.namedItem('type').value='all'});
 form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form);search=String(d.get('search')||'').trim();ownedFilter=String(d.get('owned'));variantFilter=String(d.get('variant'));rarityFilter=String(d.get('rarity'));typeFilter=String(d.get('type'));visibleLimit=90;close();render()});
 $('filter-search').focus();
}

function variantLabel(c){return c.print_label||(c.variant==='NORMAL'?'Normal':'ALT '+(c.id.split('#ALT-')[1]||''))}
function heart(c){const fav=isFav(c.id);return `<button type="button" data-action="favorite" data-id="${escapeHtml(c.id)}" class="heart corner-heart ${fav?'is-fav':''}" aria-pressed="${fav}" aria-label="${escapeHtml(c.number)}: Wunschliste ${fav?'entfernen':'hinzufügen'}">${fav?'♥':'♡'}</button>`}
function cardImage(c){return safeImage(state.imageOverrides[c.id]||c.image)}
function priceMeta(id){const a=state.prices[id],b=state.marketPrices?.[id];return a&&typeof a.amount==='number'?{...a,manual:true}:b&&typeof b.amount==='number'?{...b,manual:false}:null}
function unitPrice(id){const v=priceMeta(id)?.amount;return typeof v==='number'&&Number.isFinite(v)&&v>=0?v:null}
function marketCoverage(){const total=Object.keys(state.marketPrices||{}).filter(id=>cardById.has(id)).length;return total}
function idCoverage(){return cards.filter(c=>tcgProductId(c)).length}

function money(n){return new Intl.NumberFormat('de-DE',{style:'currency',currency:'USD'}).format(n)}
function priceText(id){const p=unitPrice(id);if(p===null)return '—';const meta=priceMeta(id);return money(p)+(meta?.priceType==='dated_reference'?'¹':meta?.priceType==='historical'?'²':'')}
function listCards(v){return `<div class="card-list">${v.map(c=>`<div class="card-row ${c.variant!=='NORMAL'?'alt':''} ${isOwned(c.id)?'is-owned':''}"><button class="check ${isOwned(c.id)?'yes':''}" data-action="owned" data-id="${escapeHtml(c.id)}" aria-label="Besitz ändern: zweimal tippen" aria-pressed="${isOwned(c.id)}">${isOwned(c.id)?'✓':''}</button><button class="card-info" data-action="detail" data-id="${escapeHtml(c.id)}"><span class="card-number">${escapeHtml(c.number)} <b>×${quantity(c.id)}</b> <span class="unit-price">${priceText(c.id)}</span> ${c.variant!=='NORMAL'?'<span class="tag">'+escapeHtml(variantLabel(c))+'</span>':''}</span><span class="card-name">${escapeHtml(c.name)}</span></button>${heart(c)}</div>`).join('')}</div>`}
function galleryCards(v,forceCols){return `<div class="gallery columns-${forceCols||state.gridColumns}">${v.map(c=>{const img=cardImage(c);return `<div class="gal-item ${isOwned(c.id)?'is-owned':''}"><button type="button" style="--setcolor:${safeColor(sets.find(s=>s.id===c.set)?.color)}" class="gal-card ${c.variant!=='NORMAL'?'alt':''} ${isOwned(c.id)?'is-owned':''}" data-action="detail" data-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(c.number+' '+c.name)}: Details, ${quantity(c.id)} vorhanden">${img?`<img loading="lazy" alt="${escapeHtml(c.name)}" src="${escapeHtml(img)}" onerror="this.style.display='none';this.parentElement.classList.add('img-failed')">`:''}<span class="gal-symbol">${escapeHtml(c.set)}</span><span class="gal-hint">${c.variant!=='NORMAL'?'ALT ART':'NORMAL'}</span><span class="gal-name">${escapeHtml(c.name)}</span></button>${heart(c)}<div class="compact-status ${isOwned(c.id)?'owned':''}" aria-label="${isOwned(c.id)?'Vorhanden':'Fehlt'}">${isOwned(c.id)?'✓':'○'}</div><div class="gal-caption"><span>${escapeHtml(c.number)}</span><b>×${quantity(c.id)}</b><small class="gal-unit-price">${priceText(c.id)}</small></div>${c.variant!=='NORMAL'?'<span class="compact-variant">'+escapeHtml(variantLabel(c))+'</span>':''}${state.gridColumns===2?`<div class="tile-price">${priceText(c.id)}</div>`:''}</div>`}).join('')}</div>`}
(function(){if(typeof document.createElement!=='function')return;const st=document.createElement('style');st.textContent=".collection-search-icon{flex:0 0 47px;width:47px;height:47px;display:grid;place-items:center;background:linear-gradient(155deg,#f6a34e,#943a25);color:white;border:1px solid #f7c079;border-radius:13px;font-size:35px;line-height:1;cursor:pointer;box-shadow:0 4px 15px #ef8c3e30}.page-heading .collection-search-icon{margin-left:auto}";document.head.appendChild(st)})();
function cardsPage(){const title=view==='collection'?'Meine Sammlung':view==='missing'?'Fehlende Karten':'Wunschliste';const set=sets.find(s=>s.id===selectedSet),setCards=cards.filter(c=>c.set===selectedSet),st=countStat(setCards),v=visibleCards();let s=`<div class="page-heading"><div><span class="label">FUSION WORLD COLLECTOR</span><h1>${title}</h1></div><button type="button" class="collection-search-icon" data-action="openFilters" aria-label="Filter und Suche öffnen" title="Filter und Suche">⌕</button></div>${backupPrompt()}${selectWidget()}`;
 if(view==='collection'&&set){s+=`<div class="set-banner" style="--setcolor:${safeColor(getPack(set.id).accent||set.color)}"><div class="banner-lines" aria-hidden="true"></div>${packVisual(set.id)}<div class="banner-copy"><span class="label">${escapeHtml(set.category).toUpperCase()} · ${escapeHtml(set.id)}</span><div class="banner-figure-name">${escapeHtml(getPack(set.id).figure)}</div><strong>${escapeHtml(set.name)}</strong><p>${st.owned} von ${st.total} erfassten Varianten</p>${set.complete?`${bar(st.owned,st.total)}<div class="description">Normal ${st.baseOwned}/${st.base}${st.baseOwned===st.base?' ✓':''} · ALT ${st.altsOwned}/${st.alts}${st.alts===st.altsOwned?' ✓':''} ${st.owned===st.total?'· Vollständig ✓':''}</div>`:`<div class="description">⚠ Teilkatalog: Noch keine aussagekräftige Set-Vollständigkeit. Weitere Einträge können importiert werden.</div>`}</div></div>`}
 s+='';
 if(!v.length){s+=`<div class="empty"><span style="font-size:40px">${view==='wishlist'?'♡':'◎'}</span><strong>Keine Karten gefunden</strong><p>${view==='wishlist'?'Tippe bei einer Karte auf das Herz.':'Ändere die Filter oder wähle ein anderes Set.'}</p><button class="btn" data-action="clearFilters">Filter zurücksetzen</button></div>`}else {const subset=v.slice(0,visibleLimit);s+=view==='collection'?galleryCards(subset,3):(mode==='gallery'?galleryCards(subset):listCards(subset));if(v.length>subset.length)s+=`<div class="load-more"><p>${subset.length} von ${v.length} Karten angezeigt</p><button class="btn primary" data-action="showMore">Weitere 90 anzeigen ↓</button></div>`;}
 return s}
function settingsPage(){const pending=state.preimport||[];return `<div class="settings-page"><div class="page-heading"><div><span class="label">LOKAL · DEIN GERÄT</span><h1>Einstellungen</h1></div></div>${backupPrompt()}<div class="panel"><h3>💾 Backup deiner Sammlung</h3><p>Bestand, Stückzahlen, Preise, Käufe, Bilderzuordnungen, Wunschliste, eigene Karten und der Katalog werden als JSON gesichert. Erinnerung nach 25 verschiedenen neu markierten Karten.</p><div class="btn-row"><button class="btn primary" data-action="export">Backup exportieren</button><button class="btn" data-action="importBackup">Backup importieren</button></div><p>Letzter Export: ${escapeHtml(state.lastBackup?new Date(state.lastBackup).toLocaleString('de-DE'):'noch keiner')} · Neue Markierungen: ${state.unbackedAdds.length}/25</p></div><div class="panel"><h3>💲 Marktpreise · TCGplayer</h3><p>Quelle: TCGplayer Market Price (USD), importiert über TCGCSV. Die Werte sind Marktschätzungen und keine garantierten Verkaufspreise. ¹ Datierte externe Referenz (kein Livepreis), ² historischer Preis. Manuelle Einzelpreise haben Vorrang.</p><p><b>${marketCoverage()} von ${cards.length} Katalogvarianten mit Marktpreis</b> · <b>${idCoverage()} verifizierte Produkt-IDs</b> · ${cards.length-idCoverage()} ohne Produkt-ID · Preisstand: ${escapeHtml(state.marketPriceUpdated||'nicht vorhanden')}</p><p>${escapeHtml(state.marketPriceStats?.note||'Noch keine Marktpreise geladen. Fehlende Werte bleiben unbekannt, nicht $0.')}</p><div class="btn-row"><button class="btn primary" data-action="importPrices">Preisdatei importieren</button><button class="btn" data-action="clearMarketPrices">Marktpreise löschen</button></div><label class="field"><span class="small">Optionale externe Preis-URL · bei GitHub Pages automatisch auf ./prices.json gesetzt</span><input id="priceFeedUrl" type="url" placeholder="https://.../prices.json" value="${escapeHtml(state.marketPriceUrl||autoPriceFeedUrl())}"></label><div class="btn-row"><button class="btn" data-action="savePriceFeed">Adresse speichern</button><button class="btn" data-action="updateMarketPrices">Preise aktualisieren</button></div><p class="small">Ein automatischer Tagesabruf funktioniert nur von einer entsprechend gehosteten JSON-Datei. TCGCSV selbst blockiert den direkten Browserzugriff. <a href="https://tcgcsv.com/" target="_blank" rel="noopener noreferrer">TCGCSV ↗</a> · <a href="https://www.tcgplayer.com/categories/trading-and-collectible-card-games/dragon-ball-super-fusion-world/price-guides" target="_blank" rel="noopener noreferrer">TCGplayer Preisführer ↗</a></p></div><div class="panel"><h3>📦 Katalog</h3><p>Katalogdatenstand ${escapeHtml(catalog.version)} · App-Version ${APP_VERSION} · ${cards.length} Varianten in ${sets.length} Gruppen. FS01–FS12 mit Basislisten/ALT-Slots; Booster/Promo mit geprüften Grundkarten-Nummernreihen, aber noch unvollständigen Variantenlisten.</p><div class="btn-row"><button class="btn" data-action="importCatalog">Katalogdatei importieren</button><button class="btn" data-action="addCard">+ Karte ergänzen</button></div><label class="field"><span class="small">Adresse einer versionierten Katalog-JSON-Datei (optional, HTTPS mit CORS)</span><input id="feedUrl" type="url" placeholder="https://.../catalog.json" value="${escapeHtml(state.remoteUrl||'')}"></label><div class="btn-row"><button class="btn" data-action="saveFeed">Adresse speichern</button><button class="btn" data-action="checkUpdates">Updates prüfen</button></div><p>Automatische Prüfung maximal einmal täglich nach Einrichten einer URL. Wir verwenden keine unbestätigte Bandai-API. Besitzhaken bleiben unverändert.</p></div><div class="panel"><h3>🖼 Offline-Bilder</h3><p>Für alle zwölf Starter sowie für zahlreiche Booster und Promos sind externe Bildadressen hinterlegt. Bildlinks sind nicht alle überprüft; nicht verfügbare Motive zeigen Platzhalter. Die Bilder benötigen Internet und können vom Anbieter blockiert werden.</p><button class="btn" data-action="cacheSet">Onlinebilder dieses Sets offline speichern (Test)</button><p>Ausgewähltes Set: ${escapeHtml(selectedSet)}. Der Offline-Download setzt HTTPS und die Freigabe des Bildanbieters (CORS) voraus; er kann scheitern. Bildrechte verbleiben beim jeweiligen Rechteinhaber.</p></div><div class="panel"><h3>🔎 Import-Kontrolle</h3><p>Der bisherige Besitz wurde aus unserem Sammelprotokoll übernommen. Bei geöffneten Decks sind die normalen Karten als vorhanden abgeleitet worden. Diese Zuordnung kannst du in der Sammlung einzeln korrigieren.</p>${pending.map(x=>`<p>• <b>${escapeHtml(x.context)}</b>: ${escapeHtml(x.note)}</p>`).join('')}<p>Speicher: ${storageMode==='indexeddb'?'IndexedDB':storageMode==='localstorage'?'localStorage (Fallback)':'nur temporär – Backup dringend empfohlen'}</p></div><div class="panel"><h3>Quellen und Grenzen</h3><p>Starter nach offizieller Fusion World Card Database. Booster: veröffentlichte Setzählungen und ausgewählte Namens-/ALT-Listen. Promotion Cards: öffentliches Promo-Verzeichnis. Verlinkte Bilder: DotGG (ohne Bilddateien im Download). Für eine dauerhafte öffentliche Weiterverbreitung sind Nutzungsrechte zu klären.</p><p><a href="https://www.dbs-cardgame.com/fw/en/cardlist/" rel="noopener noreferrer" target="_blank">Offizielle Karten-Datenbank ↗</a> · <a href="https://dragonball.gg/cards/" target="_blank" rel="noopener noreferrer">Quelle der Test-Kartenbilder ↗</a></p></div></div>`}
function shell(content){$('screen').innerHTML=content;document.querySelectorAll('.bottom-nav button').forEach(b=>{b.classList.toggle('active',b.dataset.tab===view)})}
function render(){if(!state)return;applyTheme();shell(view==='booster'?boosterPage():view==='dashboard'?dash():view==='settings'?settingsPage():view==='value'?valuePage():cardsPage())}
// Keep only navigation in session history. Collection edits always use live state.
let currentDialog=null, restoring=false, closing=false, afterClose=null;
function navigationState(){
 return {collector:1,view,category,selectedSet,mode,visibleLimit,search,ownedFilter,
  variantFilter,rarityFilter,typeFilter,y:window.scrollY,dialog:currentDialog};
}
function rememberPage(){
 if(!restoring&&!closing)history.replaceState(navigationState(),'');
}
function beginDialog(kind,id){
 clearPendingCard();
 rememberPage();
 currentDialog={kind,id};
 modal=true;
 if(!restoring)history.pushState(navigationState(),'');
}
function restorePage(page){
 if(page?.collector!==1)return;
 clearPendingCard();
 restoring=true;
 try{
  if(modal)dismissDialog();
  ({view,category,selectedSet,mode,visibleLimit,search,ownedFilter,
    variantFilter,rarityFilter,typeFilter}=page);
  render();
  window.scrollTo(0,page.y);
  const dialog=page.dialog;
  if(dialog?.kind==='detail')openDetail(dialog.id);
  if(dialog?.kind==='filters')openFilters();
  if(dialog?.kind==='purchase')purchaseModal();
  if(dialog?.kind==='custom')customModal();
 }finally{restoring=false}
}
function startNavigation(){
 history.scrollRestoration='manual';
 if(history.state?.collector===1)restorePage(history.state);
 else{render();rememberPage()}
 window.addEventListener('pagehide',rememberPage);
 window.addEventListener('popstate',event=>{
  const page=event.state;
  // A dialog sits directly above its list. Keep the list DOM and applied filters.
  if(modal&&page?.collector===1&&!page.dialog&&page.view===view){
   const next=afterClose;
   dismissDialog();
   rememberPage();
   if(next)next();
  }else restorePage(page);
 });
}
function closeModal(next){
 if(!modal||closing)return;
 afterClose=typeof next==='function'?next:null;
 closing=true;
 history.back();
}
function go(tab,target){
 if(modal)return;
 const changed=tab!==view||(target&&target.id!==selectedSet);
 if(changed)rememberPage();
 if(target){category=target.category;selectedSet=target.id}
 clearPendingCard();visibleLimit=90;view=tab;if(tab==='collection'&&selectedSet==='ALL')selectedSet=sets.find(s=>s.category===category)?.id||'FS01';if(tab==='missing'||tab==='wishlist'){category='Alle';selectedSet='ALL'}search='';ownedFilter='all';variantFilter='all';rarityFilter='all';typeFilter='all';render();scrollTo({top:0,behavior:'instant'});
 if(changed)history.pushState(navigationState(),'');
 else rememberPage();
}
function fileInput(accept,callback){const input=$('fileInput');input.value='';input.accept=accept;input.onchange=async()=>{const file=input.files?.[0];if(!file)return;try{await callback(JSON.parse(await file.text()))}catch(e){notify('Datei nicht übernommen: '+e.message)}};input.click()}
function downloadJson(name,obj){const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)}
function doBackup(){const now=new Date().toISOString();const backup={kind:'fusion-world-collector-backup',schema_version:1,created_at:now,quantities:state.quantities,prices:state.prices,marketPrices:state.marketPrices,marketPriceUpdated:state.marketPriceUpdated,marketPriceUrl:state.marketPriceUrl,marketPriceChecked:state.marketPriceChecked,marketPriceStats:state.marketPriceStats,imageOverrides:state.imageOverrides,purchases:state.purchases,gridColumns:state.gridColumns,ownedIds:state.ownedIds,favorites:state.favorites,localCards:state.localCards,unbackedAdds:[],catalogSnapshot:catalog,preimport:state.preimport};downloadJson(`Fusion_World_Backup_${now.slice(0,10)}.json`,backup);state.lastBackup=now;state.unbackedAdds=[];save();render();notify('Backup-Download gestartet')}
async function backupImport(data){if(data.kind!=='fusion-world-collector-backup'||data.schema_version!==1||!Array.isArray(data.ownedIds)||!Array.isArray(data.favorites))throw Error('Kein kompatibles Fusion-World-Backup');if(data.ownedIds.some(id=>typeof id!=='string')||data.favorites.some(id=>typeof id!=='string'))throw Error('Falsche Karten-IDs');let c=data.catalogSnapshot?normalizeCatalog(data.catalogSnapshot):null;if(!confirm(`Backup vom ${data.created_at||'unbekannt'} importieren? Deine aktuellen Haken und die Wunschliste werden ersetzt.`))return;const extra=normalizeExtras(data);Object.assign(state,extra);state.marketPrices=normalizeMarketPrices(data.marketPrices);state.marketPriceUpdated=String(data.marketPriceUpdated||'');state.marketPriceUrl=String(data.marketPriceUrl||'');state.marketPriceChecked=String(data.marketPriceChecked||'');state.marketPriceStats=data.marketPriceStats&&typeof data.marketPriceStats==='object'?data.marketPriceStats:{};state.ownedIds=unique(data.ownedIds);state.favorites=unique(data.favorites);state.localCards=Array.isArray(data.localCards)?data.localCards:[];state.catalogOverride=c?{...c,cards:c.cards.filter(item=>!window.FW_CATALOG.cards.some(current=>current.id===item.id))}:state.catalogOverride;state.preimport=Array.isArray(data.preimport)?data.preimport:[];state.unbackedAdds=[];state.lastBackup=data.created_at||new Date().toISOString();state.seedApplied=true;rebuild();save();render();notify('Backup importiert – Sammlung wiederhergestellt')}
// Explicit TCGplayer product IDs are edition-specific. Never infer IDs from printed card numbers.
// Expand this verified mapping as the source feed supplies validated IDs for other sets.
const APP_VERSION="1.8.9";
const TCGPLAYER_PRODUCT_IDS={'FB08-121#ALT-2':666774};
async function loadVerifiedProductIds(){try{const r=await fetch('./tcgplayer-product-ids.json',{cache:'no-store'});if(!r.ok)return;const payload=await r.json();if(!payload||!payload.ids||typeof payload.ids!=='object')return;for(const [id,value] of Object.entries(payload.ids)){const n=Number(value);if(cardById.has(id)&&Number.isInteger(n)&&n>0)TCGPLAYER_PRODUCT_IDS[id]=n}}catch(e){console.warn('TCGplayer product ID map not available',e)}}
function tcgProductId(card){return Number(card?.tcgplayer_product_id||TCGPLAYER_PRODUCT_IDS[card?.id])||null}
function productIdIndex(){const index=new Map(),ambiguous=new Set();for(const c of cards){const id=tcgProductId(c);if(!id)continue;if(index.has(id)){ambiguous.add(id);continue}index.set(id,c.id)}for(const id of ambiguous)index.delete(id);return index}
function normalizePriceFeed(feed){
 if(!feed||feed.kind!=='fusion-world-market-prices'||feed.schema_version!==1||!feed.prices||Array.isArray(feed.prices)||typeof feed.prices!=='object')throw Error('Keine kompatible Fusion-World-Preisdatei');
 if(Object.keys(feed.prices).length>30000)throw Error('Preisdatei zu groß');
 const incoming={},unknown=[],conflicts=[];const byProductId=productIdIndex();
 for(const [rawId,item] of Object.entries(feed.prices)){
  const urlProductId=typeof item?.url==='string'?Number(item.url.match(/\/product\/(\d+)(?:\/|\?|$)/)?.[1]||0):0;
  const productId=Number(item?.tcgplayer_product_id||item?.product_id||item?.productId||urlProductId||(/^\d+$/.test(rawId)?rawId:0));
  const mapped=productId?byProductId.get(productId):null;
  // Product ID wins over ambiguous printed card numbers; reject contradictory matches.
  if(mapped&&cardById.has(rawId)&&mapped!==rawId){conflicts.push(rawId);continue}
  const id=mapped||(cardById.has(rawId)?rawId:null);
  if(!id){unknown.push(rawId);continue}
  const expected=tcgProductId(cardById.get(id));
  if(expected&&productId&&expected!==productId){conflicts.push(rawId);continue}
  const val=typeof item==='number'?item:item?.amount;
  if(typeof val!=='number'||!Number.isFinite(val)||val<0||val>1000000)continue;
  const url=typeof item==='object'&&item?.url&&/^https:\/\/(www\.)?tcgplayer\.com\//i.test(item.url)?item.url:'';
  incoming[id]={amount:Math.round(val*100)/100,date:String(item?.date||feed.updated_at||'').slice(0,10),source:String(item?.source||'TCGplayer via TCGCSV'),priceType:String(item?.price_type||'market'),url,productId:productId||expected||null};
 }
 return{incoming,unknown,conflicts,date:String(feed.updated_at||'').slice(0,10),stats:feed.stats||{}};
}
function ingestPrices(feed){const v=normalizePriceFeed(feed),previous=Object.keys(state.marketPrices||{}).length;if(!Object.keys(v.incoming).length)throw Error('Keine zuordenbaren Kartenpreise gefunden');/* Partial feeds merge into existing prices; existing entries are preserved. */const merged={...state.marketPrices};
 // Drop stale automatic quotes when the verified product belongs to another printing.
 for(const [id,old] of Object.entries(merged)){
  const expected=TCGPLAYER_PRODUCT_IDS[id];
  const previousId=Number(old.productId||old.url?.match(/\/product\/(\d+)/)?.[1]);
  if(expected&&previousId&&previousId!==expected)delete merged[id];
 }
 let skippedOlder=0;for(const [id,item] of Object.entries(v.incoming)){const prev=merged[id];if(prev&&prev.date&&item.date&&prev.date>item.date){skippedOlder++;continue}merged[id]=item}state.marketPrices=merged;state.marketPriceUpdated=v.date||new Date().toISOString().slice(0,10);state.marketPriceStats={...v.stats,note:`${Object.keys(v.incoming).length} Varianten zugeordnet · ${v.unknown.length} IDs nicht im Katalog · ${v.conflicts.length} widersprüchliche IDs abgelehnt. Vorher ${previous} Preise · ${skippedOlder} ältere Werte beibehalten.`};save();render();notify(`${Object.keys(v.incoming).length} Marktpreise gespeichert`);return v}
async function priceImport(data){const v=normalizePriceFeed(data);if(!Object.keys(v.incoming).length)throw Error('Keine passenden Preise gefunden');if(!confirm(`${Object.keys(v.incoming).length} Kartenpreise mit Stand ${v.date||'unbekannt'} importieren? Vorhandene Marktpreise bleiben bei fehlenden Einträgen erhalten; manuelle Preise und Besitzdaten bleiben.`))return;ingestPrices(data)}
// If the application is opened on GitHub Pages, its daily generated prices.json
// is available on the same HTTPS origin. No manual URL or CORS proxy is needed.
function autoPriceFeedUrl(){
 try{
  if(location.protocol==='https:' && /^[a-z0-9-]+\.github\.io$/i.test(location.hostname))
   return new URL('./prices.json',location.href).href;
 }catch(e){console.warn('Automatic price feed URL unavailable:',e)}
 return '';
}
async function updateMarketPrices(silent=false){if(updateBusy)return;const url=state.marketPriceUrl?.trim()||autoPriceFeedUrl();if(!url){if(!silent)notify('Zuerst eine Preisfeed-URL eintragen oder Preisdatei importieren');return}try{const u=new URL(url);if(u.protocol!=='https:')throw Error('HTTPS ist erforderlich');updateBusy=true;const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const data=await r.json();ingestPrices(data);state.marketPriceChecked=new Date().toISOString();save()}catch(e){if(!silent)notify('Preisabruf nicht möglich: '+e.message);console.warn('Price feed unavailable:',e)}finally{updateBusy=false}}
async function catalogImport(data){const v=normalizeCatalog(data);const added=v.cards.filter(x=>!cardById.has(x.id)).length;const updated=v.cards.length-added;if(!confirm(`Katalog ${v.version}: ${added} neue, ${updated} bereits vorhandene Karteneinträge. Import durchführen? Deine Besitzdaten bleiben erhalten.`))return;state.catalogOverride=state.catalogOverride?mergeCatalog(normalizeCatalog(state.catalogOverride),v):v;rebuild();save();render();notify(`${added} neue Katalogeinträge ergänzt`)}
async function updateOnline(silent=false){if(updateBusy)return;const url=(state.remoteUrl||'').trim();if(!url){if(!silent)notify('Zuerst Katalog-URL eintragen');return}try{const u=new URL(url);if(u.protocol!=='https:')throw Error('Die URL muss HTTPS verwenden.');updateBusy=true;const req=await fetch(url,{cache:'no-store'});if(!req.ok)throw Error('HTTP '+req.status);const v=normalizeCatalog(await req.json());const newCards=v.cards.filter(x=>!cardById.has(x.id)).length;state.lastChecked=new Date().toISOString();if(newCards||v.version!==catalog.version){state.catalogOverride=state.catalogOverride?mergeCatalog(normalizeCatalog(state.catalogOverride),v):v;rebuild();save();render();notify(`${newCards} neue Varianten – Katalog ${v.version}`)}else{save();if(!silent)notify('Keine neuen Karten gefunden')}}catch(e){if(!silent)notify('Update fehlgeschlagen: '+e.message)}finally{updateBusy=false}}
function clearFilters(){visibleLimit=90;search='';ownedFilter='all';variantFilter='all';rarityFilter='all';typeFilter='all';render()}
function customModal(){if(modal)return;beginDialog('custom');const wrap=$('modalHost');wrap.innerHTML=`<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true" aria-label="Karte ergänzen"><h2>Karte hinzufügen</h2><p>Nur bestätigte Karten/Varianten ergänzen. Bereits vorhandene IDs werden nicht dupliziert.</p><form id="cardForm"><label>Kartennummer</label><input name="num" placeholder="FB04-099" maxlength="20" required><label>Name (wenn bekannt)</label><input name="name" placeholder="Kartenname" maxlength="120" required><label>Set</label><select name="set">${sets.map(s=>`<option value="${escapeHtml(s.id)}" ${selectedSet===s.id?'selected':''}>${escapeHtml(s.id)}</option>`).join('')}</select><label>Version</label><select name="variant"><option value="NORMAL">Normal</option><option value="ALT">ALT (zusätzliche Artwork-Version)</option></select><label>Seltenheit (optional)</label><select name="rarity"><option value="">Unbekannt</option>${['L','C','UC','R','SR','SCR','PR'].map(x=>`<option>${x}</option>`).join('')}</select><label>Typ (optional)</label><select name="type"><option value="">Unbekannt</option><option>LEADER</option><option>BATTLE</option><option>EXTRA</option><option>ENERGY MARKER</option></select><div class="btn-row"><button class="btn" type="button" id="cancelModal">Abbrechen</button><button class="btn primary" type="submit">Hinzufügen</button></div></form></div></div>`;
 $('cancelModal').addEventListener('click',closeModal);$('cardForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget),number=String(f.get('num')).trim().toUpperCase(),set=String(f.get('set')),name=String(f.get('name')).trim(),variant=String(f.get('variant'));if(!/^[A-Z][A-Z0-9-]{2,19}$/.test(number)||!name){toast('Ungültige Kartennummer / Name');return}if(!number.startsWith(set+'-')&&!(set==='ENERGY'&&number.startsWith('E-'))&&set!=='PROMO'){toast('Nummer gehört nicht zum ausgewählten Set');return}const siblings=cards.filter(c=>c.number===number&&c.set===set&&c.variant===variant);let id=number+(variant==='NORMAL'?'#BASE':'#ALT-'+(siblings.length+1));if(cardById.has(id)){toast('Diese Karten-ID gibt es bereits');return}state.localCards.push({id,number,name,set,variant,type:String(f.get('type')),rarity:String(f.get('rarity')),source:'manual'});rebuild();save();closeModal(()=>go('collection',{category:sets.find(s=>s.id===set)?.category||'Starter',id:set}));notify('Karte hinzugefügt')})}
function migrateAliases(){for(const [oldId,newId] of Object.entries(window.FW_CATALOG.aliases||{})){if(state.ownedIds.includes(oldId)){const n=Math.max(state.quantities[oldId]||1,state.ownedIds.includes(newId)?state.quantities[newId]||1:0);state.ownedIds=unique(state.ownedIds.map(id=>id===oldId?newId:id));state.quantities[newId]=n}if(state.favorites.includes(oldId))state.favorites=unique(state.favorites.map(id=>id===oldId?newId:id));if(!state.prices[newId]&&state.prices[oldId])state.prices[newId]=state.prices[oldId];if(!state.imageOverrides[newId]&&state.imageOverrides[oldId])state.imageOverrides[newId]=state.imageOverrides[oldId];delete state.quantities[oldId];delete state.prices[oldId];delete state.imageOverrides[oldId];state.unbackedAdds=unique(state.unbackedAdds.map(id=>id===oldId?newId:id))}}
function normalizeMarketPrices(value){const o=value&&typeof value==='object'&&!Array.isArray(value)?value:{};return Object.fromEntries(Object.entries(o).filter(([id,v])=>v&&typeof v.amount==='number'&&Number.isFinite(v.amount)&&v.amount>=0&&v.amount<=1e6).slice(0,30000).map(([id,v])=>[id,{amount:v.amount,date:String(v.date||'').slice(0,10),source:String(v.source||'TCGplayer via TCGCSV'),productId:Number(v.productId||v.product_id)||null,priceType:String(v.priceType||v.price_type||'market'),url:typeof v.url==='string'&&/^https:\/\/(www\.)?tcgplayer\.com\//i.test(v.url)?v.url:''}]))}
function normalizeExtras(data){
 const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
 const quantities=Object.fromEntries(Object.entries(obj(data.quantities)).filter(([k,v])=>Number.isSafeInteger(v)&&v>=0&&v<=99999));
 const prices=Object.fromEntries(Object.entries(obj(data.prices)).filter(([k,v])=>v&&typeof v.amount==='number'&&Number.isFinite(v.amount)&&v.amount>=0&&v.amount<=1e9).map(([k,v])=>[k,{amount:v.amount,date:String(v.date||''),source:String(v.source||'Manuell')} ]));
 const imageOverrides=Object.fromEntries(Object.entries(obj(data.imageOverrides)).map(([k,v])=>[k,safeImage(v)]).filter(([k,v])=>v));
 const purchases=(Array.isArray(data.purchases)?data.purchases:[]).filter(v=>v&&typeof v.id==='string'&&typeof v.label==='string'&&typeof v.amount==='number'&&Number.isFinite(v.amount)&&v.amount>=0&&v.amount<=1e9).map(v=>({id:v.id,label:v.label,amount:v.amount,date:String(v.date||'')}));
 return {quantities,prices,marketPrices:normalizeMarketPrices(data.marketPrices),marketPriceUpdated:String(data.marketPriceUpdated||''),marketPriceUrl:String(data.marketPriceUrl||''),marketPriceChecked:String(data.marketPriceChecked||''),marketPriceStats:data.marketPriceStats&&typeof data.marketPriceStats==='object'?data.marketPriceStats:{},imageOverrides,purchases,gridColumns:data.gridColumns===2?2:3};
}
function valueTotals(){
 // The total is the sum of EVERY owned physical copy, not the number of unique card slots.
 // Keep values in integer cents to avoid accumulated float rounding.
 const owned=cards.filter(c=>isOwned(c.id));
 let normalCents=0,altCents=0,normalAllCents=0,altAllCents=0;
 let priced=0,pricedCopies=0,unpricedCopies=0,totalCopies=0,normalCopies=0,altCopies=0,duplicateCopies=0;
 for(const c of owned){
  const qty=quantity(c.id),unit=unitPrice(c.id),isNormal=c.variant==='NORMAL';
  totalCopies+=qty;duplicateCopies+=qty-1;
  if(isNormal)normalCopies+=qty;else altCopies+=qty;
  if(unit===null){unpricedCopies+=qty;continue}
  const cents=Math.round(unit*100);priced++;pricedCopies+=qty;
  if(isNormal){normalCents+=cents;normalAllCents+=qty*cents}
  else{altCents+=cents;altAllCents+=qty*cents}
 }
 const singleCents=normalCents+altCents,totalCents=normalAllCents+altAllCents;
 return {normal:normalCents/100,art:altCents/100,single:singleCents/100,
  duplicates:(totalCents-singleCents)/100,total:totalCents/100,
  normalAll:normalAllCents/100,altAll:altAllCents/100,
  priced,count:owned.length,pricedCopies,unpricedCopies,totalCopies,normalCopies,altCopies,
  duplicateCopies,cost:state.purchases.reduce((sum,p)=>sum+p.amount,0)}
}
function priceGapSummary(){
 const groups=['Starter','Booster','Promo','Energy'];const report={};
 for(const cat of groups)report[cat]={total:0,priced:0,owned:0,ownedPriced:0,missing:[]};
 for(const c of cards){const cat=sets.find(x=>x.id===c.set)?.category||'Energy';if(!report[cat])continue;const g=report[cat];g.total++;if(unitPrice(c.id)!==null)g.priced++;if(isOwned(c.id)){g.owned++;if(unitPrice(c.id)!==null)g.ownedPriced++;else g.missing.push(c)}}
 return report;
}
function priceGapPanel(){
 const g=priceGapSummary();const cats=['Starter','Booster','Promo','Energy'];const rows=cats.map(cat=>{const d=g[cat];return `<div class="value-line"><span>${cat} · ${d.ownedPriced}/${d.owned} eigene Varianten bepreist</span><b>${d.priced}/${d.total} Katalog</b></div>`}).join('');
 const unpriced=cats.flatMap(cat=>g[cat].missing).sort((a,b)=>a.set.localeCompare(b.set)||a.number.localeCompare(b.number));
 const cardsHtml=unpriced.map(c=>`<div class="value-line"><span>${escapeHtml(c.number)} · ${escapeHtml(c.name)} · ${escapeHtml(variantLabel(c))}</span><b>—</b></div>`).join('');
 return `<section class="value-block panel"><h2>Preisabdeckung</h2><p>Fehlende Preise bleiben unbekannt und zählen nicht als 0 USD. ALT-Versionen werden getrennt bewertet.</p>${rows}<details><summary>${unpriced.length} eigene Kartenvarianten ohne Preis anzeigen</summary>${cardsHtml||'<p>Alle vorhandenen Varianten haben einen Preis.</p>'}</details></section>`;
}
function valuePage(){
 const t=valueTotals();
 const rankedCards=cards.filter(c=>isOwned(c.id)&&unitPrice(c.id)!==null)
  .sort((a,b)=>unitPrice(b.id)-unitPrice(a.id)||a.id.localeCompare(b.id));
 const top=rankedCards.slice(0,3);
 const nextNine=rankedCards.slice(3,12);
 const topCards=top.map((c,i)=>`<button type="button" class="value-top-card" data-action="detail" data-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(c.name)}: ${priceText(c.id)}">
 <span class="value-top-rank">${i+1}</span>
 ${cardImage(c)?`<img src="${escapeHtml(cardImage(c))}" alt="" loading="lazy" onerror="this.hidden=true">`:'<span class="value-top-placeholder">${escapeHtml(c.number)}</span>'}
 <span class="value-top-name">${escapeHtml(c.name)}</span>
 <span class="value-top-number">${escapeHtml(c.number)} · ${escapeHtml(variantLabel(c))}</span>
 <strong class="value-top-price">${priceText(c.id)}</strong>
 </button>`).join('');
 const nextNineCards=nextNine.map((c,i)=>`<button type="button" class="value-top-card" data-action="detail" data-id="${escapeHtml(c.id)}" aria-label="${escapeHtml(c.name)}: ${priceText(c.id)}">
 <span class="value-top-rank">${i+4}</span>
 ${cardImage(c)?`<img src="${escapeHtml(cardImage(c))}" alt="" loading="lazy" onerror="this.hidden=true">`:`<span class="value-top-placeholder">${escapeHtml(c.number)}</span>`}
 <span class="value-top-name">${escapeHtml(c.name)}</span>
 <span class="value-top-number">${escapeHtml(c.number)} · ${escapeHtml(variantLabel(c))}</span>
 <strong class="value-top-price">${priceText(c.id)}</strong>
 </button>`).join('');
 const purchases=state.purchases.map(p=>`<div class="purchase-row"><div><strong>${escapeHtml(p.label)}</strong><small>${escapeHtml(p.date||'Ohne Datum')}</small></div><b>${money(p.amount)}</b><button class="icon-btn" data-action="deletePurchase" data-id="${escapeHtml(p.id)}" aria-label="${escapeHtml(p.label)} löschen">×</button></div>`).join('');
 return `<div class="page-heading"><div><span class="label">DEINE SAMMLUNG · USD</span><h1>Sammlungswert</h1></div></div>
 <section class="value-block panel value-top-section" aria-label="Deine drei wertvollsten Karten">
 <h2>Deine 3 wertvollsten Karten</h2><div class="value-top-row">${topCards||'<p class="small">Noch keine bepreisten Karten im Besitz.</p>'}</div></section>
 <section class="value-block panel value-top-section" aria-label="Weitere neun wertvollste Karten">
 <h2>Plätze 4–12 · Deine nächsten 9 wertvollsten Karten</h2><div class="value-top-row">${nextNineCards||'<p class="small">Noch keine weiteren bepreisten Karten im Besitz.</p>'}</div></section>
 <section class="value-block panel"><h2>Gesamtwert · ${t.totalCopies} Karten inklusive Dubletten</h2><strong class="value-amount">${money(t.total)}</strong>
 <div class="value-line"><span>Normale Karten (${t.normalCopies}×)</span><b>${money(t.normalAll)}</b></div>
 <div class="value-line"><span>ALT-Karten (${t.altCopies}×)</span><b>${money(t.altAll)}</b></div>
 <div class="value-line"><span>Davon Dubletten (${t.duplicateCopies}×)</span><b>${money(t.duplicates)}</b></div></section>
 <section class="value-block panel"><h2>Ohne Dubletten</h2><strong class="value-amount">${money(t.single)}</strong>
 <div class="value-line"><span>Normale Karten</span><b>${money(t.normal)}</b></div>
 <div class="value-line"><span>ALT-Karten</span><b>${money(t.art)}</b></div></section>
 <section class="value-block panel value-purchases"><details class="spending-details">
 <summary aria-label="Einzelne Ausgaben anzeigen oder ausblenden"><span class="spending-heading"><span>Gesamtausgaben</span><strong>${money(t.cost)}</strong></span><span class="spending-chevron" aria-hidden="true">⌄</span></summary>
 <div class="spending-expanded"><button class="btn primary" data-action="addPurchase">+ Kauf eintragen</button>
 <div class="purchase-list">${purchases||'<p class="small">Noch keine Ausgaben eingetragen.</p>'}</div></div></details></section>
 ${priceGapPanel()}<section class="price-coverage panel value-coverage-bottom"><strong>${t.totalCopies} Exemplare · ${t.count} Varianten · ${t.duplicateCopies} Dubletten</strong>
 <p>${t.pricedCopies}/${t.totalCopies} Exemplare bepreist${t.unpricedCopies?` · ${t.unpricedCopies} ohne Preis (Wert ist eine Teilsumme)`:''} · Stand: ${escapeHtml(state.marketPriceUpdated||'offen')}</p></section>`;
}
let modalReturnFocus=null;
function mountDialog(kind,id,html){if(modal)return false;modalReturnFocus=document.activeElement;beginDialog(kind,id);$('modalHost').innerHTML=html;document.body.classList.add('dialog-open');$('modalHost').querySelector('button,input')?.focus();return true}
function openDetail(id){const c=cardById.get(id);if(!c||modal)return;const img=cardImage(c);if(!mountDialog('detail',id,`<div class="modal-backdrop detail-backdrop"><section class="modal card-detail" role="dialog" aria-modal="true" aria-labelledby="detailTitle"><div class="detail-heading"><button class="btn" id="detailClose">← Zurück</button><button class="heart ${isFav(id)?'is-fav':''}" id="detailHeart" aria-pressed="${isFav(id)}" aria-label="Wunschliste">${isFav(id)?'♥':'♡'}</button></div><div class="detail-layout"><div class="detail-art">${img?`<img src="${escapeHtml(img)}" alt="${escapeHtml(c.name)}" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><p hidden>Bild derzeit nicht verfügbar.</p>`:'<p>Noch kein Bild zugeordnet.</p>'}</div><div><span class="label">${escapeHtml(c.number)} · ${escapeHtml(variantLabel(c))}</span><h2 id="detailTitle">${escapeHtml(c.name)}</h2><p>${escapeHtml(sets.find(s=>s.id===c.set)?.name||c.set)} · ${escapeHtml(c.rarity||'Seltenheit offen')} · ${escapeHtml(c.type||'Typ offen')}</p><form id="detailForm"><label for="detailQty">Anzahl in deinem Besitz</label><div class="quantity-stepper"><button class="btn" type="button" id="qtyMinus" aria-label="Ein Exemplar weniger">−</button><input id="detailQty" type="number" min="0" max="99999" step="1" required value="${quantity(id)}"><button class="btn" type="button" id="qtyPlus" aria-label="Ein Exemplar mehr">+</button></div><div class="detail-single-price">Einzelwert: <strong>${priceText(id)}</strong></div><details><summary>Bildzuordnung ändern</summary><label for="detailImage">Bildadresse für diese Variante</label><input id="detailImage" type="url" placeholder="https://…" value="${escapeHtml(state.imageOverrides[id]||'')}"><p class="small">Leer lassen, um das Katalogbild zu verwenden.</p></details><button class="btn primary detail-save" type="submit">Änderungen speichern</button></form></div></div></section></div>`))return;
 $('detailClose').onclick=closeModal;
 $('detailHeart').onclick=()=>{state.favorites=isFav(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();render();const b=$('detailHeart');b.textContent=isFav(id)?'♥':'♡';b.classList.toggle('is-fav',isFav(id));b.setAttribute('aria-pressed',String(isFav(id)))};
 $('qtyMinus').onclick=()=>{$('detailQty').value=Math.max(0,(Number($('detailQty').value)||0)-1)};$('qtyPlus').onclick=()=>{$('detailQty').value=Math.min(99999,(Number($('detailQty').value)||0)+1)};
 $('detailForm').onsubmit=e=>{e.preventDefault();const q=Number($('detailQty').value),url=$('detailImage').value.trim();if(!Number.isSafeInteger(q)||q<0||q>99999||url&&!safeImage(url)){notify('Bitte gültige Anzahl und Bildadresse eingeben');return}const had=isOwned(id);state.quantities[id]=q;state.ownedIds=q?unique([...state.ownedIds,id]):state.ownedIds.filter(x=>x!==id);if(!had&&q&&!state.unbackedAdds.includes(id))state.unbackedAdds.push(id);if(url)state.imageOverrides[id]=safeImage(url);else delete state.imageOverrides[id];save();closeModal();render();notify('Karte gespeichert')};
}
function purchaseModal(){if(!mountDialog('purchase',null,`<div class="modal-backdrop"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="purchaseTitle"><h2 id="purchaseTitle">Kauf eintragen</h2><form id="purchaseForm"><label for="purchaseLabel">Bezeichnung</label><input id="purchaseLabel" maxlength="140" placeholder="z. B. FB12 Boosterbox" required><label for="purchaseAmount">Gesamtbetrag in USD</label><input id="purchaseAmount" type="number" min="0" max="1000000000" step="0.01" inputmode="decimal" required><label for="purchaseDate">Kaufdatum</label><input id="purchaseDate" type="date" value="${new Date().toISOString().slice(0,10)}"><div class="btn-row"><button class="btn" id="purchaseCancel" type="button">Abbrechen</button><button class="btn primary" type="submit">Speichern</button></div></form></section></div>`))return;$('purchaseCancel').onclick=closeModal;$('purchaseForm').onsubmit=e=>{e.preventDefault();const label=$('purchaseLabel').value.trim(),amount=Number($('purchaseAmount').value);if(!label||!Number.isFinite(amount)||amount<0||amount>1e9)return;state.purchases.push({id:crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2),label,amount:Math.round(amount*100)/100,date:$('purchaseDate').value});save();closeModal();render()}}
document.addEventListener('keydown',e=>{if(!modal)return;if(e.key==='Escape'){closeModal();return}if(e.key==='Tab'){const f=[...$('modalHost').querySelectorAll('button,input,select,summary,[tabindex="0"]')].filter(x=>!x.disabled&&x.getClientRects().length);if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0].focus()}}});

function dismissDialog(){currentDialog=null;closing=false;afterClose=null;modal=false;$('modalHost').innerHTML='';document.body.classList.remove('dialog-open');if(modalReturnFocus?.isConnected)modalReturnFocus.focus({preventScroll:true});modalReturnFocus=null}
async function cacheSetImages(){const selected=cards.filter(x=>x.set===selectedSet&&safeImage(x.image));if(!selected.length){toast('In diesem Set sind noch keine Bilddateien hinterlegt');return}if(!('caches' in window)||location.protocol!=='https:'){toast('Offline-Bilder benötigen HTTPS');return}const cache=await caches.open('fworld-card-images-v1');let done=0;for(const c of selected){try{const url=safeImage(c.image),resp=await fetch(url,{mode:'cors'});if(resp.ok){await cache.put(url,resp);done++}}catch{}}toast(`${done} / ${selected.length} Bilder zwischengespeichert`)}
function handleClick(e){const el=e.target.closest('[data-action]');if(!el)return;const action=el.dataset.action,id=el.dataset.id;if(action!=='owned'&&action!=='detail')clearPendingCard();switch(action){case'openBoosterEntry':go('booster');break;case'undoBooster':undoLastBooster();break;case'detail':requestCardTap(id,el,'detail');break;case'columns':state.gridColumns=Number(id)===2?2:3;save();render();break;case'addPurchase':purchaseModal();break;case'importPrices':fileInput('.json,application/json',priceImport);break;case'savePriceFeed':{const val=$('priceFeedUrl')?.value.trim()||'';if(val&&!/^https:\/\//i.test(val)){toast('Bitte HTTPS-Adresse verwenden');break}state.marketPriceUrl=val;state.marketPriceChecked='';save();notify('Preisadresse gespeichert');break}case'updateMarketPrices':{state.marketPriceUrl=$('priceFeedUrl')?.value.trim()||state.marketPriceUrl;save();updateMarketPrices();break}case'clearMarketPrices':if(confirm('Alle automatisch importierten Marktpreise entfernen? Eigene Preise bleiben.')){state.marketPrices={};state.marketPriceUpdated='';state.marketPriceStats={};save();render()}break;case'deletePurchase':if(confirm('Diesen Kauf aus den Anschaffungskosten entfernen?')){state.purchases=state.purchases.filter(p=>p.id!==id);save();render()}break;case'owned':requestCardTap(id,el,'owned');break;case'favorite':toggleHeart(id);break;case'openSet':{const set=sets.find(s=>s.id===id);if(set){go('collection',set)}break}case'goCollection':go('collection',{category:'Starter',id:'FS01'});break;case'openBooster':go('collection',{category:'Booster',id:'FB01'});break;case'mode':mode=id;render();break;case'clearFilters':clearFilters();break;case'openFilters':openFilters();break;case'export':doBackup();break;case'importBackup':fileInput('.json,application/json',backupImport);break;case'importCatalog':fileInput('.json,application/json',catalogImport);break;case'addCard':customModal();break;case'saveFeed':{const val=$('feedUrl')?.value.trim()||'';if(val&&!(val.startsWith('https://'))){toast('Bitte HTTPS-Adresse angeben');break}state.remoteUrl=val;state.lastChecked='';save();notify('Update-Adresse gespeichert');break}case'checkUpdates':{if($('feedUrl'))state.remoteUrl=$('feedUrl').value.trim();updateOnline();break}case'showMore':visibleLimit+=90;render();break;case'cacheSet':cacheSetImages();break}}
function handleChange(e){clearPendingCard();const el=e.target;if(!el.dataset.field)return;visibleLimit=90;const field=el.dataset.field,v=el.value;switch(field){case'category':category=v;selectedSet=(view==='collection'?sets.find(s=>s.category===category)?.id:'ALL')||sets[0].id;break;case'selectedSet':selectedSet=v;break;case'ownedFilter':ownedFilter=v;break;case'variantFilter':variantFilter=v;break;case'rarityFilter':rarityFilter=v;break;case'typeFilter':typeFilter=v;break}render()}

let boosterSet='FB12',boosterCategory='Booster',boosterPackNumber=1,boosterMessage='';
function boosterPage(){
 const opts=sets.filter(x=>x.category===boosterCategory);if(!opts.some(x=>x.id===boosterSet))boosterSet=opts[0]?.id||'';
 const rows=Array.from({length:12},(_,i)=>`<span class="be-no">${i+1}</span><input aria-label="Kartennummer ${i+1}" name="n${i}" type="text" maxlength="3" inputmode="numeric" placeholder="073" autocomplete="off"><input aria-label="Menge ${i+1}" name="q${i}" type="number" inputmode="numeric" min="1" max="99999" value="1"><input aria-label="ALT ${i+1}" name="a${i}" type="checkbox">`).join('');
 return `<div class="page-heading"><div><span class="label">SCHNELLERFASSUNG</span><h1>Karten erfassen</h1></div><span class="pill">Pack ${boosterPackNumber}</span></div><div class="panel be-panel"><form id="boosterForm" novalidate><label for="boosterCategory">Kartentyp</label><select id="boosterCategory" aria-label="Kartentyp"><option value="Starter" ${boosterCategory==='Starter'?'selected':''}>Starter</option><option value="Booster" ${boosterCategory==='Booster'?'selected':''}>Booster</option><option value="Promo" ${boosterCategory==='Promo'?'selected':''}>Promo</option></select><label for="boosterSet">Serie (bleibt ausgewählt)</label><select id="boosterSet" aria-label="Serie">${opts.map(x=>`<option value="${escapeHtml(x.id)}" ${boosterSet===x.id?'selected':''}>${escapeHtml(x.id+' – '+x.name)}</option>`).join('')}</select><div class="be-grid"><b>#</b><b>Nr.</b><b>Anz.</b><b>ALT</b>${rows}</div><div id="boosterError" class="be-error" role="alert"></div><div class="btn-row"><button type="button" class="btn" id="boosterClear">Leeren</button><button type="submit" class="btn primary">Booster speichern</button></div></form><p class="small">Bis zu 12 Karten. Nach dem Speichern leeren sich alle Felder; Kartentyp und Serie bleiben ausgewählt.</p>${boosterMessage?`<p>${escapeHtml(boosterMessage)}</p>`:''}${state.lastBooster?`<button class="btn" data-action="undoBooster">↶ Letzten Booster rückgängig machen (${escapeHtml(state.lastBooster.set)})</button>`:''}</div>`;
}
function saveBoosterForm(form){
 const set=form.querySelector('#boosterSet').value;boosterSet=set;
 const errors=[],adds=new Map(),marked=[];
 for(let i=0;i<12;i++){
  const num=form.elements['n'+i],q=form.elements['q'+i],alt=form.elements['a'+i];num.classList.remove('invalid');q.classList.remove('invalid');
  if(!num.value.trim()){if(q.value!=='1'||alt.checked){errors.push(`Zeile ${i+1}: Kartennummer fehlt`);num.classList.add('invalid')}continue}
  if(!/^\d{1,3}$/.test(num.value.trim())||Number(num.value)<1){errors.push(`Zeile ${i+1}: ungültige Nummer`);num.classList.add('invalid');continue}
  if(!/^\d+$/.test(q.value)||!Number.isSafeInteger(Number(q.value))||Number(q.value)<1){errors.push(`Zeile ${i+1}: ungültige Menge`);q.classList.add('invalid');continue}
  const number=set+'-'+String(Number(num.value)).padStart(3,'0');
  const matches=cards.filter(c=>c.set===set&&c.number===number&&(alt.checked?c.variant!=='NORMAL':c.variant==='NORMAL'));
  if(!matches.length){errors.push(`Zeile ${i+1}: ${number} ${alt.checked?'ALT':'Normal'} fehlt im Katalog`);num.classList.add('invalid');continue}
  let chosen=matches[0];
  if(matches.length>1){const options=matches.map((c,j)=>`${j+1}: ${c.print_label||c.id.split('#').pop()}`).join('\n');const response=prompt(`${number}: Welche ALT-Version?\n${options}`,'1');const pick=Number(response);if(response===null||!Number.isSafeInteger(pick)||pick<1||pick>matches.length){errors.push(`Zeile ${i+1}: ALT nicht eindeutig`);continue}chosen=matches[pick-1]}
  adds.set(chosen.id,(adds.get(chosen.id)||0)+Number(q.value));marked.push(i);
 }
 if(!marked.length&&!errors.length)errors.push('Mindestens eine Karte eingeben.');
 for(const [id,qty] of adds)if(quantity(id)+qty>99999)errors.push(`Mengenlimit: ${id}`);
 if(errors.length){form.querySelector('#boosterError').textContent=errors.join('\n');return}
 const before=[...adds.keys()].map(id=>({id,had:state.ownedIds.includes(id),qty:quantity(id),wasUnbacked:state.unbackedAdds.includes(id)}));
 const after=before.map(x=>({id:x.id,qty:x.qty+adds.get(x.id)}));
 for(const x of after){state.quantities[x.id]=x.qty;state.ownedIds=unique([...state.ownedIds,x.id]);if(!state.unbackedAdds.includes(x.id))state.unbackedAdds.push(x.id)}
 state.lastBooster={set,before,after,stamp:new Date().toISOString()};
 boosterPackNumber++;boosterMessage=`${marked.length} Zeilen mit ${[...adds.values()].reduce((a,b)=>a+b,0)} Karten gespeichert.`;
 save();render();toast('Booster gespeichert');
}
function undoLastBooster(){
 const log=state.lastBooster;if(!log)return;
 if(log.after.some(x=>quantity(x.id)!==x.qty)){notify('Bestand seitdem verändert – bitte manuell korrigieren');return}
 if(!confirm(`Letzten Booster (${log.set}) rückgängig machen?`))return;
 for(const x of log.before){state.quantities[x.id]=x.qty;if(!x.had)state.ownedIds=state.ownedIds.filter(id=>id!==x.id);if(!x.wasUnbacked)state.unbackedAdds=state.unbackedAdds.filter(id=>id!==x.id)}
 state.lastBooster=null;boosterPackNumber=Math.max(1,boosterPackNumber-1);boosterMessage='Letzter Booster rückgängig gemacht.';save();render();notify('Booster rückgängig gemacht');
}
(function(){if(typeof document.createElement!=='function')return;const st=document.createElement('style');st.textContent=`.be-dashboard-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}.be-add-button{display:grid;place-items:center;flex:0 0 46px;width:46px;height:46px;border:1px solid #e8ad55;border-radius:13px;color:#fff;background:linear-gradient(145deg,#e78b38,#8e361c);font-size:32px;font-weight:500;line-height:1;box-shadow:0 3px 16px #d575392b;cursor:pointer}.be-panel{padding:14px}.be-panel label{display:block;margin-bottom:8px}.be-panel select{width:100%;margin-bottom:18px;padding:10px;background:#111827;color:white;border:1px solid #57617b;border-radius:8px}.be-grid{display:grid;grid-template-columns:21px minmax(0,1fr) 58px 35px;gap:7px;align-items:center}.be-grid b{font-size:11px;opacity:.75}.be-grid input[type=text],.be-grid input[type=number]{min-width:0;width:100%;box-sizing:border-box;height:39px;padding:6px;background:#141c30;color:#fff;border:1px solid #65718a;border-radius:7px;font-size:16px}.be-grid input[type=checkbox]{width:22px;height:22px;accent-color:#5e98ff;justify-self:center;appearance:none;border:2px solid #8996ae;border-radius:50%;background:transparent}.be-grid input[type=checkbox]:checked{background:#5e98ff;box-shadow:inset 0 0 0 4px #141c30}.be-grid input.invalid{border-color:#ef4444}.be-error{white-space:pre-line;color:#ff8585;margin:10px 0}.be-panel .btn-row{margin:16px 0}`;document.head.appendChild(st)})();

async function init(){const loaded=await loadState()||{};state={...DEFAULT,...loaded,...normalizeExtras(loaded)};state.lastBooster=loaded.lastBooster||null;rebuild();await loadVerifiedProductIds();applySeed();startNavigation();$('screen').addEventListener('click',handleClick);$('screen').addEventListener('change',e=>{if(e.target.id==='boosterSet')boosterSet=e.target.value;if(e.target.id==='boosterCategory'){boosterCategory=e.target.value;boosterSet=sets.find(x=>x.category===boosterCategory)?.id||'';render()}});$('screen').addEventListener('click',e=>{if(e.target.id==='boosterClear'){const f=$('boosterForm');if(f){f.reset();f.querySelector('#boosterSet').value=boosterSet}const er=$('boosterError');if(er)er.textContent=''}});$('screen').addEventListener('submit',e=>{if(e.target.id==='boosterForm'){e.preventDefault();saveBoosterForm(e.target)}});$('screen').addEventListener('change',handleChange);$('screen').addEventListener('input',e=>{if(e.target.id==='searchInput'){const pos=e.target.selectionStart;search=e.target.value;visibleLimit=90;render();const el=$('searchInput');if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch{}}}});document.querySelectorAll('.bottom-nav button').forEach(b=>b.addEventListener('click',()=>go(b.dataset.tab)));if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./service-worker.js').catch(console.warn);if(state.remoteUrl&&(!state.lastChecked||Date.now()-new Date(state.lastChecked).getTime()>86400000))updateOnline(true);if(state.priceFeedAppVersion!==APP_VERSION){state.marketPriceChecked='';state.priceFeedAppVersion=APP_VERSION;save()}if(state.marketPriceUrl||autoPriceFeedUrl())updateMarketPrices(true);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(state.marketPriceUrl||autoPriceFeedUrl())&&(!state.marketPriceChecked||Date.now()-new Date(state.marketPriceChecked).getTime()>86400000))updateMarketPrices(true)});if(storageMode==='volatile')toast('Speicher eingeschränkt – Backup empfohlen')}
window.addEventListener('DOMContentLoaded',()=>init().catch(e=>{$('screen').innerHTML=`<div class="empty"><strong>App konnte nicht starten</strong><p>${escapeHtml(e.message)}</p></div>`;console.error(e)}));
})();
