"""Pixel31 → khung hoạt ảnh. Mỗi bộ chỉ có 1 dáng đứng: tách tay+vũ khí, uốn chân và vạt áo, không vẽ lại chi tiết nào."""
import numpy as np,json,sys,os

from math import sin,cos,pi,radians
from PIL import Image,ImageDraw
from tach27 import o,L,nhan,LOP as Y
W,H,AX,AY=900,860,450,720
CL={ # đa giác tay+vũ khí theo ô cấp 01; pv khớp xoay, vk chuôi→mũi, dx theo cột, dy hàng dưới, foot đế giày, cao chiều cao người
 'paladin':dict(pg=[(204,212),(226,206),(238,216),(234,238),(222,264),(208,300),(212,332),(196,346),(150,440),(142,488),(98,488),(146,336),(148,298),(170,284),(184,240)],pv=(214,216),vk=(180,322,128,462),dx=[0,22,45,0,22,43],dy=20,hong=335,chan=266,tach=255,foot=467,cao=421,mat=[0,42,85],lung=(262,232)),
 'berserk':dict(pg=[(200,212),(234,212),(234,245),(223,275),(214,310),(205,332),(184,354),(188,440),(160,466),(36,466),(36,380),(74,336),(86,310),(158,308),(170,285),(186,235)],pv=(214,218),vk=(165,345,125,380),dx=[0,20,45,0,22,49],dy=20,hong=335,chan=265,tach=258,foot=467,cao=425,mat=[0,39,88],lung=(266,232)),
 'mage':dict(pg=[(300,226),(322,215),(345,190),(332,165),(332,114),(408,114),(408,170),(388,190),(362,200),(354,225),(352,255),(332,272),(314,264),(298,256)],pv=(304,242),vk=(335,245,375,145),dx=[0,17,44,0,21,46],dy=26,hong=335,chan=250,tach=240,foot=484,cao=440,mat=[7,36,90],lung=(262,225),khuon=2),
 'sage':dict(pg=[(316,236),(340,240),(350,205),(336,190),(336,150),(368,95),(412,95),(436,145),(436,205),(396,214),(372,225),(366,275),(358,290),(342,352),(326,354),(337,285),(316,270)],pv=(320,252),vk=(350,268,388,140),dx=[0,13,30,0,15,40],dy=20,hong=345,chan=267,tach=262,foot=476,cao=432,mat=[0,38,88],lung=(268,232),khuon=3),
 'archer':dict(pg=[(378,50),(425,50),(445,130),(445,450),(355,450),(352,385),(332,275),(322,264),(322,236),(334,226),(384,108)],pv=(324,250),vk=(388,130,372,400),dx=[0,0,10,0,0,10],dy=19,hong=325,chan=276,tach=265,foot=482,cao=430,mat=[9,42,88],lung=(284,218),khuon=2,
  sau=[(222,220),(246,220),(244,250),(233,292),(224,332),(184,332),(190,292),(208,250)],vai=(236,216),ban=(204,316),day=(386,112,366,398),nut=(340,250))}
# vạt áo, dải lụa của bộ 28/45/60: thuộc thân, không thuộc cánh
VAT={'paladin':[[(185,300),(345,300),(345,460),(185,460)],[(205,300),(375,345),(385,480),(180,480),(200,330)],[(128,385),(205,345),(215,300),(400,330),(450,395),(450,520),(120,520)]],
 'berserk':[[(210,300),(340,300),(352,420),(352,500),(180,500)],[(215,310),(380,310),(410,400),(410,500),(200,500)],[(230,310),(410,330),(480,450),(480,500),(200,500),(200,420)]],
 'mage':[[(155,310),(345,300),(345,520),(155,520)],[(205,300),(375,310),(390,520),(110,520),(120,395)],[(250,310),(390,310),(440,390),(530,470),(530,530),(50,530),(50,470),(145,390)]],
 'archer':[[(150,420),(230,305),(330,300),(358,400),(358,530),(140,530)],[(130,400),(195,350),(230,305),(330,300),(358,400),(358,530),(120,530)],[(110,420),(200,360),(245,305),(345,300),(385,430),(385,530),(110,530)]],
 'sage':[[(150,380),(215,300),(350,300),(355,520),(130,520)],[(115,400),(200,330),(370,310),(395,420),(395,520),(105,520)],[(125,385),(175,400),(235,310),(410,330),(425,385),(470,385),(470,530),(100,530)]]}
