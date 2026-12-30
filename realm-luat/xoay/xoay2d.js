/* ===== thử nghiệm: Thánh kỵ sĩ bằng ảnh xoay 2D (chỉ đổi hình, không đụng luật) ===== */
const X2D=window.X2D=(()=>{const J=/*TOADO*/{},A=new Image();A.src='xoay/paladin2d.webp';
 const c=document.createElement('canvas');let x,lx,ly,pha=0,huong='r',ko0=0;
 const on=()=>S.cls==='paladin'&&!window.X2DTAT&&A.complete&&A.naturalWidth>0&&['armor','boots','weapon','helm','shield','gloves','amulet'].every(k=>figPart('paladin',k)==='base');
 // chọn dáng: [tên, nhấc khỏi đất]
 function dang(now){if(B&&B.ko){ko0=ko0||now;return[now-ko0<260?'nga':'nam',0]}ko0=0;
  const d=Math.hypot(CAM.hx-(lx??CAM.hx),CAM.hy-(ly??CAM.hy));lx=CAM.hx;ly=CAM.hy;if(d<1.6)pha+=d;
  if(CAM.dir)huong=CAM.dir;
  const u=(now-(CAM.cast||-9e9))/(ADUR[CAM.ck]||900),w=(now-(CAM.sw||-9e9))/300,h=(now-(CAM.mhit||-9e9))/420;
  if(u>=0&&u<1)return u<.42?['nhay',Math.sin(Math.min(1,u/.42)*1.57)*26]:u<.52?['nhay',26*(1-(u-.42)*10)]:['dam',0];
  if(w>=0&&w<1)return[w<.3?'thu':'dam',0];
  if(h>=0&&h<1)return['khien',0];
  const danh=view=='battle'&&B&&B.m&&!B.dead;
  if(danh&&d<.02)return['thu',0];
  if(now-CAM.mv<130)return[(huong=='u'?'ln':'di')+Math.floor(pha*3.1)%4,0];
  if(danh)return['thu',0];
  return[huong=='u'?'sau':huong=='d'?'truoc':'buoc',0]}
 // vẽ vào khung cùng cỡ với hình cũ để bóng đổ và phần che khuất dùng lại được
 function ve(img,now,lat){if(c.width!=img.width||c.height!=img.height){c.width=img.width;c.height=img.height;x=c.getContext('2d')}
  const [t,up]=dang(now),[sx,sy,w,h,ax,ay]=J[t],z=X2D.cao/130,by=c.height-8;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);
  X2D.ten=t;return{t,sx,sy,w,h,ax,ay,z,by,up}}
 return{on,J,A,cao:350,ten:'',
  // ảnh cho bóng đổ
  bong(img,now){if(!on())return img;const q=ve(img,now);x.imageSmoothingEnabled=true;x.drawImage(A,q.sx,q.sy,q.w,q.h,c.width/2-q.ax*q.z,q.by-q.ay*q.z-q.up,q.w*q.z,q.h*q.z);return c},
  draw(g,img,now){if(!on())return false;const q=ve(img,now),m=g.getTransform(),dn=view=='battle'&&B&&B.m;
   const trai=dn?CAM.flip:huong=='l',lat=B&&B.ko?trai:trai!==(m.a<0);g.save();if(B&&B.ko){const e=m.a*img.width/2+m.c*q.by+m.e,f=m.b*img.width/2+m.d*q.by+m.f,k=Math.hypot(m.a,m.b);g.setTransform(k,0,0,k,e,f)}else g.translate(img.width/2,q.by-q.up);if(lat)g.scale(-1,1);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
   g.drawImage(A,q.sx,q.sy,q.w,q.h,-q.ax*q.z,-q.ay*q.z,q.w*q.z,q.h*q.z);X2D.px=Math.abs(m.a)*q.z*130;g.restore();return true}}})();
{const p=Azure.pose;Azure.pose=function(...a){if(X2D.on())a[8]=false;return p(...a)};
 const o=heroPose;heroPose=function(g,img,now,wd,id,hi){return X2D.draw(g,img,now)||o(g,img,now,wd,id,hi)}}
