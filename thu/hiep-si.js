/* ===== Thánh kỵ sĩ: chuyển động có trọng lượng, áo choàng trễ nhịp, hiệu ứng đánh =====
   Mẫu: video Gunslinger (vệt chém lửa, tia lửa, đất nứt, số xếp chồng kèm tổng, giọt sáng bay về người).
   Chỉ đổi hình, không đổi sát thương hay luật. ?fx=cu để xem lại bản cũ. */
const HIEPSI=(()=>{if(new URLSearchParams(location.search).get('fx')==='cu')return null;
 const T=THREE,{sin,cos,exp,PI,min,max,abs,floor,hypot,random:rd}=Math,kep=(v,a,b)=>max(a,min(b,v)),em=t=>t<=0?0:t>=1?1:t*t*(3-2*t),la=()=>S&&S.cls==='paladin',tran=()=>la()&&view==='battle'&&!!RK.frame?.three;
 // ---------- bộ phận mô hình ----------
 const mid=Azure.root.children[0],body=mid.children.find(c=>c.isGroup),bp={};{const m=mid.children.filter(c=>c!==body),b=[...body.children];for(const n of Object.keys(KnightParts))bp[n]=(n.startsWith('boot')?m:b).shift()}
 // ---------- áo choàng: 9 hàng vải, hàng dưới đuổi theo hàng trên ----------
 const HG=9,CT=7,DAI=.95/HG,vai=new T.Group(),geo=new T.BufferGeometry(),pos=new Float32Array((HG+1)*(CT+1)*3),mau=new Float32Array(pos.length),idx=[];
 {const dem={};for(const r of KnightParts.cape[1])dem[r[9]]=(dem[r[9]]||0)+1;const L=Object.keys(dem).sort((a,b)=>dem[b]-dem[a]).map(c=>new T.Color(isNaN(c)?c:+c));const xanh=L.find(c=>c.b>c.r*1.4&&c.b>.12)||new T.Color(0x2350b4),sam=xanh.clone().multiplyScalar(.6),vang=new T.Color(0xe0a640);
  for(let i=0;i<=HG;i++)for(let j=0;j<=CT;j++){const c=i===HG||j===0||j===CT?vang:j%2?xanh:sam;c.toArray(mau,(i*(CT+1)+j)*3);if(i<HG&&j<CT){const a=i*(CT+1)+j;idx.push(a,a+CT+1,a+1,a+1,a+CT+1,a+CT+2)}}}
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(mau,3));geo.setIndex(idx);
 const ao=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));ao.castShadow=true;ao.frustumCulled=false;vai.position.copy(bp.cape.position);vai.add(ao);body.add(vai);bp.cape.visible=false;
 const g1=new Float32Array(HG),v1=new Float32Array(HG),g2=new Float32Array(HG),v2=new Float32Array(HG);
 function vai_(dt,lui,ngang,t){const n=max(1,Math.ceil(dt/.008)),h=min(dt,.05)/n;for(let k=0;k<n;k++)for(let i=0;i<HG;i++){const e=i/HG,gio=.05*sin(t*.0023+i*.7)+.03*sin(t*.0051+i*1.3),d1=i?g1[i-1]*.97+gio*.35:lui,d2=i?g2[i-1]*.95:ngang,K=i?260-120*e:190,D=i?15:17;
   v1[i]+=((d1-g1[i])*K-v1[i]*D)*h;g1[i]=kep(g1[i]+v1[i]*h,-.12,1.75);v2[i]+=((d2-g2[i])*K-v2[i]*D)*h;g2[i]=kep(g2[i]+v2[i]*h,-1.1,1.1)}
  let x=0,y=0,z=0;for(let i=0;i<=HG;i++){const e=i/HG,w=.25+.2*e;for(let j=0;j<=CT;j++){const u=j/CT*2-1,o=(i*(CT+1)+j)*3;pos[o]=x+u*w;pos[o+1]=y-.03*u*u*(1-e);pos[o+2]=z+.045*e*sin(j*2.1+t*.003+i*.35)+.07*u*u*(1-e*.4)}
   if(i<HG){const a=g1[i],b=g2[i];x+=DAI*sin(b);y-=DAI*cos(a)*cos(b);z-=DAI*sin(a)*cos(b)}}
  geo.attributes.position.needsUpdate=true;geo.computeVertexNormals()}
 // ---------- dáng người ----------
 let lx,lz,tocCu=0,toc=0,huong,quay=0,nga=0,ngieng=0,pha=0,buoc=0,goCu=0,vGo=0,canh=null;
 const pose=Azure.pose;Azure.pose=function(s,x,y,z,t,dt,act,focus,hien=true){const r=pose.call(this,s,x,y,z,t,dt,act,focus,hien);canh=s;const h=max(.001,min(dt||.016,.1));
  let d=hypot(x-(lx??x),z-(lz??z));if(d>1.6)d=0;lx=x;lz=z;toc+=(min(6,d/h)-toc)*(1-exp(-h*14));const gia=(toc-tocCu)/h;tocCu=toc;
  const f=Azure.root.rotation.y,q=huong==null?0:Math.atan2(sin(f-huong),cos(f-huong))/h;huong=f;quay+=(kep(q,-9,9)-quay)*(1-exp(-h*10));
  const chay=min(1,toc/3.2);pha+=d*5.7;const go=act?.go||0;vGo+=((go-goCu)/h-vGo)*(1-exp(-h*22));goCu=go;
  nga+=(kep(.13*chay+gia*.008+vGo*.05,-.3,.42)-nga)*(1-exp(-h*11));ngieng+=(kep(-quay*.045*chay,-.24,.24)-ngieng)*(1-exp(-h*9));
  if(hien){Azure.root.scale.set(.74,.86,.74);bp.head.scale.set(.88,.86,.88);const nhip=abs(cos(pha));body.rotation.x=nga;body.rotation.z+=ngieng;body.rotation.y=.16*sin(pha)*chay;mid.scale.y=1-.045*chay*(1-nhip)**2;mid.position.y=.03*chay*nhip;
   bp.head.rotation.x=-nga*.6;bp.plume.rotation.x=.1*sin(t*.005)+g1[2]*.45;bp.plume.rotation.z=g2[2]*.5;
   const u=(t-(CAM.sw||-9e9))/300,ck=(t-(CAM.cast||-9e9))<(ADUR[CAM.ck]||900);
   if(act&&!act.hit&&!ck&&u>=0&&u<1){const k=(CAM.swn||0)%2?1:-1,g=u<.28?-em(u/.28):-1+2*em((u-.28)/.24),ra=u>.6?1-em((u-.6)/.4):1;// lấy đà, xoay hông, chém, thu về
    body.rotation.y=k*.62*g*ra;body.position.y-=.05*ra*(u<.28?em(u/.28):1);bp['arm-1'].rotation.y+=k*.7*g*ra;bp['arm-1'].rotation.z=-k*.35*g*ra;bp['boot'+k].rotation.x-=.35*ra;bp['boot'+-k].rotation.x+=.28*ra}else bp['arm-1'].rotation.z=0;
   vai_(h,.13+.21*min(5,toc)*(.9+.1*sin(pha*2))+max(0,vGo)*.22+(act?.up||0)*1.1,kep(quay*.13,-.9,.9)+(body.rotation.y*-.45),t)
   const b=floor(pha/PI);if(b!==buoc&&chay>.5){buoc=b;bui(x,z,3,.6)}}
  return r};
 // ---------- hiệu ứng: vẽ ở độ phân giải thấp rồi phóng to cho ra điểm ảnh ----------
 const L=document.createElement('canvas'),g=L.getContext('2d'),P=new T.Vector3();let W=0,H=0,q=3,vet=[],tia=[],bi=[],bui_=[],vong=[],toi=null,so=[],neo=null,ngucSang=-9e9;
 const cao=(x,z)=>typeof VUNG!=='undefined'&&VUNG&&VUNG.la()?0:CANH.cur?.height?.(x,z)||0;
 const chieu=(x,y,z)=>{P.set(x,y,z).applyMatrix4(CANH.cur.camera.matrixWorldInverse);const d=-P.z;P.applyMatrix4(CANH.cur.camera.projectionMatrix);return[(P.x+1)*W/2,(1-P.y)*H/2,d]};
 const nguoi=()=>{const x=CAM.hx,z=CAM.hy,y=cao(x,z),a=chieu(x,y,z),b=chieu(x,y+1,z);return{x:a[0],y:a[1],u:max(8,a[1]-b[1]),wy:y}};
 const dich=e=>e?{x:e.x/q,y:e.y/q,u:max(14,(e.s||120)/q)}:null;
 function bui(x,z,n,m){const y=cao(x,z);for(let i=0;i<n&&bui_.length<70;i++)bui_.push({x:x+(rd()-.5)*.4,y:y+.05,z:z+(rd()-.5)*.25,a:(rd()-.5)*m,b:.35+rd()*.5,c:(rd()-.5)*m,t:performance.now(),d:380+rd()*260,r:.07+rd()*.09})}
 const CAM_=['#fff6d2','#ffd257','#ff9a2e','#ff6a1c'];
 function toe(e,n,luc,huong){if(!e)return;const t=performance.now();for(let i=0;i<n&&tia.length<230;i++){const a=huong==null?rd()*2*PI:huong+(rd()-.5)*1.5,v=e.u*(1.2+rd()*3.4)*luc;tia.push({x:e.x,y:e.y,a:cos(a)*v,b:sin(a)*v-e.u*.8*luc,g:e.u*4.2,t,d:200+rd()*380,c:CAM_[floor(rd()*4)],w:rd()<.3?2:1})}}
 const vach=(t,d,o)=>vet.push({t,d,...o});
 // vết nứt nằm trên mặt đất, dưới chân quái
 const NUT=[];function taoNut(k){const mk=f=>{const c=document.createElement('canvas');c.width=c.height=128;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.magFilter=T.NearestFilter;t.colorSpace=T.SRGBColorSpace;return t};
  let s=k*77+5;const r=()=>(s=(s*16807)%2147483647)/2147483647,N=[];for(let i=0;i<9;i++){let a=i/9*2*PI+r()*.5,x=64,y=64,w=6,n=4+floor(r()*4);for(let j=0;j<n;j++){const l=7+r()*9,X=x+cos(a)*l,Y=y+sin(a)*l;N.push([x,y,X,Y,w]);if(r()<.45){const b=a+(r()<.5?.9:-.9);N.push([X,Y,X+cos(b)*9,Y+sin(b)*9,w*.5])}x=X;y=Y;w*=.74;a+=(r()-.5)*.9}}
  const ke=(g,m,c)=>{g.strokeStyle=c;g.lineCap='round';for(const [a,b,X,Y,w] of N){g.lineWidth=max(1,w*m);g.beginPath();g.moveTo(a,b);g.lineTo(X,Y);g.stroke()}};
  return[mk(g=>{const q=g.createRadialGradient(64,64,4,64,64,46);q.addColorStop(0,'#24150cc0');q.addColorStop(1,'#24150c00');g.fillStyle=q;g.fillRect(0,0,128,128);ke(g,1.5,'#d8b98a55');ke(g,1,'#1d110bf0')}),mk(g=>{ke(g,1.1,'#ff6a1c88');ke(g,.45,'#ffe08a')})]}
 let bo=[];function nut(x,z,to){if(!canh)return;if(!bo.length)bo=[0,1,2].map(taoNut);const [a,b]=bo[floor(rd()*3)],G=new T.PlaneGeometry(1,1),m1=new T.MeshBasicMaterial({map:a,transparent:true,depthWrite:false}),m2=new T.MeshBasicMaterial({map:b,transparent:true,depthWrite:false,blending:T.AdditiveBlending}),n=new T.Group();
  for(const m of [m1,m2]){const o=new T.Mesh(G,m);o.renderOrder=m===m2?3:2;o.rotation.x=-PI/2;n.add(o)}n.rotation.y=rd()*6;n.position.set(x,cao(x,z)+.07,z);n.scale.setScalar(to);canh.add(n);NUT.push({n,m1,m2,G,t:performance.now()});if(NUT.length>6)boNut(0)}
 function boNut(i){const o=NUT.splice(i,1)[0];o.n.removeFromParent();o.G.dispose();o.m1.dispose();o.m2.dispose()}
 // ---------- nối vào trận ----------
 let dangE=null;const thay=(t,f)=>{window[t]=f(window[t])};
 for(const n of ['shoot','volley','skillFx','kill','camText','camDraw'])if(typeof window[n]!=='function'){ERR.push('hiep-si: thiếu hàm '+n);return null}
 thay('shoot',cu=>function(...a){if(!tran())return cu(...a)});
 thay('volley',cu=>function(d,manh){const r=cu(d,manh);if(!tran())return r;const n=performance.now(),k=(CAM.swn||0)%2?1:-1;vach(n+70,manh?330:250,{k,r:manh?2.5:1.95,ng:.28*k,day:manh?.72:.5});if(manh)vach(n+140,340,{k:-k,r:2.75,ng:-.42*k,day:.6});
  cho.push({t:n+r,f:()=>{const e=dich(CAM.E);toe(e,manh?34:16,manh?1.25:.85,e&&nguoi().x<e.x?-.35:PI+.35);if(e)vong.push({x:e.x,y:e.y,u:e.u*(manh?.95:.6),t:performance.now(),d:manh?300:210});if(manh&&dangE){nut(dangE.x,dangE.y,3.1);bui(dangE.x,dangE.y,9,2.4);CAM.shake=max(CAM.shake||0,performance.now()+110)}}});return r});
 const cho=[];
 thay('skillFx',cu=>function(id,n,VD,R){cu(id,n,VD,R);if(!tran())return;const cuoi=SK.paladin[stg('paladin')[3]]?.[0]===id;if(cuoi)toi={t:n,d:VD+240};
  vach(n+max(0,VD-150),420,{k:1,r:2.7,ng:.12,day:.8,ca:1});vach(n+max(0,VD-60),440,{k:-1,r:3.2,ng:-.2,day:.6,ca:1});cho.push({t:n+VD,f:()=>{const e=dich(CAM.E);toe(e,cuoi?60:36,1.5);if(dangE){nut(dangE.x,dangE.y,cuoi?5.6:4);bui(dangE.x,dangE.y,cuoi?20:12,3.2)}if(e)vong.push({x:e.x,y:e.y,u:e.u*(cuoi?1.9:1.3),t:performance.now(),d:420})}})});
 thay('kill',cu=>function(...a){const e=CAM.E&&{...CAM.E},b=B?.m?.boss;if(tran()&&e)cho.push({t:performance.now()+(CAM.dl||0)+380,f:()=>{const p=dich(e),n=b?14:5;toe(p,b?60:20,1.2);for(let i=0;i<n;i++){const a=rd()*2*PI;bi.push({x:p.x,y:p.y,a:cos(a)*p.u*(1.4+rd()*2),b:sin(a)*p.u*1.6-p.u*1.3,t:performance.now(),d:620+i*55+rd()*160,du:[]})}}});return cu(...a)});
 thay('camText',cu=>function(s,c,on,o){if(tran()&&on==='e'&&/^\d+$/.test(''+s)){const t=o?.t||performance.now(),c0=so[so.length-1];if(!c0||t-c0.t>1500)so.length=0;so.push({n:+s,t,m:!!o?.crit||c==='#ffd23c'});if(so.length>60)so.shift();so.tong=so.reduce((a,b)=>a+b.n,0);return}return cu(s,c,on,o)});
 thay('camDraw',cu=>function(sc,now,dt,bt){const en=bt&&sc.ents?.find(e=>e.en);if(en)dangE={x:en.x,y:en.y};cu(sc,now,dt,bt);if(la()&&RK.frame?.three&&CANH.cur)ve(now,min(dt||.016,.05),bt)});
 // ---------- vẽ ----------
 function cung(v,now,A){const t=(now-v.t)/v.d;if(t<0||t>1)return;const f=dangE&&!v.ca?Math.atan2(dangE.x-CAM.hx,dangE.y-CAM.hy):Azure.root.rotation.y,mo=v.ca?PI*1.55:PI*1.18,dau=em(min(1,t/.52)),duoi=em(max(0,(t-.24)/.76)),N=30,al=t>.7?(1-t)/.3:1,nh=floor(now/45);if(dau-duoi<.02)return;
  const pt=(k,r)=>{const a=f+v.k*(-mo/2+mo*k),X=sin(a)*r,Z=cos(a)*r;return chieu(CAM.hx+X,A.wy+.82+v.ng*r*sin(a-f)+.12*cos(a-f),CAM.hy+Z)};
  for(const [m,c,o,rs] of [[1.5,'#ff5a14',.42,1],[1,'#ff9a2e',.8,1],[.62,'#ffd257',.95,0],[.26,'#fffbe6',1,0]]){g.fillStyle=c;g.globalAlpha=al*o;let tr=null;for(let i=0;i<=N;i++){const e=i/N,k=duoi+(dau-duoi)*e,b=v.day*m*sin(PI*min(1,e*.86+.02))**.8*(rs?.72+.56*abs(sin(i*12.99+nh*4.1)):1)*.62,a=pt(k,v.r+b*.62),d=pt(k,v.r-b*.72);if(tr&&a[2]>.4&&tr[0][2]>.4){g.beginPath();g.moveTo(tr[0][0],tr[0][1]);g.lineTo(a[0],a[1]);g.lineTo(d[0],d[1]);g.lineTo(tr[1][0],tr[1][1]);g.fill()}tr=[a,d]}}
  if(t<.55&&tia.length<230){const a=pt(dau,v.r),b=pt(max(0,dau-.05),v.r),vx=(a[0]-b[0]),vy=(a[1]-b[1]),l=hypot(vx,vy)||1;for(let i=0;i<2;i++)tia.push({x:a[0],y:a[1],a:vx/l*A.u*(2+rd()*3)+(rd()-.5)*A.u*1.4,b:vy/l*A.u*(1.5+rd()*2)-rd()*A.u,g:A.u*3.5,t:now,d:180+rd()*320,c:CAM_[floor(rd()*4)],w:1})}}
 function ve(now,dt,bt){const W0=CV.width,H0=CV.height;q=max(2,Math.round(H0/300));W=Math.ceil(W0/q);H=Math.ceil(H0/q);if(L.width!==W||L.height!==H){L.width=W;L.height=H}
  for(let i=cho.length-1;i>=0;i--)if(cho[i].t<=now){const c=cho.splice(i,1)[0];if(now-c.t<600)c.f()}
  for(let i=NUT.length-1;i>=0;i--){const o=NUT[i],t=(now-o.t)/2600;if(t>=1||!o.n.parent)boNut(i);else{o.m1.opacity=min(1,(1-t)*1.8);o.m2.opacity=max(0,1-t*3.2)}}
  if(!bt)so.length=0;
  if(!vet.length&&!tia.length&&!bi.length&&!bui_.length&&!vong.length&&!so.length&&!toi&&now-ngucSang>400)return;
  const A=nguoi(),G=G2;const e0=dich(CAM.E)||A,m=A.u*5.5,X0=kep(floor(min(A.x,e0.x)-m),0,W),Y0=kep(floor(min(A.y,e0.y)-m),0,H),RW=kep(Math.ceil(max(A.x,e0.x)+m),0,W)-X0,RH=kep(Math.ceil(max(A.y,e0.y)+m*.7),0,H)-Y0;
  if(RW<2||RH<2)return sat(now,G,W0,H0);const dan=()=>G.drawImage(L,X0,Y0,RW,RH,X0*q,Y0*q,RW*q,RH*q),coHat=vet.length||tia.length||bi.length||vong.length||now-ngucSang<=400;// chỉ vẽ quanh trận
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.globalAlpha=1;
  G.save();G.setTransform(1,0,0,1,0,0);G.imageSmoothingEnabled=false;
  bui_=bui_.filter(p=>{const t=(now-p.t)/p.d;if(t>=1)return 0;if(t<0)return 1;const s=chieu(p.x+p.a*t,p.y+p.b*t*(1-t*.4),p.z+p.c*t);if(s[2]<.5)return 0;const r=max(1,p.r*A.u*(1+t));g.globalAlpha=.42*(1-t);g.fillStyle=(p.r*100|0)%2?'#e9dcc2':'#cdb893';g.fillRect(floor(s[0]-r),floor(s[1]-r),Math.ceil(r*2),Math.ceil(r*1.6));return 1});
  if(bui_.length){G.globalAlpha=1;dan();g.clearRect(0,0,W,H)}
  if(toi){const t=(now-toi.t)/toi.d;if(t>=1)toi=null;else if(t>0){G.globalAlpha=.28*min(1,t*5,(1-t)*4);G.fillStyle='#0a0d1e';G.fillRect(0,0,W0,H0);G.globalAlpha=1}}
  g.globalCompositeOperation='source-over';vet=vet.filter(v=>now-v.t<v.d);vet.forEach(v=>cung(v,now,A));
  vong=vong.filter(v=>{const t=max(0,(now-v.t)/v.d);if(t>=1)return 0;const r=v.u*(.3+1.1*(1-(1-t)**3));g.globalAlpha=(1-t)*.9;g.strokeStyle='#ffcf66';g.lineWidth=max(1,v.u*.16*(1-t));g.beginPath();g.ellipse(v.x,v.y,r,r*.8,0,0,7);g.stroke();if(t<.3){g.globalAlpha=1-t/.3;g.fillStyle='#fffbe6';const z=v.u*.75*(1-t);g.beginPath();for(let i=0;i<16;i++){const a=i*PI/8+.2,R=i%2?z*.3:z*(i%4?1.05:1.6);g.lineTo(v.x+cos(a)*R,v.y+sin(a)*R)}g.fill()}return 1});
  tia=tia.filter(p=>{const t=max(0,(now-p.t)/p.d);if(t>=1)return 0;p.x+=p.a*dt;p.y+=p.b*dt;p.b+=p.g*dt;p.a*=1-dt*1.6;g.globalAlpha=1-t*t;g.strokeStyle=p.c;g.lineWidth=p.w;const l=.034*(1-t*.5);g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.a*l,p.y-p.b*l);g.stroke();return 1});
  const nx=A.x,ny=A.y-A.u*.95;bi=bi.filter(p=>{const t=max(0,(now-p.t)/p.d);if(t>=1){ngucSang=now;return 0}const k=em(max(0,(t-.3)/.7))**1.4,s=min(1,t/.45),X=p.x+p.a*(1-(1-s)**2)*.55,Y=p.y+p.b*(1-(1-s)**2)*.55+4*sin(now*.006+p.d),x=X+(nx-X)*k,y=Y+(ny-Y)*k-sin(k*PI)*A.u*.5;p.du.push([x,y]);if(p.du.length>9)p.du.shift();
   p.du.forEach((o,i)=>{const r=max(1,A.u*.075*(i+1)/p.du.length);g.globalAlpha=.75*(i+1)/p.du.length;g.fillStyle=i>6?'#eafff6':'#4ff0c0';g.fillRect(floor(o[0]-r),floor(o[1]-r),Math.ceil(r*2),Math.ceil(r*2))});return 1});
  const ns=(now-ngucSang)/400;if(ns<1){g.globalAlpha=.4*(1-ns);g.fillStyle='#7dffd8';for(const r of [.24,.15,.08]){g.beginPath();g.arc(nx,ny,A.u*r*(1+ns*.6),0,7);g.fill()}}
  if(coHat){G.globalCompositeOperation='lighter';G.globalAlpha=.3;dan();G.globalCompositeOperation='source-over';G.globalAlpha=1;dan()}
  sat(now,G,W0,H0);G.restore()}
 // số sát thương: đòn mới ở dưới, đòn cũ bị đẩy lên và nhỏ dần, dòng tổng ở trên cùng
 function sat(now,G,W0,H0){if(!so.length)return;const cuoi=so[so.length-1],qua=now-cuoi.t;if(qua>1250){so.length=0;neo=null;return}const e=CAM.E||CAM.lastE;if(e){const to=(e.h||0)>H0*.25,x=kep(e.x+(to?e.h*.5:e.s*.12),110,W0-110),y=max(H0*.3,e.y-(e.h||e.s)*(to?.1:.62));neo=neo?{x:neo.x+(x-neo.x)*.25,y:neo.y+(y-neo.y)*.25}:{x,y}}if(!neo)return;
  const k=H0/720,mo=qua>850?1-(qua-850)/400:1,D=so.filter(o=>o.t<=now).slice(-4).reverse();if(!D.length)return;let y=neo.y;G.textAlign='center';G.lineJoin='round';const chu=(s,x,y,c,z,a,v)=>{G.globalAlpha=max(0,a);G.font=`${z}px PixelBold,PixelFont,monospace`;G.lineWidth=z*.36;G.strokeStyle=v;G.strokeText(s,x,y);G.fillStyle=c;G.fillText(s,x,y)};
  D.forEach((o,i)=>{const t=(now-o.t)/130,z=(o.m?40:28)*k*(i?.62:1)*(!i&&t<1?1.55-.55*em(t):1);chu(''+o.n,neo.x,y,o.m?'#ffd23c':'#fff',z,mo*(1-i*.24),o.m?'#8a1f0a':'#2a1a12');y-=(o.m?40:28)*k*(i?.62:1)*.95});
  if(so.length>1)chu(so.length+(UI==='en'?' HITS ':' ĐÒN ')+so.tong.toLocaleString('en-US'),neo.x,y-2*k,'#ffe27a',17*k,mo,'#5a2a0a')}
 return{bp,mid,body,ao,g2,HG,DAI,bui,get pha(){return pha},get quay(){return quay},vet:()=>vet,dem:()=>[vet.length,tia.length,bi.length,NUT.length,so.length],g1,get toc(){return toc}}})();
