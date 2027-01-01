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

// Vân mặt bên dùng một ảnh nhỏ chung, không thêm hình học hay lượt vẽ.
const rkCanhTexCache=new WeakMap()
function rkCanhTex(T){
 if(rkCanhTexCache.has(T))return rkCanhTexCache.get(T)
 const size=32,N=size*2,data=new Uint8Array(N*N*4)
 const hash=(x,y,s)=>{let n=Math.imul(x+17,374761393)^Math.imul(y+31,668265263)^Math.imul(s+7,1274126177);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296}
 const leaves=[]
 for(let y=0;y<8;y++)for(let x=0;x<8;x++)
  leaves.push([x*4+1+hash(x,y,1)*2,y*4+1+hash(x,y,2)*2,hash(x,y,3)])
 for(let kind=0;kind<4;kind++)for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let v=1,green=0
  if(kind===0||kind===1){
   const row=y>>2,shift=(row&1)*4,xx=(x+shift)&31,col=xx>>3,u=xx&7,t=y&3
   v=.80+.16*hash(col,row,kind)
   if(t===0)v=kind===1?.57:.63
   else if(u===0)v=kind===1?.65:.69
   else if(t===1)v=Math.min(1,v+.15)
   if(t===2&&u===5&&hash(col,row,5)>.68)v*=.78
  }else if(kind===2){
   let best=Infinity,dx=0,dy=0,seed=0
   for(const [a,b,k] of leaves){
    const u=((x-a+48)%32)-16,v=((y-b+48)%32)-16,d=u*u*.72+v*v
    if(d<best){best=d;dx=u;dy=v;seed=k}
   }
   v=Math.max(.52,Math.min(1,.88+seed*.13-dy*.046-dx*.022))
   if(best>5)v*=.77
   green=.035
  }
  const X=x+(kind&1)*size,Y=y+(kind>>1)*size,k=(Y*N+X)*4
  data[k]=Math.round(255*Math.min(1,v*(1-green)))
  data[k+1]=Math.round(255*Math.min(1,v*(1+green)))
  data[k+2]=Math.round(255*v);data[k+3]=255
 }
 const tex=new T.DataTexture(data,N,N,T.RGBAFormat)
 tex.magFilter=T.NearestFilter;tex.minFilter=T.NearestFilter
 tex.generateMipmaps=false;tex.needsUpdate=true
 rkCanhTexCache.set(T,tex);return tex
}

