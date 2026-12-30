"""Cắt bảng dáng nền hồng thành atlas có mốc chân. python cat.py <lớp>  (đọc bang-<lớp>.png, bang-<lớp>-di.png, bang-<lớp>-danh.png nếu có)"""
import sys,json,os
import numpy as np
from PIL import Image
TIM=0
NG=.36                                     # ngưỡng tách nền; lớp không có màu tím thì siết chặt hơn
def tach(m):
    a=np.asarray(m.convert('RGB')).astype(float).copy();a[:,1354:]=(255,0,255)
    if TIM:                                   # trừ dấu sao mờ (trắng, độ đậm đã đo) ở góc phải dưới
        t=np.asarray(Image.open(os.path.dirname(os.path.abspath(__file__))+'/dau-sao.png')).astype(float)[...,None]/255;a[596:676,1184:1264]=np.clip((a[596:676,1184:1264]-255*t)/(1-t),0,255)
    r,g,b=a[...,0],a[...,1],a[...,2];k=(np.minimum(r,b)-g)/255
    op=(k<NG)|((k<TIM)&(r<b*.86))  # tím thật thì lam trội hẳn đỏ, khác nền hồng
    op=op                                   # viền cứng kiểu pixel, không nửa trong suốt
    if TIM>.1:                                # lớp có pha lê tím: nền là màu hồng thật, quầng sáng chỉ được ăn vào vài điểm và không vượt qua nét viền
        nen=k>.62
        for _ in range(6):
            q=nen.copy();q[1:]|=nen[:-1];q[:-1]|=nen[1:];q[:,1:]|=nen[:,:-1];q[:,:-1]|=nen[:,1:];nen=nen|(q&(k>.33)&~((r<b*.86)&(k<TIM)))
        op=~nen
    elif TIM:                                 # vùng kín không chạm màu nền thật thì giữ
        lo,sz,_=nhan(~op);mk=np.zeros(max(sz)+1);np.maximum.at(mk,lo.ravel(),k.ravel());op|=(mk[lo]<.5)&(lo>0)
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
        k=[n for n,(y,x) in tx.items() if sz[n]>mx*(.004 if TIM and TIM<.1 else .012) and int(y//h)*4+int(x//w)==i];b=q.copy();b[~np.isin(lab,k)]=0;R.append(Image.fromarray(b,'RGBA'))
    return R
def luoi(f,cot=5,hang=4):
    """bảng 1152x864 chia đều 5x4: mỗi cụm thuộc ô chứa tâm của nó"""
    d=tach(Image.open(f));w,h=d.width/cot,d.height/hang;q=np.asarray(d);lab,sz,tx=nhan(q[...,3]>60);mx=max(sz.values());R=[]
    for i in range(cot*hang):
        k=[n for n,(y,x) in tx.items() if sz[n]>mx*(.004 if TIM and TIM<.1 else .012) and int(y//h)*cot+int(x//w)==i];b=q.copy();b[~np.isin(lab,k)]=0;R.append(Image.fromarray(b,'RGBA'))
    return R
def vukhi(q):
    """đoạn thẳng của vũ khí [đuôi, mũi] trong hình đã cắt: phần mảnh dài nhất sau khi bỏ thân"""
    from PIL import ImageFilter as F
    a=(np.asarray(q)[...,3]>120);H,W=a.shape;r=max(3,int(min(H,150)*.075))|1
    m=Image.fromarray((np.pad(a,r)*255).astype('uint8'));op=np.asarray(m.filter(F.MinFilter(r)).filter(F.MaxFilter(r)))[r:-r,r:-r]>0
    lab,sz,_=nhan(a&~op);best=None
    for n,v in sz.items():
        if v<12:continue
        ys,xs=np.nonzero(lab==n);P=np.stack([xs,ys],1).astype(float);c=P.mean(0);u,s_,vt=np.linalg.svd(P-c,full_matrices=False);t=(P-c)@vt[0];l=t.max()-t.min();e=(P-c)@vt[1]
        if e.std()*9>l:continue
        if not best or l>best[0]:best=(l,c+vt[0]*t.min(),c+vt[0]*t.max())
    if not best or best[0]<H*.16:return None
    g=np.array(chan(q));g[1]=H*.55;A,B=best[1:]
    if np.hypot(*(A-g))>np.hypot(*(B-g)):A,B=B,A
    return [round(float(v),1) for v in(*A,*B)]
def dau(q,v,C):
    """chọn đúng đầu vũ khí: đầu nào gần cụm màu nhấn (pha lê, lưỡi rìu) hơn là mũi"""
    if C=='paladin':return v
    a=np.asarray(q).astype(float);r,g,b,al=[a[...,i] for i in range(4)];mx=a[...,:3].max(-1);mn=a[...,:3].min(-1);sa=(mx-mn)/(mx+1)
    m=(al>120)&(mx>165)&({'mage':(b>=r)&(r>g*1.12)&(sa>.2),'sage':(g>r*1.15)&(g>b*1.1)&(sa>.25),'berserk':(r>g*1.25)&(g>b*1.2)&(sa>.6) if C0[-1]!='0' else (sa<.24)&(mx<240)}[C])
    if m.sum()<15:return v
    if C=='berserk':
        # lưỡi rìu: cụm màu lửa lớn nhất sau khi nối các mảnh gần nhau
        from PIL import ImageFilter as F
        d=np.asarray(Image.fromarray((m*255).astype('uint8')).filter(F.MaxFilter(7)))>0;lab,sz,_=nhan(d);n=max(sz,key=lambda k:(m&(lab==k)).sum());ys,xs=np.nonzero(m&(lab==n));t=[xs.mean(),ys.mean()]
        x0,y0=chan(q)[0],q.height*.5;p=np.array(v[:2] if v else [x0,y0])
        if v and np.hypot(v[0]-t[0],v[1]-t[1])<np.hypot(v[2]-t[0],v[3]-t[1]):p=np.array(v[2:])
        return [round(float(z),1) for z in(*p,*t)]
    # gậy phép: viên ngọc là cụm sáng nằm xa thân nhất, ở nửa trên
    ys,xs=np.nonzero(al>120);cx,cy=np.median(xs),ys.mean();nam=q.width>q.height*1.25
    lab,sz,_=nhan(m);best=None
    for n in sz:
        Y,X=np.nonzero(lab==n)
        if len(X)<12 or (not nam and Y.mean()>q.height*.55):continue
        d=np.hypot(X.mean()-cx,(Y.mean()-cy)*.6)+min(len(X),260)*.2
        if best is None or d>best[0]:best=(d,X.mean(),Y.mean())
    if best:
        t=best[1:];p=(cx+(t[0]-cx)*.7,t[1]+(cy-t[1])*.45)
        if v:
            E=[np.array(v[:2]),np.array(v[2:])];D=[np.hypot(*(e-t)) for e in E]
            if min(D)<30 and max(D)>25:p=E[int(D[1]>D[0])]
        return [round(float(z),1) for z in(*p,*t)]
    if not v:return v
    Y,X=np.nonzero(m);c=[(np.hypot(X-v[i],Y-v[i+1])<18).sum() for i in(0,2)]
    return v if c[1]>=c[0] else v[2:]+v[:2]
def cao(q):b=q.getbbox();return b[3]-b[1]
def co(q,z):return q.resize((round(q.width*z),round(q.height*z)),Image.LANCZOS)
# bộ mới: mỗi lớp 3 bậc, mỗi bậc hai bảng 4x2  ->  python cat.py <lớp> b0|b1|b2
DM={'can':'truoc thu vung dam nhay bo nga nam'.split(),'phep':'truoc gay vung dam lolung dang nga nam'.split()}
THAY={'can':{'sau':'ln3','buoc':'di1','khien':'thu','gay':'thu'},'phep':{'sau':'ln3','buoc':'di1','khien':'gay','thu':'gay'}}
def bac(C,b,D,tay={}):
    """tay: {dáng:[đuôi x,y, mũi x,y]} chỉnh tay chỗ dò vũ khí sai"""
    ho='phep' if C in('mage','sage') else 'can';Q=o8(D+'bang-%s-%s-di.png'%(C,b));Q[7]=Q[5]   # góc phải hay để trống hoặc dính dấu sao: nhịp 4 dùng lại nhịp 2
    if (C,b)==('paladin','b0'):Q[0],Q[2]=Q[1],Q[3]   # hai nhịp kia vẽ kiếm chéo sang phía khiên, xen vào sẽ giật
    z=170/sorted(map(cao,Q))[4]
    L=[(('di%d' if i<4 else 'ln%d')%(i%4),co(q,z)) for i,q in enumerate(Q)]
    Q=o8(D+'bang-%s-%s-danh.png'%(C,b));z=170/cao(Q[0]);return L+[(t,co(q,z)) for t,q in zip(DM[ho],Q)],THAY[ho]
if __name__=='__main__':
    import os
    C=sys.argv[1];C0=C;than=C.endswith('_than');C=C.replace('_than','');b=sys.argv[2] if len(sys.argv)>2 else '';NG={'sage':.17,'berserk':.17}.get(C,.36);TIM=.66 if b and C=='mage' else .01 if b else 0;D=os.path.dirname(os.path.abspath(__file__))+'/';L=[];G={};hau='-than' if than else ''
    if than and C!='berserk':
        for t,q in zip(T,luoi(D+'bang-%s-than.png'%C)):
            G[t]=q.crop(q.getbbox())
            if t not in BO[C]+['ngoi','vay','gong','be','riu','quy','treo']:L.append((t,G[t]))
    m=None if than or b else tach(Image.open(D+'bang-%s.png'%C))
    for i,t in enumerate([] if than or b else T):
        # hàng của bảng này không chia đều: chân các hàng ở ~ 237, 401, 566, 730
        y=[62,240,406,572][i//5];y2=[240,406,572,740][i//5];x=i%5*272
        G[t]=khoi(m.crop((x,y,x+272,y2)))
        if t not in BO[C]:L.append((t,G[t]))
    thay={}
    if b:L,thay=bac(C,b,D);C0=C+'_'+b
    else:
        # cùng cỡ với dáng đứng: theo chiều cao trung vị
        Q=o8(D+'bang-%s-di%s.png'%(C,hau));z=(cao(G['buoc']) if G else 170)/sorted(map(cao,Q))[4]
        L+=[(('di%d' if i<4 else 'ln%d')%(i%4),co(q,z)) for i,q in enumerate(Q)]
        if os.path.exists(D+'bang-%s-danh%s.png'%(C,hau)):
            Q=o8(D+'bang-%s-danh%s.png'%(C,hau));z=(cao(G['truoc']) if G else 170)/cao(Q[0]);L+=[(t,co(q,z)) for t,q in zip(DANH,Q)]
    if C0=='berserk_b1':L=[(t,q) for t,q in L if t!='nga'];thay={**thay,'nga':'thu'}   # bảng này vẽ dáng trúng đòn thiếu rìu
    J={};x=y=rh=0;at=Image.new('RGBA',(1024,1600))
    for t,q in L:
        ax,ay=chan(q);b=q.getbbox();ax=(b[0]+b[2])/2 if t in('nam','nhay') else ax;q=q.crop(b);w,h=q.size
        if x+w+2>1024:x=0;y+=rh+2;rh=0
        at.paste(q,(x,y));J[t]=[x,y,w,h,round(ax-b[0],1),round(ay-b[1],1)];v=vukhi(q);v=dau(q,v,C) if TIM else v;J[t]+=v or [];x+=w+2;rh=max(rh,h)
    at=at.crop((0,0,1024,y+rh));o=np.asarray(at);o=o[o[...,3]>200][:,:3];o=np.concatenate([o,(o[::3]*.46).astype('uint8')])   # bảng 36 màu, có sẵn sắc tối cho nét viền
    k=int(len(o)**.5);J['_p']=Image.fromarray(o[:k*k].reshape(k,k,3),'RGB').quantize(36,Image.MEDIANCUT,kmeans=2).getpalette()[:108];C=C0;J.update({k:J[v] for k,v in thay.items()});J['_h']=float(np.median([J[t][3] for t in J if t[:2] in('di','ln')]));at.save(D+C+'2d.webp',lossless=True);json.dump(J,default=float,fp=open(D+C+'2d.json','w'))
    g=Image.new('RGBA',at.size,(120,150,90,255));g.alpha_composite(at);g.convert('RGB').save(D+'xem-%s.png'%C);print(C,at.size,len(J))
