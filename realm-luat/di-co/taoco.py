import json,base64,io,sys
import numpy as np
from PIL import Image,ImageDraw
def op3(a):
    p=np.pad(a,1);e=np.ones_like(a)
    for i in(0,1,2):
        for j in(0,1,2):e&=p[i:i+a.shape[0],j:j+a.shape[1]]
    p=np.pad(e,1);d=np.zeros_like(a)
    for i in(0,1,2):
        for j in(0,1,2):d|=p[i:i+a.shape[0],j:j+a.shape[1]]
    return d
def comps(a):
    lb=np.zeros(a.shape,int);n=0;out=[]
    for y,x in zip(*np.where(a)):
        if lb[y,x]:continue
        n+=1;st=[(y,x)];lb[y,x]=n;pts=[]
        while st:
            v=st.pop();pts.append(v)
            for i in(-1,0,1):
                for j in(-1,0,1):
                    Y,X=v[0]+i,v[1]+j
                    if 0<=Y<a.shape[0] and 0<=X<a.shape[1] and a[Y,X] and not lb[Y,X]:lb[Y,X]=n;st.append((Y,X))
        out.append(np.array(pts))
    return out
R={};o=Image.new('RGB',(4*455,5*262))
for n,z in enumerate(range(-1,18)):
    r=json.load(open(f'co/{z}.json'));q=json.load(open(f'co/n{z}.json'))
    a=np.frombuffer(base64.b64decode(r['o']),np.uint8).reshape(300,540)==1
    rd=np.array([int(c) for c in r['rd']]).reshape(50,90)>0;nc=np.array(q['nc']).reshape(50,90)
    m=op3(a)
    c=m.reshape(50,6,90,6).sum((1,3))>=8
    if z!=5:
        for p in comps(a):
            if max(np.ptp(p[:,0]),np.ptp(p[:,1]))>=11:
                t=np.zeros_like(a);t[p[:,0],p[:,1]]=1;c|=t.reshape(50,6,90,6).sum((1,3))>=3
    Y,X=np.mgrid[0:50,0:90]+.5
    for x,zz,w,h,s,y in q['va']:
        if w>=.8 and h>=.9:c|=(abs(X-x)<w*.42)&(Y>zz-max(s,.35)-.1)&(Y<zz+max(.35,s*.9))
    for t,x,zz,rr in q['ob']:
        if rr>.3:c|=np.hypot(X-x,Y-zz)<rr+.1
    f=~c&(nc>=.3)&(X>2.5)&(X<87.5)&(Y>3)&(Y<47)
    f|=rd
    s=np.zeros_like(f);sx,sy=q['sp'];st=[(sy,sx)];s[sy,sx]=1
    while st:
        y,x=st.pop()
        for i,j in((1,0),(-1,0),(0,1),(0,-1)):
            A,B=y+i,x+j
            if 0<=A<50 and 0<=B<90 and f[A,B] and not s[A,B]:s[A,B]=1;st.append((A,B))
    R[z]=s;mm=np.array(Image.open(io.BytesIO(base64.b64decode(q['mm']))).convert('RGB')).astype(float)
    k=np.kron(s&~rd,np.ones((5,5)))[...,None];k2=np.kron(c&~rd,np.ones((5,5)))[...,None]
    mm=mm*(1-.35*k)+np.array([255,255,80])*.35*k;mm=mm*(1-.4*k2)+np.array([255,0,0])*.4*k2
    im=Image.fromarray(mm.astype('uint8'));ImageDraw.Draw(im).text((3,3),str(z),fill='white');o.paste(im,(n%4*455,n//4*262));print(z,int(rd.sum()),'->',int(s.sum()),end=' | ')
o.save('co.png');np.savez('co.npz',**{str(k):v for k,v in R.items()})
p=Image.new('RGB',(1800,1020))
for i,z in enumerate([8,9,10,11,12,13,14,15,16]):p.paste(Image.open(f'co/c{z}.jpg').resize((600,338)),(i%3*600,i//3*340))
p.save('coc.jpg',quality=85)
