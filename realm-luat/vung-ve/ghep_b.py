import json, base64
from pathlib import Path

def ghep(dau):
    # Ba mẫu trang trí chỉ đóng gói một lần cho cả bốn vùng.
    vien = {}
    for name in ('hoa', 'rao', 'thung'):
        raw = Path(f'khuon-ve/b-{name}.png').read_bytes()
        vien[name] = 'data:image/png;base64,' + base64.b64encode(raw).decode()
    src = 'const anhVienB=' + json.dumps(vien) + ';\n' + Path('vung-ve/chung.js').read_text()
    for file in sorted(Path('vung-ve').glob('0[0-5].js')):
        n = file.stem
        data = json.loads(Path(f'khuon-ve/{n}.json').read_text())
        if data.get('khoi'):
            data['png'] = {name:'data:image/png;base64,'+base64.b64encode(
                Path(f'khuon-ve/{n}-{name}.png').read_bytes()).decode()
                for name,*_ in data['moc']}
        chart = json.dumps(data,ensure_ascii=False)
        src += f'\n;({file.read_text()})(DayAtlas,{chart});\n'
    call = 'RKExpedition.build(DayAtlas);'
    return dau.replace(call, call+'\n// BEGIN-B\n'+src+'\n// END-B\n')

def noi(dau,s0,s):
    dau=ghep(dau)
    dau+='\nObject.assign(CANH_D3,DayAtlas[3]);Object.assign(CANH_R3,DayAtlas[3]);\n'
    s=s.replace('function CANH_T(RKRoutes,TowerMesh){','function CANH_T(RKRoutes,TowerMesh){if(CANH_D3.paint)return CANH_F(CANH_D3,3,RKRoutes,TowerMesh);',1)
    s0=s0.replace("D.style==='forest'?","D.style==='autumn'?'vec3(1.52,.72,.26)':D.style==='forest'?",1)
    s0=s0.replace('const Z2=Z===2,','const Z2=Z===2&&!D.paint,',1)
    s0=s0.replace('for(const [r,...ps] of path){if(D.ve)b.lineWidth=2*r+w-2.84;b.beginPath()', 'for(const [r,...ps] of path){if(D.paint)b.lineWidth=w+2*(r-1.3);if(D.ve)b.lineWidth=2*r+w-2.84;b.beginPath()',1).replace('if(D.expanded)RKExpedition.bridges','if(D.expanded&&!D.paint)RKExpedition.bridges',1)
    s0=s0.replace(" border(Z,waterAt);"," D.paint?.({scene,T,height,foreground93,put,slab,merge,log,stone,loop});\n border(Z,waterAt);",1)
    # Vật gần ống kính có thể lấp khung dù chân nhân vật vẫn hiện.
    hook = "   if(mesh.userData.foreground93.type==='span')continue;"
    s0=s0.replace(hook,hook+"""
   if(mesh.userData.foreground93.nhomB){
    const {min:a,max:b}=mesh.geometry.boundingBox
    const gap=Math.max(a.x-hx,hx-b.x)
    mesh.visible=!(b.z>hz+.7 && a.z<camera.position.z+.4 && gap<2.5 && b.y>hy+.75)
    if(!mesh.visible)continue
   }""",1)
    return dau,s0,s
