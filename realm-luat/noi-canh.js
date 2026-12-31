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
{const im=RK.image;RK.index=z=>z===3||DayAtlas[z]?0:-1;RK.image=()=>{const a=new Image();
 if(CANH.key===3||CANH.key===7||CANH.D?.expanded){
  const c=document.createElement('canvas'),b=c.getContext('2d'),d=CANH.D;
  c.width=450;c.height=250;b.scale(5,5);b.fillStyle='#'+(d.ground||'786038');b.fillRect(0,0,90,50);
  b.fillStyle='#397d88';for(const water of d.water||[]){
   if(water.type==='creek'){
    for(let z=water.zMin;z<water.zMax;z+=.25)b.fillRect(14.5+.30*(z-22.5)+.56*Math.sin((z-22.5)*.87)-water.halfWidth,z,2*water.halfWidth,.35);
    continue
   }
   const [t,x,y,r]=water;
   if(t==='river')for(let z=0;z<50;z+=.25)b.fillRect(x-y+1.05*Math.sin(z*.33),z,y*2,.35);
   else if(t==='sea')b.fillRect(0,0,90,x);
   else{b.beginPath();b.arc(x,y,r,0,7);b.fill()}
  }
  for(const o of d.objects){b.fillStyle=o.type==='tree'?'#152f28':'#627350';b.beginPath();b.arc(o.x,o.z,o.radius,0,7);b.fill()}
  a.src=c.toDataURL();return a
 }a.src='dawn/ref/M'+String(CANH.key+1).padStart(2,'0')+'.png';return a}}
// ô đường bị vật đè (chỉ Tháp canh có) thì chặn hẳn, cả người lẫn quái
{const sh=RK.shape;RK.shape=function(id){const r=sh.call(this,id);if(CANH.key!==3)return r;const g=r.grid,D=CANH.D,[sx,sy]=D.spawn;
 const giu=(x,y)=>[D.spawn,D.boss].some(p=>Math.abs(p[0]-x)<2&&Math.abs(p[1]-y)<2);
 for(const [x,y] of r.route)if(!giu(x,y)&&D.objects.some(o=>Math.hypot(x+.5-o.x,y+.5-o.z)<o.radius+.2))g[y][x]=1;
 const q=[[sx,sy]],s=new Set([sy*90+sx]);for(let i=0;i<q.length;i++)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=q[i][0]+a,y=q[i][1]+b;if(!g[y][x]&&!s.has(y*90+x)){s.add(y*90+x);q.push([x,y])}}
 for(const [x,y] of r.route)if(!s.has(y*90+x))g[y][x]=1;return{grid:g,route:r.route.filter(([x,y])=>!g[y][x])}}}
/* ===== Thành: người và dịch vụ của làng cũ, đứng trên lưới đi của cảnh mới ===== */
const THANH=(()=>{const D=DayAtlas[-1],W=90,H=50,VAO=[18,20];
 // A trưởng lão, E học giả, S cửa hàng, B thợ rèn, I quán trọ, W giếng, o cáo thị, P cổng dịch chuyển, G ra ngoài
 // đứng trước đúng nhà theo biển hiệu, chừa giếng (15.5,17.9) và quầy (22.9,17.8) ra khỏi tầm nhìn
 const CHO={A:[[19,15]],E:[[8,15]],B:[[10,15]],S:[[12,15]],I:[[26,15]],W:[[15,18]],o:[[21,14]],P:[[17,13]],G:[[18,5]]};
 function dung(){const cu=RKRoutes[0];RKRoutes[0]=D;const g=RK.shape(0).grid;RKRoutes[0]=cu;
  const m=g.map((r,y)=>r.map((c,x)=>c||y<5||D.objects.some(o=>Math.hypot(x+.5-o.x,y+.5-o.z)<o.radius+.23)?'T':'.'));
  for(const k in CHO)for(const [x,y] of CHO[k])m[y][x]=k;
  m[5][17]=m[5][19]='T';for(let y=0;y<H;y++)for(let x=46;x<W;x++)m[y][x]='T';// ngoài thành là đồng trống, không có gì để làm
  return m.map(r=>r.join(''))}
 function bam(x,z){const X=Math.floor(x),Y=Math.floor(z);let b=null,bd=1.7;for(const k in CHO)for(const [a,c] of CHO[k]){const d=Math.hypot(a+.5-x,c+.5-z);if(d<bd){bd=d;b=[a,c]}}
  if(b&&(bd<1||vBlocked(X,Y)))return vGo(...b);if(vBlocked(X,Y))return;RK.target=[X,Y,performance.now()];vGo(X,Y)}
 return{D,VAO,CHO,dung,bam}})();
