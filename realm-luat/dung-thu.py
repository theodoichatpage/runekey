# Dựng bản thử Lv60 từ choi/ (chỉ đọc), không cần thư mục Realm: python realm-luat/dung-thu.py
# Ra thu/index.html (khung chọn vùng) và thu/game.html. Ảnh, mô hình dùng chung với choi/ qua <base>.
import os,re,hashlib
D=os.path.dirname(os.path.abspath(__file__));G=os.path.dirname(D);O=os.path.join(G,'thu');os.makedirs(O,exist_ok=True)
doc=lambda p:open(p,encoding='utf-8').read()
k=doc(os.path.join(G,'choi','index.html'))
def thay(a,b):
    global k
    assert k.count(a)==1,(k.count(a),a[:80]);k=k.replace(a,b)
def nap(f):
    b=doc(os.path.join(D,f));open(os.path.join(O,f),'w',encoding='utf-8',newline='\n').write(b)
    return '<script src="../thu/%s?v=%s"></script>'%(f,hashlib.md5(b.encode()).hexdigest()[:8])
# bản lưu riêng: bỏ đoạn chép nhân vật cũ, đổi tiền tố khóa
k,n=re.subn(r"<script>try\{if\(!localStorage\.rk_claude_slots.*?</script>",'',k,flags=re.S);assert n==1
k=k.replace('rk_claude_','rk_thu_');assert 'kptest_' not in k
assert k.count('V.px=18;V.py=20') and k.count('let V={px:18,py:20')==1
k=k.replace('V.px=18;V.py=20','V.px=18;V.py=38').replace('let V={px:18,py:20','let V={px:18,py:38')# thành V2 lùi 18 ô
thay('<title>','<title>[Thử] ')
k=k.replace('<head>',"<head><base href=\"../choi/\"><script>window.ERR=[];addEventListener('error',e=>e.message&&ERR.push(e.message+'@'+e.filename+':'+e.lineno));addEventListener('unhandledrejection',e=>ERR.push('P:'+(e.reason&&e.reason.message)))</script>",1)
m=re.findall(r'<script src="noi-canh\.js[^"]*"></script>',k);assert len(m)==1
thay(m[0],m[0]+''.join(nap(f) for f in ['thanh-moi.js','tuyen-rieng.js'] if os.path.exists(os.path.join(D,f))))
i=k.rindex('</script>')+9;k=k[:i]+nap('thu-lv60.js')+k[i:]
open(os.path.join(O,'game.html'),'w',encoding='utf-8',newline='\n').write(k)
open(os.path.join(O,'index.html'),'w',encoding='utf-8',newline='\n').write('''<!doctype html><html lang="vi"><meta charset="utf-8"><title>Runekey · bản thử Lv60</title>
<style>body{margin:0;background:#0c1a22;color:#ffe2a8;font:15px "Segoe UI",sans-serif}header{height:48px;display:flex;align-items:center;justify-content:center;gap:12px}select{font:inherit;background:#15394a;color:#fff;border:1px solid #4d7a88;border-radius:6px;padding:5px 8px}main{height:calc(100dvh - 48px);display:grid;place-items:center}iframe{border:0;width:min(100vw,calc((100dvh - 48px)*16/9));aspect-ratio:16/9}</style>
<header><b>RUNEKEY</b> bản thử Lv60 <select id="v" aria-label="Vùng"><option value="-1">Thành Bình Minh</option></select><select id="l" aria-label="Lớp nhân vật"><option value="paladin">Thánh kỵ sĩ</option><option value="berserk">Cuồng chiến</option><option value="mage">Pháp sư</option><option value="sage">Hiền giả</option></select></header>
<main><iframe id="g" src="game.html" title="Runekey"></iframe></main>
<script>const g=document.getElementById('g'),v=document.getElementById('v'),l=document.getElementById('l');g.onload=()=>{g.contentWindow.VUNG_THU.forEach((n,i)=>v.add(new Option((i+1)+' · '+n,i)));g.focus()};v.onchange=l.onchange=()=>{g.contentWindow.travel(+v.value,l.value);g.focus()}</script></html>
''')
print('xong',len(k))
