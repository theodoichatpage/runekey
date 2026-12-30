# phần chỉ có ở Tháp canh 3D (chạy trong ghep.py)
miss.clear();D3=C
# 4 luật boss của V2 cho các vùng 2D cũ
for s in va.split('\n'):
    if s.startswith(('R("bx=W-2','R("g[by][bx]=0','R("const f=free.pop()','R("const [x,y]=free.splice(j,1)[0],K')):exec(s)
# vật lý theo ô: người và quái cùng dùng một luật vật cản
c=open(C+'chieu.js',encoding='utf-8').read()
c=c[c.index('/* ===== VÒNG 2: vật lý'):c.index('// cây che người hoặc quái thì mờ dần')]
def S(a,b):
    global c
    assert c.count(a)==1,(c.count(a),a);c=c.replace(a,b)
S("||!!M.g[y][x]}","||!!(M.region===0?TOWER.fieldBlocked(x,y,M):M.g[y][x])}")
S("const foot=(q,c)=>q.boss?","const foot=(q,c)=>q.boss&&!(B&&B.map&&B.map.region>0)?")
i=k.index('// chỗ đứng của từng con trong đàn');j=k.index('// hình một màu của quái',i);k=k[:i]+c+k[j:]
R("function blocked(x,y){const M=B.map;return x<0||y<0||x>=M.W||y>=M.H||(M.region===0?TOWER.fieldBlocked(x,y,M):M.g[y][x])||M.groups.some(q=>q.n>0&&q.x==x&&q.y==y)}","function blocked(x,y){const M=B.map;return terr(M,x,y)||!!occBy(M,x,y,null)}")
R("if(M.region!==0)stopWalk();B.g=i;","if(M.region!==0)stopWalk();B.g=i;q.ax=M.px;q.ay=M.py;B.mq=[];q.wq=[];")
# con nào chắn đường thì phải thấy con đó
R("if(!mn&&M.region!=null&&!en&&c>0)continue;","")
# dữ liệu lưu riêng, không chung với bản của Codex
k=k.replace('rk_exp_','rk_claude_')
# 19 cảnh của Codex: đổi cảnh theo vùng, thành thay làng
exec(open(D+'dung-canh.py',encoding='utf-8').read())
i=k.index('function camDraw0');j=k.index('\nfunction ',i+10);c=k[i:j]
c=c.replace("const wide=bt&&B.map.region!=null;","const wide=bt?B.map.region!=null:sc.id=='village';").replace("!wide||B.map.region!==0","!wide||bt&&B.map.region!==0").replace("wide&&B.map.region===0","wide&&(!bt||B.map.region===0)").replace("!Azure.root.visible&&!B.ko","!Azure.root.visible&&!B?.ko")
c=c.replace("L.push(he);L.sort((a,b)=>a.y-b.y);","L.push(he);if(wide&&RK.frame?.three)L.push(...OCC.list(L));L.sort((a,b)=>a.y-b.y);")
c=c.replace("const p=proj(e.x,e.y);if(wide&&(p.y<","if(e.t=='occ'){OCC.cut(g,e);continue}const p=proj(e.x,e.y);if(wide&&(p.y<")
c=c.replace("if(sc.id=='village'){SMOKE","if(sc.id=='village'&&!wide){SMOKE")
assert c.count('OCC.')==2;k=k[:i]+c+k[j:]
R("function genMap(z){","function genMap(z){CANH.use(z);")
R("function villageScene(){","function villageScene(){CANH.use(-1);")
R("view=='battle'&&B.map.region!=null&&RK.frame","(view=='village'||B.map.region!=null)&&RK.frame")
k=k.replace("view==='battle'&&B&&B.map&&B.map.region===0","(view==='village'||B&&B.map&&B.map.region===0)")
R("if(PK||!CV.isConnected","if(PK)TOWER.detach();if(PK||!CV.isConnected")
k,n=re.subn(r"const VMAP=\[.*?\];","const VMAP=THANH.dung();",k);assert n==1
R("VPROPS.forEach(p=>s.base","[].forEach(p=>s.base");R("VLIFE.forEach(p=>s.base","[].forEach(p=>s.base")
k=k.replace("V.px=6;V.py=10","V.px=18;V.py=20").replace("let V={px:6,py:10","let V={px:18,py:20").replace("'.png',h:1.18,","'.png',h:1.5,")
# không tự vào trận bằng nhân vật thử của Codex, để màn chọn nhân vật như cũ
i=k.index('let artCache;');j=k.index('</script>',i);k=k[:i]+k[j:]
R("s.base.push({f:'c_well.webp',h:1.38,","s.base.push({f:null,h:0,")# giếng 3D đã có trong cảnh
k=k.replace("Làng Khởi Đầu</div>","${EN2('Thành Bình Minh','Dawn Town')}</div>")
R("function enterRealm(){","function enterRealm(){return;")
for f in('atlas','props','field','test'):R('<script src="dawn/%s.js"></script>'%f,'')
k,n=re.subn(r'(<script src="(?:dawn|meadow)/terrain\.js"></script>)',r'<script src="canh.js"></script>\1',k);assert n==1,'không thấy terrain.js'

R('<script src="forest/models.js"></script>','<script src="forest/models.js"></script><script src="che-khuat.js"></script><script src="noi-canh.js"></script>')
R("<title>","<title>[Claude thử] ")
for m in miss:print('RIÊNG TRƯỢT',m)
assert not miss,'Realm đã đổi, xem các dòng RIÊNG TRƯỢT'
assert 'kp_slots' not in k
open(D+'ban-rieng.html','w',encoding='utf-8').write(k)
# bản kiểm: bắt lỗi + bộ thử của V2
t=k.replace('<head>',"<head><script>window.ERR=[];addEventListener('error',e=>{if(e.message)ERR.push(e.message+'@'+e.lineno)});addEventListener('unhandledrejection',e=>ERR.push('P:'+(e.reason&&e.reason.message)))</script>",1);assert t!=k
L_=[(m.start(),m.end()) for m in re.finditer('</script>',t)]
i=max((e for s,e in L_),default=0)
m=max(re.finditer(r'<script>(.*?)</script>',t,re.S),key=lambda m:len(m.group(1)));i=m.end(1)
t=t[:i]+'\n'+open(C+'kiemtra.js',encoding='utf-8').read().replace('const T=RKT()','const T=(CAM.tel||[])')+open(D+'thu-rieng.js',encoding='utf-8').read()+t[i:]
open(D+'_thu.html','w',encoding='utf-8').write(t)
m=max(re.findall(r'<script>(.*?)</script>',t,re.S),key=len);open(D+'_thu.js','w',encoding='utf-8').write(m)
# cảnh và phần che khuất V9.2 của Codex (đủ 19 cảnh) thay cho bản vừa sinh; muốn cập nhật thì thay tệp trong main92/
import shutil as _s
for f in('canh.js','che-khuat.js'):_s.copyfile(D+'main92/'+f,D+f)
