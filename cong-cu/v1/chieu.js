/* ===== VÒNG 1: góc 3/4 gần trực giao (55°), mọi thứ đứng theo ô thật ===== */
const ISO_S=.819;            // sin 55°: một ô sâu ngắn hơn một ô ngang
const REDM=()=>localStorage.kp_redm=='1'||(localStorage.kp_redm==null&&window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
// S: số điểm ảnh một ô; cyS: chỗ đặt tâm máy trên màn
function camP(bt,W,H){const S=Math.min(H/(bt?8.1:8.5),W/(bt?8:8.4))*(bt&&CAM.zm||1);return{S,cyS:H*(bt?.485:.55)}}
function camInv(X,Y,bt,W,H){const{S,cyS}=camP(bt,W,H);return[(CAM.vx??CAM.x)+(X-W/2)/S,(CAM.vy??CAM.y)+(Y-cyS)/(S*ISO_S)]}
// máy không kéo ra ngoài rìa bản đồ quá m ô
function camClamp(v,n,a,b,m){const lo=a-m,hi=n-b+m;return lo>hi?n/2+(a-b)/2:Math.max(lo,Math.min(hi,v))}
// ---- chỗ đứng: mỗi con quái chiếm đúng một ô, vẽ ở đâu thì chặn ở đó ----
const VISN=3;                // tối đa 3 con hỗ trợ cạnh mục tiêu chính
const bigM=q=>!q.boss&&!MSM.has(q.t[0]);
const memVis=(q,i)=>i==q.n-1||i<VISN;
function visIdx(q){const L=[];for(let i=0;i<q.n;i++)if(memVis(q,i))L.push(i);return L}
function terr(M,x,y){return x<0||y<0||x>=M.W||y>=M.H||!!M.g[y][x]}
function memCell(q,i){return i==q.n-1?[q.x,q.y]:q.cell&&q.cell[i]}
const bossR=(q,x,y)=>Math.abs(q.x-x)<=1&&(q.y-y==0||q.y-y==1);
function occBy(M,x,y,skip){for(const q of M.groups){if(q===skip||q.n<=0)continue;if(q.boss){if(bossR(q,x,y))return q;continue}for(const i of visIdx(q)){const c=memCell(q,i);if(c&&c[0]==x&&c[1]==y)return q}}return null}
// ô dành cho các con hỗ trợ: hình quạt phía sau mục tiêu, xa người chơi
const FANS=[[1,-1],[1,1],[2,0],[2,-2],[2,2],[0,-2],[0,2],[3,-1],[3,1],[1,-2],[1,2]],FANB=[[1,-2],[1,2],[3,0],[3,-2],[3,2],[2,-2],[2,2],[0,-2],[0,2],[4,1]];
function fanOut(M,q,dir){const F=bigM(q)?FANB:FANS,used=[[q.x,q.y]],o=q.cell||{},c={},gap=bigM(q)?(a,b)=>Math.abs(a[0]-b[0])>=2||Math.abs(a[1]-b[1])>=2:(a,b)=>a[0]!=b[0]||a[1]!=b[1];
 for(let i=0;i<Math.min(VISN,q.n-1);i++){for(const[a,b]of F){const t=[q.x+a*dir,q.y+b];if(terr(M,t[0],t[1])||t[0]==M.px&&t[1]==M.py||Math.abs(t[0]-M.px)<2&&Math.abs(t[1]-M.py)<2||used.some(u=>!gap(u,t))||occBy(M,t[0],t[1],q)||M.items.some(z=>z.x==t[0]&&z.y==t[1]))continue;c[i]=t;used.push(t);break}}
 q.cell=c;q.ck=q.x+','+q.y+','+q.n+','+dir}
// đường đi bộ ngắn trên ô trống (không xuyên vật cản hay đàn khác); trả về số bước, -1 nếu không tới được
function reachN(M,x0,y0,x1,y1,max,skip){const Q=[[x0,y0,0]],s=new Set([x0+','+y0]);while(Q.length){const[x,y,d]=Q.shift();if(x==x1&&y==y1)return d;if(d>=max)continue;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b,k=X+','+Y;if(s.has(k)||terr(M,X,Y)||occBy(M,X,Y,skip)&&!(X==x1&&Y==y1))continue;s.add(k);Q.push([X,Y,d+1])}}return-1}
// khoảng cách đánh theo ô: cận chiến sát hơn, hệ xa lùi lại
const fightD=q=>isMage(S.cls)?3:q.boss||bigM(q)?2:S.cls=='berserk'?1:2;
function placeFight(M,q){const D=fightD(q),sd=q.x>=M.px?1:-1,C=[];for(const d of[D,D+1,D==1?2:D-1])for(const s of[sd,-sd])for(const y of[0,-1,1]){if(d<1||q.boss&&d<2)continue;C.push([M.px+s*d,M.py+y,s])}
 let hit=null;for(const[x,y,s]of C){if(terr(M,x,y)||occBy(M,x,y,q)||M.items.some(z=>z.x==x&&z.y==y))continue;if(q.boss&&[[-1,0],[1,0]].some(([a])=>terr(M,x+a,y)))continue;let cl=1;for(let v=M.px+s;v!=x;v+=s)if(terr(M,v,M.py)||occBy(M,v,M.py,q))cl=0;if(!cl||reachN(M,q.x,q.y,x,y,9,q)<0)continue;hit=[x,y,s];break}
 if(!hit&&!q.boss)for(const s of[sd,-sd])for(const d of[D,D+1,D-1,D+2])for(const y of[0,-1,1,-2,2]){const X=M.px+s*d,Y=M.py+y;if(hit||d<1||terr(M,X,Y)||occBy(M,X,Y,q)||reachN(M,q.x,q.y,X,Y,9,q)<0||reachN(M,M.px,M.py,X,Y,8,q)<0)continue;hit=[X,Y,s]}
 if(hit){q.x=hit[0];q.y=hit[1]}q.dir=hit?hit[2]:sd;q.m0=null;fanOut(M,q,q.dir)}
