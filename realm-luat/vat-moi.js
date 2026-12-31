/* Vật phẩm và NPC trong vùng đánh: rương gỗ nẹp sắt, giếng đá, NPC pixel; phủ tuyết, cát, rêu, tro theo vùng.
   Chỉ đổi hình vẽ: vị trí, va chạm, cách tương tác giữ nguyên. Hình gốc lấy từ kiem-phim-assets. */
window.VAT=(()=>{
const LOP={11:'tuyet',15:'tuyet',8:'cat',6:'cat',2:'reu',5:'reu',7:'reu',9:'reu',10:'da',12:'toi',13:'toi',14:'tro',17:'toi'};
const PHU={tuyet:['#f4fbff','#cfe4f2','#9dbdd6'],cat:['#ecca86','#d3a863','#b0834a'],reu:['#86a548','#5f8238','#43632c'],da:['#9aa0a4','#7b8288','#5d646c'],toi:['#6a5a86','#51436c','#3a3052'],tro:['#8d7f78','#6d605b','#4d423f']};
// ánh sáng vùng nhuộm nhẹ lên vật để hòa với cảnh
const ANH={tuyet:'#dcebfa',cat:'#fff0d0',reu:'#eef6dc',da:'#d8dce6',toi:'#cfc4ea',tro:'#f4dccb'};
const rn=(x,y)=>{const v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v)},M={};
function lam(ten,file,z,o={}){
 const lop=LOP[z]||'',k=ten+lop;if(M[k])return M[k];
 const src=im(file);if(!okI(src))return src;
 const w=src.naturalWidth,h=src.naturalHeight,le=Math.round(h*.05),c=document.createElement('canvas');c.width=w+le*2;c.height=h+le;
 const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,le,le);
 const I=g.getImageData(0,0,c.width,c.height),d=I.data,W=c.width,H=c.height,A=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&d[(y*W+x)*4+3]>110;
 // nẹp vàng thành sắt; vùng ổ khóa giữa thân giữ vàng cho sáng
 if(o.sat)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(!d[i+3])continue;const r=d[i],gg=d[i+1],b=d[i+2];
  const u=(x-le)/w,v=(y-le)/h,khoa=u>.2&&u<.42&&v>.36&&v<.68;
  if(!khoa&&r>135&&gg>r*.665&&b<gg*.8){const l=(r*.34+gg*.56+b*.1)/255,q=Math.pow(l,1.15);d[i]=44+165*q;d[i+1]=52+172*q;d[i+2]=66+178*q}
  else if(khoa&&r>120&&gg>r*.56){d[i]=Math.min(255,r*1.12);d[i+1]=Math.min(255,gg*1.1)}}
 // người: nâng sáng vùng tối để còn đọc được mặt và áo khi thu nhỏ
 if(o.nguoi)for(let i=0;i<d.length;i+=4)if(d[i+3]){const m=Math.max(1,d[i],d[i+1],d[i+2]),q=Math.min(255,262*Math.pow(m/255,ten=='buon'?.5:.62))/m;for(let k=0;k<3;k++)d[i+k]*=q};
 g.putImageData(I,0,0);
 if(lop){
  const t=ANH[lop];g.save();g.globalCompositeOperation='multiply';const c2=document.createElement('canvas');c2.width=W;c2.height=H;const g2=c2.getContext('2d');g2.fillStyle=t;g2.fillRect(0,0,W,H);g2.globalCompositeOperation='destination-in';g2.drawImage(c,0,0);g.globalAlpha=.8;g.drawImage(c2,0,0);g.restore();
  if(!o.nguoi){
   // ô phủ theo hạt: mép trên của mỗi mặt nhô ra ngoài nền trời, dày mỏng không đều
   const n=Math.max(3,Math.round(h/46)),P=PHU[lop],day=lop=='tuyet'?4.2:lop=='cat'?1.5:1.7,ti=lop=='tuyet'?.97:lop=='reu'?.5:.42;
   for(let x=0;x<W;x+=n){let y=0;while(y<H&&!A(x+(n>>1),y))y++;if(y>=H*.9)continue;const X=x/n,q=.55+.45*Math.sin(X*.8)+.4*rn(X,3);
    if(rn(X>>1,7)<ti){const m=Math.max(1,Math.round(day*(.45+.55*q)));for(let j=lop=='tuyet'?-1:0;j<m;j++){const yy=Math.floor(y/n)*n+j*n;if(yy<0)continue;g.fillStyle=P[j<m*.45?0:j<m-1?1:2];g.fillRect(x,yy,n,n)}}
    // đống tuyết, cát, rêu ôm chân
    let b=H-1;while(b>0&&!A(x+(n>>1),b))b--;const r=Math.abs((x-W/2)/(W/2)),cao=Math.round((lop=='tuyet'?3.4:2.2)*(1-r*r*.5)*(.5+.8*rn(X,11)));
    if(ten=='gieng'&&b>H*.55)for(let j=0;j<cao;j++){g.fillStyle=P[j==cao-1?0:j?1:2];g.fillRect(x,Math.floor(b/n)*n-j*n,n,n)}}
  }}
 // cắt lề trống dưới đáy: đáy hình chạm đúng điểm đứng trên đất
 const E=g.getImageData(0,0,W,H).data;let day=H;do{day--;let n=0;for(let x=0;x<W;x++)if(E[(day*W+x)*4+3]>110)n++;if(n>W*.06)break}while(day>H*.6);
 const f=document.createElement('canvas');f.width=W;f.height=day+1;f.getContext('2d').drawImage(c,0,0);
 f.naturalWidth=W;f.naturalHeight=day+1;f.complete=true;f.src='vat:'+k;return M[k]=f}
