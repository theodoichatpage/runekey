// node realm-luat/quai-chieu/qa.cjs. No GPU or player save required.
// Smoke test for event wiring, rig coordinates and shape coverage. Not a visual benchmark.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
function test(data, art, effects){
let ds=data.flat(),w={},time=500,cam={fx:[],A:{x:200,y:300,h:115,s:87},E:{x:500,y:220,h:92,s:65}},m={},g=new Proxy({getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0})},{get(o,k){return o[k]||((...a)=>{if(a.some(v=>typeof v==='number'&&!Number.isFinite(v)))throw Error(k)})}});
let context={window:w,document:{createElement:()=>({getContext:()=>g})},performance:{now:()=>time},im:()=>({naturalWidth:701,naturalHeight:561}),okI:()=>true,monAnim:()=>null,monAtk:()=>cam.fx.push({f:m.mon,j:0}),skillFx:()=>cam.fx.push({runeHD:true,def:{color:'#aa55ee'},fix:cam.E}),bossWide:()=>{},FX:m,CAM:cam,MIMG:Object.fromEntries(ds.map(d=>[d[0],d[0]])),location:{search:''},URLSearchParams:class{get(){return null}},B:{z:1},S:{cls:'mage',heroes:{mage:{lv:60}}}};
w.requestAnimationFrame=f=>f();m.mon=m.charge=()=>{};
let {monAnim,monAtk,skillFx,bossWide}=new Function(...Object.keys(context),art.replace('/*DATA*/[]',JSON.stringify(data)).replace('/*DANG*/{}',read('dang.json'))+effects+';return {monAnim,monAtk,skillFx,bossWide}')(...Object.values(context));
let count=0;
for(let [id,a] of w.RKArt.actors){
 if(!a.socket?.every(v=>Number.isFinite(v)&&Math.abs(v)<1))throw Error(id);
 let set=new Set();
 for(let i=0;i<4;i++){time=i*a.beat;set.add(monAnim(id,0))}
 for(let t of [65,200,340]){time=t;set.add(monAnim(id,0,0))}
 set.add(monAnim(id,0,null,time));if(set.size!==8)throw Error(id);count+=8;
 monAtk({name:id});let q=cam.fx.at(-1);
 for(let t of [.05,.3,.52,.95]){q.f(g,t,cam.A,cam.E,q);q.f(g,t,cam.E,cam.A,q)}
}
for(let i=0;i<18;i++){context.B.z=i;bossWide();let q=cam.fx.at(-1);for(let t of [.1,.5,.9])q.f(g,t,cam.A,cam.E,q)}
for(let id of Object.keys(w.RKArt.forms)){skillFx(id,0,300);let q=cam.fx.at(-1);for(let t of [.1,.5,.9])q.f(g,t,cam.A,cam.E,q)}
// Projectile styles must not stack a spell rune or shared image over an arrow.
const noImages=new Proxy(g,{get(o,k){if(k==='drawImage')return ()=>{throw Error('unexpected shared image')};return o[k]}});
for(const id of ['pier','trip','pois','frst','thun','rain','fvol','wstm','star']){
 const start=cam.fx.length;skillFx(id,0,300);const added=cam.fx.slice(start);
 if(added.some(q=>q.runeHD)||!added.some(q=>q.skillId===id))throw Error('arrow style '+id);
 const q=added.find(q=>q.skillId===id);q.f(noImages,.2,cam.A,cam.E,q);
}
for(const cls of ['archer','mage','sage']){
 context.S.cls=cls;m.shot(noImages,.2,cam.A,cam.E,{rkClass:cls});
}
context.S.cls='mage';
for(let t=0;t<690;t+=5){let a=w.RKArt;a.clear();a.reserve(t,cam.A,cam.E,{t:0,delay:300,def:{}});let [l,r,u,b]=a.boxes[0],y=a.lift((l+r)/2,(u+b)/2,60,25);if(y+10>=u)throw Error('overlap')}
if(w.RKArt.actors.size!==68||count!==544||new Set(Object.values(w.RKArt.forms)).size!==61)throw Error('invalid coverage');
w.RKArt.clear();w.RKArt.reserve(260,cam.A,cam.E,{t:0,delay:300,def:{}});
g.measureText=()=>({width:44});
for(let j=0;j<18;j++)w.RKArt.place(g,{s:'233!',x:370,num:true},340,16,1,1280,720);
const rects=w.RKArt.boxes.concat(w.RKArt.labels);
for(let i=0;i<rects.length;i++){
 const [l,r,t,b]=rects[i];
 if(t<0||rects.slice(i+1).some(([x,y,u,v])=>r>x&&l<y&&t<v&&b>u))throw Error('label collision');
}
return '18 simultaneous labels / 68 monsters / 544 frames / 61 forms / 18 warnings / 138 text frames'
}
console.log(test(JSON.parse(read('atlas.json')),read('art.js'),read('effects.js')));
