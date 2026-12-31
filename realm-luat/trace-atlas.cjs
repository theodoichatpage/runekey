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
const W=729,H=351,rgb=read(path.join(dir,'vung-06-11.png'),3,3,W,H)
const cells=Array.from({length:4500},()=>({n:0,sand:0,water:0}))
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 const p=3*(y*W+x),r=rgb[p],g=rgb[p+1],b=rgb[p+2],c=cells[Math.floor(x*90/W)+90*Math.floor(y*50/H)]
 c.n++;if(r>209&&g>152&&r>=g&&g>b+9&&b>89&&r-b<119)c.sand++
 if((b>r+24&&g>r+24)||b>=g-16&&g>165&&b>r+5)c.water++
}
function flood(mask,start){
 const seen=new Set([start]),q=[start]
 for(let k of q)for(let a of [k+1,k-1,k+90,k-90])if(mask[a]&&!seen.has(a)){seen.add(a);q.push(a)}
 return seen
}
function overlay(route,file){
 const data=Buffer.from(rgb)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const k=Math.floor(y*50/H)*90+Math.floor(x*90/W)
  if(!route.has(k))continue
  const edge=x*90/W%1<.12||y*50/H%1<.14
  const color=edge?[14,61,56]:[43,250,131],alpha=edge?.62:.48
  for(let i=0;i<3;i++){let p=3*(y*W+x)+i;data[p]=data[p]*(1-alpha)+color[i]*alpha}
 }
 png(path.join(out,file),data,W,H)
}
const valid=k=>k%90>0&&k%90<89&&k>=90&&k<4410
const mask=cells.map((c,k)=>valid(k)&&c.sand/c.n>.35)
const parts=[]
for(let k=0;k<4500;k++)if(mask[k]){const s=flood(mask,k);parts.push(s);for(const i of s)mask[i]=false}
parts.sort((a,b)=>b.size-a.size)
// Pixel boxes mark occluded infrastructure, not path vertices. Fit the deck to its visible planks.
const spans=[
 ['arch',60,9,251,98],['timber',146,168,231,200],['timber',327,73,401,98],
 ['timber',327,228,397,251],['stair',497,110,542,156],['timber',493,205,558,265],
 ['pier',574,56,704,78],['pier',538,256,612,278],['pier',587,276,699,301],['stair',139,196,173,241]]
