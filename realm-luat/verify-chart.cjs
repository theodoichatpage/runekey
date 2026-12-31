// Node only. The artist sheets are unfiltered here, without resizing or recompressing.
const fs=require('node:fs'),zlib=require('node:zlib'),path=require('node:path')
function read(file,x0,y0,w,h){
 const b=fs.readFileSync(file),W=b.readUInt32BE(16),H=b.readUInt32BE(20),parts=[]
 if(b[24]!==8||b[25]!==2||b[28]||x0+w>W||y0+h>H)throw Error('Expected 8 bit RGB non-interlaced sheet')
 for(let i=8;i<b.length;){const n=b.readUInt32BE(i);if(b.toString('ascii',i+4,i+8)==='IDAT')parts.push(b.subarray(i+8,i+8+n));i+=n+12}
 const data=zlib.inflateSync(Buffer.concat(parts)),rgb=Buffer.alloc(w*h*3),stride=W*3+1
 for(let j=0;j<H;j++){
  const o=j*stride,f=data[o]
  for(let i=o+1;i<o+stride;i++){
   const a=i>o+3?data[i-3]:0,t=j?data[i-stride]:0,c=j&&i>o+3?data[i-stride-3]:0
   const u=Math.abs(t-c),v=Math.abs(a-c),l=Math.abs(a+t-c-c)
   data[i]+=f===0?0:f===1?a:f===2?t:f===3?(a+t)>>1:u<=v&&u<=l?a:v<=l?t:c
  }
  if(j>=y0&&j<y0+h)data.copy(rgb,(j-y0)*3*w,o+1+x0*3,o+1+(x0+w)*3)
 }
 return rgb
}
function png(file,data,w,h){
 function int(v){const n=Buffer.alloc(4);n.writeUInt32BE(v>>>0);return n}
 function chunk(id,bytes){
  let crc=-1;const s=Buffer.concat([Buffer.from(id),bytes])
  for(let x of s){crc^=x;for(let k=0;k<8;k++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  return Buffer.concat([int(bytes.length),s,int(~crc)])
 }
 const rows=Buffer.alloc(h*(w*3+1))
 for(let y=0;y<h;y++)data.copy(rows,y*(w*3+1)+1,y*w*3,(y+1)*w*3)
 fs.writeFileSync(file,Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',Buffer.concat([int(w),int(h),Buffer.from([8,2,0,0,0])])),chunk('IDAT',zlib.deflateSync(rows)),chunk('IEND',Buffer.alloc(0))]))
}
const dir=process.argv[2]||'../../map-ve',out=process.argv[3]||'../../doi-chieu'
fs.mkdirSync(out,{recursive:true})

const charts=JSON.parse(fs.readFileSync(path.join(dir,'khuon.json'),'utf8'))
// Run from realm-luat with node check-expedition.cjs. Exercise the actual route and spawn code.
const assert=require('node:assert/strict')
const src=f=>require('fs').readFileSync(f,'utf8')
const s=src('../choi/meadow/terrain.js')
const atlas=JSON.parse(src('canh-suoi.js').split('const DayAtlas=')[1].split(';')[0]);let d;
const RKRoutes=[],reveal=()=>{}
let RK=eval('({W:90,H:50,'+s.slice(s.indexOf('shape(id)'),s.indexOf('load(i){'))+'})')
global.window={};global.location={search:''};eval(src('phe-tich.js'));window.RKRelics.paths(atlas[11]);eval(src('vung-xa.js').slice(src('vung-xa.js').indexOf('const RKForest'))+';RKForest.build(atlas[7]);RKExpedition.build(atlas);global.DawnQuay=DawnQuay')


const town=eval('const DayAtlas=atlas;'+src('noi-canh.js').slice(src('noi-canh.js').indexOf('const THANH='))+';THANH')
for(const id of process.argv.slice(4)){
 const chart=charts[id],W=chart.o[2],H=chart.o[3],rgb=read(path.join(dir,chart.hinh),...chart.o)
 const k=id==='18'?-1:Number(id),d=atlas[k];RKRoutes[0]=d
 const grid=k===-1?town.dung():RK.map(0,{groups:Array.from({length:32},()=>({})),items:[]}).g
 const open=(x,y)=>k===-1?['.','G'].includes(grid[y]?.[x]):grid[y]?.[x]===0
 const [x0,y0]=k===-1?town.VAO:d.spawn, q=[[x0,y0]],route=new Set([x0+90*y0])
 for(let [x,y] of q)for(let [a,b]of [[1,0],[0,1],[-1,0],[0,-1]]){
  const i=x+a,j=y+b,n=i+j*90
  if(open(i,j)&&!route.has(n)){route.add(n);q.push([i,j])}
 }
 let missed=0,total=0
 for(const line of [...chart.duong,...chart.cau])for(let j=2;j<line.length;j+=2){
  for(let i=0;i<=100;i++){
   const x=Math.min(88,Math.max(1,Math.floor(.9*(line[j-2]+(line[j]-line[j-2])*i/100))))
   const y=Math.min(48,Math.max(1,Math.floor(.5*(line[j-1]+(line[j+1]-line[j-1])*i/100))))
   if(!route.has(x+90*y))missed++
   total++
  }
 }
 console.log(id,route.size,'cells reachable;',missed,'of',total,'centerline samples blocked')
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=Math.floor(x*90/W),j=Math.floor(y*50/H)
  if(!open(i,j))continue
  const edge=x*90/W%1<.075||y*50/H%1<.075
  const color=!route.has(i+90*j)?[255,0,0]:edge?[0,45,53]:[14,252,144],alpha=edge?.57:.5
  for(let n=0;n<3;n++){let p=3*(y*W+x)+n;rgb[p]=rgb[p]*(1-alpha)+color[n]*alpha}
 }
 png(path.join(out,'loi-di-'+id+'.png'),rgb,W,H)
}