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
 d.ve=({T,scene,height,put,slab,merge})=>{
  const capNhatCanh=p.them?.({T,scene,height,scale,roads,bridges,distance})
  if(d.cau)cauVe(d,bridges,height,put,slab,merge)
  const props=chart.moc.map(([name,a,b,width])=>{
   const x=scale(a,0)+.5,z=scale(b,1)+.5
   const mesh=new T.Group()
   mesh.scale.y=p.tyLe?.[name]||1
   mesh.position.set(x,height(x,z)-.08,z)
   scene.add(mesh)
   const image=new Image()
   image.onload=()=>mesh.add(p.model?.(T,name,width)||khoiVe(T,image,width,p.khoi[name]))
   image.src=images[name]
   return {mesh,x,z,width,name}
  })
  d.capNhat=(px,pz)=>{
   capNhatCanh?.(px,pz)
   for(const {mesh,x,z,width,name} of props)
    mesh.visible=name==="dai"||z+width*.33<pz-.15||Math.abs(px-x)>width/2+1.2
  }
 }
}

// Sample the palette and silhouette once. Each occupied column extends in Z
// according to the cross section of that part of the structure.
function khoiVe(T,image,width,section){
 const c=document.createElement('canvas'),ctx=c.getContext('2d')
 const w=c.width=Math.min(136,Math.ceil(width*19)),h=c.height=Math.round(w*image.height/image.width)
 ctx.drawImage(image,0,0,w,h)
 const rgba=ctx.getImageData(0,0,w,h).data
 const cells=[],s=width/w
 for(let i=0;i<w*h;i++){
  const k=i*4
  if(rgba[k+3]<135)continue
  const [center,depth]=section((i%w+.5)/w,1-((i/w|0)+.5)/h)
  const half=Math.max(1,Math.round(depth*w/2)),mid=Math.round(center*w)
  const color=new T.Color((rgba[k]<<16)|(rgba[k+1]<<8)|rgba[k+2])
  cells[i]={lo:mid-half,hi:mid+half,color}
 }
 // Build only the exterior faces, including steps around openings and cornices.
 const xyz=[],rgb=[],indices=[]
 function face(points,col,shade){
  const a=xyz.length/3
  for(const [x,y,z] of points){
   xyz.push((x-w/2)*s,y*s,z*s)
   rgb.push(col.r*shade,col.g*shade,col.b*shade)
  }
  indices.push(a,a+1,a+2,a,a+2,a+3)
 }
 cells.forEach(({lo,hi,color},i)=>{
  const x=i%w,y=h-1-(i/w|0)
  face([[x,y,hi],[x+1,y,hi],[x+1,y+1,hi],[x,y+1,hi]],color,1)
  face([[x,y,lo],[x,y+1,lo],[x+1,y+1,lo],[x+1,y,lo]],color,.72)
  function side(neighbor,a,b,shade){
   function strip(l,r){
    if(l<r)face([[...a,l],[...b,l],[...b,r],[...a,r]],color,shade)
   }
   if(!neighbor)return strip(lo,hi)
   strip(lo,Math.min(hi,neighbor.lo))
   strip(Math.max(lo,neighbor.hi),hi)
  }
  side(x&&cells[i-1],[x,y+1],[x,y],.72)
  side(x<w-1&&cells[i+1],[x+1,y],[x+1,y+1],.84)
  side(cells[i-w],[x+1,y+1],[x,y+1],1.08)
  side(cells[i+w],[x,y],[x+1,y],.52)
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setIndex(indices)
 geo.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:true,fog:false})
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
   'outgoingLight = diffuseColor.rgb * .78 + outgoingLight * .42;\n#include <opaque_fragment>')
 }
 const mesh=new T.Mesh(geo,mat)
 mesh.castShadow=mesh.receiveShadow=true
 return mesh
}
function tronVe(x,r=.5){return Math.sqrt(Math.max(0,r*r-x*x))}

function cauVe(d,bridges,height,put,slab,merge){
 const [tile,trim,gem]=d.cau
 for(const [radius,...line] of bridges)for(let i=2;i<line.length;i+=2){
  const [a,b,c,e]=line.slice(i-2,i+2),len=Math.hypot(c-a,e-b)
  if(!len)continue
  const n=Math.ceil(len/.64),step=len/n,u=(c-a)/len,v=(e-b)/len,yaw=Math.atan2(-v,u)
  for(let j=0;j<=n;j++){
   const x=a+.5+j*step*u,z=b+.5+j*step*v,y=height(x,z)
   function box(color,offset,level,length,h,width,turn=0){
    put(slab,color,x-v*offset,y+level,z+u*offset,length,h,width,0,yaw+turn)
   }
   box(tile,0,.025,step+.08,.24,2*radius+.64)
   for(const sign of [-1,1]){
    const side=sign*(radius+.24)
    box(trim,side,.27,step+.1,.21,.32)
    box(tile,side,.59,step+.1,.12,.26)
    if(j%4===0){
     box(tile,side,.49,.4,.92,.4)
     box(trim,side,.95,.51,.12,.51)
     box(gem,side,1.06,.29,.12,.29,Math.PI/4)
    }
    if(d.zone!==14)box(trim,sign*(radius-.34),.156,step+.06,.04,.085)
   }
   if(d.zone===16)box(gem,0,.158,step+.06,.045,1.45)
   if(d.zone!==14&&j%5===2){
    box(trim,0,.19,1.15,.05,1.15,Math.PI/4)
    box(gem,0,.23,.95,.04,.95,Math.PI/4)
    box(0xffffff,0,.26,.46,.035,.46,Math.PI/4)
   }
  }
 }
 merge(true,{type:'span'})
}
