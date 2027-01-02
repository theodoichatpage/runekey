/* ===== nhân vật ghép từng món, 4 hướng, bước theo quãng đường (chỉ đổi hình, không đụng luật, chỉ số, bản lưu) ===== */
window.MON=(()=>{const J=/*TOADO*/{},CAP=['01','06','16','28','45','60'],O=['weapon','armor','helm','gloves','boots','shield'],
 // món nào quyết định nhãn nào trong hình: 1 đầu 2 áo và cánh 3,7 găng 4 giày 5 vũ khí 6 khiên/đai
 NH={1:'helm',2:'armor',3:'gloves',4:'boots',5:'weapon',6:'shield',7:'gloves'},THU=[2,4,6,1,3,5,7],
 SETC={5:2,6:2,7:3,8:3,9:3,10:3,11:4,12:4,13:4,14:5,15:5,16:5},TC=[0,1,2,3,4,4,5],xem={};
 // ---- thăng bậc hình thái: đồ khởi đầu lớn theo cấp của người; chỉ gainXp vượt mốc mới gọi kén, đổi dạng khi kén khép kín
 let KEN=null;const moc=lv=>Math.max(0,CAP.filter(v=>lv>=+v).length-1),kt=now=>KEN?MON.kenep!=null?MON.kenep:(now-KEN.t0)/RKVeil.duration:-1,
 thai=c=>{const h=S.heroes[c];return!h?0:KEN&&KEN.c==c&&!KEN.doi?KEN.tu:moc(h.lv)},
 // tải và mở sẵn hình bậc kế khi rảnh, để lúc lột xác không phải chờ
 tsan={},sanke=(c,now)=>{const h=S.heroes[c];if(!h||!J[c])return;const m=moc(h.lv)+1,k=c+m;if(m>5||tsan[k]==1)return;tsan[k]=tsan[k]||now;if(now-tsan[k]<2500)return;tsan[k]=1;let i=0;for(const v of['n','b','r','g'])if(J[c]._s[v])for(const p of['m_','ml_'])setTimeout(()=>{const n=p+c+'_'+v+CAP[m];tai(n);ANH[n].decode().catch(()=>{})},180*i++)},
 ken=now=>{if(!KEN){sanke(S.cls,now);return-1}if(KEN.c!=S.cls){KEN=null;return-1}let t=kt(now);if(!KEN.doi&&t>=RKVeil.swap){KEN.doi=1;const b=O.map(s=>bac(KEN.c,s));const ready=['n','b','r','g'].filter(v=>J[KEN.c]._s[v]).map(v=>san(KEN.c,v,b)).every(Boolean);if(!ready&&now-KEN.b0<4000){KEN.doi=0;KEN.t0=now-(RKVeil.swap-.005)*RKVeil.duration;t=RKVeil.swap-.005}else MON.refreshGear?.()}if(t>=1){KEN=null;return-1}return t};
 {const g=gainXp;gainXp=function(k,x){const h=S.heroes[k],a=h.lv,r=g.apply(this,arguments);if(k==S.cls&&moc(h.lv)>moc(a)&&J[k]){const n=performance.now();KEN={c:k,tu:moc(a),t0:n,b0:n,doi:0};MON.kenlan=(MON.kenlan||0)+1;KEN.doi=1;const b=O.map(s=>bac(k,s));KEN.doi=0;for(const v of['n','b','r','g'])if(J[k]._s[v])san(k,v,b)}return r}}
 // bật nhảy khi tung chiêu: nhiều nhất một lần mỗi 2,4 giây, chỉ nâng hình, bóng ở lại mặt đất
 let nc=-9e9,nl=-9e9,nok=false;const nhay=()=>{const c=CAM.cast||-9e9;if(c!=nc){nc=c;nok=c-nl>2400;if(nok)nl=c}return nok};
 // bậc hình của một món: theo bộ, rồi theo bậc đồ; ô trống là bộ khởi đầu
 const bac=(c,s)=>xem[s]!=null?xem[s]:(it=>window.CHINH&&!(it&&(it.leg||it.set!=null&&SETC[it.set]!=null))?/* game chính: đồ thường và ô trống mang dáng theo cấp người */Math.max(it?TC[Math.max(0,Math.min(6,it.tier|0))]:0,thai(c)):!it?0:it.hinh!=null?Math.max(it.hinh,thai(c)):it.set!=null&&SETC[it.set]!=null?SETC[it.set]:it.leg?5:TC[Math.max(0,Math.min(6,it.tier|0))])(S.heroes[c]&&S.heroes[c].eq[s]);
 const ANH={},tai=n=>{let a=ANH[n];if(!a){a=ANH[n]=new Image();a.src='xoay-mon/'+n+'2d.webp'}return a.complete&&a.naturalWidth?a:null};
 const san=(c,tam,b)=>{let ok=true;for(const i of new Set(b))for(const p of['m_','ml_'])if(!tai(p+c+'_'+tam+CAP[i]))ok=false;return ok};
 // giữ bộ cũ trên người tới khi hình bộ mới tải xong, tránh chớp
 const giu={};function mac(c,tam){const b=O.map(s=>bac(c,s)),k=c+tam;if(san(c,tam,b))giu[k]=b;return giu[k]||null}
 const on=c=>!window.MONTAT&&!!J[c]&&!!mac(c,'n');
 const GH=new Map(),px=(n,q)=>{const c=document.createElement('canvas');c.width=q[2];c.height=q[3];const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(tai(n),q[0],q[1],q[2],q[3],0,0,q[2],q[3]);return g.getImageData(0,0,q[2],q[3]).data};
 // ghép một khung từ món của nhiều cấp; vũ khí đứng ở đúng tay của áo đang mặc
 function ghep(c,tam,t,b){const id=c+tam+t+b.join('');let R=GH.get(id);if(R){GH.delete(id);GH.set(id,R);return R}
  const q=J[c]._s[tam][t],w=q[2],h=q[3],K={},L={},D=new ImageData(w,h),d=D.data,cap=n=>b[O.indexOf(NH[n])],a2=cap(2);for(const i of new Set(b)){K[i]=px('m_'+c+'_'+tam+CAP[i],q);const l=px('ml_'+c+'_'+tam+CAP[i],q),m=L[i]=new Uint8Array(w*h);for(let j=0;j<m.length;j++)m[j]=Math.round(l[j*4]/30)}
  const of=(J[c]._o||{})[tam=='b'?t[0]:tam=='r'?'r':'_'];let gx=0,gy=0,gn=0;const V5=[];
  for(const n of THU){const i=cap(n),A=K[i],l=L[i];let ox=0,oy=0;if(of&&(n==5||n==7)){ox=of[a2][0]-of[i][0];oy=of[a2][1]-of[i][1]}
   for(let y=0;y<h;y++)for(let x=0,j=y*w;x<w;x++,j++)if(l[j]==n){const X=x+ox,Y=y+oy;if(X<0||Y<0||X>=w||Y>=h)continue;const e=(Y*w+X)*4,f=j*4;d[e]=A[f];d[e+1]=A[f+1];d[e+2]=A[f+2];d[e+3]=255;if(n==7){gx+=X;gy+=Y;gn++}else if(n==5)V5.push(X,Y)}}
  // khe hở nhỏ giữa hai món khác cấp: lấy màu áo cùng hàng
  const l2=L[a2],A2=K[a2];for(let y=0;y<h;y++){let tr=-1;for(let x=0;x<w;x++){const j=y*w+x;if(l2[j]==2){tr=x;continue}if(!l2[j]||d[j*4+3])continue;let p=x+1;while(p<w&&l2[y*w+p]!=2&&p-x<22)p++;const s=tr>=0&&x-tr<22?(p<w&&l2[y*w+p]==2&&p-x<x-tr?p:tr):-1;if(s<0||p>=w||l2[y*w+p]!=2)continue;const f=(y*w+s)*4,e=j*4;d[e]=A2[f];d[e+1]=A2[f+1];d[e+2]=A2[f+2];d[e+3]=255}}
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').putImageData(D,0,0);
  // bản ở bộ nhớ thường cho bước thu hạt: đọc cv trên card làm khựng một khung hình
  const cs=document.createElement('canvas');cs.width=w;cs.height=h;cs.getContext('2d',{willReadFrequently:true}).putImageData(D,0,0);
  let vk=q.slice(6);if(tam=='b'||tam=='r'){vk=[];if(gn&&V5.length){gx/=gn;gy/=gn;let m=-1,tx=0,ty=0;for(let j=0;j<V5.length;j+=2){const e=(V5[j]-gx)**2+(V5[j+1]-gy)**2;if(e>m){m=e;tx=V5[j];ty=V5[j+1]}}vk=[gx,gy,tx,ty]}}
  R={cv,cs,w,h,ax:q[4],ay:q[5],vk,id,P:[...new Set(b)]};if(GH.size>170)GH.delete(GH.keys().next().value);GH.set(id,R);return R}
 // thu về đúng cỡ hạt của quái rồi ép vào bảng màu của các cấp đang mặc
 const HT=new Map(),ht=document.createElement('canvas'),hx=ht.getContext('2d',{willReadFrequently:true}),BM=new Map();
 function bang(c,P){const k=c+P;let r=BM.get(k);if(!r){const s=new Set();P.forEach(i=>{const p=J[c]._p[i];for(let j=0;j<p.length;j+=3)s.add(p[j]<<16|p[j+1]<<8|p[j+2])});r=Uint8Array.from([...s].flatMap(v=>[v>>16,v>>8&255,v&255]));BM.set(k,r)}return r}
 function hat(c,R,s,fx=1){const k=R.id+'|'+s+'|'+fx;let o=HT.get(k);if(o)return o;const w=Math.max(1,Math.round(R.w*s*fx)),h=Math.max(1,Math.round(R.h*s)),P=bang(c,R.P);
  if(ht.width<w||ht.height<h){ht.width=Math.max(ht.width,w);ht.height=Math.max(ht.height,h)}hx.clearRect(0,0,w,h);hx.imageSmoothingEnabled=true;hx.imageSmoothingQuality='high';hx.drawImage(R.cs,0,0,w,h);const D=hx.getImageData(0,0,w,h),d=D.data,nho=new Map();
  for(let i=0;i<d.length;i+=4){if(d[i+3]<=62){d[i+3]=0;continue}d[i+3]=255;const v=(d[i]>>2)<<12|(d[i+1]>>2)<<6|d[i+2]>>2;let b=nho.get(v);if(b==null){let m=1e9;for(let p=0;p<P.length;p+=3){const e=d[i]-P[p],f=d[i+1]-P[p+1],l=d[i+2]-P[p+2],t=e*e*.9+f*f*1.6+l*l*.7;if(t<m){m=t;b=p}}nho.set(v,b)}d[i]=P[b];d[i+1]=P[b+1];d[i+2]=P[b+2]}
  o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').putImageData(D,0,0);if(HT.size>700)HT.delete(HT.keys().next().value);HT.set(k,o);return o}
 // ---- hướng và bước chân
 let lx,ly,lt=0,vx=0,vy=0,pha=0,huong='d',ko0=0,di=0,tdi=-9e9,ox=0,oy=0,vet='',tv=0;const PHEP={mage:1,sage:1,archer:1};
 function theo(now){if(lx==null){lx=CAM.hx;ly=CAM.hy}if(now==lt)return;const dt=Math.max(1,now-lt),dx=CAM.hx-lx,dy=CAM.hy-ly,d=Math.hypot(dx,dy);lx=CAM.hx;ly=CAM.hy;lt=now;
  if(d>1.6||dt>400){vx=vy=0;di=0;vet='';ox=Math.floor(lx);oy=Math.floor(ly);return}// đổi bản đồ hoặc nhảy chỗ: không tính là bước
  const k=1-Math.exp(-dt/70);vx+=(dx/dt*1000-vx)*k;vy+=(dy/dt*1000-vy)*k;const v=Math.hypot(vx,vy);
  if(d>1e-4){pha+=d;tdi=now}di=now-tdi<70&&v>.25;if(!di&&now-tdi>160)pha=0;
  {const X=Math.floor(lx),Y=Math.floor(ly);if(now-tv>1100)vet='';if(X!=ox){vet+='n';tv=now}if(Y!=oy){vet+='d';tv=now}ox=X;oy=Y;vet=vet.slice(-3)}
  // đi bậc thang (ngang, dọc xen kẽ) là đi chéo: giữ nguyên hướng nghiêng, không quay qua quay lại
  const cheo=/dn$|dnd$/.test(vet);
  if(di){const ax=Math.abs(vx),ay=Math.abs(vy),ng=huong=='l'||huong=='r';// đi chéo: nhìn nghiêng theo chiều ngang; chỉ quay mặt/lưng khi đi dọc rõ rệt
   if(ax>=ay*(ng?.42:.62))huong=vx<0?'l':'r';else if(!ng||!cheo)huong=vy<0?'u':'d'}}
 // một chu kỳ hai bước dài bằng đúng quãng bàn chân quét trên đất (đo theo chiều cao người)
 // một vòng = 224 điểm ảnh gốc, người cao 2*_h điểm; đo trong game: người cao 58,2 px khi một ô rộng 28,87 px
 const VONG=()=>225.8/J[S.cls]._h;
 // kéo nhịp chiêu cho khung chạm (.5 phép, .47 cận chiến) rơi đúng lúc trúng; chiêu bay thì đúng lúc buông tay
 const uc=now=>{const D=ADUR[CAM.ck]||900,u=(now-(CAM.cast||-9e9))/D,h=PHEP[S.cls]?.5:.47,r=Math.max(.08,Math.min(.8,((AVD[CAM.ck]||420)-(CAM.roi||0))/D));return u<0||u>=1?u:u<r?u*h/r:h+(u-r)*(1-h)/(1-r)};
 function dang(now){const c=S.cls,ph=PHEP[c],t=(a,q)=>{for(let i=0;i<a.length;i+=2)if(q<a[i])return a[i+1];return'hoi'};theo(now);
  if(B&&B.ko){ko0=ko0||now;return[now-ko0<220?'nga':'nam',0]}ko0=0;
  const u=uc(now),w=(now-(CAM.sw||-9e9))/(IMPACT(c)/.34),h=(now-(CAM.mhit||-9e9))/420;
  const nx=u>=0&&u<1&&nhay()?1:0,cao=nx?3.4:0;if(u>=0&&u<1)return ph?[t([.1,'phep0',.3,'phep1',.5,'phep'+(1+(now/110|0)%2),.55,'chem0',.7,'chem1',.86,'chem2'],u),cao*(u<.3?Math.sin(u/.3*1.57)*34:u<.5?34+Math.sin(now/90):u<.72?34*(1-((u-.5)/.22)**2):0)]
   :[t([.06,'vung0',.13,'vung1',.47,nx?'nhay':'vung2',.52,'chem0',.7,'chem1',.86,'chem2'],u),cao*1.25*(u<.13?0:u<.38?Math.sin((u-.13)/.25*1.57)*26:u<.52?26*(1-((u-.38)/.14)**2):0)];
  if(w>=0&&w<1.25)return[t([.1,'vung0',.2,'vung1',.3,'vung2',.38,'chem0',.65,'chem1',.95,'chem2'],w),0];
  if(h>=0&&h<1)return[h<.5?'dau0':'dau1',0];
  if(di)return['di'+Math.floor(pha/VONG()*8)%8,chayOk(c)&&!(Math.floor(pha/VCHAY*4)%2)?7:0];
  if(view=='battle'&&B&&B.m&&!B.dead)return['thu'+(now/430|0)%2,0];
  return['dung'+(now/280|0)%4,0]}
 // dáng đánh toàn thân (bậc 60): chuỗi 3 đòn, mỗi đòn 4 khung lấy đà, vung, chạm, thu; khung chạm trùng lúc game tính đòn
 // bậc hình dùng cho dáng đánh và chạy: theo áo; vũ khí lệch áo quá một bậc thì giữ dáng ghép cũ
 const BV=['01','06','16','28','45',''],bv=(T,c,b)=>{const k=b&&T&&Math.abs(b[0]-b[1])<2?c+BV[b[1]]:'';return k&&T[k]?k:''};
 const DG={};function khung(c,i){const K=window.DONK&&DONK[c],a=K&&tai('d_'+c);if(!a)return null;const k=c+'.'+i;if(DG[k])return DG[k];const q=K[i];if(!q)return null;const cv=document.createElement('canvas');cv.width=q[2];cv.height=q[3];cv.getContext('2d',{willReadFrequently:true}).drawImage(a,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);return DG[k]={cv,cs:cv,w:q[2],h:q[3],ax:q[4],ay:q[5],vk:q.slice(6),id:'don'+k,P:[5]}}
 const KC={phep0:8,phep1:9,phep2:9,chem0:10,chem1:10,chem2:11},KV={vung0:4,vung1:5,vung2:5,nhay:5,chem0:6,chem1:7,chem2:7};
 function don(c,tam,t,b,now){const kb=bv(window.DONK,c,b);if(MON.epdon!=null)return khung(kb||c,MON.epdon);if(window.DONTAT||tam=='b'||tam=='r'||!kb||!/^(vung|chem|phep|nhay|hoi|thu)/.test(t))return null;const u=uc(now),m=now-(CAM.sw||-9e9),v=window.DON?.tha?.(c)??IMPACT(c);let i=-1;
  if(u>=0&&u<1)i=(PHEP[c]?KC:KV)[t]??-1;else if(m>=0&&m<v+270)i=(CAM.swn||0)%3*4+(m<v*.55?0:m<v-12?1:m<v+95?2:3);MON.kd=i;return i<0?null:khung(kb,i)}
 // chạy: 4 khung một vòng hai sải, hàng 0 nghiêng, 1 trước mặt, 2 sau lưng
 const VCHAY=2.3,chayOk=c=>{const k=bv(window.CHAYK,c,mac(c,'n'));return k&&window.CHAYK?.[k]?.length===12?k:''};
 const CG={};function chay(c,i){const K=window.CHAYK&&CHAYK[c],a=K&&tai('r_'+c);if(!a)return null;const k=c+'.'+i;if(CG[k])return CG[k];const q=K[i];if(!q)return null;const cv=document.createElement('canvas');cv.width=q[2];cv.height=q[3];cv.getContext('2d',{willReadFrequently:true}).drawImage(a,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);return CG[k]={cv,cs:cv,w:q[2],h:q[3],ax:q[4],ay:q[5],vk:q.slice(6),id:'chay'+k,P:[5]}}
 // lăn né: 4 khung, nghiêng theo hướng lăn
 const LG={},lanKhung=(c,now)=>{const u=window.NE?NE.lan(now):-1;if(u<0)return null;const k=bv(window.LANK,c,mac(c,'n')),K=k&&LANK[k],a=K&&tai('l_'+k);if(!a)return null;const i=u<.2?0:u<.45?1:u<.72?2:3,d=k+'.'+i;if(LG[d])return LG[d];const q=K[i],cv=document.createElement('canvas');cv.width=q[2];cv.height=q[3];cv.getContext('2d',{willReadFrequently:true}).drawImage(a,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);return LG[d]={cv,cs:cv,w:q[2],h:q[3],ax:q[4],ay:q[5],vk:[],id:'lan'+d,P:[...new Set(mac(c,'n'))]}};
 // chọn tấm hình: đi và đứng theo 4 hướng; ra đòn, thủ, trúng đòn luôn quay ngang về phía quái
 function chon(now){const c=S.cls;let[t,up]=dang(now),h=MON.ep||huong,tam='n',lat=false;const danh=!/^d[iu]/.test(t);if(MON.epdang){t=MON.epdang;up=0}const kn=ken(now);if(kn>=0){t='dung0';up=RKVeil.lift(kn)*350;h='d'}
  if(danh)h=(view=='battle'&&B&&B.m?CAM.flip:h=='l')?'l':'r';
  if(!danh&&(h=='u'||h=='d')){tam='b';t=(h=='u'?'l':'t')+t}
  else if(h=='l'){if(!danh&&J[c]._s.r&&mac(c,'r')){tam='r';t='r'+t}else lat=true}
  if(tam=='n'&&window.GIO&&/^(dung|thu)/.test(t)&&typeof BS!='undefined'&&BS.n>=8&&CANH.key===2&&view=='battle'){const n=t.replace(/\d/,'')+(lat?'n':'p')+(now/(t[0]=='d'?280:215)|0)%4;if(J[c]._s.g[n]&&mac(c,'g')){tam='g';t=n}}
  let b=mac(c,tam);if(!b){if(tam=='b'||tam=='r'){lat=h=='l';t=t.slice(1)}tam='n';b=mac(c,'n')}
  let R=null;{const l=view=='battle'&&!MON.ep&&!MON.epdang&&kn<0?lanKhung(c,now):null;if(l){MON.ten='lan';return{R:l,t:'lan',up:0,lat:NE.trai,b:mac(c,'n')||b,kn,z:350/J[c]._h}}}
  if(/di\d$/.test(t)&&!MON.ep&&chayOk(c)){R=chay(chayOk(c),(h=='u'?8:h=='d'?4:0)+Math.floor(pha/VCHAY*4)%4);if(R){tam='n';lat=h=='l'}}R=R||don(c,tam,t,b,now)||ghep(c,tam,t,b);MON.ten=t;MON.huong=h;return{R,t,up,lat,b,kn,z:350/J[c]._h}}
 // cánh ở hình nghiêng là lớp riêng, vỗ nhẹ; mặt trước, lưng, trái có cánh vẽ liền
 function canh(q,now,gap){const c=S.cls,C=J[c]._s.n.canh;if(!C||q.b[1]<3||q.R.vk.length<6)return null;const nh=now-(CAM.cast||-9e9)<700||now-(CAM.sw||-9e9)<260,v=Math.sin(now/(nh?95:430))*(nh?.16:.07),R=ghep(c,'n','canh',q.b.map(()=>q.b[1]));return{R,k:gap,fx:Math.round((1+v)*25)/25,X:q.R.vk[4]-q.R.ax,Y:q.R.vk[5]-q.R.ay,lx:C[6],ly:C[7]}}
 let gk=1,gt=0;const gap=()=>{const n=performance.now(),d=view=='battle'&&B&&B.m?.62:1;gk+=Math.max(-1,Math.min(1,(n-gt)/180))*(d-gk);gt=n;return Math.abs(d-gk)<.02?gk=d:Math.round(gk*20)/20},tam=document.createElement('canvas');let tx;
 const cu={draw:X2D.draw,bong:X2D.bong,mat:X2D.mat,nguoi:X2D.nguoi};
 // hình mới đã có cánh vẽ liền: chỉ mượn ánh sáng vũ khí, không vẽ thêm cánh đời cũ phía sau
 const phuMoi=(g,img,...a)=>{const L=img.lay;if(!L)return;const w=L.wr;L.wr=0;try{X2D.phu(g,img,...a)}finally{L.wr=w}};
 // ánh sáng vũ khí mượn đúng hàm cũ, theo chiều hình đang vẽ
 function sang(g,img,now,q,tr){if(q.R.vk.length<4)return;const m=g.getTransform(),ng=m.a<0;g.save();if(ng!=q.lat){g.translate(img.width,0);g.scale(-1,1)}phuMoi(g,img,now,{t:q.R.id,ax:q.R.ax,ay:q.R.ay,z:q.z,by:img.height-8,up:q.up,vk:q.R.vk},tr);g.restore()}
 // chạm đất sau cú nhảy: vài hạt bụi pixel toả hai bên
 function bui(g,x,y,now){if(!nok)return;const ph=PHEP[S.cls],v=(now-nl-(ph?.72:.52)*(ADUR[CAM.ck]||900))/300;if(v<0||v>=1)return;g.save();g.globalAlpha*=.75*(1-v);for(let i=0;i<14;i++){const k=i%2?1:-1,r=30+v*(46+i*7),e=i%3?8:12;g.fillStyle=i%4?'#e8dcc0':'#fffbe8';g.fillRect(Math.round(x+k*r-e/2),Math.round(y-4-Math.sin(v*3.14)*(6+i%5*7)),e,e)}g.restore()}
 // kén vẽ ở lưới 1:1 của Codex rồi phóng nguyên hạt, không để lộ khe giữa các hàng
 const cho={};/* đợi hình tải lần đầu, không chớp hình cũ */const vc=document.createElement('canvas');vc.width=320;vc.height=280;const vg=vc.getContext('2d');
 function veil(g,c,x,y,t,tr){vg.clearRect(0,0,320,280);RKVeil.paint(vg,c,160,182,96,t,tr);const k=350/96;g.save();g.imageSmoothingEnabled=false;g.drawImage(vc,x-160*k,y-182*k,320*k,280*k);g.restore()}
 // dựng sẵn dáng chiến đấu lúc rảnh, mỗi lượt một dáng, để đòn đầu tiên không khựng
 let sanK='',ron=0;const RANH=f=>typeof requestIdleCallback=='function'?requestIdleCallback(f,{timeout:400}):setTimeout(f,60);
 function dungSan(c,b,s){const k=c+b.join('')+'|'+s;if(k==sanK)return;sanK=k;const kd=bv(window.DONK,c,b),kc=bv(window.CHAYK,c,b),L=Object.keys(J[c]._s.n).filter(t=>/^(thu|vung|chem|phep|hoi|dau|nhay)/.test(t)).concat(kd?[...Array(12).keys()]:[],kc?[...Array(12).keys()].map(i=>i+12):[]),id=++ron,B0=[...b];const lam=()=>{if(id!=ron||S.cls!=c||!L.length)return;const t=L.shift();if(window.LANK){const k=bv(LANK,c,B0);if(k)tai('l_'+k)}try{const r=typeof t=='number'?(t<12?khung(kd,t):chay(kc,t-12)):ghep(c,'n',t,B0);if(r)hat(c,r,s)}catch(e){return}RANH(lam)};RANH(lam)}
 X2D.draw=(g,img,now)=>{if(!on(S.cls)){if(window.CHINH&&J[S.cls]&&now-(cho[S.cls]=cho[S.cls]||now)<4000)return true;return cu.draw.call(X2D,g,img,now)}const c=S.cls,q=chon(now),m=g.getTransform(),sc=Math.hypot(m.a,m.b)||1,n=window.PXN||(sc*300<165?1:Math.max(2,Math.round(sc*300/135))),s=Math.round(sc*q.z/n*96)/96,X=img.width/2,y=img.height-8-q.up,o=hat(c,q.R,s);if(view=='battle'&&q.t[0]!='b')dungSan(c,mac(c,'n')||q.b,s);
  X2D.px=s*130;X2D.n=n;X2D.ten=q.t;X2D.k=c+q.b.join('');MON.caoman=J[c]._h*s*n;MON.vt=[m.a*X+m.c*y+m.e,m.b*X+m.d*y+m.f];
  bui(g,X,img.height-8,now);if(q.kn>=0)veil(g,c,X,y,q.kn,false);sang(g,img,now,q,false);g.save();g.setTransform(q.lat?-1:1,0,0,1,Math.round(m.a*X+m.c*y+m.e),Math.round(m.b*X+m.d*y+m.f));g.imageSmoothingEnabled=false;
  const C=canh(q,now,gap());if(C){const cs=Math.round(s*C.k*96)/96,cc=hat(c,C.R,cs,C.fx);g.drawImage(cc,Math.round(C.X*s-C.lx*cs*C.fx)*n,Math.round(C.Y*s-C.ly*cs)*n,cc.width*n,cc.height*n)}
  g.drawImage(o,-Math.round(q.R.ax*s)*n,-Math.round(q.R.ay*s)*n,o.width*n,o.height*n);g.restore();sang(g,img,now,q,true);if(q.kn>=0)veil(g,c,X,y,q.kn,true);return true};
 X2D.bong=(img,now)=>{if(!on(S.cls))return cu.bong.call(X2D,img,now);const q=chon(now),W=img.width,H=img.height;if(tam.width!=W||tam.height!=H){tam.width=W;tam.height=H;tx=tam.getContext('2d')}tx.setTransform(1,0,0,1,0,0);tx.clearRect(0,0,W,H);if(CAM.flip&&!q.lat){tx.translate(W,0);tx.scale(-1,1)}const z=q.z,C=canh(q,now,gap());if(C)tx.drawImage(C.R.cv,W/2+C.X*z-C.lx*z*C.k,H-8+C.Y*z-C.ly*z*C.k,C.R.w*z*C.k,C.R.h*z*C.k);tx.drawImage(q.R.cv,W/2-q.R.ax*z,H-8-q.R.ay*z,q.R.w*z,q.R.h*z);return tam};
 // ảnh đại diện và ô Nhân vật: cùng món đang mặc
 const mt=document.createElement('canvas');
 X2D.mat=cv=>{const c=S.cls;if(!J[c])return cu.mat.call(X2D,cv);const b=mac(c,'n');if(!b)return 0;const R=ghep(c,'n','dung0',b),[u,v,n]=J[c]._m,N=cv.width,k=Math.max(1,Math.round(N/n)),w=Math.ceil(N/k),y=mt.getContext('2d'),q={R,b,z:1};mt.width=mt.height=w;const C=canh(q,0,1);y.imageSmoothingEnabled=false;const X=Math.round(w/2-u),Y=Math.round(w/2+J[c]._h-v);if(C)y.drawImage(C.R.cv,Math.round(X+C.X-C.lx),Math.round(Y+C.Y-C.ly));y.drawImage(R.cv,Math.round(X-R.ax),Math.round(Y-R.ay));const g=cv.getContext('2d');g.clearRect(0,0,N,N);g.imageSmoothingEnabled=false;g.drawImage(mt,0,0,w*k,w*k);cv._k=X2D.k=c+b.join('');return 1};
 X2D.nguoi=(cv,now)=>{const c=S.cls;if(!J[c])return cu.nguoi.call(X2D,cv,now);const b=mac(c,'n');if(!b)return 0;const R=ghep(c,'n','dung'+(now/280|0)%4,b),q={R,b,z:2,up:0,lat:false},f=figCanvas(c),g=cv.getContext('2d'),X=cv.width/2,Y=cv.height-4;g.clearRect(0,0,cv.width,cv.height);
  const p=tr=>{if(!f||!f.lay)return;g.save();g.translate(X-f.width/2,0);phuMoi(g,f,now,{t:R.id,ax:R.ax,ay:R.ay,z:2,by:Y,up:0,vk:R.vk},tr);g.restore()};p(false);g.imageSmoothingEnabled=false;const C=canh(q,now,1);if(C)g.drawImage(C.R.cv,Math.round(X+(C.X-C.lx*C.fx)*2),Math.round(Y+(C.Y-C.ly)*2),Math.round(C.R.w*C.fx)*2,C.R.h*2);g.drawImage(R.cv,Math.round(X-R.ax*2),Math.round(Y-R.ay*2),R.w*2,R.h*2);p(true);return 1};
 return{J,xem,bac,on,mac,O,CAP,ghep,get di(){return di},get ken(){return KEN&&kt(performance.now())},get nhay(){return nok?nl:0},thai,get v(){return[vx,vy]},get pha(){return pha},get nhip(){return S.cls&&on(S.cls)?Math.floor(pha/VONG()*2):null},GH,HT}})();
/* bản thử: đồ khởi đầu mang hình đúng cấp chọn trên link; món nhặt hay thay sau đó theo cấp của chính món */
if(window.T0){const o=T0,gan=(c,lv)=>{const i=Math.max(0,[1,6,16,28,45,60].filter(v=>lv>=v).length-1);for(const it of Object.values(S.heroes[c].eq))if(it)it.hinh=i};if(S&&S.cls)gan(S.cls,S.heroes[S.cls].lv);T0=(c,lv,...a)=>{const t=o(c,lv,...a);gan(c,lv);return t}}
// thử lên cấp bằng đúng đường kinh nghiệm của game: 1 = một cấp, 2 = tới mốc hình thái kế; dữ liệu thử, không ghi bản lưu
MON.lencap=n=>{const h=S.heroes[S.cls],m=n==2?MON.CAP.map(Number).find(v=>v>h.lv):h.lv+1;if(!m||h.lv>=60)return 0;let x=-h.xp;for(let l=h.lv;l<m;l++)x+=need(l);gainXp(S.cls,x);/* vẽ lại số cấp, máu, kinh nghiệm trên HUD như sau khi hạ quái */if(view=='battle')renderBattle();else render();return h.lv};
/* ---- bảng thử đồ của bản thử: bấm mũi tên đổi hình từng món, không đổi chỉ số ---- */
(()=>{const T={weapon:['Vũ khí','Weapon'],armor:['Áo, cánh','Armor, wings'],helm:['Mũ','Helm'],gloves:['Găng','Gloves'],boots:['Giày','Boots'],shield:['Khiên, đai','Shield, belt']},en=()=>typeof UI!='undefined'&&UI=='en',L=(a,b)=>en()?b:a;
 const e=document.createElement('div');e.id='thudo';e.innerHTML='<style>#thudo{position:fixed;left:12px;top:50%;transform:translateY(-50%);z-index:60;font-size:13px;line-height:1.2;font-weight:600;color:#f3e6c4;user-select:none}#thudo button{font:inherit;color:inherit;background:#3a2a1c;border:2px solid #8a6a3a;cursor:pointer;padding:5px 9px;image-rendering:pixelated}#thudo button:hover{background:#5a4026}#thudo .b{display:none;margin-top:6px;padding:8px;background:rgba(24,16,12,.93);border:2px solid #8a6a3a;width:212px}#thudo.mo .b{display:block}#thudo .h{display:flex;align-items:center;gap:6px;margin:4px 0}#thudo .h span{flex:1}#thudo .h b{width:34px;text-align:center;color:#ffd45a}#thudo .h button{padding:3px 8px}#thudo .c button{padding:4px 7px;margin:6px 4px 0 0}#thudo small{display:block;margin-top:8px;color:#c9b48a;font-weight:400}#thudo .b{max-height:calc(100dvh - 64px);overflow:auto;box-sizing:border-box;overscroll-behavior:contain}@media(max-width:640px){#thudo.mo{left:2%;right:2%;top:1%;transform:none}#thudo.mo .b{width:100%;max-height:32dvh;display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:5px}#thudo .h{gap:2px;margin:0;font-size:11px}#thudo .h b{width:18px}#thudo .h button{padding:4px 6px}#thudo .c,#thudo small{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:4px}#thudo .c button{margin:0;padding:4px 6px}#thudo small{margin:0}}@media(max-height:540px){#thudo.mo{top:4px;left:4px;right:auto;transform:none}#thudo.mo .b{display:block;width:min(212px,33vw);max-height:calc(100dvh - 52px)}} </style><button class="m"></button><div class="b"></div>';
 const ve=()=>{e.querySelector('.m').textContent=L('Thay đồ','Change gear');e.querySelector('.b').innerHTML=MON.O.map(s=>`<div class="h"><span>${L(...T[s])}</span><button data-s="${s}" data-d="-1">◀</button><b>${+MON.CAP[MON.bac(S.cls,s)]}</b><button data-s="${s}" data-d="1">▶</button></div>`).join('')+`<div class="c">${MON.CAP.map((c,i)=>`<button data-b="${i}">${+c}</button>`).join('')}</div><div class="c"><button data-r="1">${L('Theo đồ đang mặc','Use equipped')}</button><button data-t="1">${L('Mở tủ đồ','Open wardrobe')}</button></div><div class="c"><button data-l="1">${L('Lên 1 cấp','Level up')}</button><button data-l="2">${L('Lên bậc kế','Next form')}</button></div><small>${L('Số là cấp của món. Chỉ đổi hình, không đổi chỉ số.','Numbers are item levels. Looks only, stats stay.')}</small>`};
 e.addEventListener('mousedown',v=>v.preventDefault());e.addEventListener('click',v=>{const b=v.target.closest('button');if(!b)return;const d=b.dataset;if(b.className=='m'){e.classList.toggle('mo');MON.mo=1}else if(d.s)MON.xem[d.s]=(MON.bac(S.cls,d.s)+ +d.d+6)%6;else if(d.b)MON.O.forEach(s=>MON.xem[s]=+d.b);else if(d.r)MON.O.forEach(s=>delete MON.xem[s]);else if(d.t)openTab('party');else if(d.l){if(S.heroes[S.cls].lv<60){MON.O.forEach(s=>delete MON.xem[s]);MON.lencap(+d.l)}}ve()});
 MON.refreshGear=()=>{if(e.isConnected&&e.classList.contains('mo'))e.querySelectorAll('.h b').forEach((label,i)=>{label.textContent=String(+MON.CAP[MON.bac(S.cls,MON.O[i])])})};
 if(window.CHINH)return;const vao=()=>{if(typeof S!='undefined'&&S&&S.cls&&window.VAOXONG){ve();document.body.append(e)}else setTimeout(vao,300)};vao()})();
