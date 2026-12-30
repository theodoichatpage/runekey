# Đọc cong-cu/goc.html (bản sao), vá, ghi ban-thu/index.html. Không đụng tới dự án gốc.
import re,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
k=open(D+'goc.html',encoding='utf-8').read()
def R(a,b,n=1):
    global k
    c=k.count(a)
    if c!=n: raise SystemExit('SAI SỐ LẦN %d: %s'%(c,a[:110]))
    k=k.replace(a,b)
def X(p,b,n=1):
    global k
    k,c=re.subn(p,lambda m:b,k,flags=re.S)
    if c!=n: raise SystemExit('SAI MẪU %d: %s'%(c,p[:110]))
# ---- 1. tách hẳn dữ liệu lưu ----
k,c=re.subn(r'\bkp_(slots|cur|ts|ui|iso|mute|t)\b',r'kptest_\1',k);print('khóa lưu đổi tên:',c)
k=re.sub(r"(localStorage(?:\.|\.getItem\('|\.removeItem\('))kiemphim\b",r'\1kptest_old',k)
R(r"if(/^(localhost|127\.0\.0\.1)$/.test(location.hostname))try{const q=new XMLHttpRequest()","if(false)try{const q=new XMLHttpRequest()")
# ---- 2. phép chiếu và chỗ đứng ----
i=k.index('// góc máy: làng giữ như cũ');j=k.index('CAM.HQ=[];CAM.MP={};',i)
k=k[:i]+open(D+'chieu.js',encoding='utf-8').read()+k[j:]
i=k.index('// chỗ đứng của từng con trong đàn');j=k.index('// hình một màu của quái',i);k=k[:i]+k[j:]
R("[D0,f,hor,Hc]=camP(bt,W,H);hitQ(now);","{S:CS,cyS}=camP(bt,W,H),D0=12;hitQ(now);")
R("const W=CV.width,H=CV.height,[D0,f,hor,Hc]=camP(view=='battle',W,H),s=(Y-hor)/Hc;if(s<=0)return;const d=f/s,x=Math.floor(CAM.x+(X-W/2)/s),y=Math.floor(CAM.y+D0-d);","const[ix,iy]=camInv(X,Y,view=='battle',CV.width,CV.height),x=Math.floor(ix),y=Math.floor(iy);")
# máy: vùng chết khi đi, khung chung khi đánh, boss lùi xa
X(r"const kk=1-Math\.exp\(-dt\*7\),eng=.*?CAM\.y\+=\(CAM\.hy\+fy_-CAM\.y\)\*k2;","""const kk=1-Math.exp(-dt*7),eng=bt&&B.m&&B.g>=0?sc.ents.find(e=>e.en):null;CAM.zm=(CAM.zm||1)+((eng&&B.m.boss?.86:1)-(CAM.zm||1))*(1-Math.exp(-dt*1.6));
 if(eng){const k2=1-Math.exp(-dt*2.4);const Sq=slotOf(eng.q,eng.q.n-1)||[eng.x-.5,eng.y-.5],wx=(B.map.px+Sq[0]+1)/2,wy=(B.map.py+Sq[1]+1)/2,F=CAM.fr;if(!F||F.g!==eng.q||Math.abs(F.x-wx)>.8||Math.abs(F.y-wy)>.8)CAM.fr={g:eng.q,x:wx,y:wy};CAM.x+=(CAM.fr.x-CAM.x)*k2;CAM.y+=(CAM.fr.y-CAM.y)*k2}
 else{const k2=1-Math.exp(-dt*7),dz=(d,z)=>d>z?d-z:d<-z?d+z:0;CAM.x+=dz(CAM.hx-CAM.x,.35)*k2;CAM.y+=dz(CAM.hy-CAM.y,.25)*k2}""")
