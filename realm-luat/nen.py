"""Nén hình cho game nhẹ: python -X utf8 nen.py
Làm tròn màu theo bước 8 (lệch tối đa 4/255, mắt không thấy) rồi lưu WebP không mất nét; giữ nguyên độ trong suốt.
Chạy lại bao nhiêu lần cũng được: tệp đã nén thì bỏ qua. dong-goi-chinh.py tự gọi."""
import io,os,glob,base64,hashlib
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
import numpy as np
D=os.path.dirname(os.path.abspath(__file__))+'/';KHO=D+'.nen/'
def tron(im):
    a=np.array(im.convert('RGBA'));r=a[...,:3].astype(np.int32);a[...,:3]=np.minimum((r+4)//8*8,255);a[a[...,3]==0]=0;return a
def webp(b):
    os.makedirs(KHO,exist_ok=True);f=KHO+hashlib.md5(b).hexdigest()+'.webp'
    if os.path.exists(f):return open(f,'rb').read()
    o=io.BytesIO();Image.fromarray(tron(Image.open(io.BytesIO(b)))).save(o,'WEBP',lossless=True,quality=90,method=5,exact=True);o=o.getvalue()
    open(f+'.tam%d'%os.getpid(),'wb').write(o);os.replace(f+'.tam%d'%os.getpid(),f);return o
def nhung(b):return 'data:image/webp;base64,'+base64.b64encode(webp(b)).decode()
def tep(f):
    b=open(f,'rb').read();im=Image.open(io.BytesIO(b));a=np.array(im.convert('RGBA'))
    if f.endswith('.webp') and (a==tron(im)).all():return 0
    o=webp(b);g=f[:-4]+'.webp' if f.endswith('.png') else f
    if g==f and len(o)>=len(b):return 0
    open(g,'wb').write(o);return len(b)-len(o)
def nhan_vat():
    with ThreadPoolExecutor(3) as p:n=sum(p.map(tep,glob.glob(D+'xoay-mon/*.webp')))
    if n:print('nén hình nhân vật: bớt %.1f MB'%(n/1e6))
if __name__=='__main__':nhan_vat()
