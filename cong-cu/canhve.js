/* ===== BẢN ĐỒ VẼ SẴN (ảnh Gemini) =====
   Vùng nào có trong PAINT thì nền là một bức tranh, ô đi được lấy từ canh-ve/luoi.json.
   Thêm vùng mới: khai trong cong-cu/canh-ve.py + một dòng ở PAINT. Không đổi luật chơi, máu hay sát thương. */
const PAINT={5:{sun:'#fff0b8',shade:'#17342c',sa:.5,ha:.3,mist:.16,grass:['#a6b856',150]},7:{sun:'#ffe2b0',shade:'#3a1c18',sa:.46,ha:.32,mist:.2,grass:null},6:{sun:'#fff6d2',shade:'#0c3a48',sa:.34,ha:.24,mist:.12,grass:['#a6b856',110]},11:{sun:'#fff6dc',shade:'#2a4468',sa:.36,ha:.24,mist:.26,grass:null}};
const PGRID=/*LUOI*/{},PIM={};
const pim=n=>{let i=PIM[n];if(!i){i=PIM[n]=new Image();i.src='canh-ve/'+n}return i};
const genMap0=genMap;
genMap=function(z){if(!PAINT[z]||!PGRID[z])return genMap0(z);
 const R=PGRID[z],H=R.length,W=R[0].length,g=R.map(r=>[...r].map(c=>c=='.'?0:1)),zz=ZONES[z],ok=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!g[y][x];
 const near=(tx,ty,f)=>{let b=null,d=1e9;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(ok(x,y)&&(!f||f(x,y))){const q=Math.hypot(x-tx,y-ty);if(q<d){d=q;b=[x,y]}}return b};
 const [px,py]=near(1,14),D=pdist(g,px,py);
 // boss ở chỗ rộng, xa lối vào nhất theo đường đi
 let bx=px,by=py,bs=-1;for(let y=2;y<H-3;y++)for(let x=2;x<W-2;x++){if(!ok(x,y))continue;let n=0;for(let v=-2;v<=1;v++)for(let u=-2;u<=2;u++)n+=ok(x+u,y+v)?1:0;const foot=ok(x-1,y)&&ok(x+1,y)&&ok(x-1,y-1)&&ok(x,y-1)&&ok(x+1,y-1);if(foot&&n>=15&&D[y][x]+n*.4>bs){bs=D[y][x]+n*.4;bx=x;by=y}}
 const far=D[by][bx]||1,free=[];for(let y=1;y<H-2;y++)for(let x=1;x<W-1;x++)if(ok(x,y)&&D[y][x]>5&&Math.max(Math.abs(x-bx),Math.abs(y-by))>4){let n=0;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++)n+=ok(x+u,y+v)?1:0;if(n>=7)free.push([x,y])}free.sort(()=>Math.random()-.5);
 const groups=[],gn=zz.per+26,K=zz.mons.length;for(const [x,y] of free){if(groups.length>=gn)break;if(groups.some(q=>Math.abs(q.x-x)<5&&Math.abs(q.y-y)<4))continue;const s=Math.min(K-1,D[y][x]/(far+1)*K|0),sp=zz.mons[s],sm=MSM.has(sp[0]),n=(sm?6:4)+(Math.random()*(sm?3:2)|0),ts=Array.from({length:n},()=>sp),[l0,l1]=monLv(z,s);groups.push({x,y,n,ts,t:sp,lv:l0+(hsh(x,y)%(l1-l0+1)),boss:false})}
 const want=Math.min(2,gn/Math.max(1,groups.length));groups.forEach(q=>{const n=Math.round(q.n*want);while(q.ts.length<n)q.ts.push(q.t);q.n=n});
 groups.push({x:bx,y:by,n:1,t:zz.boss,boss:true});
 const items=[];for(const t of ['chest','chest','chest','loot','loot','loot',pick(['spring','merchant','fairy']),pick(['spring','merchant','fairy'])]){const f=free.find(c=>!items.some(i=>Math.abs(i.x-c[0])+Math.abs(i.y-c[1])<4)&&!groups.some(q=>Math.max(Math.abs(q.x-c[0]),Math.abs(q.y-c[1]))<2));if(f)items.push({x:f[0],y:f[1],t})}
 const M={W,H,lay:null,g,groups,items,px,py,br:[],seen:new Set(),paint:z};reveal(M);return M};
