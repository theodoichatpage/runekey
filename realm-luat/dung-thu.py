# Dựng bản thử Lv60 từ choi/ (chỉ đọc), không cần thư mục Realm: python realm-luat/dung-thu.py
# Ra thu/index.html (khung chọn vùng) và thu/game.html. Ảnh, mô hình dùng chung với choi/ qua <base>.
import os,re,hashlib,shutil
D=os.path.dirname(os.path.abspath(__file__));G=os.path.dirname(D);O=os.path.join(G,'thu');os.makedirs(O,exist_ok=True)
doc=lambda p:open(p,encoding='utf-8').read()
k=doc(os.path.join(G,'choi','index.html'))
def thay(a,b):
    global k
    assert k.count(a)==1,(k.count(a),a[:80]);k=k.replace(a,b)
def nap(f):
    b=doc(os.path.join(D,f));open(os.path.join(O,f),'w',encoding='utf-8',newline='\n').write(b)
    return '<script src="../thu/%s?v=%s"></script>'%(f,hashlib.md5(b.encode()).hexdigest()[:8])
# mô hình Blender của Codex: python dung-thu.py <Dawn.glb> để chép bản mới
import sys
if len(sys.argv)>1:shutil.copyfile(sys.argv[1],os.path.join(O,'Dawn.glb'))
# bản lưu riêng: bỏ đoạn chép nhân vật cũ, đổi tiền tố khóa
k,n=re.subn(r"<script>try\{if\(!localStorage\.rk_claude_slots.*?</script>",'',k,flags=re.S);assert n==1
k=k.replace('rk_claude_','rk_thu_');assert 'kptest_' not in k
assert k.count('V.px=18;V.py=20') and k.count('let V={px:18,py:20')==1
k=k.replace('V.px=18;V.py=20','V.px=18;V.py=38').replace('let V={px:18,py:20','let V={px:18,py:38')# thành V2 lùi 18 ô
thay('<title>','<title>[Thử] ')
k=k.replace('<head>',"<head><base href=\"../choi/\"><script>window.ERR=[];addEventListener('error',e=>e.message&&ERR.push(e.message+'@'+e.filename+':'+e.lineno));addEventListener('unhandledrejection',e=>ERR.push('P:'+(e.reason&&e.reason.message)))</script>",1)
m=re.findall(r'<script src="noi-canh\.js[^"]*"></script>',k);assert len(m)==1
# Tháp canh (vùng 3) có cảnh riêng; khi dùng bộ Blender thì đi chung đường với các vùng khác
nc=doc(os.path.join(G,'choi','noi-canh.js'));assert nc.count('=z===3?')==3;nc=nc.replace('=z===3?','=z===3&&!window.ATLAS18?')
open(os.path.join(O,'noi-canh.js'),'w',encoding='utf-8',newline='\n').write(nc)
thay(m[0],'<script src="../thu/noi-canh.js?v=%s"></script>'%hashlib.md5(nc.encode()).hexdigest()[:8]+''.join(nap(f) for f in ['atlas18.js','thanh-moi.js','thanh-glb.js','khong-khi.js','mat-dat.js','vung-glb.js']))
# lưới 180x100: terrain.js đánh số ô theo bề rộng thật thay vì 90 cố định
t=doc(os.path.join(G,'choi','meadow','terrain.js'));assert t.count('*90+')==5,t.count('*90+');t=t.replace('*90+','*this.W+')
open(os.path.join(O,'terrain.js'),'w',encoding='utf-8',newline='\n').write(t)
m=re.findall(r'<script src="meadow/terrain\.js[^"]*"></script>',k);assert len(m)==1;thay(m[0],'<script src="../thu/terrain.js?v=%s"></script>'%hashlib.md5(t.encode()).hexdigest()[:8])
# cỡ hình: nhân vật nhỏ lại, boss ra dáng trùm; lớp 2D vẽ 720 dòng thay vì 360 để NPC, quái, chữ nét
thay('h:wide?1.92:bt?1.42:1.56','h:wide?1.6:bt?1.42:1.56');thay('h:q.boss?2.9:','h:q.boss?5.2:');thay('(e.q.boss?.8:.79):1)','(e.q.boss?1:.79):1)')
thay('innerHeight/360','innerHeight/720')
i=k.rindex('</script>')+9;k=k[:i]+nap('hiep-si.js')+nap('tu-do.js')+nap('thu-lv60.js')+k[i:]
open(os.path.join(O,'game.html'),'w',encoding='utf-8',newline='\n').write(k)
open(os.path.join(O,'index.html'),'w',encoding='utf-8',newline='\n').write('''<!doctype html><html lang="vi"><meta charset="utf-8"><title>Runekey · bản thử Lv60</title>
<style>body{margin:0;background:#0c1a22;color:#ffe2a8;font:15px "Segoe UI",sans-serif}header{height:48px;display:flex;align-items:center;justify-content:center;gap:12px}select{font:inherit;background:#15394a;color:#fff;border:1px solid #4d7a88;border-radius:6px;padding:5px 8px}main{height:calc(100dvh - 48px);display:grid;place-items:center}iframe{border:0;width:min(100vw,calc((100dvh - 48px)*16/9));aspect-ratio:16/9}</style>
<header><b>RUNEKEY</b> bản thử Lv60 <select id="v" aria-label="Vùng"><option value="-1">Thành Bình Minh</option></select><select id="c" aria-label="Bộ cảnh"><option value="">Cảnh: V2 + vùng cũ</option><option value="dawn">Cảnh: Blender (thành + 18 vùng, chưa duyệt)</option></select><select id="l" aria-label="Lớp nhân vật"><option value="paladin">Thánh kỵ sĩ</option><option value="berserk">Cuồng chiến</option><option value="mage">Pháp sư</option><option value="sage">Hiền giả</option></select><select id="m" aria-label="Trang phục"><option value="">Hình cũ</option><option value="cap">Trang phục theo cấp</option></select><select id="k" aria-label="Cấp"><option>60</option><option>45</option><option>28</option><option>16</option><option>6</option><option>1</option></select><select id="b" aria-label="Bay"><option value="tu">Bay: tự động</option><option value="luon">Bay: luôn</option><option value="tat">Bay: tắt</option></select></header>
<main><iframe id="g" title="Runekey"></iframe></main>
<script>const g=document.getElementById('g'),v=document.getElementById('v'),l=document.getElementById('l'),c=document.getElementById('c'),m=document.getElementById('m'),k=document.getElementById('k'),b=document.getElementById('b'),qs=new URLSearchParams(location.search);m.value=qs.get('look')||'';if(qs.get('lop'))l.value=qs.get('lop');k.value=+(qs.get('cap')||60);b.value=qs.get('bay')||'tu';const z0=qs.get('z');c.value=new URLSearchParams(location.search).get('canh')==='dawn'?'dawn':'';const mo=()=>{g.src='game.html?z='+(v.length<2&&z0!=null?z0:v.value)+'&lop='+l.value+'&look='+m.value+'&cap='+k.value+'&bay='+b.value+(c.value?'&canh='+c.value:'')};c.onchange=()=>{history.replaceState(0,'',c.value?'?canh='+c.value:'?');mo()};g.onload=()=>{if(v.length<2)g.contentWindow.VUNG_THU.forEach((n,i)=>v.add(new Option((i+1)+' · '+n,i)));if(z0!=null&&!g.da){v.value=z0;g.da=1}g.focus()};m.onchange=b.onchange=()=>{const w=g.contentWindow;w.eval('TUDO').mac(m.value,b.value);g.focus()};k.onchange=()=>{g.contentWindow.CAP=+k.value;v.onchange()};v.onchange=l.onchange=()=>{g.contentWindow.travel(+v.value,l.value);g.focus()};mo()</script></html>
''')
print('xong',len(k))
