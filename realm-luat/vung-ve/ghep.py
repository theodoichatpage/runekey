from pathlib import Path
import base64,json
yard=json.loads(Path("khuon-ve/00.json").read_text())
yard["png"]={p.stem[3:]:base64.b64encode(p.read_bytes()).decode() for p in Path("khuon-ve").glob("00-*.png")}
def ghep(dau):
    return dau.replace("RKExpedition.build(DayAtlas);","RKExpedition.build(DayAtlas);\n"+Path("vung-ve/00.js").read_text()+"\nsanTap(DayAtlas[0],"+json.dumps(yard)+");")
