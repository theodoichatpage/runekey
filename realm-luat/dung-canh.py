# gói 19 cảnh của Codex thành một tệp: mỗi cảnh là một hàm dựng, chỉ dựng khi bước vào vùng đó
import re
rd=lambda p:open(REALM+'/'+p,encoding='utf-8').read()
def rp(s,a,b):
    assert s.count(a)==1,(s.count(a),a);return s.replace(a,b)
def goi(s):
    s=re.sub(r"renderer=new T\.WebGLRenderer\(\{[^}]*\}\)","renderer=CANH.gl()",s);assert 'CANH.gl()' in s
    s=re.sub(r"\bB\.ko\b","B?.ko",s);s=s.replace("B.walk)","(B?.walk||V.walk))").replace("RK.click(B.map,","CANH.bam(")
    assert 'B.map' not in s
    return rp(s,"detach(){renderer?.domElement.remove()}}","detach(){renderer?.domElement.remove()},scene,camera,height,trees,layers,get land(){return land},get mark(){return mark}}")
# biển hiệu nhà: để noi-canh.js viết chữ theo ngôn ngữ đang chọn
def bien(s):
    s=rp(s,"let map=new T.CanvasTexture(sign);","let map=new T.CanvasTexture(sign);CANH.bien(ctx,map,v);")
    assert "['HỌC VIỆN','MARTHA','QUÁN TRỌ','THỢ MAY']" in s,'Codex đổi tên biển, sửa cả BIEN trong noi-canh.js'
    return s
at=rd('dawn/atlas.js');at=at[:at.index('const Z=')]
canh=at+'\nconst CANH_R3=(()=>{'+rd('dawn/routes3.js')+'\nreturn RKRoutes[0]})(),CANH_D3='+__import__('json').dumps({k:v for k,v in __import__('json').loads(rd('dawn/handoff.json'))['3'].items()},ensure_ascii=False)+';\n'
canh+='function CANH_F(D,Z,RKRoutes,TowerMesh){'+bien(rd('dawn/props.js'))+'\n'+goi(rd('dawn/field.js'))+'\nreturn TOWER}\n'
canh+='function CANH_T(RKRoutes,TowerMesh){'+goi(rd('dawn/tower.js'))+'\nreturn TOWER}\nconst RKRoutes=[DayAtlas[0]];\n'
open(D+'canh.js','w',encoding='utf-8').write(canh)
