/* ===== nhân vật bằng ảnh xoay 2D (chỉ đổi hình, không đụng luật) ===== */
const X2D=window.X2D=(()=>{const J=/*TOADO*/{},A={};
 const anh=k=>{if(!J[k])return null;let a=A[k];if(!a){a=A[k]=new Image();a.src='xoay/'+k+'2d.webp'}return a.complete&&a.naturalWidth?a:null};
 const c=document.createElement('canvas');let x,lx,ly,pha=0,huong='r',ko0=0;
 const PHEP={mage:1,sage:1};
 const on=()=>{if(!S.cls||!J[S.cls]&&S.cls!='archer'||window.X2DTAT||!S.heroes||!S.heroes[S.cls])return false;K2=bac();return!!anh(K2)||(K2!=S.cls&&!!anh(K2=S.cls))};
 // ---- bậc trang bị: áo của bộ nào thì vải và viền theo màu bộ đó; mặc thêm món cùng bộ thì giáp lên bậc
 let K2='';const CAOCAP={snow:1,shadow:1,void:1,dragon:1,frost:1,angel:1},MON=['armor','helm','gloves','boots','shield','weapon'];
 const bo=k=>{const q=figPart(S.cls,k);return q=='base'?'':q};
 // chưa có đồ bộ: bậc 0; áo và ít nhất một món khác cùng bộ: bậc 1; từ 4 món cùng một bộ cao cấp: bậc 2. Thiếu hình thì lùi dần
 function bac(){const lv=S.heroes[S.cls].lv||1,m0=['60','45','28','16','06','01'].find(m=>lv>=+m),d=(window.X2DLOP||S.cls)+'_d'+m0;if(J[d]&&!window.P27TAT)return d;const c=S.cls,q=c+'_c'+m0;if(J[q]&&!window.P31TAT)return q;const a=bo('armor');let n=0;if(a)for(const k of['armor','helm','gloves','boots','shield','weapon','ring','amulet'])if(bo(k)==a)n++;
  const b=n>=4&&CAOCAP[a]?2:n>=2?1:0;return[c+'_b2',c+'_b1',c+'_b0'].slice(2-b).find(k=>J[k])||c}
 // màu nhuộm đang dùng: [bộ của áo, bộ của giáp phụ, số món giáp phụ]
 function mau(){const a=bo('armor'),c={};for(const k of['helm','gloves','boots','shield']){const q=bo(k);if(q)c[q]=(c[q]||0)+1}let m='',n=0;for(const q in c)if(c[q]>n){n=c[q];m=q}return a+','+m+','+n}
 const VAI={paladin:h=>h>195&&h<255,berserk:(h,s)=>(h<13||h>335)&&s>.5,mage:h=>h>215&&h<325,sage:h=>h>62&&h<175};
 // đổi từng màu trong bảng 36 màu: vải theo áo, kim loại ngả theo giáp phụ, viền vàng của giáp thần theo màu viền bộ; da, tóc, gỗ giữ nguyên
 const M31=k=>/_[cd]\d\d$/.test(k);
 const NH=new Map();function nhuom(kk,m){if(M31(kk))return J[kk]._p;const id=kk+m;let R=NH.get(id);if(R)return R;const P=J[kk]._p,[a,b,n]=m.split(','),k=kk.split('_')[0],than=/_b[12]$/.test(kk),A=a&&wpal(a),M=b&&wpal(b);R=P.slice();
  for(let i=0;i<P.length;i+=3){const r=P[i],g=P[i+1],l=P[i+2],mx=Math.max(r,g,l),mn=Math.min(r,g,l),d=mx-mn,s=mx?d/mx:0,L=(r*.35+g*.5+l*.15)/255;let h=d?(mx==r?((g-l)/d+6)%6:mx==g?(l-r)/d+2:(r-g)/d+4)*60:0;let to=null,t=0;
   const ramp=(Q,z)=>{const v=Math.min(2.999,Math.max(0,z*3)),j=v|0,f=v-j;return[0,1,2].map(c=>Q[j][c]*(1-f)+Q[j+1][c]*f)};
   // giữ nguyên độ sáng của nét vẽ, chỉ mượn sắc của bộ: chi tiết giáp không bị bết
   const sac=(q)=>{const l0=(q[0]*.35+q[1]*.5+q[2]*.15)/255,f=L/Math.max(.08,l0),o=q.map(v=>v*f),m=Math.max(...o);return m>255?o.map(v=>v+(m-255)*.45>255?255:v+(m-255)*.45):o};
   const nong=k=='berserk'&&kk!=k&&h>=13&&h<48&&s>.62&&mx>150;
   if(A&&(s>.22&&VAI[k](h,s)&&mx>26||nong)){to=sac(nong||L>.45?A[3]:A[2]);t=.92}
   else if(A&&than&&h>=33&&h<62&&s>.42&&mx>95){to=sac(A[4]);t=.75}
   else if(M&&kk==k&&s<.24&&mx>50&&(k=='paladin'||k=='berserk')){to=ramp(M,Math.pow(L,.9)*1.12);t=Math.min(.62,.2+n*.12)}
   if(to){R[i]=r+(to[0]-r)*t;R[i+1]=g+(to[1]-g)*t;R[i+2]=l+(to[2]-l)*t}}
  NH.set(id,R);return R}
 // chọn dáng: [tên, nhấc khỏi đất]
 function dang31(now){const ph=PHEP[S.cls]||K2.startsWith('archer'),t=(a,q)=>{for(let i=0;i<a.length;i+=2)if(q<a[i])return a[i+1];return'hoi'};
  if(B&&B.ko){ko0=ko0||now;return[now-ko0<220?'nga':'nam',0]}ko0=0;
  const d=Math.hypot(CAM.hx-(lx??CAM.hx),CAM.hy-(ly??CAM.hy));lx=CAM.hx;ly=CAM.hy;if(d<1.6)pha+=d;if(CAM.dir)huong=CAM.dir;
  const u=(now-(CAM.cast||-9e9))/(ADUR[CAM.ck]||900),w=(now-(CAM.sw||-9e9))/300,h=(now-(CAM.mhit||-9e9))/420;
  if(u>=0&&u<1)return ph?[t([.1,'phep0',.3,'phep1',.5,'phep'+(1+(now/110|0)%2),.55,'chem0',.7,'chem1',.86,'chem2'],u),u<.3?Math.sin(u/.3*1.57)*34:u<.5?34+Math.sin(now/90)*2:u<.72?34*(1-(u-.5)/.22):0]
   :[t([.06,'vung0',.13,'vung1',.47,'nhay',.52,'chem0',.7,'chem1',.86,'chem2'],u),u<.13?0:u<.42?Math.sin((u-.13)/.29*1.57)*26:u<.52?26*(1-(u-.42)*10):0];
  if(w>=0&&w<1.25)return[t([.1,'vung0',.2,'vung1',.3,'vung2',.38,'chem0',.65,'chem1',.95,'chem2'],w),0];
  if(h>=0&&h<1)return[h<.5?'dau0':'dau1',0];
  if(now-CAM.mv<130)return['di'+Math.floor(pha*6.2)%8,0];
  if(view=='battle'&&B&&B.m&&!B.dead)return['thu'+(now/430|0)%2,0];
  return['dung'+(now/280|0)%4,0]}
 function dang(now){if(M31(K2))return dang31(now);const K=S.cls,ph=PHEP[K],bk=K=='berserk';if(B&&B.ko){ko0=ko0||now;return[now-ko0<260?'nga':'nam',0]}ko0=0;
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
 function hat(K,q,s,m=',,0'){const fx=q.fx||1,k=K+q.t+s+m+'x'+fx;let c=H.get(k);if(c)return c;const w=Math.max(1,Math.round(q.w*s*fx)),h=Math.max(1,Math.round(q.h*s)),P=J[K]._p,P2=nhuom(K,m),moi=M31(K);
  if(ht.width<w||ht.height<h){ht.width=Math.max(ht.width,w);ht.height=Math.max(ht.height,h)}hx.clearRect(0,0,w,h);hx.imageSmoothingEnabled=true;hx.imageSmoothingQuality='high';hx.drawImage(q.A,q.sx,q.sy,q.w,q.h,0,0,w,h);
  const D=hx.getImageData(0,0,w,h),d=D.data,a=new Uint8Array(w*h);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>62?1:0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,o=i*4;d[o+3]=a[i]?255:0;if(!a[i])continue;
   // điểm nằm mép ngoài tối đi làm nét viền; rồi đưa về bảng màu ít màu của lớp
   const v=moi?1:!x||!y||x==w-1||y==h-1||!a[i-1]||!a[i+1]||!a[i-w]||!a[i+w]?.5:1,cg=u=>moi?u:((u-120)*1.18+120)*v,R=cg(d[o]),G=cg(d[o+1]),B_=cg(d[o+2]);let b=0,bd=1e9;
   for(let p=0;p<P.length;p+=3){const e=R-P[p],f=G-P[p+1],l=B_-P[p+2],t=e*e*.9+f*f*1.6+l*l*.7;if(t<bd){bd=t;b=p}}d[o]=P2[b];d[o+1]=P2[b+1];d[o+2]=P2[b+2]}
  c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').putImageData(D,0,0);if(H.size>700)H.delete(H.keys().next().value);H.set(k,c);return c}
 // vẽ vào khung cùng cỡ với hình cũ để bóng đổ và phần che khuất dùng lại được
 function ve(img,now){if(c.width!=img.width||c.height!=img.height){c.width=img.width;c.height=img.height;x=c.getContext('2d')}
  let [t,up]=dang(now);const Q=J[K2],gi=window.GIO&&GIO(K2,t,now,view=='battle'&&B&&B.m?CAM.flip:huong=='l');if(gi)t=gi.t;const [sx,sy,w,h,ax,ay,...vk]=gi?gi.q:Q[t]||Q.truoc||Q.dung0,z=X2D.cao/130*(130/(Q._h||130)),by=c.height-8;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);
  X2D.ten=t;return{t,sx,sy,w,h,ax,ay,z,by,up,vk,A:gi?gi.A:A[K2]}}
 // cánh vẽ sẵn của bộ 2027 là lớp riêng: neo vào lưng, vỗ nhẹ, trong trận thu gọn, tủ đồ mở đủ
 const canhQ=(q,now,gap)=>{const C=J[K2].canh;if(!C||q.vk.length<6)return null;const nh=now-(CAM.cast||-9e9)<700||now-(CAM.sw||-9e9)<260,v=Math.sin(now/(nh?95:430))*(nh?.16:.07);return{t:'canh',A:A[K2],sx:C[0],sy:C[1],w:C[2],h:C[3],ax:C[4],ay:C[5],lx:C[6],ly:C[7],k:gap,fx:Math.round((1+v)*25)/25,X:q.vk[4]-q.ax,Y:q.vk[5]-q.ay}};
 const gapCanh=()=>view=='battle'?.62:.82;
 // cánh và ánh sáng vũ khí: mượn đúng hàm của game, chỉ đổi mốc lưng và mốc tay theo dáng 2D
 const VK={};function phu(g,img,now,q,truoc){const L=img.lay;if(!L)return;const u=upState(),nam=q.t=='nam'||q.t=='nga',lung=q.t=='sau'||q.t[0]=='l'&&q.t[1]=='n',canh=L.wr>=3&&L.back&&!nam&&!M31(K2);const W=img.width/2,o=heroPose0;
  if(!(canh||u.u>=5&&q.vk.length))return;
  const ve2=x=>{if(canh&&truoc==lung){x.save();x.translate(W,q.by-q.up-.6*q.z*(J[K2]._h||130)-(BACKC[S.cls][1]+FPT));x.scale(1+Math.sin(now/420)*.07,1);wingDraw(x,L,now);x.restore()}
   if(canh&&truoc&&!lung){x.save();x.translate(W-L.bx,q.by-q.up-L.gy);wingFx(x,L,now,S.cls,advRank(S.cls));x.restore()}
   if(u.u>=5&&q.vk.length&&!nam){const[ax,ay,bx,by]=q.vk,z=q.z,dx=(bx-ax)*z,dy=(by-ay)*z,X=W+(ax-q.ax)*z,Y=q.by-q.up+(ay-q.ay)*z,id=K2+q.t+(L.pc||'');let F=VK[id];if(!F){const c=document.createElement('canvas'),p=30,x0=Math.min(0,dx)-p,y0=Math.min(0,dy)-p;c.width=Math.abs(dx)+p*2;c.height=Math.abs(dy)+p*2;const y=c.getContext('2d');y.lineCap='round';y.lineWidth=9;y.strokeStyle='#fff';y.beginPath();y.moveTo(-x0+dx*.25,-y0+dy*.25);y.lineTo(-x0+dx,-y0+dy);y.stroke();F=VK[id]={k:S.cls,wp:c,hx:-x0,hy:-y0,pc:L.pc,wpts:[[dx,dy],[dx*.94,dy*.94],[dx*.7,dy*.7],[dx*.5,dy*.5]]}}
    x.save();x.translate(X,Y);if(truoc)wpFx(x,F,u.u,now);else wpHalo(x,F,u.u,now);x.restore()}};
  heroPose0=ve2;try{goc(g,img,now)}finally{heroPose0=o}}
 const goc=heroPose;
 // ảnh đại diện: [lệch ngang so với chân, từ đỉnh đầu xuống giữa mặt, cỡ khung] tính bằng điểm ảnh gốc
 const MAT0={paladin:[1,24,72],berserk:[8,24,80],mage:[2,32,88],sage:[2,26,78]},mt=document.createElement('canvas');
 // trả về: 1 đã vẽ, 0 hình đang tải, -1 lớp này chưa có bộ mới
 const mat=cv=>{const co=on();if(!M31(K2))return -1;if(!co||!M31(K2)||!A[K2])return 0;const Q=J[K2],q=Q.dung0,[u,v,n]=Q._m||MAT0[S.cls],N=cv.width,k=Math.max(1,Math.round(N/n)),w=Math.ceil(N/k),y=mt.getContext('2d');mt.width=mt.height=w;const g=cv.getContext('2d');
  y.imageSmoothingEnabled=false;const C=Q.canh;if(C)y.drawImage(A[K2],C[0],C[1],C[2],C[3],Math.round(w/2+q[10]-q[4]-u-C[6]),Math.round(w/2+q[11]-q[5]+Q._h-v-C[7]),C[2],C[3]);y.drawImage(A[K2],q[0],q[1],q[2],q[3],Math.round(w/2-q[4]-u),Math.round(w/2-q[5]+Q._h-v),q[2],q[3]);g.clearRect(0,0,N,N);g.imageSmoothingEnabled=false;g.drawImage(mt,0,0,w*k,w*k);cv._k=K2;return 1};
 // ô Nhân vật: mỗi điểm ảnh gốc thành đúng 2x2, đủ đầu và hào quang
 const nguoi=(cv,now)=>{const co=on();if(!M31(K2))return -1;if(!co||!M31(K2)||!A[K2])return 0;const Q=J[K2],t='dung'+(now/280|0)%4,[sx,sy,w,h,ax,ay,...vk]=Q[t],g=cv.getContext('2d'),f=figCanvas(S.cls),q={t,sx,sy,w,h,ax,ay,z:2,by:cv.height-4,up:0,vk};g.clearRect(0,0,cv.width,cv.height);
  const p=tr=>{if(!f||!f.lay)return;g.save();g.translate(cv.width/2-f.width/2,0);phu(g,f,now,q,tr);g.restore()};p(false);g.imageSmoothingEnabled=false;const W=canhQ(q,now,1);if(W)g.drawImage(A[K2],W.sx,W.sy,W.w,W.h,Math.round(cv.width/2+(W.X-W.lx*W.fx)*2),q.by+(W.Y-W.ly)*2,Math.round(W.w*W.fx)*2,W.h*2);g.drawImage(A[K2],sx,sy,w,h,Math.round(cv.width/2-ax*2),q.by-ay*2,w*2,h*2);p(true);return 1};
 return{on,J,A,anh,hat,mat,nguoi,cao:350,ten:'',
  // ảnh cho bóng đổ
  bong(img,now){if(!on())return img;const q=ve(img,now);x.imageSmoothingEnabled=true;const W=canhQ(q,now,gapCanh());if(W){const z=q.z*W.k;x.drawImage(q.A,W.sx,W.sy,W.w,W.h,c.width/2+W.X*q.z-W.lx*z,q.by-q.up+W.Y*q.z-W.ly*z,W.w*z,W.h*z)}x.drawImage(q.A,q.sx,q.sy,q.w,q.h,c.width/2-q.ax*q.z,q.by-q.ay*q.z-q.up,q.w*q.z,q.h*q.z);return c},
  // cùng lưới điểm ảnh với quái: thu nhỏ một lần rồi giữ lại, viền cứng, vẽ đúng ô, không làm mịn
  draw(g,img,now){if(!on())return false;const q=ve(img,now),m=g.getTransform(),sc=Math.hypot(m.a,m.b)||1,n=window.PXN||(sc*300<165?1:Math.max(2,Math.round(sc*300/135))),
   s=Math.round(sc*q.z/n*96)/96,m2=mau(),c=hat(K2,q,s,m2),trai=view=='battle'&&B&&B.m?CAM.flip:huong=='l',y=q.by-q.up,X=img.width/2;
   if(!q.vk)q.vk=[];phu(g,img,now,q,false);
   g.save();g.setTransform(trai?-1:1,0,0,1,Math.round(m.a*X+m.c*y+m.e),Math.round(m.b*X+m.d*y+m.f));g.imageSmoothingEnabled=false;
   const C2=canhQ(q,now,gapCanh());if(C2){const cs=Math.round(s*C2.k*96)/96,cc=hat(K2,C2,cs,m2);g.drawImage(cc,Math.round(C2.X*s-C2.lx*cs*C2.fx)*n,Math.round(C2.Y*s-C2.ly*cs)*n,cc.width*n,cc.height*n)}
   g.drawImage(c,-Math.round(q.ax*s)*n,-Math.round(q.ay*s)*n,c.width*n,c.height*n);X2D.px=s*130;X2D.n=n;g.restore();phu(g,img,now,q,true);X2D.k=K2;return true}}})();
{const p=Azure.pose;Azure.pose=function(...a){if(X2D.on())a[8]=false;return p(...a)};
 const o=heroPose;heroPose=function(g,img,now,wd,id,hi){return X2D.draw(g,img,now)||o(g,img,now,wd,id,hi)}
 // ảnh đại diện, ô Nhân vật, danh sách nhân vật và hình cảm xúc dùng cùng bộ đang mặc
 const dd=dollDraw;dollDraw=function(cv,now){if(cv.dataset.k!=S.cls||X2D.nguoi(cv,now)<0)return dd(cv,now);DOLLC=cv;DOLLT=now};
 const pf=paintFigs;paintFigs=function(){document.querySelectorAll('canvas.figc[data-h="1"]').forEach(c=>{if(c.dataset.k!=S.cls||c._k&&c._k==X2D.k)return;if(X2D.mat(c)>=0)c.dataset.p=1});return pf()};
 const hs=hsDraw;hsDraw=function(now){const L=heroList();document.querySelectorAll('canvas[data-hs]').forEach(c=>{const t=L[+c.dataset.hs];if(!t||c._k)return;withS(t,()=>{if(X2D.mat(c)>=0)c.dataset.p=1})});return hs(now)};
 const em=emote;emote=function(kind){em(kind);const i=document.querySelector('#emo img');if(!i)return;const c=document.createElement('canvas');c.width=c.height=144;c.style.cssText='width:144px;height:144px;image-rendering:pixelated;filter:drop-shadow(0 6px 10px rgba(0,0,0,.6))'+(kind=='ko'?' grayscale(1)':'');if(X2D.mat(c)>0)i.replaceWith(c)}}
