"""Bộ hình tách món cho Pixel2027: python mon27.py <thư mục ra> [lớp…]
Mỗi cấp ra 3 tấm (n: nghiêng, g: nghiêng có gió, b: mặt trước + lưng), cùng bố cục giữa 6 cấp, kèm tấm nhãn món.
Nhãn: 1 mũ/đầu 2 áo 3 găng 4 giày 5 vũ khí 6 khiên/đai. Trong game chỉ việc nhặt từng món từ tấm của cấp tương ứng rồi chồng lại."""
import sys,json,re
from nguon import *
src=open('khop27.py',encoding='utf-8').read().split("if __name__")[0]
a="*(1-chan*.8)*np.clip(abs(x-AX)-34,0,60)/60";assert a in src
src=src.replace(a,"*(1-chan)*np.clip(abs(x-AX)-30,0,70)/70").replace('vat=tron((y-s.hong+130)/200)',"vat=tron((y-s.hong+130-(70 if s.c=='paladin' else 0))/(130 if s.c=='paladin' else 200))")
b_="y,x=np.mgrid[0:H,0:W].astype(np.float32)";assert src.count(b_)==1
src=src.replace("    def uon(s,ng,nh,co,b,l):\n","    def uon(s,*z):\n        if z not in s.__dict__.setdefault('nho',{}):s.nho[z]=s.ban_do(*z)\n        v,u=s.nho[z];r=np.zeros_like(s.than);r[180:790,130:770]=s.than[v,u];return r\n    def ban_do(s,ng,nh,co,b,l):\n").replace(b_,"y,x=np.mgrid[180:790,130:770].astype(np.float32)")
b_="return s.than[v,u]\n";assert src.count(b_)==2 or src.count(b_)==1,src.count(b_);i_=src.rindex(b_);src=src[:i_]+"return v,u\n"+src[i_+len(b_):]
_o3=o
exec(src)
from tach27 import o as o27
def o(c,*r):return o27(c,r[0]) if len(r)==1 else _o3(c,*r)
R4=lambda x0,y0,x1,y1:[(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
# vùng món theo toạ độ ô cấp 01. h đầu, g găng (nhiều vùng), w vũ khí, k khiên hoặc đai, b đầu giày y, bx khoảng x của chân, q đầu ống quần
V={('paladin','ngang'):dict(h=[(120,-60),(420,-60),(420,168),(280,178),(262,182),(200,175),(160,165)],g=[R4(170,248,222,306)],k=R4(302,212,372,336),b=369,bx=(200,350),q=300),
('berserk','ngang'):dict(h=[(130,-60),(420,-60),(420,165),(300,178),(240,182),(170,168)],g=[R4(165,274,224,336),R4(308,272,360,330)],k=R4(236,257,312,292),b=347,bx=(180,350),q=300),
('mage','ngang'):dict(h=[(90,-60),(340,-60),(340,165),(262,172),(225,170),(180,250),(90,250)],g=[R4(150,250,216,318),R4(305,218,357,270)],k=R4(248,238,296,266),b=393,bx=(185,340),q=310),
('sage','ngang'):dict(h=[(140,-60),(350,-60),(350,170),(290,180),(240,182),(140,180)],g=[R4(184,276,224,328),R4(313,246,366,281)],k=R4(260,240,311,277),b=376,bx=(195,330),q=330),
('archer','ngang'):dict(h=[(90,-60),(350,-60),(350,165),(290,175),(255,172),(215,160),(180,230),(90,230)],g=[R4(184,270,224,332),R4(320,232,378,268)],k=R4(270,242,328,268),b=360,bx=(200,350),q=290),
('archer','lung'):dict(h=[(208,-60),(440,-60),(440,225),(340,225),(328,145),(215,160),(208,165)],g=[R4(172,228,222,268),R4(324,248,370,324)],w=[(110,20),(205,20),(222,232),(200,475),(110,475)],k=R4(234,226,306,257),b=352,bx=(205,320),q=290),
('archer','truoc'):dict(h=[(95,-60),(345,-60),(345,170),(262,174),(215,160),(180,212),(95,215)],g=[R4(146,260,196,328),R4(312,234,368,275)],w=[(410,20),(355,20),(330,230),(325,300),(345,475),(410,475)],k=R4(223,235,297,271),b=354,bx=(200,320),q=290),
('berserk','truoc'):dict(h=[(160,-60),(360,-60),(360,160),(290,165),(255,174),(215,165),(160,160)],g=[R4(162,255,208,327),R4(311,255,358,327)],w=R4(40,290,194,440),k=R4(216,243,299,289),b=343,bx=(195,325),q=295),
('berserk','lung'):dict(h=R4(160,-60,360,166),g=[R4(151,251,206,328),R4(306,251,357,328)],w=R4(330,292,470,440),k=R4(203,243,306,284),b=365,bx=(190,322),q=300),
('paladin','lung'):dict(h=[(120,-60),(400,-60),(400,120),(345,150),(175,150),(120,120)],g=[R4(160,240,203,300)],w=R4(80,274,196,500),k=R4(306,198,376,324),b=363,bx=(200,322),q=330),
('paladin','truoc'):dict(h=[(120,-60),(400,-60),(400,130),(330,160),(258,172),(188,160),(120,130)],g=[R4(156,246,207,309)],w=R4(80,286,194,500),k=R4(302,212,376,337),b=360,bx=(198,322),q=300),
('mage','truoc'):dict(h=[(130,-60),(345,-60),(345,165),(275,168),(255,172),(225,165),(200,180),(192,234),(130,234)],g=[R4(142,247,196,322),R4(315,223,362,261)],w=R4(312,100,400,294),k=R4(214,227,297,255),b=385,bx=(190,320),q=305),
('mage','lung'):dict(h=[(175,-60),(400,-60),(400,240),(340,240),(318,190),(300,165),(175,165)],g=[R4(156,223,202,262),R4(302,250,358,304)],w=R4(105,105,196,282),k=R4(212,227,295,255),b=385,bx=(190,320),q=330),
('sage','truoc'):dict(h=[(150,-60),(332,-60),(332,155),(312,160),(312,188),(254,192),(150,200)],g=[R4(311,248,353,290),R4(156,268,194,328)],w=[(332,80),(425,80),(425,190),(362,215),(348,420),(312,425),(325,230),(312,188),(312,158),(332,150)],k=R4(214,242,295,279),b=368,bx=(212,302),q=335),
('paladin','trai'):dict(h=[(170,-60),(360,-60),(360,140),(315,165),(268,167),(235,168),(170,140)],g=[R4(176,262,212,308)],w=R4(0,250,176,325),k=R4(276,216,368,340),b=366,bx=(180,336),q=300),
('berserk','trai'):dict(h=[(180,-60),(380,-60),(380,150),(320,168),(290,172),(225,172),(180,140)],g=[R4(186,266,224,316),R4(326,264,374,330)],w=[(40,270),(110,270),(172,270),(198,292),(196,318),(165,340),(165,430),(40,430)],k=R4(232,244,306,290),b=350,bx=(180,348),q=300),
('sage','trai'):dict(h=[(170,-60),(365,-60),(365,172),(320,175),(285,182),(230,183),(175,165)],g=[R4(155,246,201,283),R4(296,272,334,326)],w=[(85,85),(183,85),(190,178),(165,195),(180,250),(206,352),(192,356),(150,260),(130,215),(85,200)],k=R4(211,238,250,282),b=373,bx=(172,308),q=330),
('mage','trai'):dict(h=[(155,-60),(400,-60),(400,238),(318,238),(312,195),(298,165),(268,173),(238,172),(205,170),(158,142)],g=[R4(138,220,182,264),R4(294,268,342,316)],w=[(82,108),(165,108),(166,168),(160,195),(184,264),(160,272),(138,217),(100,192),(82,172)],k=R4(194,234,240,264),b=387,bx=(160,312),q=302),
('archer','trai'):dict(h=[(178,-60),(440,-60),(440,232),(350,232),(338,150),(300,140),(262,165),(215,165),(178,150)],g=[R4(153,218,194,256),R4(290,258,342,318)],w=[(85,20),(186,20),(186,100),(198,225),(192,330),(182,432),(85,432)],k=R4(204,226,264,256),b=350,bx=(167,325),q=290),
('sage','lung'):dict(h=R4(182,-60,375,186),g=[R4(170,242,218,277),R4(329,268,369,318)],w=[(80,80),(182,80),(204,180),(190,235),(212,362),(180,380),(80,240)],k=R4(245,231,317,261),b=368,bx=(218,334),q=340)}
def lech(c,h):# lệch của mỗi cấp so với cấp 01: khớp khuôn mặt, gót lấy theo khớp dọc
    if h=='ngang':C=CL[c];return[(C['dx'][i],C['dy']*(i>2)) for i in range(6)]
    a=o(c,h,0);v=V[c,h];m=dg(v['h'])&(a[...,3]>0);ys,xs=np.where(m);y0,y1,x0,x1=ys.min()+20,ys.max()-4,xs.min()+6,xs.max()-6;p=a[y0:y1,x0:x1].astype(int);R=[(0,0)]
    for i in range(1,6):
        b=o(c,h,i).astype(int);best=None
        for st,cx,cy,r,ry in((3,0,(0 if i<3 else 20),72,33),(1,None,None,3,3)):
            if cx is None:cx,cy=best[1:]
            best=None
            for dy in range(cy-ry,cy+ry+1,st):
                for dx in range(cx-r,cx+r+1,st):
                    Y0,X0=y0+dy,x0+dx
                    if Y0<0 or X0<0 or Y0+p.shape[0]>540 or X0+p.shape[1]>600:continue
                    e=abs(b[Y0:Y0+p.shape[0]:3,X0:X0+p.shape[1]:3]-p[::3,::3]).mean()
                    if best is None or e<best[0]:best=(e,dx,dy)
        R.append(best[1:])
        if best[0]>22:print('  lech kem',c,h,L[i],round(best[0],1),best[1:])
    return R
def giay01(c,h):# vùng chân của bộ cấp 01, nở ra để ôm cả giáp chân to hơn
    v=V[c,h];m=o(c,h,0)[...,3]>0
    if h=='ngang':m=m&~dg(CL[c]['pg'])
    if 'w' in v:m&=~dg(v['w'])
    y=np.arange(540)[:,None];x=np.arange(600)[None];m=m&(x>=v['bx'][0])&(x<=v['bx'][1]);return day(m&(y>=v['b']),dict(paladin=5,berserk=4).get(c,2))&(y>=v['b'])|day(m&(y>=np.where(m.any(1))[0].max()-46),6),day(m&(y>=v['q'])&(y<v['b']+4),3)
# gậy của Hiền triết nhìn từ sau được vẽ nghiêng khác nhau ở bộ có cánh: đường bao và độ lệch bàn tay lấy riêng
RIENG={('sage','lung',3):([(110,105),(175,105),(205,180),(195,198),(178,200),(192,250),(205,350),(212,362),(198,362),(172,262),(160,215),(140,225),(110,180)],(8,-4)),
('sage','lung',4):([(55,110),(122,110),(152,175),(150,198),(132,198),(142,215),(150,255),(158,290),(182,350),(172,356),(145,285),(120,205),(100,225),(85,220),(55,180)],(-26,-5)),
('sage','lung',5):([(40,105),(100,105),(138,175),(135,195),(118,198),(135,255),(142,262),(150,298),(140,300),(110,200),(95,222),(75,218),(40,180)],(-51,-6))}
LV={}
def tamg(p):return sum(q[0] for q in p)/len(p),sum(q[1] for q in p)/len(p)
def lechvk(c,h,i,D,G):# tay cầm của bộ có cánh lệch bao nhiêu so với bộ 16
    if i<3 or 'w' not in V[c,h]:return 0,0
    if (c,h,i) in RIENG:return RIENG[c,h,i][1]
    if (c,h,i) in LV:return LV[c,h,i]
    b=o(c,h,2);f=nhanmon(c,h,2,D,G);M=(f==5)|(f==7);a=o(c,h,i);X0,Y0=D[i][0]-D[2][0],D[i][1]-D[2][1];ys,xs=np.where(M);kk=max(1,len(ys)//700);ys=ys[::kk];xs=xs[::kk];p=b[ys,xs,:3].astype(int);best=(1e9,0,0)
    def thu(ex,ey):
        Y=ys+Y0+ey;X=xs+X0+ex;q=(Y>=0)&(Y<540)&(X>=0)&(X<600);w=np.full(len(ys),160.);z=a[Y[q],X[q]];w[q]=np.where(z[:,3]>0,np.minimum(160,abs(z[:,:3].astype(int)-p[q]).mean(1)),160);return w.mean()+.02*np.hypot(ex,ey)
    for st,R_,Rx in((3,14,99),(1,3,3)):
        cx,cy=best[1:]
        for ey in range(cy-R_,cy+R_+1,st):
            for ex in range(cx-Rx,cx+Rx+1,st):best=min(best,(thu(ex,ey),ex,ey))
    LV[c,h,i]=best[1:];return best[1:]
def nhanmon(c,h,i,D,G):# 1 đầu 2 áo 3 găng tay không 4 giày 5 vũ khí 6 khiên/đai 7 găng tay cầm
    v=V[c,h];q=o(c,h,i);m=q[...,3]>0;dx,dy=D[i];f=np.full(m.shape,2,np.uint8);f[doi(G[0],dx,dy)]=4;f[dg(v['k'],dx,dy)]=6;f[dg(v['h'],dx,dy)]=1
    cam=min(v['g'],key=lambda g:min(np.hypot(tamg(g)[0]-x,tamg(g)[1]-y) for x,y in v.get('w',[(0,0)])+[tamg(v.get('w',[(0,0)]))])) if 'w' in v else None
    if i<3:
        if 'w' in v:f[dg(v['w'],dx,dy)&~(dg(v['h'],dx,dy)&(np.arange(540)[:,None]<150+dy))]=5
        for g in v['g']:f[dg(g,dx,dy)]=7 if g is cam else 3
        return f*m
    # bộ có cánh: phần nằm ngoài dáng đầu, tay, giày, vũ khí của bộ 16 (không cánh) là cánh, đi theo áo
    ex,ey=dx-D[2][0],dy-D[2][1];f2=nhanmon(c,h,2,D,G);wx,wy=lechvk(c,h,i,D,G)
    for g in v['g']:
        if g is not cam:f[dg(g,dx,dy)]=3
    for j,nn in((1,3),(3,3),(4,2),(6,3)):
        k=(f==j)&~day(doi(f2==j,ex,ey),nn)
        if j==1 and c in('paladin','sage'):# vòng hào quang, trâm pha lê ở trên đầu vẫn thuộc mũ
            ys,xs=np.where(doi(f2==1,ex,ey));hx=(xs.min()+xs.max())/2;hy=ys.min()+(xs.max()-xs.min())*.42;yy,xx=np.mgrid[0:540,0:600];k&=np.hypot(xx-hx,yy-hy)>np.where(yy<ys.min()+30,124 if c=='paladin' else 100,90 if c=='paladin' else 0)
        f[k]=2
    if (c,h)==('mage','trai'):# cánh hồng, viền vàng áp sát đuôi tóc tím: tách theo màu, giữ mảng tóc liền với đầu
        r=q[...,:3].astype(int);xx=np.arange(600)[None];k=(f==1)&(xx>305+dx);toc=(f==1)&m&((xx<=305+dx)|(r[...,2]>=r[...,0]-6)&(r[...,1]>72));l=nhan(toc);n=np.bincount(l.ravel());n[0]=0
        f[k&~day(l==n.argmax(),2)]=2
    if 'w' in v:
        f[dg(RIENG[c,h,i][0]) if (c,h,i) in RIENG else day(doi(f2==5,ex+wx,ey+wy),2)&~(f==1)]=5;f[day(doi(f2==7,ex+wx,ey+wy),1)]=7
    if (c,h)==('mage','trai'):r=q[...,:3].astype(int);f[(f==5)&(np.arange(540)[:,None]>172+dy)&(r[...,0]-r[...,1]>60)&(r[...,2]>r[...,1]+20)]=2# vệt cánh hồng lọt vào cán gậy
    return f*m
ND=lambda f:np.dstack([f*30,np.zeros_like(f),np.zeros_like(f),np.where(f>0,255,0).astype(np.uint8)]).astype(np.uint8)
def gma(p):# một chu kỳ bước của một chân, p 0..1: nửa đầu chân bám đất lùi đều về sau, nửa sau nhấc lên đưa ra trước
    p%=1
    if p<.5:return 1-4*p,0.
    u=(p-.5)*2;return -1+2*(u*u*(3-2*u)),sin(pi*u)
def buocchan(a,quan,p,cx,hong,de,A,lift,nhip,mau,ngang):
    """a: RGBA + kênh nhãn. Hai chân là hai lớp riêng, cùng gốc ở hông. Chỉ tính trong khung bao của hình"""
    xs=np.flatnonzero((a[...,3]>0).any(0));x0=max(0,xs[0]-70);x1=min(a.shape[1],xs[-1]+71);out=np.zeros_like(a);b,bob=_buoc(a[:,x0:x1],quan[:,x0:x1],p,cx-x0,hong,de,A,lift,nhip,mau,ngang);out[:,x0:x1]=b;return out,bob
def _buoc(a,quan,p,cx,hong,de,A,lift,nhip,mau,ngang):
    f=a[...,4];H_,W_=f.shape;y=np.arange(H_)[:,None];x=np.arange(W_)[None];chan=(f==4)|quan&(f==2);t=np.clip((y-hong)/(de-hong),0,1.02);t2=np.where(t<1,t**1.15,1);bob=int(round(nhip*abs(sin(2*pi*p))));out=np.zeros_like(a)
    tren=a.copy();tren[chan]=0
    for yy in range(hong,min(H_,de)):# lấp chỗ chân vừa rời đi nếu phía sau là vạt áo
        r=np.flatnonzero(chan[yy]);e=np.flatnonzero(tren[yy,:,4]==2)
        if not len(r) or len(e)<2:continue
        k=np.searchsorted(e,r);ok=(k>0)&(k<len(e));r=r[ok];k=k[ok];q=e[k]-e[k-1]<74;r=r[q];k=k[q];g=np.where(r-e[k-1]<e[k]-r,e[k-1],e[k]);tren[yy,r]=tren[yy,g];tren[yy,r,:3]=(tren[yy,r,:3]*.62).astype(np.uint8)
    L2=[];P=[]
    for k in(0,1):
        s,l=gma(p+.5*k);m=chan&((x<cx+12*(1-t)) if k==0 else (x>=cx-12*(1-t)))
        u=np.clip(np.rint(x-A*s*t2),0,W_-1).astype(int);v=np.broadcast_to(np.clip(np.rint(y+lift*l*t2-(0 if ngang else 9*s*t2)+bob*(1-np.clip(t*1.6,0,1))),0,H_-1).astype(int),u.shape);L2.append((l,a[v,u]*m[v,u][...,None]))
    L2=L2 if ngang<0 else L2[::-1] if ngang else sorted(L2,key=lambda q:-q[0])
    sy=np.clip(y[:,0]+bob,0,H_-1);T=tren[sy];lap=chan[sy]
    for z in(T*lap[...,None],L2[0][1],L2[1][1],T*(~lap)[...,None]):k=z[...,3]>0;out[k]=z[k]
    return out,bob
def dat(z,ax,foot):q=np.zeros((H,W,z.shape[2]),np.uint8);h0=min(540,H-(AY-foot));q[AY-foot:AY-foot+h0,AX-ax:AX-ax+600]=z[:h0];return q
def khung3(c,chi):# mọi khung của 6 cấp: {tấm:{tên:[(màu,nhãn,điểm) x6]}}
    R={'n':{},'g':{},'b':{},'r':{}};C=CL[c];CT=os.environ.get('TAM','ngbr')
    D=lech(c,'ngang');G=giay01(c,'ngang');v=V[c,'ngang']
    for i in(chi,) if 'n' in CT else ():
        B=Bo(c,i);dx,dy=D[i];ax=C['chan']+dx;foot=C['foot']+dy
        f=np.full((540,600),2,np.uint8);f[doi(G[0],dx,dy)]=4;f[dg(v['k'],dx,dy)]=6;f[dg(v['h'],dx,dy)]=1;ft=f.copy()
        # tay cầm vũ khí đã tách riêng: trên thân chỉ còn tay kia
        gs=v['g'];tayg=gs[0] if c in('paladin','berserk') else gs[1];thang=[g for g in gs if g is not tayg]
        for g in thang:ft[dg(g,dx,dy)]=3
        fy=np.full((540,600),5,np.uint8);yy=np.arange(540)[:,None];xx=np.arange(600)[None]
        gm=dg(tayg,dx,dy);fy[gm]=7
        if c in('paladin','berserk'):fy[:tayg[0][1]+dy]=2
        else:fy[:,:tayg[0][0]+dx]=2
        LT=dat(np.dstack([ft]*4),ax,foot)[...,0];LY=dat(np.dstack([fy]*4),ax,foot)[...,0];Q=dat(np.dstack([doi(G[1],dx,dy)]*4),ax,foot)[...,0]>0
        mau=(B.than,B.tay,getattr(B,'sau',None),B.du);ln=lambda z,l:ND(l*(z[...,3]>0))
        du=np.array(B.du);nhn=(ln(B.than,LT),ln(B.tay,LY),None if mau[2] is None else ln(mau[2],np.where(np.arange(H)[:,None]>270+AY-foot+dy,3,2).astype(np.uint8)*np.ones((1,W),np.uint8)),Image.fromarray(ln(du,np.full((H,W),2,np.uint8))))
        tl=LT*(B.than[...,3]>0);bc=[]
        for p in range(8):z5,bob=buocchan(np.dstack([B.than,tl]),Q,p/8,B.tx,v['q']+dy+AY-foot,AY,56,34,7,True,True);bc.append(((z5[...,:4],bob),(ND(z5[...,4]),bob)))
        T=bo(c)
        for p in range(8):T['di%d'%p]=D27(ng=12,g=(16 if c in('paladin','berserk') else 5)*sin(p/8*2*pi),l=-12+4*sin(p/4*2*pi))
        TG={}
        for d_,s_ in(('p',1),('n',-1)):
            for k in range(4):
                for ten,goc in(('dung','dung%d'%k),('thu','thu%d'%(k//2))):z=list(T[goc]);z[7]=s_*[5,9,13,9][k];TG[ten+d_+str(k)]=(z,goc)
        def ve(w,z,goc,lop):
            B.than,B.tay,sau,B.du=w[0],w[1],w[2],w[3]
            if sau is not None:B.sau=sau
            z=list(z)
            if goc[:2]=='di':(B.than,bob)=bc[int(goc[2])][lop];z[6]-=bob
            if goc=='nga':r=B.nga(38,-20)
            elif goc=='nam':r=B.nga(84,0)
            elif c=='archer':r=B.cung(*z,*KEO.get(goc,()))
            else:r=B.ve(*z)
            return r
        T.update(nga=(0,)*8,nam=(0,)*8)
        for tam,X in(('n',{k:(z,k) for k,z in T.items()}),('g',TG)):
            for k,(z,goc) in X.items():
                q,K=ve(mau,z,goc,0);qn,_=ve(nhn,z,goc,1);R[tam].setdefault(k,[]).append((np.array(q),gn(np.array(qn)),K))
        cz=B.canh;R['n'].setdefault('canh',[]).append((cz if cz is not None else np.zeros((H,W,4),np.uint8),np.where((cz if cz is not None else np.zeros((H,W,4),np.uint8))[...,3]>0,2,0).astype(np.uint8),list(B.lung)))
    for h,t in(('truoc','t'),('lung','l'),('trai','r')):
        if not co(c,h) or (c,h) not in V or ('r' if t=='r' else 'b') not in CT:continue
        kho=R['r' if t=='r' else 'b']
        D=lech(c,h);G=giay01(c,h);v=V[c,h];a0=o(c,h,0);m0=(a0[...,3]>0)&(np.arange(540)[:,None]>=v['b'])&(np.arange(600)[None]>=v['bx'][0])&(np.arange(600)[None]<=v['bx'][1]);ys,xs=np.where(m0);foot0=ys.max();cx0=(xs[ys>foot0-14].min()+xs[ys>foot0-14].max())/2;dinh=np.where((a0[...,3]>0).any(1))[0][0];print(' ',c,h,'lech',D,'de',foot0,'tam',cx0,'cao',foot0-dinh)
        # cùng chiều cao với hình nghiêng
        for i in(chi,):
            dx,dy=D[i];a=o(c,h,i);f=nhanmon(c,h,i,D,G);wx,wy=lechvk(c,h,i,D,G);R['o_'+t]=(-wx if c=='paladin' and h=='lung' else wx,wy);Q=doi(G[1],dx,dy)&(f==2);cx=cx0+dx;foot=foot0+dy
            if c=='paladin' and h=='lung':a=a[:,::-1].copy();f=f[:,::-1].copy();Q=Q[:,::-1].copy();cx=599-cx
            ax=int(round(cx));a=dat(a,ax,foot);f=dat(np.dstack([f]*4),ax,foot)[...,0];Q=dat(np.dstack([Q]*4),ax,foot)[...,0]>0;hg=v['q']+dy+AY-foot;yy,xx=np.mgrid[0:H,0:W];cao=np.clip((AY-yy)/C['cao'],0,1.4)
            for k in range(4):
                nh=[0,2,4,2][k];sy=np.clip(np.rint(yy-nh*tron(cao*2.2)),0,H-1).astype(int);kho.setdefault(t+'dung%d'%k,[]).append((a[sy,xx],f[sy,xx],[]))
            for p in range(8):
                z,_=buocchan(np.dstack([a,f]),Q,p/8,AX,hg,AY,*((-56,34,7,True,-1) if t=='r' else (0,38,7,True,False)));kho.setdefault(t+'di%d'%p,[]).append((z[...,:4],z[...,4],[]))
    return R
D27=D
def gn(a):# đọc lại nhãn từ hình nhãn; nét vẽ thêm (dây cung, mũi tên) thuộc vũ khí
    r=a[...,0].astype(int);ok=(a[...,1]==0)&(a[...,2]==0)&(r%30==0)&(r>0);return (np.where(ok,r//30,5)*(a[...,3]>0)).astype(np.uint8)
T=.5
h2=lambda a:np.array(Image.fromarray(a).resize((int(W*T),int(H*T)),Image.BOX))
def nho(a,f):
    z=h2(a);z[z[...,3]<120]=0;z[...,3][z[...,3]>0]=255;g=f[1::2,1::2].copy()
    for b in(f[::2,::2],f[1::2,::2],f[::2,1::2]):g=np.where(g==0,b,g)
    g[z[...,3]==0]=0;z[g==0]=0;ys,xs=np.where(g)
    if not len(ys):return None
    b=(int(xs.min()),int(ys.min()),int(xs.max())+1,int(ys.max())+1);return b,z[b[1]:b[3],b[0]:b[2]],g[b[1]:b[3],b[0]:b[2]]
def lam(q):
    c,i=q;R=khung3(c,i);return {t:{k:(nho(*S[0][:2]),S[0][2]) for k,S in X.items()} for t,X in R.items() if t[0]!='o'}|{t:X for t,X in R.items() if t[0]=='o'}
def goi(c,OUT,FF):
    J={'_h':round(CL[c]['cao']*T),'_m':CL[c]['mat'],'_s':{},'_o':{}};PAL=[];jf=OUT+'/m_%s.json'%c
    if os.path.exists(jf) and 'TAM' in os.environ:J=json.load(open(jf));PAL=J['_p']
    for tam in[k for k in 'ngbr' if FF[0][k]]:
        x=y=rh=0;WW=2000;P={};E={}
        for k in FF[0][tam]:
            Z=[F[tam][k][0] for F in FF];b=[f(z[0][n] for z in Z if z) for n,f in enumerate((min,min,max,max))];w,h=b[2]-b[0],b[3]-b[1]
            if x+w+2>WW:x=0;y+=rh+2;rh=0
            P[k]=[x,y,w,h,round(AX*T-b[0],1),round(AY*T-b[1],1)]+[round(float(v*T-b[n%2]),1) for n,v in enumerate(FF[2][tam][k][1])];E[k]=(x-b[0],y-b[1],Z);x+=w+2;rh=max(rh,h)
        HH=y+rh
        for i in range(6):
            A=np.zeros((HH,WW,4),np.uint8);G=np.zeros((HH,WW),np.uint8)
            for x_,y_,Z in E.values():
                if Z[i]:b,z,g=Z[i];A[y_+b[1]:y_+b[3],x_+b[0]:x_+b[2]]=z;G[y_+b[1]:y_+b[3],x_+b[0]:x_+b[2]]=g
            n='%s_%s%s'%(c,tam,L[i]);Image.fromarray(A).save(OUT+'/m_%s2d.webp'%n,quality=88,alpha_quality=100,method=3);Image.fromarray(np.dstack([G*30]*3)).save(OUT+'/ml_%s2d.webp'%n,lossless=True,method=3)
            if tam=='n':v=A[A[...,3]>0][:,:3];v=v[::max(1,len(v)//60000)];PAL.append(Image.fromarray(v.reshape(1,-1,3)).quantize(72,Image.MEDIANCUT,kmeans=2).getpalette()[:216])
        P['_wh']=[WW,HH];J['_s'][tam]=P;print(c,tam,WW,HH,flush=True)
    J['_o'].update({t[2]:[[round(v*T) for v in F[t]] for F in FF] for t in FF[0] if t[0]=='o'});J['_p']=PAL;json.dump(J,open(jf,'w'),separators=(',',':'))
def chong(X,b,O=None):# X[cấp]=(màu,nhãn); b: cấp của từng món {1..6}; O[cấp] độ lệch tay cầm. Cùng cách ghép với trong game
    a2,f2=X[b[2]];out=np.zeros_like(a2)
    for j in(2,4,6,1,3,5,7):
        t=b[3 if j==7 else j];a,f=X[t];k=f==j;z=a*k[...,None]
        if O and j in(5,7):z=doi(z,O[b[2]][0]-O[t][0],O[b[2]][1]-O[t][1])
        k=z[...,3]>0;out[k]=z[k]
    lo=(out[...,3]==0)&(f2>0)
    for y in np.flatnonzero(lo.any(1)):
        e=np.flatnonzero(f2[y]==2)
        if len(e)<2:continue
        r=np.flatnonzero(lo[y]);k=np.searchsorted(e,r);q=(k>0)&(k<len(e));r=r[q];k=k[q];q=e[k]-e[k-1]<44;r=r[q];k=k[q];out[y,r]=a2[y,np.where(r-e[k-1]<e[k]-r,e[k-1],e[k])]
    return out
if __name__=='__main__':
    from multiprocessing import Pool
    OUT=sys.argv[1]
    with Pool(4) as po:
        for c in sys.argv[2:] or LOP:goi(c,OUT,po.map(lam,[(c,i) for i in range(6)],1))
