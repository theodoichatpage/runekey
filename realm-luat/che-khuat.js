/* ===== Tháp canh: rào và đèn ở phía trước che nhân vật, quái =====
   Cảnh 3D nằm dưới canvas 2D. Vẽ theo thứ tự xa → gần; tới lượt một cọc/đoạn rào thì xóa đúng
   hình bóng của nó trên canvas 2D, phần rào 3D bên dưới hiện ra. Vật đứng gần hơn vẽ sau nên không bị xóa. */
const OCC=(()=>{let L=null;
 const hgt=(x,z)=>{const{sin,cos,exp}=Math;return .33*sin(x*.23+z*.09)+.24*cos(z*.41+x*.07)+.12*sin(x*.59-z*.32)+1.28*exp(-((x-12)**2+(z-10)**2)/54)+1.5*exp(-((x-44)**2+(z-17)**2)/43)+1.12*exp(-((x-61)**2+(z-37)**2)/63)};
 function build(){const v=TowerMesh.Fences[0],M=new Map();
  for(let i=0;i<v.length;i+=9){const x=(v[i]+v[i+3]+v[i+6])/3,z=(v[i+2]+v[i+5]+v[i+8])/3;let k,b=1e9;
   RKLuat.LAMP.forEach((p,n)=>{const d=Math.hypot(x-p[0],z-p[1]);if(d<.6&&d<b){b=d;k='L'+n}});
   if(!k)RKLuat.FENCE.forEach(([a,c,dy,n],f)=>{const t=(x-a)/1.55,d=Math.abs(z-c-dy*t);if(t>-.2&&t<n-.8&&d<.6&&d<b){b=d;k='F'+f+'_'+Math.round(t*2)}});
   if(!k)continue;let o=M.get(k);if(!o)M.set(k,o={t:'occ',n:0,sx:0,sz:0,T:[]});o.T.push(v.slice(i,i+9));o.n++;o.sx+=x;o.sz+=z}
  L=[...M.values()].map(o=>({t:'occ',x:o.sx/o.n,y:o.sz/o.n,T:o.T}))}
 function list(cx,cy){if(!L)build();return L.filter(o=>Math.abs(o.x-cx)<14&&o.y-cy>-14&&o.y-cy<9)}
 function cut(g,e,proj){const P=new Map();g.save();g.globalAlpha=1;g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.beginPath();
  for(const t of e.T){const q=[];for(let i=0;i<9;i+=3){const k=t[i]+','+t[i+2];let p=P.get(k);if(!p)P.set(k,p=[proj(t[i],t[i+2]),hgt(t[i],t[i+2])]);q.push(p[0].x,p[0].y-(t[i+1]-p[1])*p[0].s*1.016)}
   // cùng một chiều quay để các tam giác chồng nhau không triệt tiêu
   if((q[2]-q[0])*(q[5]-q[1])-(q[4]-q[0])*(q[3]-q[1])<0)[q[2],q[3],q[4],q[5]]=[q[4],q[5],q[2],q[3]];
   g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.lineTo(q[4],q[5]);g.closePath()}
  g.fill();g.restore()}
 return{list,cut}})();
