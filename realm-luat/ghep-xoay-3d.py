"""Đưa nhân vật pixel vào bản thử bản đồ 3D: python ghep-xoay-3d.py <thư mục thu>  → <thu>/pixel.html, <thu>/xoay/ (không đổi tệp có sẵn)"""
import json,os,sys,shutil
O=sys.argv[1];K=[b+'_c'+m for b in('paladin','berserk','mage','sage') for m in('01','06','16','28','45','60')];os.makedirs(O+'/xoay',exist_ok=True)
for k in K:shutil.copyfile('xoay/%s2d.webp'%k,O+'/xoay/%s2d.webp'%k)
J={k:json.load(open('xoay/%s2d.json'%k)) for k in K}
X=open('xoay/xoay2d.js',encoding='utf-8').read().replace('/*TOADO*/{}',json.dumps(J));a="!J[S.cls]||";assert a in X;X=X.replace(a,'');a="a.src='xoay/'";assert a in X;X=X.replace(a,"a.src='../thu/xoay/'")
t=open(O+'/game.html',encoding='utf-8').read();k='TOWER.shade(g,e.x,e.y,now,img,X,Y,w,h,flip)';assert t.count(k)==1
i=t.rindex('</script>')+9;t=t[:i]+'<script>'+X+'</script>'+t[i:];t=t.replace(k,'TOWER.shade(g,e.x,e.y,now,X2D.bong(img,now),X,Y,w,h,flip)')
open(O+'/pixel.html','w',encoding='utf-8',newline='\n').write(t);print('pixel.html',len(t))
