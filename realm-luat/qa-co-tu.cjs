// Run with node realm-luat/qa-co-tu.cjs. No browser or user save required.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,file),'utf8').replace(/\r\n/g,'\n');
const source=read('xoay/ken-codex.js'),html=read('ban-suoi.html');
assert.ok(read('nhan-vat.js').startsWith(source),'Generated character bundle needs rebuilding');
const code=source.slice(source.indexOf('/* RuneKey • cổ tự'));
const SK={};
for(const cls of ['paladin','berserk','mage','sage','archer']){
 const block=cls==='archer'?html.split('SK.archer=')[1]:html.split('const SK={')[1].split(cls+':[')[1];
 SK[cls]=Array.from(block.matchAll(/\['([a-z0-9]+)','/g),m=>[m[1]]).slice(0,12);
 assert.equal(SK[cls].length,12);
}
const SKD=vm.runInNewContext('('+html.split('const SKD=')[1].split('};')[0]+'})');
const CAM={fx:[],E:{x:385,y:190,h:96}};
let calls=0,draws=0;
const ctx=new Proxy({},{get:(_,name)=> (...args)=>{
 if(name==="getImageData"||name==="createImageData")return {data:new Uint8ClampedArray(200*144*4)};
 for(const arg of args)if(typeof arg==='number')assert.ok(Number.isFinite(arg));
 draws++;
}});
const env={URLSearchParams,SK,SKD,CAM,performance:{now:()=>1000},location:{search:''},
 skillFx:()=>++calls,monAnim:()=>null,monAtk:()=>{CAM.fx.push({f:1,mi:null,fix:{h:100}});return 'x'},
 document:{createElement:()=>({getContext:()=>ctx})},im:()=>({naturalWidth:1536,naturalHeight:1024}),
 okI:()=>true,MIMG:{'Ếch Độc':'ech_doc'},FX:{mon:1}};
const off={...env,location:{search:'?runeart=0'}};
vm.runInNewContext(code,off);
for(const key of ['skillFx','monAnim','monAtk'])assert.equal(off[key],env[key]);
vm.runInNewContext(code,env);
const distinct=new Set();
for(const [id] of Object.values(SK).flat()){
 for(const delay of [210,420,580]){
  const before=calls;
  assert.equal(env.skillFx(id,125,delay,1),before+1);
  assert.equal(CAM.fx.length,1);
  const q=CAM.fx.pop();
  assert.equal(q.t,125);assert.equal(q.runeHD,true);
  assert.equal(q.delay,delay);
  distinct.add(JSON.stringify(q.def.strokes));
  for(let i=0;i<=60;i++)q.f(ctx,i/60,{x:120,y:200,h:112},CAM.E,q);
 }
}
assert.equal(distinct.size,60);
assert.equal(calls,180);
assert.ok(draws>10000);
const frames=new Set();
for(const id of ['slime','ech_doc','cua_do','nam_quy','doi_ma','thuy_quy']){
 for(const t of [0,180,320,550])frames.add(env.monAnim(id,0,1000-t).src);
}
assert.equal(frames.size,24);
const all=new Set();
for(const id of ['slime','ech_doc','cua_do','nam_quy','doi_ma','thuy_quy']){
 for(let n=0;n<8;n++)all.add(env.monAnim(id,n/5,0).src);
 for(const t of [0,180,320,395])all.add(env.monAnim(id,0,1000-t).src);
}
assert.equal(all.size,72);
assert.equal(env.monAnim('goblin'),null);
assert.equal(env.monAtk({name:'Ếch Độc'}),'x');
assert.equal(CAM.fx[0].fix.tip[0],12);
console.log('PASS 60 glyphs / 180 casts / 72 poses / stock fallback / runeart=0');
