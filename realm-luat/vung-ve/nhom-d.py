def ghep_nhom_d(dau):
    images = {}
    for n in ('08','09','10','11','12'):
        f = Path('khuon-ve', n+'.json')
        if not f.exists():
            continue
        names = {p[0] for p in json.loads(f.read_text(encoding='utf-8')).get('khoi', [])}
        if names:
            images[n] = {k:'data:image/png;base64,'+base64.b64encode((f.parent/f'{n}-{k}.png').read_bytes()).decode() for k in names}
    return dau + '\n' + Path('vung-ve/nhom-d.js').read_text(encoding='utf-8') + '\ntaoCanhD(DayAtlas,' + json.dumps(images,sort_keys=True) + ');\n'
