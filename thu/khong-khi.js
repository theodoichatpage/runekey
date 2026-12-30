/* Từ canopy.js của Codex (Claude chép, bỏ cỏ hoa tĩnh vì mat-dat.js đã vẽ cỏ hoa động) */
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
// nhiễu dựng sẵn 256×256, thay bốn phép băm mỗi lần tra (GPU yếu chạy nhanh hơn nhiều)
const NHIEU={value:(()=>{const D=new Uint8Array(65536*4);let h=9781;for(let i=0;i<D.length;i++){h=Math.imul(h^h>>>15,0x2c1b3c6d)+0x9e3779b9|0;D[i]=(h>>>11)&255}const t=new THREE.DataTexture(D,256,256);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t})()}
const rkNoise=`
uniform float rkT;
varying vec3 rkP;
varying vec3 rkN;
float rh(vec2 p){
 vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);
}
uniform sampler2D uNhieu;float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(uNhieu,(i+f+.5)/256.).r;}
`
function detail(mat,time,z,mode){
 const water=[2,6,9,12,14].includes(z),wood=z===7||z===9,night=[9,10,12,13,14,17].includes(z)
 const prior=mat.onBeforeCompile
 mat.customProgramCacheKey=()=>'rk'+z+mode
 mat.onBeforeCompile=function(s,...args){
 prior.call(this,s,...args)
 s.uniforms.rkT=time;s.uniforms.uNhieu=NHIEU
 s.vertexShader=(mode==='crown'?'attribute float aLa;varying float vLa;\n':'')+'uniform float rkT;varying vec3 rkP; varying vec3 rkN;\n'+s.vertexShader.replace('#include <project_vertex>',`
 ${mode==='crown'?'vLa=aLa;':''}vec4 rp=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 rp=instanceMatrix*rp;
 #endif
 rkP=(modelMatrix*rp).xyz;rkN=normal;
 float gust=sin(dot(rkP.xz,vec2(.58,.29))-rkT*1.8)+.42*sin(rkP.x*1.15+rkT*3.1);
 ${mode==='grass'?'transformed.x+=gust*.23*pow(clamp(position.y,0.,1.),2.);':mode==='crown'?'transformed.x+=gust*.045+.02*sin(rkT*5.+aLa*40.+rkP.x*3.)*step(.01,aLa);':mode==='plant'?'if(color.g>color.r*1.09&&color.g>color.b*1.1)transformed.x+=gust*.017*clamp(position.y,0.,5.);':''}
 #include <project_vertex>`)
 if(mode==='crown')s.fragmentShader='varying float vLa;\n'+s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
 s.fragmentShader=rkNoise+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 pp=floor(rkP.xz*26.)/26.;
 float cloud=rn(pp*.085-vec2(.039,.017)*rkT);
 float dap=rn(pp*.57+sin(rkT*1.3)*.06)+.38*rn(pp*2.3+.09*cos(rkT));
 float ray=smoothstep(.32,.72,cloud*.65+dap*.29);
 diffuseColor.rgb*=mix(vec3(${wood?'0.34,0.56,0.63':night?'.67,.72,.86':'.63,.76,.88'}),vec3(${wood?'1.56,1.38,.86':'1.19,1.12,.99'}),ray);
 ${mode==='wall'||mode==='town'?`
 if(abs(rkN.y)<.15&&rkP.y>.24){
 vec2 wall=vec2(abs(rkN.z)>.7?rkP.x:rkP.z,rkP.y);
 vec2 st=wall*vec2(.91,2.3);st.x+=.5*mod(floor(st.y),2.);
 vec2 edge=abs(fract(st)-.5);
 float mortar=smoothstep(.44,.49,max(edge.x,edge.y));
 float stain=rn(wall*vec2(4.,.7));
 diffuseColor.rgb*=(.88+.16*rh(floor(st))+.1*stain-.18*mortar)*mix(.66,1.,smoothstep(.18,1.6,rkP.y+stain*.38));
 }`:''}
 ${mode==='floor'||mode==='town'?`
 float grit=rh(floor(pp*24.));diffuseColor.rgb*=.9+.12*grit+.12*rn(pp*4.);
 ${z===8||z===6?'diffuseColor.rgb*=.96+.075*sin(pp.y*10.+rn(pp*.52)*6.+pp.x*1.7);':''}
 ${[0,3,4,12,15,16,17].includes(z)?`vec2 tile=pp*vec2(.79,1.42);tile.x+=.5*mod(floor(tile.y),2.);
 vec2 distTile=abs(fract(tile)-.5);if(rkP.y>-.04)diffuseColor.rgb*=.94+.12*rh(floor(tile))-.17*smoothstep(.445,.495,max(distTile.x,distTile.y));`:''}
 ${z===13?`if(rkP.y>-.04&&rkP.y<.012){vec2 o=pp*.5;vec2 oi=floor(o),of=abs(fract(o)-.5);float me=max(of.x,of.y),cheo=of.x+of.y;diffuseColor.rgb*=.78+.4*rh(oi)+.35*(rn(pp*.7)-.5);diffuseColor.rgb*=1.-.45*smoothstep(.455,.485,me);diffuseColor.rgb+=vec3(.1,.55,.75)*smoothstep(.03,.0,abs(cheo-.42))*step(.62,rh(oi+7.))*(.45+.35*sin(rkT*1.4+rh(oi)*20.));diffuseColor.rgb+=vec3(.5,.45,.9)*smoothstep(.03,.0,abs(rn(pp*.55+30.)-.5))*.16;}`:''}
 ${z===11||z===15?'diffuseColor.rgb+=vec3(.68,.93,1.)*step(.986,grit)*pow(max(0.,sin(rkT*2.+pp.x*5.+pp.y*9.)),8.);':''}
 ${water||mode==='town'?`if(${mode==='town'?'diffuseColor.g>diffuseColor.r*1.6&&diffuseColor.b>diffuseColor.r*1.6':'rkP.y<-.69'}&&abs(rkN.y)>.75){
 vec2 flow=pp*vec2(.84,3.4)+vec2(-.51,.33)*rkT;
 float swell=rn(flow+rn(pp*.62-rkT*.17)*2.);
 float glint=smoothstep(.72,.886,swell)*smoothstep(.33,.68,rn(pp*1.4+rkT*.25));
 diffuseColor.rgb=diffuseColor.rgb*(.55+.75*swell)+vec3(${z===14?'1.,.19,.015':z===9?'.34,.65,.32':'.42,.85,1.'})*(.075*swell+glint*.8);
 }`:''}`:''}
 ${mode==='crown'||mode==='plant'?`${mode==='crown'?`diffuseColor.rgb*=vLa<.01?vec3(.42,.56,.62):mix(vec3(.74,.86,.86),vec3(1.5,1.38,.95),clamp(vLa*.62+rkN.y*.5-.02,0.,1.));`:''}if(${mode==='crown'?'false':[3,11,15].includes(z)?'max(diffuseColor.r,diffuseColor.g)>.02&&rkP.y>.6&&diffuseColor.b>diffuseColor.r*1.05||diffuseColor.g>diffuseColor.r*1.12':'diffuseColor.g>diffuseColor.r*1.12&&diffuseColor.g>diffuseColor.b*1.02'}){vec3 lp=floor(rkP*18.)/18.;vec2 lq=vec2(lp.x+lp.z*.55,lp.y*1.1-lp.z*.5);float la=rh(floor(lq*vec2(6.,7.)));float cum=rn(lq*2.6);float tang=floor((la*.5+cum*.75)*4.)/4.;diffuseColor.rgb*=mix(vec3(.52,.7,.78),vec3(1.42,1.3,.92),tang);diffuseColor.rgb+=vec3(.12,.13,.03)*step(.9,la)*step(.5,cum);}`:''}
 ${mode==='wood'?'diffuseColor.rgb*=.7+.45*rn(vec2(atan(rkN.z,rkN.x)*5.,rkP.y*1.6))+.12*rh(floor(rkP.xy*14.));':''}
 ${mode==='grass'?'diffuseColor.rgb*=mix(vec3(.34,.46,.42),vec3(1.4,1.28,.96),smoothstep(-.12,.42,rkP.y));':''}
 `)
 }
 mat.needsUpdate=true
}
function townSurface(G,C,T){
 const time={value:0},focus={value:new T.Vector2()}
 for(const m of G.children){
 m.material=m.material.clone()
 if(m.name.includes('cay')||m.name.startsWith('05'))fadeCover(m.material,focus)
 detail(m.material,time,-1,m.name.startsWith('05')||m.name.includes('cay')?'plant':'town')
 }
 C.townTick=()=>{time.value=performance.now()*.001;focus.value.set(CAM.hx,CAM.hy)}
}
// một chùm lá: lõi tối và 64 phiến lá xếp trên mặt cầu, pháp tuyến theo mặt cầu để sáng mềm
function chumLa(T){
 const P=[],N=[],F=[],I=[];let h=31;const r=()=>((h=Math.imul(1664525,h)+1013904223>>>0)/4294967296)
 const loi=new T.IcosahedronGeometry(.44,0).attributes.position
 for(let i=0;i<loi.count;i++){const x=loi.getX(i),y=loi.getY(i),z=loi.getZ(i),l=Math.hypot(x,y,z);P.push(x,y,z);N.push(x/l,y/l,z/l);F.push(0);I.push(i)}
 for(let i=0;i<64;i++){
  const y=1-(i+.5)/64*1.72,q=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996,n=new T.Vector3(q*Math.cos(a),y,q*Math.sin(a)),R=.43+r()*.1
  const doc=new T.Vector3(r()-.5,r()*.7-.75,r()-.5).addScaledVector(n,.35).normalize(),ngang=new T.Vector3().crossVectors(n,doc).normalize(),d=.115+r()*.06,w=d*.52,c=n.clone().multiplyScalar(R),b=P.length/3
  for(const [u,v,o] of [[-d,0,0],[0,-w,.02],[d*1.1,0,.035],[0,w,.02]]){const p=c.clone().addScaledVector(doc,u).addScaledVector(ngang,v).addScaledVector(n,o);P.push(p.x,p.y,p.z);N.push(n.x,n.y,n.z);F.push(.35+r()*.0+.65*((i*7)%11)/10)}
  I.push(b,b+1,b+2,b,b+2,b+3)
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('aLa',new T.Float32BufferAttribute(F,1));g.setIndex(I);return g
}
function dress(C,a,T,hero){
 const z=a.z,ice=z===11||z===15,forest=z===7||z===9,green=z<=5||forest,night=[9,10,12,13,14,17].includes(z)
 const time={value:0}
 const sky=[0xf6dcb1,0xffebc6,0x98d9de,0xbacdda,0xffcd9c,0xc9e4df,0x8bdde6,0x69978b,0xeec58d,0x395958,0x292442,0xc7edff,0x48345d,0x211a48,0x642b30,0x95cde8,0xf2e5d7,0x243858][z]
 C.scene.background.setHex(sky);C.scene.fog.color.setHex(sky);C.scene.fog.near=forest?21:25;C.scene.fog.far=forest?35:39
 for(const m of C.vung.children){
 if(!m.isMesh)continue
 const mode=m.name.includes('Terrain')||!m.name?'floor':m.name.includes('Biome')?'plant':'wall'
 m.material=m.material.clone()
 if(mode!=='floor')fadeCover(m.material,hero)
 detail(m.material,time,z,mode)
 }
 let seed=z+772,r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const pick=p=>p[Math.floor(r()*p.length)],bank=new Map(),dummy=new T.Object3D(),color=new T.Color()
 const bloom=[0xffdb8a,0xfca27a,0xffe5ee,0xddadff,0xff7c64,0xfff4db,0xff9670,0xbea0ff,0xffcc63,0xb0ff89,0xaf91ff,0xdaffff,0xd85b86,0xa49aff,0xff7035,0x76deff,0xffdb91,0x80fff5][z]
 const leaf=forest?[0x174940,0x387052,0x699444,0x9ab954]:z===5?[0x689340,0x92b447,0xc6c45e,0xeace77]:[0x396b47,0x679840,0x9fb953,0xc2cf6e]
 function put(kind,x,y,d,w,h,b,c,lean=0,angle=r()*6.28){
 const o=kind==='crown'||kind==='wood'?4:5,key=kind+':'+(x>>o)+':'+(d>>o)
 if(!bank.has(key))bank.set(key,[])
 dummy.position.set(x,y+h*.5,d);dummy.rotation.set(0,angle,lean);dummy.scale.set(w,h,b);dummy.updateMatrix()
 bank.get(key).push([dummy.matrix.clone(),c])
 }
 for(const [x,y,d,w,h,b,c] of C.tan||[])put('crown',x,y-h*.08,d,w*1.02,h*1.15,b*1.02,c)
 const road=(x,y)=>a.luoi[y]?.[x]==='.'
 function land(u,v){
 const x=Math.floor(u/4)*2,y=Math.floor(v/4)*2
 switch(z){
 case 2:return Math.abs(x-36-10*Math.sin(y*.19))>3.7
 case 6:return Math.hypot(x-46,y-6)>22
 case 9:return Math.sin(x*.35)+Math.cos(y*.43)>.1
 case 12:return !(13<x&&x<72&&11<y&&y<39)
 case 14:return Math.abs(y-25-7*Math.sin(x*.19))>3
 default:return z!==13&&z!==16
 }
 }
 for(let y=1;y<99;y++)for(let x=1;x<179;x++){
 const edge=road(x+1,y)||road(x-1,y)||road(x,y+1)||road(x,y-1)
 const X=x+r(),D=y+r()
 if(road(x,y)){
 if(![13,16].includes(z)&&r()<.14)put('stone',X,-.03,D,.08+r()*.22,.07,.12,pick([0xb69f89,0x978477,ice?0xe8ffff:0xd1ba93]))
 continue
 }
 if(!land(x,y)){
 if((z===9||z===2)&&r()<.034){
 put('stone',X,-.79,D,.5,.045,.52,0x447458)
 if(r()<.36)put('stone',X,-.77,D,.18,.14,.18,bloom)
 }
 continue
 }
 if((forest||ice||z===5||z===3)&&!edge&&r()<(forest?.039:.012)&&!a.luoi.slice(Math.max(0,y-4),y+3).some(row=>row.slice(Math.max(0,x-2),x+3).includes('.'))){
 const h=3.4+r()*4.5
 put('wood',X,-.17,D,.28,h,.3,0x513d39)
 for(let i=0;i<7;i++){
 let angle=i*2.4,dx=Math.cos(angle),dy=-Math.sin(angle),span=(1-i*.066)*h*.28,Y=h*(.36+i*.063)
 put('wood',X+dx*span*.5,Y,D+dy*span*.5,.084,span*1.05,.08,0x5c4439,-1.18,angle)
 const u=X+dx*span,v=D+dy*span
 put('crown',u,Y+.08,v,span*1.78,span*.96,span*1.54,ice?0x326074:leaf[Math.floor(i/3)])
 for(let k=0;k<2;k++)put('crown',u+r()*span-span*.5,Y+span*(.44+r()*.25),v+r()*span-span*.5,span*1.2,span*.7,span*1.05,ice?0xe0f7ff:leaf[1+Math.floor(i/3)])
 }
 }
 if(green||z===6||z===8||z===11){
 // bụi rậm và đá ven đường, thưa dần vào trong
 if(r()<(edge?.075:.014)*(z===6||z===8?.45:1)){const to=.5+r()*.6;for(let k=0;k<4;k++)put('crown',X+(r()-.5)*to*1.5,-.12,D+(r()-.5)*to,to*(.9+r()*.5),to*(.6+r()*.5),to*(.8+r()*.4),z===11?pick([0xe0f3ff,0xb9d8ee,0x6f97ad]):z===6||z===8?pick([0x8a9444,0xa9a552,0x6f8043]):leaf[Math.min(3,k)])
 if(z!==11&&r()<.6)for(let k=0;k<5;k++)put('stone',X+(r()-.5)*to*1.5,to*(.35+r()*.3),D+.1+r()*to*.6,.12,.1,.12,bloom)}
 if(r()<(edge?.06:.012)){const to=.35+r()*.6;put('stone',X,-.16,D,to*1.3,to*.85,to,ice?0xdceefa:z===8?0xc98a55:0x8f8b80);put('stone',X+to*.7,-.14,D+to*.3,to*.6,to*.45,to*.55,ice?0xeef8ff:z===8?0xdca26a:0xa5a091)}
 continue
 const density=.51+.26*Math.sin(X*.52+D*.17)+.2*Math.cos(D*.61-X*.33)
 if(!edge&&r()>density*(z===8?.09:z===6?.22:.67))continue
 let high=(edge?.24:.15)+density*(z===5?.8:.5)
 put('grass',X,-.13,D,.56+r()*.58,high,.72,z===8?0xd29950:pick(leaf))
 if(r()<(edge?.32:.06)){
 let c=pick([bloom,bloom,0xffedbc])
 for(let k=0;k<4;k++){
 let u=X+r()*.6-.3,v=D+r()*.6-.3,h=high*(.55+r()*.55)
 put('wood',u,-.15,v,.017,h,.017,leaf[1])
 put('stone',u,h-.2,v,.135,.11,.14,c)
 }
 }
 }else if(edge&&r()<.26){
 for(let i=0;i<5;i++){
 let h=(.27+r()**2*1.36)*(z===15?1.6:1)
 put('shard',X+r()*.7-.35,-.2,D+r()*.7-.35,.14,h,.15,pick([bloom,ice?0xefffff:0x624c81,ice?0x83bfe0:0x383654]),r()*.78-.39)
 }
 }
 if(edge&&r()<.29)put('stone',X,-.22,D,.35+r()*.66,.24+r()*.45,.48,ice?0xe7faff:night?0x474262:0x887f6c)
 }
 const blade=new T.BufferGeometry(),verts=[]
 for(let i=0;i<19;i++){
 let x=r()-.5,d=r()-.5,h=.4+r()*.6,w=.024+r()*.042,dx=r()*.4-.2
 verts.push(x-w,-.5,d,x+w,-.5,d,x+dx*.28+w*.6,h*.52-.5,d+.05,x-w,-.5,d,x+dx*.28+w*.6,h*.52-.5,d+.05,x+dx*.28-w*.6,h*.52-.5,d+.05,x+dx*.28-w*.6,h*.52-.5,d+.05,x+dx*.28+w*.6,h*.52-.5,d+.05,x+dx,h-.5,d+.12)
 }
 blade.setAttribute('position',new T.Float32BufferAttribute(verts,3));blade.computeVertexNormals()
 const geo={grass:blade,stone:new T.IcosahedronGeometry(.5,0),wood:new T.CylinderGeometry(.66,1,1,6),crown:chumLa(T),shard:new T.ConeGeometry(1,1,5)}
 const mats={}
 for(const [key,arr] of bank){
 const kind=key.split(':')[0]
 if(!mats[kind]){
 const mat=mats[kind]=new T.MeshLambertMaterial(kind==='crown'||kind==='wood'||kind==='stone'?{side:T.FrontSide,shadowSide:T.DoubleSide}:{side:T.DoubleSide})
 if(kind==='crown'||kind==='wood')fadeCover(mat,hero)
 detail(mat,time,z,kind)
 }
 const mesh=new T.InstancedMesh(geo[kind],mats[kind],arr.length)
 arr.forEach(([mat,c],i)=>{mesh.setMatrixAt(i,mat);mesh.setColorAt(i,color.setHex(c))})
 mesh.receiveShadow=true;mesh.castShadow=kind==='crown'||kind==='wood';C.vung.add(mesh)
 mesh.computeBoundingSphere?.()
 }
 const motes=new T.BufferGeometry(),positions=new Float32Array((ice?1100:350)*3)
 for(let j=0;j<positions.length;j+=3){positions[j]=r()*42-21;positions[j+1]=r()*10;positions[j+2]=r()*36-23}
 const attr=new T.BufferAttribute(positions,3);motes.setAttribute('position',attr)
 const hat=new T.PointsMaterial({color:ice?0xffffff:bloom,size:ice?.1:.062,transparent:true,opacity:.84,depthWrite:false,blending:T.AdditiveBlending})
 // hạt gần máy quay không phình thành ô vuông; bông tuyết to nhỏ khác nhau, viền tròn
 hat.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <logdepthbuf_vertex>','gl_PointSize=min(gl_PointSize*(.55+.9*fract(position.x*.37+position.z*.71)),'+(ice?'9.':'4.')+');\n#include <logdepthbuf_vertex>');s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat rd=length(gl_PointCoord-.5);if(rd>.5)discard;diffuseColor.a*=smoothstep(.5,.2,rd);')}
 const dust=new T.Points(motes,hat);dust.frustumCulled=false
 C.vung.add(dust)
 if(forest||green||ice){
  const cv=document.createElement('canvas');cv.width=128;cv.height=256
  const g=cv.getContext('2d'),grad=g.createLinearGradient(0,0,128,0)
  for(let j=0;j<=32;j++)grad.addColorStop(j/32,'rgba(255,255,255,'+(Math.sin(Math.PI*j/32)**2*(.62+.38*r()))+')')
  g.fillStyle=grad;g.fillRect(0,0,128,256)
  g.globalCompositeOperation='destination-in';const fade=g.createLinearGradient(0,0,0,256)
  fade.addColorStop(0,'transparent');fade.addColorStop(.49,'white');fade.addColorStop(1,'transparent');g.fillStyle=fade;g.fillRect(0,0,128,256)
  const tex=new T.CanvasTexture(cv),geo=new T.PlaneGeometry(1,1)
  const material=new T.MeshBasicMaterial({map:tex,color:ice?0x93ecff:0xffe486,transparent:true,opacity:forest?.077:.028,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending})
  const beams=new T.InstancedMesh(geo,material,340)
  for(let j=0;j<340;j++){
   dummy.position.set(r()*180,6,r()*100);dummy.rotation.set(0,0,-.45);dummy.scale.set(1+r()*5,23,1);dummy.updateMatrix();beams.setMatrixAt(j,dummy.matrix)
  }
  C.vung.add(beams)
 }
 let last=performance.now()
 C.drift=()=>{
 const now=performance.now(),dt=Math.min(.08,(now-last)*.001),t=time.value=now*.001;last=now
 const dx=dust.position.x-CAM.x,dz=dust.position.z-CAM.y
 dust.position.set(CAM.x,0,CAM.y)
 for(let j=0;j<positions.length;j+=3){
 const wind=(ice?1.25:z===8?2.25:.34)+.37*Math.sin(t*1.3+positions[j+2]*.31)
 positions[j]=(positions[j]+dx+441+dt*(wind+.21*Math.sin(j+t)))%42-21
 positions[j+2]=(positions[j+2]+dz+383+dt*(wind*.27+.26*Math.cos(t+j)))%36-23
 positions[j+1]=(positions[j+1]+10+dt*(ice?-1.14-j%7*.13:night?.27+.17*Math.sin(t+j):-.14-.12*Math.cos(t+j)))%10
 }
 attr.needsUpdate=true
 }
}
