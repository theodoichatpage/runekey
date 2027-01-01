# Cắt bảng dáng quái Gemini vẽ (quai-chieu/dang/qNN.png, 4 cột: bước trái, bước phải, lấy đà, ra đòn) thành một ảnh ghép + dang.json.
# Chạy trong realm-luat: python -X utf8 quai-chieu/cat-dang.py
import json,os,sys
import numpy as np
from PIL import Image
sys.argv=['x'];src=open('don/cat.py',encoding='utf-8').read();exec(src[:src.index("BAC=[")])
NHOM=json.load(open('quai-chieu/nhom.json',encoding='utf-8'));FL={r[0]:r[6] for g in json.load(open('quai-chieu/atlas.json',encoding='utf-8')) for r in g}
MAT={'mat_hu_khong':[(140,138),(497,123)]}
OUT=[];D={}
for n,g in enumerate(NHOM,1):
    f=f'quai-chieu/dang/q{n:02d}.png'
    if not os.path.exists(f):continue
    nen='m' if g['nen']=='#FF00FF' else 'g';a,k=khoa(f,nen,True);F=bo(a,k,nen);al=k<.42
    im=np.dstack([np.where((k>.1)[...,None],F,a),al*255.]).astype('uint8');lb,c=label(al);cn=np.bincount(lb.ravel(),minlength=c+1)
    YS,XS=np.indices(al.shape);sy=np.bincount(lb.ravel(),YS.ravel(),c+1)/np.maximum(cn,1);sx=np.bincount(lb.ravel(),XS.ravel(),c+1)/np.maximum(cn,1)
    for r,ten in enumerate(g['quai']):
        B=[]
        for q in range(4):
            ids=[i for i in range(1,c+1) if cn[i]>=12 and r*252<=sy[i]<r*252+252 and q*336<=sx[i]<q*336+336]
            m=np.isin(lb,ids);ys,xs=np.where(m);B.append((m,xs.min(),ys.min(),xs.max()+1,ys.max()+1))
        H=144 if 'B' in FL[ten] else 96;z=H/((B[0][4]-B[0][2]+B[1][4]-B[1][2])/2);day=max(b[4] for b in B);ax=(B[0][1]+B[0][3])/2
        h=int(np.ceil(max(H*1.16,max((day-b[2])*z for b in B))));hw=int(np.ceil(max(max(ax+336*q-b[1],b[3]-ax-336*q) for q,b in enumerate(B))*z))+1
        for q,(m,x0,y0,x1,y1) in enumerate(B):
            t=im.copy();t[...,3]*=m;t=t[y0:y1,x0:x1].astype(float);t[...,:3]*=t[...,3:]/255
            w,hh=max(1,round((x1-x0)*z)),max(1,round((y1-y0)*z));p=np.asarray(Image.fromarray(t.astype('uint8')).resize((w,hh),Image.LANCZOS)).astype(float)
            s=p[...,3:]/255;p[...,:3]=np.where(s>0,p[...,:3]/np.maximum(s,.01),0);p[...,3]=(p[...,3]>110)*255
            o=Image.new('RGBA',(hw*2,h));o.paste(Image.fromarray(np.clip(p,0,255).astype('uint8')),(round(hw+(x0-ax-336*q)*z),h-round((day-y0)*z)));OUT.append(o)
        S=np.asarray(OUT[-1])[...,3]>0;ys,xs=np.where(S);e=xs.min();D[ten]=[0,0,hw*2,h,int(e),int(np.median(ys[xs<=e+2])),H]
        if ten in MAT:D[ten].append([[round(hw+(x-ax-336*q)*z),round(h-(day-y)*z)] for q,(x,y) in enumerate(MAT[ten])])
# xếp mỗi con một hàng 4 ô, hai cột
T=list(D);x=y=0;rh=0;W=1600
for t in T:
    w,h=D[t][2]*4,D[t][3]
    if x+w>W:x=0;y+=rh;rh=0
    D[t][0:2]=[x,y];x+=w;rh=max(rh,h)
A=Image.new('RGBA',(W,y+rh))
for i,t in enumerate(T):
    for q in range(4):A.paste(OUT[i*4+q],(D[t][0]+q*D[t][2],D[t][1]))
A.save('../choi/kiem-phim-assets/quai-dang.webp',quality=90,alpha_quality=100,method=6);json.dump(D,open('quai-chieu/dang.json','w'),separators=(',',':'));print(len(D),A.size,D)
