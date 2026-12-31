// Survey coordinates in atlas pixels, routes normalized to percentages.
;(()=>{
const c={"size":[729,352],"hinh":"11.jpg","duong":[[20.9877,95.7386,31.0014,94.6023,42.524,84.0909,39.2318,77.8409,28.6694,76.9886,23.1824,70.4545,31.8244,60.7955,33.059,54.2614,43.0727,56.8182,46.3649,62.7841],[20.9877,95.7386,11.6598,81.5341],[33.059,54.2614,23.1824,48.0114,18.7929,41.7614,28.5322,31.5341,26.4746,26.1364,15.3635,23.5795,6.5844,30.6818],[15.775,23.5795,14.6776,18.75,22.6337,10.7955],[72.9767,53.9773,77.7778,47.4432,79.8354,40.3409,83.2647,29.5455],[79.8354,40.3409,66.3923,32.9545,60.4938,34.375,56.6529,38.9205],[79.8354,40.3409,91.358,38.6364,97.3937,31.25]],"cau":[[46.3649,62.7841,53.4979,63.6364,57.6132,59.9432,65.7064,55.6818,72.9767,53.9773]],"nuoc":[[366,144,420,211,463,272,498,350],[629,161,590,220,492,320]],"moc":{"hang":[86,275],"cong":[318,201],"tuong":[607,94]},"khoi":[["dong",86,270,12,0.25],["vom",316,200,10,0.15],["nhip",431,232,17,0.15,-4],["tuong",608,86,13.4,0.27],["bang",378,198,12,0.21],["bang",623,237,17,0.28],["bang",492,345,14],["vom",433,116,11],["vom",684,110,9],["thong",15,84,11],["thong",85,68,10],["thong",133,48,9],["thong",212,68,8],["thong",259,67,8],["thong",304,88,11],["thong",238,161,8],["thong",16,214,10],["thong",143,312,10],["thong",234,249,9],["thong",317,340,10],["thong",367,343,10],["thong",708,311,11],["thong",100,348,7],["thong",295,121,7]]}
;(globalThis.RKDrawn??={})[11]={
 build(d,lines,dist){
  const [w,h]=c.size,paths=lines(c)
  const rivers=c.nuoc.map(p=>[3.4,...p.map((v,i)=>v*(i%2?50/h:90/w)-.5)])
  const at=(x,z)=>Math.min(dist(rivers,x,z),dist(paths.slice(c.duong.length),x,z)-.48)
  const data=Uint8Array.from({length:4500},(_,i)=>Math.max(0,Math.min(255,128+32*at(i%90+.5,(i/90|0)+.5))))
  Object.assign(d,{chart:c,paths,expanded:true,spawn:[19,47],boss:[74,15],objects:[],occluders:[],hills:[],water:[['coast']],coast:{data,width:90,height:50,at}})
 },
 draw({put,slab,merge}){
  for(const p of c.cau){
   const q=deckLine(p)
   for(let i=1;i<q.length;i++){
    const [a,b]=q[i-1],[x,z]=q[i],yaw=Math.atan2(b-z,x-a)
    const y=.142*(Math.sin(x*.34+z*.07)+Math.cos(z*.54+x*.12)+.46*Math.sin(x*.64-z*.4))
    put(slab,i%3?0xdde8ff:0xc2cbd9,x,y-.17,z,.44,.43,5.73,0,yaw)
    for(const j of [-1,1]){
     const X=x+2.8*j*Math.sin(yaw),Z=z+2.8*j*Math.cos(yaw)
     put(slab,0x7a8094,X,y+.22,Z,.45,.82,.43,0,yaw)
     put(slab,0xffffff,X,y+.65,Z,.45,.11,.46,0,yaw)
     if(i%9===0)put(slab,0x8293ab,X,y+.38,Z,.66,1.41,.71,0,yaw)
    }
   }
   merge()
  }
 }
}
})()