R("const cx=CAM.x,cy=CAM.y;g.setTransform","const ha_=W/2/CS,up_=cyS/CS/ISO_S,dn_=(H-cyS)/CS/ISO_S,vl=sc.id=='village',cx=CAM.vx=camClamp(CAM.x,sc.W,ha_,ha_,CAM.cm=(CAM.cm??1.5)+((bt&&eng?6:1.5)-(CAM.cm??1.5))*(1-Math.exp(-dt*2.4))),cy=CAM.vy=Math.max(up_-(vl?4:2.5),Math.min(sc.H-dn_+(bt?3.6:1.2),CAM.y));g.setTransform")
R("const sh=now<CAM.shake?(Math.random()-.5)*10*rt:0;","const sh=now<CAM.shake&&!REDM()?(Math.random()-.5)*4*rt:0;")
i=k.index(" const DM=22,y0=Math.round(hor+Hc*f/DM)");j=k.index(" // gom vật thể rồi vẽ từ xa đến gần",i)
k=k[:i]+""" const DM=30,y0=0,proj=(wx,wy)=>({d:D0+cy-wy,s:CS,x:W/2+(wx-cx)*CS,y:cyS+(wy-cy)*CS*ISO_S});
 // mặt đất nhìn từ trên xuống, cùng hệ tọa độ với ô đi lại
 g.fillStyle=FLOOR[sc.z];g.fillRect(-20,-20,W+40,H+40);
 if(sc.tex){const T=sc.tex,sx=(cx-ha_+PAD)*TP,sy=(cy-up_+PAD)*TP,sw=W/CS*TP,shh=H/CS/ISO_S*TP,zx=W/sw,zy=H/shh,x1=Math.max(0,sx),y1=Math.max(0,sy),x2=Math.min(T.width,sx+sw),y2=Math.min(T.height,sy+shh);g.imageSmoothingEnabled=true;if(x2>x1&&y2>y1)g.drawImage(T,x1,y1,x2-x1,y2-y1,(x1-sx)*zx,(y1-sy)*zy,(x2-x1)*zx,(y2-y1)*zy)}
"""+k[j:]
X(r"const L=\[\];const yT=Math\.floor\(cy\+D0-DM\).*?sc\.ents\.forEach\(e=>L\.push\(e\)\);","""const L=[];const yT=Math.floor(cy-up_)-1,yB=Math.floor(cy+dn_)+4;for(let y=yT;y<=yB;y++)for(let x=Math.floor(cx-ha_-1.6);x<=cx+ha_+1.6;x++){if(y<-9||x<-14||x>sc.W+13||y>sc.H+3)continue;const o=sc.solid(x,y);if(o){if(y>=sc.H&&o[1]>1.2)continue;const j=hsh(x+7,y+21);L.push({i:im(o[0]),h:o[1]*(bt&&o[1]>2?.82:1),x:x+.5+((j%9)-4)/40,y:y+.62+((j>>>3)%7-3)/60,t:'ob',k:x+','+y})}else if(x>=0&&y>=0&&x<sc.W&&y<sc.H){const q=sc.deco(x,y);if(q&&!sc.path.some(p=>p[0]==x&&p[1]==y)){const j=hsh(x+31,y+5);L.push({i:im(q[0]),h:q[1]*(.85+(j>>>6)%5*.07),x:x+.5+((j%9)-4)/11,y:y+.4+((j>>>3)%7-3)/11,t:'deco'})}}}
 sc.ents.forEach(e=>L.push(e));""")
