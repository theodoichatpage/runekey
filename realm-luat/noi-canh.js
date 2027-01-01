/* ===== Nối 19 cảnh 3D vào game theo vùng thật =====
   Trong game cảnh 3D luôn là region 0. Mỗi lần đổi vùng chỉ thay dữ liệu đường và cảnh ở chỗ này,
   nên luật, quái, đồ rơi và bản lưu không biết gì về việc đổi cảnh. */
const BIEN={vi:['HỌC VIỆN','MARTHA','QUÁN TRỌ','THỢ MAY'],en:['ACADEMY','MARTHA','INN','TAILOR'],L:[],ui:null,
 ve(){if(this.ui===UI)return;this.ui=UI;for(const [c,m,v] of this.L){c.fillStyle='#412421';c.fillRect(4,4,120,26);c.fillStyle='#ffe6a2';c.fillText((this[UI]||this.vi)[v],64,24);m.needsUpdate=true}}};
const CANH=(()=>{let cur=null,key=null,gl=null,D=null;
 const sao=n=>Object.fromEntries(Object.entries(TowerMesh).filter(([k])=>!n||k==='Meadow'||k.startsWith('Ridge')).map(([k,v])=>[k,v.map(a=>a.slice())]));
 function don(){if(!cur)return;cur.detach();Azure.root.removeFromParent();const tex=new Set();
  cur.scene.traverse(o=>{o.geometry?.dispose();for(const m of [].concat(o.material||[])){for(const v of Object.values(m))if(v?.isTexture)tex.add(v);m.dispose()}o.shadow?.map?.dispose()});
  if(cur.scene.background?.isTexture)tex.add(cur.scene.background);tex.forEach(t=>t.dispose());cur=null}
 function use(z){if(key===z)return;don();BIEN.L=[];BIEN.ui=null;key=z;D=z===3?CANH_D3:DayAtlas[z];RKRoutes[0]=z===3?CANH_R3:D;RK.art=null;RK.frame=null;RK.target=null;OCC.xoa();
  const t=performance.now();cur=z===3?CANH_T(RKRoutes,sao()):CANH_F(D,z,RKRoutes,sao(1));CANH.ms=performance.now()-t}
 return{use,bien(c,m,v){BIEN.L.push([c,m,v]);BIEN.ui=null},gl(){return gl=gl||new THREE.WebGLRenderer({antialias:false,alpha:false,powerPreference:'high-performance'})},
  bam(x,z){if(view==='village')return THANH.bam(x,z);RK.click(B.map,x,z)},
  get cur(){return cur},get key(){return key},get D(){return D},get tt(){return gl&&gl.info}}})();