# dáng: nghiêng(px ở đỉnh đầu, + là tới trước), nhún, co chân, pha bước(None=đứng), góc tay(+ là giơ ra sau), tay dx, dy, lay áo
def D(ng=0,nh=0,co=0,b=None,g=0,x=0,y=0,l=0):return ng,nh,co,b,g,x,y,l
def bo(c):
    R={}
    for i in range(4):R['dung%d'%i]=D(nh=[0,2,4,2][i],g=[0,1,2,1][i],y=[0,1,3,1][i],l=[0,5,0,-5][i])
    for i in range(8):R['di%d'%i]=D(ng=10,b=i/8*2*pi,g=(14 if c in('paladin','berserk') else 5)*sin(i/8*2*pi),l=-14+4*sin(i/4*2*pi))
    if c in('paladin','berserk'):
        k=0 if c=='paladin' else 8
        R.update(thu0=D(8,8,g=78),thu1=D(8,12,g=82),vung0=D(-10,6,g=-60),vung1=D(-20,8,g=-118),vung2=D(-24,6,g=-142),chem0=D(22,12,g=-212+k,x=4),chem1=D(34,18,g=-262+k,x=8,l=-14),chem2=D(30,18,g=-292+k,x=6,l=-8),hoi=D(14,8,g=56),
         nhay=D(-6,0,22,g=-160+k,l=12),phep0=D(-12,4,g=-100),phep1=D(-14,0,g=-158+k,y=-4),phep2=D(-14,0,g=-163+k,y=-5,l=8),dau0=D(-28,8,g=-26),dau1=D(-18,10,g=-12))
    elif c=='archer':R.update(thu0=D(4,5),thu1=D(4,9),vung0=D(0,5,g=2),vung1=D(-6,7,g=4),vung2=D(-10,8,g=5),chem0=D(-4,6,g=1,x=3),chem1=D(4,6,g=-5,l=-10),chem2=D(4,5,g=-8,l=-6),hoi=D(2,4,g=-4),
         nhay=D(-6,0,20,g=-14,l=14),phep0=D(-6,2,g=12,l=6),phep1=D(-12,2,g=30,l=10),phep2=D(-13,2,g=32,l=16),dau0=D(-26,6,g=10),dau1=D(-17,8,g=5))
    else:R.update(thu0=D(6,5,g=-5),thu1=D(6,9,g=-8),vung0=D(-6,4,g=10,y=-2),vung1=D(-12,2,g=22,y=-5),vung2=D(-14,2,g=28,y=-7),chem0=D(14,8,g=-15,x=3),chem1=D(22,10,g=-38,x=6,l=-14),chem2=D(18,10,g=-30,x=4,l=-8),hoi=D(8,6,g=-12),
         nhay=D(-6,0,16,g=20,y=-6,l=14),phep0=D(-6,0,8,g=12,y=-4,l=8),phep1=D(-10,0,14,g=30,y=-8,l=14),phep2=D(-10,0,14,g=33,y=-9,l=20),dau0=D(-26,6,g=12),dau1=D(-17,8,g=6))
    return R
def tron(t):t=np.clip(t,0,1);return t*t*(3-2*t)
def day(m,n):# nở vùng n điểm
    for _ in range(n):
        t=m.copy();t[1:]|=m[:-1];t[:-1]|=m[1:];t[:,1:]|=m[:,:-1];t[:,:-1]|=m[:,1:];m=t
    return m
