# Only presentation hooks. U asserts each insertion point occurs exactly once.
def install_art():
    import json
    root='quai-chieu/'
    def read(name):
        with open(root+name,encoding='utf-8') as src:
            return src.read()
    for a,b in [
 [
  "en&&q.rg?q.rg[c]:null),x:P[0]",
  "en&&q.rg?q.rg[c]:null,en&&q.mh?q.mh[c]:null),x:P[0]"
 ],
 [
  "en?CAM.rg:null),x:P[0]",
  "en?CAM.rg:null,en?CAM.hit:null),x:P[0]"
 ],
 [
  "if(E)CAM.lastE=E;",
  "if(E)CAM.lastE=E;window.RKArt?.clear();"
 ],
 [
  "q.f(g,(now-q.t)/q.d,A,q.fix||E||CAM.lastE||A,q)",
  "window.RKArt?.reserve(now,A,q.fix||E||CAM.lastE||A,q);q.f(g,(now-q.t)/q.d,A,q.fix||E||CAM.lastE||A,q)"
 ],
 [
  "const used=[];labs.sort",
  "const used=window.RKArt?.boxes.slice()||[];labs.sort"
 ],
 [
  "const w=Math.max(s*.5,46*rt);let ty=y;",
  "const w=Math.max(s*.5,46*rt);if(window.RKArt?.boxes.length)y=RKArt.lift(x,y,Math.max(w,g.measureText(tr_(e.lab)).width)/2+8*rt,fs+16*rt);let ty=y;"
 ],
 [
  "g.strokeStyle='rgba(16,6,4,.62)';g.strokeText(q.s,",
  "g.strokeStyle='rgba(16,6,4,.62)';g.save();window.RKArt?.place(g,q,q.y-t*(q.r||50)*rt,fs,rt,W,H);g.strokeText(q.s,"
 ],
 [
  "g.fillText(q.s,q.x,q.y-t*(q.r||50)*rt)});",
  "g.fillText(q.s,q.x,q.y-t*(q.r||50)*rt);g.restore()});"
 ],
 [
  "function pxImg(img,rows){",
  "function pxImg(img,rows){if(img.rkPose)return img;"
 ],
 [
  "if(e.t=='mon'){const z=now-(e.en?",
  "if(img.eye&&A)RKArt.eye(g,img,w,h,(A.x-X)*(flip?-1:1),A.y-Y+h*.55);if(e.t=='mon'){const z=now-(e.en?"
 ],
 [
  "if(!q.f)return;const g=FG;",
  "if(!q.f)return;const g=q.rkFull?G0:FG;"
 ]
]:
        U(a,b)
    anchor='<script src="nhan-vat.js"></script>'
    art=read('art.js').replace('/*DATA*/[]',read('atlas.json')).replace('/*DANG*/{}',read('dang.json'))+'\n'+read('effects.js')
    seq=read('chuoi.json') if __import__('os').path.exists(root+'chuoi.json') else '{}'
    import os
    ids=read('chuoi-id.json') if os.path.exists(root+'chuoi-id.json') else '{}'
    import json as _j
    ids=_j.dumps({k:v for k,v in _j.loads(ids).items() if str(v) in _j.loads(seq)},separators=(',',':'))  # chiêu chưa có bảng thì dùng lớp vẽ cũ
    U(anchor,anchor+'<script>\nwindow.RKSkillSeq='+seq+';window.RKSkillSeqIds='+ids+';\n'+art+'\n</script>')
install_art()
