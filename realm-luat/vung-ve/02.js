(atlas,c)=>{
 const props=[['xay',18,15,14,1.35],['hang',13,36,10],['thac',75,7,19],['thac',85,12,6,.38],['thac',69,19,5,.29]]
 dungVungB(atlas[2],c,props,(t,g)=>{
  const {B,O,C,R}=g
  function nuoc(x,y,z,w){
   for(let j=-5;j<=5;j++){
    const u=x+j*w/11
    B([0x80d9fa,0xc9ffff,0x369bcf,0x55c7ec][(j+5)%4],u,y*.5,z+.13*Math.cos(j),w/9,y,.63,0,0,-.1)
    O(0xddffff,u,.27,z+.6*Math.sin(j),w*.36,.74+.26*Math.cos(j),1.76)
   }
  }
  if(t==='xay'){
   nhaB(g,0xc38645)
   for(const z of [1.8,3.21])R(0x743920,3.74,2.04,z,4.3,4.3,4.3)
   C(0x804418,3.74,2.04,2.4,.62,2.4,.62,0,0,1.57)
   for(let j=0;j<16;j++){
    const r=j*Math.PI/8
    B(0xb3743e,3.74+2*Math.cos(r),2.04+2*Math.sin(r),2.5,.38,.17,1.56,r)
    if(j%2===0)B(0x6f3f23,3.74+Math.cos(r),2.04+Math.sin(r),3.2,2,.16,.12,r)
   }
   nuoc(4.7,3.3,3.55,1)
  }else if(t==='hang')hangB(g)
  else{
   for(let j=-5;j<=5;j++){
    const h=8+Math.sin(j*8)
    O(j%2?0x54505a:0x736e71,j*1.6,h*.42,-1,4,h*1.38,5)
    O(0x6e9535,j*1.6,h,-1,3.6,2.1,4.2)
   }
   nuoc(-2.3,8.1,1.5,4.1);nuoc(2.8,7.8,1.6,2.8)
  }
 })
}
