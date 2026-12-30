/* ===== Vật cảnh phía trước che nhân vật, quái =====
   Cảnh 3D nằm dưới canvas 2D. Vẽ theo thứ tự xa → gần; tới lượt một vật cảnh thì xóa đúng hình bóng của nó
   trên canvas 2D, vật 3D bên dưới hiện ra. Vật nào đứng gần hơn thì vẽ sau nên không bị xóa.
   Hiệp sĩ 3D của Codex cũng theo cách này, để quái đứng sau lưng không đè lên người. */
const OCC=(()=>{let L=null,of=null;const BO=new Set(['tree']);
 function build(){const C=CANH.cur,D=CANH.D,O=[],ô=new Map(),v=new THREE.Vector3();of=C;
  (D.occluders||[]).forEach(i=>{const o=D.objects[i];if(!o||BO.has(o.type))return;const q={t:'occ',x:o.x,y:o.z,r:o.radius,T:[]};O.push(q);
   for(let a=Math.floor(o.x-o.radius-1);a<=o.x+o.radius+1;a++)for(let b=Math.floor(o.z-o.radius-1);b<=o.z+o.radius+1;b++){const k=a+','+b;ô.has(k)?ô.get(k).push(q):ô.set(k,[q])}});
  const bo=new Set([C.land,C.mark,...C.layers,...C.trees]);C.scene.updateMatrixWorld();
  (function di(n){if(bo.has(n)||n===Azure.root)return;const p=n.isMesh&&!n.material.transparent&&n.geometry.attributes.position;
   if(p&&!n.isInstancedMesh){const I=n.geometry.index,N=I?I.count:p.count,t=new Float32Array(9);
    for(let i=0;i<N;i+=3){for(let j=0;j<3;j++){v.fromBufferAttribute(p,I?I.getX(i+j):i+j).applyMatrix4(n.matrixWorld);t[j*3]=v.x;t[j*3+1]=v.y;t[j*3+2]=v.z}
     const x=(t[0]+t[3]+t[6])/3,z=(t[2]+t[5]+t[8])/3,c=ô.get(Math.floor(x)+','+Math.floor(z));if(!c)continue;let b=null,bd=1e9;for(const q of c){const d=Math.hypot(x-q.x,z-q.y)-q.r;if(d<bd&&d<.8){bd=d;b=q}}if(b)b.T.push(...t)}}
   n.children.forEach(di)})(C.scene);
  L=O.filter(q=>q.T.length);L.forEach(q=>q.T=new Float32Array(q.T))}
 const A={t:'occ',ks:1,x:0,y:0};
 // chỉ lấy vật có người hoặc quái đứng ngay phía sau
 function list(E){if(!L||of!==CANH.cur)build();const R=L.filter(o=>E.some(e=>e.y<o.y&&o.y-e.y<6&&Math.abs(e.x-o.x)<o.r+1.3));
  if(Azure.root.visible&&Azure.root.parent){const h=Azure.root.position;if(E.some(e=>e.t!='hero'&&e.y<=h.z&&h.z-e.y<4&&Math.abs(e.x-h.x)<2.2)){A.x=h.x;A.y=h.z;R.push(A)}}return R}
 const m=new THREE.Matrix4(),w=new THREE.Matrix4();
 function ve(g,P,M,W,H){const e=M.elements;for(let i=0;i<P.length;i+=9){const q=[];let ok=1;for(let j=0;j<9;j+=3){const x=P[i+j],y=P[i+j+1],z=P[i+j+2],d=e[3]*x+e[7]*y+e[11]*z+e[15];if(d<.2){ok=0;break}q.push(((e[0]*x+e[4]*y+e[8]*z+e[12])/d+1)*W/2,(1-(e[1]*x+e[5]*y+e[9]*z+e[13])/d)*H/2)}
   if(!ok)continue;const s=(q[2]-q[0])*(q[5]-q[1])-(q[4]-q[0])*(q[3]-q[1]);if(Math.abs(s)<.05)continue;g.moveTo(q[0],q[1]);if(s<0){g.lineTo(q[4],q[5]);g.lineTo(q[2],q[3])}else{g.lineTo(q[2],q[3]);g.lineTo(q[4],q[5])}g.closePath()}}
 function cut(g,o){const c=CANH.cur.camera,{W,H}=RK.frame;m.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);g.save();g.globalAlpha=1;g.filter='none';g.shadowColor='transparent';g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.beginPath();
  if(o.ks){Azure.root.updateMatrixWorld();Azure.root.traverse(n=>{if(n.isMesh)ve(g,n.geometry.attributes.position.array,w.multiplyMatrices(m,n.matrixWorld),W,H)})}else ve(g,o.T,m,W,H);
  g.fill();g.restore()}
 return{list,cut,xoa(){L=null},get L(){return L}}})();
