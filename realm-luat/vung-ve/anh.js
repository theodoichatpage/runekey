// Một mẫu khoiVe cho mỗi ảnh và tiết diện. Cây cùng loại dùng chung hình học.
function cumAnh(T,scene,zone){
 const models=new Map(),props=[]
 scene.userData.vatAnh=props
 function place(name,x,y,z,w,h,section,options={}){
  const {resolution=96,yaw=0,range=48,side=w*.51,front=.6,always=false}=options
  const key=name+':'+resolution
  if(!models.has(key)){
   const image=new Image()
   const model=new Promise((resolve,reject)=>{
    image.onload=()=>{
     const size=resolution/13
     const mesh=khoiVe(T,image,size,section)
     mesh.material.color.setScalar(options.light??.68)
     mesh.name=zone+'/'+name
     resolve({mesh,size,image,ratio:image.height/image.width})
    }
    image.onerror=()=>reject(new Error('Không đọc được '+zone+'/'+name))
   })
   models.set(key,model)
   image.src=anhKhoi[zone+'/'+name]
  }
  const group=new T.Group()
  group.position.set(x,y,z)
  group.rotation.y=yaw
  scene.add(group)
  const vat={group,x,y,z,w,h,range,side,front,always,section,image:null};props.push(vat)
  models.get(key).then(({mesh,size,image,ratio})=>{
   vat.image=image
   const part=mesh.clone()
   part.scale.set(w/size,h/(size*ratio),w/size)
   part.castShadow=false
   group.add(part)
  })
  return group
 }
 function update(px,pz){
  for(const {group,x,z,range,side,front,always} of props){
   const dx=Math.abs(x-px),dz=z-pz
   group.visible=dx<range&&dz>-range&&dz<14&&(always||dz<-front||(dz<5.5&&dx>side+Math.max(0,dz)*.34))
  }
 }
 return {place,update}
}
