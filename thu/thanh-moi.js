/* ===== Thành Bình Minh (concept Codex, bản V2, 30/12/2026) =====
   Ba tầng: quảng trường, cổng mở, thang thứ hai lên cung điện xa. Tọa độ trong tệp là tọa độ bản vẽ; trong game cộng OZ vào z.
   Nạp sau noi-canh.js, trước mã game. Chỉ đổi dữ liệu vùng -1 và thêm hình 3D; NPC và lối ra dùng lại luật cũ. */
const BINHMINH=(()=>{if(new URLSearchParams(location.search).get('canh')==='dawn')return null;const D=DayAtlas[-1],T=THREE,{sin,cos,PI}=Math;
 const NGA=0xf3e6c8,NGA2=0xdcc9a4,KEM=0xead2ae,VIT=0x13536a,VANG=0xf0b63c,DONG=0xb87a36,DO=0xc23a2e,GO=0x6b4326,NGOC=0x2fb8ae,LUC=0x4f8a3c;
 const OZ=18,KENH={a:27.6,b:2.1},kx=z=>KENH.a+1.05*sin((z+OZ)*.33),TH=1.65,T2=5.55,CX=kx(15.5),CR=3.4,CC=1.9;
 // ---- dữ liệu: đường đi, vật cản, chỗ đứng
 D.sky='4f9fe0';D.fog='c4dcef';D.ground='d6bf99';D.trail='ead2ae';D.water=[['river',KENH.a,KENH.b,0]];
 D.paths=[[1.5,18,26,18,20],[5,18,15.5,18.1,15.5],[3.4,18,12,18,5],[2.6,18,5,18,-13],[3.4,18,2,18,-3],[1.5,14,14,3,14],[1.5,14,18,7,18],[1.2,18,23,9,22,8.6,18],[1.2,3,14,3,18],[1.1,22,15,30,15],[1,30,13,30,20],[1,30,18,35,18]];
 const o=(type,x,z,radius,height,v=0)=>({type,x,z,radius,height,v});
 D.objects=[o('house',2,9.2,3,6,0),o('house',8,9.2,3,6,1),o('house',35,12.6,3,6,2),o('forge',12.6,11.2,.82,2.8),
  o('dainuoc',9.4,15.9,1.7,3.2),o('sapdo',5.7,12.2,1.15,2.6),o('sapdo',.4,12.9,1.15,2.6),
  o('thapcong',12.2,4,1.5,11),o('thapcong',24.8,4,1.5,11),o('denpho',13.6,20.6,.2,2.6),o('denpho',23.4,20.6,.2,2.6),o('denpho',13.4,10.9,.2,2.6),o('denpho',23.6,10.9,.2,2.6)];
 for(const [x,z,h] of [[1.2,24,6],[4,27,7],[13,29,6.5],[24,29,6.5],[33,24,6],[37,21,7],[-3,16,7],[-4,21,6],[38,27,7]])D.objects.push(o('tree',x,z,.7,h));
 D.occluders=D.objects.map((q,i)=>q.type==='tree'?-1:i).filter(i=>i>=0);D.sites=[];D.plants=[];
 Object.assign(THANH.CHO,{A:[[20,17]],E:[[3,13]],S:[[9,12]],B:[[12,13]],I:[[31,13]],W:[[11,17]],o:[[22,18]],P:[[14,16]],G:[[21,3]]});
 for(const q of D.objects)q.z+=OZ;for(const q of D.paths)for(let i=2;i<q.length;i+=2)q[i]+=OZ;for(const k in THANH.CHO)THANH.CHO[k].forEach(q=>q[1]+=OZ);D.spawn=[18,20+OZ];THANH.VAO[1]=20+OZ;
 // ---- độ cao đi được: bậc thang và cầu
 const nang=(x,Z)=>{const z=Z-OZ;if(x>13&&x<24&&z<10.5)return z>5?Math.ceil((10.5-z)*2)/11*TH:z>-5.5?TH:z>-12?TH+Math.ceil((-5.5-z)*2)/13*(T2-TH):T2;if(z>14&&z<17&&Math.abs(x-CX)<CR)return CC*cos((x-CX)/CR*PI/2);return 0};
 let dong=[];
 function dung(C){const S=new T.Group();S.position.z=OZ;C.scene.add(S);C.scene.userData.bm=1;const cong=C.bmCong=[];dong=[];let P=[],Q=[];const H=new T.Object3D(),v=new T.Vector3(),k=new T.Color();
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
  B(NGA,5.5,TH/2,-3.5,15.4,TH,17);B(NGA,18.5,TH/2,-3.4,10.6,TH,16.8);B(NGA,25.4,TH/2,-3.5,3.4,TH,17);
  for(let z=4.6;z>-5.4;z-=.8)for(let i=0;i<6;i++)B([KEM,0xf3e0bf,0xdfc49b][Math.floor(R()*3)],15.9+i*1.04+(Math.round(z/.8)%2)*.1,TH+.02,z,1,.05,.76);for(const e of [-1,1])B(DONG,18.5+e*3.35,TH+.04,-.3,.16,.08,10.4);
  for(let i=0;i<13;i++){const h=TH+(T2-TH)*(i+1)/13,z=-5.75-i*.5;B(i%2?0xf1ddb8:KEM,18.5,h/2,z,8,h,.5);B(0xfff3d6,18.5,h-.02,z+.24,8,.06,.06)}
  for(const e of [-1,1]){for(let i=0;i<5;i++){const h=TH+1.1+i*.8;B(NGA2,18.5+e*4.35,h/2,-6-i*1.35,.7,h,1.36);B(NGA,18.5+e*4.35,h+.06,-6-i*1.35,.92,.16,1.42)}O(VANG,18.5+e*4.35,TH+1.55,-5.9,.6,.6,.6)}
  // tầng ba: tường thành thứ hai, tháp canh nhỏ
  B(NGA,3,T2/2,-23,22.6,T2,22);B(NGA,34,T2/2,-23,22.6,T2,22);B(NGA,18.5,T2/2,-23,9,T2,21.2);
  for(const [a,b] of [[-8,14],[23,45]]){for(let x=a;x<b;x+=.9){B(NGA2,x+.3,T2+.55,-12.2,.5,.6,.4);if(Math.round(x/.9)%4===0)B(NGA2,x,3.4,-11.9,.55,4.6,.5)}B(NGA2,(a+b)/2,T2+.15,-12,b-a,.28,.6);B(0xcdb68f,(a+b)/2,3.9,-11.95,b-a,.2,.2)}
  for(const x of [5.5,31.5,-3,40]){Y(NGA,x,5.4,-12.4,2.4,8,2.4);Y(NGA2,x,9.3,-12.4,2.9,.4,2.9);chop(x,9.5,-12.4,1.5,2.9);cuaso(x,7.6,-11.2,.4,.9)}
  for(const [a,b] of [[-2,10.8],[26.1,27]]){for(let x=a;x<b;x+=1.1)for(let j=0;j<3;j++)B([NGA,NGA2,0xe9d7b3][(j+Math.round(x))%3&3]||NGA,x+.5+(j%2)*.3,.3+j*.52,5.03,1,.46,.12);for(let x=a;x<b;x+=.7)Y(NGA,x+.3,TH+.3,4.8,.18,.6,.18);B(NGA2,(a+b)/2,TH+.66,4.8,b-a,.14,.32)}
  // hai tháp cổng, cờ sao
  const co=(x,y,z,w,h)=>{const c=document.createElement('canvas');c.width=32;c.height=56;const g=c.getContext('2d');g.fillStyle='#13536a';g.fillRect(0,0,32,56);for(let i=0;i<9;i++){g.fillStyle='#2c7f94';g.fillRect(4+(i%2)*14,4+i*5,10,2)}g.fillStyle='#f0b63c';for(let i=0;i<7;i++)g.fillRect(4+i*4,44,2,4);g.fillRect(4,41,24,1);g.fillRect(0,0,32,3);g.fillRect(0,0,2,56);g.fillRect(30,0,2,56);g.beginPath();for(let i=0;i<16;i++){const r=i%2?4:12,a=i*PI/8-PI/2;g.lineTo(16+r*cos(a),24+r*sin(a))}g.fill();g.clearRect(0,50,32,6);g.beginPath();g.fillStyle='#13536a';g.moveTo(0,50);g.lineTo(16,56);g.lineTo(32,50);g.fill();
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;const m=new T.Mesh(new T.PlaneGeometry(w,h).translate(0,-h/2,0),new T.MeshLambertMaterial({map:t,alphaTest:.5,side:T.DoubleSide}));m.position.set(x,y,z);S.add(m);dong.push(n=>m.rotation.x=.06*sin(n*1.6+x));return m};
  gop();
  for(const x of [12.2,24.8]){B(NGA2,x,TH+.5,4,3.3,1,3.3);Y(NGA,x,TH+3.6,4,2.6,6.2,2.6);for(let j=0;j<5;j++)Y(j%2?NGA2:0xe9d7b3,x,TH+1.4+j*1.25,4,2.7,.16,2.7);for(let j=0;j<22;j++){const a=-1.3+R()*2.6;B(j%2?0xd9c49c:0xfff2d6,x+1.31*sin(a),TH+1.2+R()*5,4+1.31*cos(a),.5,.26,.08,0,a)}
   Y(NGA2,x,TH+6.6,4,3.2,.5,3.2);for(let i=0;i<10;i++){const a=i*PI/5;B(NGA,x+1.45*sin(a),TH+7.1,4+1.45*cos(a),.42,.55,.32,0,a);B(NGA2,x+1.4*sin(a),TH+6.2,4+1.4*cos(a),.2,.4,.3,0,a)}Y(NGA,x,TH+7.2,4,2.2,.9,2.2);chop(x,TH+7.6,4,1.65,3.1);cuaso(x,TH+5.9,5.3,.4,.8);cong.push(co(x,TH+5.1,5.45,1.35,3.1))}
  // vòm cổng mở, rộng 7 ô
  for(const e of [-1,1]){B(NGA,18.5+e*4.4,TH+2.2,3.6,1.7,4.4,1.7);B(NGA2,18.5+e*3.62,TH+2.1,3.7,.3,4.2,2);B(NGA2,18.5+e*4.4,TH+.3,3.7,2,.6,2.1);B(VANG,18.5+e*3.62,TH+4.25,3.7,.5,.16,2.1)}
  for(let i=0;i<21;i++){const a=(i+.5)*PI/21,r=3.85,x=r*cos(a),y=r*.63*sin(a);B(i%2?0xd2b98c:0xe6d2ab,18.5+x,TH+4.25+y,3.75,Math.hypot(r*sin(a),r*.63*cos(a))*PI/21+.03,.62,2.05,Math.atan2(.63*cos(a),-sin(a))+(PI))}B(VANG,18.5,TH+6.75,3.8,.62,.95,2.1);
  for(let i=0;i<24;i++){const x=13.7+i*.417,d=Math.abs(x-18.5),lo=d<4.05?TH+4.35+2.45*Math.sqrt(1-(d/4.05)**2):TH+4.4;B(NGA,x,(lo+TH+7.3)/2,3.5,.43,TH+7.3-lo,1.5)}
  B(VANG,18.5,TH+7.35,4.2,9.8,.14,.2);B(NGA2,18.5,TH+7.5,3.6,10,.24,1.9);for(let i=0;i<11;i++)B(NGA,14.1+i*.88,TH+7.9,4.2,.5,.6,.34);
  cong.push(co(15.2,TH+6.9,4.6,.9,2.1),co(21.8,TH+6.9,4.6,.9,2.1),gop());
  // cung điện xa, nhiều tầng mái
  const tang=(x0,x1,z0,z1,y0,y1,n)=>{const w=x1-x0,c=(x0+x1)/2;B(NGA,c,(y0+y1)/2,(z0+z1)/2,w,y1-y0,z1-z0);day(c,y1,z1+.1,w+.6,VANG);day(c,y0+.2,z1+.15,w+.4);for(let i=0;i<n;i++){const x=x0+(i+.5)*w/n;cuaso(x,(y0+y1)/2,z1+.05,.8,(y1-y0)*.42);put(vom,VANG,x,(y0+y1)/2+(y1-y0)*.23,z1+.08,1.2,1,1);B(NGA2,x0+i*w/n,(y0+y1)/2,z1+.1,.34,y1-y0,.34)}B(VIT,c,y1+.55,z1-.75,w+.7,.2,2.3,0,0,.55);for(let x=x0;x<x1;x+=1)B(NGA2,x+.3,y1+.2,z1+.1,.4,.4,.3)};
  tang(8,29,-27,-19,T2,10.4,11);tang(11,26,-30,-21.5,10.4,14.6,8);tang(13.5,24,-32,-24,14.6,17.4,6);
  for(const [x,z,y,r] of [[7.6,-20,11.5,1.6],[29.4,-20,11.5,1.6],[11,-22.5,15.4,1.4],[26.4,-22.5,15.4,1.4],[14,-25,18.6,1.3],[16.6,-27,21,1.1]]){Y(NGA,x,y/2,z,r*1.8,y,r*1.8);Y(VANG,x,y-.6,z,r*1.9,.18,r*1.9);chop(x,y,z,r*1.15,r*2.4);cuaso(x,y-1.8,z+r*.9,.5,1.2)}
  B(0x4a2c25,18.5,T2+1.7,-18.9,2.8,3.4,.2);put(vom,VANG,18.5,T2+3.3,-18.8,3.4,3.2,2);for(const e of [-1,1]){Y(NGA,18.5+e*2.3,T2+2.2,-18.4,.6,4.4,.6);co(18.5+e*4,T2+4.6,-18.6,1.3,3)}
  // tháp đồng hồ thiên văn
  const X=22,Z=-25.6,YD=22;B(NGA,X,12.7,-28.6,7.6,26,5.8);for(const e of [-1,1]){B(NGA2,X+e*3.6,12.3,-25.7,.7,25.2,.6);N(VANG,X+e*3.6,25.7,-25.8,.6,1.8,.6)}day(X,17.9,-25.6,8.2,VANG);day(X,25.7,-25.6,8.4,VANG);B(NGA2,X,26,-28.6,8.6,.5,6.8);put(non4,VIT,X,29.4,-28.6,8.4,6.4,6.6);N(VANG,X,32.6,-28.6,.4,2.6,.4);for(const e of [-1.9,0,1.9])cuaso(X+e,15.6,-25.6,.8,1.7);
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.translate(128,128);const tron=(r,f)=>{g.fillStyle=f;g.beginPath();g.arc(0,0,r,0,7);g.fill()};
  tron(127,'#8a5316');tron(122,'#ffd35e');tron(108,'#a8681f');tron(104,'#123c5c');for(let i=0;i<12;i++){g.save();g.rotate(i*PI/6);g.fillStyle='#ffe08a';g.fillRect(-4,-103,8,20);g.fillStyle='#7a4710';g.fillRect(-2,-120,4,10);g.restore()}tron(76,'#f5bd45');tron(71,'#1b587b');
  for(let i=0;i<26;i++){g.fillStyle='#fff3c0';g.fillRect(cos(i*2.4)*(18+i*1.9),sin(i*2.4)*(18+i*1.9),3,3)}g.fillStyle='#ffd35e';g.beginPath();for(let i=0;i<16;i++){const r=i%2?17:44,a=i*PI/8;g.lineTo(r*sin(a),-r*cos(a))}g.fill();tron(13,'#fff0b0');
  const mt=new T.CanvasTexture(c);mt.colorSpace=T.SRGBColorSpace;mt.magFilter=T.NearestFilter;const mat=new T.Mesh(new T.CircleGeometry(3.3,48),new T.MeshBasicMaterial({map:mt,fog:false}));mat.position.set(X,YD,Z);S.add(mat);put(vong,VANG,X,YD,Z,6.9,6.9,4);
  for(const [l,w,f,col] of [[2.5,.2,.035,0xfff3c8],[1.7,.3,.0031,0xc2452f]]){const m=new T.Mesh(new T.BoxGeometry(w,l,.05).translate(0,l/2-.2,0),new T.MeshBasicMaterial({color:col,fog:false}));m.position.set(X,YD,Z+.08);S.add(m);dong.push(n=>m.rotation.z=-n*f-l)}
  gop();
  // phố nhiều tầng hai bên thành
  const nha=(x,y,z,w,h,mai)=>{B([NGA,0xe8cfa2,0xf0dcc0][Math.floor(R()*3)],x,y+h/2,z,w,h,2.6);put(non4,mai,x,y+h+w*.27,z,w*1.16,w*.55,3.1);for(let i=0;i<Math.floor(w/1.1);i++)for(let j=0;j<Math.floor(h/1.5);j++)cuaso(x-w/2+.75+i*1.05,y+.9+j*1.45,z+1.32,.32,.6)};
  for(let r=0;r<3;r++)for(let i=0;i<5;i++){nha(8.4-i*3.4-R(),TH,1-r*3.8,2.6+R(),2.4+r*1.3+R(),R()<.6?VIT:0xb5562f);if(i)nha(29.5+i*3.4+R(),0,-1-r*3.6,2.6+R(),4+r*1.6+R(),R()<.6?VIT:0xb5562f)}
  for(let r=0;r<4;r++)for(let i=0;i<6;i++){nha(4-i*3.9-R(),T2+r*1.5,-15-r*4,3+R(),2.8+R()*1.6,R()<.6?VIT:0xb5562f);nha(33+i*3.9+R(),T2+r*1.5,-15-r*4,3+R(),2.8+R()*1.6,R()<.6?VIT:0xb5562f)}
  gop(false);
  // núi xanh xa
  for(let i=0;i<26;i++){const x=-95+i*9+R()*5,h=17+R()*15;put(new T.ConeGeometry(.5,1,7+i%3),[0x86aed6,0x98bfe2,0x789fcb][i%3],x,h/2-2,-82-R()*24,46+R()*26,h,24,0,R()*6)}gop(false);
  // đài nước hai tầng
  {const x=9.4,z=15.9;Y(NGA2,x,.12,z,3.7,.24,3.7);Y(NGOC,x,.5,z,3.2,.62,3.2);Y(NGA,x,.84,z,3.34,.12,3.34);Y(0x8ff0e6,x,.91,z,2.9,.03,2.9);Y(NGA,x,1.3,z,.5,1.2,.5);Y(NGOC,x,1.94,z,1.75,.26,1.75);Y(VANG,x,2.08,z,1.82,.07,1.82);Y(0x8ff0e6,x,2.13,z,1.55,.03,1.55);Y(NGA,x,2.5,z,.3,.8,.3);O(NGOC,x,2.95,z,.5,.5,.5);N(VANG,x,3.35,z,.2,.55,.2);
   const m=new T.InstancedMesh(new T.BoxGeometry(.07,.13,.07),new T.MeshBasicMaterial({color:0xd8fffa,transparent:true,opacity:.85}),96);S.add(m);m.frustumCulled=false;const q=new T.Matrix4();dong.push(n=>{for(let i=0;i<96;i++){const t=(n*.9+i*.137)%1,a=i*2.399,up=i%3===0,r=up?.12+t*.68:.8+t*.55;q.makeTranslation(x+r*sin(a),up?2.75+1.1*t-1.75*t*t:2.1-1.2*t*t,z+r*cos(a));m.setMatrixAt(i,q)}m.instanceMatrix.needsUpdate=true})}
  // chợ mái vải đỏ
  for(const [x,z] of [[5.7,12.2],[.4,12.9]]){B(GO,x,.45,z,2.5,.9,1.1);B(0xa56a35,x,.93,z,2.7,.1,1.3);for(const a of [-1.3,1.3])for(const b of [-.75,.75])Y(GO,x+a,1.15,z+b,.11,2.3,.11);
   for(let i=0;i<8;i++){const f=i%2?0xf6e3bf:DO;B(f,x-1.31+i*.375,2.36,z,.375,.09,1.9,0,0,.24);B(f,x-1.31+i*.375,2,z+.95,.375,.34,.05)}for(let i=0;i<14;i++)O([0xe2572c,0xf0b63c,0x7fae3c,0xb23a5a][Math.floor(i/3.5)],x-1.05+(i%7)*.35,1.07,z-.2+Math.floor(i/7)*.4,.3,.28,.3);B(0x8a5a2e,x+1.75,.25,z+.4,.5,.5,.5)}
  // kênh: bờ đá, cầu vòm
  for(let z=-4;z<34;z+=.6)for(const e of [-1,1]){const x=kx(z)+e*(KENH.b+.12);if(Math.abs(z-15.5)<1.4)continue;B(R()<.5?NGA2:0xc9b08a,x,.1,z,.42,.34,.62);if(Math.round(z/.6)%4===0)B(NGA,x,.4,z,.3,.5,.3)}
  {const c=CX,n=24,w=2*CR/n,cao=u=>CC*cos(u/CR*PI/2);for(let i=0;i<n;i++){const u=-CR+(i+.5)*w,h=cao(u);B(i%2?0xe6cfa6:KEM,c+u,h-.11,15.5,w+.02,.24,2.7);for(const e of [-1,1]){B(NGA2,c+u,h-.2,15.5+e*1.42,w+.02,.44,.24);B(NGA,c+u,h+.62,15.5+e*1.42,w+.03,.12,.34);if(i%2)Y(NGA,c+u,h+.32,15.5+e*1.42,.13,.5,.13);for(let j=0;j<4;j++)O(R()<.45?LUC:[0xe8567a,0xffd04f,0xf7eefc,0xd8412f][Math.floor(R()*4)],c+u+R()*.2-.1,h+.74+R()*.14-(j===3?.4:0),15.5+e*1.42+e*(j===3?.2:.04),.19,.17,.19)}}
   for(const e of [-1,1]){for(let i=0;i<15;i++){const a=(i+.5)*PI/15;B(i%2?NGA:0xcfb78f,c+2.55*cos(a),1.5*sin(a)-.02,15.5+e*1.44,.5,.34,.3,a-PI/2)}for(const a of [-CR,CR]){B(NGA2,c+a,.55,15.5+e*1.42,.5,1.1,.5);B(NGA,c+a,1.14,15.5+e*1.42,.64,.14,.64);O(VANG,c+a,1.38,15.5+e*1.42,.36,.36,.36)}}
   // bóng cầu, bóng đèn và bầu trời trên mặt nước
   const bong=(w,d,x,z,col,op,ph)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false}));m.rotation.x=-PI/2;m.position.set(x,.075,z);S.add(m);dong.push(n=>{m.position.x=x+.06*sin(n*2.2+ph);m.material.opacity=op*(.8+.2*sin(n*1.7+ph))})};
   for(let i=0;i<11;i++){const a=(i+.5)*PI/11,x=2*cos(a);bong(.36,.5,c+x*.86,17.15+1.9*sin(a),0xf6e2ba,.5,i*.4)}
   for(let i=0;i<44;i++){const z=-3+R()*24;if(z>13.8&&z<19.4)continue;bong(.25+R()*.75,.07+R()*.05,kx(z)+(R()-.5)*3,z,i%3?0xd4f1ff:0xffd98a,.6,i)}
   for(let z=-3;z<9;z+=1.8)for(let j=0;j<3;j++)bong(.5-j*.1,.16,kx(z)+1.35-j*.42,z+j*.2,0xffc65a,.62-j*.13,z+j)}
  // hành lang đèn vàng, hoa
  const den=[];for(let z=-5;z<=9.6;z+=1.8){Y(NGA,32.2,1.4,z,.36,2.8,.36);B(NGA2,32.2,2.75,z,.6,.2,.6);if(z<9){put(vom,NGA2,32.2,2.7,z+.9,1.7,1.5,1.6,0,PI/2);den.push([32.15,2.45,z+.9])}}
  B(NGA,32.3,3.95,2.3,.5,.9,15.4);B(VIT,33.4,4.75,2.3,3.2,.16,15.8,.34);B(0xf0dcc0,35.2,3.4,2.3,2.4,6.8,15.4);B(0xb5562f,35.2,7.3,2.3,3.6,.3,16,.28);B(0xd8b98a,33.95,1.4,2.3,.1,2.8,15.2);for(let z=-4;z<9;z+=1.8){B(0x8a4e27,33.85,1,z,.1,1.9,.8);B(0xffcf70,33.97,5.8,z,.1,.9,.5)}
  for(let i=0;i<150;i++){const z=-4+R()*13,a=R()*.5;O(i%3?[0xe8567a,0xffd04f,0xf5f0ff,0xd8412f][i%4]:LUC,31.1+a,.42+R()*.3,z,.24,.22,.24)}B(GO,31.35,.2,2.4,.62,.36,13.4);
  for(const [x,z] of [[13.6,20.6],[23.4,20.6],[13.4,10.9],[23.6,10.9],[30.6,18.6]]){Y(0x3a3340,x,1.05,z,.13,2.1,.13);Y(DONG,x,.12,z,.42,.24,.42);B(VANG,x,2.25,z,.3,.42,.3);N(VIT,x,2.6,z,.55,.32,.55);den.push([x,2.25,z]);for(let i=0;i<9;i++)O(i%2?0xe8567a:LUC,x+.42*sin(i*.7),.2,z+.42*cos(i*.7),.26,.28,.26)}
  {const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'#fff6c8');q.addColorStop(.25,'#ffc94faa');q.addColorStop(1,'#ff9a2000');g.fillStyle=q;g.fillRect(0,0,32,32);const t=new T.CanvasTexture(c);for(const [x,y,z] of den){B(0xffd257,x,y,z,.2,.28,.2);const m=new T.Sprite(new T.SpriteMaterial({map:t,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.8}));m.position.set(x-.1,y,z+.1);S.add(m);dong.push(n=>m.scale.setScalar(1.05+.07*sin(n*4+z)))}}
  gop();
  // tán lá tối đóng khung hai góc trên (cây thật trong cảnh)
  for(const e of [-1,1]){const x=18.5+e*7.3,z=24.4;Y(0x2b2430,x+e*3.9,4.2,z,.55,8.4,.55);for(let i=0;i<2300;i++){const a=R()*6.28,r=Math.sqrt(R()),y=R(),px=e*.9+r*3.3*cos(a)*(1-.35*y);O(R()<.05?0x5b8a3a:[0x0f2b2a,0x163a30,0x1f4a35,0x0c2226][i%4],x+px,8.3-Math.max(0,px*e)*.36+(y-.5)*2.2+.5*sin(a*4),z+r*1.7*sin(a),.23,.1,.28,R()*2-1,R()*3)}}C.bmLa=gop(false);
  {const g=[],m=new T.MeshBasicMaterial({color:0x4a3a78,transparent:true,opacity:.3,depthWrite:false});for(const e of [-1,1]){const n=new T.InstancedMesh(new T.CircleGeometry(.5,6),m,130),q=new T.Object3D();for(let i=0;i<130;i++){const u=R(),w=R();q.position.set(18.5+e*(3.6+u*6.5),.085+i*.0002,23.6-w*u*4.6);q.rotation.set(-PI/2,0,R()*3);q.scale.set(.3+R()*.5,.2+R()*.25,1);q.updateMatrix();n.setMatrixAt(i,q.matrix)}S.add(n);n.frustumCulled=false;dong.push(t=>{n.position.x=.09*sin(t*.9+e)})}}
  // nắng xiên từ phải
  const tn=document.createElement('canvas');tn.width=32;tn.height=64;{const g=tn.getContext('2d'),q=g.createImageData(32,64);for(let y=0;y<64;y++)for(let x=0;x<32;x++){const i=(y*32+x)*4;q.data[i]=q.data[i+1]=q.data[i+2]=255;q.data[i+3]=255*sin(x/31*PI)**2*sin(y/63*PI)}g.putImageData(q,0,0)}const tnT=new T.CanvasTexture(tn);
  for(const [x,z,w,h] of [[23,8,2.6,17],[27,1,3.6,20],[21,-8,3.2,22]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tnT,color:0xffdf94,transparent:true,opacity:.1,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.position.set(x,6.5,z);m.rotation.z=-.62;S.add(m);dong.push(n=>m.material.opacity=.085+.03*sin(n*.5+x))}
  // quảng trường lát kem, la bàn mặt trời 8 tia khảm đồng
  {const n=1024,c=document.createElement('canvas');c.width=c.height=704;const g=c.getContext('2d');g.scale(704/n,704/n);g.translate(n/2,n/2);const ring=[0,.1,.2,.31,.43,.56,.69,.82,.93,1];
   for(let j=1;j<ring.length;j++){const m=Math.max(8,Math.round(ring[j]*52));for(let i=0;i<m;i++){const a=(i+j%2*.5)*2*PI/m,b=a+2*PI/m;g.beginPath();g.arc(0,0,ring[j]*n/2,a,b);g.arc(0,0,ring[j-1]*n/2,b,a,true);g.closePath();g.fillStyle=['#ead2ae','#f4e2c4','#e6cda6','#ead2ae','#e0c69d'][Math.floor(R()*5)];g.fill();g.strokeStyle='#8d6c48';g.lineWidth=4;g.stroke()}}
   const vd=(r,w,f)=>{g.beginPath();g.arc(0,0,r*n/2,0,7);g.strokeStyle=f;g.lineWidth=w;g.stroke()};vd(.965,26,'#5e3415');vd(.965,12,'#c98a3a');vd(.7,20,'#5e3415');vd(.7,10,'#c98a3a');vd(.36,16,'#5e3415');
   for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);const L=(i%2?.62:.9)*n/2,w=(i%2?.085:.12)*n/2;for(const [e,f] of [[-1,'#a85f1e'],[1,'#4d2810']]){g.beginPath();g.moveTo(0,-L);g.lineTo(e*w,-.16*n/2);g.lineTo(0,0);g.closePath();g.fillStyle=f;g.fill()}g.strokeStyle='#5e3415';g.lineWidth=3;g.beginPath();g.moveTo(0,-L);g.lineTo(w,-.16*n/2);g.lineTo(0,0);g.lineTo(-w,-.16*n/2);g.closePath();g.stroke();g.restore()}
   g.beginPath();g.arc(0,0,.13*n/2,0,7);g.fillStyle='#8a5426';g.fill();g.beginPath();g.arc(0,0,.105*n/2,0,7);g.fillStyle='#f0b63c';g.fill();
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.magFilter=T.NearestFilter;t.minFilter=T.NearestFilter;t.generateMipmaps=false;const m=new T.Mesh(new T.CircleGeometry(6,64),new T.MeshLambertMaterial({map:t}));m.rotation.x=-PI/2;m.position.set(18.5,.07,15.1);m.receiveShadow=true;S.add(m)}
  // mặt vô hình để bấm chuột lên bậc thang và cầu cho đúng ô
  {const p=[];const q=(a,b,c,d)=>p.push(...a,...b,...c,...a,...c,...d);q([13.5,0,10.5],[23.5,0,10.5],[23.5,TH,5],[13.5,TH,5]);q([14,TH,5],[23,TH,5],[23,TH,-5.5],[14,TH,-5.5]);q([14.5,TH,-5.5],[22.5,TH,-5.5],[22.5,T2,-12],[14.5,T2,-12]);q([14.5,T2,-12],[22.5,T2,-12],[22.5,T2,-16],[14.5,T2,-16]);const c=CX,k=CR/3;for(let i=0;i<6;i++){const a=c-CR+i*k,b=a+k,h=x=>nang(x,15.5+OZ);q([a,h(a),16.8],[b,h(b),16.8],[b,h(b),14.2],[a,h(a),14.2])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const m=new T.Mesh(g,new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true}));m.visible=false;S.add(m);C.bmDi=m}
 }
 const la=()=>CANH.key===-1&&CANH.cur;
 const use=CANH.use;CANH.use=z=>{use(z);if(la()&&!CANH.cur.scene.userData.bm)dung(CANH.cur)};
 const paint=TOWER.paint;TOWER.paint=(...a)=>{if(!la())return paint(...a);const C=CANH.cur,n=a[4]*.001;dong.forEach(f=>f(n));
  if(!C.bmMay){C.bmMay=1;C.bmL=0;const m=C.camera,cu=m.updateMatrixWorld;m.setViewOffset(1600,900,0,-900*.19,1600,900);m.updateMatrixWorld=function(f){this.position.y=4.3+C.bmL;return cu.call(this,f)}}
  C.bmL+=(nang(CAM.hx,CAM.hy)*(CAM.hy<OZ+11?1:.3)-C.bmL)*(1-Math.exp(-(a[5]||.016)*4));
  const mo0=CAM.hy-OZ<1.5?0:1,la0=Math.abs(CAM.hx-18.5)<3.5?1:0;for(const [m,mo] of [...C.bmCong.map(m=>[m,mo0]),[C.bmLa,la0]]){const t=m.material;t.transparent=true;t.opacity+=(mo-t.opacity)*.12;m.visible=t.opacity>.03;t.depthWrite=t.opacity>.9}
  const p=paint(...a);
  if(!C.bmSang){C.bmSang=1;C.scene.fog.density=.0085;C.scene.traverse(l=>{if(l.isHemisphereLight){l.color.setHex(0xfff0e4);l.groundColor.setHex(0xa48fd0);l.intensity=1.95}if(l.isDirectionalLight){l.color.setHex(0xffe0ae);l.intensity=3.1}})}
  return(x,z)=>{const q=p(x,z),h=nang(x,z);if(h)q.y-=h*q.s/.97;return q}};
 const pose=Azure.pose;Azure.pose=function(s,x,y,z,...r){return pose.call(this,s,x,la()?y+nang(x,z):y,z,...r)};
 const click=TOWER.click,ray=new T.Raycaster();TOWER.click=(X,Y)=>{if(la()){const {W,H}=RK.frame,C=CANH.cur;ray.setFromCamera({x:2*X/W-1,y:1-2*Y/H},C.camera);C.bmDi.visible=true;const h=ray.intersectObject(C.bmDi)[0];C.bmDi.visible=false;if(h)return CANH.bam(h.point.x,h.point.z)}return click(X,Y)};
 return{nang,kx,OZ}})();