X(r"if\(MEL\(S\.cls\)&&bt\)\{const o=CAM\.mo=.*?CAM\.flip=eng\.x<he\.x\}L\.push\(he\);","""L.push(he);const PTS=[],TEL=CAM.tel=[];L.forEach(e=>{if(e.t=='hero'||e.t=='mon'||e.t=='npc'&&e.i||e.t=='item'){const p=proj(e.x,e.y);if(p.x>-CS&&p.x<W+CS&&p.y>-CS&&p.y<H+CS)PTS.push([p.x,p.y,e.h*CS,e.t=='hero'||e.en])}});const PMP=CAM.MP;if(bt)CAM.MP={};""")
i=k.index("  if(e.t=='prop'&&p.d<3.4)continue;");j=k.index("  if(e.t=='live'){if(p.d<3)continue;",i)
k=k[:i]+"""  if(e.t=='deco')al*=fadeTo('d'+e.x+','+e.y,eng&&Math.abs(e.x-eng.x)<1.2&&Math.abs(e.y-eng.y)<.9?0:1,dt);if((e.t=='ob'||e.t=='prop')&&h>s*.6){const hid=PTS.some(q=>q[1]<Y-2&&Y-h*.92<q[1]-q[2]*.12&&Math.abs(X-q[0])<w*.4+s*(q[3]?.3:.16));al*=fadeTo(sc.id+(e.k||e.f+e.x),hid?(vl?.6:.28):1,dt)}
"""+k[j:]
X(r"  // Cuồng chiến áp sát quái đang đánh.*?flip=X>q\.x\}\}\}\n","")
R("if(MEL(S.cls)&&bt){}else if(ac.go>0&&eng){const q=proj(eng.x,eng.y),v=ac.go*(now-(CAM.cast||-9e9)<(ADUR[CAM.ck]||900)?1:.45);X+=(q.x-dr*q.s*.5-X)*v;Y+=(q.y+2-Y)*v}else X+=dr*s*ac.go*.9;","X+=dr*s*.16*Math.max(-.6,Math.min(1,ac.go));")
R("X+=(A0.x-X)*Math.sin(l*3.14)*.72;Y+=(A0.y+A0.h*.42-Y)*Math.sin(l*3.14)*.72","X+=Math.sign(A0.x-X)*Math.sin(l*3.14)*s*.22;sqx*=1+.06*Math.sin(l*3.14)")
R("X+=(A0.x-X)*v*.68;Y+=(A0.y+A0.h*.42-Y)*v*.68","X+=Math.sign(A0.x-X)*v*s*.2")
R("return[d*s*.85*p*Math.min(1,k),0,","return[d*s*.32*Math.min(1.1,p)*Math.min(1,k),0,")
# bay lơ lửng: bóng dưới đất nhỏ và mờ hơn
R("  // bóng đổ\n  if(img&&e.t!='deco'){","  // bóng đổ\n  const GY=Y,GX=X,fly=e.t=='mon'&&FLYM.has(e.q.t[0]);if(eng&&e.t=='mon'&&e.q!==eng.q){}else if(fly)softShade(g,X,Y,w*.24,Math.max(3,s*.07),0,al*.2);else if(img&&e.t!='deco'){")
R("  e.rx=e.ry=0;if(e.t=='mon'){","  if(fly)Y-=s*.3;if(e.t=='hero'||e.t=='mon')TEL.push({t:e.t,q:e.q,ci:e.ci??null,ix:e.ix,dy:e.dy,en:!!e.en,x:e.x,y:e.y,px:GX,py:GY,w,h,i:TEL.length});\n  e.rx=e.ry=0;if(e.t=='mon'){")
R("if(!e.dy)g.globalAlpha=.55+.25*Math.sin(now/160);else g.globalAlpha=0;g.strokeStyle='#ff5a3c';g.lineWidth=2.5*rt;g.beginPath();g.ellipse(X,Y,w*.44,s*.17,0,0,7);g.stroke()","if(!e.dy)targetRing(g,GX,GY,Math.max(s*.42,w*.46),rt,now)")
R("if(e.t=='mon'&&e.ci!=null){const bw=s*.42,by=Y-h*sqy-7*rt;g.globalAlpha=al;g.fillStyle='#2a140c';g.fillRect(X-bw/2-rt,by-rt,bw+2*rt,5*rt);g.fillStyle='#e8402f';g.fillRect(X-bw/2,by,bw*e.pb,3*rt)}","if(e.t=='hero')CAM.telX=X-GX")
R("g.translate(-w/2,h*.025-hh);g.scale(w/img.width,hh/img.height);heroPose(g,img,now,wd,CAM.idt)}else","g.translate(-w/2,h*.025-hh);g.scale(w/img.width,hh/img.height);WFOLD=1;try{heroPose(g,img,now,wd,CAM.idt)}finally{WFOLD=0}}else")
R("g.scale(w/img.width,hh/img.height);heroPose(g,img,now,wd,CAM.idt);g.restore()};","g.scale(w/img.width,hh/img.height);WFOLD=1;try{heroPose(g,img,now,wd,CAM.idt)}finally{WFOLD=0}g.restore()};")
R("function wingDraw(g,L,now){const s=L.back,W=s.width,H=s.height;if(!(L.wr>=3)){","function wingDraw(g,L,now){const s=L.back,W=s.width,H=s.height;if(WFOLD){const o=WOPEN();g.translate(0,H*.3*(1-o));g.scale(.36+.64*o,.58+.42*o);if(o<.35){g.drawImage(s,-L.bx,0);return}}if(!(L.wr>=3)){")
R("function wpHalo(g,L,u,now){if(u<5)return;","function wpHalo(g,L,u,now){if(u<5)return;if(WFOLD)u=Math.min(u,8);")
R(" // số sát thương\n"," // số sát thương: chữ không rung theo màn hình\n g.setTransform(1,0,0,1,0,0);\n")
R("bt&&eng&&e.q===eng.q&&CAM.re&&B","bt&&eng&&e.q===eng.q&&CAM.re&&B")
# ---- 3. đàn quái và mục tiêu ----
R("const P=packPos(q,c,n,en),w=performance.now()/2600+c*2+(q.hx??q.x),mv=en?0:Math.sin(w)*.14;","if(!mn&&c<q.n&&!memVis(q,c))continue;const P=packPos(q,c,n,en),mv=0;if(!P)continue;const pa=P.b?Math.min(1,(performance.now()-P.b)/380):1;")
R("function blocked(x,y){const M=B.map;return x<0||y<0||x>=M.W||y>=M.H||M.g[y][x]||M.groups.some(q=>q.n>0&&q.x==x&&q.y==y)}","function blocked(x,y){const M=B.map;return terr(M,x,y)||!!occBy(M,x,y,null)}")
R("if(B.m&&!adj(M.groups[B.g],3)){M.groups[B.g].cur=B.m;B.m=null;B.g=-1;log('🏃 Rút lui khỏi trận.')}","if(B.m){const q=M.groups[B.g];if(Math.max(Math.abs(nx-q.ax),Math.abs(ny-q.ay))>3){q.cur=B.m;B.m=null;B.g=-1;log('🏃 Rút lui khỏi trận.')}else if(slotOf(q,q.n-1)[1]!=ny||Math.abs(slotOf(q,q.n-1)[0]-nx)>fightD(q)+1||visIdx(q).some(i=>{const c=slotOf(q,i);return c&&c[0]==nx&&c[1]==ny}))placeFight(M,q)}")
R("const M=B.map,i=M.groups.findIndex(q=>q.n>0&&adj(q)&&!(q.boss&&!bossUp(M)));","const M=B.map,FL=foes(M);let i=-1;for(const f of FL){const q=M.groups[f.i];if(f.j!=q.n-1)setMain(q,f.j);if(placeFight(M,q)){i=f.i;break}}")
R(" stopWalk();B.g=i;if(q.cur)"," stopWalk();B.g=i;q.ax=M.px;q.ay=M.py;B.mq=[];q.wq=[];if(q.cur)")
R("const G=B.map.groups[B.g];G.n-=1+ex;","const G=B.map.groups[B.g];G.n-=1+ex;promo(G);")
R("nb=G?G.n-1:0,C=BMC[k]","nb=G?Math.min(VISN,G.n-1):0,C=BMC[k]")
R("nb=G?G.n-1:0,T=[null","nb=G?Math.min(VISN,G.n-1):0,T=[null")
R("if(G)for(let i=0;i<G.n-1;i++)splash","if(G)for(let i=0;i<Math.min(VISN,G.n-1);i++)splash")
R("Q=G.wq||(G.wq=[]),N=G.n-1;","Q=G.wq||(G.wq=[]),N=Math.min(VISN,G.n-1);")
R("nr=sh(id.filter(i=>i<3)),fr=sh(id.filter(i=>i>2)),k=Math.min(N,","nr=sh(id.filter(i=>nrM(G,i))),fr=sh(id.filter(i=>!nrM(G,i))),k=Math.min(id.length,")
R("near=q.mi<3;let K=K0;","near=nrM(G,q.mi);let K=K0;")
# đàn cách nhau rõ, tổng số quái giữ nguyên (con dự bị vào sau)
R("while(j>0&&groups.some(q=>Math.abs(q.x-free[j][0])<3&&Math.abs(q.y-free[j][1])<2))j--;const [x,y]","while(j>=0&&groups.some(q=>Math.abs(q.x-free[j][0])<6&&Math.abs(q.y-free[j][1])<4))j--;if(j<0){const want=gn/groups.length;groups.forEach(q=>{const n=Math.round(q.n*Math.min(2,want));while(q.ts.length<n)q.ts.push(q.t);q.n=n});break}const [x,y]")
R("ph:(q.hx??q.x)+2+c*1.7,q,","ph:(q.hx??q.x)+2+c*1.7,ix:c,pa,q,")
R("ph:(q.hx??q.x)*1.7+(q.hy??q.y),q,","ph:(q.hx??q.x)*1.7+(q.hy??q.y),ix:c,pa,q,")
# làng: nhà gọn lại, cổng dịch chuyển / Elara / giếng không bị nhà và bảng che
R("'TXX...p...XXT','TF.P..p..E.FT'","'TXXP..p..EXXT'.replace('EXX','E.X'),'TF....p....FT'")
R("'TF.W..p....FT'","'T.W.F.p....FT'")
R("VPROPS.forEach(p=>s.base.push({f:p[0],h:p[1],","VPROPS.forEach(p=>s.base.push({f:p[0],h:p[1]>2.6&&p[0]!='c_gate2.webp'?p[1]*.78:p[1],")
R("const L=Math.min(h*.62,s*1.5);softShade(g,X+L*.44,Y+L*.13,L*.62,","const L=Math.min(h*.42,s*.8);softShade(g,X+L*.4,Y+L*.13,L*.62,")
R("if(blocked(tx,ty)){D8.forEach(([dx,dy])=>{if(!blocked(tx+dx,ty+dy))goal.add((tx+dx)+','+(ty+dy))})}","if(blocked(tx,ty)){const oq=occBy(M,tx,ty,null);(oq&&!oq.boss?visIdx(oq).map(i=>memCell(oq,i)).filter(Boolean):[[tx,ty]]).forEach(([ax,ay])=>D8.forEach(([dx,dy])=>{if(!blocked(ax+dx*(oq&&oq.boss?2:1),ay+dy*(oq&&oq.boss?2:1)))goal.add((ax+dx*(oq&&oq.boss?2:1))+','+(ay+dy*(oq&&oq.boss?2:1)))}))}")
# ---- 4. màu cảnh dịu hơn nhân vật ----
R("x.drawImage(im('c_bridge.webp'),X(b[0]+1)-w/2,X(b[1]+.5)-h/2,w,h)});\n return c}","x.drawImage(im('c_bridge.webp'),X(b[0]+1)-w/2,X(b[1]+.5)-h/2,w,h)});\n x.globalCompositeOperation='saturation';x.globalAlpha=.24;x.fillStyle='#808080';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='source-over';x.globalAlpha=.12;x.fillStyle=GTINT[sc.z]||'#253e37';x.fillRect(0,0,c.width,c.height);x.globalAlpha=1;return c}")
# làng: hàng rào nam là bụi thấp để không che đường
R("if(c=='T'){if(y<1&&x>3&&x<9)return null;","if(c=='T'){if(y>11&&x==6)return null;if(y>11)return hsh(x+3,y+8)%3?['c_bushfl.webp',.9]:['c_bush.webp',.8];if(y<1&&x>3&&x<9)return null;")
R("g.globalAlpha=a*1.25;g.fillStyle=q;","g.globalAlpha=a*.6;g.fillStyle=q;")
# đang đánh: các đàn khác lùi về nền
R("if(eng&&e.q!==eng.q&&p.d<proj(CAM.hx,CAM.hy).d-.25){al*=.12;e.nl=1}else e.nl=0;","if(e.pa!=null)al*=e.pa;if(eng&&e.q!==eng.q){al*=.62;e.nl=1}else e.nl=0;")
# chữ nhặt đồ không chui vào khung máu
R("if(!o)return;if(q.x==null){","if(!o)return;const TY=y=>Math.max(y,(innerHeight>=900?128:104)*rt);if(q.x==null){")
k=k.replace("q.y-t*(q.r||50)*rt","TY(q.y-t*(q.r||50)*rt)")
# ==== VÒNG 2: luật gõ ====
R("if(e.repeat&&!PKT&&tyNext(B.T).k!=e.key.toLowerCase())return;const xn","if(e.repeat)return;const xn")
R("if(e.key.length!=1||e.ctrlKey||e.altKey)return;e.preventDefault();if(B.T.done)return;","if(e.key.length!=1||e.ctrlKey||e.altKey)return;e.preventDefault();if(e.repeat||B.T.done)return;")
X(r" if\(B\.T\.done\|\|B\.T\.start>\(B\.ts\|\|0\)\)\{if\(!B\.tb\)cbHit\(\);wordHeal\(!B\.tb\);B\.tb=0;B\.ts=B\.T\.start\}\n if\(!B\.m\.boss&&lvGap.*?autoCast\(\);upd\(\)\}\);",""" B.pw=(B.pw||0)+r.gain;B.kk=(B.kk||0)+r.gain;addMp(hs(B.act).maxmp*.055/(WPM[B.z]*5/60)*r.gain);
 if(B.T.done||B.T.start>(B.ts||0)){const cl=!B.tb;if(cl)cbHit();wordHeal(cl);B.tb=0;B.ts=B.T.start;const dn=B.T.done;unitDone(cl&&(!dn||B.clean),dn);if(dn)newWord()}upd()});""")
