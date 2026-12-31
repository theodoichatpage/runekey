"""Pixel31 → khung hoạt ảnh. Mỗi bộ chỉ có 1 dáng đứng: tách tay+vũ khí, uốn chân và vạt áo, không vẽ lại chi tiết nào."""
import numpy as np,json,sys,os
from math import sin,cos,pi,radians
from PIL import Image,ImageDraw
from tach import o,Y,L
W,H,AX,AY=900,860,450,720
CL={ # đa giác tay+vũ khí, khớp xoay, chuôi→mũi vũ khí (tọa độ hàng trên, cấp 01); dx theo cột, dy hàng dưới; hông
 'paladin':dict(lat=1,pg=[(206,183),(248,183),(241,235),(224,286),(98,416),(76,372),(172,238)],pv=(238,190),vk=(205,262,122,388),dx=[0,-39,-75,0,-39,-75],dy=38,hong=290,chan=289,tach=297),
 'berserk':dict(lat=0,pg=[(313,24),(456,24),(456,172),(400,172),(394,443),(326,443),(341,244),(304,240),(302,198),(344,194),(346,160),(326,146),(313,120)],pv=(304,190),vk=(366,214,382,70),dx=[0,-12,-24,0,-8,-17],dy=25,hong=300,chan=245,tach=232),
 'mage':dict(lat=0,pg=[(355,74),(398,74),(400,135),(380,150),(381,200),(364,474),(340,474),(352,262),(318,258),(316,184),(344,182),(357,165),(355,112)],pv=(318,196),vk=(365,184,375,98),dx=[0]*6,dy=24,hong=290,chan=262,tach=247),
 'sage':dict(lat=0,pg=[(308,28),(400,28),(400,96),(356,140),(354,165),(355,202),(327,468),(301,468),(321,256),(295,252),(296,172),(325,165),(333,150),(333,125),(308,92)],pv=(298,186),vk=(340,182,352,80),dx=[0]*6,dy=23,hong=290,chan=250,tach=232)}
# dáng: nghiêng(px ở đỉnh đầu, + là tới trước), nhún, co chân, pha bước(None=đứng), góc tay(+ là giơ ra sau), tay dx, dy, lay áo
def D(ng=0,nh=0,co=0,b=None,g=0,x=0,y=0,l=0):return ng,nh,co,b,g,x,y,l
def bo(c):
    R={}
    for i in range(4):R['dung%d'%i]=D(nh=[0,2,4,2][i],g=[0,1,2,1][i],y=[0,1,3,1][i],l=[0,5,0,-5][i])
    for i in range(8):R['di%d'%i]=D(ng=12,b=i/8*2*pi,g=5*sin(i/8*2*pi)+(6 if c=='paladin' else -3),l=-14+4*sin(i/4*2*pi))
    if c=='paladin':R.update(thu0=D(8,8,g=30),thu1=D(8,12,g=33),vung0=D(-10,6,g=75),vung1=D(-22,8,g=125),vung2=D(-26,6,g=142),chem0=D(26,14,g=78,x=4),chem1=D(40,20,g=50,x=4,l=-16),chem2=D(36,20,g=14,x=4,l=-10),hoi=D(18,10,g=18),
        nhay=D(-8,0,30,g=138,l=14),phep0=D(-14,4,g=100),phep1=D(-18,0,g=150,y=-8),phep2=D(-18,0,g=154,y=-10,l=10),dau0=D(-34,8,g=-14),dau1=D(-22,12,g=4))
    elif c=='berserk':R.update(thu0=D(10,10,g=-6),thu1=D(10,15,g=-9),vung0=D(-10,6,g=18),vung1=D(-24,8,g=52,x=-24,y=-26),vung2=D(-30,6,g=64,x=-30,y=-34),chem0=D(26,14,g=-38,x=8),chem1=D(46,26,g=-76,x=16,l=-16),chem2=D(42,28,g=-92,x=14,l=-10),hoi=D(22,14,g=-40),
        nhay=D(-12,0,32,g=62,x=-30,y=-34,l=14),phep0=D(-14,6,g=20,y=-10),phep1=D(-20,0,g=56,x=-26,y=-32),phep2=D(-22,0,g=64,x=-30,y=-36,l=10),dau0=D(-34,8,g=16),dau1=D(-22,12,g=6))
    else:R.update(thu0=D(6,5,g=-7),thu1=D(6,9,g=-9),vung0=D(-8,4,g=6,y=-10),vung1=D(-14,2,g=12,y=-22),vung2=D(-16,2,g=14,y=-26),chem0=D(16,8,g=-24,x=8,y=-10),chem1=D(26,10,g=-42,x=14,y=-4,l=-16),chem2=D(22,10,g=-34,x=10,l=-10),hoi=D(10,6,g=-16),
        nhay=D(-6,0,18,g=6,y=-26,l=16),phep0=D(-6,0,8,g=2,y=-22,l=8),phep1=D(-10,0,16,g=4,y=-38,l=16),phep2=D(-10,0,16,g=6,y=-40,l=22),dau0=D(-30,6,g=12),dau1=D(-20,10,g=6))
    return R
def tron(t):t=np.clip(t,0,1);return t*t*(3-2*t)
def nhan(m):# nhãn vùng liền nhau
    P=[0];L=np.zeros(m.shape,int);cu=[]
    def g(i):
        while P[i]!=i:P[i]=P[P[i]];i=P[i]
        return i
    for y,r in enumerate(m):
        e=np.flatnonzero(np.diff(np.concatenate(([0],r.astype(np.int8),[0]))));nay=[]
        for x0,x1 in zip(e[::2],e[1::2]):
            k=0
            for u0,u1,j in cu:
                if u0<=x1 and u1>=x0:
                    j=g(j)
                    if k:P[max(j,k)]=min(j,k);k=min(j,k)
                    else:k=j
            if not k:k=len(P);P.append(k)
            L[y,x0:x1]=k;nay.append((x0,x1,k))
        cu=nay
    return np.array([g(i) for i in range(len(P))])[L]
