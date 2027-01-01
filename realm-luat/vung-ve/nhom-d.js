// Source anchors in full atlas pixels. Keep the collision survey independent of scenery.
function taoCanhD(atlas,images){
 for(const [id,src] of Object.entries(images)){
  const d=atlas[+id]
  if(!d?.chart?.khoi)continue
  d.ve=({T,scene,height})=>{
   const cache=new Map(),props=[]
   for(const [name,u,v,w,depth=.18,lift=0] of d.chart.khoi){
    const x=u*90/d.chart.size[0],z=v*50/d.chart.size[1]
    const g=new T.Group()
    g.position.set(x,height(x,z)+lift,z)
    scene.add(g)
    props.push({g,x,z,w,depth})
    const key=name+':'+depth
    if(!cache.has(key)){
     const image=new Image()
     cache.set(key,new Promise(resolve=>{
      image.onload=()=>{
       const model=khoiVe(T,image,9,(a,b)=>{
        const r=tronVe(a-.5)*2,t=depth*(.13+r*.87)
        const peak=name==='dau'||name==='su-tu'
        return [(peak?.07:0)*r-.04*b,t*(.46+.54*(1-b))]
       })
       model.geometry.computeBoundingBox()
       resolve(model)
      }
      image.src=src[name]
     }))
    }
    cache.get(key).then(model=>{
     const item=model.clone()
     item.scale.setScalar(w/9)
     item.position.y=-model.geometry.boundingBox.min.y*w/9-w*.025
     item.castShadow=w>6
     g.add(item)
    })
   }
   d.capNhat=(px,pz)=>{
    for(const {g,x,z,w,depth} of props){
     const dz=pz-z,dx=Math.abs(px-x)
     g.children.forEach(m=>m.castShadow=w>6&&dx<14&&dz<17)
     g.visible=dz<28+w*.48&&dz>-6&&dx<18+w*.6&&(dz>w*depth*.45+.45||dx>w*.48+1.2)
    }
   }
  }
 }
}
