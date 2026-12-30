# Đóng gói bản riêng thành thư mục chạy trên web: python dong-goi.py <Realm> <thư mục đích>
import sys,os,re,shutil,subprocess,hashlib
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))+'/';R=sys.argv[1].rstrip('/\\')+'/';O=sys.argv[2].rstrip('/\\')+'/'
subprocess.run([sys.executable,D+'ghep.py',R],check=True,stdout=subprocess.DEVNULL)
k=open(D+'ban-rieng.html',encoding='utf-8').read()
k=k.replace('<title>[Claude thử] ','<title>')
# lần đầu mở: chép nhân vật từ bản cũ trên cùng link, không xóa dữ liệu cũ
CH="<script>try{if(!localStorage.rk_claude_slots&&localStorage.kptest_slots)for(const n of['ui','mute','cur','ts','slots']){const v=localStorage.getItem('kptest_'+n);if(v!=null)localStorage.setItem('rk_claude_'+n,v)}}catch(e){}</script>"
assert k.count('<div id="app"></div>')==1;k=k.replace('<div id="app"></div>','<div id="app"></div>'+CH)
os.makedirs(O+'ban-do',exist_ok=True)
for s in re.findall(r'<script src="([^"]+)"></script>',k):
    f=D+s if os.path.exists(D+s) else R+s;b=open(f,'rb').read()
    if s=='noi-canh.js':
        a=b"'dawn/ref/M'+String(CANH.key+1).padStart(2,'0')+'.png'";assert a in b
        b=b.replace(a,b"'ban-do/'+String(CANH.key+1).padStart(2,'0')+'.webp'")
    os.makedirs(os.path.dirname(O+s) or O,exist_ok=True);open(O+s,'wb').write(b)
    k=k.replace('src="%s"'%s,'src="%s?v=%s"'%(s,hashlib.md5(b).hexdigest()[:8]))  # đổi tệp thì trình duyệt tải lại
for i in range(1,19):
    m=Image.open(R+'dawn/ref/M%02d.png'%i).convert('RGB');m.thumbnail((960,960));m.save(O+'ban-do/%02d.webp'%i,quality=80)
shutil.copytree(R+'kiem-phim-assets',O+'kiem-phim-assets',dirs_exist_ok=True)
open(O+'index.html','w',encoding='utf-8').write(k)
print('đóng gói xong',len(k))
