/* ===== Trang phục 3D của Codex: 24 mẫu theo lớp và cấp (Wardrobe) =====
   ?look=cap theo lớp và cấp · ?look=<lớp>-<cấp> · bỏ trống: hình cũ.
   ?bay=tu tự cất cánh khi chạy đường dài · bay=luon · bay=tat. Bay chỉ là hình: ô đứng, đường đi, va chạm giữ nguyên mặt đất. */
const TUDO=(()=>{if(typeof HIEPSI==='undefined'||!HIEPSI)return null;
 const T=THREE,{sin,cos,exp,PI,min,max,abs,floor}=Math,kep=(v,a,b)=>max(a,min(b,v)),em=t=>t<=0?0:t>=1?1:t*t*(3-2*t),tron=(a,b,k)=>a+(b-a)*k,Q=new URLSearchParams(location.search);
 const {bp,mid,body,g1,g2,HG,DAI}=HIEPSI,GOC=Object.fromEntries(Object.entries(bp).map(([n,m])=>[n,m.geometry])),RONG=new T.BufferGeometry(),kho=new Map();
 const st={look:Q.get('look')||'',bay:Q.get('bay')||'tu'};let dang='',canh=null,mau=null;
 const id=()=>{const c=S?.cls;if(!st.look||!c)return'';if(st.look!=='cap')return st.look.startsWith(c+'-')?st.look:'';const lv=S.heroes[c]?.lv||1;return c+'-'+['60','45','28','16','06','01'].find(m=>lv>=+m)};
 // ---------- nạp ----------
 function vaiAo(geo){const p=geo.attributes.position,g=p.array.slice();let day=0;for(let i=1;i<g.length;i+=3)day=max(day,-g[i]);return{geo,g,day}}
 function tuWardrobe(d){const R={geo:{},ao:[],canh:{}};for(const [n,[p,t]] of Object.entries(d)){const pos=new Float32Array(t.length*9),col=new Float32Array(t.length*9),c=new T.Color();t.forEach((r,i)=>{pos.set(r.slice(0,9),i*9);c.set(r[9]);for(let k=0;k<3;k++)c.toArray(col,i*9+k*3)});
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();
   if(n.startsWith('wing')){const m=new T.Mesh(g,bp.body.material);m.castShadow=m.receiveShadow=true;const o=new T.Group();o.add(m);o.position.set(...p);R.canh[n]=o}else{R.geo[n]=g;if(n==='cape'){g.dynamic=1;R.ao.push(vaiAo(g))}}}
  return R}
 function nap(k){if(!kho.has(k)){kho.set(k,null);fetch('../thu/TuDo/'+k+'.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>kho.set(k,tuWardrobe(d))).catch(e=>ERR.push('trang phục '+k+': '+e.message))}return kho.get(k)}
 function mac(k,R){if(mau)for(const o of Object.values(mau.canh))o.removeFromParent();
  for(const n in bp){bp[n].geometry=!R?GOC[n]:R.geo[n]||RONG;bp[n].frustumCulled=!R}bp.cape.visible=!!R;HIEPSI.ao.visible=!R;
  if(R)for(const o of Object.values(R.canh))body.add(o);else{mid.rotation.x=0;mid.position.set(0,0,0);bp.arm1.rotation.z=0}
  mau=R;dang=k;canh=R&&R.canh.wing1?R.canh:null;if(!canh){tt='dat';h=vh=0}}
 // ---------- áo choàng của mẫu, uốn theo chuỗi vải trễ nhịp ----------
 const nut=new Float32Array((HG+1)*3);
 function uon(){let y=0,z=0,x=0;const L=.95/HG;for(let i=0;i<=HG;i++){nut.set([x,y,z],i*3);if(i<HG){x+=L*sin(g2[i]);y-=L*cos(g1[i])*cos(g2[i]);z-=L*sin(g1[i])*cos(g2[i])}}
  for(const {geo,g,day} of mau.ao){const p=geo.attributes.position,a=p.array,k=day/.95;for(let j=0;j<a.length;j+=3){const e=kep(-g[j+1]/day,0,1)*HG,i=min(HG-1,floor(e)),f=e-i,o=i*3,s=sin(g1[i]),c=cos(g1[i]),d=g[j+2];// giữ độ dày: phần nhô ra đi theo hướng vuông góc với vải
    a[j]=g[j]+tron(nut[o],nut[o+3],f)*k;a[j+1]=tron(nut[o+1],nut[o+4],f)*k-d*s*.9;a[j+2]=tron(nut[o+2],nut[o+5],f)*k+d*c}p.needsUpdate=true;geo.computeVertexNormals()}}
 // ---------- trạng thái ----------
 let tt='dat',t0=0,h=0,vh=0,chay=0,bayK=0,lau=0,nghi=0,dap=0,cham=-9e9,nghieng=0,tCu=0,nga=0;const nk=[];
 function doi(s,t){if(tt!==s){nk.push(tt+'>'+s);if(nk.length>40)nk.shift();tt=s;t0=t}}
 const pose=Azure.pose;Azure.pose=function(s,x,y,z,t,dt,act,focus,hien=true){
  const k=id(),R=k&&nap(k);if((R?k:'')!==dang)mac(R?k:'',R||null);if(!R)return pose.call(this,s,x,y,z,t,dt,act,focus,hien);
  act=B?.ko?null:heroAct(t,S.cls);const r=pose.call(this,s,x,y,z,t,dt,act,focus,true);CAM.hd=null;
  const d=min(max(.001,dt||.016),.1),A=1-exp(-d*9),toc=HIEPSI.toc,di=min(1,toc/2.4),pha=HIEPSI.pha,sn=sin(pha),cs=cos(pha),danh=!!focus||!!act;
  if(toc>1){lau+=d;nghi=0}else{nghi+=d;if(nghi>.25)lau=0}chay+=((lau>.7?1:0)-chay)*(1-exp(-d*6));
  // cất cánh, bay, lơ lửng, hạ cánh
  const muon=canh&&!B?.ko&&(st.bay==='luon'||st.bay==='tu'&&!danh&&(tt==='dat'?lau>1.5:tt==='bay'&&nghi<1.3||tt==='nhun'));
  if(tt==='dat'&&muon)doi('nhun',t);else if(tt==='nhun'&&t-t0>170){if(muon){doi('bay',t);vh=2.6;HIEPSI.bui(x,z,10,2)}else doi('dat',t)}else if(tt==='bay'&&!muon)doi('ha',t);else if(tt==='ha'){if(muon&&st.bay==='luon')doi('bay',t);else if(h<.05){doi('dat',t);h=vh=0;cham=t;HIEPSI.bui(x,z,9,1.8)}}
  const cao=tt==='bay'?(st.bay==='luon'&&danh?.5:1.05):0,n=Math.ceil(d/.01);for(let i=0;i<n&&(tt==='bay'||tt==='ha');i++){const e=d/n;vh+=((cao-h)*(tt==='ha'?34:26)-vh*(tt==='ha'?9.8:8.4))*e;h=max(0,h+vh*e)}
  const f=em(h/.6);bayK=f;const lo=f*(1-di),lao=f*di;
  const nen=tt==='nhun'?em((t-t0)/170):t-cham<260?sin((t-cham)/260*PI)*.9:0;// nhún lấy đà, nhún khi chạm đất
  dap+=d*(tt==='ha'?15:tt==='bay'&&t-t0<520?17:tron(10.5,8.2,di));const dp=dap%(2*PI),vo=sin(dp+.45*sin(dp)),luot=lao*em((sin(dap*.17)-.35)/.4);// đập nhanh khi lên và xuống, bay thẳng thì xen quãng lướt
  // dáng toàn thân
  Azure.root.scale.setScalar(.84);bp.head.scale.setScalar(1);Azure.root.position.y+=h*.95+f*.05*-cos(dp)*(1-luot);
  const ng=.06*di*(1-f)+.12*chay*di*(1-f)+.62*lao+.05*lo;nga+=(ng-nga)*A;nghieng+=(kep(-HIEPSI.quay*.09*f,-.38,.38)-nghieng)*(1-exp(-d*6));
  mid.rotation.x=nga+.1*nen;mid.rotation.z=nghieng;mid.position.y+=.72-.72*cos(nga)-.1*nen;mid.position.z+=-.72*sin(nga);mid.scale.y=1-.11*nen;
  body.rotation.x*=.55*(1-f*.8);bp.head.rotation.x=-nga*.72-body.rotation.x*.5;
  const tho=sin(t*.0024);if(!act&&di<.1)body.position.y=.012*tho*(1-f);
  // chân: bước ngắn khi đi, sải dài và co gối cao khi chạy, duỗi ra sau khi bay
  for(const k of [-1,1]){const b=bp['boot'+k],bien=tron(.42,.86,chay)*di*(1-f);b.rotation.x=k*sn*bien+f*(.1+.1*k+.08*sin(t*.003+k)+.32*di)-.35*nen;b.position.y=.65+tron(.075,.17,chay)*di*(1-f)*max(0,k*cs)+.06*nen;b.position.z=k*.03*(1-f)*(1-di);
   if(!act){const a=bp['arm'+k];a.rotation.x=-k*sn*tron(.3,.62,chay)*di*(1-f)*(k<0?.7:1)+.05*tho*(1-di)+f*(.12+.38*di)-(k<0?0:.12*chay*di);a.rotation.y=k<0?.1:0;a.rotation.z=k*(.05+.03*tho+.2*f+.06*chay*di)}}
  body.rotation.y=act?body.rotation.y:.13*sn*di*(1-f);
  // đòn đánh theo vũ khí
  const u=(t-(CAM.sw||-9e9))/300,ck=t-(CAM.cast||-9e9)<(ADUR[CAM.ck]||900),P=bp['arm-1'],L=bp.arm1;if(act){P.rotation.z=-.04;L.rotation.z=.06}
  if(act&&!act.hit&&!ck&&u>=0&&u<1){const g=u<.32?em(u/.32):1,c=u<.32?0:em((u-.32)/.2),v=u>.62?1-em((u-.62)/.38):1,le=(CAM.swn||0)%2?1:-1;
   if(S.cls==='berserk'){P.rotation.set((-2.5*g+2.35*c)*v,0,(.3*g-.45*c)*v);L.rotation.set((-1.5*g+1.2*c)*v,0,0);body.rotation.y=le*.35*(g-1.7*c)*v;mid.rotation.x+=(-.16*g+.42*c)*v;mid.position.y-=.05*c*v}// bổ rìu từ trên xuống
   else if(S.cls==='mage'){P.rotation.set((.35*g-1.55*c)*v,0,-.12*v);L.rotation.set((-.5*g-.75*c)*v,0,.3*v);body.rotation.y=(.4*g-.65*c)*v;mid.rotation.x+=(-.07*g+.17*c)*v}// đâm trượng về trước
   else if(S.cls==='sage'){P.rotation.set((-.75*g-.55*c)*v,0,-.2*v);L.rotation.set((-1.2*g-.9*c)*v,0,.45*v);body.rotation.y=.15*le*v;mid.rotation.x-=.1*c*v;bp.head.rotation.x-=.15*c*v}// nâng trượng, giơ tay ban phép
   else{P.rotation.x=(-1.15*g+.35*c)*v;P.rotation.y=le*(-.75*g+1.5*c)*v;P.rotation.z=-le*.3*(1-2*c)*v;body.rotation.y=le*(-.55*g+1.15*c)*v;L.rotation.x=-.55*v;mid.rotation.x+=.1*c*v}}// chém ngang, khiên che trước ngực
  if(B?.ko){const q=em((t-B.ko)/550);mid.rotation.x=-1.42*q;mid.position.y=.2*q;mid.position.z=0}
  // cánh: xoay độc lập quanh vai. y gập ra sau, z nâng hạ, x xoắn theo nhịp đập
  if(canh)for(const k of [-1,1]){const w=canh['wing'+k],lech=k*nghieng*.5,bat=kep(nen*1.1+(tt==='ha'?.35:0),0,1),dat=1-f;
   const nang=dat*(-.1+.035*sin(t*.0024+k*.2)-.08*chay*di+.05*sn*k*di)+f*((1-luot)*vo*tron(.5,.44,di)+.1+.12*luot+lech)+bat*.45;
   const gap=dat*tron(.3,.52,di)*(1-bat*.7)+f*(.12+.1*di-.16*cos(dp)*(1-luot));
   w.rotation.set(f*(.2*cos(dp)*(1-luot)-.12*di),k*gap,k*nang)}
  uon();return r};
 // game xóa bóng người khỏi lớp quái bằng cách tô từng tam giác; mẫu mới hơn 20.000 tam giác nên chỉ tô viền lồi của từng bộ phận, bỏ cánh
 const cut=OCC.cut,m4=new T.Matrix4(),m5=new T.Matrix4();
 function vien(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const nua=L=>{const H=[];for(const p of L){while(H.length>1&&(H[H.length-1][0]-H[H.length-2][0])*(p[1]-H[H.length-2][1])-(H[H.length-1][1]-H[H.length-2][1])*(p[0]-H[H.length-2][0])<=0)H.pop();H.push(p)}H.pop();return H};return[...nua(P),...nua([...P].reverse())]}
 OCC.cut=function(g,o){if(!o.ks||!mau)return cut.call(this,g,o);const c=CANH.cur.camera,{W,H}=RK.frame;Azure.root.updateMatrixWorld();m4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);g.save();g.globalAlpha=1;g.filter='none';g.globalCompositeOperation='destination-out';g.fillStyle='#000';
  for(const n in bp){const L=[];bp[n].traverse(q=>{const p=q.isMesh&&q.geometry.attributes.position;if(!p||!q.visible)return;const a=p.array,e=m5.multiplyMatrices(m4,q.matrixWorld).elements,b=max(3,3*floor(a.length/3/90));for(let i=0;i<a.length;i+=b){const x=a[i],y=a[i+1],z=a[i+2],d=e[3]*x+e[7]*y+e[11]*z+e[15];if(d>.2)L.push([((e[0]*x+e[4]*y+e[8]*z+e[12])/d+1)*W/2,(1-(e[1]*x+e[5]*y+e[9]*z+e[13])/d)*H/2])}});
   if(L.length<3)continue;const V=vien(L);g.beginPath();V.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.fill()}g.restore()};
 return{st,mac:(l,b)=>{if(l!=null)st.look=l;if(b!=null)st.bay=b},get tt(){return tt},get cao(){return h},get dang(){return dang},get canh(){return canh},nk,nap}})();