function pdist(g,px,py){const D=g.map(r=>r.map(()=>-1)),Q=[[px,py]];D[py][px]=0;for(let i=0;i<Q.length;i++){const [x,y]=Q[i];for(const [a,b] of N4){const X=x+a,Y=y+b;if(D[Y]&&D[Y][X]===-1&&!g[Y][X]){D[Y][X]=D[y][x]+1;Q.push([X,Y])}}}return D}
const battleScene0=battleScene;
battleScene=function(){const s=battleScene0(),M=B.map;if(!M.paint)return s;s.paint=M.paint;s.solid=s.deco=()=>null;
 if(!s.tuft){s.tuft=[];const q=PAINT[M.paint].grass;if(q){const R=rnd(91+M.paint),road=new Set(M.road.map(p=>p+''));for(let i=0;i<q[1]*6&&s.tuft.length<q[1];i++){const x=R()*M.W,y=R()*M.H,X=x|0,Y=y|0;if(M.g[Y]&&M.g[Y][X]===0&&grassy(M.paint,x,y))s.tuft.push({x,y,k:1+(R()*3|0),h:.5+R()*.3,b:0,v:0})}s.tuft.sort((a,b)=>a.y-b.y);if(!pim('z'+M.paint+'.webp').complete)s.tuft=null}}return s};
