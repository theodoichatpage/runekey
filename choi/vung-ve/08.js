// Pixel anchors in 08.jpg. Road and stair polylines use percentages.
;(()=>{
const c={"hinh":"08.jpg","size":[729,351],"duong":[[5.075,95.726,15.501,86.895,23.868,79.202,19.616,72.365,15.501,65.812,20.85,58.12,16.872,45.869,23.868,33.903,19.479,29.06,8.642,23.077,8.093,17.379,16.461,9.687,29.355,8.547,37.037,2.564],[15.638,65.527,7.956,57.835,8.23,51.567],[19.479,71.225,29.355,73.789,36.214,72.08,44.033,76.353,51.029,85.755,63.923,82.336,73.8,73.219,79.698,62.963,90.261,51.567,86.557,41.88,69.547,31.624,68.724,25.926,72.84,20.513,64.609,11.966,56.104,11.111,42.661,23.932,37.037,21.368,31.687,16.239,29.355,8.547],[42.387,23.362,33.333,33.333,35.391,37.892,26.612,45.869,22.222,56.41,20.85,58.12],[72.977,19.943,82.442,24.217,89.3,21.083],[82.579,24.217,96.571,31.624],[50.48,95.157,56.79,87.464,63.923,82.336],[56.927,87.749,74.897,86.325,84.499,82.906,90.123,74.644,86.968,67.521],[79.561,62.963,82.03,57.55],[32.099,98.575,32.647,86.04,32.373,73.504],[32.647,86.04,24.005,79.487]],"cau":[[84.225,58.405,86.968,67.521],[29.492,8.547,31.824,16.524]],"nuoc":[[267,221],[326,197],[375,189],[469,195],[560,229],[469,282],[370,281],[312,249]],"moc":{"cho":[65,289],"vom":[238,277],"mo":[61,171],"thac":[374,192],"cot":[430,215],"den":[656,66],"hang":[594,194]},"palms":[[302,158],[274,119],[330,61],[446,143],[471,112],[388,131],[322,288]],"cliffs":[[21,99,7],[95,133,6],[151,62,7],[193,70,6],[300,32,7],[356,23,6],[404,83,7],[454,69,6],[559,33,7],[697,150,6],[705,226,6],[718,312,8],[326,329,5],[153,336,5],[22,236,5],[212,206,6],[527,166,6],[358,162,6],[421,152,6]]}
const point=([x,z])=>[x*90/729,z*50/351]
const lake=c.nuoc.map(point)
let paths,clear
;(globalThis.RKDrawn??={})[8]={
build(d,lines,distance){
 paths=lines(c);clear=distance
 const rim=[0,...lake.flat(),...lake[0]]
 function at(x,z){
  let inside=false
  for(let i=0,j=lake.length-1;i<lake.length;j=i++){
   const [a,b]=lake[i],[u,v]=lake[j]
   if((b>z)!==(v>z)&&x<(u-a)*(z-b)/(v-b)+a)inside=!inside
  }
  return Math.max(-clear(paths,x,z)+.32,(inside?-1:1)*clear([rim],x,z))
 }
 const data=Uint8Array.from({length:4500},(_,i)=>Math.min(255,Math.max(0,128+32*at(i%90+.5,(i/90|0)+.5))))
 Object.assign(d,{chart:c,paths,spawn:[4,47],boss:[81,11],objects:[],occluders:[],expanded:true,hills:[],water:[['coast']],coast:{width:90,height:50,data,at}})
},
draw({put,slab,log,stone,merge}){
 const B=(...a)=>put(slab,...a),R=(...a)=>put(stone,...a),C=(...a)=>put(log,...a)
 const cream=0xffdfaa,gold=0xc18a4c,wood=0x733d23,sand=0xe59959
 const mark=k=>point(c.moc[k])
 function finish(x,z){merge(true,{type:'canyon',x,z})}
 function pillar(x,z,h){
  C(cream,x,h/2,z,.94,h,.94)
  for(let j=0;j<10;j++)C(0xe0b478,x+.45*Math.cos(j*.628),h*.5,z+.45*Math.sin(j*.628),.084,h,.084)
  for(let y of [.19,.48,h-.28,h])B(y===h||y===.19?cream:gold,x,y,z,1.45,.29,1.45)
 }
 for(const p of c.cliffs){
  const [x,z]=point(p),w=Math.min(p[2],clear(paths,x,z)*1.6)
  if(w<1)continue
  const h=.56+.46*Math.abs(Math.sin(x*3))
  for(let i=0;i<6;i++){
   const r=w*(1-.052*i),y=(i+.26)*h
   const col=[0x733729,0x90432e,0xaa5735,0xb85d35,0xcd7641,sand][i]
   C(col,x,y,z,r,h*1.36,r,.04*Math.cos(i),x*.4)
   for(let j=0;j<9;j++){
    const a=j*.698+.12*Math.sin(i+j)
    R(col,x+Math.cos(a)*r*.42,y,z+Math.sin(a)*r*.42,r*.44,h*1.56,r*.34,.18*Math.sin(j),-a)
   }
  }
  finish(x,z)
 }
 for(const p of c.palms){
  const [x,z]=point(p)
  if(clear(paths,x,z)<.35)continue
  C(wood,x,2,z,.42,4,.42)
  for(let i=0;i<9;i++)R(i%2?0x7f9a20:0x426313,x+Math.cos(i*.7),4.1,z+Math.sin(i*.7),2.95,.54,.86,.31,-i*.7)
  finish(x,z)
 }
 for(const name of ['mo','hang','vom']){
  const [x,z]=mark(name),open=name==='vom'
  if(!open)B(0x27151a,x,2,z-1,6,4.5,.46)
  for(let j=0;j<13;j++){
   const t=j*Math.PI/12
   R(j%2?sand:0xad542e,x+4.5*Math.cos(t),5.45*Math.sin(t),z,2.2,2.4,2.5,t)
   R(0xc47942,x+4.75*Math.cos(t),5.7*Math.sin(t),z+1,1.68,2.21,1.53,t)
   R(0x863c29,x+5.5*Math.cos(t),6.35*Math.sin(t),z-1,2.7,2.8,3.7,t)
  }
  if(name==='mo')for(let j=0;j<15;j++)R(j%3?0xffbe13:0xffed7b,x+2*Math.sin(j*9),.34+j%4*.43,z,.95,.89,.91,j)
  finish(x,z)
 }
 {
  const [x,z]=mark('cho')
  for(const a of [-3,3]){
   for(let i of [-1,1])for(let j of [-1,1])C(wood,x+a+i*2.5,1.7,z+j*1.7,.17,3.7,.17)
   for(let j=-5;j<=5;j++){
    const y=2.57+.027*j*j
    B(a<0?0xff8852:0xffefda,x+a+j*.5,y,z,.57,.13,4.3,.105*j)
    R(a<0?0xed6841:0xffedce,x+a+j*.5,y-.12,z+2.11,.59,.45,.19)
    B(0xffd787,x+a+j*.5,y,z+2.16,.55,.062,.07,.105*j)
   }
   for(let j of [-1,1]){
    B(0xffc231,x+a+j*2,2.28,z+1.88,.29,.49,.29)
    C(wood,x+a+j*2,2.72,z+1.88,.046,.62,.046)
    C(0xa5582b,x+a+j*1.84,.55,z+1.16,.82,1.12,.82)
    for(let y of [.2,.86])C(0x553020,x+a+j*1.84,y,z+1.16,.84,.079,.84)
   }
   B(wood,x+a,.74,z,4,1.4,1.3)
   for(let i=-2;i<=2;i++)R(i%2?gold:0xef683b,x+a+i*.73,1.55,z,.65,.51,.7)
  }
  finish(x,z)
 }
 {
  const [x,z]=mark('den')
  B(0x371f20,x,3,z-2,10,7,1)
  for(const i of [-4,-2.6,2.6,4])pillar(x+i,z,6)
  B(cream,x,6.56,z,10.6,.88,2.9)
  for(let j=0;j<9;j++)B(j===8?cream:gold,x,7+j*.25,z,10.8-1.19*j,.27,2.4)
  for(let i of [-1,1]){
   B(cream,x+i*2.62,8.14,z+1.2,5.94,.31,.45,-i*.39)
   const u=x+i*6
   B(gold,u,.56,z+1,2,1.16,2)
   R(cream,u,2.23,z+1,1.75,3,1.44)
   R(cream,u,3.83,z+1.1,1.45,1.53,1.56)
   for(let j of [-1,1])C(cream,u+j*.49,1.99,z+1.65,.37,1.89,.37)
  }
  finish(x,z)
 }
 {
  const [x,z]=mark('thac')
  for(let j=0;j<6;j++)for(let i of [-1,1])R(j===5?sand:0xaf6238,x+i*2.35,j+0.2,z-1.85,2.23,2.1,3.7,j*.21)
  for(let i=-14;i<=14;i++){
   const h=6.45+.32*Math.cos(i*9)
   B(i%4?0x52dafb:0xc4fbff,x+i*.112,h/2,z,.14,h,.42,0,0,-.17)
   R(0x97f7ff,x+i*.116,.34+.2*Math.sin(i),z+.83,.57,.69,.66,i)
   R(0xb6fafa,x+i*.114,h-.08,z-.59,.34,.48,1.26)
  }
  for(let i=-5;i<=5;i++)R(0xb7faff,x+i*.37,.22,z+.64,1,.67,1,i)
  finish(x,z)
  const [u,v]=mark('cot')
  for(let i of [-1,1])pillar(u+i*1.85,v,5)
  B(cream,u,5.44,v,5.48,.94,1.7)
  C(cream,u-4,.48,v+5,1.58,7,1.58,1.47,.25)
  C(cream,u+8,1.41,v+1,1.34,4,1.34,-.32)
  finish(u,v)
 }
 for(const l of c.cau){
  const [a,b,x,z]=l.map((v,i)=>v*(i%2?.5:.9))
  const yaw=Math.atan2(x-a,z-b)
  for(let i=0;i<10;i++){
   const t=i/9,u=a+(x-a)*t,v=b+(z-b)*t,y=.35*Math.sin(t*Math.PI)
   B(cream,u,y,v,5,.18,.8,0,yaw)
   for(let j of [-1,1]){
    const X=u+j*2.53*Math.cos(yaw),Z=v-j*2.53*Math.sin(yaw)
    if(i%3===0)C(wood,X,y+.53,Z,.18,1.24,.18)
    B(gold,X,y+.95,Z,.13,.13,.82,0,yaw)
   }
  }
  merge()
 }
}
}
})()