const TOWER={paint(...a){const p=CANH.cur.paint(...a);BIEN.ve();return p},click:(...a)=>CANH.cur.click(...a),shade:(...a)=>CANH.cur.shade(...a),contact:(...a)=>CANH.cur.contact(...a),fieldBlocked:(...a)=>CANH.cur.fieldBlocked(...a),detach(){CANH.cur?.detach()}};
{
// The test atlas and HUD use the same terrain and traversable cells as the game.
let cached,base;
function terrain(){
 const d=CANH.D,k=CANH.key,town=k===-1;
 if(cached===d&&base)return base;
 const c=document.createElement('canvas'),b=c.getContext('2d');
 c.width=450;c.height=250;
 const grid=town?THANH.dung():RK.shape(0).grid;
 const rect=(color,x,y,w,h)=>{b.fillStyle=color;b.fillRect(Math.round(x),Math.round(y),w,h)};
 const wood=k===6?'#a56832':k===13?'#9b7dcc':'#c09870';
 for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++){
  const x=i/5,z=j/5;
  let v=town?DawnQuay.banks(x,z):d.coast?d.coast.at(x,z):99;
  if(!town&&!d.coast)for(const w of d.water||[]){
   if(w.type==='creek'){
    if(z>=w.zMin&&z<=w.zMax)v=Math.min(v,Math.abs(x-14.5-.30*(z-22.5)-.56*Math.sin((z-22.5)*.87))-w.halfWidth);
   }else if(Array.isArray(w)){
    const [t,a,h,r]=w;
    v=Math.min(v,t==='sea'?z-a-.55*Math.sin(.68*x):t==='river'?Math.abs(x-a-1.05*Math.sin(.33*z))-h:Math.hypot(x-a,z-h)-r)
   }
  }
  const road=town?grid[z|0][x|0]!=='T':!grid[z|0][x|0];
  const sea=k===13?'#462674':k===14?'#d44d1e':k===6?'#077e92':'#28627d';
  const land=k===6?'#f6d69d':'#'+(d.ground||'6a7948');
  const path=k===6?'#fff1c1':'#'+(d.trail||'e4cd9e');
  rect(v<0?road?(j%5===0? '#654531':wood):v>-.3?'#b9f5dc':v>-1.4&&k===6?'#1abab2':sea:road?path:land,i,j,1,1);
  const seed=(i*71+j*23+i*j*13)%97;
  if(seed<7)rect(seed<4?'#ffffff35':'#23152b30',i,j,1,1)
 }
 function arch(x,z,w){
  rect('#463646',x-w/2,z-5,w,6);rect('#e1cfac',x-w/2,z-9,w,4);
  for(let s of [-1,1])rect('#998578',x+s*(w/2-3)-3,z-6,6,9)
 }
 function roof(x,z,col){
  rect('#613729',x-8,z-10,16,12);rect('#ffe59b',x-6,z-8,12,8);rect('#58302d',x-2,z-5,4,6);
  for(let j=0;j<8;j++)rect(col,x-j-2,z-16+j,4+2*j,1)
 }
 for(const o of d.objects||[]){
  const x=o.x*5,z=o.z*5;
  if(o.type==='house'||o.type==='chapel')roof(x,z,o.type==='house'?'#bf5235':'#22488e');
  else if(['palm','tree','bloom'].includes(o.type)){
   rect('#59412a',x-1,z-7,2,8);
   for(let j=0;j<6;j++)rect(o.type==='bloom'?j<3?'#b74e73':'#ffb1ce':j<3?'#175434':'#8ab942',x-3+4*Math.cos(j),z-9+4*Math.sin(j),6,5)
  }else if(o.type==='fountain'){
   b.fillStyle='#33cde5';b.beginPath();b.arc(x,z,10,0,7);b.fill();b.strokeStyle='#ffe7af';b.lineWidth=3;b.stroke()
  }else if(o.radius>.6&&o.type!=='span')rect('#372e4266',x-o.radius*3,z-o.radius*3,6*o.radius,6*o.radius)
 }
 if(k===6){
  arch(91,18,78);arch(62,188,35);rect('#1bcbd8',55,188,14,3);
  for(const [x,z]of coralHuts)roof(x*5,z*5,'#e5ae5e')
 }
 if(town)for(let i=-2;i<=2;i++)roof(92+i*16,18+Math.abs(i)*3,'#2851a3');
 cached=d;base=c;return c
}
RK.index=z=>z===3||DayAtlas[z]?0:-1;
RK.image=()=>{const img=new Image();if(CANH.key===6){img.src='atlas-dawn/06.jpg';return img}img.src=terrain().toDataURL();return img};
window.RKMapPreview=()=>({zone:CANH.key===-1?18:CANH.key,terrain})
}
// ô đường bị vật đè (chỉ Tháp canh có) thì chặn hẳn, cả người lẫn quái
{const sh=RK.shape;RK.shape=function(id){const r=sh.call(this,id);if(CANH.key!==3)return r;const g=r.grid,D=CANH.D,[sx,sy]=D.spawn;
 const giu=(x,y)=>[D.spawn,D.boss].some(p=>Math.abs(p[0]-x)<2&&Math.abs(p[1]-y)<2);
 for(const [x,y] of r.route)if(!giu(x,y)&&D.objects.some(o=>Math.hypot(x+.5-o.x,y+.5-o.z)<o.radius+.2))g[y][x]=1;
 const q=[[sx,sy]],s=new Set([sy*90+sx]);for(let i=0;i<q.length;i++)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=q[i][0]+a,y=q[i][1]+b;if(!g[y][x]&&!s.has(y*90+x)){s.add(y*90+x);q.push([x,y])}}
 for(const [x,y] of r.route)if(!s.has(y*90+x))g[y][x]=1;return{grid:g,route:r.route.filter(([x,y])=>!g[y][x])}}}
