# Cắt 5 bảng dáng đánh + 5 bảng hiệu ứng (Gemini vẽ) thành hình cho game. Chạy trong realm-luat: python -X utf8 don/cat.py
import json,os,re,sys
import numpy as np
from PIL import Image
LOP=['paladin','berserk','mage','sage','archer'];NEN={'sage':'m','archer':'m'}
# tỉ lệ đưa nhân vật trong bảng về đúng cỡ hình đang dùng; điểm neo: tay, đầu vũ khí, gốc cánh (toạ độ trên bảng 1344x756)
TL={'paladin':1.0,'berserk':1.0,'mage':1.0,'sage':1.0,'archer':1.0}
TL.update(json.load(open('don/ti-le.json')))
VK={'berserk':'165,180,40,200,170,130 495,170,370,190,500,125 865,155,980,115,815,130 1225,100,1300,65,1145,115 185,305,50,350,165,360 515,300,385,335,495,360 870,395,970,350,815,385 1205,455,1290,455,1155,400 170,620,62,605,170,630 490,660,357,670,500,620 890,635,1000,640,810,630 1195,712,1285,705,1135,680',
'paladin':'112,168,17,218,160,135 440,165,350,210,490,120 870,158,962,88,815,135 1205,105,1308,48,1130,110 108,342,7,392,145,370 440,345,377,258,480,365 862,405,950,335,805,380 1195,435,1290,487,1150,395 112,665,212,693,150,635 515,655,625,627,465,630 888,643,1000,643,805,640 1220,645,1222,740,1160,670',
'mage':'203,130,225,90,140,120 545,138,590,108,480,115 918,130,975,127,835,125 1200,160,1245,178,1155,115 205,412,245,390,160,385 558,350,600,310,490,360 898,312,935,270,820,360 1215,312,1188,270,1165,355 183,628,215,597,145,620 518,535,430,525,495,600 900,660,945,645,840,630 1213,690,1260,688,1165,655',
'sage':'92,148,40,103,140,115 530,148,612,165,475,115 902,135,975,128,830,130 1235,125,1305,100,1160,120 195,435,260,448,160,385 562,368,620,325,490,370 882,332,918,275,820,360 1202,397,1245,347,1155,365 203,640,235,570,165,635 535,538,410,535,505,595 860,700,920,725,835,650 1220,655,1225,575,1165,665',
'archer':'210,130,235,40,145,100 562,112,552,15,470,95 898,112,885,10,805,95 1232,132,1265,42,1145,110 205,432,268,362,150,375 565,388,550,288,475,370 890,432,960,362,815,370 1220,395,1275,318,1155,365 225,655,252,568,135,625 560,618,518,525,470,625 893,608,845,522,800,630 1223,635,1245,545,1150,605'}
CHAN={('berserk',5):515,('paladin',5):495,('mage',7):1165,('mage',9):493,('sage',9):495,('sage',6):810}
# độ đậm dấu lấp lánh Gemini ở góc phải dưới, đo từ các bảng nền trơn: gỡ bằng phép trừ ngược
DAU=np.asarray(Image.open('don/dau-gemini.png')).astype(float)[...,None]/255
def khoa(f,nen,go=False):
    a=np.asarray(Image.open(f).convert('RGB')).astype(float)
    if go:a=a.copy();a[590:690,1180:1280]=np.clip((a[590:690,1180:1280]-255*DAU)/(1-DAU),0,255)
    r,g,b=a[...,0],a[...,1],a[...,2]
    k=((np.minimum(r,b)-g) if nen=='m' else g-np.maximum(r,b))/255
    return a,np.clip(k,0,1)
def bo(a,k,nen):
    A=np.clip(1-k,.02,1)[...,None];K=np.array([255,0,255] if nen=='m' else [0,255,0],float);return np.clip((a-(1-A)*K)/A,0,255)
def label(al):
    # tách mảng liền (8 hướng) theo từng đoạn ngang
    P=[0];R=[];lb=np.zeros(al.shape,int)
    def f(i):
        while P[i]!=i:P[i]=P[P[i]];i=P[i]
        return i
    tr=[]
    for y in range(al.shape[0]):
        e=np.diff(np.concatenate([[0],al[y].astype(int),[0]]));nay=[]
        for a,b in zip(np.where(e==1)[0],np.where(e==-1)[0]):
            i=0
            for c,d,j in tr:
                if c<=b and d>=a:
                    j=f(j)
                    if not i:i=j
                    elif i!=j:P[j]=i
            if not i:i=len(P);P.append(i)
            nay.append((a,b,i));R.append((y,a,b,i))
        tr=nay
    for y,a,b,i in R:lb[y,a:b]=f(i)
    return lb,len(P)-1
