veVung(16,{tyLe:{cung:.63,tuong:.86},cau:[0xfffffa,0xf8b641,0x08cfcf],nuocVe:'mix(vec3(.27,.48,.91),vec3(.98,.98,1.),smoothstep(-1.3,.6,ca))',ground:'aec884',trail:'fff0d3',sky:'628edf',fog:'d2eaff',khoi:{
 cung(x,y){
  const u=Math.abs(x-.5)
  if(y<.32)return [.18-.45*y,.27+.8*tronVe(u)]
  if(u<.21)return [0,.19+1.25*tronVe(u,.22)]
  return [-.1,.12+1.4*tronVe(u-.29,.12)]
 },
 tuong:(x,y)=>[0,y<.32?1.32*tronVe(x-.5):.06+tronVe(x-.5,.17)],
 dinh:(x,y)=>[0,(y>.5||y<.23?1.4:.6)*tronVe(x-.5)],
 cot:(x,y)=>[0,y>.72?.14:.055+1.5*tronVe((x+.045)%.22-.11,.06)]
}})
