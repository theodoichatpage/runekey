// Khuôn được chèn khi ghép cảnh. Các mặt tranh quay về phía máy.
function sanTap(d,chart){
 const paths=chartLines(chart,1.32)
 const props=[
  ['leu',25,41,11.6,7.3],['dinh',80,7,9,8.2],['bia',58,9,15,7.2],
  ['cau',11.25,19.7,8.1,3.6],
  ...[[34,24],[39,22],[45,26],[52,22],[57,25],[51,30],[40,30]].map(([x,z])=>['moc-nhan',x,z,1.65,2.62]),
  ...[[25,17],[28,30],[41,36],[59,29],[67,16],[73,9],[79,21],[39,13]].map(([x,z])=>['co',x,z,1.9,5.23])
 ]
 const objects=d.objects.filter(o=>o.type==='tree'&&clearance(paths,o.x,o.z)>4&&
  props.every(([,x,z,w])=>Math.abs(o.x-x)>w/2+3||Math.abs(o.z-z)>8))
 Object.assign(d,{paths,objects,spawn:[48,47],boss:[45,24],ground:'82933b',trail:'e8bf82',
  hills:[],expanded:true,occluders:[],water:[['river',10.5,2.8]]})
 d.paint=({scene,T,height,foreground93,put,slab,merge})=>{
  const maps={}
  for(const [name,x,z,w,h] of props){
   const map=maps[name]??=new T.TextureLoader().load('data:image/png;base64,'+chart.png[name])
   map.colorSpace=T.SRGBColorSpace
   map.magFilter=T.NearestFilter
   const geometry=new T.PlaneGeometry(w,h)
   geometry.translate(x,height(x,z)+h/2-(name==='cau'?1.25:.06),z)
   geometry.computeBoundingBox()
   const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({map,alphaTest:.45,side:T.DoubleSide}))
   mesh.userData.foreground93={type:name}
   scene.add(mesh)
   foreground93.push(mesh)
  }
  for(const line of chart.cau.slice(1)){
   const points=deckLine(line)
   for(let i=0;i<points.length-1;i+=2){
    const [x,z]=points[i],[u,v]=points[i+1]
    put(slab,i%4?0xc7ac89:0xead2aa,x,height(x,z)+.025,z,2.65,.075,.61,0,Math.atan2(u-x,v-z))
   }
  }
  merge()
 }
}
