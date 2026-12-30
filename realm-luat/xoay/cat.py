"""Cắt bảng dáng nền hồng thành atlas có mốc chân. python cat.py <lớp>  (đọc bang-<lớp>.png, bang-<lớp>-di.png, bang-<lớp>-danh.png nếu có)"""
import sys,json
import numpy as np
from PIL import Image
NG=.36                                     # ngưỡng tách nền; lớp không có màu tím thì siết chặt hơn
def tach(m):
    a=np.asarray(m.convert('RGB')).astype(float).copy();a[:,1354:]=(255,0,255)
    r,g,b=a[...,0],a[...,1],a[...,2];k=(np.minimum(r,b)-g)/255
    op=k<NG                                   # viền cứng kiểu pixel, không nửa trong suốt
    # sát mép (3 điểm): tím là màu nền lấn vào, kéo về màu thật
    e=~op
    for _ in range(3):
        q=e.copy();q[1:]|=e[:-1];q[:-1]|=e[1:];q[:,1:]|=e[:,:-1];q[:,:-1]|=e[:,1:];e=q
    ex=np.where(e,np.clip(np.minimum(r,b)-g-4,0,255),0)
    a[...,0]-=ex;a[...,2]-=ex*.8
    vien=op&(ex>40);a[vien]*=.62               # điểm từng pha nền thành nét viền tối
    return Image.fromarray(np.dstack([a,op*255.]).astype('uint8'),'RGBA')
def nhan(a):
    H,W=a.shape;lab=np.zeros((H,W),int);n=0;sz={};tx={}
    for y0,x0 in zip(*np.nonzero(a)):
        if lab[y0,x0]:continue
        n+=1;st=[(y0,x0)];lab[y0,x0]=n;c=sy=sx=0
        while st:
            y,x=st.pop();c+=1;sy+=y;sx+=x
            for v,u in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
                if 0<=v<H and 0<=u<W and a[v,u] and not lab[v,u]:lab[v,u]=n;st.append((v,u))
        sz[n]=c;tx[n]=(sy/c,sx/c)
    return lab,sz,tx
def khoi(m):
    """giữ cụm lớn nhất và các cụm gần nó: bỏ mẩu lấn từ ô bên và dấu sao"""
    a=np.asarray(m)[...,3]>60;lab,sz,_=nhan(a)
    big=max(sz,key=sz.get);q=np.asarray(m).copy()
    keep=np.isin(lab,[k for k,v in sz.items() if v>sz[big]*.02 or k==big]);
    from PIL import ImageFilter
    kk=np.asarray(Image.fromarray((keep*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)))>0
    q[~kk]=0;return Image.fromarray(q,'RGBA')
def chan(m):
    """x giữa hai chân: phần 9% thấp nhất"""
    a=np.asarray(m)[...,3]>120;ys=np.nonzero(a.any(1))[0];b=ys[-1];xs=np.nonzero(a[int(b-(b-ys[0])*.09):b+1].any(0))[0]
    return (xs[0]+xs[-1])/2,b+1
T='truoc sau buoc chay nhay ngoi nam nga lolung dam dang vay gong be gay thu riu khien quy treo'.split()
BO={'paladin':[],'mage':['be','thu','riu','treo'],'sage':['be','thu','riu','treo'],'berserk':T}   # dáng không hợp lớp thì bỏ
DANH='truoc thu vung dam nhay bo nga nam'.split()
def o8(f):
    """8 hình trong bảng 4x2: chia theo tâm của từng cụm, để gậy hay rìu vươn qua ranh giới ô không bị cụt"""
    d=tach(Image.open(f));w,h=d.width/4,d.height/2;q=np.asarray(d);lab,sz,tx=nhan(q[...,3]>60);mx=max(sz.values());R=[]
    for i in range(8):
        k=[n for n,(y,x) in tx.items() if sz[n]>mx*.012 and int(y//h)*4+int(x//w)==i];b=q.copy();b[~np.isin(lab,k)]=0;R.append(Image.fromarray(b,'RGBA'))
    return R
def cao(q):b=q.getbbox();return b[3]-b[1]
def co(q,z):return q.resize((round(q.width*z),round(q.height*z)),Image.LANCZOS)
if __name__=='__main__':
    import os
    C=sys.argv[1];NG={'sage':.17,'berserk':.17}.get(C,.36);D=os.path.dirname(os.path.abspath(__file__))+'/';L=[];m=tach(Image.open(D+'bang-%s.png'%C));G={}
    for i,t in enumerate(T):
        # hàng của bảng này không chia đều: chân các hàng ở ~ 237, 401, 566, 730
        y=[62,240,406,572][i//5];y2=[240,406,572,740][i//5];x=i%5*272
        G[t]=khoi(m.crop((x,y,x+272,y2)))
        if t not in BO[C]:L.append((t,G[t]))
    # cùng cỡ với dáng đứng: theo chiều cao trung vị
    Q=o8(D+'bang-%s-di.png'%C);z=cao(G['buoc'])/sorted(map(cao,Q))[4]
    L+=[(('di%d' if i<4 else 'ln%d')%(i%4),co(q,z)) for i,q in enumerate(Q)]
    if os.path.exists(D+'bang-%s-danh.png'%C):
        Q=o8(D+'bang-%s-danh.png'%C);z=cao(G['truoc'])/cao(Q[0]);L+=[(t,co(q,z)) for t,q in zip(DANH,Q)]
    J={};x=y=rh=0;at=Image.new('RGBA',(1024,1600))
    for t,q in L:
        ax,ay=chan(q);b=q.getbbox();ax=(b[0]+b[2])/2 if t in('nam','nhay') else ax;q=q.crop(b);w,h=q.size
        if x+w+2>1024:x=0;y+=rh+2;rh=0
        at.paste(q,(x,y));J[t]=[x,y,w,h,round(ax-b[0],1),round(ay-b[1],1)];x+=w+2;rh=max(rh,h)
    at=at.crop((0,0,1024,y+rh));o=np.asarray(at);o=o[o[...,3]>200][:,:3];o=np.concatenate([o,(o[::3]*.46).astype('uint8')])   # bảng 36 màu, có sẵn sắc tối cho nét viền
    k=int(len(o)**.5);J['_p']=Image.fromarray(o[:k*k].reshape(k,k,3),'RGB').quantize(36,Image.MEDIANCUT,kmeans=2).getpalette()[:108];at.save(D+C+'2d.webp',lossless=True);json.dump(J,default=float,fp=open(D+C+'2d.json','w'))
    g=Image.new('RGBA',at.size,(120,150,90,255));g.alpha_composite(at);g.convert('RGB').save(D+'xem-%s.png'%C);print(C,at.size,len(J))