def dg(pg,dx=0,dy=0):k=Image.new('L',(600,540));ImageDraw.Draw(k).polygon([(x+dx,y+dy) for x,y in pg],fill=1);return np.array(k)>0
def doi(m,dx,dy):
    r=np.zeros_like(m);h,w=m.shape[:2];r[max(0,dy):h+min(0,dy),max(0,dx):w+min(0,dx)]=m[max(0,-dy):h-max(0,dy),max(0,-dx):w-max(0,dx)];return r
def lop(c,i):# trả về thân, tay+vũ khí, cánh
    C=CL[c];a=o(c,i);dx=C['dx'][i];dy=C['dy']*(i>2);m=a[...,3]>0;v=a[...,:3].astype(int)
    if i>2 and 'khuon' in C and i>C['khuon']:# cánh nằm sau gậy: mượn đường viền gậy của bộ không vướng cánh, dò chỗ khớp nhất
        j=C['khuon'];b=o(c,j);k0=dg(C['pg'],C['dx'][j],C['dy']*(j>2))&(b[...,3]>0);D0=(dx-C['dx'][j],dy-C['dy']*(j>2));tot=None
        for ex in range(-12,13):
            for ey in range(-12,13):
                kk=doi(k0,D0[0]+ex,D0[1]+ey);bb=doi(b,D0[0]+ex,D0[1]+ey);e=abs(bb[kk][:,:3].astype(int)-v[kk]).mean()
                if tot is None or e<tot[0]:tot=(e,kk,ex,ey)
        k=day(tot[1],1)&m;print('  khuon',c,L[i],round(tot[0],1),tot[2:])
    else:k=dg(C['pg'],dx,dy)&m
    if c=='berserk':yy=np.arange(540)[:,None]>345+dy;k&=~(yy&(v[...,0]>120)&(v[...,1]<v[...,0]*.42)&(np.arange(600)[None]>150+dx))
    canh=np.zeros_like(m);kt=k;k=day(k,3)&m if i>2 and 'khuon' in C and i>C['khuon'] else k
    if i>2:
        t0=(o(c,2)[...,3]>0)&~(dg(C['pg'],C['dx'][2]) if 'khuon' in C else np.zeros((540,600),bool));th=t0.copy();th=day(doi(th,dx-C['dx'][2],dy),3);canh=m&~th&~k&~dg(VAT[c][i-3])
        if c=='paladin' and i>3:hx=266+dx;Yy,Xx=np.mgrid[0:540,0:600];canh&=~((abs(Xx-hx-8)<100)&(Yy<118)&(abs(Xx-hx-8)<100-(Yy-20)*.35))
        l=nhan(canh);n=np.bincount(l.ravel());canh&=~np.isin(l,np.flatnonzero(n<350))
        # viền sát thân thì trả lại cánh nếu cùng màu cánh: lấn vào 5 điểm qua chỗ đã nở
        th0=doi(t0,dx-C['dx'][2],dy);canh|=day(canh,4)&m&~th0&~k&~dg(VAT[c][i-3])
        l=nhan(m&~k&~canh);n=np.bincount(l.ravel());n[0]=0;roi=np.isin(l,np.flatnonzero((n>0)&(n<n.max()*.12)));cao=np.arange(540)[:,None]>150+dy if c=='paladin' else True
        gan=day(canh,3);canh|=np.isin(l,[j for j in np.unique(l[roi&gan]) if j])&cao # mảnh rời sát cánh là cánh
        if c!='berserk':
            con=m&~k&~canh&~day(th0,1)&~dg(VAT[c][i-3])
            if c=='paladin':con&=np.arange(540)[:,None]>150+dy
            l=nhan(con);n=np.bincount(l.ravel());g2=day(canh,3);canh|=np.isin(l,[j for j in np.unique(l[con&g2]) if j and n[j]>20])
    return a,k,canh,kt
def vun(k,m):# mảnh nhỏ dính nhầm vào vũ khí thì trả về thân (trừ viên ngọc trên đầu trượng)
    l=nhan(k&m);n=np.bincount(l.ravel())
    for j in range(1,len(n)):
        if n[j]<260:k[l==j]=False