return{
 on:!/[?&]vat=0/.test(location.search),
 hinh(t,z){return t=='chest'?lam('bau','c_chest.webp',z):t=='loot'?lam('go','c_chest.webp',z,{sat:1}):t=='spring'?lam('gieng','c_well2.webp',z):t=='merchant'?lam('buon','npc_thuong_nhan.png',z,{nguoi:1}):lam('tien','npc_tien.png',z,{nguoi:1})},
 M}
})();
/* Núi Tuyết, Cung Điện Băng: thông tán lệch từng cành phủ tuyết, vách đá nhiều bậc có mép tuyết, cụm băng nhọn.
   Dựng trong đúng chỗ và tầm vóc vật cũ nên va chạm không đổi. */
window.TUYET=(()=>{
const on=!/[?&]vat=0/.test(location.search),{sin,cos,max,min,PI}=Math;
function xuc(x,z){let s=(Math.imul(x*97+13|0,73856093)^Math.imul(z*89+7|0,19349663))>>>0||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function lo(){const L={};return{
 tri(c,a,b,d,o){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],m=[(a[0]+b[0]+d[0])/3-o[0],(a[1]+b[1]+d[1])/3-o[1],(a[2]+b[2]+d[2])/3-o[2]];
  (L[c]||(L[c]=[])).push(...a,...(n[0]*m[0]+n[1]*m[1]+n[2]*m[2]<0?[...d,...b]:[...b,...d]))},
 ra(T,P){for(const c in L){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L[c],3));P(g,+c,0,0,0,1,1,1)}}}}