// chỉ trồng cỏ nơi tranh có màu cỏ, tránh đường đất và cầu
let PPX={};function grassy(z,x,y){let d=PPX[z];if(!d){const i=pim('z'+z+'.webp');if(!okI(i))return false;try{const c=document.createElement('canvas');c.width=160;c.height=90;const q=c.getContext('2d');q.drawImage(i,0,0,160,90);d=PPX[z]=q.getImageData(0,0,160,90).data}catch(_){d=PPX[z]=[]}}if(!d.length)return hsh(x*9|0,y*9|0)%3==0;const o=((y/28*90|0)*160+(x/40*160|0))*4;return d[o+1]>d[o]*1.04&&d[o+1]>d[o+2]*1.35}
const camP0=camP;camP=function(bt,W,H){const q=camP0(bt,W,H);if(bt&&B&&B.map&&B.map.paint){q.S*=.84}return q};
function paintReady(sc){return okI(pim('z'+sc.paint+'.webp'))&&okI(pim('co.webp'))&&okI(pim('suong.webp'))}
function paintClamp(v,n,a,b){const lo=a,hi=n-b;return lo>hi?n/2+(a-b)/2:Math.max(lo,Math.min(hi,v))}
function paintGround(g,sc,W,H,proj){const i=pim('z'+sc.paint+'.webp'),a=proj(0,0),b=proj(sc.W,sc.H);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';g.drawImage(i,a.x,a.y,b.x-a.x,b.y-a.y)}
// cỏ: rẽ khi có người hoặc quái giẫm vào, dựng lại trong khoảng nửa giây
function tuftStep(sc,dt,now,ents){const F=ents.filter(e=>e.t=='hero'||e.t=='mon'),d=Math.min(.04,dt);for(const p of sc.tuft){let k=0;for(const e of F){const u=(p.x-e.x)/.55,v=(p.y-e.y)/.42,r=1-Math.hypot(u,v);if(r>Math.abs(k))k=(u<0?-1:1)*r}p.v+=((k*1.5-p.b)*150-17*p.v)*d;p.b+=p.v*d}}
function tuftDraw(g,p,X,Y,s,now){const i=pim('co.webp'),h=p.h*s,w=h,b=Math.max(-1.2,Math.min(1.2,p.b))+(CALM?0:.07*Math.sin(now/620-p.x*.7+p.y*.4)+.04*Math.sin(now/270-p.x));g.save();g.globalAlpha=.95;g.translate(X,Y);g.transform(1,0,-b*.7,1-Math.min(.5,Math.abs(b)*.38),0,0);g.drawImage(i,p.k*96,0,96,96,-w/2,-h,w,h);g.restore()}
// bóng mây + vệt nắng xiên: dựng một tấm lặp sẵn, mỗi khung chỉ vẽ lại tấm đó
const SKYC={};function skyTile(z,n){const id=z+n;if(SKYC[id])return SKYC[id];const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d'),R=rnd(z*7+(n=='s'?3:11)),col=PAINT[z][n=='s'?'shade':'sun'],m=n=='s'?9:11;
 for(let i=0;i<m;i++){const u=R()*512,v=R()*512,a=n=='s'?70+R()*70:120+R()*130,b=n=='s'?38+R()*30:14+R()*22;for(let dx=-512;dx<=512;dx+=512)for(let dy=-512;dy<=512;dy+=512){x.save();x.translate(u+dx,v+dy);x.rotate(n=='s'?-.35:-1.02);x.scale(1,b/a);const q=x.createRadialGradient(0,0,0,0,0,a);q.addColorStop(0,col);q.addColorStop(.45,col+(n=='s'?'cc':'99'));q.addColorStop(1,col+'00');x.fillStyle=q;x.fillRect(-a,-a,a*2,a*2);x.restore()}}return SKYC[id]=c}
function skyLay(g,z,n,W,H,ox,oy,sz,al){const c=skyTile(z,n);sz=Math.round(sz);const x0=Math.round(((ox%sz)+sz)%sz)-sz,y0=Math.round(((oy%sz)+sz)%sz)-sz;g.globalAlpha=al;for(let y=y0;y<H;y+=sz)for(let x=x0;x<W;x+=sz)g.drawImage(c,x,y,sz,sz)}
function paintLight(g,sc,W,H,now,cx,cy,CS){const q=PAINT[sc.paint],t=CALM?0:now/1000,sz=CS*11,ox=-cx*CS,oy=-cy*CS*ISO_S,wet=WX.r||0;g.save();g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;
 g.globalCompositeOperation='multiply';skyLay(g,sc.paint,'s',W,H,ox+t*CS*.34,oy+t*CS*.1,sz,q.sa*(1-.4*wet));
 g.globalCompositeOperation='soft-light';skyLay(g,sc.paint,'h',W,H,ox+t*CS*.34,oy+t*CS*.1,sz*1.13,Math.min(1,q.ha*2.2)*(1-.85*wet));
 g.globalCompositeOperation='source-over';const m=pim('suong.webp');for(let i=0;i<4;i++){const w=CS*(7+i%2*3),span=sc.W*CS+w*2,x=((i*span*.29+t*CS*(.16+.05*i))%span)-w+ox+W/2,y=oy+H/2+sc.H*CS*ISO_S*(.12+.24*i);if(x>W||x+w<0||y>H||y+w*.4<0)continue;g.globalAlpha=q.mist*(1+.5*wet);g.drawImage(m,0,i%2*180,320,180,x,y,w,w*.4)}
 g.restore()}
// phép kiểm: dựng nhiều bản đồ, mọi đàn, boss, vật phẩm phải tới được
window.VEKIEM=(n=60)=>{const O={};for(const z in PAINT){let bad=0,mg=99,mi=99,d=0;for(let i=0;i<n;i++){const M=genMap(+z),D=pdist(M.g,M.px,M.py);mg=Math.min(mg,M.groups.length-1);mi=Math.min(mi,M.items.length);M.groups.forEach(q=>{if(!N4.some(([a,b])=>D[q.y+b]&&D[q.y+b][q.x+a]>=0))bad++;if(q.boss){foot(q,[q.x,q.y]).forEach(c=>{if(terr(M,...c))bad++});d=D[q.y][q.x]}});M.items.forEach(q=>{if(D[q.y][q.x]<0)bad++})}O[z]={loi:bad,danItNhat:mg,vatPham:mi,duongToiBoss:d}}return O};
