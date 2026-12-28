/* ===== VÒNG 1: góc 3/4 gần trực giao (55°), mọi thứ đứng theo ô thật ===== */
const ISO_S=.819;            // sin 55°: một ô sâu ngắn hơn một ô ngang
const REDM=()=>localStorage.kp_redm=='1'||(localStorage.kp_redm==null&&window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
// S: số điểm ảnh một ô; cyS: chỗ đặt tâm máy trên màn
function camP(bt,W,H){const S=Math.min(H/(bt?8.1:8.5),W/(bt?8:8.4))*(bt&&CAM.zm||1);return{S,cyS:H*(bt?.485:.55)}}
function camInv(X,Y,bt,W,H){const{S,cyS}=camP(bt,W,H);return[(CAM.vx??CAM.x)+(X-W/2)/S,(CAM.vy??CAM.y)+(Y-cyS)/(S*ISO_S)]}
// máy không kéo ra ngoài rìa bản đồ quá m ô
function camClamp(v,n,a,b,m){const lo=a-m,hi=n-b+m;return lo>hi?n/2+(a-b)/2:Math.max(lo,Math.min(hi,v))}
/* ===== VÒNG 2: vật lý theo ô. Mỗi con giữ ô đang đứng và ô sắp bước tới; đi từng ô theo đường BFS ===== */
const VISN=3;
const bigM=q=>!q.boss&&!MSM.has(q.t[0]);
const memVis=(q,i)=>i==q.n-1||i<VISN;
function visIdx(q){const L=[];for(let i=0;i<q.n;i++)if(memVis(q,i))L.push(i);return L}
function terr(M,x,y){return x<0||y<0||x>=M.W||y>=M.H||!!M.g[y][x]}
const N4=[[1,0],[-1,0],[0,1],[0,-1]],CHB=(a,b,c,d)=>Math.max(Math.abs(a-c),Math.abs(b-d));
// ô đang đứng thật; slotOf: ô được chỉ định để tới
function memCell(q,i){const p=q.pos&&q.pos[i];return p&&p.c||(i==q.n-1?[q.x,q.y]:q.cell&&q.cell[i])}
function slotOf(q,i){return i==q.n-1?[q.tx??q.x,q.ty??q.y]:q.cell&&q.cell[i]}
const foot=(q,c)=>q.boss?[-1,0,1].flatMap(a=>[[c[0]+a,c[1]],[c[0]+a,c[1]-1]]):[c];
function holds(q,i){const c=memCell(q,i);if(!c)return[];const p=q.pos&&q.pos[i];return p&&p.n?[...foot(q,c),...foot(q,p.n)]:foot(q,c)}
function occBy(M,x,y,skip,si){for(const q of M.groups){if(q.n<=0||q===skip&&si==null)continue;for(const i of visIdx(q)){if(q===skip&&i===si)continue;for(const c of holds(q,i))if(c[0]==x&&c[1]==y)return q}}return null}
// tập ô bị giữ, bỏ qua một đàn (hoặc một con trong đàn)
function occSet(M,skip,si){const s=new Set();for(const q of M.groups){if(q.n<=0||q===skip&&si==null)continue;for(const i of visIdx(q)){if(q===skip&&i===si)continue;for(const c of holds(q,i))s.add(c[0]+','+c[1])}}return s}
// người chơi giữ ô đang đứng và ô vừa rời cho tới khi bước xong
function heroSet(M){const s=new Set([M.px+','+M.py]);if(M.pt&&performance.now()-M.pt<WALK)s.add(M.ox+','+M.oy);return s}
function flood(M,x0,y0,max,ok){const D=new Map([[x0+','+y0,0]]),Q=[[x0,y0,0]];for(let i=0;i<Q.length;i++){const[x,y,d]=Q[i];if(d>=max)continue;for(const[a,b]of N4){const X=x+a,Y=y+b,k=X+','+Y;if(D.has(k)||!ok(X,Y))continue;D.set(k,d+1);Q.push([X,Y,d+1])}}return D}
function reachN(M,x0,y0,x1,y1,max,skip){const O=occSet(M,skip),D=flood(M,x0,y0,max,(x,y)=>!terr(M,x,y)&&(x==x1&&y==y1||!O.has(x+','+y)));return D.get(x1+','+y1)??-1}
// đường đi từng ô, trả về danh sách ô (không gồm ô đầu)
function pathTo(a,b,ok,max=26){const st=a+'',en=b+'';if(st==en)return[];const P={[st]:null},Q=[[a[0],a[1],0]];for(let i=0;i<Q.length;i++){const[x,y,d]=Q[i];if(d>=max)continue;const L=[...N4].sort((u,v)=>(Math.abs(x+u[0]-b[0])+Math.abs(y+u[1]-b[1]))-(Math.abs(x+v[0]-b[0])+Math.abs(y+v[1]-b[1])));for(const[u,v]of L){const X=x+u,Y=y+v,k=X+','+Y;if(k in P||!ok(X,Y))continue;P[k]=x+','+y;if(k==en){const o=[];for(let c=k;c!=st;c=P[c])o.unshift(c.split(',').map(Number));return o}Q.push([X,Y,d+1])}}return null}
const itemAt=(M,x,y)=>(M.items||[]).some(z=>z.x==x&&z.y==y);
// con i của đàn q có đứng được ở (x,y) không; boss xét đủ 6 ô, cả vật phẩm
function canStand(M,q,i,O,H){return(x,y)=>foot(q,[x,y]).every(c=>{const k=c[0]+','+c[1];return!terr(M,c[0],c[1])&&!O.has(k)&&!H.has(k)&&!(q.boss&&itemAt(M,c[0],c[1]))})}
const FANS=[[0,-1],[0,1],[1,-1],[1,1],[2,0],[1,0],[2,-1],[2,1],[0,-2],[0,2],[3,0],[1,-2],[1,2]],FANB=[[0,-2],[0,2],[1,-2],[1,2],[2,0],[2,-1],[2,1],[2,-2],[2,2],[3,0],[4,0]];
function fanOut(M,q,dir){const o=slotOf(q,q.n-1),F=bigM(q)?FANB:FANS,used=[o],c={},P=q.pos||{},gap=bigM(q)?(a,b)=>Math.abs(a[0]-b[0])>=2||Math.abs(a[1]-b[1])>=2:(a,b)=>a[0]!=b[0]||a[1]!=b[1],O=occSet(M,q);
 M.groups.forEach(g=>{if(g!==q&&g.n>0)visIdx(g).forEach(i=>{const s=slotOf(g,i);if(s)foot(g,s).forEach(v=>O.add(v+''))})});
 const Z=flood(M,o[0],o[1],7,(x,y)=>!terr(M,x,y)&&!(x==M.px&&y==M.py));
 for(let i=0;i<Math.min(VISN,q.n-1);i++){let b=null,bs=99;F.forEach(([u,v],n)=>{const t=[o[0]+u*dir,o[1]+v],k=t+'';if(!Z.has(k)||O.has(k)||CHB(t[0],t[1],M.px,M.py)<2||used.some(w=>!gap(w,t))||itemAt(M,t[0],t[1]))return;const p=P[i]&&P[i].c,s=n*.6+(p?Math.abs(p[0]-t[0])+Math.abs(p[1]-t[1]):0);if(s<bs){bs=s;b=t}});if(b){c[i]=b;used.push(b)}}
 q.cell=c;q.ck=o+','+q.n+','+dir}
const rngM=q=>{const K=MSK[q.t[0]];return!!(K&&MFAR[K[0]])};
const fightD=q=>q.boss||bigM(q)?2:isMage(S.cls)?(rngM(q)?3:2):S.cls=='berserk'?1:2;
// chọn chỗ đánh: ưu tiên ngang hàng, đúng tầm, đường ngắn; false nếu không có chỗ hợp lệ
function placeFight(M,q){const D=fightD(q),l=q.n-1,c0=memCell(q,l),sd=c0[0]>=M.px?1:-1,ok=canStand(M,q,l,occSet(M,q),heroSet(M)),Z=flood(M,c0[0],c0[1],14,ok),HZ=flood(M,M.px,M.py,7,(x,y)=>!terr(M,x,y)),mx=D+1;let b=null,bs=1e9;
 for(let dy=-3;dy<=3;dy++)for(let dx=-mx;dx<=mx;dx++){const x=M.px+dx,y=M.py+dy,R=CHB(x,y,M.px,M.py);if(R<(q.boss?2:1)||R>mx||q.boss&&Math.abs(dx)<2)continue;const z=Z.get(x+','+y);if(z==null||HZ.get(x+','+y)==null)continue;let los=1;if(!dy)for(let v=Math.min(x,M.px)+1;v<Math.max(x,M.px);v++)if(terr(M,v,y))los=0;
  const s=Math.abs(dy)*2.4+(dx?0:4)+Math.abs(Math.abs(dx)-D)*1.6+z*.35+(los?0:3)+(HZ.get(x+','+y)>R+3?4:0)+(terr(M,x,y+1)?1.2:0)+(Math.sign(dx)==sd?0:1.5);if(s<bs){bs=s;b=[x,y]}}
 if(!b)return false;if(!q.live){const P=q.pos||(q.pos={});visIdx(q).forEach(i=>{const c=memCell(q,i);if(!P[i]&&c)P[i]=mkP(c,performance.now())})}q.tx=b[0];q.ty=b[1];q.dir=b[0]>M.px?1:b[0]<M.px?-1:sd;q.live=1;fanOut(M,q,q.dir);return true}
// quãng đường đi bộ thật từ người chơi tới sát từng con
function foes(M){const O=occSet(M),Z=flood(M,M.px,M.py,9,(x,y)=>!terr(M,x,y)&&!O.has(x+','+y)),L=[];M.groups.forEach((q,i)=>{if(q.n<=0||q.boss&&!bossUp(M))return;for(const j of visIdx(q)){const c=memCell(q,j);if(!c)continue;const R=CHB(c[0],c[1],M.px,M.py);if(R>(q.boss?3:2))continue;let d=99;for(const f of foot(q,c))for(const[a,b]of N4){const z=Z.get((f[0]+a)+','+(f[1]+b));if(z!=null)d=Math.min(d,z+1)}if(d<=8)L.push({d,i,j,h:Math.hypot(c[0]-M.px,c[1]-M.py)})}});return L.sort((a,b)=>a.d-b.d||a.h-b.h)}
function findFoe(M){const f=foes(M)[0];return f?f.i:-1}
// đổi con j thành mục tiêu chính, giữ nguyên chỗ đứng của cả hai
function setMain(q,b){const l=q.n-1;if(b==l||b==null)return;const cb=memCell(q,b),cl=memCell(q,l),P=q.pos||(q.pos={});q.cell=q.cell||{};q.cell[b]=cl;[P[b],P[l]]=[P[l],P[b]];if(!P[b])delete P[b];if(!P[l])delete P[l];q.x=cb[0];q.y=cb[1];q.tx=cb[0];q.ty=cb[1];if(q.w)[q.w[b],q.w[l]]=[q.w[l],q.w[b]]}
const mkP=(c,now)=>{const p=[c[0]+.5,c[1]+.5,now];p.c=[...c];p.n=null;return p};
// con dự bị xuất hiện ở ô trống phía sau rồi đi vào
function spawnAt(M,q,i,t){const O=occSet(M,q,i),H=heroSet(M),ok=canStand(M,q,i,O,H),Z=flood(M,t[0],t[1],6,(x,y)=>!terr(M,x,y));let b=null,bs=-1;Z.forEach((d,k)=>{const c=k.split(',').map(Number);if(!ok(...c)||CHB(c[0],c[1],M.px,M.py)<3)return;const s=d+(c[0]-t[0])*(q.dir||1)*.6-Math.abs(c[1]-t[1])*.3;if(s>bs){bs=s;b=c}});return b}
const VMON=q=>q.al?2.4:3.6;
function packPos(q,i,n,en){const M=B.map,now=performance.now(),P=q.pos||(q.pos={});if(i>=q.n)return P[i]||null;const l=i==q.n-1;
 if(!en&&!q.boss){if(!q.dir)q.dir=q.x>=M.px?1:-1;if(q.ck!=slotOf(q,q.n-1)+','+q.n+','+q.dir)fanOut(M,q,q.dir)}
 let t=slotOf(q,i),p=P[i];if(!p){if(!t)return null;let c=t;if(q.live){c=spawnAt(M,q,i,t);if(!c)return null}else if(occSet(M,q,i).has(t+''))return null;p=P[i]=mkP(c,now);if(q.live)p.b=now;if(l){q.x=c[0];q.y=c[1]}}
 if(p[2]!=now){let r=Math.min(.06,(now-p[2])/1000)*VMON(q);p[2]=now;for(let g=0;g<3&&r>1e-6;g++){
   if(!p.n){t=slotOf(q,i);if(!t||t[0]==p.c[0]&&t[1]==p.c[1]){p.w=0;break}if(now<(p.r||0))break;const H=heroSet(M),ok=canStand(M,q,i,occSet(M,q,i),H);let w=pathTo(p.c,t,ok);if(!w){const o2=canStand(M,q,i,occSet(M,q),H);w=pathTo(p.c,t,o2);if(w&&!ok(...w[0]))w=null}
    if(!w){p.r=now+110;p.w=p.w||now;if(now-p.w>800){p.w=0;if(l){if(en){if(!placeFight(M,q)){q.tx=p.c[0];q.ty=p.c[1]}}else{q.tx=p.c[0];q.ty=p.c[1]}}else if(q.cell)q.cell[i]=[...p.c]}break}p.w=0;p.n=w[0]}
   const X=p.n[0]+.5,Y=p.n[1]+.5,d=Math.abs(X-p[0])+Math.abs(Y-p[1]),s=Math.min(d,r);p[0]+=Math.sign(X-p[0])*Math.min(s,Math.abs(X-p[0]));p[1]+=Math.sign(Y-p[1])*Math.min(s,Math.abs(Y-p[1]));r-=s;q.wk=now;
   if(d-s<1e-6){p[0]=X;p[1]=Y;if(l){q.ox=p.c[0];q.x=p.n[0];q.y=p.n[1]}p.c=p.n;p.n=null}}}
 if(l){q.fx=p[0];q.fy=p[1]}return p}
function packHit(){return false}
// đã tới chỗ và đứng yên; người chơi cũng đã bước xong
function MRDY(q,i){const p=q.pos&&q.pos[i],t=slotOf(q,i);return!!(p&&!p.n&&t&&p.c[0]==t[0]&&p.c[1]==t[1])}
function RDY(){const M=B&&B.map,q=M&&M.groups[B.g];return!!(B&&B.m&&!B.dead&&q&&q.n>0&&MRDY(q,q.n-1)&&!(M.pt&&performance.now()-M.pt<WALK*.8)&&CHB(q.x,q.y,M.px,M.py)<=fightD(q)+1)}
const canHit=(q,i)=>{const c=memCell(q,i),M=B.map;return!!c&&MRDY(q,i)&&(rngM(q)||!!MTHR[q.t[0]]||CHB(c[0],c[1],M.px,M.py)<=(q.boss?4:2)||i==q.n-1&&CHB(c[0],c[1],M.px,M.py)<=fightD(q)+1)};
// con vừa ngã: con gần nhất bước lên bằng đường đi bộ
function promo(q){const l=q.n-1,P=q.pos;if(l<0||!P)return;const s=[q.tx??q.x,q.ty??q.y];let b=-1,bd=99;for(let i=0;i<=l;i++){const p=P[i];if(p&&p.c){const d=Math.hypot(p[0]-s[0]-.5,p[1]-s[1]-.5);if(d<bd){bd=d;b=i}}}
 if(b>=0){if(b!=l){[P[l],P[b]]=[P[b],P[l]];if(!P[b])delete P[b];if(q.w)[q.w[b],q.w[l]]=[q.w[l],q.w[b]]}q.x=P[l].c[0];q.y=P[l].c[1]}q.tx=s[0];q.ty=s[1];q.live=1;fanOut(B.map,q,q.dir||1)}
/* ===== VÒNG 2: luật gõ. Xong một từ mới ra đòn; đòn đánh ra khi hai bên đã đứng vào chỗ ===== */
const SKF=.4,KTG=z=>z<5?[5,7,8,9,11][z]:13+(z-5)*1.5;
const refAtk=(lv,z)=>baseAtk(lv,z)*1.9;
const unitMin=()=>B.z<5?2:3;
function unitDone(cl,done){if((B.pw||0)<unitMin()&&!B.ev)return;const n=B.pw;B.pw=0;(B.mq||(B.mq=[])).push({n,cl,done});if(B.mq.length>3){const x=B.mq.shift();B.mq[0].n+=x.n}}
// thời điểm vũ khí chạm: cận chiến vung ngắn, phép bay tới mục tiêu
const IMPACT=c=>c=='berserk'?190:c=='paladin'?170:240;
function flushHit(){if(!B||!B.m||B.ev||B.ko||!B.mq||!B.mq.length||!RDY()||B.freeze>performance.now()&&CAM.uc&&performance.now()<CAM.uc.t+CAM.uc.d)return;const now=performance.now();if(now<(B.nh||0))return;if(!B.mq[0].at){if(now-(CAM.sw||-9e9)>285&&now-(CAM.cast||-9e9)>(ADUR[CAM.ck]||900)){CAM.sw=now;CAM.swn=(CAM.swn||0)+1}B.mq[0].at=now+IMPACT(S.cls);B.mq[0].m=B.m;return}if(now<B.mq[0].at)return;if(B.mq[0].m!==B.m){B.mq[0].at=0;return}B.nh=now+170;const{n,cl,done}=B.mq.shift(),st=hs(B.act),m=B.m;m.u=(m.u||0)+1;
 const mult=cbMul()*(B.rage?2:1)*(Math.random()*100<4*rk(B.act,'cleave')?2:1),cr=cl&&done||B.sure||Math.random()*100<st.crit;if(cr&&B.sure)B.sure--;const d=Math.round(st.atk*mult*n*(cr?1+st.critx*.4:1)),hh=S.heroes[B.act];
 CAM.bm=cr?2:1;hurtM(d);CAM.bm=0;if(cr){SFX.crit();fx(1,'#ffe066','');if(cl&&done){S.cnt.crits++;qProg('crit')}}
 if(fxHero(B.act,'steal'))hh.hp=Math.min(st.maxhp,hh.hp+d*fxHero(B.act,'steal')/100);if(cr&&rk(B.act,'blood'))hh.hp=Math.min(st.maxhp,hh.hp+st.maxhp*.01*rk(B.act,'blood'));
 if(done){if(B.rage)B.rage--;const r=rk(B.act,'regen')+rk(B.act,'bless');if(r)hh.hp=Math.min(st.maxhp,hh.hp+st.maxhp*.01*r)}
 B.hit[B.act]=1;if(m.hp<=0)return kill();autoCast();upd()}
setInterval(()=>{if(view=='battle'&&B&&!DLG&&!MENU)flushHit()},40);
// cây che người hoặc quái thì mờ dần, không biến mất đột ngột
const FADE=new Map();function fadeTo(k,v,dt){let a=FADE.get(k);if(a==null)a=1;a+=(v-a)*(1-Math.exp(-dt*9));if(FADE.size>900)FADE.clear();FADE.set(k,a);return a}
// cánh khép khi đứng yên, xòe khi tung chiêu; chỉ trong cảnh chơi
let WFOLD=0;const WOPEN=()=>{const n=performance.now(),c=CAM.uc,u=c&&n<c.t+c.d+900||n-(CAM.cast||-9e9)<(ADUR[CAM.ck]||900);CAM.wop=CAM.wop==null?0:CAM.wop+((u?1:0)-CAM.wop)*.14;return CAM.wop};
function targetRing(g,X,Y,rx,rt,now){const ry=rx*.5,p=REDM()?0:Math.sin(now/260)*rt;g.save();g.globalAlpha=.9;for(const[c,w]of[['#111820',5.5],['#f4d58a',2.8]]){g.strokeStyle=c;g.lineWidth=w*rt;for(let i=0;i<4;i++){g.beginPath();g.ellipse(X,Y,rx+p,ry+p*.6,0,i*1.571+.28,i*1.571+1.29);g.stroke()}}g.restore()}

const FLYM=new Set(['Dơi Ma','Dơi Hang','Ong Bắp Cày','Ma Trơi','Sứa Điện','Cú Ma','Quỷ Lửa']);
const GTINT=['#4b5a3a','#253e37','#253e37','#3a3d45','#253e37','#253e37','#344b63','#253e37','#c18f5d','#242332','#242332','#91b5c9','#242332','#242332','#251f27','#91b5c9','#c18f5d','#242332'];
