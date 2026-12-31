veVung(17,{cau:[0xb8b8cf,0xffc66a,0x27cfff],nuocVe:'water*vec3(.16,.5,.92)',ground:'789453',trail:'e6d8ba',sky:'20538c',fog:'85c6f4',khoi:{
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
