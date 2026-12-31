"""tà áo bay theo gió: python gio.py <thư mục ra> <lớp...> → <lớp>_g<cấp>2d.webp/.json (16 dáng: đứng, thủ × gió phải p, gió trái n)"""
import sys,json,re
src=open('khop27.py',encoding='utf-8').read().split("if __name__")[0]
a="*(1-chan*.8)*np.clip(abs(x-AX)-34,0,60)/60";assert a in src
src=src.replace(a,"*(1-chan)*np.clip(abs(x-AX)-30,0,70)/70");src=src.replace('vat=tron((y-s.hong+130)/200)',"vat=tron((y-s.hong+130-(70 if s.c=='paladin' else 0))/(130 if s.c=='paladin' else 200))");assert '130-(70' in src;exec(src)
O=sys.argv[1];T=.5;LV=[5,9,13,9]
for c in sys.argv[2:]:
  for i in range(6):
    B=Bo(c,i);b=bo(c);S=[]
    for d,s in(('p',1),('n',-1)):
      for k in range(4):
        for ten,goc in(('dung','dung%d'%k),('thu','thu%d'%(k//2))):
          z=list(b[goc]);z[7]=s*LV[k];S.append((ten+d+str(k),B.cung(*z,*KEO.get(goc,())) if c=='archer' else B.ve(*z)))
    I=Image.new('RGBA',(2000,3000));x=y=rh=0;P={}
    for n,(q,K) in S:
        q=q.resize((int(W*T),int(H*T)),Image.BOX);a=np.array(q);a[a[...,3]<120]=0;a[...,3][a[...,3]>0]=255;ys,xs=np.where(a[...,3]>0);e=(xs.min(),ys.min(),xs.max()+1,ys.max()+1);m=Image.fromarray(a).crop(e)
        if x+m.width+2>2000:x=0;y+=rh+2;rh=0
        I.paste(m,(x,y));P[n]=[int(x),int(y),m.width,m.height,round(float(AX*T-e[0]),1),round(float(AY*T-e[1]),1)]+[round(float(v*T-e[k%2]),1) for k,v in enumerate(K)];x+=m.width+2;rh=max(rh,m.height)
    I=I.crop((0,0,2000,y+rh));k='%s_g%s'%(c,L[i]);I.save(O+'/%s2d.webp'%k,quality=88,alpha_quality=100,method=4);json.dump(P,open(O+'/%s2d.json'%k,'w'),separators=(',',':'));print(k,I.size)