// Giữ mặt trước và sau theo tranh. Mặt lộ dùng vân theo đơn vị pixel thật.
function khoiVe(T,image,width,section){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 const w=canvas.width=Math.min(136,Math.ceil(width*19))
 const h=canvas.height=Math.round(w*image.height/image.width)
 ctx.drawImage(image,0,0,w,h)
 const rgba=ctx.getImageData(0,0,w,h).data,s=width/w,cells=[],mats=[],colors=new Map()
 function color(r,g,b){
  const n=(Math.round(r)<<16)|(Math.round(g)<<8)|Math.round(b)
  if(!colors.has(n))colors.set(n,new T.Color(n))
  return colors.get(n)
 }
 for(let i=0;i<w*h;i++){
  const k=i*4
  if(rgba[k+3]<135)continue
  const [center,depth]=section((i%w+.5)/w,1-((i/w|0)+.5)/h)
  const half=Math.max(1,Math.round(depth*w/2)),mid=Math.round(center*w)
  cells[i]={lo:mid-half,hi:mid+half,color:color(rgba[k],rgba[k+1],rgba[k+2])}
 }
 const xyz=[],rgb=[],uv=[],indices=[]
 function face(points,col,shade,kind=3,axis=0){
  const a=xyz.length/3
  for(const [x,y,z] of points){
   xyz.push((x-w/2)*s,y*s,z*s);rgb.push(col.r*shade,col.g*shade,col.b*shade)
   uv.push(axis===1?z:x,axis===2?z:y,kind)
  }
  indices.push(a,a+1,a+2,a,a+2,a+3)
 }
 function material(x,row){
  const index=row*w+x
  if(mats[index])return mats[index]
  const k=(row*w+x)*4,r=rgba[k],g=rgba[k+1],b=rgba[k+2]
  const la=q=>rgba[q+1]>rgba[q]*1.05&&rgba[q+1]>rgba[q+2]*1.12
  // Chất liệu và màu lấy theo cả vùng quanh mép, để hoa hay khe sáng không kéo thành sọc dài.
  const near=[];let xanh=0
  for(let j=Math.max(0,row-9);j<=Math.min(h-1,row+9);j+=2)
   for(let i=Math.max(0,x-8);i<=Math.min(w-1,x+8);i+=2){
    const q=(j*w+i)*4;if(rgba[q+3]<135)continue
    near.push(q);if(la(q))xanh++
   }
  const cay=near.length?xanh>near.length*.4:la(k),kind=cay?2:row<h*.48?1:0
  let R=0,G=0,B=0,n=0
  for(const q of near){if(la(q)!==cay)continue;R+=rgba[q];G+=rgba[q+1];B+=rgba[q+2];n++}
  return mats[index]=[kind,n?color((R/n*5+r*(la(k)===cay?1:0))/(la(k)===cay?6:5),(G/n*5+g*(la(k)===cay?1:0))/(la(k)===cay?6:5),(B/n*5+b*(la(k)===cay?1:0))/(la(k)===cay?6:5)):color(r,g,b)]
 }
 cells.forEach(({lo,hi,color:col},i)=>{
  const x=i%w,row=i/w|0,y=h-1-row
  face([[x,y,hi],[x+1,y,hi],[x+1,y+1,hi],[x,y+1,hi]],col,1)
  face([[x,y,lo],[x,y+1,lo],[x+1,y+1,lo],[x+1,y,lo]],col,.72)
  function side(neighbor,a,b,shade,axis){
   function strip(l,r){
    if(l>=r)return
    const [kind,c]=material(x,row)
    face([[...a,l],[...b,l],[...b,r],[...a,r]],c,shade,kind,axis)
   }
   if(!neighbor)return strip(lo,hi)
   strip(lo,Math.min(hi,neighbor.lo));strip(Math.max(lo,neighbor.hi),hi)
  }
  side(x&&cells[i-1],[x,y+1],[x,y],.72,1)
  side(x<w-1&&cells[i+1],[x+1,y],[x+1,y+1],.84,1)
  side(cells[i-w],[x+1,y+1],[x,y+1],1.08,2)
  side(cells[i+w],[x,y],[x+1,y],.52,2)
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setAttribute('rkCanhUv',new T.Float32BufferAttribute(uv,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:true,fog:false}),tex=rkCanhTex(T)
 mat.onBeforeCompile=shader=>{
  shader.uniforms.rkCanhMap={value:tex}
  shader.vertexShader=shader.vertexShader.replace('#include <common>',
   '#include <common>\nattribute vec3 rkCanhUv; varying vec3 vRkCanhUv;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvRkCanhUv=rkCanhUv;')
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>',
   '#include <common>\nuniform sampler2D rkCanhMap; varying vec3 vRkCanhUv;')
   .replace('#include <color_fragment>','#include <color_fragment>\nif(vRkCanhUv.z<2.5){float k=floor(vRkCanhUv.z+0.5);vec2 cell=vec2(mod(k,2.0),floor(k/2.0));vec2 st=(cell+fract(vRkCanhUv.xy/32.0))/2.0;diffuseColor.rgb*=pow(texture2D(rkCanhMap,st).rgb,vec3(1.7))*1.22;}')
   .replace('#include <opaque_fragment>','outgoingLight = diffuseColor.rgb * .78 + outgoingLight * .42;\n#include <opaque_fragment>')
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
