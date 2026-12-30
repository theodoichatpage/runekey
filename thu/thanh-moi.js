/* ===== Thành Bình Minh (concept Codex, chủ dự án duyệt 30/12/2026) =====
   Nạp sau noi-canh.js, trước mã game. Chỉ đổi dữ liệu vùng -1 và thêm hình 3D; NPC và lối ra dùng lại luật cũ. */
const BINHMINH=(()=>{const D=DayAtlas[-1],T=THREE,{sin,cos,PI}=Math;
 const NGA=0xf3e6c8,NGA2=0xdcc9a4,KEM=0xead2ae,VIT=0x13536a,VANG=0xf0b63c,DONG=0xb87a36,DO=0xc23a2e,GO=0x6b4326,NGOC=0x2fb8ae,LUC=0x4f8a3c;
 const KENH={a:27.6,b:1.3},kx=z=>KENH.a+1.05*sin(z*.33),TH=1.65;
 // ---- dữ liệu: đường đi, vật cản, chỗ đứng
 D.sky='4f9fe0';D.fog='c4dcef';D.ground='d6bf99';D.trail='ead2ae';D.water=[['river',KENH.a,KENH.b,0]];
 D.paths=[[1.5,18,26,18,20],[5,18,15.5,18.1,15.5],[3.4,18,12,18,5],[1.5,14,14,3,14],[1.5,14,18,7,18],[1.2,18,23,9,22,8.6,18],[1.2,3,14,3,18],[1.1,22,15,30,15],[1,30,14,30,20],[1,30,18,35,18]];
 const o=(type,x,z,radius,height,v=0)=>({type,x,z,radius,height,v});
 D.objects=[o('house',2,9.2,3,6,0),o('house',8,9.2,3,6,1),o('house',33.8,12.6,3,6,2),o('forge',12.6,11.2,.82,2.8),
  o('dainuoc',9.4,15.9,1.7,3.2),o('sapdo',5.7,12.2,1.15,2.6),o('sapdo',5,16.3,1.15,2.6),o('sapdo',6.4,19.4,1.15,2.6),
  o('thapcong',12.2,4,1.5,11),o('thapcong',24.8,4,1.5,11),o('denpho',13.6,20.6,.2,2.6),o('denpho',23.4,20.6,.2,2.6),o('denpho',13.4,10.9,.2,2.6),o('denpho',23.6,10.9,.2,2.6)];
 for(const [x,z,h] of [[1.2,24,6],[4,27,7],[13,29,6.5],[24,29,6.5],[33,24,6],[37,21,7],[-3,16,7],[-4,21,6],[38,27,7]])D.objects.push(o('tree',x,z,.7,h));
 D.occluders=D.objects.map((q,i)=>q.type==='tree'?-1:i).filter(i=>i>=0);D.sites=[];D.plants=[];
 Object.assign(THANH.CHO,{A:[[20,17]],E:[[3,13]],S:[[9,12]],B:[[12,13]],I:[[29,14]],W:[[11,17]],o:[[22,18]],P:[[14,16]],G:[[18,5]]});
 // ---- độ cao đi được: bậc thang và cầu
 const nang=(x,z)=>{if(x>13.4&&x<23.6&&z<10.5)return z<5?TH:Math.ceil((10.5-z)*2)/11*TH;const c=kx(15.5);if(z>14&&z<17&&Math.abs(x-c)<2.7)return .95*cos((x-c)/2.7*PI/2);return 0};
 let dong=[];
 function dung(C){const S=C.scene;S.userData.bm=1;dong=[];let P=[],Q=[];const H=new T.Object3D(),v=new T.Vector3(),k=new T.Color();
  let s=7;const R=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
  const put=(g,c,x,y,z,w,h,d,rz=0,ry=0,rx=0)=>{H.position.set(x,y,z);H.rotation.set(rx,ry,rz,'YXZ');H.scale.set(w,h,d);H.updateMatrix();const p=g.attributes.position,I=g.index;k.set(c);for(let i=0;i<(I?I.count:p.count);i++){v.fromBufferAttribute(p,I?I.getX(i):i).applyMatrix4(H.matrix);P.push(v.x,v.y,v.z);Q.push(k.r,k.g,k.b)}};
  const gop=(cast=true)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(Q,3));g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=cast;m.receiveShadow=true;S.add(m);P=[];Q=[];return m};
  const hop=new T.BoxGeometry(),tru=new T.CylinderGeometry(.5,.5,1,14),non=new T.ConeGeometry(.5,1,14),non4=new T.ConeGeometry(.7071,1,4,1,false,PI/4),cau=new T.IcosahedronGeometry(.5,1),vong=new T.TorusGeometry(.5,.05,6,32),vom=new T.TorusGeometry(.5,.09,5,14,PI);
  const B=(...a)=>put(hop,...a),Y=(...a)=>put(tru,...a),N=(...a)=>put(non,...a),O=(...a)=>put(cau,...a);
  const chop=(x,y,z,r,h)=>{N(VIT,x,y+h/2,z,r*2,h,r*2);Y(VANG,x,y+.06,z,r*2.04,.16,r*2.04);N(VANG,x,y+h+.55,z,.2,1.5,.2);O(VANG,x,y+h+.05,z,.36,.36,.36)};
  const cuaso=(x,y,z,w=.5,h=1.1)=>{B(DONG,x,y,z,w+.2,h+.2,.1);B(0xffcf70,x,y,z+.05,w,h,.06);B(DONG,x,y,z+.09,.05,h,.04)};
  const day=(x,y,z,w,c=NGA2)=>B(c,x,y,z,w,.22,.3);
  // nền bậc thang và thềm thành
  for(let i=0;i<11;i++){const h=TH*(i+1)/11,z=10.25-i*.5;B(i%2?0xf1ddb8:KEM,18.5,h/2,z,10,h,.5);B(0xfff3d6,18.5,h-.02,z+.24,10,.05,.05)}
  for(const e of [-1,1]){for(let i=0;i<4;i++){const h=.75+i*.42;B(NGA2,18.5+e*5.3,h/2,9.9-i*1.4,.6,h,1.4);B(NGA,18.5+e*5.3,h+.05,9.9-i*1.4,.78,.14,1.46)}O(VANG,18.5+e*5.3,1.15,10.1,.55,.55,.55)}
  B(NGA,5.5,TH/2,-3,15.4,TH,16);B(NGA,18.5,TH/2,-3.4,10.6,TH,16.8);B(NGA,24.9,TH/2,-3,2.4,TH,16);
  for(const [a,b] of [[-2,13],[23.7,26]]){for(let x=a;x<b;x+=1.1)for(let j=0;j<3;j++)B([NGA,NGA2,0xe9d7b3][(j+Math.round(x))%3&3]||NGA,x+.5+(j%2)*.3,.3+j*.52,5.03,1,.46,.12);for(let x=a;x<b;x+=.7)Y(NGA,x+.3,TH+.3,4.8,.18,.6,.18);B(NGA2,(a+b)/2,TH+.66,4.8,b-a,.14,.32)}
  // hai tháp cổng, cờ sao
  const co=(x,y,z,w,h)=>{const c=document.createElement('canvas');c.width=32;c.height=56;const g=c.getContext('2d');g.fillStyle='#13536a';g.fillRect(0,0,32,56);g.fillStyle='#f0b63c';g.fillRect(0,0,32,3);g.fillRect(0,0,2,56);g.fillRect(30,0,2,56);g.beginPath();for(let i=0;i<16;i++){const r=i%2?4:12,a=i*PI/8-PI/2;g.lineTo(16+r*cos(a),24+r*sin(a))}g.fill();g.clearRect(0,50,32,6);g.beginPath();g.fillStyle='#13536a';g.moveTo(0,50);g.lineTo(16,56);g.lineTo(32,50);g.fill();
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;const m=new T.Mesh(new T.PlaneGeometry(w,h).translate(0,-h/2,0),new T.MeshLambertMaterial({map:t,alphaTest:.5,side:T.DoubleSide}));m.position.set(x,y,z);S.add(m);dong.push(n=>m.rotation.x=.06*sin(n*1.6+x))};
  for(const x of [12.2,24.8]){B(NGA2,x,TH+.5,4,3.3,1,3.3);Y(NGA,x,TH+3.6,4,2.6,6.2,2.6);for(let j=0;j<5;j++)Y(j%2?NGA2:0xe9d7b3,x,TH+1.4+j*1.25,4,2.66,.14,2.66);
   Y(NGA2,x,TH+6.6,4,3.2,.5,3.2);for(let i=0;i<10;i++){const a=i*PI/5;B(NGA,x+1.45*sin(a),TH+7.1,4+1.45*cos(a),.42,.55,.32,0,a)}Y(NGA,x,TH+7.2,4,2.2,.9,2.2);chop(x,TH+7.6,4,1.65,3.1);cuaso(x,TH+5.9,5.3,.4,.8);co(x,TH+5.1,5.42,1.25,2.7)}
  // cung điện nhiều tầng
  const tang=(x0,x1,z0,z1,y0,y1,n)=>{const w=x1-x0,c=(x0+x1)/2;B(NGA,c,(y0+y1)/2,(z0+z1)/2,w,y1-y0,z1-z0);day(c,y1,z1+.1,w+.4,VANG);day(c,y0+.12,z1+.12,w+.3);for(let i=0;i<n;i++){const x=x0+(i+.5)*w/n;cuaso(x,(y0+y1)/2,z1+.04,.55,(y1-y0)*.5);B(NGA2,x0+i*w/n,(y0+y1)/2,z1+.06,.24,y1-y0,.22)}for(let x=x0;x<x1;x+=.75)B(NGA,x+.3,y1+.3,z1-.05,.4,.42,.3)};
  tang(11,26,-6,-1.2,TH,5.3,9);tang(13,24.6,-8,-3,5.3,8,7);tang(14.6,23.4,-10,-5,8,10.6,5);
  for(const [x,z,y,r] of [[11.4,-2,5.3,1],[25.7,-2,5.3,1],[13.4,-4,8,1],[24.2,-4.4,8,1],[15.4,-6.5,10.6,1.1]]){Y(NGA,x,y/2+.9,z,r*1.7,y+1.8,r*1.7);chop(x,y+1.8,z,r*1.05,2.3)}
  B(0x3a2a35,18.5,TH+1.3,-1.1,2.2,2.6,.2);put(vom,VANG,18.5,TH+2.5,-1,2.5,2.5,1.4);
  // tháp đồng hồ thiên văn
  const X=20.6,Z=.35,YD=9.45;B(NGA,X,6.5,-1.6,5.2,13,3.6);for(const e of [-1,1]){B(NGA2,X+e*2.5,6.6,.25,.45,13.2,.4);Y(VANG,X+e*2.5,13.4,.2,.5,.5,.5)}day(X,6.7,.3,5.6,VANG);day(X,12.4,.3,5.6,VANG);put(non4,VIT,X,15.2,-1.6,5.9,4.2,4.4);N(VANG,X,18,-1.6,.3,2,.3);for(const e of [-1.35,0,1.35])cuaso(X+e,5.35,.24,.55,1.5);B(NGA2,X,3.9,.3,4.6,.2,.3);put(vom,VANG,X,2.9,.25,1.9,1.5,1.4);B(0x5a3320,X,2.3,.22,1.6,1.3,.1);
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.translate(128,128);const tron=(r,f)=>{g.fillStyle=f;g.beginPath();g.arc(0,0,r,0,7);g.fill()};
  tron(127,'#8a5316');tron(122,'#ffd35e');tron(108,'#a8681f');tron(104,'#123c5c');for(let i=0;i<12;i++){g.save();g.rotate(i*PI/6);g.fillStyle='#ffe08a';g.fillRect(-4,-103,8,20);g.fillStyle='#7a4710';g.fillRect(-2,-120,4,10);g.restore()}tron(76,'#f5bd45');tron(71,'#1b587b');
  for(let i=0;i<26;i++){g.fillStyle='#fff3c0';g.fillRect(cos(i*2.4)*(18+i*1.9),sin(i*2.4)*(18+i*1.9),3,3)}g.fillStyle='#ffd35e';g.beginPath();for(let i=0;i<16;i++){const r=i%2?17:44,a=i*PI/8;g.lineTo(r*sin(a),-r*cos(a))}g.fill();tron(13,'#fff0b0');
  const mt=new T.CanvasTexture(c);mt.colorSpace=T.SRGBColorSpace;mt.magFilter=T.NearestFilter;const mat=new T.Mesh(new T.CircleGeometry(2.25,40),new T.MeshBasicMaterial({map:mt,fog:false}));mat.position.set(X,YD,Z);S.add(mat);put(vong,VANG,X,YD,Z,4.7,4.7,3);
  for(const [l,w,f,col] of [[1.7,.13,.035,0xfff3c8],[1.15,.2,.0031,0xc2452f]]){const m=new T.Mesh(new T.BoxGeometry(w,l,.05).translate(0,l/2-.2,0),new T.MeshBasicMaterial({color:col,fog:false}));m.position.set(X,YD,Z+.08);S.add(m);dong.push(n=>m.rotation.z=-n*f-l)}
  gop();
  // phố nhiều tầng hai bên thành
  const nha=(x,y,z,w,h,mai)=>{B([NGA,0xe8cfa2,0xf0dcc0][Math.floor(R()*3)],x,y+h/2,z,w,h,2.6);put(non4,mai,x,y+h+w*.27,z,w*1.16,w*.55,3.1);for(let i=0;i<Math.floor(w/1.1);i++)for(let j=0;j<Math.floor(h/1.5);j++)cuaso(x-w/2+.75+i*1.05,y+.9+j*1.45,z+1.32,.32,.6)};
  for(let r=0;r<4;r++)for(let i=0;i<5;i++){nha(8.6-i*3.6-R(),TH+r*1.5,1-r*3.6,2.6+R(),2.4+R()*1.5,R()<.6?VIT:0xb5562f);if(r)nha(33+i*3.6+R(),r*1.5,-2-r*3.6,2.6+R(),2.6+R()*1.5,R()<.6?VIT:0xb5562f)}
  gop(false);
  // núi xanh xa
  for(let i=0;i<26;i++){const x=-95+i*9+R()*5,h=15+R()*13;put(new T.ConeGeometry(.5,1,5+i%3),[0x5d86b8,0x6f98c6,0x4f78ac][i%3],x,h/2-2,-82-R()*24,26+R()*14,h,20,0,R()*6)}gop(false);
  // đài nước hai tầng
  {const x=9.4,z=15.9;Y(NGA2,x,.12,z,3.7,.24,3.7);Y(NGOC,x,.5,z,3.2,.62,3.2);Y(NGA,x,.84,z,3.34,.12,3.34);Y(0x8ff0e6,x,.91,z,2.9,.03,2.9);Y(NGA,x,1.3,z,.5,1.2,.5);Y(NGOC,x,1.94,z,1.75,.26,1.75);Y(VANG,x,2.08,z,1.82,.07,1.82);Y(0x8ff0e6,x,2.13,z,1.55,.03,1.55);Y(NGA,x,2.5,z,.3,.8,.3);O(NGOC,x,2.95,z,.5,.5,.5);N(VANG,x,3.35,z,.2,.55,.2);
   const m=new T.InstancedMesh(new T.BoxGeometry(.07,.13,.07),new T.MeshBasicMaterial({color:0xd8fffa,transparent:true,opacity:.85}),96);S.add(m);m.frustumCulled=false;const q=new T.Matrix4();dong.push(n=>{for(let i=0;i<96;i++){const t=(n*.9+i*.137)%1,a=i*2.399,up=i%3===0,r=up?.12+t*.68:.8+t*.55;q.makeTranslation(x+r*sin(a),up?2.75+1.1*t-1.75*t*t:2.1-1.2*t*t,z+r*cos(a));m.setMatrixAt(i,q)}m.instanceMatrix.needsUpdate=true})}
  // chợ mái vải đỏ
  for(const [x,z] of [[5.7,12.2],[5,16.3],[6.4,19.4]]){B(GO,x,.45,z,2.5,.9,1.1);B(0xa56a35,x,.93,z,2.7,.1,1.3);for(const a of [-1.3,1.3])for(const b of [-.75,.75])Y(GO,x+a,1.15,z+b,.11,2.3,.11);
   for(let i=0;i<8;i++){const f=i%2?0xf6e3bf:DO;B(f,x-1.31+i*.375,2.36,z,.375,.09,1.9,0,0,.24);B(f,x-1.31+i*.375,2,z+.95,.375,.34,.05)}for(let i=0;i<14;i++)O([0xe2572c,0xf0b63c,0x7fae3c,0xb23a5a][Math.floor(i/3.5)],x-1.05+(i%7)*.35,1.07,z-.2+Math.floor(i/7)*.4,.3,.28,.3);B(0x8a5a2e,x+1.75,.25,z+.4,.5,.5,.5)}
  // kênh: bờ đá, cầu vòm
  for(let z=-4;z<34;z+=.6)for(const e of [-1,1]){const x=kx(z)+e*(KENH.b+.12);if(Math.abs(z-15.5)<1.4)continue;B(R()<.5?NGA2:0xc9b08a,x,.1,z,.42,.34,.62);if(Math.round(z/.6)%4===0)B(NGA,x,.4,z,.3,.5,.3)}
  {const c=kx(15.5);for(let i=0;i<18;i++){const u=-2.7+(i+.5)*.3,h=.95*cos(u/2.7*PI/2);B(i%2?0xe6cfa6:KEM,c+u,h-.1,15.5,.31,.26,2.7);for(const e of [-1,1]){B(NGA,c+u,h+.28,15.5+e*1.4,.31,.56,.22);B(NGA2,c+u,h+.6,15.5+e*1.4,.32,.12,.34)}}
   for(const e of [-1,1]){put(vom,NGA2,c,-.05,15.5+e*1.36,3.1,1.9,1.6);for(const a of [-2.7,2.7]){B(NGA2,c+a,.5,15.5+e*1.4,.44,1,.44);O(VANG,c+a,1.15,15.5+e*1.4,.32,.32,.32)}}}
  // hành lang đèn vàng, hoa
  const den=[];for(let z=-5;z<=9.6;z+=1.8){Y(NGA,31.4,1.4,z,.36,2.8,.36);B(NGA2,31.4,2.75,z,.6,.2,.6);if(z<9){put(vom,NGA2,31.4,2.7,z+.9,1.7,1.5,1.6,0,PI/2);den.push([31.35,2.45,z+.9])}}
  B(NGA,31.5,3.95,2.3,.5,.9,15.4);B(VIT,32.6,4.75,2.3,3.2,.16,15.8,.34);B(0xf0dcc0,34.4,3.4,2.3,2.4,6.8,15.4);B(0xb5562f,34.4,7.3,2.3,3.6,.3,16,.28);B(0xd8b98a,33.15,1.4,2.3,.1,2.8,15.2);for(let z=-4;z<9;z+=1.8){B(0x8a4e27,33.05,1,z,.1,1.9,.8);B(0xffcf70,33.17,5.8,z,.1,.9,.5)}
  for(let i=0;i<150;i++){const z=-4+R()*13,a=R()*.5;O(i%3?[0xe8567a,0xffd04f,0xf5f0ff,0xd8412f][i%4]:LUC,30.5+a,.42+R()*.3,z,.24,.22,.24)}B(GO,30.75,.2,2.4,.62,.36,13.4);
  for(const [x,z] of [[14.2,19.8],[22.9,12.4],[25,18.6],[25,12.6]]){}
  for(const [x,z] of [[13.6,20.6],[23.4,20.6],[13.4,10.9],[23.6,10.9],[29.4,17.6]]){Y(0x3a3340,x,1.05,z,.13,2.1,.13);Y(DONG,x,.12,z,.42,.24,.42);B(VANG,x,2.25,z,.3,.42,.3);N(VIT,x,2.6,z,.55,.32,.55);den.push([x,2.25,z]);for(let i=0;i<9;i++)O(i%2?0xe8567a:LUC,x+.42*sin(i*.7),.2,z+.42*cos(i*.7),.26,.28,.26)}
  {const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff6c8');q.addColorStop(.25,'#ffc94faa');q.addColorStop(1,'#ff9a2000');g.fillStyle=q;g.fillRect(0,0,32,32);const t=new T.CanvasTexture(c);for(const [x,y,z] of den){B(0xffd257,x,y,z,.2,.28,.2);const m=new T.Sprite(new T.SpriteMaterial({map:t,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.8}));m.position.set(x-.1,y,z+.1);S.add(m);dong.push(n=>m.scale.setScalar(1.05+.07*sin(n*4+z)))}}
  gop();
  // tán lá tối đóng khung hai góc trên (cây thật trong cảnh)
  for(const e of [-1,1]){const x=18.5+e*7.5,z=24.6;Y(0x2b2430,x+e*3.7,3.4,z,.5,6.8,.5);for(let i=0;i<620;i++){const a=R()*6.28,r=Math.sqrt(R()),y=R();O([0x0f2b2a,0x163a30,0x1f4a35,0x0c2226,0x2f6338][i%31===0?4:i%4],x+e*.7+r*2.9*cos(a)*(1-.3*y),7+(y-.5)*2.3+.6*sin(a*3),z+r*1.7*sin(a),.36,.2,.44,R()*2-1,R()*3)}}gop(false);
  // quảng trường lát kem, la bàn mặt trời 8 tia khảm đồng
  {const n=1024,c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');g.translate(n/2,n/2);const ring=[0,.1,.2,.31,.43,.56,.69,.82,.93,1];
   for(let j=1;j<ring.length;j++){const m=Math.max(8,Math.round(ring[j]*52));for(let i=0;i<m;i++){const a=(i+j%2*.5)*2*PI/m,b=a+2*PI/m;g.beginPath();g.arc(0,0,ring[j]*n/2,a,b);g.arc(0,0,ring[j-1]*n/2,b,a,true);g.closePath();g.fillStyle=['#ead2ae','#f4e2c4','#e6cda6','#ead2ae','#e0c69d'][Math.floor(R()*5)];g.fill();g.strokeStyle='#a98a63';g.lineWidth=3;g.stroke()}}
   const vd=(r,w,f)=>{g.beginPath();g.arc(0,0,r*n/2,0,7);g.strokeStyle=f;g.lineWidth=w;g.stroke()};vd(.965,20,'#8a5426');vd(.965,10,'#d99a48');vd(.64,16,'#8a5426');vd(.64,8,'#e2a653');vd(.3,12,'#8a5426');
   for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);const L=(i%2?.62:.9)*n/2,w=(i%2?.085:.12)*n/2;for(const [e,f] of [[-1,'#c0752a'],[1,'#6b3a17']]){g.beginPath();g.moveTo(0,-L);g.lineTo(e*w,-.16*n/2);g.lineTo(0,0);g.closePath();g.fillStyle=f;g.fill()}g.strokeStyle='#5e3415';g.lineWidth=3;g.beginPath();g.moveTo(0,-L);g.lineTo(w,-.16*n/2);g.lineTo(0,0);g.lineTo(-w,-.16*n/2);g.closePath();g.stroke();g.restore()}
   g.beginPath();g.arc(0,0,.13*n/2,0,7);g.fillStyle='#8a5426';g.fill();g.beginPath();g.arc(0,0,.105*n/2,0,7);g.fillStyle='#f0b63c';g.fill();
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.anisotropy=8;const m=new T.Mesh(new T.CircleGeometry(6,64),new T.MeshLambertMaterial({map:t}));m.rotation.x=-PI/2;m.position.set(18.5,.07,15.1);m.receiveShadow=true;S.add(m)}
  // mặt vô hình để bấm chuột lên bậc thang và cầu cho đúng ô
  const w=[];{const p=[];const q=(a,b,c,d)=>p.push(...a,...b,...c,...a,...c,...d);q([13.5,0,10.5],[23.5,0,10.5],[23.5,TH,5],[13.5,TH,5]);const c=kx(15.5);for(let i=0;i<6;i++){const a=c-2.7+i*.9,b=a+.9,h=x=>nang(x,15.5);q([a,h(a),16.8],[b,h(b),16.8],[b,h(b),14.2],[a,h(a),14.2])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true}));m.visible=false;S.add(m);C.bmDi=m}
 }
 const la=()=>CANH.key===-1&&CANH.cur;
 const use=CANH.use;CANH.use=z=>{use(z);if(la()&&!CANH.cur.scene.userData.bm)dung(CANH.cur)};
 const paint=TOWER.paint;TOWER.paint=(...a)=>{if(!la())return paint(...a);const C=CANH.cur,n=a[4]*.001;dong.forEach(f=>f(n));const p=paint(...a);
  if(!C.bmSang){C.bmSang=1;C.scene.fog.density=.0085;C.scene.traverse(l=>{if(l.isHemisphereLight){l.color.setHex(0xfff0e4);l.groundColor.setHex(0xa48fd0);l.intensity=1.95}if(l.isDirectionalLight){l.color.setHex(0xffe0ae);l.intensity=3.1}})}
  return(x,z)=>{const q=p(x,z),h=nang(x,z);if(h)q.y-=h*q.s/.97;return q}};
 const pose=Azure.pose;Azure.pose=function(s,x,y,z,...r){return pose.call(this,s,x,la()?y+nang(x,z):y,z,...r)};
 const click=TOWER.click,ray=new T.Raycaster();TOWER.click=(X,Y)=>{if(la()){const {W,H}=RK.frame,C=CANH.cur;ray.setFromCamera({x:2*X/W-1,y:1-2*Y/H},C.camera);C.bmDi.visible=true;const h=ray.intersectObject(C.bmDi)[0];C.bmDi.visible=false;if(h)return CANH.bam(h.point.x,h.point.z)}return click(X,Y)};
 return{nang,kx}})();
