/* ===== Mặt đất liền khối, nước, cỏ và gió cho 18 vùng =====
   Dựng từ tuyến đường gốc (atlas18.js) và công thức sông, hồ, hào của Codex, thay các ô vuông của lớp Terrain.
   Chỉ là hình: lưới đi lại, va chạm, boss vẫn lấy từ a.luoi. */
const MATDAT=(()=>{const T=THREE,{sin,cos,hypot,abs,min,max,floor}=Math;
 // kiểu đất: co cỏ · cat cát · tuyet tuyết · da đá · bang hồ băng; lat: đường lát giữ nguyên gạch; cỏ, hoa: độ dày; cao: chiều cao cỏ
 const K=[{k:'co',co:.85,cao:.34,hoa:.10},{k:'co',co:.95,cao:.42,hoa:.22},{k:'co',co:.95,cao:.5,hoa:.24},{k:'co',co:.7,cao:.4,hoa:.08},{k:'co',co:.95,cao:.36,hoa:.26},{k:'co',co:1,cao:.62,hoa:.34},{k:'cat',co:.07,cao:.6,hoa:.03},{k:'co',co:.95,cao:.5,hoa:.24},{k:'cat',co:.05,cao:.5,hoa:.01},{k:'co',co:.8,cao:.7,hoa:.07},{k:'da',co:.05,cao:.3,hoa:.05},{k:'tuyet',co:.05,cao:.45,hoa:.01},{k:'da',co:.16,cao:.4,hoa:.03,lat:1},{k:'may'},{k:'da',co:.07,cao:.5,hoa:.03},{k:'bang',co:0,hoa:0,lat:1},{k:'may'},{k:'da',co:.14,cao:.4,hoa:.06,phien:1}];
 // độ sâu nước (đơn vị ô lưới gốc 90×50), dương là nước
 const NUOC={2:(x,z)=>3.7-abs(x-36-10*sin(z*.19)),6:(x,z)=>22-hypot(x-46,z-6),9:(x,z)=>(.1-sin(x*.35)-cos(z*.43))*2.2,12:(x,z)=>min(x-13,72-x,z-11,39-z),14:(x,z)=>3-abs(z-25-7*sin(x*.19)),15:()=>3};
 const NN=`float rh(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 uniform sampler2D uNhieu;float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(uNhieu,(i+f+.5)/256.).r;}
 `,CHUNG=`uniform sampler2D uTruong;uniform float uT;uniform vec2 uNguoi;
 vec2 truong(vec2 p){return texture2D(uTruong,p/vec2(180.,100.)).rg;}
 float cao(vec2 p){return texture2D(uTruong,p/vec2(180.,100.)).a;}
 vec3 nang(vec2 p,vec3 toi,vec3 sang){float c=rn(p*.085-vec2(.039,.017)*uT),d=rn(p*.57+sin(uT*1.3)*.06)+.38*rn(p*2.3+.09*cos(uT));return mix(toi,sang,smoothstep(.32,.72,c*.65+d*.29));}
 `;
 const fr=v=>v-floor(v),rh=(x,y)=>{let a=fr(x*.1031),b=fr(y*.103),c=fr(x*.0973);const d=a*(b+33.33)+b*(c+33.33)+c*(a+33.33);a+=d;b+=d;c+=d;return fr((a+b)*c)},ss=(a,b,x)=>{const t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)},rn=(x,y)=>{const i=floor(x),j=floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return(rh(i,j)*(1-u)+rh(i+1,j)*u)*(1-v)+(rh(i,j+1)*(1-u)+rh(i+1,j+1)*u)*v};
 function truong(a){const W=360,H=200,D=new Uint16Array(W*H*4),h=T.DataUtils.toHalfFloat,nuoc=NUOC[a.z],[bx,bz]=a.boss,[sx,sz]=a.spawn,R=new Float32Array(W*H);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const x=(i+.5)/4,z=(j+.5)/4;let r=min(hypot(x-bx/2,z-bz/2)-4.35,hypot(x-sx/2,z-sz/2)-2.85);
   for(const p of a.paths){const w=p[0]/2+.42;for(let k=1;k+3<p.length;k+=2){const ax=p[k]/2,az=p[k+1]/2,u=p[k+2]/2-ax,v=p[k+3]/2-az,f=max(0,min(1,((x-ax)*u+(z-az)*v)/(u*u+v*v)));r=min(r,hypot(x-ax-u*f,z-az-v*f)-w)}}
   const o=(j*W+i)*4;R[j*W+i]=r*2;D[o]=h(max(-9,min(9,r*2)));D[o+1]=h(nuoc?max(-9,min(9,nuoc(x,z)*2)):-9);const X=x*2,Z=z*2,rr=r*2,w=nuoc?nuoc(x,z)*2:-9,n=rn(X*.23,Z*.23)*.7+rn(X*.61,Z*.61)*.3;D[o+2]=h(rn(X*.16+3,Z*.16+3)*.6+rn(X*.55,Z*.55)*.4);D[o+3]=h(ss(.05,.6,rr)*.1+ss(1,5,rr)*(n-.25)*.55*(1-ss(-3,-.5,w))-ss(-.35,2.2,w)*1.25)}
  const t=new T.DataTexture(D,W,H,T.RGBAFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t}
 // bỏ ô vuông, giữ bệ tròn ở điểm vào và boss, giữ cầu gỗ trên nước
 function loc(a,L){const k=K[a.z],nuoc=NUOC[a.z],TAM=[[a.spawn[0]/2,a.spawn[1]/2,1.72],[a.boss[0]/2,a.boss[1]/2,3.57]];if(k.k==='may'){for(const p of L)if(p.ten.includes('Terrain')&&p.col){const c=p.col,d=new T.Color('#'+a.mau[1]);for(let i=0;i<c.count;i++){const x=p.pos.getX(i),y=p.pos.getZ(i);if(p.pos.getY(i)-VUNGdoc(a.z,x,y)>.012||TAM.some(t=>hypot(x-t[0],y-t[1])<t[2]))continue;const f=.62;c.setXYZ(i,c.getX(i)*(1-f)+d.r*f,c.getY(i)*(1-f)+d.g*f,c.getZ(i)*(1-f)+d.b*f)}}return}
  const uot=(x,z)=>nuoc&&a.z!==15&&nuoc(floor(x),floor(z))>=0;
  for(const p of L){const v=p.pos,I=p.idx,dat=p.ten.includes('Terrain'),kt=p.ten.includes('Architecture'),moc=p.ten.includes('Landmark');if(!dat&&!kt&&!moc)continue;const N=[],A=I.array||I;
   for(let i=0;i<A.length;i+=3){const X=[],Y=[],Z=[];for(let j=0;j<3;j++){const q=A[i+j];X.push(v.getX(q));Z.push(v.getZ(q));Y.push(v.getY(q)-VUNGdoc(a.z,v.getX(q),v.getZ(q)))}
    const cx=(X[0]+X[1]+X[2])/3,cz=(Z[0]+Z[1]+Z[2])/3,cy=max(...Y);let giu=1;
    if(dat){const be=cy>.011&&TAM.some(t=>hypot(cx-t[0],cz-t[1])<t[2]);giu=be||(cy>-.05&&(k.lat||uot(cx,cz)))||(min(...Y)>-1.1&&cy>.05)}
    else if(kt){if(!k.lat&&Y.every(y=>abs(y+.18)<.02||abs(y-.15)<.02)&&!uot(cx,cz))giu=0;if(!k.lat&&cy<.72&&max(...Z)-min(...Z)<.004&&max(...X)-min(...X)<.26)giu=0;if(a.z===3&&cy<.1&&X.every((x,j)=>{const d=hypot(x-44,Z[j]-24);return d>3.8&&d<8.2}))giu=0}
    else if(cy<.02&&X.every((x,j)=>hypot(x-X[0],Z[j]-Z[0])<16.2)&&max(...X)-min(...X)+max(...Z)-min(...Z)>2.5)giu=0;
    if(giu)N.push(A[i],A[i+1],A[i+2])}
   if(kt&&a.z===12&&p.col){const c=p.col;for(let i=0;i<c.count;i++){const y=v.getY(i);if(y>-.02&&y<.045&&c.getX(i)>c.getZ(i)*1.5){const g=c.getX(i);c.setXYZ(i,g*.42,g*.36,g*.55)}}}
   p.idx=N;if(dat&&!k.phien&&p.col){const c=p.col,d=new T.Color('#'+a.mau[1]);for(let i=0;i<c.count;i++){const x=v.getX(i),y=v.getZ(i),h=v.getY(i)-VUNGdoc(a.z,x,y);if(h>.012||(uot(x,y)&&a.z!==15)||TAM.some(t=>hypot(x-t[0],y-t[1])<t[2]))continue;const f=.7;c.setXYZ(i,c.getX(i)*(1-f)+d.r*f,c.getY(i)*(1-f)+d.g*f,c.getZ(i)*(1-f)+d.b*f)}}}}
 function tan(a,L){const X=['126555','268054','408747','405638','68653a'].map(c=>new T.Color('#'+c)),O=[];if(![2,4,5,7,9].includes(a.z))return O;
  for(const p of L){if(!/Biome|Landmark/.test(p.ten)||!p.col)continue;const v=p.pos,c=p.col,A=p.idx.array||p.idx,la=i=>X.findIndex(k=>abs(k.r-c.getX(i))+abs(k.g-c.getY(i))+abs(k.b-c.getZ(i))<.012),cha=new Map(),tim=k=>{while(cha.get(k)!==k)k=cha.get(k);return k},khoa=i=>[v.getX(i),v.getY(i),v.getZ(i)].map(n=>n.toFixed(2)).join(),N=[],D=[];
   for(let i=0;i<A.length;i+=3){const m=la(A[i]);if(m<0){N.push(A[i],A[i+1],A[i+2]);continue}const K=[0,1,2].map(j=>khoa(A[i+j])+m);for(const k of K)if(!cha.has(k))cha.set(k,k);const g=tim(K[0]);cha.set(tim(K[1]),g);cha.set(tim(K[2]),g);D.push([K[0],A[i],A[i+1],A[i+2]])}
   const G=new Map();for(const [k,...q] of D){const g=tim(k);let b=G.get(g);if(!b)G.set(g,b=[1e9,1e9,1e9,-1e9,-1e9,-1e9,la(q[0])]);for(const i of q){const P=[v.getX(i),v.getY(i)-VUNGdoc(a.z,v.getX(i),v.getZ(i)),v.getZ(i)];for(let j=0;j<3;j++){b[j]=min(b[j],P[j]);b[j+3]=max(b[j+3],P[j])}}}
   for(const b of G.values())O.push([b[0]+b[3],b[1]*1.45,b[2]+b[5],(b[3]-b[0])*2,(b[4]-b[1])*1.45,(b[5]-b[2])*2,X[b[6]].getHex()]);p.idx=N}return O}
 let VUNGdoc=()=>0;
 function dung(C,a,H){const z=a.z,k=K[z],G=new T.Group(),mau=n=>({value:new T.Color('#'+a.mau[n])}),U={uNhieu:NHIEU,uT:{value:0},uNguoi:H,uTruong:{value:null},uDat:mau(0),uDuong:mau(1),uNhan:mau(2),uToiM:mau(3),uSang:mau(4),uTam:{value:new T.Vector2()}},dem=[9,10,12,13,14,17].includes(z),rung=z===7||z===9;C.vung.add(G);
  const TOI=rung?'vec3(.34,.56,.63)':dem?'vec3(.67,.72,.86)':'vec3(.63,.76,.88)',SANG=rung?'vec3(1.56,1.38,.86)':'vec3(1.19,1.12,.99)';let Px=0,Pz=0;
  C.matTick=()=>{U.uT.value=performance.now()*.001;U.uTam.value.set(CAM.x,CAM.y);const s=.66;for(const o of G.children)if(o.userData.theo)o.position.set(floor(CAM.x/s)*s,o.userData.y||0,floor(CAM.y/s)*s-10)};
  if(k.k==='may'){// vùng trên trời: biển mây trôi bên dưới
   const m=new T.Mesh(new T.PlaneGeometry(150,120).rotateX(-Math.PI/2),new T.ShaderMaterial({uniforms:U,depthWrite:false,vertexShader:'varying vec2 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:NN+`varying vec2 p;uniform float uT;uniform vec3 uDat,uDuong,uNhan,uSang;void main(){vec2 q=floor(p*7.)/7.;vec2 w=vec2(uT*.35,uT*.12);float n=rn(q*.11+w*.1)*.5+rn(q*.27+w*.2)*.3+rn(q*.7-w*.13)*.14+rn(q*1.7+w*.3)*.06;float s=n-(rn((q+vec2(-1.2,1.2))*.11+w*.1)*.5+rn((q+vec2(-1.2,1.2))*.27+w*.2)*.3+rn((q+vec2(-1.2,1.2))*.7-w*.13)*.14+.03);
     float b=floor(smoothstep(.34,.62,n)*7.+rh(q*7.)*.6)/7.;vec3 c=${z===16?'mix(vec3(.16,.42,.72),vec3(.93,.95,1.),b);c=mix(c*vec3(.72,.82,1.),c*vec3(1.1,1.04,.94),smoothstep(-.09,.09,s))':'mix(uDat*1.1,uNhan*.75,b);c=mix(c,mix(uNhan,uSang,.45),b*b*b*.55);c*=.8+.45*smoothstep(-.09,.09,s);vec2 g=floor(p*3.);c+=uSang*step(.9965,rh(g))*(.55+.45*sin(uT*2.+rh(g+7.)*40.))*(1.-b)'};gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
     }`}));m.userData={theo:1,y:-11};m.renderOrder=-2;m.frustumCulled=false;G.add(m);return}
  U.uTruong.value=truong(a);
  // ----- đất -----
  const NEN={co:`float la=rh(floor(q*vec2(9.,5.)));float t=rn(q*.31)*.55+rn(q*1.3)*.3+la*.22;t=floor(t*6.)/6.;c=uDat*mix(vec3(.62,.78,.8),vec3(1.3,1.18,.86),t);c=mix(c,uDuong*.72,.35*smoothstep(.62,.8,rn(q*.19+9.)));`,
   cat:`float so=sin(q.y*3.1+q.x*.9+rn(q*.42)*7.5);float g=rn(q*.2);c=${z===8?'mix(uDat,uDuong,.45)':'uDat'}*mix(vec3(.86,.85,.88),vec3(1.09,1.05,.98),smoothstep(-.7,.9,so)*.65+g*.35);c*=1.-.1*smoothstep(.82,1.,so);c*=.96+.08*rh(q*11.);c=mix(c,uDat*vec3(.8,.72,.66),.6*step(.991,rh(floor(q*7.))));`,
   tuyet:`float t=rn(q*.24)*.6+rn(q*.9)*.4;c=mix(vec3(.5,.68,.88),vec3(.93,.97,1.),smoothstep(.2,.68,t));c*=.95+.07*sin(q.y*1.7+q.x*.6+rn(q*.4)*6.);c+=vec3(.5,.6,.7)*step(.996,rh(floor(q*20.)))*pow(max(0.,sin(uT*1.7+rh(floor(q*20.)+3.)*40.)),6.);`,
   da:`vec2 v=q*.62;vec2 o=floor(v),fv=fract(v);float d1=9.,d2=9.;float id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 e=vec2(x,y);vec2 s=e+vec2(rh(o+e),rh(o+e+19.))-fv;float d=dot(s,s);if(d<d1){d2=d1;d1=d;id=rh(o+e+5.);}else d2=min(d2,d);}float ke=1.-smoothstep(.02,.11,sqrt(d2)-sqrt(d1));c=uDat*${z===10?'1.7':'1.25'}*(.72+.5*id+.35*(rn(q*1.4)-.5)+.12*rh(q*7.));c=mix(c,uDat*.35,ke*.8);${z===14?'c+=vec3(1.,.22,.03)*ke*smoothstep(.52,.75,rn(q*.16+3.))*(.7+.4*sin(uT*1.6+q.x*.5));':z===10||z===17||z===12?'c+=uSang*ke*smoothstep(.62,.82,rn(q*.14+3.))*(.35+.25*sin(uT*1.2+q.x*.4));':''}`,
   bang:`float t=rn(q*.3);c=uDat*(.8+.4*t);`}[k.k];
  const pp=new T.PlaneGeometry(73.26,54.12,111,82).rotateX(-Math.PI/2),dat=new T.MeshLambertMaterial();dat.customProgramCacheKey=()=>'dat'+z;
  dat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec3 vP;\n'+NN+CHUNG+s.vertexShader.replace('#include <beginnormal_vertex>',`vec2 gp=(modelMatrix*vec4(position,1.)).xz;float h0=cao(gp);vec3 objectNormal=normalize(vec3(h0-cao(gp+vec2(.4,0.)),.4,h0-cao(gp+vec2(0.,.4))));`).replace('#include <begin_vertex>','vec3 transformed=vec3(position.x,h0,position.z);vP=vec3(gp.x,h0,gp.y);');
   s.fragmentShader='varying vec3 vP;uniform vec3 uDat,uDuong,uNhan,uToiM,uSang;\n'+NN+CHUNG+s.fragmentShader.replace('#include <color_fragment>',`vec2 q=floor(vP.xz*20.)/20.;vec2 f=truong(q);float r=f.x+(rn(q*.9)-.5)*1.05+(rn(q*4.5)-.5)*.42;vec3 c;
    ${NEN}
    ${k.lat?`c*=mix(.55,1.,smoothstep(-.2,1.1,f.x));`:`// đường đất: mặt mòn sáng ở giữa, sỏi có bóng, vệt bánh xe, mép tối dưới lá cỏ
    vec3 d=uDuong*(.84+.2*rn(q*.7)+.12*rn(q*3.1)+.07*rh(q*13.));d*=mix(.86,1.05,smoothstep(0.,-1.9,r));
    ${k.k==='cat'?'d*=.95+.08*sin(q.y*2.7+q.x*.8+rn(q*.5)*6.);':k.k==='tuyet'?'d=mix(d*vec3(.8,.9,1.),d,smoothstep(.35,.6,rn(q*1.1)));':'d=mix(d,d*vec3(.8,.74,.7),.55*smoothstep(.55,.75,rn(q*vec2(.5,.9)+4.)));'}
    ${k.phien?`vec2 g1=q*vec2(.62,.8);g1.x+=.5*mod(floor(g1.y),2.)+.12*sin(floor(g1.y)*4.);vec2 gi=floor(g1),gf=fract(g1);float gt=rh(gi);vec2 vg=min(gf,1.-gf)/vec2(.62,.8);float mep=min(vg.x,vg.y);d=uDuong*(.68+.42*gt+.16*(rn(q*2.3)-.5));d*=mix(1.,1.28,step(gf.y,.12)*step(.05,mep));d*=mix(1.,.74,step(.88,gf.y)*step(.05,mep));d=mix(uDat*.5,d,smoothstep(.02,.055,mep));d=mix(d,uNhan*.8,.6*smoothstep(.6,.75,rn(q*.6+8.))*smoothstep(.2,.02,mep));if(gt>.95){float L=length((gf-.5)*vec2(1.6,1.25));d+=uSang*(smoothstep(.05,.0,abs(L-.3))+smoothstep(.05,.0,abs(gf.x-.5))*step(L,.3))*(.35+.2*sin(uT*1.5+gt*90.));}`:''}
    vec2 sc=floor(q*1.35),sf=fract(q*1.35);float sr=rh(sc);if(sr>${k.phien?'2.':'1.02-.3*smoothstep(.45,.75,rn(sc*.21+2.))'}){vec2 e=sf-(.3+.4*vec2(rh(sc+3.),rh(sc+8.)));e.x*=.8;float R=.05+.16*pow(rh(sc+13.),2.);float L=length(e);if(length(e-vec2(-.045,.04))<R)d*=.7;if(L<R)d=mix(uDuong,vec3(.62,.6,.6),.55)*(.74+.42*smoothstep(-R,R,e.x*.6-e.y));}
    float m=1.-smoothstep(-.03,.03,r);${k.k==='co'?'c*=mix(.72,1.,smoothstep(0.,.75,r));d*=mix(.68,1.,smoothstep(0.,-.22,r));':'m=1.-smoothstep(-.5,.45,r+(rh(q*20.)-.5)*.5);'}c=mix(c,d,m);`}
    ${NUOC[z]&&z!==15?`float w=f.y+(rn(q*.8+5.)-.5)*.7;vec3 bo=${z===14?'vec3(.16,.07,.06)':z===12?'uDat*.7':z===9?'vec3(.16,.13,.09)':'vec3(.86,.72,.47)'};${z===6?'':'c=mix(c,bo*(.85+.25*rn(q*2.)),smoothstep(-1.5,-.9,w));'}c*=mix(1.,.72,smoothstep(-.5,-.1,w));${z===14?'c+=vec3(1.,.2,.02)*.5*smoothstep(-1.2,.2,w);':''}`:''}
    diffuseColor.rgb=c*nang(q,${TOI},${SANG});`)};
  const M=new T.Mesh(pp,dat);M.userData={theo:1};M.receiveShadow=true;M.frustumCulled=false;G.add(M);
  // ----- nước -----
  if(NUOC[z]){const lava=z===14,bang=z===15,n=new T.MeshLambertMaterial({transparent:!lava&&!bang});n.customProgramCacheKey=()=>'nuoc'+z;
   const [nong,sau,bot]={2:['vec3(.36,.78,.7)','vec3(.03,.27,.36)','vec3(.92,1.,.98)'],6:['vec3(.3,.86,.78)','vec3(.0,.29,.47)','vec3(1.)'],9:['vec3(.26,.36,.12)','vec3(.05,.11,.07)','vec3(.52,.66,.3)'],12:['vec3(.2,.2,.4)','vec3(.05,.05,.15)','vec3(.55,.45,.8)'],14:['vec3(1.,.3,.02)','vec3(.55,.05,.0)','vec3(1.,.75,.2)'],15:['vec3(.5,.78,.95)','vec3(.1,.33,.62)','vec3(.92,.98,1.)']}[z];
   n.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader='varying vec2 vQ;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;vQ=(modelMatrix*vec4(position,1.)).xz;');
    s.fragmentShader='varying vec2 vQ;uniform vec3 uSang;\n'+NN+CHUNG+s.fragmentShader.replace('#include <color_fragment>',`vec2 q=floor(vQ*20.)/20.;float w=truong(q).y;if(w<-1.2)discard;vec2 lay=vec2(rn(q*.8+uT*.3),rn(q*.8-uT*.26+7.))-.5;vec2 e=q+lay*.9;
     ${lava?`float v=rn(e*.7+vec2(uT*.12,0.))*.6+rn(e*1.9-vec2(uT*.09,.05*uT))*.4;vec3 c=mix(${sau},${nong},smoothstep(.3,.62,v));c=mix(c,vec3(.12,.03,.03),smoothstep(.5,.36,v)*.92);c=mix(c,${bot},smoothstep(.62,.78,v));c+=vec3(1.,.5,.1)*(1.-smoothstep(0.,.9,w))*.6;diffuseColor.rgb=c*1.35;`
     :bang?`float v=rn(q*.35)*.6+rn(q*1.2)*.4;vec3 c=mix(${sau},${nong},floor(v*7.)/7.);float n1=abs(rn(q*.5+3.)-.5),n2=abs(rn(q*1.3+11.)-.5);c=mix(c,${bot},(1.-smoothstep(0.,.018,n1))*.8+(1.-smoothstep(0.,.02,n2))*.3);float r=truong(q).x;c=mix(c,vec3(.9,.96,1.),smoothstep(.5,.7,rn(q*.22+20.)+.25*(1.-smoothstep(0.,2.5,r))));c+=vec3(.55,.75,.9)*smoothstep(.72,.8,rn(vec2(q.x+q.y*.8+uT*.25,q.y*.12)*.6))*.28;c+=step(.9965,rh(floor(q*20.)))*pow(max(0.,sin(uT*2.+rh(floor(q*20.)+2.)*30.)),8.);diffuseColor.rgb=c*nang(q,vec3(.7,.8,.95),vec3(1.12,1.08,1.));`
     :`float sau=smoothstep(.1,${z===6?'11.':'5.'},w);vec3 c=mix(${nong},${sau},floor(sau*9.+rh(q*20.)*.7)/9.);
     float v1=rn(e*1.5+vec2(uT*.35,uT*.1)),v2=rn(e*1.5+vec2(-uT*.2,uT*.27)+31.);float vang=smoothstep(.055,.0,abs(v1-v2));c+=${bot}*vang*mix(${z===9||z===12?'.1,.05':'.42,.13'},sau);// lưới nắng dưới nước
     float song=rn(q*vec2(.5,2.6)+vec2(uT*.4,-uT*.55));c+=${bot}*smoothstep(.74,.84,song)*${z===9||z===12?'.12':'.38'}*smoothstep(1.,3.,w);
     float nhip=${z===6?'.75*sin(uT*.8+rn(q*.25)*4.)':'.16*sin(uT*1.3+q.x*.8)'};float b=w-.15+nhip+(rn(q*2.2+uT*.2)-.5)*.6;float vien=smoothstep(.3,.18,abs(b))+${z===6?'.6*smoothstep(.16,.06,abs(b-1.15-.3*sin(uT*.8+1.)))':'0.'};vien*=.65+.5*step(.4,rn(q*5.+uT*.4));c=mix(c,${bot},min(1.,vien)*${z===9||z===12?'.35':'.92'});
     ${z===9?'vec2 lc=floor(q*.8),lf=fract(q*.8)-.5;float lr=rh(lc);if(lr>.72){float L=length(lf-(vec2(rh(lc+2.),rh(lc+4.))-.5)*.4);float an=atan(lf.y,lf.x);if(L<.27&&abs(an-lr*5.)>.28)c=mix(vec3(.16,.34,.13),vec3(.34,.55,.2),step(.12,L)*.6+rh(lc)*.4);}':''}
     diffuseColor.rgb=c*nang(q,${TOI},${SANG});diffuseColor.a=max(smoothstep(-.3,1.6,w+nhip*.4)*.5+.44*sau+${z===9||z===12?'.35':'.08'},min(1.,vien));if(b<-.35)diffuseColor.a=0.;`}`);
    if(lava)s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=diffuseColor.rgb*.95;\n#include <opaque_fragment>')};
   const m=new T.Mesh(new T.PlaneGeometry(73.26,54.12).rotateX(-Math.PI/2),n);m.userData={theo:1,y:bang?-.24:-.3};m.receiveShadow=!lava;m.frustumCulled=false;m.renderOrder=1;G.add(m)}
  // ----- cỏ và hoa: lưới bụi bám theo máy quay, vị trí cố định theo ô nên không trôi -----
  function bui(cot,hang,s,hoa){const g=new T.InstancedBufferGeometry(),P=[],Q=[];let hat=7;const r=()=>((hat=Math.imul(1664525,hat)+1013904223>>>0)/4294967296);
   const X3=[];if(!hoa){for(let i=0;i<7;i++){const x=(r()-.5)*.62,d=(r()-.5)*.5,h=.5+r()*.5,w=.035+r()*.03,n=(r()-.5)*.3,b=P.length/3;P.push(x-w,0,d,x+w,0,d,x+n*.35+w*.7,h*.55,d,x+n*.35-w*.7,h*.55,d,x+n,h,d);Q.push(0,0,0,0,0);X3.push(b,b+1,b+2,b,b+2,b+3,b+3,b+2,b+4)}g.setIndex(X3)}
   else for(let i=0;i<3;i++){const x=(r()-.5)*.6,d=(r()-.5)*.5,h=.85+r()*.5,w=.016;P.push(x-w,0,d,x+w,0,d,x,h,d);Q.push(0,0,0);const R=.105;for(let j=0;j<5;j++){const a=j*1.2566,b=a+1;P.push(x,h+.01,d,x+R*cos(a),h+.035,d+R*sin(a)*.9,x+R*cos(b),h+.035,d+R*sin(b)*.9);Q.push(2,1,1)}}
   g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('aCanh',new T.Float32BufferAttribute(Q,1));const O=new Float32Array(cot*hang*2);for(let j=0;j<hang;j++)for(let i=0;i<cot;i++)O.set([i-(cot>>1),j-floor(hang*.72)],(j*cot+i)*2);g.setAttribute('aO',new T.InstancedBufferAttribute(O,2));g.instanceCount=cot*hang;
   const m=new T.MeshLambertMaterial({side:T.DoubleSide});m.customProgramCacheKey=()=>'co'+z+hoa;
   m.onBeforeCompile=u=>{Object.assign(u.uniforms,U);u.vertexShader='attribute vec2 aO;attribute float aCanh;uniform vec2 uTam;varying vec4 vC;varying vec3 vG;\n'+NN+CHUNG+u.vertexShader.replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,1.,0.);').replace('#include <begin_vertex>',`vec2 o=aO+floor(uTam/${s.toFixed(3)});vec2 g0=(o+.15+.7*vec2(rh(o),rh(o+41.)))*${s.toFixed(3)};vec4 fd=texture2D(uTruong,g0/vec2(180.,100.));
     float rr=fd.x+(rn(g0*.9)-.5)*1.05,day=fd.z,ngau=rh(o+17.);float co=${hoa?`step(ngau,${(k.hoa*1.9).toFixed(3)}*smoothstep(.45,.72,rn(g0*.21+50.)))`:`step(ngau,${k.co.toFixed(3)}*smoothstep(${k.co>.5?'-.25,.35':'.35,.6'},day)*${k.co>.5?'1.':'1.9'})`};
     co=rr<.12?step(ngau,${hoa?'0.':k.k==='co'?'.045':'.02'})*step(rr,-.3):co;float tren=step(rr,.12);co*=step(fd.y,-.55);float hg=${(k.cao||.4).toFixed(2)}*(.55+.9*day)*mix(.6,1.,smoothstep(.1,1.6,rr))*(.75+.5*rh(o+5.))${hoa?'*1.05+.1':'*(1.-.55*tren)'};
     float an=rh(o+9.)*6.283;vec2 lx=vec2(cos(an),sin(an))*position.x+vec2(-sin(an),cos(an))*position.z;float yy=position.y;
     float gio=sin(dot(g0,vec2(.42,.2))-uT*1.7+rn(g0*.2)*3.)*.5+.5;gio=gio*gio;float rung=sin(uT*4.3+g0.x*2.3+g0.y*1.7)*.06;
     vec2 dy=g0-uNguoi;float dl=length(dy);vec2 ne=dy/max(dl,.01)*(1.-smoothstep(.25,1.05,dl))*.65;
     vec2 uon=(vec2(.34*gio+rung,.1*gio)+ne)*yy*yy*(.5+hg);vec3 transformed=vec3(g0.x+lx.x*co+uon.x*co,fd.a-.03+yy*hg*co*(1.-.35*length(ne)),g0.y+lx.y*co+uon.y*co);
     vC=vec4(yy,rh(o+23.),gio*yy,aCanh);vG=vec3(g0,day);`);
    u.fragmentShader=u.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');u.fragmentShader='varying vec4 vC;varying vec3 vG;uniform vec3 uDat,uDuong,uSang;\n'+NN+CHUNG+u.fragmentShader.replace('#include <color_fragment>',`vec3 c=${k.k==='co'?'uDat*mix(vec3(.6,.8,.78),vec3(1.4,1.3,.8),clamp(vC.x*.75+vG.z*.45-.08,0.,1.))':k.k==='tuyet'?'mix(vec3(.3,.45,.5),vec3(.95,.98,1.),vC.x)':k.k==='cat'?'mix(vec3(.3,.34,.12),vec3(.75,.72,.3),vC.x)':z===14?'mix(vec3(.1,.04,.04),vec3(1.,.36,.08),vC.x*vC.x)':'mix(uDat*.6,mix(uDat*1.6,uSang,.4),vC.x*vC.x)'};c*=.88+.26*vC.y;c+=uDat*vC.z*.55;
     ${hoa?`if(vC.w>.5){float h=vC.y;c=h<.34?mix(uSang,vec3(1.),.15):h<.62?${z===7?'vec3(.4,.95,1.)':z===9?'vec3(.7,1.,.3)':'vec3(1.,.98,.92)'}:h<.82?${z===7?'vec3(.68,.6,1.)':'vec3(.95,.5,.62)'}:vec3(.66,.52,.95);if(vC.w>1.6)c=vec3(1.,.8,.25);}`:''}
     vec2 q=floor(vG.xy*20.)/20.;diffuseColor.rgb=c*nang(q,${TOI},${SANG});`)};
   const M=new T.Mesh(g,m);M.receiveShadow=true;M.frustumCulled=false;G.add(M)}
  if(k.co)bui(k.co>.5?112:84,k.co>.5?84:62,k.co>.5?.4:.54,0);if(k.hoa)bui(64,48,.7,1)}
 return{K,NUOC,dung,loc,tan,set doc(f){VUNGdoc=f}}})();
