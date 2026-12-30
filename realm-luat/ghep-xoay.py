"""Bản thử nhân vật 2D: python ghep-xoay.py  (đọc _thu.html, ban-rieng.html; sinh _xoay.html, ban-xoay.html)"""
import json
J=json.dumps({c:json.load(open('xoay/%s2d.json'%c)) for c in('paladin','berserk','mage','sage')});X=open('xoay/xoay2d.js',encoding='utf-8').read().replace('/*TOADO*/{}',J)
for a,b in(('_thu.html','_xoay.html'),('ban-rieng.html','ban-xoay.html')):
    t=open(a,encoding='utf-8').read();i=t.rindex('</script>')
    k='TOWER.shade(g,e.x,e.y,now,img,X,Y,w,h,flip)';assert t.count(k)==1,'không thấy chỗ vẽ bóng'
    t=t[:i]+'\n'+X+t[i:];t=t.replace(k,'TOWER.shade(g,e.x,e.y,now,X2D.bong(img,now),X,Y,w,h,flip)')
    open(b,'w',encoding='utf-8').write(t);print(b,len(t))
