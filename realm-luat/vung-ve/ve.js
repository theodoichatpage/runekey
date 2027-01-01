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
// Giữ tiết diện và mặt trước/sau. Mặt lộ ra theo chiều sâu lấy màu từ
// những vùng tương đồng của ảnh, với nhịp ngói, gạch hoặc cụm lá theo pixel.
function khoiVe(T,image,width,section){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 const w=canvas.width=Math.min(136,Math.ceil(width*19))
 const h=canvas.height=Math.round(w*image.height/image.width)
 ctx.drawImage(image,0,0,w,h)
 const rgba=ctx.getImageData(0,0,w,h).data,s=width/w,cells=[]
 const colors=new Map()
 function colorAt(k){
  const n=(rgba[k]<<16)|(rgba[k+1]<<8)|rgba[k+2]
  if(!colors.has(n))colors.set(n,new T.Color(n))
  return colors.get(n)
 }
 for(let i=0;i<w*h;i++){
  const k=i*4
  if(rgba[k+3]<135)continue
  const [center,depth]=section((i%w+.5)/w,1-((i/w|0)+.5)/h)
  const half=Math.max(1,Math.round(depth*w/2)),mid=Math.round(center*w)
  cells[i]={lo:mid-half,hi:mid+half,color:colorAt(k)}
 }
 const xyz=[],rgb=[],indices=[]
 function face(points,col,shade){
  const a=xyz.length/3
  for(const [x,y,z] of points){
   xyz.push((x-w/2)*s,y*s,z*s)
   rgb.push(col.r*shade,col.g*shade,col.b*shade)
  }
  indices.push(a,a+1,a+2,a,a+2,a+3)
 }
 function surface(x,row,depth,dir,base){
  // Lấy mẫu vào phía trong ảnh. Chỉ nhận màu cùng chất liệu với mép.
  const d=Math.max(0,Math.floor(depth))
  const sx=dir===0?x+((d>>2)&1):x+dir*(d+1)
  const sy=dir===0?row+d+1:row
  if(sx>=0&&sx<w&&sy>=0&&sy<h){
   const k=4*(sy*w+sx),q=4*(row*w+x)
   const delta=Math.abs(rgba[k]-rgba[q])+Math.abs(rgba[k+1]-rgba[q+1])+Math.abs(rgba[k+2]-rgba[q+2])
   if(rgba[k+3]>=135&&delta<100)return colorAt(k)
  }
  return base
 }
 cells.forEach(({lo,hi,color},i)=>{
  const x=i%w,row=i/w|0,y=h-1-row
  face([[x,y,hi],[x+1,y,hi],[x+1,y+1,hi],[x,y+1,hi]],color,1)
  face([[x,y,lo],[x,y+1,lo],[x+1,y+1,lo],[x+1,y,lo]],color,.72)
  function side(neighbor,a,b,shade,dir){
   function strip(l,r){
    if(l>=r)return
    // Mỗi dải rộng hai pixel, không thêm vật thể hay lượt vẽ.
    for(let z=l;z<r;z+=2){
     const end=Math.min(r,z+2),d=hi-(z+end)/2
     const col=surface(x,row,d,dir,color)
     const q=4*i,green=rgba[q+1]>rgba[q]*1.05&&rgba[q+1]>rgba[q+2]*1.12
     const u=Math.floor(d),v=dir===0?u:y
     const joint=dir===0?(u%5===0||(x+((u/5|0)&1)*3)%7===0):
      (v%5===0||(u+((v/5|0)&1)*3)%7===0)
     const grain=(((x*13+row*7+u*19)^(u>>1))&7)
     const course=dir===0?(u/5|0):(v/5|0)
     const brick=dir===0?((x+((course&1)*3))/7|0):((u+((course&1)*3))/7|0)
     const tile=((brick*17+course*29)^(brick*7+course*11))&7
     const tint=green?(grain===0?.79:grain===3?1.10:1):
      joint?.72:.88+tile*.035+(grain===0?.04:0)
     face([[...a,z],[...b,z],[...b,end],[...a,end]],col,shade*tint)
    }
   }
   if(!neighbor)return strip(lo,hi)
   strip(lo,Math.min(hi,neighbor.lo))
   strip(Math.max(lo,neighbor.hi),hi)
  }
  side(x&&cells[i-1],[x,y+1],[x,y],.72,1)
  side(x<w-1&&cells[i+1],[x+1,y],[x+1,y+1],.84,-1)
  side(cells[i-w],[x+1,y+1],[x,y+1],1.08,0)
  side(cells[i+w],[x,y],[x+1,y],.52,0)
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setIndex(indices);geo.computeVertexNormals()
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
