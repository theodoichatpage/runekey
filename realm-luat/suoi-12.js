/* ===== Bờ Suối 12 bước (vùng 2): ?buoc=0..12, cộng dồn. Chỉ hiển thị, không đụng va chạm, luật, bản lưu.
   Nạp TRƯỚC canh-suoi.js. Nước bước 4-6, 9, 11 là suoi.js của Codex. ===== */
const BS=(()=>{const q=new URLSearchParams(location.search),v=q.get('buoc'),n=v==null||v===''||isNaN(v)?12:Math.max(0,Math.min(12,Math.floor(+v)));
 const h1=(a,b=0)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},tam=z=>14+1.05*Math.sin(z*.33);
 let S=null,may=null,suong=[],nuoc=false;
 // chỗ được phép có sậy: từng cụm ngắn, chừa cầu (z 20.5) và lối lội (z 28 tới 31)
 const trong=z=>Math.abs(z-20.5)<3.1||z>26.2&&z<33;
 return{n,tam,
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
  init(o){S=o;suong=[];const{T,scene,height,waterAt}=o;
   // nền đồng cỏ xa, để mép bản đồ không hở ra màu trời
   {const m=new T.Mesh(new T.PlaneGeometry(420,260),new T.MeshBasicMaterial({color:0x6f8f4c}));m.rotation.x=-Math.PI/2;m.position.set(44,-1.1,10);scene.add(m)}
   // bóng dưới cầu
   if(n>=4){const c=document.createElement('canvas');c.width=64;c.height=48;const g=c.getContext('2d');for(let y=0;y<48;y+=2)for(let x=0;x<64;x+=2){const d=Math.min(y,46-y)/12+.25;g.fillStyle='rgba(10,30,46,'+(.62*Math.min(1,d)).toFixed(2)+')';g.fillRect(x,y,2,2)}
    const t=new T.CanvasTexture(c);t.magFilter=T.NearestFilter;const m=new T.Mesh(new T.PlaneGeometry(3.9,3.5),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(tam(20.5)-.25,height(tam(20.5),20.5)+.05,20.75);m.renderOrder=3;scene.add(m)}
   // sương mỏng phía núi
   if(n>=10){const c=document.createElement('canvas');c.width=256;c.height=48;const g=c.getContext('2d');for(let y=0;y<48;y+=2)for(let x=0;x<256;x+=2){const u=x/256*6.283,d=y/48,w=.5+.24*Math.sin(u*2+d*3)+.16*Math.sin(u*5-d*5)+.1*Math.sin(u*11+d*2),a=Math.max(0,w*Math.sin(Math.PI*Math.min(1,d*1.02))**1.3);g.fillStyle='rgba(238,248,246,'+(Math.round(a*9)/9).toFixed(2)+')';g.fillRect(x,y,2,2)}
    for(const[z,y,h,a]of[[-9,1.5,3.4,.36],[-16,2.8,5.4,.42],[-25,4.6,8,.4]]){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.repeat.set(3,1);t.magFilter=T.NearestFilter;const m=new T.Mesh(new T.PlaneGeometry(190,h),new T.MeshBasicMaterial({map:t,transparent:true,opacity:a,depthWrite:false,fog:false}));m.position.set(44,y,z);scene.add(m);suong.push([t,.0022+.0012*suong.length])}}
   nuoc=n>=4&&!!window.SUOI;if(nuoc){SUOI.init({T,scene,camera:o.camera,renderer:o.renderer,height,waterAt,tam,D:o.D});const f=scene.getObjectByName('BoSuoiFlow');f.renderOrder=2;
    // gợn và giọt của Codex mảnh hơn một điểm ảnh ở cỡ cảnh này: làm dày cho hợp hạt pixel, giữ nguyên nhịp và luật
    f.material.fragmentShader=f.material.fragmentShader.replace('smoothstep(.015,.069,abs(s-a*.95))','smoothstep(.045,.10,abs(s-.16-a*.95))').replace('*(1.-a/.78);','*1.25*(1.-a/.78);');
    for(const o of scene.children)if(o.isPoints){o.material.size=.085;o.material.opacity=1;o.renderOrder=4}}},
  update(t,o){if(may)may.offset.x=t*.0011;for(const[x,v]of suong)x.offset.x=t*v;if(nuoc)SUOI.update(t,{buoc:n,...o})},
  dispose(){if(nuoc)SUOI.dispose();S=null;may=null;suong=[];nuoc=false}}})();
