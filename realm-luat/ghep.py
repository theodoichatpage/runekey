# Dựng bản riêng của Claude từ thap-v7.html của Codex (chỉ đọc) + luật V2. Ghi ra realm-luat/ban-rieng.html
#   python ghep.py <thư mục Realm>
import re,os,sys
sys.stdout.reconfigure(encoding='utf-8')
D=os.path.dirname(os.path.abspath(__file__))+'/';C=D+'../cong-cu/'
REALM=sys.argv[1].rstrip('/\\');k=open(REALM+'/day.html',encoding='utf-8').read()
va=open(C+'va.py',encoding='utf-8').read()
lines=va[va.index('# ---- 2. phép chiếu'):va.index('def ve(k):')].split('\n')
# nhóm góc máy, nền đất, làng, cảnh 2D: V7 đã có cảnh 3D riêng nên không lấy
BO=['// góc máy: làng giữ như cũ','k=k[:i]+open(D+\'chieu.js\'','// chỗ đứng của từng con trong đàn','{S:CS,cyS}','camInv(X,Y,view',"X(r\"const kk=1-",'const cx=CAM.x,cy=CAM.y;g.setTransform','const DM=22,y0=','const yT=Math','PTS=[],TEL','p.d<3.4)continue','fadeTo(',"ac.go>0&&eng",'// bóng đổ\\n','e.rx=e.ry=0;if(e.t==',"ellipse(X,Y,w*.44",'const bw=s*.42,by=','WFOLD','CAM.setTransform',
 "TXX...p","TF.W..p","T.W.F.p","VPROPS","s*1.5);softShade","x.globalCompositeOperation='saturation'","if(c=='T')","a*1.25;g.fillStyle=q","al*=.12;e.nl=1","if(!o)return;if(q.x==null)","TY(q.y","if(c=='G')","obAt(z,x,y):null","Math.random()<.05?1:0","multiply","hypot(e.x-CAM.hx,(e.y","if(!okI(i)||al<=0)return;const C=","'khung.css'","'phu.js'","kp_redm","bt&&eng&&e.q===eng.q&&CAM.re&&B","lab:dy?null","// Cuồng chiến áp sát","REDM()","bx=W-2","g[by][bx]=0","const f=free.pop()","free.splice(j,1)[0],K"]
miss=[];done=0
def R(a,b,n=1):
    global k,done
    if n==0:return
    c=k.count(a)
    if c!=n:miss.append((c,a[:130]));return
    k=k.replace(a,b);done+=1
def X(p,b,n=1):
    global k,done
    m=re.findall(p,k,flags=re.S)
    if len(m)!=n:miss.append((len(m),'RE '+p[:130]));return
    k=re.sub(p,lambda m:b,k,flags=re.S);done+=1
# ghép lại các lệnh nhiều dòng trước khi lọc
src='\n'.join(lines);import ast
T=ast.parse(src);L=src.split('\n');bo=[]
for n in T.body:
    s='\n'.join(L[n.lineno-1:n.end_lineno]) if False else ast.get_source_segment(src,n)
    if isinstance(n,ast.Assign) or any(b in s for b in BO):bo.append(s[:90].replace('\n',' '));continue
    if isinstance(n,ast.Expr) and isinstance(n.value,ast.Call) and getattr(n.value.func,'id','') in('R','X'):exec(s)
    else:bo.append('?? '+s[:90])
print('luật V2 đã ghép:',done)
for m in miss:print('TRƯỢT',m)
if '-v' in sys.argv:print('\n'.join('BỎ '+b for b in bo))
exec(open(D+'ghep-rieng.py',encoding='utf-8').read())
