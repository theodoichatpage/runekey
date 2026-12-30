/* ===== 18 vùng dựng trong Blender (Atlas18 của Codex), chung tùy chọn ?canh=dawn với thành =====
   1 đơn vị = 1 ô, mặt đường ở y=0. Đường, boss, lưới, vật cản, bản đồ nhỏ đều lấy từ atlas18.js nên luôn khớp mô hình. */
const VUNG=(()=>{if(!DAWN||!window.ATLAS18)return null;
 const T=THREE,A=window.ATLAS18,NEN={9:'5d7657',10:'2f2d4a',12:'33285a',13:'221f58',14:'6b3026',17:'1b3d57'},HO=new Set([2,6,9,13,14,16]);
 for(const a of A)DayAtlas[a.z]={...(DayAtlas[a.z]||DayAtlas[0]),zone:a.z,spawn:a.spawn,boss:a.boss,paths:a.paths,objects:[],occluders:[],water:[],plants:[],sites:[],ground:a.mau[0],trail:a.mau[1],sky:NEN[a.z]||'a4cdec',fog:NEN[a.z]||'c4def0'};
 const la=()=>CANH.key>=0&&CANH.cur&&A[CANH.key];
 const shape=RK.shape;RK.shape=function(id){const a=la();if(!a||RKRoutes[0]!==DayAtlas[a.z])return shape.call(this,id);
  const grid=a.luoi.map(r=>[...r].map(c=>c==='.'?0:1)),route=[];grid.forEach((r,y)=>r.forEach((c,x)=>c||route.push([x,y])));return{grid,route}};
 const chan=TOWER.fieldBlocked;TOWER.fieldBlocked=(x,y,M)=>{const a=la();return a?(a.luoi[y]||'')[x]===undefined||a.luoi[y][x]==='#':chan(x,y,M)};
 const image=RK.image;RK.image=(...q)=>{const a=la();if(!a)return image(...q);const c=document.createElement('canvas');c.width=900;c.height=500;const g=c.getContext('2d'),m={'.':a.mau[1],',':a.mau[0],'#':HO.has(a.z)?a.mau[2]:a.mau[3]};
  a.luoi.forEach((r,y)=>[...r].forEach((k,x)=>{g.fillStyle='#'+m[k];g.fillRect(x*10,y*10,10,10)}));const i=new Image();i.src=c.toDataURL();return i};
 const H={value:new T.Vector2()},P=new T.Vector3(),ray=new T.Raycaster(),MAT=new T.Plane(new T.Vector3(0,1,0),0);
 function dung(C,a){C.vung=new T.Group();C.scene.add(C.vung);
  DAWN.napGLB('../thu/Atlas18/'+a.file).then(L=>{if(CANH.cur!==C)return;
   const nen=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),vat=nen.clone();
   // vật đứng giữa máy quay và nhân vật thì tan dần, không chắn người chơi
   vat.onBeforeCompile=s=>{s.uniforms.uH=H;s.vertexShader='varying vec3 vW;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='varying vec3 vW;uniform vec2 uH;\n'+s.fragmentShader.replace('void main() {','void main() {\nfloat gan=smoothstep(.3,1.4,vW.z-uH.y)*(1.-smoothstep(3.6,6.,abs(vW.x-uH.x)))*step(.2,vW.y);vec2 o=mod(floor(gl_FragCoord.xy),2.);if(gan>(o.x*2.+o.y*3.-4.*o.x*o.y)*.25+.12)discard;')};
   for(const p of L){const g=new T.BufferGeometry();g.setAttribute('position',p.pos);g.setAttribute('normal',p.nor);g.setAttribute('color',p.col);g.setIndex(p.idx);const m=new T.Mesh(g,p.ten.includes('Terrain')?nen:vat);m.name=p.ten;m.castShadow=!p.ten.includes('Terrain');m.receiveShadow=true;C.vung.add(m)}
   // nền kéo dài tới chân trời để không lộ mép bản đồ; vùng trên trời thì để trống
   if(a.z!==13&&a.z!==16){const uot=HO.has(a.z),m=new T.Mesh(new T.PlaneGeometry(420,320),new T.MeshLambertMaterial({color:'#'+a.mau[uot?2:0]}));m.rotation.x=-Math.PI/2;m.position.set(45,uot?-.52:-.13,25);m.receiveShadow=true;C.vung.add(m)}
   C.vungXong=1}).catch(e=>ERR.push('GLB '+a.file+': '+e.message))}
 const use=CANH.use;CANH.use=z=>{use(z);const a=la();if(a&&!CANH.cur.vung)dung(CANH.cur,a)};
 const paint=TOWER.paint;TOWER.paint=(...q)=>{const a=la();if(!a)return paint(...q);const C=CANH.cur,[,W,Hh]=q;
  if(!C.vMay){C.vMay=1;const m=C.camera,cu=m.updateMatrixWorld;m.updateMatrixWorld=function(f){this.position.set(CAM.x,6.6,CAM.y+11.5);this.rotation.x=-.36;return cu.call(this,f)}}
  H.value.set(CAM.hx,CAM.hy);paint(...q);
  if(!C.vDon){C.vDon=1;const toi=!!NEN[a.z];// bỏ cảnh cũ, giữ đèn, dấu đích và nhân vật
   for(const o of [...C.scene.children])if(o!==C.vung&&o!==C.mark&&o!==Azure.root&&!o.isLight&&!o.isCamera&&(o.isMesh||o.isGroup||o.isPoints||o.isSprite||o.isLine))C.scene.remove(o);
   C.scene.background=new T.Color('#'+(NEN[a.z]||'a4cdec'));C.scene.fog.color.set('#'+(NEN[a.z]||'c4def0'));C.scene.fog.density=.011;
   const mu=C.mark.updateMatrixWorld;C.mark.updateMatrixWorld=function(f){this.position.y=.08;return mu.call(this,f)};
   C.scene.traverse(l=>{if(l.isHemisphereLight){l.color.setHex(toi?0xb9c4ff:0xdce9ff);l.groundColor.setHex(toi?0x59506e:0xa5988c);l.intensity=toi?2.1:1.9}
    if(l.isDirectionalLight){l.color.setHex(toi?0xd6ccff:0xffe6c4);l.intensity=toi?2:2.4;Object.assign(l.shadow.camera,{left:-34,right:34,top:34,bottom:-34,far:100});l.shadow.camera.updateProjectionMatrix();l.shadow.mapSize.set(2048,2048);if(l.shadow.map){l.shadow.map.dispose();l.shadow.map=null}
     const cu=l.updateMatrixWorld;l.updateMatrixWorld=function(f){const t=this.target.position;this.position.set(t.x+17,26,t.z+15);return cu.call(this,f)}}})}
  const c=C.camera,k=Hh/(2*Math.tan(24*Math.PI/180));
  return(x,z)=>{P.set(x,0,z).applyMatrix4(c.matrixWorldInverse);const d=-P.z;P.applyMatrix4(c.projectionMatrix);return{x:(P.x+1)*W*.5,y:(1-P.y)*Hh*.5,s:k/Math.max(1,d)*.97,d:d<2?0:d*.56}}};
 const pose=Azure.pose;Azure.pose=function(s,x,y,z,...r){return pose.call(this,s,x,la()?0:y,z,...r)};
 const click=TOWER.click;TOWER.click=(X,Y)=>{if(!la())return click(X,Y);const {W,H}=RK.frame;ray.setFromCamera({x:2*X/W-1,y:1-2*Y/H},CANH.cur.camera);const h=ray.ray.intersectPlane(MAT,new T.Vector3());if(h)CANH.bam(h.x,h.z)};
 return{A,la}})();
