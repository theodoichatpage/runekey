"""Bảng Pixel2027 → từng bộ 512x530 nền trong suốt, viền cứng. Cắt theo x=490/980, y=494."""
import numpy as np,sys
from PIL import Image,ImageDraw
import os,io,base64
P=next((p for p in(os.environ.get('RK_NGUON','')+'/Pixel2027/','C:/Users/PC/Documents/ChatGPT/Runekey/Pixel2027/') if os.path.isdir(p)),os.path.dirname(os.path.abspath(__file__))+'/../../nguon-codex/Pixel2027/')
def mo(f):return Image.open(f) if os.path.exists(f) else Image.open(io.BytesIO(base64.b64decode(''.join(open(f+'.b64').read().split()))))
L=['01','06','16','28','45','60'];LOP=('paladin','berserk','mage','sage','archer')
def nhan(m):
    P=[0];L=np.zeros(m.shape,int);cu=[]
    def g(i):
        while P[i]!=i:P[i]=P[P[i]];i=P[i]
        return i
    for y,r in enumerate(m):
        e=np.flatnonzero(np.diff(np.concatenate(([0],r.astype(np.int8),[0]))));nay=[]
        for x0,x1 in zip(e[::2],e[1::2]):
            k=0
            for u0,u1,j in cu:
                if u0<x1 and u1>x0:
                    j=g(j)
                    if k:P[max(j,k)]=min(j,k);k=min(j,k)
                    else:k=j
            if not k:k=len(P);P.append(k)
            L[y,x0:x1]=k;nay.append((x0,x1,k))
        cu=nay
    return np.array([g(i) for i in range(len(P))])[L]
KHO={}
def bang(c):
    if c in KHO:return KHO[c]
    a=np.array(mo(P+c+'.png').convert('RGBA'));A=a[...,3]
    if A.min()>30:# nền trắng còn sót: loang từ mép qua vùng sáng, dừng ở nét viền
        r=a[...,:3].astype(int);mn=r.min(2);mx=r.max(2);sang=(mn>196)&(mx-mn<58);l=nhan(sang);bia=set(np.unique(np.concatenate([l[0],l[-1],l[:,0],l[:,-1]])))-{0};nen=np.isin(l,list(bia))
        # khoảng hở bị viền bao kín (giữa hai chân, trong vòng hào quang): trắng phẳng và alpha thấp
        n=np.bincount(l.ravel());tA=np.bincount(l.ravel(),A.ravel())/np.maximum(n,1)
        for j in range(1,len(n)):
            if n[j]>40 and j not in bia and tA[j]<228:nen|=l==j
        A=np.where(nen,0,255)
        for _ in range(1):# bỏ quầng nhạt dính ngoài viền
            k=A==0;t=np.zeros_like(k);t[1:]|=k[:-1];t[:-1]|=k[1:];t[:,1:]|=k[:,:-1];t[:,:-1]|=k[:,1:];A=np.where(t&(mn>150)&(mx-mn<80),0,A)
    a[...,3]=np.where(A>110,255,0);l=nhan(a[...,3]>0);n=np.bincount(l.ravel());a[...,3][np.isin(l,np.flatnonzero(n<14))]=0;a[a[...,3]==0]=0;KHO[c]=a;return a
def o(c,i):# trả về ô 560x540, chân ở y=foot; toạ độ x gốc trừ mốc trái ô
    a=bang(c);X=[0,480,950,1536] if c=='archer' else [0,490,980,1536];Y=[0,494,1024];s=a[Y[i//3]:Y[i//3+1],X[i%3]:X[i%3+1]][:,:600];q=np.zeros((540,600,4),np.uint8);q[5:5+s.shape[0],:s.shape[1]]=s;return q
if __name__=='__main__':
    for c in sys.argv[1:] or LOP:
        S=Image.new('RGB',(1680,1080),(96,120,84));d=ImageDraw.Draw(S)
        for i in range(6):
            q=o(c,i);m=q[...,3]>0;ys,xs=np.where(m);f=np.where(m[ys.max()-12:ys.max()+1].any(0))[0];print(c,L[i],'x',xs.min(),xs.max(),'y',ys.min(),ys.max(),'chan',f.min(),f.max());p=Image.fromarray(q);S.paste(p,(i%3*560,i//3*540),p)
            for v in range(0,560,50):
                x,y=i%3*560,i//3*540;C=(255,255,0) if v%100==0 else (170,175,90)
                d.line([(x+v,y),(x+v,y+539)],fill=C);d.text((x+v+2,y),str(v),fill='white')
                if v<540:d.line([(x,y+v),(x+559,y+v)],fill=C);d.text((x,y+v),str(v),fill='white')
        S.save('b_%s.png'%c)