/* ===== Thành: người và dịch vụ của làng cũ, đứng trên lưới đi của cảnh mới ===== */
const THANH=(()=>{const D=DayAtlas[-1],VAO=D.spawn;
 const CHO={A:[[47,21]],E:[[14,13]],B:[[24,20]],S:[[22,21]],I:[[35,26]],W:[[35,30]],o:[[57,24]],P:[DawnQuay.pool],G:[[18,8]]};
 // nền thật của nhà và sạp: nửa rộng, sâu về sau, sâu về trước
 const NEN={house:[3.45,2.4,2.3],stall:[2.3,1.3,1.3],well:[1.4,2.6,1.4]};
 function dung(){
  const cu=RKRoutes[0];RKRoutes[0]=D;const g=RK.shape(0).grid;RKRoutes[0]=cu;
  const m=g.map((r,y)=>r.map((c,x)=>{
   if(c||DawnQuay.rim(x,y))return 'T'
   return D.objects.some(o=>o.radius>0&&Math.hypot(x+.5-o.x,y+.5-o.z)<o.radius+.12)||D.objects.some(o=>{const q=NEN[o.type];return q&&Math.abs(x+.5-o.x)<q[0]&&y+.5>o.z-q[1]&&y+.5<o.z+q[2]})?'T':'.'
  }))
  for(const k in CHO)for(const [x,y]of CHO[k])m[y][x]=k
  // ô không nối với quảng trường thì chặn luôn, không ai đứng kẹt trong đó
  const s=new Set([VAO+'']),q=[VAO];for(const [x,y]of q)for(const [a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(m[Y]?.[X]==='.'&&!s.has(k)){s.add(k);q.push([X,Y])}}
  m.forEach((r,y)=>r.forEach((c,x)=>{if(c==='.'&&!s.has(x+','+y))r[x]='T'}))
  return m.map(r=>r.join(''))
 }
 function bam(x,z){
  const X=Math.floor(x),Y=Math.floor(z)
  if(DawnQuay.rim(X,Y)||Math.abs(x-52.5)<1.7&&z>14&&z<20)return vGo(...DawnQuay.pool)
  let b=null,bd=1.7;for(const k in CHO)for(const [a,c] of CHO[k]){const d=Math.hypot(a+.5-x,c+.5-z);if(d<bd){bd=d;b=[a,c]}}
  if(b&&(bd<1||vBlocked(X,Y)))return vGo(...b);if(vBlocked(X,Y))return;RK.target=[X,Y,performance.now()];vGo(X,Y)
 }
 return{D,VAO,CHO,dung,bam}})();
/* ===== Thành: nhà, sạp, cây che đúng người đứng phía sau =====
   Vật là ảnh đắp khối, nên xóa bóng của chính ảnh đó ở vài lớp sâu trên canvas 2D. */
{const list=OCC.list,cut=OCC.cut,v=new THREE.Vector3(),pt=(x,y,z)=>{const c=CANH.cur.camera;v.set(x,y,z).applyMatrix4(c.matrixWorldInverse);if(v.z>-.3)return null;v.applyMatrix4(c.projectionMatrix);const{W,H}=RK.frame;return[W*(1+v.x)/2,H*(1-v.y)/2]};
 const sau=p=>p.sau||(p.sau=Math.max(...[.1,.3,.5,.8].map(h=>p.section(.5,h)[1]))*p.w/2);
 OCC.list=E=>{const R=list(E);if(CANH.key!==-1)return R;
  const N=E.filter(e=>e.t==='hero'||e.t==='npc'&&e.f).map(e=>({y:e.y,p:pt(e.x,CANH.cur.height(e.x,e.y),e.y),q:pt(e.x,CANH.cur.height(e.x,e.y)+2.3,e.y)})).filter(n=>n.p&&n.q);
  for(const p of CANH.cur.scene.userData.vatAnh||[]){if(!p.group.visible||!p.image)continue;
   const a=pt(p.x-p.w/2,p.y,p.z),b=pt(p.x+p.w/2,p.y+p.h,p.z);if(!a||!b)continue;
   if(N.some(n=>{const r=(n.p[1]-n.q[1])*.6;return n.y<p.z&&n.p[0]+r>a[0]&&n.p[0]-r<b[0]&&n.p[1]>b[1]&&n.q[1]<a[1]}))R.push({t:'occ',anh:p,x:p.x,y:p.z})}
  return R};
 OCC.cut=(g,o)=>{const p=o.anh;if(!p)return cut(g,o);const d=sau(p);g.save();g.globalAlpha=1;g.filter='none';g.shadowColor='transparent';g.globalCompositeOperation='destination-out';
  for(let i=-2;i<=2;i++){const z=p.z+d*i/2,a=pt(p.x-p.w/2,p.y,z),b=pt(p.x+p.w/2,p.y+p.h,z);if(a&&b)g.drawImage(p.image,a[0],b[1],b[0]-a[0],a[1]-b[1])}
  g.restore()}}