R("B.bank=(B.bank||0)+r.gain;B.kt=B.tk;","B.pw=(B.pw||0)+r.gain;B.kk=(B.kk||0)+r.gain;B.kt=B.tk;")
R("B.tb=0;B.ts=B.T.start}\n if(B.T.done){const G","unitDone(!B.tb,B.T.done);B.tb=0;B.ts=B.T.start}\n if(B.T.done){const G")
R("B.skip=0;B.bank=0;save()","B.skip=0;B.bank=0;B.kk=0;B.dot=null;save()")
R("d=bossCut(m,d);if(m.sh>0)","d=bossCut(m,d);if((!m.u||(B.kk||0)<unitMin())&&d>=m.hp)d=Math.max(0,Math.ceil(m.hp)-1);if(m.sh>0)")
R("d=A.f(k,r,atk);hitImp","d=A.f(k,r,atk)*(B.m.boss?1:SKF);hitImp")
R("const n=B.cb||0;B.cb=0;if(n>=3)camText(UI=='en'?'Streak lost':'Đứt chuỗi'","const n=B.cb||0;B.cb=n>>1;if(n>=4)camText((UI=='en'?'Streak ':'Chuỗi còn ')+B.cb")
R("hp=Math.round(dps*T*(boss?.8:.7)*(boss?(les?(B.z?4.5:2.2):B.z>13?7:2.6):MSM.has(m0[0])?.7:B.z>13?1.6:1.1))","hp=Math.round(boss?dps*T*.8*(les?(B.z?4.5:2.2):B.z>13?7:2.6):refAtk(lv,B.z)*KTG(B.z)*(el?1.8:1)*(MSM.has(m0[0])?1:1.35)*Math.pow(ad,ad<1?1:.6))")
R("w.ms+=Math.min(3000,kn-B.kt)","w.ms+=Math.min(2000,kn-B.kt)")
# quái chỉ ra đòn khi đã tới chỗ, hình ra đòn chạy trước, máu trừ lúc chạm
R("if(DLG||MENU||B.freeze>now){m.t0+=50;m.bt0+=50;","if(DLG||MENU||B.freeze>now||!RDY()||!canHit(B.map.groups[B.g],B.map.groups[B.g].n-1)){m.t0+=50;m.bt0+=50;m.pre=null;")
R("if(!Q.some" ,"if(!Q.some",0)
R("id=[...Array(N).keys()],","id=[...Array(N).keys()].filter(i=>canHit(G,i)),")
R("if(m.boss||!G||G.n<2||DLG||MENU||B.freeze>now)return null;","if(m.boss||!G||G.n<2||DLG||MENU||B.freeze>now||!RDY())return null;")
R("if(q.mi>=G.n-1){q.x=1;continue}","if(q.mi>=G.n-1||!canHit(G,q.mi)){q.x=1;continue}")
R("const MATEW=","const nrM=(G,i)=>{const c=memCell(G,i);return!!c&&CHB(c[0],c[1],B.map.px,B.map.py)<=2};const MATEW=")
R(" if(p>=1||mt){let mf=1;"," {const K=MSK[m.name.replace('Tinh Anh ','')]||['hit'],L=K[0]=='proj'?500:MFAR[K[0]]?330:220;if(!m.pre&&now-m.t0>=iv-L){B.an=(B.an||0)+1;const sp=!m.boss&&B.an%3==0;m.pre={t:now,L,sp,hx:monAtk(m,null,false,now,Gq,sp)}}}\n if(m.pre&&p>=1&&now-m.pre.t<m.pre.L-30&&!mt)return;if(p>=1&&!mt&&(!m.pre||!RDY()))return;if(p>=1||mt){let mf=1;const pr=m.pre;if(!mt)m.pre=null;")
R("if(!mt)B.an=(B.an||0)+1;const sp=mt?wv.sp:!m.boss&&B.an%3==0,hx=mt?wv.hx:monAtk(m,null,false,now,Gq,sp),","const sp=mt?wv.sp:pr&&pr.sp,hx=mt?wv.hx:pr?pr.hx:'x',")
R("else{m.t0=now;CAM.ml=now}","else{m.t0=now;if(!MFAR[(MSK[m.name.replace('Tinh Anh ','')]||['hit'])[0]])CAM.ml=now-160}")
# quái đuổi theo: đặt ô đích, thân đi bộ tới
R("if(q.n<=0||q.hx==null||now-(q.m0||0)<AG.gap)return;","if(q.n<=0||q.hx==null||now-(q.m0||0)<AG.gap||!MRDY(q,q.n-1))return;")
R("q.ox=q.x;q.oy=q.y;q.m0=now;[q.x,q.y]=p}\n","[q.tx,q.ty]=p;q.m0=now}\n")
R("if(p){q.ox=q.x;q.oy=q.y;q.m0=now;[q.x,q.y]=p}","if(p){[q.tx,q.ty]=p;q.m0=now}")
X(r"function agPos\(q\)\{.*?\}\n","")
R("M.px=nx;M.py=ny;reveal(M);","M.ox=M.px;M.oy=M.py;M.pt=performance.now();M.px=nx;M.py=ny;reveal(M);")
# boss: khoảng trống đủ 6 ô, lùi khỏi mép bản đồ
R("bx=W-2,by=MY;","bx=W-5,by=MY;")
R("g[by][bx]=0;\n","for(let y=by-2;y<=by+1;y++)for(let x=bx-5;x<=bx+2;x++)if(g[y][x]!=2)g[y][x]=0;\n")
R("const f=free.pop();if(f)items.push","let f=free.pop();while(f&&Math.abs(f[0]-bx)<4&&Math.abs(f[1]-by)<4)f=free.pop();if(f)items.push")
R("const [x,y]=free.splice(j,1)[0],K=zz.mons.length","const [x,y]=free.splice(j,1)[0];if(Math.abs(x-bx)<6&&Math.abs(y-by)<4)continue;const K=zz.mons.length")
# ==== VÒNG 2: cảnh ====
R("'T.W.F.p....FT','TTTTTTTTTTTTT']","'T.W.F.p....FT','TTTTTTGTTTTTT']")
R("if(c=='G'){vStop();V.py=ny+1;","if(c=='G'){vStop();V.py=ny+(ny?-1:1);")
R("z&&Math.random()<.05?1:0","z&&Math.random()<.034?1:0");R("c<(z?W*H/40:0)","c<(z?W*H/(z<5?46:58):0)")
R("(hsh(x+40,y+40)%3?obAt(z,x,y):null)","((z==11||z==14?hsh(x+40,y+40)%5<2:hsh(x+40,y+40)%2)?obAt(z,x,y):null)")
R("x.fillRect(0,0,c.width,c.height);x.globalAlpha=1;return c}","x.fillRect(0,0,c.width,c.height);x.globalAlpha=1;{const V={11:['multiply','#bccad9',1],15:['multiply','#bccad9',1],14:['source-over','#2c2529',.34],16:['source-over','#2c2529',.2]}[sc.z];if(V){x.globalCompositeOperation=V[0];x.globalAlpha=V[2];x.fillStyle=V[1];x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='source-over';x.globalAlpha=sc.z==14?.2:.12;x.fillStyle=sc.z==14?'#b9aa98':'#5f7488';(sc.path||[]).forEach(p=>x.fillRect(X(p[0]),X(p[1]),TP,TP));x.globalAlpha=1}}return c}")
R("lab:dy?null:`Lv","lab:dy||en?null:`Lv")
R("if(e.lab&&!e.nl&&","if(e.lab&&!e.nl&&!(sc.id=='village'&&Math.hypot(e.x-CAM.hx,(e.y-CAM.hy))>2.3)&&")
R("CAM.loot.push({t:n+(bs?Math","const LX=x+Math.cos(A)*r;let LY=y+Math.sin(A)*r*.8;if(!bs&&Math.abs(LX-x)<1&&LY-y<.6)LY=y+.62+Math.random()*.25;CAM.loot.push({t:n+(bs?Math")
R("X:x+Math.cos(A)*r,Y:y+Math.sin(A)*r*.8,","X:LX,Y:LY,")
R("if(!okI(i)||al<=0)return;const C=i.naturalWidth/6,n=MA[k];","if(!okI(i)||al<=0)return;if(view=='battle'&&CAM.s)h=Math.min(h,CAM.s*({jaws:.34,sting:.24,claw:.42,slash:.45}[k]||.5)*(B&&B.m&&B.m.boss?1.5:1));const C=i.naturalWidth/6,n=MA[k];")
R(",sh=c=>c==' '?'␣':c;return[...T.w].map((c,i)=>{",";return[...T.w].map((c,i)=>{const sh=c=>c==' '&&i==nx.i?'␣':c;")
R("return`<div class=skbar><div class=skrow>","return`<div class=skbar><small class=skc>${UI=='en'?'Auto-cast on each word':'Xong từ: tự ra chiêu'}</small><div class=skrow>")
# ---- 5. khung gõ, giao diện trận ----
X(r"\{const w=\$\('#word'\),f=\$\('#bf'\);if\(w&&f\)\{.*?'important'\)\}\}","")
R("${n==3?'big':''}","")
R("<b>${clsName(B.act)}</b> ra đòn (${st.atk}/phím)${B.rage?' · 🔥x2 còn '+B.rage+' từ':''} · Phím tiếp:","${B.rage?'🔥x2 còn '+B.rage+' từ · ':''}<span class=fgh>Phím tiếp:")
R("${FNAME[FINGER[nx]]||''}</span>`;","${FNAME[FINGER[nx]]||''}</span></span>`;")
R("[MUTE?'Bật tiếng':'Tắt tiếng'","[REDM()?'Hiệu ứng rung: tắt':'Hiệu ứng rung: bật',()=>{localStorage.kptest_redm=REDM()?'0':'1';drawMenu()}],[MUTE?'Bật tiếng':'Tắt tiếng'")
k=k.replace('kp_redm','kptest_redm')
i=k.rindex('</style>');k=k[:i]+open(D+'khung.css',encoding='utf-8').read()+k[i:]
i=k.rindex('</script>');k=k[:i]+open(D+'phu.js',encoding='utf-8').read()+k[i:]
def ve(k):
    """bản có bản đồ vẽ sẵn (canhve.js): nền tranh, bóng mây, nắng, cỏ rẽ"""
    def r(a,b):
        nonlocal k
        assert k.count(a)==1,(k.count(a),a[:90]);k=k.replace(a,b)
    r("if(!sc.tex&&okI(im('g_'","if(sc.paint){if(!sc.tex&&paintReady(sc))sc.tex=1}else if(!sc.tex&&okI(im('g_'")
    r("sc.tex=groundTex(sc);CAM.texOf=sc}","sc.tex=groundTex(sc);CAM.texOf=sc}")
    r("if(sc.tex){const T=sc.tex,","if(sc.paint){if(sc.tex)paintGround(g,sc,W,H,proj)}else if(sc.tex){const T=sc.tex,")
    r("cx=CAM.vx=camClamp(CAM.x,sc.W,ha_,ha_,","cx=CAM.vx=(sc.paint?paintClamp:camClamp)(CAM.x,sc.W,ha_,ha_,")
    r("cy=CAM.vy=Math.max(up_-(vl?4:2.5),","cy=CAM.vy=sc.paint?paintClamp(CAM.y,sc.H,up_,dn_):Math.max(up_-(vl?4:2.5),")
    r("L.sort((a,b)=>a.y-b.y);CAM.rects=[]","if(sc.paint&&sc.tuft&&sc.tex){tuftStep(sc,dt,now,L);for(const p of sc.tuft)if(Math.abs(p.x-cx)<ha_+1)L.push({t:'tuft',x:p.x,y:p.y,p,h:p.h})}L.sort((a,b)=>a.y-b.y);CAM.rects=[]")
    r("let s=p.s,X=p.x,Y=p.y,img=e.i,","if(e.t=='tuft'){tuftDraw(g,e.p,p.x,p.y,p.s,now);continue}let s=p.s,X=p.x,Y=p.y,img=e.i,")
    r("\n wxStep(sc,now,dt);","\n if(sc.paint&&sc.tex)paintLight(g,sc,W,H,now,cx,cy,CS);wxStep(sc,now,dt);")
    j=open(D+'canhve.js',encoding='utf-8').read().replace('/*LUOI*/{}',open(D+'../ban-thu/canh-ve/luoi.json').read())
    i=k.rindex('</script>');return k[:i]+j+k[i:]
