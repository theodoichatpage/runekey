/* Cây, cỏ hoa, bóng lá, tia nắng, bụi và phần tan quanh nhân vật. Mã của Codex (ambience.js), chép nguyên. */
function fadeCover(material,hero){
 material.transparent=true
 material.depthWrite=true
 material.onBeforeCompile=shader=>{
  shader.uniforms.uCoverHero=hero
  shader.vertexShader='varying vec3 coverWorld;\n'+shader.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
   vec4 cp=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    cp=instanceMatrix*cp;
   #endif
   coverWorld=(modelMatrix*cp).xyz;`)
  shader.fragmentShader='varying vec3 coverWorld;uniform vec2 uCoverHero;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 focusPoint=vec3(uCoverHero.x,1.25,uCoverHero.y);
   vec3 eyeLine=focusPoint-cameraPosition;
   float along=dot(coverWorld-cameraPosition,eyeLine)/max(dot(eyeLine,eyeLine),0.001);
   vec3 offset=coverWorld-(cameraPosition+along*eyeLine);
   float radius=length(offset*vec3(1.,.72,1.))/max(.16,along);
   float front=(1.-smoothstep(.93,1.,along))*smoothstep(.04,.35,coverWorld.y);
   if(along<.42 && coverWorld.y>.5) discard;
   float maskHero=front*(1.-smoothstep(1.42,1.78,radius));
   if(maskHero>.99) discard;
   diffuseColor.a*=1.-maskHero;`)
 }
}
function dress(C,a,T,hero){
 const z=a.z,forest=z===7||z===9,green=z<=5||forest,ice=z===11||z===15
 const night=[9,10,12,13,14,17].includes(z)
 const tint=ice?0xc9efff:z===7?0x6d998c:z===9?0x455e58:night?0x554473:0xffedc2
 if(forest||ice){C.scene.background.setHex(tint);C.scene.fog.color.setHex(tint)}
 let seed=z+772,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const bank=new Map(),dummy=new T.Object3D(),color=new T.Color()
 function put(kind,x,y,d,w,h,b,c,lean=0){
  if(!bank.has(kind))bank.set(kind,[])
  dummy.position.set(x,y+h/2,d);dummy.rotation.set(0,r()*6.28,lean);dummy.scale.set(w,h,b);dummy.updateMatrix()
  bank.get(kind).push([dummy.matrix.clone(),c])
 }
 const leaf=forest?[0x163932,0x285744,0x407345,0x659447,0x91b25c]:[0x42682e,0x6d923c,0x9cae4c,0xc0c75b]
 const jewel=ice?[0x69cced,0xa5efff,0xe4fcff]:[0x866bc2,0x6c87c4,0xe6acfc]
 const blooms=z===5?[0xff7379,0xfcc75b,0xffefe0]:[0xffdc80,0xfff4cb,0x9d96ed]
 const pick=p=>p[Math.floor(r()*p.length)]
 const road=(x,y)=>a.luoi[y]?.[x]==='.'
 for(let y=2;y<98;y++)for(let x=2;x<178;x++){
  if(road(x,y))continue
  const edge=road(x+1,y)||road(x-1,y)||road(x,y+1)||road(x,y-1)
  const X=x+.5,D=y+.5
  if(forest&&!edge&&r()<.072&&!a.luoi.slice(Math.max(0,y-6),y+4).some(row=>row.slice(Math.max(0,x-3),x+4).includes('.'))){
   const h=4+r()*5
   put(1,X,-.3,D,.58,h,.57,0x443735)
   for(let i=0;i<5;i++){
    const w=(2.5-i*.38)*(.68+r()*.26)
    put(0,X,h*(.29+i*.126),D,w,h*.36,w,leaf[Math.min(i,3)])
   }
   for(let i=0;i<5;i++)put(2,X+r()*2-1,-.3,D+r()*2-1,1+r(),1+r(),1,pick(leaf))
  }
  if(!edge)continue
  if(green&&z!==2&&z!==9){
   if(r()<.69){
    const flower=r()<.24,shade=pick(blooms)
    for(let j=0;j<10;j++){
     let u=X+r()*.76-.38,v=D+r()*.76-.38,h=.19+r()*.62
     put(0,u,-.14,v,.085,h,.075,pick(leaf),r()-.5)
     if(flower&&j%3===0)put(2,u,h-.2,v,.17,.13,.16,shade)
    }
    if(r()<.19)put(2,X,-.28,D,.75,.55+r()*.7,.64,pick(leaf))
   }
  }else if(r()<.16&&![13,16].includes(z)){
   for(let i=0;i<4;i++){
    const h=.4+r()*1.7
    put(1,X+r()*.7-.35,-.85,D+r()*.7-.35,.14,h,.16,ice||night?pick(jewel):z===6?0xf59075:0xe6ac65,r()*.55-.28)
   }
  }
 }
 for(const [kind,arr] of bank){
  const geo=kind===0?new T.ConeGeometry(1,1,7):kind===1?new T.CylinderGeometry(.52,1,1,6):new T.IcosahedronGeometry(.5,0)
  const mesh=new T.InstancedMesh(geo,new T.MeshLambertMaterial({flatShading:true}),arr.length)
  arr.forEach(([mat,c],i)=>{mesh.setMatrixAt(i,mat);mesh.setColorAt(i,color.setHex(c))})
  fadeCover(mesh.material,hero)
  mesh.receiveShadow=true;mesh.castShadow=false;C.vung.add(mesh)
 }
 const time={value:0}
 for(const m of C.vung.children)if(m.name.includes('Terrain')){
  const mat=m.material
  mat.onBeforeCompile=s=>{
   s.uniforms.clockLeaf=time
   s.vertexShader='varying vec3 groundP;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ngroundP=position;')
   s.fragmentShader=`varying vec3 groundP;
    uniform float clockLeaf;
    float hashLeaf(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noiseLeaf(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hashLeaf(i),hashLeaf(i+vec2(1,0)),f.x),mix(hashLeaf(i+vec2(0,1)),hashLeaf(i+1.),f.x),f.y);}
   `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 q=floor(groundP.xz*22.)/22.;
    float k=.54*noiseLeaf(q*.24)+.3*noiseLeaf(q*1.24+clockLeaf*.04)+.16*noiseLeaf(q*4.);
    float sun=smoothstep(.43,.63,k);
    diffuseColor.rgb*=mix(vec3(${forest?'0.25,0.46,0.45':ice?'0.52,0.72,0.87':'0.65,0.72,0.82'}),vec3(${forest?'1.63,1.46,0.78':'1.13,1.08,0.96'}),sun)*(.91+.15*hashLeaf(q));
    ${ice?'if(groundP.y<-.25){float wave=noiseLeaf(q*vec2(.63,4.)+vec2(clockLeaf*.32,clockLeaf*.43));diffuseColor.rgb+=vec3(.16,.61,.77)*smoothstep(.69,.86,wave);}else{vec2 seam=abs(fract(q*vec2(.5,1.)+vec2(.5*mod(floor(q.y),2.),0.))-.5);if(max(seam.x,seam.y)>.485)diffuseColor.rgb*=.81;}':''}
    `)
  }
  mat.needsUpdate=true
 }
 const motes=new T.BufferGeometry(),positions=new Float32Array(450*3)
 for(let j=0;j<positions.length;j+=3){positions[j]=r()*42-21;positions[j+1]=r()*10;positions[j+2]=r()*36-23}
 const attr=new T.BufferAttribute(positions,3);motes.setAttribute('position',attr)
 const dust=new T.Points(motes,new T.PointsMaterial({color:ice?0xffffff:night?0xffbad4:0xffea92,size:.077,transparent:true,opacity:.84,depthWrite:false,blending:T.AdditiveBlending}))
 C.vung.add(dust)
 if(forest||green||ice){
  const cv=document.createElement('canvas');cv.width=128;cv.height=256
  const g=cv.getContext('2d'),grad=g.createLinearGradient(0,0,128,0)
  for(let j=0;j<=32;j++)grad.addColorStop(j/32,'rgba(255,255,255,'+(Math.sin(Math.PI*j/32)**2*(.62+.38*r()))+')')
  g.fillStyle=grad;g.fillRect(0,0,128,256)
  g.globalCompositeOperation='destination-in';const fade=g.createLinearGradient(0,0,0,256)
  fade.addColorStop(0,'transparent');fade.addColorStop(.49,'white');fade.addColorStop(1,'transparent');g.fillStyle=fade;g.fillRect(0,0,128,256)
  const tex=new T.CanvasTexture(cv),geo=new T.PlaneGeometry(1,1)
  const material=new T.MeshBasicMaterial({map:tex,color:ice?0x93ecff:0xffe486,transparent:true,opacity:forest?.045:.03,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending})
  const beams=new T.InstancedMesh(geo,material,340)
  for(let j=0;j<340;j++){
   dummy.position.set(r()*180,6,r()*100);dummy.rotation.set(0,0,-.45);dummy.scale.set(1+r()*5,23,1);dummy.updateMatrix();beams.setMatrixAt(j,dummy.matrix)
  }
  C.vung.add(beams)
 }
 C.drift=()=>{
  let t=performance.now()*.001;time.value=t
  let dx=dust.position.x-CAM.x,dz=dust.position.z-CAM.y
  dust.position.set(CAM.x,0,CAM.y)
  for(let j=0;j<positions.length;j+=3){
   positions[j]=(positions[j]+dx+441+.006)%42-21
   positions[j+2]=(positions[j+2]+dz+383)%36-23
   positions[j+1]=(positions[j+1]+(ice?9.982:.007))%10
  }
  attr.needsUpdate=true
 }
}