class Bo:
    def __init__(s,c,i):
        C=CL[c];dx=C['dx'][i];dy=C['dy']*(i>2);a,k,canh,kt=lop(c,i);h=540;foot=C['foot']+dy
        tay=a*kt[...,None];than=a.copy();than[k|canh]=0
        for y in range(h):
            xs=np.where(k[y])[0];e=np.where(than[y,:,3]>0)[0]
            if not len(xs) or not len(e):continue
            for x in xs:
                j=np.searchsorted(e,x)
                if 0<j<len(e) and e[j]-e[j-1]<40:than[y,x]=than[y,e[j-1] if x-e[j-1]<e[j]-x else e[j]]
        l=nhan(than[...,3]>0);n=np.bincount(l.ravel());than[np.isin(l,np.flatnonzero(n<(60 if c in('paladin','sage') else 200)))]=0
        l=nhan(than[...,3]>0);n=np.bincount(l.ravel());n[0]=0;roi=(l>0)&(l!=n.argmax())&(np.arange(540)[:,None]>300)&(c=='paladin');du=than*roi[...,None];than[roi]=0 # đuôi lụa khuất sau kiếm: chỉ hiện khi kiếm hạ
        ax=C['chan']+dx;s.tx=AX+C['tach']-C['chan']
        def dat(z,pt=()):
            q=np.zeros((H,W,4),np.uint8);q[AY-foot:AY-foot+h,AX-ax:AX-ax+600]=z;return q,[(x+dx+AX-ax,y+dy+AY-foot) for x,y in pt]
        v=C['vk'];s.du=Image.fromarray(dat(du)[0]);s.than,_=dat(than);s.tay,(s.pv,s.v0,s.v1,s.lung)=dat(tay,[C['pv'],v[:2],v[2:],C['lung']]);s.canh=None
        if canh.any():# vá phần cánh bị gậy, cung che
            w=a*canh[...,None]
            for y in range(h):
                xs=np.where(k[y])[0];e=np.where(canh[y])[0]
                if not len(xs) or not len(e):continue
                for x in xs:
                    j=np.searchsorted(e,x)
                    if 0<j<len(e) and e[j]-e[j-1]<75:u=e[max(0,j-1-4-(x*7+y*3)%5)] if x-e[j-1]<e[j]-x else e[min(len(e)-1,j+4+(x*7+y*3)%5)];w[y,x]=w[y,u]
            s.canh=dat(w)[0]
        if c=='archer':
            k2=dg(C['sau'],dx,dy)&(than[...,3]>0);z=than*k2[...,None];than[k2]=0
            for y in range(h):
                xs=np.where(k2[y])[0];e=np.where(than[y,:,3]>0)[0]
                for x in xs if len(e) else ():
                    j=np.searchsorted(e,x)
                    if 0<j<len(e) and e[j]-e[j-1]<46:than[y,x]=than[y,e[j-1] if x-e[j-1]<e[j]-x else e[j]]
            s.than,_=dat(than);s.sau,(s.vai,s.ban,s.d0,s.d1,s.nut)=dat(z,[C['vai'],C['ban'],C['day'][:2],C['day'][2:],C['nut']])
            t=s.tay # gỡ dây cung vẽ sẵn để kéo được
            for y in range(H):
                e=np.flatnonzero(np.diff(np.concatenate(([0],(t[y,:,3]>0).astype(np.int8),[0]))))
                if abs(y-s.nut[1])>24 and len(e)>=4 and e[1]-e[0]<=9:t[y,e[0]:e[1]]=0
        s.hong=C['hong']+dy+AY-foot;s.dinh=AY-C['cao'];s.c=c
    def uon(s,ng,nh,co,b,l):
        y,x=np.mgrid[0:H,0:W].astype(np.float32);cao=(AY-y)/(AY-s.dinh);chan=tron((y-s.hong)/(AY-s.hong));ph=1/(1+np.exp(-np.clip((x-s.tx)/(12-7*chan),-40,40)))
        X=x-ng*np.clip(cao,0,1.3)**1.25;Yy=y-nh*tron(cao*2.2)
        if b is not None:
            A,Hh=(27,20)
            # chân trái và phải lệch nửa chu kỳ; nhấc chân khi đưa tới trước
            for w,f in((ph,b),(1-ph,b+pi)):X=X-chan*w*A*cos(f);Yy=Yy+chan*w*Hh*max(0,-sin(f))*1.0
            Yy=Yy+tron(cao*3)*5*abs(sin(b))
        if co:Yy=Yy+chan*co;X=X-chan*(1-2*ph)*co*.5
        vat=tron((y-s.hong+130)/200)*(1-chan*.8)*np.clip(abs(x-AX)-34,0,60)/60 # vạt áo bay
        X=X-l*vat*1.4
        u,v=np.clip(np.rint(X),0,W-1).astype(int),np.clip(np.rint(Yy),0,H-1).astype(int);return s.than[v,u]
    def diem(s,p,ng,nh,b):# điểm trên thân sau khi uốn
        c=(AY-p[1])/(AY-s.dinh);return p[0]+ng*min(1.3,max(0,c))**1.25,p[1]+nh-(5*abs(sin(b)) if b is not None else 0)
    def ve(s,ng,nh,co,b,g,tx,ty,l):
        q=Image.fromarray(s.uon(ng,nh,co,b,l));px,py=s.diem(s.pv,ng,nh,b);px+=tx;py+=ty
        if abs(g)<20:q.paste(s.du,(0,0),s.du)
        t=Image.fromarray(s.tay).rotate(g,Image.NEAREST,center=s.pv,translate=(px-s.pv[0],py-s.pv[1]))
        if s.c in('paladin','berserk') and -190<g<-90:t.paste(q,(0,0),q);q=t # giơ vũ khí ra sau đầu
        else:q.paste(t,(0,0),t)
        r=radians(g);K=[]
        for x,y in(s.v0,s.v1):
            dx,dy=x-s.pv[0],y-s.pv[1];K+=[px+dx*cos(r)+dy*sin(r),py-dx*sin(r)+dy*cos(r)]
        return q,K+list(s.diem(s.lung,ng,nh,b))
    def cung(s,ng,nh,co,b,g,tx,ty,l,keo=None,ten=False):# keo: None tay buông, 0..1 kéo dây, -1 dây bật thẳng
        q=Image.fromarray(s.uon(ng,nh,co,b,l));px,py=s.diem(s.pv,ng,nh,b);px+=tx;py+=ty;r=radians(g)
        t=Image.fromarray(s.tay).rotate(g,Image.NEAREST,center=s.pv,translate=(px-s.pv[0],py-s.pv[1]));q.paste(t,(0,0),t)
        X=lambda p:(px+(p[0]-s.pv[0])*cos(r)+(p[1]-s.pv[1])*sin(r),py-(p[0]-s.pv[0])*sin(r)+(p[1]-s.pv[1])*cos(r))
        a,c_=s.d0,s.d1;n=s.nut if keo is None else ((a[0]+c_[0])/2,s.nut[1]) if keo==-1 else (356-276+AX-52*keo,s.nut[1]-8);A,B_,N=X(a),X(c_),X(n);d=ImageDraw.Draw(q)
        for w,m in((4,(58,36,28,255)),(2,(214,190,150,255))):d.line([A,N,B_],fill=m,width=w)
        V=s.diem(s.vai,ng,nh,b)
        if ten:
            u=(cos(r),-sin(r));Z=(N[0]+u[0]*128,N[1]+u[1]*128);d.line([N,Z],fill=(58,36,28,255),width=7);d.line([N,Z],fill=(232,196,120,255),width=3)
            v=(-u[1],u[0]);P=lambda z,k,h_:(z[0]+u[0]*k+v[0]*h_,z[1]+u[1]*k+v[1]*h_);d.polygon([P(Z,20,0),P(Z,-4,9),P(Z,-4,-9)],fill=(236,244,250,255),outline=(48,60,70,255));d.polygon([P(N,2,0),P(N,8,8),P(N,28,8),P(N,22,0),P(N,28,-8),P(N,8,-8)],fill=(236,240,248,255),outline=(70,70,110,255))
        z=Image.fromarray(s.sau);L0=(s.ban[0]-s.vai[0],s.ban[1]-s.vai[1])
        if keo is None or keo==-1:g2=0 if keo is None else -58;rr=radians(g2);M=(1,rr,V)
        dich=N if keo is not None and keo>=0 else None
        from math import atan2,hypot
        if dich:a0=atan2(L0[1],L0[0]);D_=(dich[0]-V[0],dich[1]-V[1]);th=atan2(D_[1],D_[0])-a0;k_=max(.55,min(1.05,hypot(*D_)/hypot(*L0)))
        else:th=-rr;k_=1;a0=atan2(L0[1],L0[0])
        # ánh xạ ngược: xoay th, co theo trục tay k_
        ca,sa,ct,st=cos(a0),sin(a0),cos(-th),sin(-th);S=np.array([[ca,sa],[-sa,ca]]);K_=np.diag([1/k_,1]);R_=np.array([[ct,-st],[st,ct]]);I=S.T@K_@S@R_;o_=np.array(s.vai)-I@np.array(V)
        z=z.transform((W,H),Image.AFFINE,(I[0,0],I[0,1],o_[0],I[1,0],I[1,1],o_[1]),Image.NEAREST);q.paste(z,(0,0),z)
        return q,[A[0],A[1],B_[0],B_[1]]+list(s.diem(s.lung,ng,nh,b))
    def nga(s,g,ng):# ngã ngửa: xoay cả người quanh gót, thả tay cầm vũ khí
        q,K=(s.cung if s.c=='archer' else s.ve)(ng,0,0,None,{'paladin':-20,'berserk':-20}.get(s.c,-14) if g>60 else 10,0,0,0);z=Image.new('RGBA',(W+600,H));z.paste(q,(420,0));z=z.rotate(g,Image.NEAREST,center=(AX+390,AY-20))
        a=np.array(z);m=a[...,3]>0;a=np.roll(a,AY-np.where(m)[0].max(),0);f=0 if g<60 else 190
        return Image.fromarray(a[:,420-f:420-f+W]),[]
