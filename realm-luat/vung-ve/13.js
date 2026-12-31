veVung(13,{tyLe:{'pha-le':.82},cau:[0xbb96ed,0xf3d7ff,0xc439ff],nuocVe:'water*vec3(.67,.42,.81)',ground:'827c53',trail:'dfc99c',sky:'442273',fog:'9761bd',khoi:{
 cay:(x,y)=>[0,y<.39?.08+tronVe(x-.5,.115):.1+1.15*tronVe(x-.5)*tronVe(y-.62,.51)],
 'pha-le'(x,y){
  const u=Math.abs(x-.5)
  if(y<.3)return [0,.95*tronVe(u)]
  if(u<.15&&y<.85)return [0,.29-1.6*u-.33*Math.abs(y-.57)]
  return [-.12+u*.35,.12+.08*tronVe(u)]
 },
 cong:(x,y)=>[0,y>.75?.15:.1+1.3*tronVe(Math.abs(x-.5)-.29,.085)],
 den:(x,y)=>[0,y>.68||y<.24?1.15*tronVe(x-.5):.12+tronVe(x-.5,.37)],
 ruong:(x,y)=>[0,y<.6?.55:.25+tronVe(y-.62,.38)]
}})
