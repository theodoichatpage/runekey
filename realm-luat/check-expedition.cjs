// Run from realm-luat with node check-expedition.cjs. Exercise the actual route and spawn code.
const assert=require('node:assert/strict')
const read=f=>require('fs').readFileSync(f,'utf8')
const s=read('../choi/meadow/terrain.js')
const atlas=JSON.parse(read('canh-suoi.js').split('const DayAtlas=')[1].split(';')[0]);let d;
const RKRoutes=[],reveal=()=>{}
let RK=eval('({W:90,H:50,'+s.slice(s.indexOf('shape(id)'),s.indexOf('load(i){'))+'})')
function test(){
 let m=RK.map(0,{groups:Array.from({length:32},()=>({})),items:Array.from({length:16},()=>({}))})
 const q=[[m.px,m.py,0]],found=new Set([m.py*90+m.px])
 for(const [x,y,n] of q)for(let [a,b]of [[1,0],[0,1],[-1,0],[0,-1]]){
 let i=x+a,j=y+b,k=j*90+i;if(!m.g[j][i]&&!found.has(k)){found.add(k);q.push([i,j,n+1])}}
 assert.equal(q.length,m.road.length)
 const boss=q.find(([x,y])=>x===d.boss[0]&&y===d.boss[1])
 assert(boss)
 console.log(q.length,boss)
 assert.deepEqual(d.objects.filter(o=>o.type!=='span'&&q.some(([x,y])=>Math.hypot(x+.5-o.x,y+.5-o.z)<o.radius+.2)).map(o=>[o.type,o.x,o.z]),[])
}
global.window={};global.location={search:''};eval(read('phe-tich.js'));window.RKRelics.paths(atlas[11]);eval(read('vung-xa.js').slice(read('vung-xa.js').indexOf('const RKForest'))+';RKForest.build(atlas[7]);RKExpedition.build(atlas)')
for(d of Object.values(atlas)){if(d.zone<0)continue;RKRoutes[0]=d;process.stdout.write(d.zone+' ');test()}
let c=read('canh-suoi.js');d=eval(c.slice(c.indexOf('const CANH_R3='),c.indexOf('function CANH_F'))+';({...CANH_R3,objects:CANH_D3.objects})');RKRoutes[0]=d;
const CANH={key:3,D:d},link=read('noi-canh.js')
eval(link.slice(link.indexOf('{const sh=RK.shape'),link.indexOf('const THANH=')))
process.stdout.write('3 ');test()
