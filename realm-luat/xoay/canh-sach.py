# chạy sau mon27.py: gọt mẩu mảnh (dây cung, viền áo) và mảnh rời khỏi lớp cánh nhìn nghiêng. Chạy lại nhiều lần không đổi thêm.
import sys,json,glob,os
import numpy as np
from PIL import Image
D=sys.argv[1] if len(sys.argv)>1 else '../xoay-mon'
def co(m,n,gian):
    for _ in range(n):
        p=np.pad(m,1);L=[p[1:-1,1:-1],p[:-2,1:-1],p[2:,1:-1],p[1:-1,:-2],p[1:-1,2:]]
        m=np.logical_or.reduce(L) if gian else np.logical_and.reduce(L)
    return m
def cum(m):
    l=np.zeros(m.shape,int);k=0;S=[]
    for y,x in zip(*np.where(m)):
        if l[y,x]:continue
        k+=1;l[y,x]=k;q=[(y,x)];n=0
        while q:
            a,b=q.pop();n+=1
            for c,d in((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
                if 0<=c<m.shape[0] and 0<=d<m.shape[1] and m[c,d] and not l[c,d]:l[c,d]=k;q.append((c,d))
        S.append(n)
    return l,S
for f in sorted(glob.glob(D+'/m_*.json')):
    c=os.path.basename(f)[2:-5];q=json.load(open(f))['_s']['n'].get('canh')
    if not q:continue
    x,y,w,h=map(int,q[:4])
    for t in('16','28','45','60'):
        F=f'{D}/m_{c}_n{t}2d.webp';G=f'{D}/ml_{c}_n{t}2d.webp';A=np.array(Image.open(F).convert('RGBA'));B=np.array(Image.open(G).convert('RGB'));a=A[y:y+h,x:x+w];m=a[...,3]>0
        if not m.any():continue
        k=m&co(co(m,2,0),4,1);l,S=cum(k);to=max(S);k=k&np.isin(l,[i+1 for i,n in enumerate(S) if n>=to*.12]);bo=int((m&~k).sum())
        if not bo:continue
        a[~k]=0;B[y:y+h,x:x+w][~k]=0;Image.fromarray(A).save(F,lossless=True,method=4);Image.fromarray(B).save(G,lossless=True,method=4);print(c,t,'got',bo,'con',int(k.sum()))
