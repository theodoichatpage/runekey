"""Đưa bản thử vào game chính: python -X utf8 dong-goi-chinh.py  → ../choi/ (chạy được trên mọi máy, không cần thư mục Realm)
Cảnh nền tĩnh (three, models, meadow…) đã có sẵn trong choi/. Bản lưu của người chơi nằm trong trình duyệt, không bị đụng tới."""
import os,re,glob,shutil,hashlib,subprocess,sys,nen
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))+'/';O=D+'../choi/';os.chdir(D);nen.nhan_vat()
subprocess.run([sys.executable,'-X','utf8','ghep-suoi.py','--chinh'],check=True)
k=open('ban-chinh.html',encoding='utf-8').read().replace('<title>[Claude thử] ','<title>')
sys.path.insert(0,'don');import va,nhip;k=nhip.ap(va.ap(k)) # phần sửa từng làm thẳng trong choi/index.html, xem va.py
# biểu tượng thẻ trang (khai báo sẵn để trình duyệt không đòi /favicon.ico)
assert k.count('<head><meta charset="utf-8">')==1;k=k.replace('<head><meta charset="utf-8">','<head><meta charset="utf-8"><link rel="icon" type="image/png" href="favicon.png">')
# lần đầu mở: chép nhân vật từ bản cũ trên cùng link, không xóa dữ liệu cũ
CH="<script>try{if(!localStorage.rk_claude_slots&&localStorage.kptest_slots)for(const n of['ui','mute','cur','ts','slots']){const v=localStorage.getItem('kptest_'+n);if(v!=null)localStorage.setItem('rk_claude_'+n,v)}}catch(e){}</script>"
assert k.count('<div id="app"></div>')==1;k=k.replace('<div id="app"></div>','<div id="app"></div>'+CH)
P=D+'../nguon-codex/Pixel2027/'
for s in re.findall(r'<script src="([^"]+)"></script>',k):
    f=next((x for x in(D+s,P+s) if os.path.exists(x)),O+s);b=open(f,'rb').read()
    if s=='nui-suoi.js':assert b"nui-suoi.png" in b;b=b.replace(b'nui-suoi.png',b'nui-suoi.webp')
    if s=='nhan-vat.js':
        a=b"a.src='xoay-mon/'+n+'2d.webp'";assert a in b
        b=b.replace(a,b"a.src='xoay-mon/'+n+'2d.webp?v="+hashlib.md5(b''.join(open(x,'rb').read() for x in sorted(glob.glob('xoay-mon/*.webp')))).hexdigest()[:8].encode()+b"'")
    if f!=O+s:os.makedirs(os.path.dirname(O+s),exist_ok=True);open(O+s,'wb').write(b)
    k=k.replace('src="%s"'%s,'src="%s?v=%s"'%(s,hashlib.md5(b).hexdigest()[:8]))
Image.open('nui-suoi.png').save(O+'nui-suoi.webp',lossless=True,method=6)
os.makedirs(O+'xoay-mon',exist_ok=True)
for f in glob.glob('xoay-mon/*.webp'):shutil.copy(f,O+f)
shutil.copy('bieu-tuong.png',O)
for f in glob.glob('xoay/cung/*.webp'):shutil.copy(f,O+'kiem-phim-assets/')
for s in('canh.js','che-khuat.js'):
    if os.path.exists(O+s) and s+'?' not in k:os.remove(O+s) # tệp cảnh đời trước, đã thay bằng canh-suoi.js, che-khuat-suoi.js
open(O+'index.html','w',encoding='utf-8',newline='\n').write(k);print('choi/ xong',len(k))