R("<title>","<title>[BẢN THỬ VÒNG 2] ")
assert 'kp_slots' not in k and 'kp_cur' not in k
open(D+'../ban-thu/index.html','w',encoding='utf-8').write(k)
VE='--ve' in __import__('sys').argv
if VE:k=ve(k)
t=k.replace('<head>',"<head><script>window.ERR=[];addEventListener('error',e=>{if(e.message)ERR.push(e.message+'@'+e.lineno)});addEventListener('unhandledrejection',e=>ERR.push('P:'+(e.reason&&e.reason.message)))</script>",1)
assert t!=k
i=t.rindex('</script>');t=t[:i]+open(D+'kiemtra.js',encoding='utf-8').read()+t[i:]
open(D+('../ban-thu/_kiem-tra-ve.html' if VE else '../ban-thu/_kiem-tra.html'),'w',encoding='utf-8').write(t)
s=max(re.findall(r'<script>(.*?)</script>',t,re.S),key=len);open(D+'_kt.js','w',encoding='utf-8').write(s)

if VE:open(D+'../ban-thu/canh-ve.html','w',encoding='utf-8').write(k)
# ---- bản ghép cho Codex: V2 mới nhất + lớp giao diện và học viện của Codex (tệp của Codex, Claude không sửa) ----
c=k
if not VE and os.path.exists(D+'../ban-thu/codex-art.css'):
    a='</style></head>';assert c.count(a)==1
    c=c.replace(a,'</style><link rel="stylesheet" href="codex-art.css">\n<link rel="stylesheet" href="codex-typing-guide.css">\n<script src="codex-typing-guide.js"></script>\n</head>')
    a="['Thi đố phím (thưởng xu)',()=>quiz(()=>{})]";assert c.count(a)==1
    c=c.replace(a,"['Luyện 10 ngón',()=>say([[...TEACH,'Chọn bài để học hoặc luyện lại. Không giới hạn thời gian.',[...Array.from({length:Math.min(7,S.unlocked)},(_,z)=>[ZONES[z].n,()=>window.RKTypingGuide?.practice(S,z,talkTeacher)]),['Quay lại',talkTeacher]]]])],"+a)
    import re as _r
    a="Vào quán nghỉ ngơi đã.']]);";i=c.index("function pickZone(z){");j=c.index(a,i)+len(a)
    c=c[:j]+"\n if(window.RKTypingGuide?.gate(S,z,()=>pickZone(z)))return;"+c[j:]
    open(D+'../ban-thu/codex.html','w',encoding='utf-8').write(c);print('codex.html')
