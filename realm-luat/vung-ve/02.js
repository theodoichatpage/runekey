(atlas,c)=>{
 const d=atlas[2]
 const props=[['xay',19,15,9.65],['hang',13,36,9.1],['thac',75,7,14],['thac',85,12,6],['thac',69,19,4.55]]
 dungVungB(d,c,props,{
  xay(x,y){
   if(y>.56)return [-.025,.53*(1-y)+.17]
   if(x>.55)return [.14,.12+.63*tronVe(x-.72,.21)]
   return [0,.39]
  },
  hang:(x,y)=>[0,1.27*tronVe(x-.5)*(1-y*.52)*(Math.abs(x-.5)<.22&&y<.51?.36:1)],
  thac:(x,y)=>[.09*(1-y),.24+.37*tronVe(x-.5)],
  cau:(x,y)=>[0,y>.63?.075:.49],
  'cau-nho':(x,y)=>[(x-.5)*.18,y>.64?.09:.4],
  da:(x,y)=>[.4-y,.18]
 })
 rungB(d,c,265)
 d.objects=d.objects.filter(o=>!(o.x>60&&o.x<85&&o.z<28)&&!(o.x>39&&o.x<56&&o.z>23&&o.z<34))
}
