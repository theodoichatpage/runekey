"""Cắt bảng dáng nền hồng thành atlas có mốc chân. python cat.py <bảng 20 dáng> [<bảng bước đi 4x2>]"""
import sys,json
import numpy as np
from PIL import Image
def tach(m):
    a=np.asarray(m.convert('RGB')).astype(float).copy();a[:,1354:]=(255,0,255)
    r,g,b=a[...,0],a[...,1],a[...,2];k=(np.minimum(r,b)-g)/255
    op=k<.36                                   # viền cứng kiểu pixel, không nửa trong suốt
    # sát mép (3 điểm): tím là màu nền lấn vào, kéo về màu thật
    e=~op
    for _ in range(3):
        q=e.copy();q[1:]|=e[:-1];q[:-1]|=e[1:];q[:,1:]|=e[:,:-1];q[:,:-1]|=e[:,1:];e=q
    ex=np.where(e,np.clip(np.minimum(r,b)-g-4,0,255),0)
    a[...,0]-=ex;a[...,2]-=ex*.8
    vien=op&(ex>40);a[vien]*=.62               # điểm từng pha nền thành nét viền tối
    return Image.fromarray(np.dstack([a,op*255.]).astype('uint8'),'RGBA')
def khoi(m):
    """giữ cụm lớn nhất và các cụm gần nó: bỏ mẩu lấn từ ô bên và dấu sao"""
    a=np.asarray(m)[...,3]>60;H,W=a.shape;lab=np.zeros((H,W),int);n=0;sz={}
    for y0,x0 in zip(*np.nonzero(a)):
        if lab[y0,x0]:continue
        n+=1;st=[(y0,x0)];lab[y0,x0]=n;c=0
        while st:
            y,x=st.pop();c+=1
            for v,u in((y+1,x),(y-1,x),(y,x+1),(y,x-1)):
                if 0<=v<H and 0<=u<W and a[v,u] and not lab[v,u]:lab[v,u]=n;st.append((v,u))
        sz[n]=c
    big=max(sz,key=sz.get);q=np.asarray(m).copy()
    keep=np.isin(lab,[k for k,v in sz.items() if v>sz[big]*.02 or k==big]);
    from PIL import ImageFilter
    kk=np.asarray(Image.fromarray((keep*255).astype('uint8')).filter(ImageFilter.MaxFilter(3)))>0
    q[~kk]=0;return Image.fromarray(q,'RGBA')
def chan(m):
    """x giữa hai chân: phần 9% thấp nhất"""
    a=np.asarray(m)[...,3]>120;ys=np.nonzero(a.any(1))[0];b=ys[-1];xs=np.nonzero(a[int(b-(b-ys[0])*.09):b+1].any(0))[0]
    return (xs[0]+xs[-1])/2,b+1
if __name__=='__main__':
    L=[];m=tach(Image.open(sys.argv[1]));W,H=m.size
    T='truoc sau buoc chay nhay ngoi nam nga lolung dam dang vay gong be gay thu riu khien quy treo'.split()
    for i,t in enumerate(T):
        # hàng của bảng này không chia đều: chân các hàng ở ~ 237, 401, 566, 730
        y=[62,240,406,572][i//5];y2=[240,406,572,740][i//5];x=i%5*272
        L.append((t,khoi(m.crop((x,y,x+272,y2)))))
    if len(sys.argv)>2:
        d=tach(Image.open(sys.argv[2]));w,h=d.width/4,d.height/2;Q=[]
        for i in range(8):Q.append(khoi(d.crop((int(i%4*w),int(i//4*h),int((i%4+1)*w),int((i//4+1)*h)))))
        # cùng cỡ với dáng đứng: theo chiều cao trung vị
        hs=sorted(q.getbbox()[3]-q.getbbox()[1] for q in Q);ref=L[2][1].getbbox();z=(ref[3]-ref[1])/hs[4]
        for i,q in enumerate(Q):L.append((('di%d' if i<4 else 'ln%d')%(i%4),q.resize((round(q.width*z),round(q.height*z)),Image.LANCZOS)))
    J={};x=y=rh=0;at=Image.new('RGBA',(1024,1600))
    for t,q in L:
        ax,ay=chan(q);b=q.getbbox();q=q.crop(b);w,h=q.size
        if x+w+2>1024:x=0;y+=rh+2;rh=0
        at.paste(q,(x,y));J[t]=[x,y,w,h,round(ax-b[0],1),round(ay-b[1],1)];x+=w+2;rh=max(rh,h)
    at=at.crop((0,0,1024,y+rh));at.save('paladin2d.webp',lossless=True);json.dump(J,default=float,fp=open('paladin2d.json','w'))
    g=Image.new('RGBA',at.size,(120,150,90,255));g.alpha_composite(at);g.convert('RGB').save('xem.png');print(at.size,J)
