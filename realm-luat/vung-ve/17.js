veVung(17,{tyLe:{thap:.72},them:vienThap,cau:[0xb8b8cf,0xffc66a,0x27cfff],nuocVe:'water*vec3(.16,.5,.92)',ground:'789453',trail:'e6d8ba',sky:'20538c',fog:'85c6f4',khoi:{
 thap(x,y){
  const radius=y<.2?.5:y<.61?.327:.29
  const d=tronVe(x-.5,radius)
  return [y<.5&&Math.abs(x-.5)<.14?-.04:0,Math.max(.1,1.75*d)]
 },
 cong:(x,y)=>[0,y>.73?.13:.1+tronVe(Math.abs(x-.5)-.27,.1)],
 hang:(x,y)=>[0,.12+tronVe(x-.5)*(y<.59&&Math.abs(x-.5)<.2?.42:1)]
},model(T,name,w){
 if(name!=='dai')return
 const group=new T.Group()
 function ring(r,y,h,color){
  const mesh=new T.Mesh(new T.CylinderGeometry(r,r,h,32),new T.MeshBasicMaterial({color}))
  mesh.position.y=y-h/2
  mesh.receiveShadow=true
  group.add(mesh)
 }
 for(const [r,y,c] of [[.5,.14,0x434776],[.49,.16,0xe6b969],[.46,.19,0xd7cbd5],[.34,.21,0x937767],[.32,.23,0xdde4ff],[.21,.25,0xffc778],[.18,.27,0x53639f],[.12,.28,0x41daff]])
  ring(w*r,y+.37,y+.82,c)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  const rune=new T.Mesh(new T.BoxGeometry(.43,.045,.43),new T.MeshBasicMaterial({color:0x48bcff}))
  rune.rotation.y=a+Math.PI/4
  rune.position.set(w*.4*Math.sin(a),.59,w*.4*Math.cos(a))
  group.add(rune)
 }
 return group
}})

// The four suspended islands sit in the gaps between the ring and its spokes.
function vienThap({T,scene,height,roads,bridges,distance}){
 const {place,update}=cumAnh(T,scene,'17')
 const sections={
  dao:(x,y)=>[0,.05+tronVe(x-.5)*Math.min(1,y*2)*(.55+tronVe(y-.54,.32))],
  'cot-do':(x,y)=>[0,.09+tronVe(y-.23-.56*x,.16)],
  'tinh-the':(x,y)=>[0,.08+tronVe(x-.5,.4)*(.91-.6*y)],
  hoa:(x,y)=>[0,.08+.38*tronVe(x-.5)*(1-y)],
  'da-rune':(x,y)=>[0,.17+.56*tronVe(x-.5)]
 }
 const occupied=[]
 function add(name,x,z,w,h,lift=0){
  const island=name.startsWith('dao')
  const small=name==='hoa'
  const y=island?lift:height(x,z)-.06
  place(name,x,y,z,w,h,sections[island?'dao':name],{
   resolution:island?88:small?20:42,light:small ? 1.2 : 1,range:island?62:small?21:34,
   front:w*.41+.4,side:w*.6+1,always:small,yaw:Math.sin(x*7+z)*.17
  })
  occupied.push([x,z,w*.45])
 }
 for(const [name,x,z,w,h,lift] of [
  ['dao',34,19,5.1,5.8,1.6],['dao2',60,24,4.8,5.3,1.25],
  ['dao3',26,18,5.4,5.7,2.5],['dao4',74,17,6,6.9,1.5],
  ['dao',36,39,6,6,1.25],['dao3',64,34,5.5,6,1.65],
  ['dao2',29,1,5,5.5,2],['dao4',57,-3,7,7.4,1.4]
 ])add(name,x,z,w,h,lift)

 // Snap roadside accents to the dry shoulder outside the actual walk radius.
 function shoulder(x,z,w){
  if(x<1||x>89||z<1||z>49)return false
  const r=w*.5
  const gap=distance(roads,x-.5,z-.5)
  return gap>r+.18&&gap<2.46&&distance(bridges,x-.5,z-.5)>.65&&
   occupied.every(([a,b,s])=>Math.hypot(a-x,b-z)>s+r+.16)
 }
 const accents=['cot-do','tinh-the','da-rune','tinh-the']
 let i=0
 for(const [x,z] of [[46,42],[59,42],[44,31],[61,32],[28,35],[68,38],[38,26],[54,25],[13,31],[23,40],[70,23],[80,36],[6,21],[14,13],[73,9],[88,22],[22,7],[35,11],[58,10],[39,19],[55,18],[33,46],[66,29],[25,24]]){
  const name=accents[i++%4],w=name==='cot-do'?3.65:2.3
  for(let k=0;k<140;k++){
   const a=x+.5*Math.sqrt(k)*Math.cos(k*2.4),b=z+.5*Math.sqrt(k)*Math.sin(k*2.4)
   if(!shoulder(a,b,w))continue
   add(name,a,b,w,w*(name==='da-rune'?.65:name==='cot-do'?.8:1.2))
   break
  }
 }
 for(const [r,x,z,u,v] of roads.slice(0,-5)){
  const len=Math.hypot(u-x,v-z)
  for(const side of [-1,1])for(let t=.55;t<len;t+=1.19){
   const f=Math.sin(x+v+t*5),d=side*(r+1.32+f*.29),w=1.67+f*.29
   const a=x+.5+((u-x)*t-(v-z)*d)/len,b=z+.5+((v-z)*t+(u-x)*d)/len
   if(shoulder(a,b,w))add('hoa',a,b,w,.58+f*.14)
  }
 }
 return update
}
