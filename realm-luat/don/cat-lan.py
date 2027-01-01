# Cắt 6 bảng lăn né của lớp đánh xa (Gemini vẽ: 4 cột = 4 khung lao, lộn, lăn, chống gối; 3 hàng = 3 bậc đồ). Chạy trong realm-luat: python -X utf8 don/cat-lan.py
exec(open('don/cat.py',encoding='utf-8').read().split('\nD={}')[0])
Z={'mage':1.0,'sage':1.0,'archer':1.0}
if os.path.exists('don/ti-le-lan.json'):Z.update(json.load(open('don/ti-le-lan.json')))
D={}
for c in Z:
    for s,bs in((1,['01','06','16']),(2,['28','45',''])):
        nen=NEN.get(c,'g');a,k=khoa(f'don/lan-{c}{s}.png',nen,True);F=bo(a,k,nen);al=k<.42
        im=np.dstack([np.where((k>.1)[...,None],F,a),al*255.]).astype('uint8');lb,n=label(al);cn=np.bincount(lb.ravel(),minlength=n+1)
        # mỗi mảng thuộc ô chứa tâm của nó
        vt={}
        for j in range(1,n+1):
            if cn[j]>=14:
                ys,xs=np.where(lb==j);vt.setdefault((min(2,int(ys.mean()//252)),min(3,int(xs.mean()//336))),[]).append(j)
        for h,b in enumerate(bs):
            O=[];ims=[];M=[np.isin(lb,vt[(h,q)]) for q in range(4)];day=sorted(np.where(m)[0].max()+1 for m in M)[1]
            for m in M:
                ys,xs=np.where(m);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1;t=im.copy();t[...,3]*=m;t=Image.fromarray(t[y0:y1,x0:x1])
                w,hh=round((x1-x0)*Z[c]),round((y1-y0)*Z[c]);t=t.resize((w,hh),0);ims.append(t)
                # neo: trọng tâm thân theo chiều ngang, mặt đất theo chiều dọc
                O.append([w,hh,round((np.median(xs)-x0)*Z[c]),round((max(day,y1)-y0)*Z[c])])
            T=Image.new('RGBA',(sum(o[0]+2 for o in O),max(o[1] for o in O)));x=0;L=[]
            for t,o in zip(ims,O):T.paste(t,(x,0));L.append([int(v) for v in[x,0]+o]);x+=o[0]+2
            T.save(f'xoay-mon/l_{c}{b}2d.webp',quality=92,alpha_quality=100,method=5);D[c+b]=L
json.dump(D,open('don/khung-lan.json','w'),separators=(',',':'));print({k:v[3][2:] for k,v in D.items()})