KEO={'thu0':(0,True),'thu1':(.08,True),'vung0':(.25,True),'vung1':(.65,True),'vung2':(1,True),'chem0':(-1,),'chem1':(-1,),'chem2':(-1,),'nhay':(.8,True),'phep0':(.3,True),'phep1':(.95,True),'phep2':(1,True)}
def khung(c,i):
    B=Bo(c,i);R={n:B.cung(*d,*KEO.get(n,())) if c=='archer' else B.ve(*d) for n,d in bo(c).items()};R['nga']=B.nga(38,-20);R['nam']=B.nga(84,0);return R
if __name__=='__main__':
    for c in sys.argv[1:] or Y:
        o2=Image.new('RGB',(10*200,9*200),(120,130,110));d=ImageDraw.Draw(o2)
        for r,i in enumerate((0,3,5)):
            B=Bo(c,i);R=khung(c,i);R={n:v for n,v in R.items()};E=[(n,Image.fromarray(z)) for n,z in(('than',B.than),('tay',B.tay),('canh',B.canh if B.canh is not None else B.than*0))]+[(n,q) for n,(q,K) in R.items() if n not in('dung1','dung3','di1','di3','di5','di7')]
            for k,(n,q) in enumerate(E):
                if k>=30:break
                p=q.crop((130,150,790,750)).resize((220,200),Image.BOX);x,y=k%10*200-10,(k//10+r*3)*200;o2.paste(p,(x,y),p);d.text((x+30,y+2),n+' '+L[i],fill='yellow')
        o2.save('k_%s.png'%c)
