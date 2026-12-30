# Nạp 18 vùng Blender của Codex: python -I realm-luat/nap-atlas.py <thư mục Atlas18>
# Ra thu/Atlas18/*.glb và realm-luat/atlas18.js. Chỉ đọc dữ liệu, không chạy atlas.py.
# Lưới: '.' đường, ',' đất đi được, '#' nước, vực hoặc vật cản (tính từ tam giác trong GLB).
import sys,os,re,json,struct,shutil,ast
from math import floor,ceil
A=os.path.abspath(sys.argv[1]);D=os.path.dirname(os.path.abspath(__file__));O=os.path.join(os.path.dirname(D),'thu','Atlas18');os.makedirs(O,exist_ok=True)
at=json.load(open(os.path.join(A,'atlas.json'),encoding='utf-8'))
s=open(os.path.join(A,'..','atlas.py'),encoding='utf-8-sig').read()
mau=[p.split() for p in ast.literal_eval(re.search(r"^palettes=(\[.*?\])\s*$",s,re.S|re.M).group(1))]
def glb(p):
    b=open(p,'rb').read();n=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+n]);g=28+n;R={}
    def doc(i,f,k):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];return struct.unpack_from('<%d%s'%(a['count']*k,f),b,g+v.get('byteOffset',0)+a.get('byteOffset',0))
    for q in j['nodes']:
        assert not any(k in q for k in('translation','rotation','scale','matrix')),q
        for r in j['meshes'][q['mesh']]['primitives']:
            P=doc(r['attributes']['POSITION'],'f',3);I=doc(r['indices'],{5123:'H',5125:'I'}[j['accessors'][r['indices']]['componentType']],1)
            R[q['name']]=[[P[3*k:3*k+3] for k in I[t:t+3]] for t in range(0,len(I),3)]
    return R
def o_phu(t):
    a,b,c=t;m=max(max(abs(p[i]-q[i]) for i in(0,2)) for p,q in((a,b),(b,c),(a,c)));n=max(1,ceil(m/.3));S=set()
    for i in range(n+1):
        for k in range(n+1-i):
            u,v=i/n,k/n;w=1-u-v;S.add((floor(a[0]*w+b[0]*u+c[0]*v),floor(a[2]*w+b[2]*u+c[2]*v)))
    return S
ra=[]
for z,a in enumerate(at):
    assert a['zone']==z and len(a['walkable'])==50
    R=glb(os.path.join(A,a['file']));shutil.copyfile(os.path.join(A,a['file']),os.path.join(O,a['file']));dat=set();can=set()
    for ten,T in R.items():
        for t in T:
            ys=[p[1] for p in t]
            if 'Terrain' in ten:
                if all(abs(y+.08)<.004 for y in ys):
                    x0,x1=min(p[0] for p in t),max(p[0] for p in t);z0,z1=min(p[2] for p in t),max(p[2] for p in t)
                    dat|={(x,y) for x in range(round(x0),round(x1)) for y in range(round(z0),round(z1))}
            elif max(ys)>.25 and min(ys)<1.5:can|=o_phu(t)
    W=a['walkable'];g=[['.' if W[y][x]=='.' else ',' if 0<x<89 and 0<y<49 and (x,y) in dat and (x,y) not in can else '#' for x in range(90)] for y in range(50)]
    q=[tuple(a['spawn'])];seen=set(q)
    for x,y in q:
        for p in((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if p not in seen and 0<=p[0]<90 and 0<=p[1]<50 and g[p[1]][p[0]]!='#':seen.add(p);q.append(p)
    assert tuple(a['boss']) in seen
    for y in range(50):
        for x in range(90):
            if g[y][x]==',' and (x,y) not in seen:g[y][x]='#'
    L=[''.join(r) for r in g];print(a['file'],a['title'],'đường',sum(r.count('.') for r in L),'đất',sum(r.count(',') for r in L),'vật cản đè đường',sum(W[y][x]=='.' for x,y in can if 0<=x<90 and 0<=y<50))
    ra.append(dict(z=z,ten=a['title'],file=a['file'],spawn=a['spawn'],boss=a['boss'],paths=a['paths'],mau=mau[z],luoi=L))
open(os.path.join(D,'atlas18.js'),'w',encoding='utf-8',newline='\n').write("/* Sinh bởi nap-atlas.py, đừng sửa tay */\nif(new URLSearchParams(location.search).get('canh')==='dawn')window.ATLAS18="+json.dumps(ra,ensure_ascii=False,separators=(',',':'))+';\n')
