"""Build a separate experimental Codex visual preview; never edit Claude's generated game."""
from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
s=(ROOT/'ban-thu/codex.html').read_text(encoding='utf8')
def rep(a,b):
    global s
    if s.count(a)!=1: raise RuntimeError(f'Expected 1 anchor ({s.count(a)}): {a[:100]}')
    s=s.replace(a,b)
def span(a,b,v):
    global s
    i=s.index(a); j=s.index(b,i)
    s=s[:i]+v+s[j:]
rep('const ISO_S=.819;', 'const ISO_S=.67, RK_DEPTH=.052;')
span('function camP(bt,W,H)', '// máy không kéo', '''function camP(bt,W,H){const S=Math.min(H/(bt?6.85:6.7),W/(bt?9.1:8.8))*(bt&&CAM.zm||1);return{S,cyS:H*(bt?.55:.65)}}
function rkK(S,cyS){return Math.min(RK_DEPTH,S*ISO_S*.55/Math.max(1,cyS))}
function rkRel(y,S,cyS){const v=y-cyS;return v/(S*ISO_S+rkK(S,cyS)*v)}
function rkScale(y,S,cyS){return S/Math.max(.35,1-rkK(S,cyS)*y)}
function camInv(X,Y,bt,W,H){const{S,cyS}=camP(bt,W,H),ry=rkRel(Y,S,cyS);return[(CAM.vx??CAM.x)+(X-W/2)/rkScale(ry,S,cyS),(CAM.vy??CAM.y)+ry]}
''')
rep('const ha_=W/2/CS,up_=cyS/CS/ISO_S,dn_=(H-cyS)/CS/ISO_S,', 'const up_=-rkRel(0,CS,cyS),dn_=rkRel(H,CS,cyS),ha_=W/2/rkScale(-up_,CS,cyS),')
rep('camClamp(CAM.x,sc.W,ha_,ha_,','camClamp(CAM.x,sc.W,W/2/CS,W/2/CS,')
rep('const DM=30,y0=0,proj=(wx,wy)=>({d:D0+cy-wy,s:CS,x:W/2+(wx-cx)*CS,y:cyS+(wy-cy)*CS*ISO_S});','''const DM=30,y0=H*.18,proj=(wx,wy)=>{const ry=wy-cy,d=D0-ry,s=rkScale(Math.min(ry,12),CS,cyS);return{d,s,x:W/2+(wx-cx)*s,y:cyS+ry*s*ISO_S}};''')
span(' if(sc.tex){const T=sc.tex,sx=', ' // gom vật thể', ''' if(sc.tex){const T=sc.tex,N=Math.min(64,Math.max(32,Math.ceil(H/18)));g.imageSmoothingEnabled=true;
   for(let i=0;i<N;i++){const Y=i*H/N,Y2=(i+1)*H/N,ry1=rkRel(Y,CS,cyS),ry2=rkRel(Y2,CS,cyS),sm=rkScale(rkRel((Y+Y2)/2,CS,cyS),CS,cyS),sx=(cx+PAD-W/(2*sm))*TP,sy=(cy+PAD+ry1)*TP,sw=W/sm*TP,sh=(ry2-ry1)*TP,x1=Math.max(0,sx),y1=Math.max(0,sy),x2=Math.min(T.width,sx+sw),y2=Math.min(T.height,sy+sh);if(x2>x1&&y2>y1)g.drawImage(T,x1,y1,x2-x1,y2-y1,(x1-sx)*W/sw,Y+(y1-sy)*(Y2-Y)/sh,(x2-x1)*W/sw,Math.ceil((y2-y1)*(Y2-Y)/sh)+.5)}
 }
''')
rep("h:bt?1.42:1.56","h:bt?1.5:1.62")
rep("e.h*CS,e.t=='hero'||e.en","e.h*p.s,e.t=='hero'||e.en")
# Lighter palette for normal exploration, preserve intentionally dark dungeon zones.
rep("DIMZ={9:[.5,.72],10:[.62,.8],12:[.6,.78],13:[.5,.68]}","DIMZ={9:[.75,.87],10:[.78,.91],12:[.76,.9],13:[.73,.86]}")
rep("const q=DIMZ[z]||[.78,.9]","const q=DIMZ[z]||[.98,1.035]")
# Layer depth haze behind the closest sprites: distant ground and props are softened
rep("if(e.t=='live'){if(p.d<3)continue;", "if(e.t=='live'){if(p.d<3)continue;")
rep("if(img){g.save();g.globalAlpha=al;g.translate(X,Y);","if(img){g.save();g.globalAlpha=al;const haze=Math.max(0,Math.min(.19,(p.d-D0-1)*.023));if(haze&&e.t!='hero'&&!e.en)g.filter='brightness('+ (1+haze) +') saturate('+ (1-haze*.8) +')';g.translate(X,Y);")
# Actual rune marks drawn with world-ground anchor; independent of damage logic.
rep("CAM.A=A0=A;CAM.E=E;","CAM.A=A0=A;CAM.E=E;")
rep("if(sc.id!='village')ambient(g,sc.z,W,H,now);g.globalAlpha=1;CAM.fx=", """if(sc.id!='village')ambient(g,sc.z,W,H,now);g.globalAlpha=1;
 if(bt&&A)rkRuneCircle(g,A,now,rt);
 CAM.fx=""")
