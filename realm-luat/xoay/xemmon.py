import sys;from mon27 import *
from PIL import ImageDraw
def hang(c,h):
    D=lech(c,h);G=giay01(c,h);print(c,h,D,flush=True);X=[]
    ax=300-int(np.mean([V[c,h]['bx'][0],V[c,h]['bx'][1]]))
    for i in range(6):
        a=o(c,h,i);f=nhanmon(c,h,i,D,G);dx,dy=ax-D[i][0],20-D[i][1];X.append((doi(a,dx,dy),doi(f,dx,dy)))
    O=[lechvk(c,h,i,D,G) for i in range(6)];print(c,h,O,flush=True)
    M=np.array([[0,0,0],[230,60,60],[70,120,230],[240,200,40],[70,200,90],[230,80,230],[60,220,230],[255,140,0]],np.uint8);S=[]
    for i in(0,2,5):S.append(np.dstack([M[X[i][1]],(X[i][1]>0)*np.uint8(255)]))
    A={j:0 for j in range(1,7)}
    for kv in({5:5},{2:3},{2:5},{1:5},{4:5,3:5},{1:0,2:5,3:0,4:0,5:0,6:0}):
        S.append(chong(X,{**A,**kv},O))
    S.append(chong(X,{**{j:5 for j in range(1,7)},5:0,4:0},O));return S
if __name__=='__main__':
    from multiprocessing import Pool
    H=sys.argv[2].split(',') if len(sys.argv)>2 else('truoc','lung');Q=[(c,h) for c in LOP for h in H if (c,h) in V and co(c,h)]
    with Pool(4) as p:R=p.starmap(hang,Q)
    for n,part in enumerate(R[k:k+4] for k in range(0,len(R),4)):
        o2=Image.new('RGB',(10*200,len(part)*185),(120,130,110))
        for y,S in enumerate(part):
            for x,z in enumerate(S):p=Image.fromarray(z).resize((200,180),Image.BOX);o2.paste(p,(x*200,y*185),p)
        o2.save(sys.argv[1]+'/xm%d.png'%n)