BAC=['45','28','16','06','01']
D={}
for c,bac in [(c,b) for c in LOP for b in ['']+BAC]:
    f=f'don/bac/dang-{c}-{bac}.png' if bac else f'don/dang-{c}.png'
    if not os.path.exists(f):continue
    nen=NEN.get(c,'g');a,k=khoa(f,nen,bool(bac));F=bo(a,k,nen)
    al=k<.42;rgb=np.where((k>.1)[...,None],F,a);im=np.dstack([rgb,al*255.]).astype('uint8')
    lb,n=label(al);cn=np.bincount(lb.ravel(),minlength=n+1);ow={}
    for i in range(1,n+1):
        if cn[i]<12:im[...,3][lb==i]=0
    vk=[[int(v) for v in s.split(',')] for s in VK[c].split()];z=TL[c];O=[];ims=[]
    for h in range(3):
        bot=[];cells=[]
        for q in range(4):
            x0,y0=q*336,h*252;m=np.zeros(al.shape,bool)
            for i in np.unique(lb[y0:y0+252,x0:x0+336]):
                if i and cn[i]>=12:
                    ys,xs=np.where(lb==i)
                    if y0<=ys.mean()<y0+252 and x0<=xs.mean()<x0+336:m[lb==i]=1
            ys,xs=np.where(m);cells.append((m,xs.min(),ys.min(),xs.max()+1,ys.max()+1));bot.append(ys.max()+1)
        day=sorted(bot)[1]
        for q in range(4):
            i=h*4+q;m,x0,y0,x1,y1=cells[q];xs=np.where(m[day-8:day])[1];ax=CHAN.get((c,i));v=vk[i]
            if ax is None:ax=(xs.min()+xs.max())/2 if len(xs) else (x0+x1)/2
            t=im.copy();t[...,3]*=m;t=Image.fromarray(t[y0:y1,x0:x1]);w,hh=round((x1-x0)*z),round((y1-y0)*z)
            p=np.asarray(t).astype(float);p[...,:3]*=p[...,3:]/255;p=np.asarray(Image.fromarray(p.astype('uint8')).resize((w,hh),Image.LANCZOS)).astype(float)
            s=p[...,3:]/255;p[...,:3]=np.where(s>0,p[...,:3]/np.maximum(s,.01),0);p[...,3]=(p[...,3]>110)*255;ims.append(Image.fromarray(np.clip(p,0,255).astype('uint8')))
            O.append([w,hh,round((ax-x0)*z),round((day-y0)*z)]+[round((v[j]-(x0 if j%2==0 else y0))*z) for j in range(6)])
    W=max(sum(o[0]+2 for o in O[r*4:r*4+4]) for r in range(3));H=sum(max(o[1] for o in O[r*4:r*4+4])+2 for r in range(3));T=Image.new('RGBA',(W,H));y=0;L=[]
    for r in range(3):
        x=0
        for i in range(r*4,r*4+4):T.paste(ims[i],(x,y));L.append([x,y]+O[i]);x+=O[i][0]+2
        y+=max(o[1] for o in O[r*4:r*4+4])+2
    T.save(f'xoay-mon/d_{c}{bac}2d.webp',quality=92,alpha_quality=100,method=5);D[c+bac]=L
    if bac:continue
    # hiệu ứng: giữ độ trong; xoá dấu ở ô cuối
    a,k=khoa(f'don/hieu-{c}.png',nen);F=bo(a,k,nen);A=np.where(k>.9,0,np.clip((1-k)*1.08,0,1));A[606:666,1194:1254][k[606:666,1194:1254]>.35]=0
    Image.fromarray(np.dstack([F,A*255]).astype('uint8')).save(f'xoay-mon/h_{c}2d.webp',quality=88,alpha_quality=90,method=6)
json.dump(D,open('don/khung.json','w'),separators=(',',':'))
