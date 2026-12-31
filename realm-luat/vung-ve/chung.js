// Coordonnées des routes en %, volumes en cases, origine au sol.
function dungVungB(d,c,props,draw){
 const paths=chartLines(c,2.7)
 for(const p of paths.slice(c.duong.length))p[0]=2.45
 const objects=d.objects.filter(o=>o.type==='tree'&&clearance(paths,o.x,o.z)>2&&
  props.every(([,x,z,w])=>Math.abs(o.x-x)>w/2+3||Math.abs(o.z-z)>8))
 Object.assign(d,{paths,objects,spawn:c.spawn,boss:c.boss,ground:c.ground,trail:c.trail,
  hills:[],expanded:true,occluders:[],water:[],props})
 // Cùng trường khoảng cách cho nước trên CPU và vật liệu bờ trong shader.
 if(c.nuoc.length){
  const lines=c.nuoc.map((p,i)=>[c.rong[i],...p.map((v,j)=>v*(j%2?.5:.9)-.5)])
  const at=(x,z)=>clearance(lines,x,z)
  const width=360,height=200,data=new Uint8Array(width*height)
  for(let i=0;i<data.length;i++)data[i]=Math.max(0,Math.min(255,128+32*at((i%width+.5)/4,((i/width|0)+.5)/4)))
  d.coast={width,height,data,at};d.water=[['coast']]
 }
 d.paint=({put,slab,log,stone,loop,merge,height,T})=>{
  const cone=new T.CylinderGeometry(.04,.5,1,8)
  for(const [type,x,z,w,s=1] of props){
   const y=height(x,z)
   const local=geo=>(color,a,b,e,u,v,f,...rot)=>put(geo,color,x+s*a,y+s*b,z+s*e,s*u,s*v,s*f,...rot)
   draw(type,{B:local(slab),C:local(log),O:local(stone),R:local(loop),K:local(cone),w:w/s})
   merge(true,{type,x,z})
  }
  c.cau.forEach((line,k)=>{
   const stair=k>=(c.cauGo||0),points=deckLine(line)
   for(let i=0;i<points.length-1;i++){
    const [x,z]=points[i],[u,v]=points[i+1],r=Math.atan2(u-x,v-z),y=height(x,z)
    put(slab,stair?(i%2?0xc7ac89:0xead2aa):(i%3?0xaf6937:0xd29049),x,y+.04,z,5.15,.16,.37,0,r)
    if(!stair)for(const side of [-2.57,2.57]){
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
