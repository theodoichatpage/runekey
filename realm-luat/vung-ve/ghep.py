import json, base64
from pathlib import Path

def ghep(dau, scene):
    lib = Path('vung-ve')
    src = (lib/'ve.js').read_text()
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
    scene = scene.replace(' if(D.expanded)RKExpedition.bridges',' D.ve?.({T,scene,height,loader});\n if(D.expanded)RKExpedition.bridges',1)
    scene = scene.replace(' camera.aspect=ratio;', ' D.capNhat?.(CAM.hx,CAM.hy);\n camera.aspect=ratio;',1)
    scene = scene.replace("renderer.shadowMap.enabled=true","renderer.shadowMap.enabled=!D.ve",1).replace("scale=Math.min(1,","scale=Math.min(D.ve ? .60 : 1,",1)
    scene = scene.replace(" RKExpedition.skyline(Z,", " if(!D.ve)RKExpedition.skyline(Z,",1).replace(" border(Z,waterAt);"," if(!D.ve)border(Z,waterAt);",1)
    return dau,scene