// con gần nhất bước lên làm mục tiêu chính
function nearFirst(M,q){if(q.boss||q.n<2)return;const D=c=>c?Math.hypot(c[0]-M.px,(c[1]-M.py)):99;let b=q.n-1,bd=D([q.x,q.y]);for(const i of visIdx(q)){const d=D(memCell(q,i));if(d<bd-.01){bd=d;b=i}}if(b==q.n-1)return;const c=q.cell[b],l=q.n-1,P=q.pos||(q.pos={});q.cell[b]=[q.x,q.y];[q.x,q.y]=c;[P[b],P[l]]=[P[l],P[b]];if(q.w)[q.w[b],q.w[l]]=[q.w[l],q.w[b]]}
// vị trí vẽ: đi bộ thẳng tới ô của mình rồi đứng yên đúng tâm ô
function packPos(q,i,n,en){const M=B.map,now=performance.now(),P=q.pos||(q.pos={}),dying=i>=q.n;let c;if(!dying){if(!q.cell||(!en&&q.ck!=q.x+','+q.y+','+q.n+','+(q.dir||1))){if(!q.dir)q.dir=q.x>=M.px?1:-1;fanOut(M,q,q.dir)}c=memCell(q,i);if(i==q.n-1&&q.m0!=null){const a=agPos(q);c=a}}
 let p=P[i];if(!c)return dying?p||null:null;const tx=c[0]+.5,ty=c[1]+.5;if(!p)p=P[i]=en&&i!=q.n-1?[tx+(q.dir||1)*5,ty]:[tx,ty];if(p[2]!=now){const dt=Math.min(.06,(now-(p[2]||now))/1000),dx=tx-p[0],dy=ty-p[1],d=Math.hypot(dx,dy),s=Math.min(d,dt*4.6);if(d>.001){p[0]+=dx/d*s;p[1]+=dy/d*s;if(d>.1)q.wk=now}p[2]=now}
 if(i==q.n-1){q.fx=p[0];q.fy=p[1]}return p}
function packHit(){return false}
// mục tiêu gần nhất có đường đi tới
function findFoe(M){const L=[];M.groups.forEach((q,i)=>{if(q.n<=0||q.boss&&!bossUp(M))return;let d=99,c=null;for(const j of visIdx(q)){const m=memCell(q,j);if(!m)continue;const e=Math.max(Math.abs(m[0]-M.px),Math.abs(m[1]-M.py))+.01*Math.hypot(m[0]-M.px,m[1]-M.py);if(e<d){d=e;c=m}}if(d<(q.boss?3.1:2.1))L.push([d,i,c])});L.sort((a,b)=>a[0]-b[0]);for(const[,i,c]of L)if(reachN(M,M.px,M.py,c[0],c[1],6,M.groups[i])>=0)return i;return-1}
// cây che người hoặc quái thì mờ dần, không biến mất đột ngột
const FADE=new Map();function fadeTo(k,v,dt){let a=FADE.get(k);if(a==null)a=1;a+=(v-a)*(1-Math.exp(-dt*9));if(FADE.size>900)FADE.clear();FADE.set(k,a);return a}
// cánh khép khi đứng yên, xòe khi tung chiêu; chỉ trong cảnh chơi
let WFOLD=0;const WOPEN=()=>{const n=performance.now(),c=CAM.uc,u=c&&n<c.t+c.d+900||n-(CAM.cast||-9e9)<(ADUR[CAM.ck]||900);CAM.wop=CAM.wop==null?0:CAM.wop+((u?1:0)-CAM.wop)*.14;return CAM.wop};
function targetRing(g,X,Y,rx,rt,now){const ry=rx*.5,p=REDM()?0:Math.sin(now/260)*rt;g.save();g.globalAlpha=.9;for(const[c,w]of[['#111820',5.5],['#f4d58a',2.8]]){g.strokeStyle=c;g.lineWidth=w*rt;for(let i=0;i<4;i++){g.beginPath();g.ellipse(X,Y,rx+p,ry+p*.6,0,i*1.571+.28,i*1.571+1.29);g.stroke()}}g.restore()}

// con vừa ngã: con đứng gần nhất bước lên thế chỗ, con dự bị đi vào sau
function promo(q){const l=q.n-1,P=q.pos;if(l<0||!P)return;let b=-1,bd=99;for(let i=0;i<Math.min(VISN,q.n);i++){const p=P[i];if(p){const d=Math.hypot(p[0]-q.x-.5,p[1]-q.y-.5);if(d<bd){bd=d;b=i}}}if(b>=0&&b!=l){const t=P[l];P[l]=P[b];P[b]=l<VISN?t:undefined;if(q.w)[q.w[b],q.w[l]]=[q.w[l],q.w[b]]}q.ck=null;fanOut(B.map,q,q.dir||1)}
const FLYM=new Set(['Dơi Ma','Dơi Hang','Ong Bắp Cày','Ma Trơi','Sứa Điện','Cú Ma','Quỷ Lửa']);
const GTINT=['#4b5a3a','#253e37','#253e37','#3a3d45','#253e37','#253e37','#344b63','#253e37','#c18f5d','#242332','#242332','#91b5c9','#242332','#242332','#251f27','#91b5c9','#c18f5d','#242332'];
