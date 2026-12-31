(atlas,c)=>{
 const props=[
  ['leu',25,38,15,1.32],['dinh',80,5,12,1.09],['bia',58,7,20,1.25],
  ...[[34,24],[39,22],[45,26],[52,22],[57,25],[51,30],[40,30]].map(([x,z])=>['moc-nhan',x,z,2.9,1.78]),
  ...[[25,17],[28,30],[40,36],[63,30],[67,16],[70,8],[79,21],[39,13]].map(([x,z])=>['co',x,z,2.4,1.27])
 ]
 dungVungB(atlas[0],c,props,(t,{B,C,O,w})=>{
  const oak=0x743b20,gold=0xfab959,red=0xc62222
  if(t==='moc-nhan'){
   C(0x736050,0,.13,0,1.28,.43,1.28)
   C(0xb1612b,0,1.47,0,.58,2.65,.58)
   C(oak,0,1.98,0,.31,1.9,.31,1.57)
   C(oak,0,1.36,.41,.29,.8,.29,0,0,1.57)
   for(const h of [.48,2.27,2.73])C(gold,0,h,0,.62,.09,.62)
  }else if(t==='co'){
   C(oak,-.56,2.65,0,.19,5.55,.19);C(oak,0,5,0,.17,2,.17,1.57)
   B(red,.22,3.46,0,1.23,3,.09)
   for(const a of [-1,1]){
    B(gold,.22+a*.53,3.46,.06,.055,3,.06)
    B(gold,.22+a*.17,3.53,.07,.18,.86,.08,a*.43)
   }
   for(const a of [-1,1])B(gold,.22+a*.22,3.82,.1,.13,.79,.12,-a*.61)
   O(gold,-.56,5.5,0,.34,.38,.34)
  }else{
   const tent=t==='leu',range=t==='bia',h=range?4.5:tent?4:4.8
   for(const i of tent?[-1,1]:[0]){
    const x=i*2.74,l=tent?5.5:w,z=i*.65
    if(tent){
     const linen=i<0?0xffdfad:0xd41b18
     for(const side of [-1,1])for(let k=0;k<10;k++){
      const u=k/10
      B(k%3===0?(i<0?0xffefd4:0xfb4632):linen,x,h+1.98*(1-u)**2,z+side*u*2.6,l,.18,.43,0,0,side*.88*(1-u))
     }
     for(let k=-4;k<=4;k++)O(linen,x+k*.59,h-.07,z+2.39,.73,.67,.22)
     for(const side of [-1,1])C(oak,x+side*2.54,3,z,.27,6.42,.27)
    }else maiB(B,x,h,z,l,4.6,range?0x795231:0xb7251a,range?1.2:2,.15)
    if(range)for(let j=0;j<36;j++)O(j%2?0x689c20:0x9ac735,x+l*(j/36-.5),h+.23+.22*Math.sin(j),z+2.3,.78,.65,.78)
    for(const a of [-1,1])for(const b of [-1,1]){
     B(oak,x+a*(l/2-.54),h/2,z+b*1.68,.36,h+.28,.36)
     B(0x86765b,x+a*(l/2-.54),.27,z+b*1.68,.73,.74,.73)
    }
    B(oak,x,h-.28,z+1.71,l,.37,.32)
    if(tent)for(let j=-1;j<=1;j++){
     B(0x9d5227,x+j*1.38,.61,z+1,1.29,1.26,1.29)
     for(const a of [.21,1.12])B(gold,x+j*1.38,a,z+1.66,1.32,.085,.07)
     O(i===1?red:gold,x+j*1.38,1.49,z+1,.83,.59,.81)
    }
   }
   if(range)for(let j=-2;j<=2;j++){
    B(oak,j*2.62,2.14,-.27,.21,4.5,.32)
    for(const a of [-1,1])B(0xb9692b,j*2.62+a*.83,1.1,.1,.18,2.36,.19,a*.17)
    B(oak,j*2.62,2,0,.24,4,.33)
    for(let k=0;k<5;k++)C(k%2?red:0xffebbd,j*2.62,2,.23+k*.06,2.1-k*.42,.14,2.1-k*.42,0,0,1.57)
   }
   if(t==='dinh'){
    for(let j=0;j<3;j++)B(0xad6837,0,.09+j*.18,0,8-j*.23,.22,6-j*.84)
    for(const a of [-1,1])for(let j=0;j<3;j++)B(oak,3.36*a,.8+j*.38,0,.21,.2,3.6)
   }
  }
 })
 const d=atlas[0]
 rungB(d,c,235)
 d.objects=d.objects.filter(o=>!(o.x<17&&o.z>16&&o.z<35))
}