function thong(h,r,G){
 const nx=(r()-.5)*.07,nz=(r()-.5)*.05,gio=r()*6.28,XA=[0x1f4c4e,0x285d55,0x173c47],N=7;
 for(let i=0;i<5;i++){const a=i*1.2566,b=a+1.2566,R=.05*h,o=[0,h*.2,0],q=(k,y,s)=>[cos(k)*R*s+nx*y,y,sin(k)*R*s+nz*y];const A=q(a,-.1,1.25),B=q(b,-.1,1.25),C=q(a,h*.5,.6),D=q(b,h*.5,.6);G.tri(0x5a3b30,A,B,C,o);G.tri(0x5a3b30,B,D,C,o)}
 for(let i=0;i<N;i++){
  const t=i/(N-1),y=h*(.2+.66*t),R=h*(.29*Math.pow(1-t,.8)+.055),n=8-Math.round(t*4),a0=r()*6.28;
  for(let j=0;j<n;j++){
   if(i&&i<N-1&&r()<.09)continue;
   const a=a0+(j+(r()-.5)*.55)*6.283/n,l=R*(.74+.4*r()+.17*cos(a-gio)),w=l*(.36+.1*r())+.03*h,ca=cos(a),sa=sin(a),cx=nx*y,cz=nz*y,y0=y+h*(.085+.02*r()),y1=y0-l*.2,y2=y0-l*(.55+.22*r());
   const V=(d,s,yy)=>[cx+ca*d-sa*s,yy,cz+sa*d+ca*s],g=V(0,0,y0+h*.03),L=V(l*.56,-w,y1-.07*h*.5),Q=V(l*.56,w,y1-.07*h*.5),p=V(l,0,y2),u=V(l*.5,0,y1+h*.032),v=V(l*.45,0,y1-h*.05),o=V(l*.5,0,y1-h*.012),c=XA[(i+j)%3];
   for(const m of[u,v]){G.tri(c,g,L,m,o);G.tri(c,L,p,m,o);G.tri(c,p,Q,m,o);G.tri(c,Q,g,m,o)}
   // tuyết đọng trên lưng cành, mép lệch
   const e=.026*h,k=.62+.3*r(),k2=.62+.3*r(),S=V(0,0,y0+h*.045),SL=V(l*.5,-w*k,y1-h*.004),SR=V(l*.54,w*k2,y1-h*.004),SP=V(l*(.8+.12*r()),0,y2+(y1-y2)*.3+e*.7),SU=V(l*.46,(r()-.5)*w*.4,y1+h*.032+e),oo=V(l*.4,0,y1-h*.2),s1=0xffffff,s2=0xc2daf5;
   const toi=cos(a-2.4)>.1;G.tri(toi?s2:s1,S,SL,SU,oo);G.tri(toi?s2:s1,SL,SP,SU,oo);G.tri(s1,SP,SR,SU,oo);G.tri(s1,SR,S,SU,oo);
  }}
 const y=h*.86,o=[nx*y,y,nz*y],top=[nx*h*1.03+.05*h*(r()-.5),h*1.04,nz*h];for(let i=0;i<5;i++){const a=i*1.2566,q=(k,yy,R)=>[nx*yy+cos(k)*R,yy,nz*yy+sin(k)*R];G.tri(i%2?0xffffff:0xc2daf5,q(a,h*.89,h*.055),q(a+1.2566,h*.89,h*.055),top,o)}
}
function vach(h,r,G){
 const DA=[0x6483aa,0x4d6b98,0x7b97b6,0x587aa4],CH=[0x3b5688,0x344a7c],S1=0xffffff,S2=0xbcd6f4;
 const khoi=(ox,oz,H,R)=>{
  const n=7,a0=r()*6.28,J=Array.from({length:n},()=>.72+.52*r()),nx=(r()-.5)*1.1,nz=(r()-.5)*.6,b1=.26+.13*r(),b2=.6+.13*r();
  const M=[[-.03,1.42],[b1,1.12],[b1,.98],[b2,.66],[b2,.54],[.9+.1*r(),.17]];
  const V=(k,m,e=1,dy=0)=>{const[t,s]=M[m],a=a0+k*6.283/n+.09*sin(k*3+m),q=R*s*e*(J[(k%n+n)%n]+.07*sin(k*5+m*2)),y=H*t+dy;return[ox+nx*t+cos(a)*q,y,oz+nz*t+sin(a)*q]};
  for(let m=0;m<5;m+=2)for(let k=0;k<n;k++){const A=V(k,m),B=V(k+1,m),C=V(k,m+1),D=V(k+1,m+1),o=[ox,H*(M[m][0]+M[m+1][0])/2,oz],c=m==0&&k%2?CH[k%4>>1]:DA[(k*2+m)%4];G.tri(c,A,B,C,o);G.tri(DA[(k+m+1)%4],B,D,C,o)}
  // tuyết trên mỗi bậc: mép chảy xuống dài ngắn khác nhau
  for(const m of[1,3,5])for(let k=0;k<n;k++){const d=j=>-H*(.025+.06*J[(j*3+m)%n]*(1+sin(j*4+m))*.7),A=V(k,m,1.07),B=V(k+1,m,1.07),A2=V(k,m,1.09,d(k)),B2=V((k+1),m,1.09,d((k+1)%n)),o=[ox,H*M[m][0]-.4,oz],s=k%3==1?S2:S1;
   G.tri(S2,A2,B2,A,o);G.tri(s,B2,B,A,o);
   if(m<5){const C=V(k,m+1,.96,H*.022),D=V(k+1,m+1,.96,H*.022);G.tri(s,A,B,C,o);G.tri(S1,B,D,C,o)}else G.tri(s,A,B,[ox+nx,H*1.03,oz+nz],o)}
 };
 const p=r()<.5?-1:1;khoi(-.15*p,-.1,h*(.74+.14*r()),1.5);khoi(1.15*p,.3,h*(.4+.14*r()),1.25);khoi(-1.2*p,.42,h*(.22+.14*r()),1.15);
}
function bang(h,r,G){
 const C=[0x7fd0ee,0x55a9d6,0xb5ecfa,0x3f86bd];
 for(let i=0;i<5;i++){const a=i?i*1.57+r():0,d=i?.34+.2*r():0,H=h*(i?.42+.3*r():1.02),R=(i?.2:.32)*(.8+.3*r())*min(1.6,.6+h*.22),ox=cos(a)*d,oz=sin(a)*d*.8,tx=ox+cos(a)*H*(i?.36:.06),tz=oz+sin(a)*H*(i?.3:.05),n=5,o=[(ox+tx)/2,H*.4,(oz+tz)/2],q=(k,t,s)=>[ox+(tx-ox)*t+cos(k*1.2566+i)*R*s,H*t-.05,oz+(tz-oz)*t+sin(k*1.2566+i)*R*s];
  for(let k=0;k<n;k++){const c=C[(k+i)%4],A=q(k,0,.8),B=q(k+1,0,.8),D=q(k,.7,1),E=q(k+1,.7,1);G.tri(c,A,B,D,o);G.tri(c,B,E,D,o);G.tri(k%2?0xe9fbff:0xa6e2f6,D,E,[tx,H,tz],o)}}
}
return{on,ve(t,h,q){const f={pine:thong,cliff:vach,gem:bang}[t];if(!on||!f)return false;const G=lo();f(h,xuc(q.x,q.z),G);G.ra(q.T,q.P);return true}}
})();
