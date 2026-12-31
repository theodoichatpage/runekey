"""Thêm lớp Cung thủ vào mã game (chỉ bản thử). them(t) nhận trang, trả trang có 5 lớp."""
import re
def _gia(t,i):
    d=0;q=None
    while True:
        c=t[i]
        if q:
            if c=='\\':i+=1
            elif c==q:q=None
        elif c in'\'"`':q=c
        elif c in'([{':d+=1
        elif c in')]}':
            if d==0:return i
            d-=1
        elif c==','and d==0:return i
        i+=1
def them(t):
    def R(a,b,n=1):
        nonlocal t
        assert t.count(a)==n,(t.count(a),a[:90]);t=t.replace(a,b)
    truoc,cuoi=open('cung-thu.js',encoding='utf-8').read().split('/*CUOI*/')
    # mọi bảng theo lớp có Hiền triết thì có thêm Cung thủ, hình dự phòng mượn của Hiền triết
    o=[];p=0;n=0
    for m in re.finditer(r'(?<=[{,\s])("sage"|sage):',t):
        if m.start()<p:continue
        j=_gia(t,m.end());v=t[m.end():j];o.append(t[p:j]+','+m[1].replace('sage','archer')+':'+v);p=j;n+=1
    t=''.join(o)+t[p:];assert n>30,n
    R("const ALLC=['paladin','berserk','mage','sage']","const ALLC=['paladin','berserk','mage','sage','archer']")
    R("const stg=k=>STG[k][advRank(k)];","const stg=k=>STG[k][advRank(k)];\n"+truoc)
    t=t.replace("S.cls=='sage'","/^(sage|archer)$/.test(S.cls)")
    R("isRobe=k=>k=='mage'||k=='sage'","isRobe=k=>k=='mage'||k=='sage'||k=='archer'");R("isMage=k=>k=='mage'||k=='sage'","isMage=k=>k=='mage'||k=='sage'||k=='archer'")
    R("function im(n){let i=IMC[n]","function im(n){n=n.replace(/^(?!skill|wpic|emo)(.*)_archer/,'$1_sage').replace(/^fx_(pier|eagl|trip|dodg|pois|snar|frst|thun|rain|fvol|wstm|star)\\./,'fx_h_wind.');let i=IMC[n]")
    R("rk(k,'might')*6+","(rk(k,'might')+rk(k,'trip'))*6+");R("4*rk(k,'swift')","4*rk(k,'swift')+4*rk(k,'eagl')");R("rk(k,'judg')*.1","(rk(k,'judg')+rk(k,'pois'))*.1")
    R("+3*rk(k,'mana')+","+3*rk(k,'mana')+3*rk(k,'dodg')+");R("rk(B.act,'regen')+rk(B.act,'bless')","rk(B.act,'regen')+rk(B.act,'bless')+rk(B.act,'snar')")
    R("GUARDS=['steel','bless']","GUARDS=['steel','bless','dodg']")
    R("CGL=[0,0,0,0]","CGL=[0,0,0,0,0]");R("CSEL=(i+4)%4","CSEL=(i+ALLC.length)%ALLC.length");R("/^[1-4]$/.test(e.key)){e.preventDefault();csPick","/^[1-5]$/.test(e.key)){e.preventDefault();csPick")
    R("to=-CSEL*Math.PI/2","to=-CSEL*Math.PI*2/ALLC.length");R("RINGA+i*Math.PI/2+","RINGA+i*Math.PI*2/ALLC.length+")
    return t,cuoi
