# Nạp trang phục 3D của Codex: python -I realm-luat/nap-tu-do.py <thư mục RUNEKEY của Codex>
# Đọc Wardrobe/*.js như dữ liệu JSON (không chạy mã), ghi thu/TuDo/. Chỉ đọc thư mục Codex.
import sys,os,json
A=os.path.abspath(sys.argv[1]);G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O=os.path.join(G,'thu','TuDo');os.makedirs(O,exist_ok=True)
ghi=lambda f,d:open(os.path.join(O,f),'w',encoding='utf-8',newline='\n').write(json.dumps(d,separators=(',',':')))
KHOP={'body','head','plume','cape','boot-1','boot1','arm-1','arm1'};CANH={'wing-1','wing1'}
for lop in ('paladin','berserk','mage','sage'):
    for cap in ('01','06','16','28','45','60'):
        s=open(os.path.join(A,'Wardrobe',f'{lop}-{cap}.js'),encoding='utf-8-sig').read();d=json.loads(s[s.index('{'):s.rindex('}')+1])
        assert set(d)==(KHOP|CANH if cap in('45','60') else KHOP),(lop,cap,sorted(d));assert all(len(r)==10 for p,t in d.values() for r in t)
        ghi(f'{lop}-{cap}.json',{k:[[round(v,5) for v in p],[[round(v,4) for v in r[:9]]+[r[9]] for r in t]] for k,(p,t) in d.items()});print(lop,cap,sum(len(t) for p,t in d.values()),'tam giác')