rep("g.globalAlpha=.62*o;","g.globalAlpha=.19*o;")
# keep the original class equipment, custom crest and palette only on this trial
rep("const PXI=new Map(),PXL=", """function rkRuneCircle(g,A,now,rt){
 const t=(now-(CAM.cast||-1e9))/880;if(t<0||t>1||B.ko)return;
 const c={paladin:['#f2d583','#fff7db'],berserk:['#ff9c78','#ffe2bd'],mage:['#80e4ef','#edfdff'],sage:['#81d6b5','#e2ffdb']}[S.cls]||['#f2d583','#fff7db'];
 const r=A.s*(.49+.11*Math.sin(t*Math.PI)),a=Math.sin(t*Math.PI)**.65,x=A.x,y=A.y+A.h*.5;
 g.save();g.translate(x,y);g.scale(1,.47);g.globalCompositeOperation='screen';g.strokeStyle=c[0];g.lineWidth=Math.max(1.5,rt*2);g.globalAlpha=a*.85;
 for(const rr of [r,r*.78]){g.beginPath();g.arc(0,0,rr,0,Math.PI*2);g.stroke()}
 g.strokeStyle=c[1];for(let i=0;i<8;i++){const ang=i*Math.PI/4+t*.25;g.save();g.rotate(ang);g.translate(0,-r*.88);const u=r*.082;g.beginPath();g.moveTo(-u,-u);g.lineTo(0,u);g.lineTo(u,-u);g.moveTo(-u*.6,0);g.lineTo(u*.6,0);g.stroke();g.restore()}
 g.restore();
}
const PXI=new Map(),PXL=""")
# Class identity: a small original woven rune crest on starter outfits, following existing pose anchors.
rep("const c=accCol(k,'amulet'),P=NKP[k][n];if(!c||!P)return;", """const c=accCol(k,'amulet'),P=NKP[k][n];if(!P)return;if(!c){
 const ink={paladin:'#eccf82',berserk:'#ff8f6c',mage:'#7cdeed',sage:'#9ce0bd'}[k],mark={paladin:['..K..','.KKK.','K.L.K','.KKK.','..K..'],berserk:['K...K','.K.K.','..L..','..K..','.K.K.'],mage:['..K..','.K.K.','K.L.K','.K.K.','..K..'],sage:['.K.K.','K.L.K','..K..','..K..','.K.K.']}[k];
 if(mark){const z=2,X=Math.round(P[0]-2.5*z),Y=Math.round(P[1]-2.5*z);x.save();x.fillStyle='#24313d';x.fillRect(X-2,Y-2,z*5+4,z*5+4);mark.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!='.'){x.fillStyle=v=='L'?'#fff7e5':ink;x.fillRect(X+i*z,Y+j*z,z,z)}}));x.restore()}return;}""")
# Palette/shapes via the existing animation, not replacement of gear. Accent the world sprite.
rep("if(n>1&&!window.PXF)g.filter='contrast(1.16) saturate(1.1)'","if(n>1&&!window.PXF)g.filter='contrast(1.07) saturate(1.16)'")
# Only this preview uses the style sheet; explicitly refresh CSS and guide assets.
rep('<link rel="stylesheet" href="codex-art.css">','<link rel="stylesheet" href="codex-art.css?v=574c1d2">\n<link rel="stylesheet" href="codex-depth.css?v=1">')
rep('href="codex-typing-guide.css"','href="codex-typing-guide.css?v=574c1d2"')
rep('src="codex-typing-guide.js"','src="codex-typing-guide.js?v=574c1d2"')
rep('<title>[BẢN THỬ VÒNG 2]','<title>[PREVIEW CHIỀU SÂU]') 
(ROOT/'ban-thu/codex-depth.html').write_text(s,encoding='utf8')
print('Built codex-depth.html',len(s))
