(atlas,c)=>{
 const d=atlas[4],props=[['cong',50,20,26],['ben',78,31,14],['quay',12,39,10,1.33],['hang',13,21,11,1.24],
 ...[16,24,36,45,66,75,85].map((x,i)=>['nha',x,3+i%2*2,9,1.23]),
 ...[18,24,30,36,64,76,82,88].map(x=>['tuong',x,19-Math.abs(x-50)*.17,6])]
 dungVungB(d,c,props,(t,g)=>{
  const {B,C,O}=g,oak=0x69321a,gold=0xffba39
  if(t==='hang')return hangB(g)
  if(t==='quay'||t==='nha')return nhaB(g,t==='nha'?0xc3411a:0xf0d6aa,t==='quay')
  function wall(x,n,w,depth){
   for(let i=0;i<n;i++)for(let j=0;j<5;j++){
    if(i===n-1&&j%2)continue
    B([0xc8b8a5,0xb09c91,0xdac9b6][(i+j)%3],x+(j-2)*w/5,.35+i*.64,0,w/5-.033,.63,depth+.09*(i%2))
   }
  }
  if(t==='tuong')return wall(0,8,6,1.57)
  if(t==='cong'){
   vomB(g)
   for(let j=-3;j<=3;j++)B(oak,j*.46,5.17,0,.13,1.78,.21)
   B(oak,0,4.74,0,3.6,.17,.26)
   B(0xab9b8a,0,6.69,0,8,.88,1.68)
   for(let j=-3;j<=3;j++)B(0xdec9ad,j,7.33,0,.56,.7,1.72)
   for(const a of [-1,1]){
    const x=a*6.25
    wall(x,11,7.5,5.2)
    B(oak,x,6.66,0,7.77,.44,5.8)
    B(0xe4b685,x,7.7,0,6.9,2.13,4.86)
    B(0x3a2923,x,7.87,2.51,6.7,1.16,.19)
    for(let j=-3;j<=3;j++){
     B(oak,x+j*1.09,7.68,2.72,.22,2.31,.31)
     B(0xb87035,x+j*1.09,6.98,2.96,1,.53,.13)
    }
    maiB(B,x,8.8,0,8.6,6,0xb4290c,2,.31)
    B(0xa50816,x,4.38,2.76,2.14,3.97,.17)
    for(const k of [-1,1]){
     B(gold,x+k,4.38,2.87,.1,4,.07)
     B(gold,x,4.36,2.92,.17,1.62,.1,k*.78)
    }
   }
  }
  if(t==='ben'){
   for(let j=-11;j<=11;j++)B(j%2?0xbf7342:0x9a5229,j*.5,.27,0,.48,.24,3.55)
   for(let j=0;j<10;j++)B(0xaa6239,2,.27,2+j*.43,3,.21,.41)
   for(const x of [-5.4,0,5.4])for(const z of [-1.66,1.66]){
    C(oak,x,.46,z,.42,2.53,.42);C(0xd99c5a,x,1.67,z,.48,.15,.48)
   }
   O(oak,-2,.12,5,6,1.23,2.5)
   for(const j of [-1,0,1])B(0xcd844c,-2+j*1.27,.72,5,.48,.18,1.84)
  }
 })
 rungB(d,c,165)
 d.objects=d.objects.filter(o=>!(Math.abs(o.x-50)<15&&o.z>16&&o.z<49)&&!(Math.abs(o.x-76)<8&&o.z>29)&&!(Math.abs(o.x-13)<8&&o.z>20))
}
