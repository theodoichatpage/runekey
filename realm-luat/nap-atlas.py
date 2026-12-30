# Nạp 18 vùng Blender của Codex: python -I realm-luat/nap-atlas.py <thư mục Realms>
# Ra thu/Atlas18/*.glb và realm-luat/atlas18.js. Chỉ đọc dữ liệu, không chạy atlas.py.
# Mô hình gốc 90x50; trong game phóng ngang gấp đôi nên lưới, đường, điểm vào và boss nhân đôi thành 180x100.
# Lưới: '.' đi được, '#' không. Giống explore.cjs của Codex.
import sys,os,re,json,shutil,ast
A=os.path.abspath(sys.argv[1]);D=os.path.dirname(os.path.abspath(__file__));O=os.path.join(os.path.dirname(D),'thu','Atlas18');os.makedirs(O,exist_ok=True)
at=json.load(open(os.path.join(A,'atlas.json'),encoding='utf-8'))
s=open(os.path.join(A,'..','atlas.py'),encoding='utf-8-sig').read()
mau=[p.split() for p in ast.literal_eval(re.search(r"^palettes=(\[.*?\])\s*$",s,re.S|re.M).group(1))]
gap=lambda p:[2*n+1 for n in p]
ra=[]
for z,a in enumerate(at):
    W=a['walkable'];assert a['zone']==z and len(W)==50 and all(len(r)==90 for r in W)
    shutil.copyfile(os.path.join(A,a['file']),os.path.join(O,a['file']))
    L=[''.join(c+c for c in r) for r in W for _ in(0,1)];q=[tuple(gap(a['spawn']))];seen=set(q)
    for x,y in q:
        for p in((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
            if p not in seen and 0<=p[0]<180 and 0<=p[1]<100 and L[p[1]][p[0]]=='.':seen.add(p);q.append(p)
    n=sum(r.count('.') for r in L);assert tuple(gap(a['boss'])) in seen and len(seen)==n,(a['file'],len(seen),n)
    print(a['file'],a['title'],'ô đi được',n)
    ra.append(dict(z=z,ten=a['title'],file=a['file'],spawn=gap(a['spawn']),boss=gap(a['boss']),paths=[[2*r,*gap(p)] for r,*p in a['paths']],mau=mau[z],luoi=L))
open(os.path.join(D,'atlas18.js'),'w',encoding='utf-8',newline='\n').write("/* Sinh bởi nap-atlas.py, đừng sửa tay */\nif(new URLSearchParams(location.search).get('canh')==='dawn')window.ATLAS18="+json.dumps(ra,ensure_ascii=False,separators=(',',':'))+';\n')
