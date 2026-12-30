/* ===== nhân vật bằng ảnh xoay 2D (chỉ đổi hình, không đụng luật) ===== */
const X2D=window.X2D=(()=>{const J=/*TOADO*/{},A={};
 const anh=k=>{if(!J[k])return null;let a=A[k];if(!a){a=A[k]=new Image();a.src='xoay/'+k+'2d.webp'}return a.complete&&a.naturalWidth?a:null};
 const c=document.createElement('canvas');let x,lx,ly,pha=0,huong='r',ko0=0;
 const PHEP={mage:1,sage:1};
 const on=()=>!!(S.cls&&J[S.cls]&&!window.X2DTAT&&['armor','boots','weapon','helm','shield','gloves','amulet'].every(k=>figPart(S.cls,k)==='base')&&anh(S.cls));
 // chọn dáng: [tên, nhấc khỏi đất]
 function dang(now){const K=S.cls,ph=PHEP[K],bk=K=='berserk';if(B&&B.ko){ko0=ko0||now;return[now-ko0<260?'nga':'nam',0]}ko0=0;
  const d=Math.hypot(CAM.hx-(lx??CAM.hx),CAM.hy-(ly??CAM.hy));lx=CAM.hx;ly=CAM.hy;if(d<1.6)pha+=d;
  if(CAM.dir)huong=CAM.dir;
  const u=(now-(CAM.cast||-9e9))/(ADUR[CAM.ck]||900),w=(now-(CAM.sw||-9e9))/300,h=(now-(CAM.mhit||-9e9))/420;
  if(u>=0&&u<1){
   // hệ phép: bay lên gom phép, dang tay, rồi phóng gậy và hạ xuống
   if(ph)return u<.3?['lolung',Math.sin(u/.3*1.57)*34]:u<.5?['dang',34+Math.sin(now/90)*2]:['dam',u<.72?34*(1-(u-.5)/.22):0];
   // hệ cận chiến: lấy đà, nhảy, bổ xuống
   if(bk&&u<.16)return['vung',0];
   return u<.42?['nhay',Math.sin(Math.min(1,u/.42)*1.57)*26]:u<.52?['nhay',26*(1-(u-.42)*10)]:[bk?'bo':'dam',0]}
  if(w>=0&&w<1)return[w<.3?(ph?'gay':bk?'vung':'thu'):'dam',0];
  if(h>=0&&h<1)return[bk?'nga':'khien',0];
  const danh=view=='battle'&&B&&B.m&&!B.dead,cho=ph?'gay':'thu';
  if(danh&&d<.02)return[cho,0];
  if(now-CAM.mv<130)return[(huong=='u'?'ln':'di')+Math.floor(pha*3.1)%4,0];
  if(danh)return[cho,0];
  return[huong=='u'?(bk?'ln3':'sau'):huong=='d'?'truoc':bk?'di1':'buoc',0]}
 const H=new Map(),ht=document.createElement('canvas'),hx=ht.getContext('2d',{willReadFrequently:true});
 function hat(K,q,s){const k=K+q.t+s;let c=H.get(k);if(c)return c;const w=Math.max(1,Math.round(q.w*s)),h=Math.max(1,Math.round(q.h*s)),P=J[K]._p;
  if(ht.width<w||ht.height<h){ht.width=Math.max(ht.width,w);ht.height=Math.max(ht.height,h)}hx.clearRect(0,0,w,h);hx.imageSmoothingEnabled=true;hx.imageSmoothingQuality='high';hx.drawImage(q.A,q.sx,q.sy,q.w,q.h,0,0,w,h);
  const D=hx.getImageData(0,0,w,h),d=D.data,a=new Uint8Array(w*h);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>62?1:0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,o=i*4;d[o+3]=a[i]?255:0;if(!a[i])continue;
   // điểm nằm mép ngoài tối đi làm nét viền; rồi đưa về bảng màu ít màu của lớp
   const v=!x||!y||x==w-1||y==h-1||!a[i-1]||!a[i+1]||!a[i-w]||!a[i+w]?.5:1,cg=u=>((u-120)*1.18+120)*v,R=cg(d[o]),G=cg(d[o+1]),B_=cg(d[o+2]);let b=0,bd=1e9;
   for(let p=0;p<P.length;p+=3){const e=R-P[p],f=G-P[p+1],l=B_-P[p+2],t=e*e*.9+f*f*1.6+l*l*.7;if(t<bd){bd=t;b=p}}d[o]=P[b];d[o+1]=P[b+1];d[o+2]=P[b+2]}
  c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').putImageData(D,0,0);if(H.size>500)H.delete(H.keys().next().value);H.set(k,c);return c}
 // vẽ vào khung cùng cỡ với hình cũ để bóng đổ và phần che khuất dùng lại được
 function ve(img,now){if(c.width!=img.width||c.height!=img.height){c.width=img.width;c.height=img.height;x=c.getContext('2d')}
  const [t,up]=dang(now),[sx,sy,w,h,ax,ay]=J[S.cls][t],z=X2D.cao/130,by=c.height-8;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);
  X2D.ten=t;return{t,sx,sy,w,h,ax,ay,z,by,up,A:A[S.cls]}}
 return{on,J,A,anh,hat,cao:350,ten:'',
  // ảnh cho bóng đổ
  bong(img,now){if(!on())return img;const q=ve(img,now);x.imageSmoothingEnabled=true;x.drawImage(q.A,q.sx,q.sy,q.w,q.h,c.width/2-q.ax*q.z,q.by-q.ay*q.z-q.up,q.w*q.z,q.h*q.z);return c},
  // cùng lưới điểm ảnh với quái: thu nhỏ một lần rồi giữ lại, viền cứng, vẽ đúng ô, không làm mịn
  draw(g,img,now){if(!on())return false;const q=ve(img,now),m=g.getTransform(),sc=Math.hypot(m.a,m.b)||1,n=window.PXN||(sc*300<165?1:Math.max(2,Math.round(sc*300/135))),
   s=Math.round(sc*q.z/n*96)/96,c=hat(S.cls,q,s),trai=view=='battle'&&B&&B.m?CAM.flip:huong=='l',y=q.by-q.up,X=img.width/2;
   g.save();g.setTransform(trai?-1:1,0,0,1,Math.round(m.a*X+m.c*y+m.e),Math.round(m.b*X+m.d*y+m.f));g.imageSmoothingEnabled=false;
   g.drawImage(c,-Math.round(q.ax*s)*n,-Math.round(q.ay*s)*n,c.width*n,c.height*n);X2D.px=s*130;X2D.n=n;g.restore();return true}}})();
{const p=Azure.pose;Azure.pose=function(...a){if(X2D.on())a[8]=false;return p(...a)};
 const o=heroPose;heroPose=function(g,img,now,wd,id,hi){return X2D.draw(g,img,now)||o(g,img,now,wd,id,hi)}}
