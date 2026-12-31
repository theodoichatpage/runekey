/* ===== Vật cảnh phía trước che nhân vật, quái =====
   Cảnh 3D nằm dưới canvas 2D. Vẽ theo thứ tự xa → gần; tới lượt một vật cảnh thì xóa đúng hình bóng của nó
   trên canvas 2D, vật 3D bên dưới hiện ra. Vật nào đứng gần hơn thì vẽ sau nên không bị xóa.
   Hiệp sĩ 3D của Codex cũng theo cách này, để quái đứng sau lưng không đè lên người. */
const OCC=(()=>{let L=null,of=null;const BO=new Set(['tree']);
 function build(){const C=CANH.cur,D=CANH.D,O=[],ô=new Map(),v=new THREE.Vector3();of=C;
  (D.occluders||[]).forEach(i=>{const o=D.objects[i];if(!o||BO.has(o.type))return;const q={t:'occ',owner:o,x:o.x,y:o.z,r:o.radius,T:[]};O.push(q);
   for(let a=Math.floor(o.x-o.radius-1);a<=o.x+o.radius+1;a++)for(let b=Math.floor(o.z-o.radius-1);b<=o.z+o.radius+1;b++){const k=a+','+b;ô.has(k)?ô.get(k).push(q):ô.set(k,[q])}});
  const byOwner=new Map(O.map(q=>[q.owner,q]));
  const bo=new Set([C.land,C.mark,...C.layers,...C.trees]);C.scene.updateMatrixWorld();
  (function di(n){if(bo.has(n)||n===Azure.root)return;
  const owner=n.userData.foreground93;
  if(owner){
   const q=byOwner.get(owner);
   if(q){q.mesh=n;q.base95=n.geometry.attributes.position.array}
   return
  }const p=n.isMesh&&!n.material.transparent&&n.geometry.attributes.position;
   if(p&&!n.isInstancedMesh){const I=n.geometry.index,N=I?I.count:p.count,t=new Float32Array(9);
    for(let i=0;i<N;i+=3){for(let j=0;j<3;j++){v.fromBufferAttribute(p,I?I.getX(i+j):i+j).applyMatrix4(n.matrixWorld);t[j*3]=v.x;t[j*3+1]=v.y;t[j*3+2]=v.z}
     const x=(t[0]+t[3]+t[6])/3,z=(t[2]+t[5]+t[8])/3,c=ô.get(Math.floor(x)+','+Math.floor(z));if(!c)continue;let b=null,bd=1e9;for(const q of c){const d=Math.hypot(x-q.x,z-q.y)-q.r;if(d<bd&&d<.8){bd=d;b=q}}if(b)b.T.push(...t)}}
   n.children.forEach(di)})(C.scene);
  for(const q of O)if(q.base95){
    if(!q.T.length){q.T=q.base95;q.box=q.mesh.geometry.boundingBox}
    else{const merged=new Float32Array(q.base95.length+q.T.length);merged.set(q.base95);merged.set(q.T,q.base95.length);q.T=merged}
    delete q.base95
  }
  L=O.filter(q=>q.T.length);L.forEach(q=>{if(Array.isArray(q.T))q.T=new Float32Array(q.T)})}
 const corridor93=new THREE.Vector3();
 let gap93;
 const A={t:'occ',ks:1,x:0,y:0};
 // chỉ lấy vật có người hoặc quái đứng ngay phía sau
 function list(E){const c=CANH.cur.camera;m.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);
 const actor=E.find(e=>e.t==='hero');
 gap93=null;
 if(actor&&!(Azure.root.visible&&Azure.root.parent)){
  const {W,H}=RK.frame,h=CANH.cur.height(actor.x,actor.y);
  const p=corridor93.set(actor.x,h+1,actor.y).applyMatrix4(m);
  const r=H*c.projectionMatrix.elements[5]*.5/Math.max(1,c.position.z-actor.y);
  gap93=[W*(1+p.x)*.5,H*(1-p.y)*.5,1.02*r,1.52*r]
 }
 if(!L||of!==CANH.cur)build();const R=L.filter(o=>(!o.mesh||o.mesh.material.opacity>.021)&&E.some(e=>e.y<o.y&&o.y-e.y<30&&Math.abs(e.x+(c.position.x-e.x)*(o.y-e.y)/Math.max(1,c.position.z-e.y)-o.x)<Math.max(o.r,(bounds(o).max.x-o.box.min.x)*.5)+(o.y-e.y<6?1.3:.9)));
  if(Azure.root.visible&&Azure.root.parent){const h=Azure.root.position;if(E.some(e=>e.t!='hero'&&e.y<=h.z&&h.z-e.y<4&&Math.abs(e.x-h.x)<2.2)){A.x=h.x;A.y=h.z;R.push(A)}}return R}
 const m=new THREE.Matrix4(),w=new THREE.Matrix4();
 const coords=new Float64Array(6);function ve(g,P,M,W,H){const e=M.elements;let nhom=0;for(let i=0;i<P.length;i+=9){const q=coords;let ok=1;for(let j=0;j<9;j+=3){const x=P[i+j],y=P[i+j+1],z=P[i+j+2],d=e[3]*x+e[7]*y+e[11]*z+e[15];if(d<.2){ok=0;break}q[j/3*2]=((e[0]*x+e[4]*y+e[8]*z+e[12])/d+1)*W/2;q[j/3*2+1]=(1-(e[1]*x+e[5]*y+e[9]*z+e[13])/d)*H/2}
   if(!ok)continue;const s=(q[2]-q[0])*(q[5]-q[1])-(q[4]-q[0])*(q[3]-q[1]);if(Math.abs(s)<.05)continue;g.moveTo(q[0],q[1]);if(s<0){g.lineTo(q[4],q[5]);g.lineTo(q[2],q[3])}else{g.lineTo(q[2],q[3]);g.lineTo(q[4],q[5])}g.closePath();if(++nhom===256){g.fill();g.beginPath();nhom=0}}}

 const cache=new Map();
 const scratch95=document.createElement('canvas');
 const MEM=new Map();
 const khoa=(x,y,w,h)=>[serial93,x,y,w,h,...gap93.map(v=>v.toFixed(2))].join();
 function eraseSoft(g,src,x,y,w,h,o){
  const [cx,cy,rx,ry]=gap93;
  const xa=cx+1.55*rx<x||cx-1.55*rx>x+w||cy+1.55*ry<y||cy-1.55*ry>y+h;if(xa&&src!==scratch95){g.drawImage(src,x,y);return}
  let e=MEM.get(o);const key=khoa(x,y,w,h);
  if(e&&e.key===key){g.drawImage(e.c,0,0,w,h,x,y,w,h);return}
  if(!e){if(MEM.size>=40)MEM.delete(MEM.keys().next().value);e={c:document.createElement('canvas')};e.g=e.c.getContext('2d');MEM.set(o,e)}e.key=key;
  const feather=e.c,fg=e.g;if(feather.width<w)feather.width=Math.ceil(w/64)*64;
  if(feather.height<h)feather.height=Math.ceil(h/64)*64;
  fg.clearRect(0,0,w,h);fg.drawImage(src,0,0);
  if(!xa){fg.save();fg.translate(cx-x,cy-y);fg.scale(rx,ry);
  const grad=fg.createRadialGradient(0,0,.78,0,0,1.55);
  grad.addColorStop(0,'#000');grad.addColorStop(.25,'rgba(0,0,0,.85)');grad.addColorStop(.75,'rgba(0,0,0,.15)');grad.addColorStop(1,'transparent');
  fg.fillStyle=grad;fg.globalCompositeOperation='destination-out';fg.fillRect(-1.56,-1.56,3.12,3.12);fg.restore()}
  g.drawImage(feather,0,0,w,h,x,y,w,h)
 }
 let serial93=0,cam93=new THREE.Matrix4(),width93=0,height93=0;
 let used=0;
 const budget=4*1024*1024;
 function bounds(o){
  if(o.box)return o.box;
  const box=new THREE.Box3(),v=new THREE.Vector3();
  for(let i=0;i<o.T.length;i+=3)box.expandByPoint(v.fromArray(o.T,i));
  return o.box=box
 }
 const tempBox=new THREE.Box3(),eye=new THREE.Vector3();
// Rasterize the moving knight only, at two samples per axis. Preserve draw order.
const mask=document.createElement('canvas'),ctx=mask.getContext('2d');
let image,px,arr=new Float64Array(8192);
function knight(g,W,H){
 let count=0,minX=W,minY=H,maxX=0,maxY=0;
 Azure.root.updateMatrixWorld();
 Azure.root.traverse(n=>{
  if(!n.isMesh)return;
  const positions=n.geometry.attributes.position.array,e=w.multiplyMatrices(m,n.matrixWorld).elements;
  if(count+positions.length>arr.length){const tmp=new Float64Array((count+positions.length)*2);tmp.set(arr);arr=tmp}
  for(let i=0;i<positions.length;i+=3){
   const x=positions[i],y=positions[i+1],z=positions[i+2],d=e[3]*x+e[7]*y+e[11]*z+e[15];
   const u=W*(1+(e[0]*x+e[4]*y+e[8]*z+e[12])/d),v=H*(1-(e[1]*x+e[5]*y+e[9]*z+e[13])/d);
   minX=Math.min(minX,u);minY=Math.min(minY,v);maxX=Math.max(maxX,u);maxY=Math.max(maxY,v);
   arr[count++]=u;arr[count++]=v
  }
 });
 if(!count)return;
 if(B?.m&&!CAM.rects.some(r=>r.x-r.w*.4<maxX*.5+12&&r.x+r.w*1.4>minX*.5-12&&r.y-r.h*.4<maxY*.5+12&&r.y+r.h*1.4>minY*.5-12))return;
 const left=Math.floor(minX/2)*2-2,top=Math.floor(minY/2)*2-2;
 const width=Math.ceil((maxX-left)/2)*2+2,height=Math.ceil((maxY-top)/2)*2+2;
 if(!(width>0&&height>0&&width<=1536&&height<=1536)){
   g.beginPath();Azure.root.traverse(n=>{if(n.isMesh)ve(g,n.geometry.attributes.position.array,w.multiplyMatrices(m,n.matrixWorld),W,H)});g.fill();return
 }
 if(!image||width>mask.width||height>mask.height){
  mask.width=Math.max(mask.width,Math.ceil(width/64)*64);
  mask.height=Math.max(mask.height,Math.ceil(height/64)*64);
  image=ctx.createImageData(mask.width,mask.height);px=new Uint32Array(image.data.buffer)
 }
 px.fill(0);
 const stride=mask.width;
 for(let i=0;i<count;i+=6){
  let a=arr[i],b=arr[i+1],c=arr[i+2],d=arr[i+3],f=arr[i+4],h=arr[i+5],u;
  if(b>d){u=a;a=c;c=u;u=b;b=d;d=u}
  if(d>h){u=f;f=c;c=u;u=h;h=d;d=u}
  if(b>d){u=a;a=c;c=u;u=b;b=d;d=u}
  const end=Math.ceil(h-.5),slope=(f-a)/(h-b);
  for(let y=Math.ceil(b-.5);y<end;y++){
   const m=y+.5,x1=a+(m-b)*slope,x2=m<d?a+(m-b)*(c-a)/(d-b):c+(m-d)*(f-c)/(h-d);
   const row=(y-top)*stride-left;
   const l=row+Math.ceil(Math.min(x1,x2)-.5),r=row+Math.ceil(Math.max(x1,x2)-.5);
   if(r>l)px.fill(0xff000000,l,r)
  }
 }
 ctx.putImageData(image,0,0,0,0,width,height);
 g.imageSmoothingEnabled=true;
 g.drawImage(mask,0,0,width,height,left*.5,top*.5,width*.5,height*.5)
}

 function cut(g,o){
  const c=CANH.cur.camera,{W,H}=RK.frame;

  let dst,X,Y,ww,hh,hit,stamp;if(W!==width93||H!==height93||cam93.elements.some((a,i)=>Math.abs(a-m.elements[i])>1e-7)){width93=W;height93=H;cam93.copy(m);serial93++}
  if(!o.ks&&bounds(o).distanceToPoint(eye.setFromMatrixPosition(c.matrixWorld))>0){
   const b=bounds(o),e=m.elements;
   const near=e[15]+e[3]*(e[3]<0?b.max.x:b.min.x)+e[7]*(e[7]<0?b.max.y:b.min.y)+e[11]*(e[11]<0?b.max.z:b.min.z);
   const box=tempBox.copy(b).applyMatrix4(m);
   if(near>.2&&(box.max.z< -1||box.min.z>1))return;
   if(near>.2&&box.min.z>=-1){
    X=Math.max(0,Math.floor((box.min.x+1)*W*.5)-2);
    Y=Math.max(0,Math.floor((1-box.max.y)*H*.5)-2);
    ww=Math.min(W,Math.ceil((box.max.x+1)*W*.5)+2)-X;
    hh=Math.min(H,Math.ceil((1-box.min.y)*H*.5)+2)-Y;
    if(ww<=0||hh<=0)return;
    if(Azure.root.visible&&Azure.root.parent&&B?.m){
     let overlaps=false;
     for(const r of CAM.rects){
      const pad=Math.max(12,r.w*.36);
      if(r.x-pad<X+ww&&r.x+r.w+pad>X&&r.y-pad<Y+hh&&r.y+r.h+pad>Y){overlaps=true;break}
     }
     if(!overlaps)return
    }

    if(ww*hh<budget/2){
     if(W!==width93||H!==height93||cam93.elements.some((a,i)=>Math.abs(a-m.elements[i])>1e-7)){
      width93=W;height93=H;cam93.copy(m);serial93++
     }
     stamp=serial93;
     hit=cache.get(o);
     if(hit&&stamp===hit.key){
      cache.delete(o);cache.set(o,hit);dst=hit.canvas;X=hit.x;Y=hit.y
     }else if(o.last===stamp){
      if(hit){used-=hit.area;cache.delete(o)}
      while(used+ww*hh>budget&&cache.size){
       const first=cache.keys().next().value;used-=cache.get(first).area;cache.delete(first)
      }
      dst=hit?.canvas||document.createElement('canvas');
      if(dst.width!==ww)dst.width=ww;if(dst.height!==hh)dst.height=hh;
      const ctx=dst.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,ww,hh);ctx.translate(-X,-Y);ctx.beginPath();ve(ctx,o.T,m,W,H);ctx.fill();
      cache.set(o,{canvas:dst,key:stamp,x:X,y:Y,area:ww*hh});used+=ww*hh
     }
     o.last=stamp
    }
   }
  }
  g.save();
  if(gap93&&!o.ks&&!dst){
   if(!(ww>0&&hh>0)){X=Y=0;ww=W;hh=H}
   {const e=MEM.get(o);if(e&&e.key===khoa(X,Y,ww,hh)){g.globalAlpha=o.mesh?o.mesh.material.opacity:1;g.filter='none';g.shadowColor='transparent';g.globalCompositeOperation='destination-out';g.drawImage(e.c,0,0,ww,hh,X,Y,ww,hh);g.restore();return}}
   const tmp=scratch95;
   if(tmp.width<ww)tmp.width=Math.ceil(ww/64)*64;
   if(tmp.height<hh)tmp.height=Math.ceil(hh/64)*64;
   const buffer=tmp.getContext('2d');buffer.clearRect(0,0,tmp.width,tmp.height);buffer.save();buffer.translate(-X,-Y);
   buffer.beginPath();ve(buffer,o.T,m,W,H);buffer.fill();buffer.restore();dst=tmp
  }
  g.globalAlpha=o.mesh?o.mesh.material.opacity:1;g.filter='none';g.shadowColor='transparent';g.globalCompositeOperation='destination-out';g.fillStyle='#000';
  if(o.ks)knight(g,W,H);else if(dst&&gap93)eraseSoft(g,dst,X,Y,ww,hh,o);else if(dst)g.drawImage(dst,X,Y);
  else{
   g.beginPath();
   if(o.ks){Azure.root.updateMatrixWorld();Azure.root.traverse(n=>{if(n.isMesh)ve(g,n.geometry.attributes.position.array,w.multiplyMatrices(m,n.matrixWorld),W,H)})}
   else {ve(g,o.T,m,W,H)}
   g.fill()
  }
  g.restore()
 }
 return{list,cut,xoa(){cache.clear();MEM.clear();used=0;L=null},get L(){return L}}})();
