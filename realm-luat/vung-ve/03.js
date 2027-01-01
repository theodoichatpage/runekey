(atlas,c)=>{
 const d=atlas[3]={zone:3,title:'Tháp canh',alt:'Trăng lên',sky:'7da6c5',fog:'ffe1ba',style:'autumn',objects:[]}
 const props=[['thap',44,9,8.1],['cong',55,13,9.55],['vom',35,39,7.3],['vom',32,13,6],
 ['gieng',74,10,7.8],['hang',82,29,9.6],['vom',80,10,5]]
 dungVungB(d,c,props,{
  thap(x,y){
   if(y<.22)return [.1,.55]
   if(x<.26)return [0,.07]
   return [0,.09+1.57*tronVe(x-.53,.31)]
  },
  cong:(x,y)=>[0,y>.71?.16:.17+.61*tronVe(Math.abs(x-.5)-.2,.13)],
  gieng:(x,y)=>[0,y>.49?.18:.15+1.28*tronVe(x-.5,.34)],
  cau:(x,y)=>[0,(x<.1 || x>.9) ? .084 : y<.33 ? .052 : .026],
  hang:(x,y)=>[0,1.25*tronVe(x-.5)*(1-y*.52)*(Math.abs(x-.5)<.21&&y<.51?.38:1)],
  vom:(x,y)=>[.07*(.5-x),y>.64?.24:.25+.63*tronVe(Math.abs(x-.5)-.2,.17)]
 })
 d.hills=[[45,10,30,3.1],[45,32,21,1.63],[74,12,16,1.84]]
 rungB(d,c,240)
 d.objects=d.objects.filter(o=>!(o.x<20&&o.z>23&&o.z<43))
}
