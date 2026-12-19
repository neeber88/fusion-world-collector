const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
let js=fs.readFileSync(__dirname+'/../app.js','utf8');
const catalog=JSON.parse(fs.readFileSync(__dirname+'/../catalog.json','utf8'));
const wrong=[['FS06','FS01-14#ALT-1'],['FS06','FB01-024#ALT-1'],['FS07','FS02-05#ALT-1'],['FS07','FS02-10#ALT-2'],['FS07','FB01-048#ALT-1'],['FS07','FB02-062#ALT-1']];
assert.equal(catalog.cards.length,3480);
const fb12=catalog.cards.filter(c=>c.set==='FB12');
assert.equal(fb12.length,162);
assert.equal(new Set(fb12.map(c=>c.id)).size,162);
for(let n=1;n<=123;n++){
  const number='FB12-'+String(n).padStart(3,'0');
  for(const suffix of n>=121?['BASE','ALT-1','ALT-2']:['BASE']){
    assert(fb12.some(c=>c.id===number+'#'+suffix && c.number===number), number+' '+suffix);
  }
}
for(const [set,id] of wrong) assert.equal(catalog.cards.some(c=>c.set===set&&c.id===id),false,`Wrong bonus printing still in catalog: ${set} ${id}`);
assert.equal(catalog.cards.filter(c=>c.set==='FS06').length,20);
assert.equal(catalog.cards.filter(c=>c.set==='FS07').length,18);
assert.equal(catalog.cards.some(c=>c.set==='FS01'&&c.id==='FS01-14#BASE'),true);
assert(!js.includes('id="detailPrice"')&&!js.includes('id="detailDate"')&&!js.includes('id="detailSource"'));
assert(js.includes('Änderungen speichern'));
const before="window.addEventListener('DOMContentLoaded',";
const tests=String.raw`
state={...DEFAULT,ownedIds:['FS01-01#BASE','FS01-16#ALT-1','FS01-14#ALT-1'],quantities:{'FS01-01#BASE':3,'FS01-16#ALT-1':2,'FS01-14#ALT-1':1},prices:{},marketPrices:{},purchases:[{id:'p1',label:'Deck',amount:19.99,date:'2026-10-16'}],favorites:[]};
const ownedBefore=JSON.stringify(state.ownedIds);
rebuild();
if(JSON.stringify(state.ownedIds)!==ownedBefore)throw Error('Inventory changed by catalog cleanup');
if(cards.length!==3480||cards.filter(c=>c.set==='FS06').length!==20||cards.filter(c=>c.set==='FS07').length!==18)throw Error('Starter catalog counts incorrect');
for(const [set,id] of [['FS06','FS01-14#ALT-1'],['FS06','FB01-024#ALT-1'],['FS07','FS02-05#ALT-1'],['FS07','FS02-10#ALT-2'],['FS07','FB01-048#ALT-1'],['FS07','FB02-062#ALT-1']])if(cards.some(c=>c.set===set&&c.id===id))throw Error('Wrong starter printing present '+id);
const original=cards;
cards=[{id:'FS01-01#BASE',variant:'NORMAL',set:'FS01',name:'Goku',number:'FS01-01',image:''},{id:'FS01-16#ALT-1',variant:'ALT',set:'FS01',name:'Super Goku',number:'FS01-16',image:''}];
cardById=new Map(cards.map(x=>[x.id,x]));
state.marketPrices={'FS01-01#BASE':{amount:0.13},'FS01-16#ALT-1':{amount:42.17}};
const v=normalizePriceFeed({kind:'fusion-world-market-prices',schema_version:1,updated_at:'2026-10-17',prices:{'FS01-01#BASE':{amount:.13},'FS01-16#ALT-1':{amount:42.17},'BOGUS':{amount:99}}});
if(Object.keys(v.incoming).length!==2||v.unknown.length!==1)throw Error('Price feed parsing failed');
const legacy=normalizeExtras({prices:{'FS01-01#BASE':{amount:1}}});
if(Object.keys(legacy.marketPrices).length!==0||legacy.prices['FS01-01#BASE'].amount!==1)throw Error('Legacy backup failed');
let t=valueTotals();
if(Math.abs(t.single-42.30)>0.00001||Math.abs(t.duplicates-42.43)>0.00001||Math.abs(t.total-84.73)>0.00001||t.totalCopies!==5)throw Error('All-copies totals incorrect');
const html=valuePage();
if(!html.includes('Deine 3 wertvollsten Karten')||!html.includes('spending-details')||!html.includes('<summary ')||!html.includes('Gesamtausgaben'))throw Error('Value redesign absent');
if(html.indexOf('Deine 3 wertvollsten Karten')>html.indexOf('Gesamtwert'))throw Error('Top three must be at top');
if(html.indexOf('value-coverage-bottom')<html.indexOf('Gesamtausgaben'))throw Error('Coverage summary must be last');
if((html.match(/class="value-top-card"/g)||[]).length!==2)throw Error('Value top row incorrect');
state.prices['FS01-01#BASE']={amount:1.0};
if(Math.abs(valueTotals().total-87.34)>0.00001)throw Error('Manual overrides were changed');
console.log('PASS: six misplaced FS06/FS07 printings removed, inventory preserved, details simplified, three-top/value/spending UI, copy-based totals');
`;
if(!js.includes(before))throw Error('init anchor missing');
js=js.replace(before,tests+'\n'+before);
vm.runInNewContext(js,{window:{addEventListener:()=>{},FW_CATALOG:catalog},location:{href:'https://example.github.io/fusion-world-collector/',origin:'https://example.github.io'},document:{addEventListener:()=>{}},console,URL,Intl,Date,Number,Math,String,Map,Set,Array,Object,JSON,crypto:{},setTimeout,clearTimeout});