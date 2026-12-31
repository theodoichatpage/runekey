/* ===== Bờ Suối 12 bước (vùng 2): ?buoc=0..12, cộng dồn. Chỉ hiển thị, không đụng va chạm, luật, bản lưu.
   Nạp TRƯỚC canh-suoi.js. Nước bước 4-6, 9, 11 là suoi.js của Codex. ===== */
const BS=(()=>{const q=new URLSearchParams(location.search),v=q.get('buoc'),n=v==null||v===''||isNaN(v)?12:Math.max(0,Math.min(12,Math.floor(+v)));
 const h1=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},tam=z=>14+1.05*Math.sin(z*.33);
 let S=null,may=null,suong=[],nuoc=false,nui=false;
 // chỗ được phép có sậy: từng cụm ngắn, chừa cầu (z 20.5) và lối lội (z 28 tới 31)
 const trong=z=>Math.abs(z-20.5)<3.1||z>26.2&&z<33;
 // độ tan vào sương: theo mép bắc bản đồ và theo khoảng cách
 const H='vec3(.66,.79,.67)';
 return{n,tam,
  XA:'float xa26=max(max(1.-smoothstep(-11.5,-4.,xa3.x),smoothstep(96.,103.5,xa3.x)),max(1.-smoothstep(-15.5,-3.5,xa3.z),.62*smoothstep(27.,58.,cameraPosition.z-xa3.z)));dayColor=mix(dayColor,'+H+',xa26);',
  xa(s){s.vertexShader='varying vec3 xa3;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n#ifdef USE_INSTANCING\nxa3=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nxa3=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif');s.fragmentShader='varying vec3 xa3;\n'+s.fragmentShader},
  /* bụi thấp phía xa: một lưới duy nhất, so le hai bên, chừa lòng suối */
  bui({T,scene,height,mat,geo}){if(n<3)return;const p=geo.attributes.position,uv=geo.attributes.uv,ix=geo.index?geo.index.array:null,P=[],U=[],I=[];let q=0;
   geo.computeBoundingBox();const b=geo.boundingBox,cx=(b.min.x+b.max.x)/2,cy=(b.min.y+b.max.y)/2,cz=(b.min.z+b.max.z)/2;
   for(let i=0;i<46;i++){const x=-8+i*2.4+2.2*h1(i,301),z=-3.2-9.5*h1(i,302);if(Math.abs(x-tam(z))<3.3)continue;const w=1.5+1.9*h1(i,303),h=(1+1.1*h1(i,304))*(h1(i,305)<.2?1.5:1),a=h1(i,306)*6.3,c=Math.cos(a),d=Math.sin(a),y0=height(x,z)-.1;
    const gh=q;for(let k=0;k<p.count;k++){const X=p.getX(k)-cx,Y=p.getY(k)-b.min.y,Z=p.getZ(k)-cz;P.push(x+(X*c-Z*d)*w,y0+Y*h*1.7,z+(X*d+Z*c)*w);U.push(uv.getX(k),uv.getY(k));q++}
    if(ix)for(const k of ix)I.push(gh+k);else for(let k=0;k<p.count;k++)I.push(gh+k)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();const m=new T.Mesh(g,mat.clone());m.material.onBeforeCompile=mat.onBeforeCompile;m.material.customProgramCacheKey=()=>'bui-xa';m.name='BuiXa';scene.add(m)},
  /* cầu: ván ghép dịu màu, thớ nhỏ, không sọc tương phản */
  cau({B,C}){if(n<1){B(0x8b6a4a,0,.127,0,5.9,.18,2.92);for(const k of[-1,1])B(0x7a5b3f,0,.6,k*1.42,5.7,.5,.14);return}
   const G=[0x8a6844,0x916e49,0x86643f,0x8d6b48,0x94724d];
   for(const k of[-1,1])B(0x5e4530,0,.03,k*1.12,5.9,.16,.2);// dầm dọc
   for(let i=0;i<24;i++){const x=-2.93+i*.255;B(G[Math.floor(h1(i,3)*5)],x,.135+.012*h1(i,7),.03*(h1(i,9)-.5),.243,.13,2.86+.1*h1(i,5));
    if(n>=2){for(let j=0;j<3;j++)B(h1(i,j+20)<.5?0x7c5c3b:0x9c7a54,x+.07*(j-1),.205+.012*h1(i,7),1.1*(h1(i,j+30)-.5),.018,.006,.5+.9*h1(i,j+40));
     for(const k of[-1,1])B(0x53402f,x,.206+.012*h1(i,7),k*1.12,.04,.008,.04)}}
   for(const k of[-1,1]){for(let i=-2;i<=2;i++){C(0x74563a,i*1.37,.42,k*1.42,.15,1.36,.15);B(0x8f6e4a,i*1.37,1.1,k*1.42,.2,.07,.2)}
    B(0x86664a,0,.92,k*1.42,5.72,.1,.12);B(0x7d5e42,0,.55,k*1.42,5.6,.07,.09)}
   for(const a of[-1.7,1.7])for(const k of[-1,1])C(0x5e4632,a,-.2,k*1.1,.22,.7,.22)},// trụ chìm: hai bên lòng, để nước vòng qua
  /* sậy thành cụm có khoảng hở, cuội sáng ven bờ. put(x,z,vẽ) đưa gốc tới đúng chỗ */
  ven({dat,C,O,B}){if(n<1)return;let id=0;
   for(const k of[-1,1])for(let z=1.5;z<48;){const cum=h1(id++,k+4);const dai=1.1+1.6*cum;
    if(!trong(z)&&!trong(z+dai)&&cum>.2){const m=5+Math.floor(cum*6);for(let i=0;i<m;i++){const zz=z+dai*h1(id,i+k*9),a=k*(2.12+.62*h1(id,i+31+k)),hh=.8+.7*h1(id,i+50);dat(tam(zz)+a,zz);
      for(let j=0;j<3;j++){const g=(h1(id*7+i,j)-.5)*.42,dx=(j-1)*.075;C([0x7fae4c,0x93bd58,0x6d9c46][(i+j)%3],dx,hh*(.44+.05*j),.05*(j-1),.035,hh*(.88+.1*j),.035,g*.55);
       if(j==1&&h1(id,i+70)<.55)C(0xa86c3c,dx-g*.3*hh,hh*.98,0,.09,.27,.09,g*.55)}
      for(const s of[-1,1])B(0x7aa64c,s*.11,hh*.3,0,.028,hh*.6,.05,-s*.5)}}
    z+=dai+1+2.6*h1(id,k+80)}
   for(let i=0;i<420;i++){const z=1+47*h1(i,101),k=i%2?1:-1,s=.12+.24*h1(i,103)**2,a=k*(1.62+.6*h1(i,102));if(Math.abs(z-20.5)<1.6)continue;if(z>27.4&&z<31.6&&s>.15)continue;dat(tam(z)+a,z);O([0xece4d0,0xcfc8ba,0xf6eeda,0xbdbbb0,0xdccaa8][i%5],0,s*.24,0,s*1.25,s*.62,s,h1(i,104)*3)}
   for(let i=0;i<16;i++){const z=2+45*h1(i,201);if(trong(z))continue;const a=(h1(i,202)-.5)*2.5,s=.3+.3*h1(i,203);dat(tam(z)+a,z);O(0x8d918c,0,.02,0,s*1.3,s*.7,s);O(0xb4b5a8,.02,s*.2,-.02,s*.8,s*.4,s*.62)}},
  /* bầu trời: bước 3 mới có mây và trời trong */
  troi(T,D){const c=document.createElement('canvas');c.width=n>=3?512:8;c.height=n>=3?288:512;const g=c.getContext('2d'),W=c.width,H=c.height;
   if(n<3){g.fillStyle='#b9c4c4';g.fillRect(0,0,W,H)}else{const a=g.createLinearGradient(0,0,0,H);a.addColorStop(0,'#5fb2e6');a.addColorStop(.24,'#a6dbf2');a.addColorStop(.42,'#eaf6ea');a.addColorStop(.6,'#fbeec4');g.fillStyle=a;g.fillRect(0,0,W,H);
    const o=(x,y,w,hh,m)=>{g.fillStyle=m;for(const d of[-W,0,W])g.fillRect(Math.round((x+d)/2)*2,Math.round(y/2)*2,Math.max(2,Math.round(w/2)*2),Math.max(2,Math.round(hh/2)*2))};
    for(let i=0;i<8;i++){const x=(i*71+30*h1(i,1))%W,y=16+54*h1(i,2),k=.55+.75*h1(i,3);for(const[l,m]of[[3,'#cfe3ea'],[0,'#ffffff']])for(let j=0;j<11;j++){const u=j/10,h=(9+13*Math.sin(u*3.14)*(.6+.6*h1(i,j+9)))*k;o(x+u*74*k,y-h+l+10*k,11*k,h-(l?0:3),m)}}}
   const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;if(n>=3){t.wrapS=T.RepeatWrapping;t.magFilter=T.NearestFilter;may=t}else may=null;return t},
  /* cây: năm dáng (tán xòe, cao thon, nghiêng gió, nhiều tầng, cây non). Gốc giữ nguyên chỗ nên va chạm không đổi.
     che = phía sau cây có đường: chọn dáng hẹp để không khuất lối đi */
  cay({T,tr,i,che}){if(n<1)return;const[bark,leaf]=tr.children,D5=che?[1,4][i%2]:[0,3,1,2,0,4,3][i%7],R=j=>h1(i*3+11,j),PI2=Math.PI*2;
   // tâm các cụm lá: [góc, xa, cao, bán kính]
   const m=[6,4,5,7,3][D5],L=[];for(let j=0;j<m;j++){const a=j/m*PI2+R(j)*1.1,r=[.34,.11,.24,.27,.13][D5]*(.7+.5*R(j+9)),y=[.68,.56+.42*j/m,.64+.12*R(j+5),.5+.42*j/m,.62][D5]+.1*(R(j+20)-.5);L.push([Math.cos(a)*r+(D5==2?.16:0),y,Math.sin(a)*r,[.23,.21,.21,.19,.22][D5]*(.85+.35*R(j+30))])}
   L.push([D5==2?.2:.02,[.83,1.05,.86,.96,.76][D5],0,[.24,.19,.2,.19,.2][D5]]);
   const g=leaf.geometry,p=g.attributes.position,ix=g.index?g.index.array:null,q=ix?ix.length/3:p.count/3,cha=new Int32Array(p.count).map((_,k)=>k),goc=k=>{while(cha[k]!=k)k=cha[k]=cha[cha[k]];return k};
   for(let f=0;f<q;f++){const a=ix?ix[f*3]:f*3,b=ix?ix[f*3+1]:f*3+1,c=ix?ix[f*3+2]:f*3+2;cha[goc(b)]=goc(a);cha[goc(c)]=goc(a)}
   const M=new Map();for(let k=0;k<p.count;k++){const r=goc(k);let e=M.get(r);if(!e)M.set(r,e={x:0,y:0,z:0,v:[]});e.x+=p.getX(k);e.y+=p.getY(k);e.z+=p.getZ(k);e.v.push(k)}
   // mỗi chùm lá dời vào một cụm, nằm quanh vỏ cụm; giữ nguyên hình lá
   let u=0;const N=M.size;for(const e of M.values()){const c=e.v.length,o=L[u%L.length],k=(Math.floor(u/L.length)+.5)/Math.ceil(N/L.length),v=1-1.75*k,a=k*N*2.4+u,w=Math.sqrt(Math.max(0,1-v*v)),z=.62+.38*h1(u,i),s=.72+.3*h1(u,i+3);
     const X=o[0]+Math.cos(a)*w*o[3]*z,Y=o[1]+v*o[3]*.72*z,Z=o[2]+Math.sin(a)*w*o[3]*z;e.x/=c;e.y/=c;e.z/=c;for(const j of e.v)p.setXYZ(j,X+(p.getX(j)-e.x)*s,Y+(p.getY(j)-e.y)*s,Z+(p.getZ(j)-e.z)*s);u++}
   p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
   // thân cong, chia cành tới từng cụm lá
   const V=[],ong=(A,B,a,b)=>{const d=new T.Vector3().subVectors(B,A),l=d.length(),c=new T.CylinderGeometry(b,a,l,6,1).toNonIndexed();c.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));c.translate((A.x+B.x)/2,(A.y+B.y)/2,(A.z+B.z)/2);V.push(c)},v3=(x,y,z)=>new T.Vector3(x,y,z);
   const la=D5==2?.1:.05*(R(40)-.5),h=[.36,.46,.4,.4,.38][D5],w0=[.05,.036,.042,.044,.028][D5],T0=v3(0,-.02,0),T1=v3(la*.4,h*.55,.01),T2=v3(la,h,0);
   ong(T0,T1,w0*1.25,w0*.9);ong(T1,T2,w0*.9,w0*.72);for(let j=0;j<4;j++){const a=j*1.57+R(j+50);ong(v3(Math.cos(a)*w0*1.9,-.02,Math.sin(a)*w0*1.9),v3(0,.07,0),w0*.42,w0*.3)}// rễ
   for(const o of L){const e=v3(o[0]*.85,o[1]-o[3]*.2,o[2]*.85),c=v3(T2.x+(e.x-T2.x)*.55,T2.y+(e.y-T2.y)*.38,T2.z+(e.z-T2.z)*.55);ong(T2,c,w0*.5,w0*.32);ong(c,e,w0*.32,w0*.13)}
   const P=[],U=[];for(const c of V){P.push(...c.attributes.position.array);U.push(...c.attributes.uv.array)}const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(P,3));b.setAttribute('uv',new T.Float32BufferAttribute(U,2));b.computeVertexNormals();bark.geometry=b;
   const k=[1.02,1.08,1,1.06,.8][D5]*(.92+.16*R(60));tr.scale.multiplyScalar(k)},
  init(o){S=o;suong=[];const{T,scene,height,waterAt}=o;
   // nền đồng cỏ xa, để mép bản đồ không hở ra màu trời
   {const m=new T.Mesh(new T.PlaneGeometry(420,150),new T.MeshBasicMaterial({color:0x6f8f4c}));m.rotation.x=-Math.PI/2;m.position.set(44,-1.1,n>=3?42:10);scene.add(m)}
   // bóng dưới cầu
   if(n>=4){const c=document.createElement('canvas');c.width=64;c.height=48;const g=c.getContext('2d');for(let y=0;y<48;y+=2)for(let x=0;x<64;x+=2){const d=Math.min(y,46-y)/12+.25;g.fillStyle='rgba(10,30,46,'+(.62*Math.min(1,d)).toFixed(2)+')';g.fillRect(x,y,2,2)}
    const t=new T.CanvasTexture(c);t.magFilter=T.NearestFilter;const m=new T.Mesh(new T.PlaneGeometry(3.9,3.5),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(tam(20.5)-.25,height(tam(20.5),20.5)+.05,20.75);m.renderOrder=3;scene.add(m)}
   // sương mỏng phía núi
   if(n>=10){const c=document.createElement('canvas');c.width=256;c.height=48;const g=c.getContext('2d');for(let y=0;y<48;y+=2)for(let x=0;x<256;x+=2){const u=x/256*6.283,d=y/48,w=.5+.24*Math.sin(u*2+d*3)+.16*Math.sin(u*5-d*5)+.1*Math.sin(u*11+d*2),a=Math.max(0,w*Math.sin(Math.PI*Math.min(1,d*1.02))**1.3);g.fillStyle='rgba(238,248,246,'+(Math.round(a*9)/9).toFixed(2)+')';g.fillRect(x,y,2,2)}
    for(const[z,y,h,a]of[[-9,1.5,3.4,.36],[-16,2.8,5.4,.42],[-25,4.6,8,.4]]){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.repeat.set(3,1);t.magFilter=T.NearestFilter;const m=new T.Mesh(new T.PlaneGeometry(190,h),new T.MeshBasicMaterial({map:t,transparent:true,opacity:a,depthWrite:false,fog:false}));m.position.set(44,y,z);scene.add(m);suong.push([t,.0022+.0012*suong.length])}}
   nui=n>=3&&!!window.NUI;if(nui)NUI.init({T,scene,camera:o.camera,renderer:o.renderer,buoc:n});if(nui){const m=scene.getObjectByName('BoSuoiPanorama').material;m.depthTest=true;m.fragmentShader=m.fragmentShader.replace('vec3(.61,.745,.585),smoothstep(.76,1.,y)*.84',H+',smoothstep(.62,.85,y)')}// đất có thứ tự vẽ sớm hơn: so độ sâu để núi chỉ nằm sau
   nuoc=n>=4&&!!window.SUOI;if(nuoc){SUOI.init({T,scene,camera:o.camera,renderer:o.renderer,height,waterAt,tam,D:o.D});const f=scene.getObjectByName('BoSuoiFlow');f.renderOrder=2;
    // gợn và giọt của Codex mảnh hơn một điểm ảnh ở cỡ cảnh này: làm dày cho hợp hạt pixel, giữ nguyên nhịp và luật
    f.material.fragmentShader=f.material.fragmentShader.replace('smoothstep(.015,.069,abs(s-a*.95))','smoothstep(.045,.10,abs(s-.16-a*.95))').replace('*(1.-a/.78);','*1.25*(1.-a/.78);');
    if(n>=3)f.material.fragmentShader=f.material.fragmentShader.replace(/\}\s*$/,'gl_FragColor.a*=smoothstep(-15.5,-3.5,p.y)*(1.-.6*smoothstep(27.,58.,cameraPosition.z-p.y));}');
    for(const o of scene.children)if(o.isPoints){o.material.size=.085;o.material.opacity=1;o.renderOrder=4}}},
  update(t,o){if(nui)NUI.update(t,{camera:S.camera,buoc:n});if(may)may.offset.x=t*.0011;for(const[x,v]of suong)x.offset.x=t*v;if(nuoc)SUOI.update(t,{buoc:n,...o})},
  dispose(){if(nui)NUI.dispose();nui=false;if(nuoc)SUOI.dispose();S=null;may=null;suong=[];nuoc=false}}})();
