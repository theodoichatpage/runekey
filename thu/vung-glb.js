/* ===== 18 vùng dựng trong Blender (Realms của Codex), lưới 180×100, máy quay cao 44 độ, chung tùy chọn ?canh=dawn với thành =====
   1 đơn vị = 1 ô, mặt đường ở y=0. Đường, boss, lưới, vật cản, bản đồ nhỏ đều lấy từ atlas18.js nên luôn khớp mô hình. */
const VUNG=(()=>{if(!DAWN||!window.ATLAS18)return null;
 const T=THREE,A=window.ATLAS18,NEN={9:'5d7657',10:'2f2d4a',12:'33285a',13:'221f58',14:'6b3026',17:'1b3d57'},HO=new Set([2,6,9,13,14,15,16]);RK.W=180;RK.H=100;
 for(const a of A)DayAtlas[a.z]={...(DayAtlas[a.z]||DayAtlas[0]),zone:a.z,spawn:a.spawn,boss:a.boss,paths:a.paths,objects:[],occluders:[],water:[],plants:[],sites:[],ground:a.mau[0],trail:a.mau[1],sky:NEN[a.z]||'a4cdec',fog:NEN[a.z]||'c4def0'};
 const la=()=>CANH.key>=0&&CANH.cur&&A[CANH.key];
 const shape=RK.shape;RK.shape=function(id){const a=la();if(!a||RKRoutes[0]!==DayAtlas[a.z])return shape.call(this,id);
  const grid=a.luoi.map(r=>[...r].map(c=>c==='.'?0:1)),route=[];grid.forEach((r,y)=>r.forEach((c,x)=>c||route.push([x,y])));return{grid,route}};
 const chan=TOWER.fieldBlocked;TOWER.fieldBlocked=(x,y,M)=>{const a=la();return a?(a.luoi[y]||'')[x]===undefined||a.luoi[y][x]==='#':chan(x,y,M)};
 const image=RK.image;RK.image=(...q)=>{const a=la();if(!a)return image(...q);const c=document.createElement('canvas');c.width=900;c.height=500;const g=c.getContext('2d'),m={'.':a.mau[1],',':a.mau[0],'#':HO.has(a.z)?a.mau[2]:a.mau[3]};
  a.luoi.forEach((r,y)=>[...r].forEach((k,x)=>{g.fillStyle='#'+m[k];g.fillRect(x*5,y*5,5,5)}));const i=new Image();i.src=c.toDataURL();return i};
 const H={value:new T.Vector2()},P=new T.Vector3(),ray=new T.Raycaster(),MAT=new T.Plane(new T.Vector3(0,1,0),0);
 // độ dốc gốc của mô hình được trải phẳng để mặt đường luôn ở y=0 (công thức của Codex)
 const doc=(i,x,z)=>i===3?Math.max(0,10-.36*Math.hypot(x-43,z-24)):i===11?Math.min(10,Math.max(0,(40-z)*.32)):i===17?Math.max(0,9-.265*Math.hypot(x-45,z-24)):i===1||i===5||i===16?Math.max(0,x-10)*.055:0;
 function dung(C,a){C.vung=new T.Group();C.scene.add(C.vung);
  DAWN.napGLB('../thu/Atlas18/'+a.file).then(async L=>{while(CANH.cur===C&&!C.vDon)await new Promise(r=>setTimeout(r,16));if(CANH.cur!==C)return;// chờ khung đầu dựng xong nền và sương
   const nen=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),vat=nen.clone();fadeCover(vat,H);// chỉ tan phần che nhân vật
   MATDAT.doc=doc;MATDAT.loc(a,L);C.tan=MATDAT.tan(a,L);L.forEach(p=>{const v=p.pos;for(let j=0;j<v.count;j++){const x=v.getX(j),z=v.getZ(j);v.setXYZ(j,x*2,(v.getY(j)-doc(a.z,x,z))*1.45,z*2)}
    const g=new T.BufferGeometry();g.setAttribute('position',v);g.setAttribute('normal',p.nor);g.setAttribute('color',p.col);g.setIndex(p.idx);const m=new T.Mesh(g,p.ten.includes('Terrain')?nen:vat);m.name=p.ten;m.castShadow=!p.ten.includes('Terrain');m.receiveShadow=true;C.vung.add(m)});
   // nền kéo dài tới chân trời để không lộ mép bản đồ; vùng trên trời thì để trống
   if(a.z!==13&&a.z!==16){const uot=HO.has(a.z),m=new T.Mesh(new T.PlaneGeometry(640,520),new T.MeshLambertMaterial({color:'#'+a.mau[uot?2:0]}));m.rotation.x=-Math.PI/2;m.position.set(90,uot?-1.7:-1.4,50);m.receiveShadow=true;C.vung.add(m)}
   MATDAT.dung(C,a,H);dress(C,a,T,H);C.vungXong=1}).catch(e=>ERR.push('GLB '+a.file+': '+e.message))}
 const use=CANH.use;CANH.use=z=>{use(z);const a=la();if(a&&!CANH.cur.vung)dung(CANH.cur,a)};
 const paint=TOWER.paint;TOWER.paint=(...q)=>{const a=la();if(!a)return paint(...q);const C=CANH.cur,[,W,Hh]=q;
  if(!C.vMay){C.vMay=1;const m=C.camera,cu=m.updateMatrixWorld;m.updateMatrixWorld=function(f){this.position.set(CAM.x,11.8,CAM.y+10.2);this.rotation.x=-.765;return cu.call(this,f)}}
  H.value.set(CAM.hx,CAM.hy);C.drift?.();C.matTick?.();paint(...q);
  if(!C.vDon){C.vDon=1;const toi=!!NEN[a.z];// bỏ cảnh cũ, giữ đèn, dấu đích và nhân vật
   for(const o of [...C.scene.children])if(o!==C.vung&&o!==C.mark&&o!==Azure.root&&!o.isLight&&!o.isCamera&&(o.isMesh||o.isGroup||o.isPoints||o.isSprite||o.isLine))C.scene.remove(o);
   C.scene.background=new T.Color('#'+(NEN[a.z]||'a4cdec'));C.scene.fog=new T.Fog(C.scene.background,26,39);
   const mu=C.mark.updateMatrixWorld;C.mark.updateMatrixWorld=function(f){this.position.y=.08;return mu.call(this,f)};
   C.scene.traverse(l=>{if(l.isHemisphereLight){l.color.setHex(toi?0xb9c4ff:0xdce9ff);l.groundColor.setHex(toi?0x59506e:0xa5988c);l.intensity=toi?2.1:1.9}
    if(l.isDirectionalLight){l.color.setHex(toi?0xd6ccff:0xffe6c4);l.intensity=toi?2:2.4;Object.assign(l.shadow.camera,{left:-34,right:34,top:34,bottom:-34,far:100});l.shadow.camera.updateProjectionMatrix();l.shadow.mapSize.set(2048,2048);if(l.shadow.map){l.shadow.map.dispose();l.shadow.map=null}
     const cu=l.updateMatrixWorld;l.updateMatrixWorld=function(f){const t=this.target.position;this.position.set(t.x+17,26,t.z+15);return cu.call(this,f)}}})}
  const c=C.camera,k=Hh/(2*Math.tan(c.fov*Math.PI/360));
  return(x,z)=>{P.set(x,0,z).applyMatrix4(c.matrixWorldInverse);const d=-P.z;P.applyMatrix4(c.projectionMatrix);return{x:(P.x+1)*W*.5,y:(1-P.y)*Hh*.5,s:k/Math.max(1,d)*.97,d:d<2||d>31?0:d*.56}}};
 const pose=Azure.pose;Azure.pose=function(s,x,y,z,...r){return pose.call(this,s,x,la()?0:y,z,...r)};
 const click=TOWER.click;TOWER.click=(X,Y)=>{if(!la())return click(X,Y);const {W,H}=RK.frame;ray.setFromCamera({x:2*X/W-1,y:1-2*Y/H},CANH.cur.camera);const h=ray.ray.intersectPlane(MAT,new T.Vector3());if(h)CANH.bam(h.x,h.z)};
 // bản đồ nhỏ mở dần: chỉ hiện đường trong 11 ô quanh nơi đã đi; quái, rương, boss hiện khi đã thấy
 const mini=RK.mini;RK.mini=function(c,M){if(!la())return mini.call(this,c,M);const g=c.getContext('2d'),w=c.width/M.W,h=c.height/M.H,k=c.width/(c.clientWidth||c.width);
  if(!M.biet){M.biet=new Set();M.toBiet=document.createElement('canvas');M.toBiet.width=M.W;M.toBiet.height=M.H}
  const b=M.toBiet.getContext('2d'),co=(x,y)=>M.biet.has(y*M.W+x);b.fillStyle='#a9cdd0';
  for(let y=Math.max(0,M.py-11);y<=Math.min(M.H-1,M.py+11);y++)for(let x=Math.max(0,M.px-11);x<=Math.min(M.W-1,M.px+11);x++)if(!co(x,y)&&Math.hypot(x-M.px,y-M.py)<=11){M.biet.add(y*M.W+x);if(!M.g[y][x])b.fillRect(x,y,1,1)}
  g.fillStyle='#101d31';g.fillRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;g.drawImage(M.toBiet,0,0,c.width,c.height);
  const cham=(x,y,r,m)=>{if(!co(x,y))return;g.beginPath();g.arc((x+.5)*w,(y+.5)*h,r*k,0,7);g.fillStyle=m;g.fill();g.strokeStyle='#152b44';g.lineWidth=k;g.stroke()};
  for(const q of M.items)cham(q.x,q.y,2,'#ffdf73');for(const q of M.groups)if(q.n)cham(q.x,q.y,q.boss?4.5:2.2,q.boss?'#ffae45':'#fa6255');cham(M.px,M.py,4,'#fff');cham(M.px,M.py,2.6,'#11c2a9');
  c.title='Bấm vào phần đã mở để đi tới';c.onclick=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*M.W,y=(e.clientY-r.top)/r.height*M.H;if(co(Math.floor(x),Math.floor(y)))this.click(M,x,y)}};
 return{A,la}})();
