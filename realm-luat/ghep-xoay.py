"""Bản thử nhân vật 2D: python ghep-xoay.py  (đọc _thu.html, ban-rieng.html; sinh _xoay.html, ban-xoay.html)"""
import json,os,importlib.util as _u
_s=_u.spec_from_file_location('ct','cung-thu.py');CT=_u.module_from_spec(_s);_s.loader.exec_module(CT)
J=json.dumps({c:json.load(open('xoay/%s2d.json'%c)) for b in('paladin','berserk','mage','sage','archer') for c in(b,b+'_than',b+'_b0',b+'_b1',b+'_b2',*[b+'_'+n+m for n in 'cd' for m in('01','06','16','28','45','60')]) if os.path.exists('xoay/%s2d.json'%c)});X=open('xoay/xoay2d.js',encoding='utf-8').read().replace('/*TOADO*/{}',J)
for a,b in(('_thu.html','_xoay.html'),('ban-rieng.html','ban-xoay.html')):
    t=open(a,encoding='utf-8').read();t,cuoi=CT.them(t);i=t.rindex('</script>')
    k='TOWER.shade(g,e.x,e.y,now,img,X,Y,w,h,flip)';assert t.count(k)==1,'không thấy chỗ vẽ bóng'
    t=t[:i]+'\n'+cuoi+X+t[i:];t=t.replace(k,'TOWER.shade(g,e.x,e.y,now,X2D.bong(img,now),X,Y,w,h,flip)')
    open(b,'w',encoding='utf-8').write(t);print(b,len(t))
