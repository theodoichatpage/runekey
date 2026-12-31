from pathlib import Path

def ghep(dau):
    src = Path('vung-ve/chung.js').read_text()
    for file in sorted(Path('vung-ve').glob('0[0-5].js')):
        n = file.stem
        chart = Path(f'khuon-ve/{n}.json').read_text()
        src += f'\n;({file.read_text()})(DayAtlas,{chart});\n'
    call = 'RKExpedition.build(DayAtlas);'
    return dau.replace(call, call+'\n'+src)