const decks=[]
for(const [type,l,t,r,b]of spans){
 const cx=(l+r)/2,cy=(t+b)/2
 const points=[]
 for(let x=l;x<=r;x++)for(let y=t;y<=b;y++){
  const i=(x+y*W)*3,R=rgb[i],G=rgb[i+1],B=rgb[i+2]
  if(R>117&&G>70&&R-G>17&&G-B>15&&B<180)points.push([x,y])
 }
 const mean=a=>a.reduce((s,p)=>s+p,0)/a.length
 const mx=mean(points.map(p=>p[0])),my=mean(points.map(p=>p[1]))
 const slope=type==='stair'?(b-t)/(r-l):type==='arch'?-.26:mean(points.map(([x,y])=>(x-mx)*(y-my)))/mean(points.map(([x])=>(x-mx)**2))
 const deck=[]
 for(let x=l;x<=r;x+=2){
  const u=(x-l)/(r-l)
  const y=type==='arch'?Math.max(24,24+72*Math.pow(Math.abs(2*u-1),3)*(1-.77*u)):type==='stair'?cy+slope*(x-cx):my+slope*(x-mx)
  deck.push([x*90/W,y*50/H])
 }
 decks.push({type,deck})
}
const roads=new Set(parts.slice(0,7).flatMap(p=>[...p]))
for(const k of roads){
 const x=k%90,y=k/90|0
 if((x<18&&y>25&&y<34)||(x>73&&y>30&&y<35)||(x>50&&x<61&&y<9)||(x<31&&x>20&&y<23))roads.delete(k)
}
for(const {type,deck} of decks)for(const [x,y]of deck){
 const radius=type==='pier'?1.85:1.26
 for(let k=91;k<4410;k++)if(valid(k)&&Math.hypot(k%90+.5-x,(k/90|0)+.5-y)<radius)roads.add(k)
}
for(const k of parts[8])roads.add(k)
for(let k=0;k<4500;k++)if(valid(k)){
 const x=k%90,y=k/90|0
 if(x>75&&y>=43&&cells[k].sand/cells[k].n>.18)roads.add(k)
 if(x>=77&&x<85&&y<8||x>75&&x<85&&y>=31&&y<39)roads.delete(k)
}
// Sand under the palm at the west bend.
for(let i=0;i<4500;i++)if(i%90>=11&&i%90<=17&&(i/90|0)>=24&&(i/90|0)<=26&&cells[i].sand/cells[i].n>.15)roads.add(i)
const grid=cells.map((_,k)=>roads.has(k))
function components(){
 const g=grid.slice(),s=[]
 for(let k=0;k<4500;k++)if(g[k]){const c=flood(g,k);for(const a of c)g[a]=false;s.push(c)}
 return s.sort((a,b)=>b.size-a.size)
}
const report=()=>{for(let s of components().slice(0,9)){const v=[...s],x=v.map(k=>k%90),y=v.map(k=>k/90|0);console.log(s.size,Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y))}}
report()
const route=components()[0];overlay(route,'06.png')
// Art landmarks in the cropped source image, anchored at ground contact.
const features=[
 ['wreck',368,181,84,53],['rock',212,321,42,55],['rock',249,327,28,34],
 ['rock',672,112,70,49],['rock',42,178,53,46],['rock',496,315,38,42],
 ['rock',562,322,35,28],['rock',594,180,27,24],
 ...[[43,107,49],[71,84,52],[229,56,47],[271,123,55],[473,56,54],[559,55,59],[707,45,44],[532,144,56],[229,170,59],[111,187,49],[276,209,48],[495,207,59],[447,269,51],[78,225,46],[27,278,58],[80,344,42],[663,348,45],[648,232,41],[705,272,41]].map(([x,y,h])=>['palm',x,y,13,h]),
 ...[[174,109],[143,129],[329,151],[346,21],[387,26],[316,289],[359,307],[403,325],[685,141],[238,232],[282,211],[416,125],[466,78],[483,201],[452,162],[49,286],[523,181]].map(([x,y])=>['coral',x,y,17,14])
]
const paths=[]
for(let y=1;y<49;y++)for(let x=1;x<89;x++){
 if(!route.has(x+y*90))continue
 let l=x;while(route.has(x+1+y*90))x++
 paths.push([.45,l,y,Math.max(x,l+.1),y])
}
const shore=cells.map((c,k)=>{
 const x=k%90+.5,y=(k/90|0)+.5
 const deck=decks.find(d=>d.deck.some(([i,j])=>Math.hypot(i-x,j-y)<1.48))
 if(deck&&deck.type!=='stair')return 0
 if(route.has(k))return 1
 if(x>36&&x<52&&y>19&&y<31||y<5&&x<6)return 0
 return +(c.water/c.n<.29)
})
const smooth=shore.map((a,k)=>route.has(k)?a:+([k,k-1,k+1,k-90,k+90,k+91,k-91,k-89,k+89].filter(i=>shore[i]).length>=5))
const objects=[]
for(let [type,X,Y,w,h] of features){
 const radius=type==='palm'?.44:type==='wreck'?3.5:type==='rock'?w*.043:.46
 const x=X*90/W,z=Y*50/H
 if([...route].some(k=>Math.hypot(x-k%90-.5,z-(k/90|0)-.5)<radius+.21)){console.log('edge',type,X,Y);continue}
 objects.push({type,x:+x.toFixed(2),z:+z.toFixed(2),height:+(h*50/H).toFixed(2),radius,v:objects.length%4})
}
const nearest=(X,Y)=>{const dist=k=>Math.hypot(k%90+.5-X*90/W,(k/90|0)+.5-Y*50/H);const k=[...route].sort((a,b)=>dist(a)-dist(b))[0];return [k%90,k/90|0]}
const result={paths,spawn:nearest(84,302),boss:nearest(653,301),objects,shore:smooth.join(''),decks:decks.map(({type,deck})=>[type,deck.map(p=>p.map(v=>+v.toFixed(2)))])}
console.log(result.spawn,result.boss,objects.length)
const f='vung-xa.js',old=fs.readFileSync(f,'utf8'),code='const CoralChart='+JSON.stringify(result)+';'
fs.writeFileSync(f,old.includes('const CoralChart=')?old.replace(/const CoralChart=.*;/,code):old.trimEnd()+'\n'+code+'\n')

