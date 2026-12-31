// Coordinates are measured in the reference thumbnail. Widths are world units.
function datVung(d,p,chart,images){
 const [w,h]=chart.size
 const scale=(v,i)=>v*(i%2?50/h:90/w)
 const paths=chart.duong.map(line=>[2.7,...line.map((v,i)=>Math.round(scale(v,i)))])
 const spawn=paths[0].slice(1,3),boss=paths[0].slice(-2)
 const bridges=chart.cau.map(line=>[2.45,...line.map(scale)])
 const distance=(lines,x,y)=>{
  let m=100
  for(const [r,...line] of lines)for(let i=2;i<line.length;i+=2){
   const [a,b,c,e]=line.slice(i-2,i+2),u=c-a,v=e-b
   const t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)))
   m=Math.min(m,Math.hypot(x-a-u*t,y-b-v*t)-r)
  }
  return m
 }
 const roads=paths.flatMap(([r,...line])=>{
  const parts=[]
  for(let i=2;i<line.length;i+=2){
   const [a,b,c,e]=line.slice(i-2,i+2)
   if(a!==c||b!==e)parts.push([distance(bridges,(a+c)/2,(b+e)/2)<-1.25?2.45:r,a,b,c,e])
  }
  return parts
 })
 const data=new Uint8Array(4500)
 for(let k=0;k<data.length;k++){
  const x=k%90,z=k/90|0
  const edge=Math.min(2.6-distance(roads,x,z),distance(bridges,x,z)-.7)
  data[k]=Math.max(0,Math.min(255,128+32*edge))
 }
 const coast={width:90,height:50,data,at:(x,z)=>(data[Math.floor(z)*90+Math.floor(x)]-128)/32}
 // RKExpedition reserves the last five strokes for the boss arena.
 for(let j=-2;j<=2;j++)roads.push([2.7,boss[0]-2,boss[1]+j,boss[0]+2,boss[1]+j])
 Object.assign(d,p,{spawn,boss,paths:roads,coast,water:[['coast']],objects:[],plants:[],hills:[],occluders:[],expanded:true})
 d.ve=({T,scene,height})=>{
  const props=chart.moc.map(([name,a,b,width])=>{
   const x=scale(a,0)+.5,z=scale(b,1)+.5
   const mesh=new T.Group()
   mesh.position.set(x,height(x,z)-.08,z)
   scene.add(mesh)
   const image=new Image()
   image.onload=()=>mesh.add(p.model?.(T,name,width)||khoiVe(T,image,width,p.khoi[name]))
   image.src=images[name]
   return {mesh,x,z,width}
  })
  d.capNhat=(px,pz)=>{
   for(const {mesh,x,z,width} of props)
    mesh.visible=z+width*.33<pz-.15||Math.abs(px-x)>width/2+1.2
  }
 }
}

// Sample the palette and silhouette once. Each occupied column extends in Z
// according to the cross section of that part of the structure.
function khoiVe(T,image,width,section){
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 const w=c.width=Math.min(96,Math.ceil(width*13)),h=c.height=Math.round(w*image.height/image.width)
 ctx.drawImage(image,0,0,w,h)
 const rgba=ctx.getImageData(0,0,w,h).data
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),w*h)
 const m=new T.Matrix4(),color=new T.Color(),s=width/w
 let count=0
 for(let i=0;i<w*h;i++){
  const k=i*4
  if(rgba[k+3]<135)continue
  const x=(i%w+.5)/w,y=1-((i/w|0)+.5)/h
  const [center,depth]=section(x,y)
  const thick=Math.max(1,Math.round(depth*w))*s
  m.makeScale(s*1.002,s*1.002,thick)
  m.setPosition((x-.5)*width,y*h*s,Math.round(center*w)*s)
  mesh.setMatrixAt(count,m)
  color.setHex((rgba[k]<<16)|(rgba[k+1]<<8)|rgba[k+2])
  mesh.setColorAt(count++,color.multiplyScalar(3.6))
 }
 mesh.count=count
 mesh.castShadow=mesh.receiveShadow=true
 return mesh
}
function tronVe(x,r=.5){return Math.sqrt(Math.max(0,r*r-x*x))}
