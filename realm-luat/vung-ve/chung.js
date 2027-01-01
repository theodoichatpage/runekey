// Đường tính theo phần trăm, khối tính theo ô, gốc tại mặt đất.
function dungVungB(d,c,props,draw){
 const paths=chartLines(c,2.7)
 for(const p of paths.slice(c.duong.length))p[0]=2.45
 const gap=khoangCachB(paths)
 const objects=d.objects.filter(o=>o.type==='tree'&&gap(o.x,o.z)>2&&
  props.every(([,x,z,w])=>Math.abs(o.x-x)>w/2+3||Math.abs(o.z-z)>8))
 Object.assign(d,{paths,objects,gap,spawn:c.spawn,boss:c.boss,ground:c.ground,trail:c.trail,
  hills:[],expanded:true,occluders:[],water:[],props})
 // Cùng trường khoảng cách cho nước trên CPU và vật liệu bờ trong shader.
 if(c.nuoc.length){
  const lines=c.nuoc.map((p,i)=>[c.rong[i],...p.map((v,j)=>v*(j%2?.5:.9)-.5)])
  const at=khoangCachB(lines)
  const width=360,height=200,data=new Uint8Array(width*height)
  for(let i=0;i<data.length;i++)data[i]=Math.max(0,Math.min(255,128+32*at((i%width+.5)/4,((i/width|0)+.5)/4)))
  d.coast={width,height,data,at};d.water=[['coast']]
 }
 d.paint=ctx=>{
  const {put,slab,log,stone,loop,merge,height,T,scene}=ctx
  if(c.day){
   scene.fog.density=.009
   boB(d,ctx)
  }
  const blocks=[]
  const cache=new Map()
  function dat(name,x,z,w,yaw=0,lift=0){
   const group=new T.Group()
   group.name=name
   if(c.cauTreo&&name==="cau")group.scale.y=c.cauTreo[1]
   group.position.set(x,height(x,z)+lift-.08,z)
   group.rotation.y=yaw
   if(name==="da")group.scale.y=.068
   scene.add(group)
   blocks.push({group,x,z,w})
   const key=name+'/'+w
   if(!cache.has(key)){
    const image=new Image()
    image.src=c.png[name]
    cache.set(key,image.decode().then(()=>khoiVe(T,image,w,draw[name])))
   }
   return cache.get(key).then(model=>{
    if(group.parent)group.add(model.clone())
   })
  }
  if(c.khoi){
   const jobs=props.map(([name,x,z,w])=>dat(name,x,z,w))
   for(const [i,name] of (c.nhip||[]).entries()){
    if(c.vien&&name==='da')continue
    const p=c.cau[i],n=p.length
    const a=p[0]*.9,b=p[1]*.5,dx=p[n-2]*.9-a,dz=p[n-1]*.5-b
    if(c.cauTreo&&i===0){
     const [span,scaleY]=c.cauTreo,yaw=Math.atan2(-dz,dx)
     // Hai thành cùng một mẫu, có khe trống ở giữa rộng hơn đường cầu.
     for(const side of [-2.77,2.77]){
      const x=a+dx/2+side*Math.sin(yaw),z=b+dz/2+side*Math.cos(yaw)
      jobs.push(dat(name,x,z,span,yaw,-span*scaleY*.114))
     }
     continue
    }
    const w=Math.hypot(dx,dz)+1
    jobs.push(dat(name,a+dx/2,b+dz/2,w,Math.atan2(-dz,dx),name==="da"?0:-w*.19))
   }
   if(c.vien)jobs.push(vienB(d,c,ctx))
   d.sanSang=Promise.all(jobs)
   d.capNhat=(px,pz)=>{
    for(const {group,x,z,w} of blocks){
     const near=z>pz-(c.nhip?.includes(group.name) ? .024 : .1)*w && z<pz+14+w*.25
     group.visible=!near||Math.abs(px-x)>w*.5+1.6
    }
   }
  }
  const cone=new T.CylinderGeometry(.04,.5,1,8)
  if(!c.khoi)for(const [type,x,z,w,s=1] of props){
   const y=height(x,z)
   const local=geo=>(color,a,b,e,u,v,f,...rot)=>put(geo,color,x+s*a,y+s*b,z+s*e,s*u,s*v,s*f,...rot)
   draw(type,{B:local(slab),C:local(log),O:local(stone),R:local(loop),K:local(cone),w:w/s})
   merge(true,{type,x,z,nhomB:true})
  }
  c.cau.forEach((line,k)=>{
   const stair=k>=(c.cauGo||0),points=deckLine(line)
   if(c.cauTreo&&k===0){
    // Kéo dài ván tới hai cặp trụ, giữ nguyên tim đường và lưới di chuyển.
    const [a,b]=points[0],[u,v]=points.at(-1)
    const len=Math.hypot(u-a,v-b),dx=(u-a)/len,dz=(v-b)/len
    for(let t=.34;t<=(c.cauTreo[0]-len)/2;t+=.34){
     points.unshift([a-t*dx,b-t*dz])
     points.push([u+t*dx,v+t*dz])
    }
   }
   for(let i=0;i<points.length-1;i++){
    const [x,z]=points[i],[u,v]=points[i+1],r=Math.atan2(u-x,v-z),y=height(x,z)
    if(c.daBuoc&&stair){
     if(c.vien)continue
     if(i%3===0)for(let j=-1;j<=1;j++)put(stone,i%2?0xb0a389:0x978d81,x+1.53*j*Math.cos(r),y-.02,z-1.53*j*Math.sin(r),1.91,.52,1.62,0,r)
     continue
    }
    put(slab,stair?(i%2?0xc7ac89:0xead2aa):(i%3?0xaf6937:0xd29049),x,y+.04,z,5.15,.16,.37,0,r)
    if(c.cauDa&&k===0)for(const side of [-2.68,2.68]){
     const a=x+side*Math.cos(r),b=z-side*Math.sin(r)
     put(slab,0xa99883,a,y+.29,b,.47,.87,.41,0,r)
     put(slab,i%3?0xe4d4be:0xc9bba7,a,y+.84,b,.56,.36,.34,0,r)
    }
    if(!stair&&!c.cauTreo)for(const side of [-2.57,2.57]){
     const a=x+side*Math.cos(r),b=z-side*Math.sin(r)
     if(i%5===0||i===points.length-2){
      put(log,0x683b23,a,y+.42,b,.3,1.55,.3)
      put(log,0xe5aa61,a,y+1,b,.33,.12,.33)
     }
     for(const h of [.45,.97])put(slab,0xad783e,a,y+h-.08*Math.sin(i*.63),b,.095,.095,.4,0,r)
    }
   }
   merge(true,{type:'span'})
  })
  cone.dispose()
 }
}
// Từng dải ngói chạy dọc nóc, diềm sáng và đầu hồi nhô lên.
function maiB(B,x,y,z,w,d,col,rise,up=0){
 for(let j=0;j<9;j++){
  const t=j/9,l=w*(1-.24*t)
  for(const a of [-1,1]){
   B(j%2?col:col+0x090604,x,y+rise*t,z+a*d*(1-t)/2,l,.23,d/9+.07)
   for(const side of [-1,1])B(0xdf9652,x+side*l*.49,y+rise*t+up*(1-t),z+a*d*(1-t)/2,.18,.25,d/9+.09)
  }
 }
 B(0x67301c,x,y+rise,z,w*.81,.32,.34)
 B(0xffba68,x,y+rise+.16,z,w*.81,.08,.24)
}
function hangB({O,B},leaf=0x91b832,rock=0x76695b){
 O(0x1d1721,0,1,-1.5,6,6,2.8)
 for(let j=0;j<=12;j++){
  const a=j*Math.PI/12,x=3.6*Math.cos(a),y=4.5*Math.sin(a)
  O(j%2?rock:0x544e50,x,y,.12,2.55,3,4,a)
  for(let k=0;k<4;k++)O(k%2?leaf:0x4c782e,x+.4*k-.6,y+1.1-.08*k,1+.26*k,1.14,.91,.93)
 }
 B(0x90431c,0,.56,1.6,1.84,1.21,1.04)
 for(const x of [-.69,.69])B(0xa49780,x,.59,1.6,.16,1.26,1.13)
 B(0xfbc04d,0,.61,2.14,.39,.34,.12)
}
function nhaB({B,O},roof=0xb6531e,open=false){
 for(const a of [-1,1])for(const b of [-1,1]){
  B(0x69361f,a*2.7,2,b*1.8,.36,4.3,.36)
  B(0x928172,a*2.7,.23,b*1.8,.62,.65,.62)
 }
 if(roof)maiB(B,0,4,0,6.8,4.8,roof,1.95)
 else for(let j=-3;j<=3;j++)B(0x9e542a,j,4,0,.25,.26,4.8)
 for(const a of [-1,1])B(0x7b411d,0,3.81,a*1.8,6.43,.27,.3)
 if(!open){
  B(0xefcea1,0,1.91,0,5.4,3.85,3.6)
  B(0x5b3327,-.58,1.17,1.86,1.34,2.45,.16)
  for(const x of [-2,1.67]){
   B(0x543023,x,2,1.86,1.05,1.57,.13)
   for(const a of [-1,1])B(0xffc064,x+a*.2,2,1.94,.32,1.11,.06)
  }
 }else for(let j=-1;j<=1;j++){
  B(0x9e542a,j*1.65,.61,.54,1.5,1.28,1.42)
  for(const a of [.21,1.17])B(0xdb9246,j*1.65,a,1.27,1.52,.11,.12)
  for(let i=0;i<5;i++)O(j?0xffaa32:0xcd2815,j*1.65+.46*Math.sin(i*3),1.47,.54+.42*Math.cos(i*3),.53,.52,.58)
 }
}
// Lấp khoảng trống quanh lối đi, chừa hành lang nhìn về từng công trình.
function rungB(d,c,n=180){
 let seed=12347+d.zone
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0,count=0;i<1700&&count<n;i++){
  const x=rand()*92-1,z=rand()*51-1,h=3.6+rand()*4.7
  if(d.gap(x,z)<1.6||d.coast?.at(x,z)<.6)continue
  if(d.props.some(([,a,b,w])=>Math.abs(x-a)<w*.51+1.8&&z>b-2&&z<b+12))continue
  if(d.objects.some(o=>Math.hypot(x-o.x,z-o.z)<2.2))continue
  d.objects.push({type:'tree',x,z,height:h,radius:.43,v:0});count++
 }
}
function vomB({B,O},color=0xc8b495){
 for(const a of [-1,1])for(let j=0;j<6;j++)B(j%2?color:0xa08b79,a*2,.35+j*.69,0,1.08,.66,1.47)
 for(let j=0;j<=10;j++){
  const r=j*Math.PI/10
  B(j%2?color:0xe1d1b5,2*Math.cos(r),4+2*Math.sin(r),0,1.1,.64,1.55,r)
 }
}
function coiB({B,C,O,K},tile=0xd9641d){
   for(let i=0;i<9;i++)C(i%2?0xf3dcb0:0xe4c798,0,.45+i*.83,0,6.5-i*.23,.91,6.5-i*.23)
   K(tile,0,8.86,0,6.8,3.5,6.8)
   B(0x672c14,0,1.27,3.12,1.57,2.65,.28)
   for(let j=0;j<4;j++){
    const r=Math.PI*(.25+j/2),a=Math.cos(r),b=Math.sin(r)
    B(0x643219,3*a,7+3*b,3.52,6,.24,.26,r)
    B(0xffeabb,3.7*a,7+3.7*b,3.68,4.6,1.32,.14,r)
    for(const k of [-.7,.7])B(0x70311a,3.7*a-k*b,7+3.7*b+k*a,3.81,4.8,.14,.16,r)
    for(let k=1.4;k<6.2;k+=.76)B(0x743a1b,k*a,7+k*b,3.83,.11,1.49,.13,r)
   }
   O(0xb87830,0,7,3.88,1.25,1.25,1.2)
}
// Tập hợp đoạn một lần để dùng chung khi rải cây và tính bờ nước.
function khoangCachB(paths){
 const lines=[]
 for(const [w,...p] of paths)for(let i=2;i<p.length;i+=2){
  const a=p[i-2]+.5,b=p[i-1]+.5,u=p[i]-p[i-2],v=p[i+1]-p[i-1]
  lines.push({a,b,u,v,w,k:1/(u*u+v*v||1)})
 }
 return (x,z)=>{
  let r=Infinity
  for(const {a,b,u,v,w,k} of lines){
   const X=x-a,Z=z-b,t=Math.max(0,Math.min(1,(X*u+Z*v)*k))
   r=Math.min(r,Math.sqrt((X-t*u)**2+(Z-t*v)**2)-w)
  }
  return r
 }
}
// Đá bờ và bụi thấp chỉ nằm ngoài đường, giữ trống phần chân cầu.
function boB(d,ctx){
 const {put,stone,height,merge}=ctx
 let seed=712+d.zone
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let j=0;j<3900;j++){
  const x=rand()*90,z=rand()*50
  const edge=d.coast.at(x,z),gap=d.gap(x,z)
  if(gap<.46)continue
  const y=height(x,z)
  if(Math.abs(edge)<1.55){
   const r=.38+rand()*1.27
   put(stone,j%2?0x756e73:0x928981,x,y+.08,z,r*1.19,r,r*1.3,0,j)
   if(edge>.25)put(stone,0x638624,x,y+r*.42,z,r,.32,r)
  }else if(edge>0&&gap<3.3&&j%2){
   const r=.4+rand()*.77
   for(let i=-1;i<=1;i++)put(stone,i?0x507812:0x87b124,x+i*.4,y+.22,z,r,r*.76,r*.92,0,j)
   if(j%3===0)for(let i=0;i<8;i++)put(stone,i%2?0xf995b8:0xffecac,x+Math.sin(i*4)*.56,y+r*.57+rand()*.23,z+Math.cos(i*4)*.32,.24,.25,.27)
  }
 }
 merge()
}

