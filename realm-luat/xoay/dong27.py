"""đóng bảng hình: python dong.py <lớp>  →  <lớp>_c<cấp>2d.webp + .json"""
import sys,json,numpy as np
from khop27 import *
c=sys.argv[1];OUT=sys.argv[2];T=.5
for i in range(6):
    B0=Bo(c,i);R=khung(c,i);a0=np.array(R['dung0'][0]);than=CL[c]['cao'];Fs={}
    for n,(q,K) in R.items():
        q=q.resize((int(W*T),int(H*T)),Image.BOX);a=np.array(q);a[a[...,3]<120]=0;a[...,3][a[...,3]>0]=255;ys,xs=np.where(a[...,3]>0);b=(xs.min(),ys.min(),xs.max()+1,ys.max()+1);Fs[n]=(Image.fromarray(a).crop(b),b,K)
    if B0.canh is not None:R=dict(R,canh=(Image.fromarray(B0.canh),list(B0.lung)));q,K=R['canh'];q=q.resize((int(W*T),int(H*T)),Image.BOX);a=np.array(q);a[a[...,3]<120]=0;a[...,3][a[...,3]>0]=255;ys,xs=np.where(a[...,3]>0);b=(xs.min(),ys.min(),xs.max()+1,ys.max()+1);Fs['canh']=(Image.fromarray(a).crop(b),b,K)
    w=max(f[0].width for f in Fs.values())+2;x=y=rh=0;WW=2000;P={}
    S=Image.new('RGBA',(WW,4000))
    for n,(m,b,K) in Fs.items():
        if x+m.width+2>WW:x=0;y+=rh+2;rh=0
        S.paste(m,(x,y));P[n]=[x,y,m.width,m.height,round(AX*T-b[0],1),round(AY*T-b[1],1)]+[round(v*T-b[k%2],1) for k,v in enumerate(K)];x+=m.width+2;rh=max(rh,m.height)
    S=S.crop((0,0,WW,y+rh));k='%s_d%s'%(c,L[i])
    v=np.concatenate([(lambda z:z[z[...,3]>0][:,:3])(np.array(z)) for z in(R['dung0'][0],R['canh'][0] if 'canh' in R else R['vung2'][0])]);pal=Image.fromarray(v.reshape(1,-1,3)).quantize(72,Image.MEDIANCUT,kmeans=2).getpalette()[:216]
    P['_m']=CL[c]['mat'];P['_h']=round(than*T);P['_p']=pal;P['_c']=int(L[i]);S.save(OUT+'/%s2d.webp'%k,lossless=False,quality=88,alpha_quality=100,method=4);json.dump(P,open(OUT+'/%s2d.json'%k,'w'),separators=(',',':'));print(k,S.size,P['_h'],P['dung0'])
