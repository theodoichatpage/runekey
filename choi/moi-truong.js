/* ===== Môi trường ban ngày cho mọi vùng: gió theo đợt, cỏ rẽ theo chân, bóng mây, tuyết rơi, dấu chân =====
   Chỉ hiển thị: không đọc hay sửa luật, va chạm, bản lưu. ?canh=0 tắt hết để đo đối chứng. Nạp trước canh-suoi.js */
const MT=(()=>{const on=new URLSearchParams(location.search).get('canh')!=='0',V=18,VET=64,{sin,cos,exp,max,min,floor,hypot,PI}=Math;
 const h1=(a,b=0)=>{const s=sin(a*127.1+b*311.7)*43758.5453;return s-floor(s)},sm=(a,b,x)=>{x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 const u={mtT:{value:0},mtV:{value:null},mtN:{value:null}};
 let S=null,vi=0,di=0,buoc=null,lx=null,ly,hx=1,hy=0,ben=1,qua=0;
 /* một đợt gió chạy theo hướng (0.88, 0.47): cỏ, lá, thân cây, tuyết đều đọc cùng một hàm nên nghiêng cùng lúc */
 const GIO='float mtGio(vec2 p,float t){float a=dot(p,vec2(.30,.16))-t*1.25;return smoothstep(-.35,1.25,sin(a)+.45*sin(a*.37+2.));}\n';
 const gio=(x,z,t)=>{const a=x*.30+z*.16-t*1.25;return sm(-.35,1.25,sin(a)+.45*sin(a*.37+2))};
 /* bóng mây lớn, neo theo tọa độ thế giới, trôi chậm cùng hướng gió */
 const MAY='float mtMay(vec2 p,float t){p-=vec2(.88,.47)*t*.6;return smoothstep(.35,1.05,sin(p.x*.15+p.y*.08)+.7*sin(p.y*.22-p.x*.09+1.3)+.32*sin(p.x*.41+p.y*.33));}\n';
 const may=(x,z,t)=>{x-=.528*t;z-=.282*t;return sm(.35,1.05,sin(x*.15+z*.08)+.7*sin(z*.22-x*.09+1.3)+.32*sin(x*.41+z*.33))};
 const kin=z=>z===10||z===13;// hầm mỏ và khoảng không: không có mây
 // loại dấu chân: [màu lòng, màu mép sáng, độ đậm, thời gian còn (giây), chỉ trên lối đi]
 const DAT={11:[[.50,.63,.80],[1,1,1],.92,15,0],8:[[.62,.38,.20],[1,.87,.60],.62,9,0],6:[[.66,.47,.27],[1,.92,.70],.60,8,0],9:[[.12,.12,.07],[.47,.46,.28],.74,12,0]},MEM=[[.33,.20,.10],[.86,.66,.40],.46,6,1];
 const kieu=z=>DAT[z]||([0,1,2,3,4,5,7].includes(z)?MEM:null);
 const TUYET={11:[1500,1],15:[620,.7]};
 // cụm cỏ dày và khoảng thưa
 const cum=(x,z)=>sm(-.55,.75,sin(x*.55+1.7*sin(z*.31))+.8*sin(z*.62-x*.23+2)+.45*sin(x*1.3+z*1.1));
 return{on,u,gio,may,cum,CA:on?'vec3(.80,.87,.90)':'vec3(.53,.67,.74)',thua:(x,z)=>on&&h1(x*3.1,z*2.7)>.24+.86*cum(x,z),cao:(x,z)=>on?.74+.42*cum(x,z):1,
  nghieng(o,t){const e=gio(o.x,o.z,t);return-(.004+.030*e)-.007*e*sin(t*3.1+o.x*2.3)+.004*sin(t*1.3+o.z)},
  /* cỏ: gốc đứng yên, ngọn nghiêng theo đợt; vệt chân đẩy cỏ dạt ra hai bên rồi dựng dần */
  co(s){Object.assign(s.uniforms,u);s.vertexShader='uniform float mtT;uniform vec3 mtV['+V+'];uniform vec2 mtN;\n'+GIO+s.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   if(uv.y>0.){
    float e=mtGio(position.xz,mtT),r=sin(mtT*(3.4+2.*fract(position.x*3.7))+position.x*5.1+position.z*4.3);
    vec2 lech=vec2(.88,.47)*(.035+.25*e+(.012+.045*e)*r);float ep=.05*e;
    if(distance(position.xz,mtN)<9.){
     float nen=0.;vec2 day=vec2(0.);
     for(int i=0;i<${V};i++){vec3 q=mtV[i];vec2 d=position.xz-q.xy;float l=length(d),f=(1.-smoothstep(.16,.82,l))*(1.-smoothstep(.15,3.4,mtT-q.z));if(f>nen){nen=f;day=d/max(l,.06);}}
     lech=mix(lech,day*.50,min(1.,nen*1.25));ep=mix(ep,.36,nen);
    }
    transformed.xz+=uv.y*lech;transformed.y-=uv.y*ep;
    #ifdef USE_COLOR
     vColor.rgb*=1.+.16*e*uv.y;
    #endif
   }
  `)},
  /* vật liệu đục còn lại: lá rung cùng đợt gió, mọi mặt nhận bóng mây */
  mat(s,z){if(kin(z)&&!s.vertexShader.includes('grove7'))return;Object.assign(s.uniforms,{mtT:u.mtT});
   if(s.vertexShader.includes('grove7'))s.vertexShader='uniform float mtT;\n'+GIO+s.vertexShader.replace('#include <project_vertex>',`{float e=mtGio(grove7.xz,mtT);transformed.xz+=vec2(.010,.005)*e*sin(mtT*4.6+grove7.x*2.1+grove7.y*1.7)+vec2(.0045,.003)*sin(mtT*7.3+grove7.z*4.+grove7.y*3.);}\n#include <project_vertex>`);
   if(!kin(z)&&s.fragmentShader.includes('vec3 dayColor=')&&s.fragmentShader.includes('varying vec3 xa3'))s.fragmentShader='uniform float mtT;\n'+MAY+s.fragmentShader.replace('float xa26=','dayColor*=mix(vec3(1.035,1.015,.975),vec3(.72,.79,.90),mtMay(xa3.xz,mtT));float xa26=')},
  init(z,{T,scene,height,nuoc,xaDuong}){if(!on)return;u.mtV.value=u.mtV.value||Array.from({length:V},()=>new T.Vector3(-99,-99,-99));u.mtV.value.forEach(v=>v.set(-99,-99,-99));u.mtN.value=u.mtN.value||new T.Vector2();lx=null;buoc=null;S={z,scene,height,nuoc,xaDuong};
   const K=kieu(z);if(K){// một lưới 64 dấu, một lần vẽ
    const g=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(VET*12).fill(-99),3),a=new T.BufferAttribute(new Float32Array(VET*12),3),I=[];for(let i=0;i<VET;i++){const k=i*4;I.push(k,k+1,k+2,k+1,k+3,k+2);for(let j=0;j<4;j++)a.setXYZ(k+j,j&1,j>>1,-99)}
    p.setUsage(T.DynamicDrawUsage);a.setUsage(T.DynamicDrawUsage);g.setAttribute('position',p);g.setAttribute('a',a);g.setIndex(I);
    const v=q=>'vec3('+q.map(n=>n.toFixed(3)).join(',')+')';
    const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{mtT:u.mtT},vertexShader:'attribute vec3 a;varying vec3 q;void main(){q=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
     fragmentShader:`uniform float mtT;varying vec3 q;
      float de(vec2 p){float a=length((p-vec2(.5,.66))/vec2(.30,.29)),b=length((p-vec2(.5,.20))/vec2(.24,.17));return min(a,b);}
      void main(){vec2 p=(floor(q.xy*vec2(7.,9.))+.5)/vec2(7.,9.);float tuoi=(mtT-q.z)/${K[3].toFixed(1)};if(tuoi>1.||tuoi<0.)discard;
       float d=de(p),s=de(p+vec2(-.13,.07));float trong_=step(d,1.),mep=step(d,1.42)*(1.-trong_);if(trong_+mep<.5)discard;
       vec3 c=mix(${v(K[0])}*(s>1.?.80:1.),${v(K[1])},mep);
       gl_FragColor=vec4(c,(trong_+mep*.8)*${K[2].toFixed(2)}*(1.-smoothstep(.45,1.,tuoi)));}`}));
    m.frustumCulled=false;m.renderOrder=2;m.name='DauChan';scene.add(m);S.vet={p,a,K};vi=0}
   const Q=TUYET[z];if(Q){// ba lớp hạt tuyết trong một hộp quanh máy quay, một lần vẽ
    const n=Q[0],p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=h1(i,7.3);const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));
    const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{mtT:u.mtT,tam:{value:new T.Vector3()},cao:{value:600}},vertexShader:`uniform float mtT,cao;uniform vec3 tam;varying float mo;
     void main(){float lop=floor(fract(position.x*91.7)*3.),roi=1.1+.55*lop,nhip=dot(tam.xz,vec2(.30,.16))-mtT*1.25;
      vec3 hop=vec3(34.,13.,30.),w=position*hop;w.y-=mtT*roi;w.xz+=vec2(.88,.47)*(mtT*(.9+.35*lop)-.75*cos(nhip+position.z*.7));w.x+=.22*sin(mtT*1.7+position.y*40.);
      vec3 o=vec3(tam.x-17.,tam.y-9.5,tam.z-27.);w=o+mod(w-o,hop);
      vec4 v=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*v;float px=cao*(.022+.014*lop)/max(1.,-v.z);gl_PointSize=clamp(floor(px+.5),1.,6.);mo=(.55+.2*lop)*smoothstep(1.,3.5,-v.z);}`,
     fragmentShader:'varying float mo;void main(){gl_FragColor=vec4(1.,1.,1.,mo*'+Q[1].toFixed(2)+');}'}));
    m.frustumCulled=false;m.renderOrder=20;m.name='TuyetRoi';scene.add(m);S.tuyet=m}},
  update(t,x,y,cam,H){if(!on||!S)return;const T0=u.mtT.value;u.mtT.value=t;u.mtN.value.set(x,y);
   if(S.tuyet){const q=S.tuyet.material.uniforms;q.tam.value.copy(cam.position);q.cao.value=H*1.12}
   const V0=u.mtV.value;if(lx==null||hypot(x-lx,y-ly)>1.6||t<T0){lx=x;ly=y;qua=0;V0.forEach(v=>v.set(x,y,-99));di=0}
   const dx=x-lx,dy=y-ly,d=hypot(dx,dy);V0[0].set(x,y,t);
   if(d>1e-4){hx+=(dx/d-hx)*.35;hy+=(dy/d-hy)*.35;qua+=d;lx=x;ly=y}
   if(qua>di+.36){di=qua;const v=V0.splice(V-1,1)[0];v.set(x,y,t);V0.splice(1,0,v)}
   // mỗi lần đổi chân chạm đất in một dấu, trái rồi phải
   if(!S.vet||d<1e-4)return;const b=window.MON&&MON.nhip!=null?MON.nhip:floor(qua/.7);if(b===buoc)return;buoc=b;ben=b%2?1:-1;this.in(x,y,t)},
  in(x,y,t){const{K,p,a}=S.vet,l=hypot(hx,hy)||1,fx=hx/l,fy=hy/l,cx=x-fy*ben*.20,cy=y+fx*ben*.20;
   if(S.nuoc(cx,cy)<.42||K[4]&&S.xaDuong(cx,cy)>1.32)return;if((S.z===2||S.z===9)&&Math.abs(cy-20.5)<1.75&&Math.abs(cx-(14+1.05*sin(20.5*.33)))<3.3)return;
   const i=vi++%VET,w=.17,h=.30;for(let j=0;j<4;j++){const m=(j&1?1:-1)*w,n=(j>>1?1:-1)*h,X=cx-fy*m+fx*n,Z=cy+fx*m+fy*n;p.setXYZ(i*4+j,X,S.height(X,Z)+.018,Z);a.setZ(i*4+j,t)}
   p.needsUpdate=a.needsUpdate=true},
  dem:()=>vi,dispose(){S=null}}})();
window.MT=MT;
