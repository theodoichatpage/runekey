/* ===== Thành Bình Minh dựng trong Blender (Dawn.glb của Codex) — tùy chọn riêng, mở bằng ?canh=dawn =====
   Số đo lấy từ dawn.py: 1 đơn vị Blender = 1 ô, gốc mô hình = điểm vào. bx sang phải, by đi vào trong (trục Y của Blender). */
const DAWN=(()=>{if(new URLSearchParams(location.search).get('canh')!=='dawn')return null;
 const D=DayAtlas[-1],T=THREE,OX=18.5,OZ=38.5,O=(bx,by)=>[18+bx,38-by];
 D.sky='79acd9';D.fog='bcd5ea';D.ground='e9d0ae';D.trail='f1d9ba';D.water=[];D.sites=[];D.plants=[];
 const P=(r,...a)=>{const q=[r];for(let i=0;i<a.length;i+=2)q.push(...O(a[i],a[i+1]));return q};
 D.paths=[P(5.2,0,3,.1,3),P(1.5,-5,-2,5,-2),P(1.2,-5,7,-5,8),P(3.2,0,8,0,20),P(2.6,0,20,0,33),P(1,3,7,10,7)];
 const vat=(bx,by,radius,height)=>({type:'vat',x:OX+bx,z:OZ-by,radius,height,v:0});
 D.objects=[vat(-6,3,2.1,4.2),vat(-9,4,1.4,3),vat(-7.8,8.7,1.4,3)];for(const k of [-1,1])for(const [x,y] of [[4.92,9],[6.9,1],[5.38,-5],[6.4,12]])D.objects.push(vat(k*x,y,.62,3.3));
 D.occluders=D.objects.map((q,i)=>i);D.spawn=O(0,0);THANH.VAO[1]=38;
 for(const [k,x,y] of [['A',2,2],['E',3,8],['S',-5,8],['B',-3,8],['I',5,4],['W',-3,3],['o',4,-1],['P',-3,-1],['G',3,18]])THANH.CHO[k]=[O(x,y)];
 // cao độ đi được: 14 bậc dưới, thềm, 22 bậc trên, 13 nhịp cầu
 const nang=(x,z)=>{const bx=x-OX,by=OZ-z;if(Math.abs(by-7)<1.4&&bx>4.55&&bx<15.6)return Math.max(.02,2.06-Math.abs(Math.round((bx-5)/.85)*.85-5)*.39);
  if(Math.abs(bx)>4.5||by<9.765)return 0;if(by<20.715||Math.abs(bx)>3.5)return Math.min(2,(Math.floor((by-9.765)/.47)+1)/7);return 2+.22*Math.min(22,Math.floor((by-20.715)/.57)+1)};
 // đọc GLB: POSITION, NORMAL, COLOR_0 (tuyến tính, theo chuẩn glTF)
 const napGLB=url=>fetch(url).then(r=>{if(!r.ok)throw Error(url+' '+r.status);return r.arrayBuffer()}).then(b=>{const v=new DataView(b),n=v.getUint32(12,true),j=JSON.parse(new TextDecoder().decode(new Uint8Array(b,20,n))),goc=28+n,SO={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},KIEU={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
  const doc=i=>{const a=j.accessors[i],w=j.bufferViews[a.bufferView],K=KIEU[a.componentType],s=goc+(w.byteOffset||0)+(a.byteOffset||0);if(w.byteStride&&w.byteStride!==SO[a.type]*K.BYTES_PER_ELEMENT)throw Error('GLB xen kẽ, chưa hỗ trợ');return new T.BufferAttribute(new K(b.slice(s,s+a.count*SO[a.type]*K.BYTES_PER_ELEMENT)),SO[a.type],!!a.normalized)};
  return j.nodes.filter(q=>q.mesh!=null).flatMap(q=>j.meshes[q.mesh].primitives.map(p=>({ten:q.name,pos:doc(p.attributes.POSITION),nor:doc(p.attributes.NORMAL),col:doc(p.attributes.COLOR_0),idx:doc(p.indices),q})))});
 const tai=napGLB('../thu/Dawn.glb');tai.catch(e=>ERR.push('GLB: '+e.message));
 const la=()=>CANH.key===-1&&CANH.cur;
 function dung(C){C.scene.userData.dawn=1;const G=C.dawn=new T.Group();G.position.set(OX,0,OZ);C.scene.add(G);C.scene.updateMatrixWorld();
  tai.then(L=>{if(CANH.cur!==C)return;const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});for(const p of L.flatMap(p=>{if(!p.ten.startsWith('05'))return[p];const a=p.pos.array,I=p.idx.array,cay=[],con=[];for(let i=0;i<I.length;i+=3){let x=0,y=0,z=0;for(let k=0;k<3;k++){const q=I[i+k]*3;x+=a[q]/3;y+=a[q+1]/3;z+=a[q+2]/3}(z>1.5&&(y>4.5||Math.abs(Math.abs(x)-7.4)<.45&&Math.abs(z-5)<.45)?cay:con).push(I[i],I[i+1],I[i+2])}const lam=(d,ten)=>({...p,ten,idx:new T.BufferAttribute(new I.constructor(d),1)});return[lam(con,p.ten),lam(cay,'cay-tien-canh')]})){const g=new T.BufferGeometry();g.setAttribute('position',p.pos);g.setAttribute('normal',p.nor);g.setAttribute('color',p.col);g.setIndex(p.idx);const m=new T.Mesh(g,mat);m.name=p.ten;if(p.q.translation)m.position.fromArray(p.q.translation);if(p.q.rotation)m.quaternion.fromArray(p.q.rotation);if(p.q.scale)m.scale.fromArray(p.q.scale);m.castShadow=m.receiveShadow=true;G.add(m);if(p.ten==='cay-tien-canh')C.dCay=m}G.updateMatrixWorld(true);OCC.xoa();C.dawnXong=1})}
 const use=CANH.use;CANH.use=z=>{use(z);if(la()&&!CANH.cur.scene.userData.dawn)dung(CANH.cur)};
 const paint=TOWER.paint;TOWER.paint=(...a)=>{if(!la())return paint(...a);const C=CANH.cur;
  if(!C.dMay){C.dMay=1;C.dL=0;const m=C.camera,cu=m.updateMatrixWorld;m.fov=47.5;m.updateMatrixWorld=function(f){this.position.set(CAM.x,4.6+C.dL,CAM.y+13);this.rotation.x=.014;return cu.call(this,f)}}
  C.dL+=(nang(CAM.hx,CAM.hy)*(CAM.hy<OZ-8.6?1:.3)-C.dL)*(1-Math.exp(-(a[5]||.016)*4));
  if(C.dCay)C.dCay.visible=Math.abs(CAM.hx-OX)<3.5;
  const p=paint(...a);
  if(!C.dSang){C.dSang=1;C.land.visible=false;C.scene.fog.density=.0065;C.scene.traverse(l=>{if(l.isHemisphereLight){l.color.setHex(0xdce9ff);l.groundColor.setHex(0xb59a92);l.intensity=1.9}
   if(l.isDirectionalLight){l.color.setHex(0xffdfb8);l.intensity=2.5;Object.assign(l.shadow.camera,{left:-50,right:50,top:50,bottom:-50,far:130});l.shadow.camera.updateProjectionMatrix();l.shadow.mapSize.set(2048,2048);if(l.shadow.map){l.shadow.map.dispose();l.shadow.map=null}
    // hướng nắng của Codex trong Blender: từ phải, phía sau máy quay
    const cu=l.updateMatrixWorld;l.updateMatrixWorld=function(f){const t=this.target.position;this.position.set(t.x+21,22.1,t.z+25.9);return cu.call(this,f)}}})}
  return(x,z)=>{const q=p(x,z),h=nang(x,z);if(h)q.y-=h*q.s/.97;return q}};
 const pose=Azure.pose;Azure.pose=function(s,x,y,z,...r){return pose.call(this,s,x,la()?nang(x,z):y,z,...r)};
 const click=TOWER.click,ray=new T.Raycaster();TOWER.click=(X,Y)=>{if(la()&&CANH.cur.dawnXong){const {W,H}=RK.frame;ray.setFromCamera({x:2*X/W-1,y:1-2*Y/H},CANH.cur.camera);const h=ray.intersectObject(CANH.cur.dawn).find(h=>h.object.visible);if(h){const bx=h.point.x-OX,by=OZ-h.point.z;CANH.bam(h.point.x,bx>4.9&&bx<15.6&&Math.abs(by-7)<1.5&&h.point.y>.1?OZ-7:h.point.z)}return}return click(X,Y)};
 return{nang,O,napGLB}})();
