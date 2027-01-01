veVung(13,{them:vienVuc,tyLe:{'pha-le':.82},cau:[0xbb96ed,0xf3d7ff,0xc439ff],nuocVe:'water*vec3(.67,.42,.81)',ground:'827c53',trail:'dfc99c',sky:'442273',fog:'9761bd',khoi:{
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

function vienVuc({T,scene,height,roads,bridges,distance}){
 const {place,update}=cumAnh(T,scene,'13')
 const sections={
  dao:(x,y)=>[0,.07+tronVe(x-.5)*Math.min(1,y*2.4)*(y>.62?.35:1.22)],
  'da-noi':(x,y)=>[0,.08+tronVe(x-.5)*Math.min(1,y*1.5)],
  'da-vun':(x,y)=>[0,.07+.16*tronVe(y-.5)],
  'anh-dao':(x,y)=>[0,y<.42?.09+tronVe(x-.5,.1):.12+tronVe(x-.5)*tronVe(y-.68,.38)],
  'tan-tich':(x,y)=>[0,y>.72?.14:.09+tronVe(Math.abs(x-.5)-.26,.12)],
  'thach-anh':(x,y)=>[0,.06+tronVe(x-.5)*(.78-.57*y)],
  hoa:(x,y)=>[0,.13+tronVe(x-.5)*.27],
  cot:(x,y)=>[0,.08+tronVe(x-.5,y<.19?.46:.31)]
 }
 const occupied=[]
 function add(name,x,z,w,h,lift){
  const low=name==='hoa',small=low||w<1.8
  place(name,x,lift??(height(x,z)-.05),z,w,h,sections[name],{
   resolution:small?22:w<4?44:88,light:name==='thach-anh'?1.12:.94,
   yaw:.18*Math.cos(x+z),front:w*.43+.4,side:w*.58+1,always:low,range:small?24:55
  })
  occupied.push([x,z,w*.46])
 }
 // Broken fragments in the central void and beyond the outside bank.
 for(const [x,z,w,lift] of [[29,29,5.8,1.4],[49,-1,6,2.4],[86,2,5.3,1.6],[65,43,4.4,1.3],[1,15,4.6,2.1]])
  add('dao',x,z,w,w*1.25,lift)
 for(const [x,z,w,lift] of [[24,31,2,2],[37,24,2.4,1.4],[39,32,1.7,3.7],[48,27,3,2],[54,25,2.1,3.9],[59,19,1.6,1.4],[61,23,2.3,2.5],[74,45,2.2,2],[4,5,1.5,4],[40,3,2,2.5],[88,32,2,1.6]]){
  add('da-noi',x,z,w,w*1.24,lift)
  add('da-vun',x+1.85,z-.9,w*1.28,w,lift+1.32)
 }
 // Find a clear patch beyond the walkable edge, including the boss arena.
 function clear(x,z,w){
  const gap=distance(roads,x-.5,z-.5)
  return gap>w*.5+.12&&gap<2.55&&distance(bridges,x-.5,z-.5)>.8&&
   occupied.every(([a,b,r])=>Math.hypot(a-x,b-z)>r+w*.48)
 }
 function verge(name,x,z,w,h){
  for(let i=0;i<130;i++){
   const a=x+.43*Math.sqrt(i)*Math.cos(i*2.4),b=z+.43*Math.sqrt(i)*Math.sin(i*2.4)
   if(clear(a,b,w)){add(name,a,b,w,h);break}
  }
 }
 for(const [x,z] of [[5,27],[10,12],[21,8],[22,30],[36,9],[79,9],[87,25],[66,35]])
  verge('anh-dao',x,z,4.45,4.3)
 for(const [x,z] of [[18,27],[33,39],[56,32],[84,27],[41,10]])
  verge('tan-tich',x,z,4.2,4.1)
 for(const [x,z] of [[9,35],[24,42],[37,40],[53,31],[58,40],[71,34],[76,12],[84,19],[60,13],[29,12],[16,23],[5,32]])
  verge('cot',x,z,1.55,2.45)
 for(const [r,x,z,u,v] of roads.slice(0,-5)){
  const len=Math.hypot(u-x,v-z)
  for(const sign of [-1,1])for(let t=.6;t<len;t+=1.32){
   const f=Math.sin(x*3+z+t*5+sign),d=sign*(r+1.35+.36*f)
   const a=x+.5+((u-x)*t-(v-z)*d)/len,b=z+.5+((v-z)*t+(u-x)*d)/len
   const w=1.42+.35*f
   if(clear(a,b,w)){
    if(f>.65)add('thach-anh',a,b,w,1.4+f*.71)
    else add('hoa',a,b,w,.53+.12*f)
   }
  }
 }
 return update
}
