// Survey anchors are source pixels. Paths are percentages of the full atlas.
;(()=>{
const c={"hinh":"09.jpg","size":[729,351],"duong":[[9.1907,69.5157,12.8944,76.3533,10.4252,83.4758,13.9918,90.0285,23.7311,96.0114,31.2757,92.5926,35.6653,87.7493],[83.1276,75.7835,89.0261,80.3419,88.4774,90.3134,80.9328,99.1453]],"cau":[[34.4307,88.0342,44.9931,82.6211,51.5775,66.0969,46.0905,59.8291,41.2894,49.0028,34.1564,50.1425,27.0233,54.1311,21.262,49.5726,22.7709,35.3276,19.0672,27.6353,11.5226,27.3504],[18.93,27.6353,25.9259,21.3675],[26.8861,54.416,27.2977,63.2479],[41.4266,49.0028,48.5597,41.5954,41.701,35.6125,46.5021,27.3504,47.1879,20.7977,54.4582,18.2336],[41.701,35.6125,36.7627,36.7521],[37.8601,49.8575,29.904,40.4558],[51.5775,66.3818,65.8436,71.7949,72.0165,78.6325,79.4239,78.6325,83.1276,75.7835]],"moc":{"hang":[69,228],"den":[602,118],"dau":[661,168]},"nam":[[177,282,6],[154,304,2],[233,301,4],[219,82,7],[244,86,2],[685,300,5],[717,317,2],[403,44,3]],"cay":[[25,107],[297,36],[437,57],[710,50],[30,165]],"tron":[[409,112],[422,319],[639,204]],"cot":[[479,182],[529,206],[577,181],[534,108],[704,114]],"khoi":[["dong",69,226,13,0.26],["nam-do",174,286,10],["nam-do",224,300,6],["nam-do",215,81,10],["nam-do",693,300,9],["co-thu",37,102,19,0.16],["co-thu",283,51,17],["co-thu",435,60,15],["co-thu",696,88,17],["co-thu",38,191,15],["dien",599,129,20,0.32],["dau",662,189,9,0.31],["loa",35,319,5],["loa",133,315,4],["loa",507,243,5],["loa",388,196,4],["loa",310,271,4],["loa",701,220,4],["loa",557,242,4],["loa",221,133,5],["loa",348,333,5]]}
const pt=([x,y])=>[x*90/c.size[0],y*50/c.size[1]]
let paths,clear
;(globalThis.RKDrawn??={})[9]={
build(d,lines,dist){
 paths=lines(c);clear=dist
 const [l,r]=paths
 function at(x,z){
  return Math.max(.63-dist([l,r],x,z),...c.nam.map(p=>{const [u,v]=pt(p);return p[2]*.61-Math.hypot(u-x,v-z)}),...c.cay.map(p=>{const [u,v]=pt(p);return 3.1-Math.hypot(u-x,v-z)}),7-Math.hypot(x-74,z-15))
 }
 const data=Uint8Array.from({length:4500},(_,i)=>Math.max(0,Math.min(255,128+32*at(i%90+.5,(i/90|0)+.5))))
 Object.assign(d,{chart:c,paths,expanded:true,spawn:[9,38],boss:[48,9],objects:[],occluders:[],hills:[],water:[['coast']],coast:{width:90,height:50,data,at}})
},
draw({put,slab,stone,log,merge,loop}){
 const B=(...a)=>put(slab,...a),C=(...a)=>put(log,...a),R=(...a)=>put(stone,...a)
 const {cos,sin,PI}=Math,wood=0x613c25,moss=0x8da81f,grey=0x90907a
 const end=(x,z)=>merge(true,{type:'marsh',x,z})
 for(const p of c.cau){
  const deck=deckLine(p)
  for(let i=0;i<p.length;i+=2){
   const x=p[i]*.9,z=p[i+1]*.5
   C(0x765135,x,-.25,z,5.68,.38,5.68)
  }
  for(let i=1;i<deck.length;i++){
   const [u,v]=deck[i-1],[a,b]=deck[i],x=(u+a)/2,z=(v+b)/2,yaw=Math.atan2(v-b,a-u)
   const y=.142*(sin(x*.34+z*.07)+cos(z*.54+x*.12)+.46*sin(x*.64-z*.4))
   B([0x996843,0xb78d62,0x855734,0xd3ae78][i%4],x,y-.06,z,Math.hypot(u-a,v-b)+.032,.23,5.78,0,yaw)
   if(i%7===1)for(let j of [-1,1]){
    const X=x+j*2.78*sin(yaw),Z=z+j*2.78*cos(yaw)
    if(clear(paths,X,Z)<.16)continue
    C(wood,X,y-.39,Z,.38,2.9,.38)
    for(const k of [.71,.83])C(0xe1bb73,X,y+k,Z,.44,.08,.44)
    if(i%14===1&&j===1){
     B(wood,X,y+1.6,Z,.21,2,.21)
     B(wood,X+.33,y+2.62,Z,1.02,.16,.22)
     B(0xffce4c,X+.68,y+2.12,Z,.38,.66,.38)
     for(const k of [1.77,2.48])B(wood,X+.68,y+k,Z,.49,.1,.49)
    }
   }
  }
  merge()
 }
 for(const [a,b,h] of [[190,139,4],[301,258,5],[322,248,2],[389,197,4],[512,244,4],[556,38,5],[702,203,3],[418,339,6],[246,80,3],[71,49,8],[111,44,7],[293,40,7],[453,33,6],[567,18,7],[658,40,6]]){
  const [x,z]=pt([a,b])
  if(clear(paths,x,z)<.72)continue
  for(let j=-1;j<2;j++){
   R(0x423628,x+j*.57,h*.36,z,1.24,h*1.5,1.34,j*.19)
   R(moss,x+j*.56,h*.89,z,.79,.82,.95)
   if(h>5)R(0x294624,x+j*2,h,z,6,4,5,j)
  }
  end(x,z)
 }
 for(const p of c.tron){
  const [x,z]=pt(p)
  for(let i=0;i<22;i++)C(i%3?0x88aa1a:0xc8e42c,x+2*cos(i*.286),.03,z+2*sin(i*.286),.65,.08,.55)
 }
 merge(false)
 function post(x,z,h){
  B(grey,x,h/2-.3,z,1.32,h+.6,1.37)
  for(const y of [.47,h-.4,h])B(y===h?moss:0xb9b494,x,y,z,1.68,.28,1.68)
  for(let j=0;j<3;j++)B(0x5c6941,x-.41+.41*j,h*.55,z+.7,.11,h*.64,.1)
 }
 for(const p of c.cot){const [x,z]=pt(p);post(x,z,2+x%4);end(x,z)}
}
}
})()
