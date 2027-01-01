"""Sửa thẳng trong choi/index.html (Codex, máy khác) thì gom về đây để lần dựng sau không mất.
python -X utf8 va.py <commit dựng sạch> <commit đã sửa tay>  → chuyển phần sửa vào tệp nguồn nếu tìm thấy, còn lại ghi thêm vào va-choi.json"""
import sys,json,subprocess,difflib,os
NG=['quai-chieu/effects.js','quai-chieu/art.js','don/don.js','don/don-thuong.js']
def ap(k,f='va-choi.json'):
    for n,(a,b) in enumerate(json.load(open(f,encoding='utf-8'))):
        assert k.count(a)==1,f'va-choi.json mục {n}: tìm thấy {k.count(a)} chỗ, cần đúng 1: {a[:90]}'
        k=k.replace(a,b)
    return k
if __name__=='__main__':
    lay=lambda c:subprocess.check_output(['git','show',c+':choi/index.html']).decode('utf-8').replace('\r\n','\n')
    a,b=lay(sys.argv[1]),lay(sys.argv[2]);x,y=a.split('\n'),b.split('\n')
    V=json.load(open('va-choi.json',encoding='utf-8')) if os.path.exists('va-choi.json') else []
    S={f:open(f,encoding='utf-8',newline='').read() for f in NG}
    for t,i,j,k,l in difflib.SequenceMatcher(None,x,y,autojunk=False).get_opcodes():
        if t=='equal' or '<script src=' in '\n'.join(x[i:j]) or not ''.join(x[i:j]+y[k:l]).strip():continue
        d=0 if j>i else 1
        while True:
            A='\n'.join(x[i-d:j]);B='\n'.join(x[i-d:i]+y[k:l])
            if d and t=='insert':A+='\n';B+='\n'
            if a.count(A)==1:break
            d+=1
        for f,s in S.items():
            c=s.replace('\r\n','\n')
            if c.count(A)==1:S[f]=c.replace(A,B).replace('\n','\r\n' if '\r\n' in s else '\n');print('nguồn',f,i);break
        else:V.append([A,B]);print('va',i,A[:60].strip())
    for f,s in S.items():open(f,'w',encoding='utf-8',newline='').write(s)
    json.dump(V,open('va-choi.json','w',encoding='utf-8',newline='\n'),ensure_ascii=False,indent=0)
