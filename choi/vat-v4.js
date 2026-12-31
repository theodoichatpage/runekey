/* Load before vat-moi.js. Pass Z in TUYET.ve(t,h,{T,P,x,z,Z}); use
   const f=(q.Z===11 && !/[?&]alpine=0/.test(location.search) && window.RKAlpine?.[t]) || {pine:thong,cliff:vach,gem:bang}[t];
   Núi Tuyết 11 only. Reuse TUYET.lo so shadow, fade, depth and selection all see the same geometry. */
window.RKAlpine=(()=>{
 const {sin,cos,PI}=Math, tau=2*PI;
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 function pine(h,r,G){
  const lean=(r()-.5)*.095,wind=r()*tau,spread=.87+r()*.24;
  const axis=t=>[h*lean*t*t,h*t,.024*h*sin(t*2+wind)*t];
  const trunk=(j,t)=>{const a=tau*j/6,[x,y,z]=axis(t),R=h*(.042-.038*t);return [x+R*cos(a),y,z+R*sin(a)]};
  for(let j=0;j<6;j++){
   const a=trunk(j,-.025),b=trunk(j+1,-.025),c=trunk(j,.92),d=trunk(j+1,.92),o=axis(.33);
   G.tri(j%2?0x523744:0x37283a,a,b,c,o);G.tri(0x704941,b,d,c,o)
  }
  // Spiral boughs, split needles, and a windward cornice on each.
  const count=30+Math.floor(r()*4),low=.23+.06*r(),phase=tau*r();
  for(let j=0;j<count;j++){
   const t=j/(count-1),a=phase+j*2.4+.27*(r()-.5),u=cos(a),v=sin(a);
   const y=low+(.986-low)*Math.pow(t,1.15)+.023*(r()-.5);
   const [x0,y0,z0]=axis(y);
   const len=spread*h*(.049+.27*(1-t**1.38))*(.78+.35*r()+.07*cos(a-wind));
   const W=len*(.37+r()*.17),curl=(r()-.5)*.64;
   const pt=(d,b,k)=>[x0+len*d*u-W*(b+curl*d)*v,y0+k*len,z0+len*d*v+W*(b+curl*d)*u];
   const A=pt(-.06,0,0),L=pt(.52,-1,-.32),R=pt(.56,1,-.35),P=pt(1,0,-.54-r()*.15),V=pt(.49,0,-.43),o=pt(.48,0,-.265);
   const deep=[0x132940,0x122d40,0x1b4053][j%3],leaf=[0x254f54,0x23555b,0x163e49][j%3];
   for(const [B,C] of [[A,L],[L,P],[P,R],[R,A]])G.tri(deep,B,C,V,o);
   const top=pt(.41,0,-.035);
   for(const [B,C] of [[A,L],[L,P],[P,R],[R,A]])G.tri(leaf,B,C,top,o);
   // Short secondary sprays break up the regular triangular silhouette.
   const side=j%2?1:-1,edge=side===1?R:L;
   const tip=pt(.85,side*(.83+r()*.28),-.56);
   G.tri(leaf,edge,tip,top,o);G.tri(deep,edge,tip,V,o);
   const s=pt(-.02,0,.054),cap=pt(.43,.13*side,.035);
   const left=pt(.52,-.93,-.22),right=pt(.56,.91,-.25);
   const lip=pt(.83+.12*r(),.06*side,-.4),under=pt(.45,0,-.6);
   const cool=j%2?0xb6cfed:0xc6dbfa,light=u>.1?0xfff9e8:0xeaf5ff;
   G.tri(cool,s,left,cap,under);G.tri(light,left,lip,cap,under);
   G.tri(0xffffff,lip,right,cap,under);G.tri(light,right,s,cap,under);
   G.tri(cool,side===1?right:left,cap,mix(tip,cap,.26),under)
  }
  const o=axis(.95);
  for(let j=0;j<5;j++){
   const q=i=>{const [x,y,z]=axis(.93);return [x+.032*h*cos(i*tau/5),y,z+.032*h*sin(i*tau/5)]};
   G.tri(j%2?0xcee2ff:0xfff9f0,q(j),q(j+1),axis(1.025),o)
  }
 }
 function cliff(h,r,G){
  h*=.81;
  const tilt=(r()-.5)*.54,side=r()<.5?1:-1;
  function slab(x,z,y,H,R,n,ice){
   const start=tau*r(),pitch=.09+.18*r(),dx=tilt*H,depth=.67+.25*r();
   const o=[x+dx*.48,y+H*.46,z],ring=[[],[],[],[]];
   for(let j=0;j<n;j++){
    const a=start+tau*j/n,U=cos(a)*R,V=sin(a)*R*depth,cut=.81+.31*r(),t=1+pitch*cos(a+1)+.11*(r()-.5);
    const p=(d,k,off=0)=>[x+U*d*cut+dx*k,y+k*H+off,z+V*d*cut];
    const r1=.72+.24*r(),snow=Math.min(.22,H*.15)*(.55+.85*r());
    ring[0].push(p(1.1,-.05));ring[1].push(p(r1,t,-snow));
    ring[2].push(p(r1+.038,t,.01));ring[3].push(p(r1*.64,t,.08*H))
   }
   for(let j=0;j<n;j++){
    const b=(j+1)%n,A=ring[0][j],B=ring[0][b],C=ring[1][j],D=ring[1][b],E=ring[2][j],F=ring[2][b],L=ring[3][j],M=ring[3][b];
    const col=[0x546c99,0x3b507c,0x8496b8,0x526589,0x667da3,0x435983][j%6];
    G.tri(col,A,B,C,o);G.tri(j%2?col:0x667fa5,B,D,C,o);
    G.tri(0xabc6ec,C,D,E,o);G.tri(0xc8dcfa,D,F,E,o);
    G.tri(ice,E,F,L,o);G.tri(j%2?0xf5faff:ice,F,M,L,o);
    G.tri(0xf7fbff,L,M,[x+dx,y+H*1.10,z],o)
   }
  }
  slab(-side*.45,-.52,0,h*(.68+.23*r()),1.67,7,0xddeeff);
  slab(side*1.04,-.15,0,h*(.46+.19*r()),1.32,6,0xc4daf7);
  slab(-side*1.15,.53,0,h*.36,1.1,6,0xf2f7ff);
  slab(.16,.86,0,h*.23,1.07,6,0xe5efff);
  for(let j=0;j<3;j++)slab((j-1)*1.24,.98+.55*r(),0,.27+.54*r(),.32+.26*r(),5,0xe2efff)
 }
 return {pine,cliff}
})();