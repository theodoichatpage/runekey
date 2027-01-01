veVung(14,{cau:[0xae693e,0x613623,0xffad52],nuocVe:'mix(vec3(.068,.14,.1),vec3(.15,1.4,.24),smoothstep(-1.6,1.,ca+wave*.24))',ground:'53404b',trail:'ad8270',sky:'67223d',fog:'e88056',khoi:{
 'dau-rong'(x,y){
  if(y>.7)return [-.12,.08]
  return [0,(y<.24?.32:.64)*tronVe(x-.45,.45)]
 },
 xuong:(x,y)=>[(.55-x)*.32,.09+(.95-x)*.44*tronVe(y-.39,.61)],
 cong:(x,y)=>[0,y>.65?.24:.14+tronVe(Math.abs(x-.5)-.3,.15)],
 hang:(x,y)=>[0,1.3*tronVe(x-.5)*(1-y*.52)*(Math.abs(x-.5)<.23&&y<.52?.45:1)]
},them({T,scene,height,scale}){
 // The neck joins the jaw to the rib cage behind the horns.
 const bone=new T.DodecahedronGeometry(1,0)
 const ivory=new T.MeshLambertMaterial({color:0xffdbaf})
 const x=scale(247,0)+.5,z=scale(52,1)+.5
 for(let i=0;i<14;i++){
  const vertebra=new T.Mesh(bone,ivory)
  const t=i/13
  vertebra.position.set(x+2.6+11*t,height(x,z)+3.4+1.9*t,z-.55+t)
  vertebra.scale.set(.66,1.02+.18*Math.sin(3*t),.87)
  vertebra.rotation.z=-.3
  vertebra.castShadow=true
  scene.add(vertebra)
 }
}})
