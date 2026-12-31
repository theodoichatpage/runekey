import numpy as np,json
from PIL import Image,ImageDraw
P='C:/Users/PC/Documents/ChatGPT/Runekey/Pixel31/';L=['01','06','16','28','45','60'];Y={'paladin':460,'berserk':496,'mage':487,'sage':490}
def o(n,i):
    m=Image.open(P+n+'.png').convert('RGBA');a=np.array(m);a[...,3]=np.where(a[...,3]>110,255,0);a[a[...,3]==0]=0
    y=Y[n];c=i%3*512;s=a[(0 if i<3 else y):(y if i<3 else 1024),c:c+512]
    return s
if __name__=='__main__':
    for n in Y:
        S=Image.new('RGB',(1536,1024),(120,130,110))
        for i in range(6):
            s=o(n,i);m=s[...,3]>0;ys,xs=np.where(m);f=m[ys.max()-14:ys.max()+1];fx=np.where(f.any(0))[0]
            print(n,L[i],s.shape,'x',xs.min(),xs.max(),'y',ys.min(),ys.max(),'mep',int(m[:,0].sum()),int(m[:,-1].sum()),int(m[0].sum()),int(m[-1].sum()),'chan',fx.min(),fx.max(),'mo',np.unique(s[...,:3].reshape(-1,3)[m.ravel()],axis=0).shape[0])
            k=Image.fromarray(s);S.paste(k,(i%3*512,i//3*512),k)
        d=ImageDraw.Draw(S)
        for v in range(0,1536,50):d.line([(v//512*512+v%512,0),(v//512*512+v%512,1024)],fill=(150,160,140)) if 0 else None
        for q in range(3):
            for v in range(0,512,50):
                d.line([(q*512+v,0),(q*512+v,1024)],fill=(255,255,0) if v%100==0 else (160,165,120));d.text((q*512+v+2,0),str(v),fill='white');d.text((q*512+v+2,512),str(v),fill='white')
                for r in(0,512):d.line([(q*512,r+v),(q*512+511,r+v)],fill=(255,255,0) if v%100==0 else (160,165,120));d.text((q*512,r+v),str(v),fill='white')
        S.save(n+'.png')
