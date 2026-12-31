"""Nguồn hình ba hướng của Pixel2027: o(lớp, hướng, cấp) → ô 600x540 nền trong. hướng: ngang, truoc, lung"""
import numpy as np,base64,io,os
import tach27
from tach27 import nhan,L,LOP
from PIL import Image
N='C:/Users/PC/Documents/ChatGPT/Runekey/RK31QA/NhanVat/'
if not os.path.isdir(N):N=os.path.dirname(os.path.abspath(__file__))+'/../../nguon-codex/NhanVat/'
KHO={}
def co(c,h):return h=='ngang' or os.path.exists(N+f'{c}-{h}.png') or os.path.exists(N+f'{c}-{h}.png.b64')
def bang(c,h):
    if (c,h) in KHO:return KHO[c,h]
    f=N+f'{c}-{h}.png'
    if os.path.exists(f+'.b64'):m=Image.open(io.BytesIO(base64.b64decode(''.join(open(f+'.b64').read().split()))))
    else:m=Image.open(f)
    a=np.array(m.convert('RGBA'))
    if a[0,0,3]>110 or a[2,700,3]>110:# nền trắng đục (Mage chính diện): loang từ mép qua vùng sáng nhạt, dừng ở nét viền
        r=a[...,:3].astype(int);mn=r.min(2);mx=r.max(2);sang=(mn>200)&(mx-mn<34);l=nhan(sang);bia=set(np.unique(np.concatenate([l[0],l[-1],l[:,0],l[:,-1]])))-{0};nen=np.isin(l,list(bia))
        n=np.bincount(l.ravel());bt=np.bincount(l.ravel(),(mn>246).ravel())/np.maximum(n,1)
        for j in range(1,len(n)):
            if n[j]>60 and j not in bia and bt[j]>.92:nen|=l==j # khe kín giữa tay và thân
        for _ in range(3):
            t=np.zeros_like(nen);t[1:]|=nen[:-1];t[:-1]|=nen[1:];t[:,1:]|=nen[:,:-1];t[:,:-1]|=nen[:,1:];nen|=t&(mn>165)&(mx-mn<46)
        a[...,3]=np.where(nen,0,255)
    if (c,h)==('archer','trai'):# trắng đục còn kẹt trong lòng cung và khe tay
        r=a[...,:3].astype(int);l=nhan((a[...,3]>110)&(r.min(2)>222)&(r.max(2)-r.min(2)<16));n=np.bincount(l.ravel());n[0]=0;k=np.isin(l,np.flatnonzero(n>420))
        for _ in range(2):t=np.zeros_like(k);t[1:]|=k[:-1];t[:-1]|=k[1:];t[:,1:]|=k[:,:-1];t[:,:-1]|=k[:,1:];k|=t&(r.min(2)>170)&(r.max(2)-r.min(2)<40)
        a[k]=0
    a[...,3]=np.where(a[...,3]>110,255,0);l=nhan(a[...,3]>0);n=np.bincount(l.ravel());a[...,3][np.isin(l,np.flatnonzero(n<14))]=0;a[a[...,3]==0]=0;KHO[c,h]=a;return a
def khe(a):# mốc cắt theo khoảng trống thật giữa các ô
    m=a[...,3]>0;y=430+int(np.argmin(m[430:580].sum(1)));y=int(np.mean([v for v in range(430,580) if m[v].sum()==m[y].sum()]));X=[]
    for r in(m[:y],m[y:]):
        s=r.sum(0);k=[0]
        for t in(512,1024):
            z=s[t-70:t+70];w=np.flatnonzero(z==z.min());k.append(t-70+int(w[len(w)//2]))
        X.append(k+[1536])
    return y,X
def o(c,h,i):
    if h=='ngang':return tach27.o(c,i)
    a=bang(c,h);y,X=khe(a);r=i//3;Y=[0,y,1024];s=a[Y[r]:Y[r+1],X[r][i%3]:X[r][i%3+1]][:,:600];q=np.zeros((540,600,4),np.uint8);q[2:2+s.shape[0],:s.shape[1]]=s[:538];return q
def moc(q):# tâm hai chân và đế
    m=q[...,3]>0;ys=np.where(m.sum(1)>8)[0];f=ys.max();x=np.where(m[f-10:f+1].any(0))[0];return (x.min()+x.max())/2,f
def luoi(q,T=1.0):
    from PIL import ImageDraw
    S=Image.new('RGB',(600,540),(96,120,84));p=Image.fromarray(q);S.paste(p,(0,0),p);d=ImageDraw.Draw(S)
    for v in range(0,600,50):
        C=(255,255,0) if v%100==0 else (150,160,80);d.line([(v,0),(v,539)],fill=C);d.text((v+2,0),str(v),fill='white')
        if v<540:d.line([(0,v),(599,v)],fill=C);d.text((0,v),str(v),fill='white')
    return S