def vun(k,m):# mảnh nhỏ dính nhầm vào vũ khí thì trả về thân (trừ viên ngọc trên đầu trượng)
    l=nhan(k&m);n=np.bincount(l.ravel())
    for j in range(1,len(n)):
        if n[j]<260:k[l==j]=False
class Bo:
    def __init__(s,c,i):
        C=CL[c];a=o(c,i);h=a.shape[0];dx=C['dx'][i];dy=C['dy']*(i>2);m=a[...,3]>0;foot=np.where(m)[0].max()
        k=Image.new('L',(512,h));ImageDraw.Draw(k).polygon([(x+dx,y+dy) for x,y in C['pg']],fill=1);k=(np.array(k)>0)
        if c in('mage','sage'):# dưới tay áo chỉ lấy đúng màu gậy, trả vạt áo về cho thân
            v=a[...,:3].astype(int);yy=np.arange(h)[:,None]>258+dy;lum=v.sum(2)/3
            la=(lum>105)|((v[...,1]>v[...,0]+2)) if c=='sage' else (lum>92)|(v[...,2]>v[...,0]+26)
            k&=~(yy&la)
        vun(k,m)
        tay=a*(k&m)[...,None];than=a.copy();than[k]=0
        # vá chỗ tay che thân: chỉ khi hai bên cùng hàng đều còn thân
        for y in range(h):
            xs=np.where(k[y])[0]
            if not len(xs):continue
            e=np.where(than[y,:,3]>0)[0]
            if not len(e):continue
            for x in xs:
                j=np.searchsorted(e,x);
                if 0<j<len(e) and e[j]-e[j-1]<64:than[y,x]=than[y,e[j-1] if x-e[j-1]<e[j]-x else e[j]]
        than[np.isin(nhan(than[...,3]>0),[j for j,n in enumerate(dem) if n<900]) if (dem:=np.bincount(nhan(than[...,3]>0).ravel())) is not None else 0]=0
        ax=C['chan']+dx;s.tx=(AX-(C['tach']-C['chan'])) if C['lat'] else AX+C['tach']-C['chan']
        def dat(z,ax,pt):
            if C['lat']:z=z[:,::-1];ax=511-ax;pt=[(511-x,y) for x,y in pt]
            q=np.zeros((H,W,4),np.uint8);q[AY-foot:AY-foot+h,AX-ax:AX-ax+512]=z;return q,[(x+AX-ax,y+AY-foot) for x,y in pt]
        v=C['vk'];s.than,_=dat(than,ax,[]);s.tay,(s.pv,s.v0,s.v1)=dat(tay,ax,[(C['pv'][0]+dx,C['pv'][1]+dy),(v[0]+dx,v[1]+dy),(v[2]+dx,v[3]+dy)])
        s.hong=C['hong']+dy+AY-foot;s.dinh=AY-(foot-(22 if c!='berserk' else 12)-dy);s.c=c
    def uon(s,ng,nh,co,b,l):
        y,x=np.mgrid[0:H,0:W].astype(np.float32);cao=(AY-y)/(AY-s.dinh);chan=tron((y-s.hong)/(AY-s.hong));ph=1/(1+np.exp(-np.clip((x-s.tx)/(12-7*chan),-40,40)))
        X=x-ng*np.clip(cao,0,1.3)**1.25;Yy=y-nh*tron(cao*2.2)
        if b is not None:
            A,Hh=(40,30) if s.c in('paladin','berserk') else (30,22)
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
        t=Image.fromarray(s.tay).rotate(g,Image.NEAREST,center=s.pv,translate=(px-s.pv[0],py-s.pv[1]))
        if s.c=='berserk' and g>30:t.paste(q,(0,0),q);q=t # vắt rìu ra sau vai
        else:q.paste(t,(0,0),t)
        r=radians(g);K=[]
        for x,y in(s.v0,s.v1):
            dx,dy=x-s.pv[0],y-s.pv[1];K+=[px+dx*cos(r)+dy*sin(r),py-dx*sin(r)+dy*cos(r)]
        return q,K
    def nga(s,g,ng):# ngã ngửa: xoay cả người quanh gót, thả tay cầm vũ khí
        q,K=s.ve(ng,0,0,None,{'paladin':-40,'berserk':-22}.get(s.c,-20) if g>60 else 10,0,0,0);z=Image.new('RGBA',(W+600,H));z.paste(q,(420,0));z=z.rotate(g,Image.NEAREST,center=(AX+390,AY-20))
        a=np.array(z);m=a[...,3]>0;a=np.roll(a,AY-np.where(m)[0].max(),0);f=0 if g<60 else 190
        return Image.fromarray(a[:,420-f:420-f+W]),[]
def khung(c,i):
    B=Bo(c,i);R={n:B.ve(*d) for n,d in bo(c).items()};R['nga']=B.nga(38,-20);R['nam']=B.nga(84,0);return R
if __name__=='__main__':
    for c in sys.argv[1:] or Y:
        o2=Image.new('RGB',(9*230,8*230),(120,130,110))
        for r,i in enumerate((3,5)):
            for k,(n,(q,K)) in enumerate(khung(c,i).items()):
                p=q.crop((40,60,860,740)).resize((277,230),Image.BOX);x,y=k%9*230-24,(k//9+r*4)*230;o2.paste(p,(x,y),p);ImageDraw.Draw(o2).text((x+30,y+2),n+' '+L[i],fill='yellow')
        o2.save('k_%s.png'%c)