// Các mẫu nhỏ dùng chung hình học. Chỉ truyền ma trận vị trí, góc và tỷ lệ.
async function vienB(d,c,ctx){
 const {T,scene,height}=ctx
 const groups={hoa:[],rao:[],thung:[],da:[]}
 const free=(x,z,r)=>x>0&&z>0&&x<90&&z<50&&d.gap(x,z)>r&&d.coast.at(x,z)>r
 const used=[]
 function place(name,x,z,w,r=0){
  const radius=name==='hoa' ? .26 : w*.45
  if(!free(x,z,radius)||used.some(([a,b,s])=>(x-a)**2+(z-b)**2<(radius+s)**2))return false
  used.push([x,z,radius])
  groups[name].push([x,z,w,r])
  return true
 }
 // Các góc cạnh hiên nhà, sân tập và đường lên tháp. Tránh sát mép lối đi.
 for(const [name,x,z,w,r] of c.vien){
  for(let j=0;j<49;j++){
   const a=j*2.4,t=.68*Math.sqrt(j)
   if(place(name,x+t*Math.cos(a),z+t*Math.sin(a),w,r))break
  }
 }
 let seed=321+d.zone
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(const [type,x,z,w] of d.props){
  if(type==='co'||type==='moc-nhan')continue
  for(let j=0;j<42;j++){
   const side=j%2?-1:1,a=x+side*w*(.26+rand()*.44),b=z+w*(rand()*.52-.09)
   if(groups.hoa.length<110)place('hoa',a,b,.75+rand()*.93,rand()-.5)
  }
 }
 for(const [x,z,w] of [...groups.rao,...groups.thung]){
  for(const side of [-1,1])place('hoa',x+side*w*.55,z+.45,1.19)
 }
 // Cả hai nhánh lội theo đúng từng đoạn gấp khúc, không ép dẹt một ảnh cả hàng.
 if(c.daBuoc){
  const p=c.cau.slice(c.cauGo).flatMap((line,i)=>deckLine(line).slice(i?1:0))
  const n=Math.round((p.length-1)*.35/2.44)
  for(let j=0;j<=n;j++){
   const k=Math.round(j*(p.length-1)/n),[x,z]=p[k]
   const [a,b]=p[Math.max(0,k-3)],[u,v]=p[Math.min(k+3,p.length-1)]
   const r=Math.atan2(v-b,u-a)
   for(const side of [-1,1]){
    const dx=1.24*side,shift=.28*side
    const X=x-dx*Math.sin(r)+shift*Math.cos(r),Z=z+dx*Math.cos(r)+shift*Math.sin(r)
    if(groups.da.every(([i,l])=>Math.hypot(X-i,Z-l)>1.86))groups.da.push([X,Z,2.22+rand()*.14,rand()*.38-.19])
   }
  }
 }
 const sections={
  hoa:(x,y)=>[.04*Math.sin(x*12),.08+.31*(1-y)],
  rao:(x,y)=>[0,(Math.abs(x-.5)<.07 || Math.abs(x-.5)>.38) ? .14 : .074],
  thung:(x,y)=>x>.65?[-.06,.29]:[x>.37 ? .085 : 0,.1+1.5*tronVe(x-(x>.37 ? .51 : .2),.18)],
  da:()=>[0,.25]
 }
 await Promise.all(Object.entries(groups).map(async ([name,list])=>{
  if(!list.length)return
  const image=new Image()
  image.src=anhVienB[name] || c.png[name]
  await image.decode()
  const unit={hoa:.92,rao:1.8,thung:1.63,da:1.45}[name]
  const model=khoiVe(T,image,unit,sections[name])
  const mesh=new T.InstancedMesh(model.geometry,model.material,list.length)
  const pivot=new T.Object3D()
  list.forEach(([x,z,w,r=0],i)=>{
   const s=w/unit,isStone=name==='da'
   pivot.position.set(x,height(x,z)-(isStone ? .045 : .05),z)
   pivot.rotation.set(isStone ? -Math.PI/2 : 0,r,0,'YXZ')
   pivot.scale.set(s,s*(isStone ? 1.49 : 1),s)
   // Ảnh đá nhìn xiên: xoay mặt sáng lên trên và đặt tâm tại mẫu trên đường lội.
   if(isStone)pivot.translateY(-.46*w)
   pivot.updateMatrix()
   mesh.setMatrixAt(i,pivot.matrix)
  })
  mesh.name='vien-'+name
  mesh.castShadow=mesh.receiveShadow=true
  scene.add(mesh)
 }))
}
