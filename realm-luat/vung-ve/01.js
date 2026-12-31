(atlas,c)=>{
 const d=atlas[1]
 const props=[['coi',78,10,10.5],['quay',32,19,8.1],['gian',14,33,8],['gian',57,46,6],['hang',81,41,8.7],
 ...[[46,40],[53,41],[36,25],[43,23],[51,10],[58,11],[67,25],[72,28],[79,32]].map(([x,z])=>['vuon',x,z,6.6])]
 dungVungB(d,c,props,{
  coi(x,y){
   if(y>.39&&Math.abs(Math.abs(x-.32)-Math.abs(y-.68))<.11)return [.22,.045]
   if(x>.62)return [0,.28]
   return [0,1.55*tronVe(x-.43,.26-.1*y)]
  },
  quay:(x,y)=>[.1*(.5-x),y>.54?.4-.25*y:y<.39?.3:.11],
  gian:(x,y)=>[.13*(.5-x),y>.65?.26:y<.34?.35:.13],
  hang:(x,y)=>[0,1.25*tronVe(x-.5)*(1-y*.52)*(Math.abs(x-.5)<.21&&y<.51?.38:1)],
  vuon:(x,y)=>[.17-y*.31,y<.49?.43:.23],
  cau:(x,y)=>[0,y>.6?.07:.42]
 })
 rungB(d,c,220)
 d.objects=d.objects.filter(o=>!(o.x>70&&o.z>9&&o.z<32)&&!(o.x>21&&o.x<39&&o.z>33))
}
