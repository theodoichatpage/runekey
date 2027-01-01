# Cắt 5 bảng chạy (Gemini vẽ: hàng 1 nghiêng, 2 trước mặt, 3 sau lưng; 4 khung một vòng). Chạy trong realm-luat: python -X utf8 don/cat-chay.py
exec(open('don/cat.py',encoding='utf-8').read().split('\nD={}')[0])
# mỗi khung: tay cầm x,y; đầu vũ khí x,y
VU={'berserk':'125,140,165,190 480,150,545,195 875,150,950,125 1140,150,1210,190 118,385,65,440 455,415,425,450 788,385,745,425 1135,390,1105,445 222,655,265,690 540,665,578,705 900,655,945,690 1228,665,1252,705',
'paladin':'150,150,222,190 490,155,570,205 825,150,895,195 1170,165,1240,212 100,400,45,452 443,405,403,470 775,395,718,452 1225,400,1278,472 235,655,300,700 0,0,0,0 905,655,970,702 0,0,0,0',
'mage':'243,135,263,92 552,150,590,113 915,135,938,92 1225,150,1265,117 215,380,248,403 545,385,575,410 888,380,918,400 1215,385,1250,410 125,635,100,598 0,0,0,0 790,635,775,595 0,0,0,0',
'sage':'220,145,265,98 555,142,598,95 893,145,938,98 1227,143,1270,92 222,385,237,325 555,390,570,330 893,385,908,325 1225,390,1242,330 112,635,97,578 450,640,433,580 787,635,768,578 1123,640,1105,580',
'archer':'243,140,270,55 575,145,612,68 915,140,945,55 1250,145,1285,70 230,380,243,295 563,390,578,310 900,380,915,292 1230,395,1250,318 108,640,88,560 447,655,418,580 780,640,760,560 1120,655,1090,580'}
# tâm người (hông khi nghiêng, mặt khi nhìn thẳng) và gốc cánh ở hình nghiêng
TAM={'berserk':(175,500,850,1180,168,500,835,1180,168,503,838,1178),'paladin':(175,510,850,1190,168,503,840,1172,168,505,838,1175),'mage':(175,510,855,1185,168,505,838,1175,168,505,838,1175),'sage':(175,505,850,1180,168,503,838,1175,168,505,838,1178),'archer':(180,515,850,1190,168,505,838,1175,168,503,838,1175)}
CX={'berserk':(160,485,825,1165),'paladin':(158,495,833,1175),'mage':(165,500,840,1180),'sage':(160,495,830,1170),'archer':(160,498,832,1172)};CY={'berserk':108,'paladin':118,'mage':118,'sage':118,'archer':112}
t=open('nhan-vat.js',encoding='utf-8').read();J,_=json.JSONDecoder().raw_decode(t[t.index('const J=')+8:])
D={}
for c,bac in [(c,b) for c in LOP for b in ['']+BAC]:
    f=f'don/bac/chay-{c}-{bac}.png' if bac else f'don/chay-{c}.png'
    if not os.path.exists(f):continue
    nen=NEN.get(c,'g');a,k=khoa(f,nen,bool(bac))
    # dấu lấp lánh của Gemini ở góc phải dưới: trả về màu nền, không đụng phần người
    F=bo(a,k,nen);al=k<.42;rgb=np.where((k>.1)[...,None],F,a);im=np.dstack([rgb,al*255.]).astype('uint8')
    im[600:672,1198:1262,3][(a[600:672,1198:1262].min(2)>95)&(k[600:672,1198:1262]>.12)]=0
    lb,n=label(im[...,3]>0);cn=np.bincount(lb.ravel(),minlength=n+1)
    vk=[[int(v) for v in s.split(',')] for s in VU[c].split()];O=[];ims=[]
    q=J[c]['_s']['n']['canh'];z=TL[c];wl=None
    if not bac:
        w=Image.open(f'xoay-mon/m_{c}_n602d.webp').convert('RGBA').crop((q[0],q[1],q[0]+q[2],q[1]+q[3]));wl=w.crop((0,0,int(q[2]*.43),q[3]))
    C=[]
    for i in range(12):
        x0,y0=i%4*336,i//4*252;m=np.zeros(lb.shape,bool)
        for j in np.unique(lb[y0:y0+252,x0:x0+336]):
            if j and cn[j]>=30:
                ys,xs=np.where(lb==j)
                if y0<=ys.mean()<y0+252 and x0<=xs.mean()<x0+336:m[lb==j]=1
        p=im.copy();p[...,3]*=m;ys=np.where(m)[0];C.append([p,ys.min(),ys.max()+1])
    ref=[]
    if bac:
        base=f'don/chay-{c}.png'
        if not os.path.exists(base):
            print('Thiếu bảng tham chiếu',base);continue
        _,rk=khoa(base,nen);rl,rn=label(rk<.42)
        for i in range(12):
            x0,y0=i%4*336,i//4*252;ids=np.unique(rl[y0:y0+252,x0:x0+336]);ids=ids[ids!=0]
            m=np.isin(rl,ids);ys,xs=np.where(m)
            ref.append((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    for i in range(12):
        h=i//4;day=sorted(x[2] for x in C[h*4:h*4+4])[1]-1;ax=TAM[c][i];v=list(vk[i])
        if bac:
            ys,xs=np.where(C[i][0][...,3]>0);x0,y0,x1,y1=ref[i];u0,v0,u1,v1=xs.min(),ys.min(),xs.max()+1,ys.max()+1
            def mx(x):return round(u0+(x-x0)*(u1-u0)/max(1,x1-x0))
            def my(y):return round(v0+(y-y0)*(v1-v0)/max(1,y1-y0))
            ax=mx(ax);v=[(mx(x) if j%2==0 else my(x)) for j,x in enumerate(v)] if any(v) else v
        # khung rộng cố định quanh tâm: 180 mỗi bên, 250 trên chân
        T=Image.new('RGBA',(360,262));B=Image.fromarray(C[i][0]);o=(180-ax,250-day);lat=not bac and c=='paladin' and i==7
        b=Image.new('RGBA',(360,262));b.paste(B.crop((max(0,ax-180),day-250,min(1344,ax+180),min(756,day+12))),(max(0,180-ax),0))
        if not bac and c in('paladin','mage') and i in(9,11):
            # khung này vẽ thiếu vũ khí: lấy tay và vũ khí của khung liền trước, đặt sau thân
            ax0=TAM[c][i-1];g=Image.fromarray(C[i-1][0]).crop((max(0,ax0-180),day-250,ax0+180,min(756,day+12)));e=Image.new('RGBA',(360,262));e.paste(g,(max(0,180-ax0),0));e=np.array(e)
            if c=='paladin':e[:,:180+46]=0;e[:130]=0
            else:e[:,180-38:]=0;e[150:]=0
            e=Image.fromarray(e);e.alpha_composite(b);b=e;v=[x+(ax-ax0 if j%2==0 else 0) for j,x in enumerate(vk[i-1])]
        if lat:b=b.transpose(Image.FLIP_LEFT_RIGHT)
        v=[x+o[j%2] for j,x in enumerate(v)]
        if lat:v[0]=360-v[0];v[2]=360-v[2]
        if h and not bac:
            # cánh: bên trái vẽ sạch, lật sang phải; trước mặt nằm sau thân, sau lưng nằm trên thân
            ho=int(q[4])-wl.width;ho-=(16 if h==1 else 30);W=Image.new('RGBA',(360,262));y=250-int(q[5])+(4 if i%2==0 else 0)
            W.paste(wl,(180-ho-wl.width,y));W.paste(wl.transpose(Image.FLIP_LEFT_RIGHT),(180+ho,y))
            if h==1:W.alpha_composite(b);b=W
            else:
                # đầu, tóc và vũ khí nằm trên cánh
                tr=np.array(b);dx=np.arange(360)[None,:]-180;yy=np.arange(262)[:,None];tr[...,3]*=((yy<112)|((dx<-34) if c in('mage','sage','archer') else (dx>48)))
                b.alpha_composite(W);b.alpha_composite(Image.fromarray(tr))
        elif not bac:v+=[180-ax+CX[c][i],250-day+CY[c]]
        p=np.asarray(b);p=p.copy();p[...,3]=(p[...,3]>110)*255;ys,xs=np.where(p[...,3]);x0,y0,x1,y1=xs.min(),ys.min(),xs.max()+1,ys.max()+1
        b=Image.fromarray(p).crop((x0,y0,x1,y1));w_,h_=round(b.width*z),round(b.height*z);b=b.resize((w_,h_),0);ims.append(b)
        O.append([w_,h_,round((180-x0)*z),round((250-y0)*z)]+[round((u-(x0 if j%2==0 else y0))*z) for j,u in enumerate(v)])
    W=max(sum(o[0]+2 for o in O[r*4:r*4+4]) for r in range(3));H=sum(max(o[1] for o in O[r*4:r*4+4])+2 for r in range(3));T=Image.new('RGBA',(W,H));y=0;L=[]
    for r in range(3):
        x=0
        for i in range(r*4,r*4+4):T.paste(ims[i],(x,y));L.append([int(u) for u in [x,y]+O[i]]);x+=O[i][0]+2
        y+=max(o[1] for o in O[r*4:r*4+4])+2
    T.save(f'xoay-mon/r_{c}{bac}2d.webp',quality=92,alpha_quality=100,method=5);D[c+bac]=L
json.dump(D,open('don/khung-chay.json','w'),separators=(',',':'))
