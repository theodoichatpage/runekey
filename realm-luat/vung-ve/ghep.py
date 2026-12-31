import json, base64
from pathlib import Path

def ghep(dau, scene):
    lib = Path('vung-ve')
    src = (lib/'ve.js').read_text()
    # Đóng gói các ảnh cắt nền ngay trong bản chơi để dùng ngoại tuyến.
    assets = {f.parent.name[:2]+'/'+f.stem: 'data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode()
              for f in sorted(Path('khuon-ve').glob('??-khoi/*.png'))}
    src += '\nconst anhKhoi='+json.dumps(assets)+';\n'+(lib/'anh.js').read_text(encoding='utf-8')
    for n in range(13,18):
        f = lib/f'{n}.js'
        if not f.exists():
            continue
        chart = json.loads(Path(f'khuon-ve/{n}.json').read_text())
        images = {}
        for name,*_ in chart['moc']:
            png = Path(f'khuon-ve/{n}-{name}.png').read_bytes()
            images[name] = 'data:image/png;base64,'+base64.b64encode(png).decode()
        src += f'\n{{const chart={json.dumps(chart)},images={json.dumps(images)};\n'
        src += 'const veVung=(n,p)=>datVung(DayAtlas[n],p,chart,images);\n'+f.read_text()+'}\n'
    dau = dau.replace('RKExpedition.build(DayAtlas);','RKExpedition.build(DayAtlas);\n// BEGIN-C\n'+src+'// END-C\n')
    scene = scene.replace(' if(D.expanded)RKExpedition.bridges',' D.ve?.({T,scene,height,put,slab,merge});\n if(D.expanded&&!D.cau)RKExpedition.bridges',1)
    scene = scene.replace(' camera.aspect=ratio;', ' D.capNhat?.(CAM.hx,CAM.hy);\n camera.aspect=ratio;',1)
    scene = scene.replace("for(const [r,...ps] of path){b.beginPath();for(let k=0;k<ps.length;k+=2)b.lineTo(ps[k]+.5,ps[k+1]+.5);b.stroke()}\n }","for(const [r,...ps] of path){if(D.ve)b.lineWidth=2*r+w-2.84;b.beginPath();for(let k=0;k<ps.length;k+=2)b.lineTo(ps[k]+.5,ps[k+1]+.5);b.stroke()}\n }",1)
    scene = scene.replace("diffuseColor.rgb=mix(water*", "diffuseColor.rgb=mix(${D.nuocVe || 'water'}*",1)
    return dau,scene
