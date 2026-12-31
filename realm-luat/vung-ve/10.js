// Atlas pixel anchors and two surveyed boardwalks.
;(()=>{
const c={"hinh":"10.jpg","size":[729,352],"duong":[[30.5898,98.0114,23.7311,92.0455,17.284,87.7841,9.465,76.1364],[17.4211,87.7841,23.0453,75.2841,30.0412,70.1705,36.6255,64.4887,31.8244,58.8069,38.6831,54.5455,45.8162,56.8182],[29.904,70.4546,21.9479,59.375,13.9918,55.1137,7.2702,46.3068,6.0357,38.0681,15.6379,25.2841,23.0453,26.4204,32.3731,34.6591,43.6214,27.8409,37.037,21.3068],[61.8656,32.6704,69.273,30.9659,73.1139,23.0113,80.2469,25.8522,89.3004,25,93.69,37.2159,83.9506,45.1704,79.6982,54.8296,72.7023,55.3978,65.0206,63.0682,72.9767,71.0228,80.2469,78.4091,89.0261,72.1591,95.6104,78.4091,97.3937,90.0568,91.9067,99.4318],[88.4774,71.875,89.7119,60.7955],[80.1097,78.125,74.7599,86.3636,70.6447,98.2955],[73.251,23.0113,75.8573,16.4773]],"cau":[[43.6214,27.8409,48.011,32.6704,53.6351,34.6591,61.8656,32.6704],[45.8162,56.8182,49.9314,62.2159,57.476,65.9091,65.0206,63.0682]],"mo":[[64,257],[119,74]],"moc":{"hang":[658,213],"rune":[653,81],"thac":[374,42]},"da":[[25,97],[178,159],[244,80],[274,183],[278,321],[320,288],[489,111],[558,250],[702,117],[491,327],[593,42],[389,184],[446,158],[81,57]],"vuc":[[315,0],[448,0],[470,351],[337,351]]}
const pt=([x,y])=>[x*90/729,y*50/352]
let paths,clear
;(globalThis.RKDrawn??={})[10]={
build(d,lines,dist){
 paths=lines(c);clear=dist
 const [[a],[b],[e],[f]]=c.vuc.map(pt)
 const at=(x,z)=>Math.max(a+(f-a)*z/50-x,x-b-(e-b)*z/50)
 const data=Uint8Array.from({length:4500},(_,i)=>Math.max(0,Math.min(255,128+32*at(i%90+.5,(i/90|0)+.5))))
 Object.assign(d,{chart:c,paths,expanded:true,spawn:[27,48],boss:[80,12],objects:[],occluders:[],hills:[],water:[['coast']],coast:{data,width:90,height:50,at}})
},
draw({put,slab,log,stone,merge,T}){
 const B=(...p)=>put(slab,...p),C=(...p)=>put(log,...p),R=(...p)=>put(stone,...p)
 const grey=0x554c71,wood=0x965a36,light=0xf8cf8f
 const end=(x,z)=>merge(true,{type:'crystal',x,z})
 const gem=new T.OctahedronGeometry(.5)
 function crystals(x,z,h,cyan=false){
  for(let i=-3;i<=3;i++){
   const H=h*(1-Math.abs(i)*.19)
   put(gem,cyan?0x47faff:[0xa24aff,0xf297ff,0xc463ff][Math.abs(i)%3],x+i*.6,H*.41,z+.43*Math.sin(i*2),H*.46,H,H*.46,-i*.23,i)
   put(gem,0xffefff,x+i*.67,H*.69,z+.43*Math.sin(i*2)+.32,H*.072,H*.33,H*.07,-i*.23)
  }
 }
 for(const p of c.da){
  let [x,z]=pt(p)
  const w=Math.min(3,clear(paths,x,z))
  if(w<.36)continue
  for(let i=-2;i<=2;i++)R(i%2?0x322a51:grey,x+i*w*.35,.21,z-1.5,w*.94,2.85+Math.abs(i),w*1.45,i*.19)
  crystals(x,z,5);end(x,z)
 }
 for(const p of c.cau){
  const q=deckLine(p)
  for(let i=1;i<q.length;i++){
   const [a,b]=q[i-1],[x,z]=q[i],yaw=Math.atan2(b-z,x-a),dip=.68*Math.sin(i*Math.PI/q.length)
   const y=.142*(Math.sin(x*.34+z*.07)+Math.cos(z*.54+x*.12)+.46*Math.sin(x*.64-z*.4))
   B(i%2?0xbd7d49:0x9b613b,x,y-.09,z,.4,.22,5.96,0,yaw)
   for(const j of [-1,1]){
    const X=x+j*2.84*Math.sin(yaw),Z=z+j*2.84*Math.cos(yaw)
    if(i%6===1)C(wood,X,.26,Z,.25,3.45,.25)
    for(let h of [1.02,1.81])B(light,X,h-dip,Z,.52,.09,.09,0,yaw)
   }
  }
  merge()
 }
 for(const [name,p] of [['mo',c.mo[0]],['mo',c.mo[1]],['hang',c.moc.hang],['rune',c.moc.rune]]){
  const [x,z]=pt(p),r=name==='rune',m=name==='mo',col=r?grey:wood
  B(r?0x402071:0x160f25,x,2.7,z-1,7,6,1)
  for(let j=-5;j<=5;j++){
   const a=j*.31
   R(j%2?grey:0x302848,x+5*Math.sin(a),6.9*Math.cos(a),z-1,3.45,3.94,3.56,-a)
  }
  if(m||r)for(const j of [-1,1]){
   B(col,x+j*3,2.7,z+.57,.76,5.78,.85)
   B(col,x+j*1.64,6.23,z+.57,4,.57,.96,-j*.45)
   for(const y of [.39,4.9,5.39])B(0x938595,x+j*3,y,z+.57,1.11,.29,1.17)
   if(r)for(const s of [1,1.88])for(const k of [-1,1])B(0xe6aaff,x+j*s*.39,2.82+k*s*.55,z, .14,s*1.4,.15,j*k*.62)
   if(m){
    B(light,x+j*2.33,3.84,z+.78,.49,.91,.53)
    B(wood,x+j*2.33,4.41,z+.78,.68,.14,.68)
    B(0x412434,x+j*1,.15,z+2,.14,.19,5)
    B(wood,x+j*4,1,z+1,2,2,1.89)
    B(0x533120,x+j*4,1,z+2,2.5,.23,.13,.78)
   }
  }
  if(name==='hang'){
   crystals(x,z,4,true)
   for(const j of [3,5])B(wood,x+j,1.39,z+2,.28,3,.28)
   C(wood,x+4,2,z+2,1,2.5,1,1.571)
   for(let i=-4;i<=4;i++)C(light,x+4+i*.14,2,z+2,1.08,.09,1.08,1.571)
  }
  for(const j of [-1,1])for(let k=0;k<4;k++){
   const X=x+j*(5+k*1.84)
   if(clear(paths,X,z-1)>1)R(k%2?0x54456c:0x463968,X,1.4,z-1,4.25,7-k*.6,4.1,k*.16)
  }
  if(m)crystals(x+5,z+2.9,5.6)
  end(x,z)
 }
 const [x,z]=pt(c.moc.thac)
 for(let i=-8;i<=8;i++)B(i%2?0x85bafc:0xa6d6ff,x+i*.32,6,z,.34,14,.53,0,0,-.13)
 end(x,z)
}
}
})()