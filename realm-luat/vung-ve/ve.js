// Coordinates are measured in the reference thumbnail. Widths are world units.
function datVung(d,p,chart,images){
 const [w,h]=chart.size
 const scale=(v,i)=>v*(i%2?50/h:90/w)
 const paths=chart.duong.map(line=>[1.35,...line.map((v,i)=>Math.round(scale(v,i)))])
 const spawn=paths[0].slice(1,3),boss=paths[0].slice(-2)
 const bridges=chart.cau.map(line=>[1.4,...line.map(scale)])
 const distance=(lines,x,y)=>{
  let m=100
  for(const [r,...line] of lines)for(let i=2;i<line.length;i+=2){
   const [a,b,c,e]=line.slice(i-2,i+2),u=c-a,v=e-b
   const t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)))
   m=Math.min(m,Math.hypot(x-a-u*t,y-b-v*t)-r)
  }
  return m
 }
 const data=new Uint8Array(4500)
 for(let k=0;k<data.length;k++){
  const x=k%90,z=k/90|0
  const edge=Math.min(2.6-distance(paths,x,z),distance(bridges,x,z)-.7)
  data[k]=Math.max(0,Math.min(255,128+32*edge))
 }
 const coast={width:90,height:50,data,at:(x,z)=>(data[Math.floor(z)*90+Math.floor(x)]-128)/32}
 // RKExpedition reserves the last five strokes for the boss arena.
 for(let j=-2;j<=2;j++)paths.push([1,boss[0]-2,boss[1]+j,boss[0]+2,boss[1]+j])
 Object.assign(d,p,{spawn,boss,paths,coast,water:[['coast']],objects:[],plants:[],hills:[],occluders:[],expanded:true})
 d.ve=({T,scene,height,loader})=>{
  const props=chart.moc.map(([name,a,b,width])=>{
   const x=scale(a,0)+.5,z=scale(b,1)+.5
   const map=loader.load(images[name],tex=>{
    const h=width*tex.image.height/tex.image.width
    mesh.scale.set(width,h,1)
    mesh.position.set(x,height(x,z)+h/2,z)
   })
   map.colorSpace=T.SRGBColorSpace
   map.magFilter=map.minFilter=T.NearestFilter
   const mesh=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map,alphaTest:.5}))
   scene.add(mesh)
   return {mesh,x,z,width}
  })
  d.capNhat=(px,pz)=>{
   for(const {mesh,x,z,width} of props)
    mesh.visible=z<pz-.15||Math.abs(px-x)>width/2+1.2
  }
 }
}
