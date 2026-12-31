require('./vung-ve/12.js')
require('./vung-ve/11.js')
require('./vung-ve/10.js')
require('./vung-ve/09.js')
require('./vung-ve/08.js')
// Run from realm-luat with node check-expedition.cjs. Exercise the actual route and spawn code.
const assert=require('node:assert/strict')
const read=f=>require('fs').readFileSync(f,'utf8')
const s=read('../choi/meadow/terrain.js')
const atlas=JSON.parse(read('canh-suoi.js').split('const DayAtlas=')[1].split(';')[0]);let d;
const RKRoutes=[],reveal=()=>{}
let RK=eval('({W:90,H:50,'+s.slice(s.indexOf('shape(id)'),s.indexOf('load(i){'))+'})')
// Fail on narrow centerline samples even if a one-cell path still connects both ends.
function verifyWidth(grid,chart){
 for(const [lines,minRadius] of [[chart.duong,2.4],[chart.cau,2.25]])for(const line of lines){
  for(let j=2;j<line.length;j+=2){
   const a=line[j-2]*.9,b=line[j-1]*.5,dx=line[j]*.9-a,dz=line[j+1]*.5-b
   const steps=Math.ceil(Math.hypot(dx,dz)*4)
   for(let n=0;n<=steps;n++){
    const x=a+dx*n/steps,y=b+dz*n/steps
    for(let i=Math.floor(x-3);i<=x+3;i++)for(let k=Math.floor(y-3);k<=y+3;k++){
     if(i<1||i>=89||k<1||k>=49||Math.hypot(i+.5-x,k+.5-y)>minRadius)continue
     assert.equal(grid[k][i],0,'Narrow passage near '+i+','+k+' on '+chart.hinh)
    }
   }
  }
 }
}
function test(){
 let m=RK.map(0,{groups:Array.from({length:32},()=>({})),items:Array.from({length:16},()=>({}))})
 const q=[[m.px,m.py,0]],found=new Set([m.py*90+m.px])
 for(const [x,y,n] of q)for(let [a,b]of [[1,0],[0,1],[-1,0],[0,-1]]){
 let i=x+a,j=y+b,k=j*90+i;if(!m.g[j][i]&&!found.has(k)){found.add(k);q.push([i,j,n+1])}}
 assert.equal(q.length,m.road.length)
 if(d.chart)verifyWidth(m.g,d.chart)
 if(d.zone===6)for(const [x,y] of [[8,42],[13,39],[44,34],[78,7]])assert(found.has(y*90+x))
 const boss=q.find(([x,y])=>x===d.boss[0]&&y===d.boss[1])
 assert(boss)
 console.log(q.length,boss)
 assert.deepEqual(d.objects.filter(o=>o.type!=='span'&&q.some(([x,y])=>Math.hypot(x+.5-o.x,y+.5-o.z)<o.radius+.2)).map(o=>[o.type,o.x,o.z]),[])
}
global.window={};global.location={search:''};eval(read('phe-tich.js'));window.RKRelics.paths(atlas[11]);eval(read('vung-xa.js').slice(read('vung-xa.js').indexOf('const RKForest'))+';RKForest.build(atlas[7]);RKExpedition.build(atlas);global.DawnQuay=DawnQuay')
eval("const DayAtlas=atlas;"+read("canh-suoi.js").split("// BEGIN-C")[1].split("// END-C")[0])
eval(read('vung-xa.js').slice(read('vung-xa.js').indexOf('const CHART_ROAD'))+';const DayAtlas=atlas;'+read('canh-suoi.js').split('// BEGIN-B')[1].split('// END-B')[0])
for(d of Object.values(atlas)){if(d.zone<0)continue;RKRoutes[0]=d;process.stdout.write(d.zone+' ');test()}
let c=read('canh-suoi.js');d=eval('const DayAtlas=atlas;'+c.slice(c.indexOf('const CANH_R3='),c.indexOf('function CANH_F'))+';({...CANH_R3,objects:CANH_D3.objects})');RKRoutes[0]=d;
const CANH={key:3,D:d},link=read('noi-canh.js')
eval(link.slice(link.indexOf('{const sh=RK.shape'),link.indexOf('const THANH=')))
process.stdout.write('3 ');test()

CANH.key=-1
let src=read('noi-canh.js');const town=eval('const DayAtlas=atlas;'+src.slice(src.indexOf('const THANH='))+';THANH')
let grid=town.dung(),open=[town.VAO],seen=new Set([town.VAO.join(',')])
for(let [x,z]of open)for(let [i,j] of [[1,0],[-1,0],[0,1],[0,-1]]){
 let a=x+i,b=z+j;if(!seen.has(a+','+b)&&grid[b]?.[a]==='.'){seen.add(a+','+b);open.push([a,b])}}
console.log('town',open.length,grid[town.VAO[1]][town.VAO[0]])
for(const [name,[[x,z]]] of Object.entries(town.CHO))assert(open.some(([a,b])=>name==="P"?[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>DawnQuay.rim(a+i,b+j)):Math.abs(x-a)+Math.abs(z-b)===1),name)
