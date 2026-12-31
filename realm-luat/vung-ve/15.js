veVung(15,{tyLe:{cung:.72},cau:[0xf8f9ff,0xfbbc55,0x31dfff],nuocVe:'water*vec3(.35,1.8,2.2)',ground:'98caef',trail:'fff5db',sky:'3676c2',fog:'a5dfff',khoi:{
 cung(x,y){
  const u=Math.abs(x-.5)
  if(y<.28)return [.21-y*.48,.18+tronVe(u,.25)]
  if(u>.3)return [-.05,.08]
  return [0,.12+tronVe(u,.3)*.6+tronVe((u+.05)%.1-.05,.05)]
 },
 tuong:(x,y)=>[0,y<.25?.75*tronVe(x-.5):.08+tronVe(x-.5,.22)],
 dinh:(x,y)=>[0,(y>.58||y<.26?1.45:.66)*tronVe(x-.5)],
 hang:(x,y)=>[0,.16+tronVe(x-.5)*(y<.55&&Math.abs(x-.5)<.18?.3:1)]
}})
