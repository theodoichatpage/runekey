"""Bản thử Bờ Suối 12 bước: python ghep-suoi.py  (sau ghep-xoay.py) → canh-suoi.js, ban-suoi.html. Không đổi main92/canh.js."""
import re,sys
c=open('main92/canh.js',encoding='utf-8').read();K=c.index('function CANH_F(');L=c.index('function CANH_T(');s=c[K:L]
def R(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90]);s=s.replace(a,b)
# khung chung: Z2 là Bờ Suối, N là bước
R("function CANH_F(D,Z,RKRoutes,TowerMesh){","function CANH_F(D,Z,RKRoutes,TowerMesh){const Z2=Z===2,N=Z2?BS.n:99;if(Z2)D={...D,objects:D.objects.map(o=>o.type==='lamp'&&o.x>18?{...o,x:22,z:17}:o)};")
R("  if(t==='tree')continue;detail(t,h,v);","  if(t==='tree'||Z2&&(t==='reed'||N<1))continue;detail(t,h,v);")
i=s.index(" if(Z===2||Z===9){\n");R(" if(Z===2||Z===9){\n"," if(Z2){finishProp();merge();const item0={cau:1};x=BS.tam(20.5);z=20.5;y=height(x,z);const n0=scene.children.length;BS.cau({B,C,O});merge();for(const m of scene.children.slice(n0))m.userData.foreground93=item0;BS.ven({B,C,O,dat(a,b){x=a;z=b;y=height(a,b)}});merge()}\n if(Z===9){\n")
R("function border(id,water){","function border(id,water){if(Z2&&N<1)return;")
R("id===7?0x254447:0x385329;","id===7?0x254447:Z2?0x5b7f3a:0x385329;")
# đất: bước 0-1 mảng màu, bước 2 có vật liệu; từ bước 4 hạ đáy suối và lót cuội
R(" function spot(x,z,r,color){"," if(Z2&&N<2){b.lineCap=b.lineJoin='round';b.strokeStyle='#'+D.trail;for(const[r,...ps]of path){b.lineWidth=2.6;b.beginPath();for(let k=0;k<ps.length;k+=2)b.lineTo(ps[k]+.5,ps[k+1]+.5);b.stroke()}const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex}\n function spot(x,z,r,color){")
R("if(name==='Meadow')for(let i=0;i<pos.length;i+=3)pos[i+1]=height(pos[i],pos[i+2]);","if(name==='Meadow')for(let i=0;i<pos.length;i+=3){pos[i+1]=height(pos[i],pos[i+2]);if(Z2&&N>=4){const e=-waterAt(pos[i],pos[i+2]);if(e>0)pos[i+1]-=(Math.abs(pos[i+2]-29.5)<2.6?.05:.34)*Math.min(1,e*.8)}}")
R("    diffuseColor.rgb*=mix(vec3(.53,.67,.74),vec3(1.06,1.04,.94),smoothstep(-1.1,.6,ca));","    ${N<3?'':'diffuseColor.rgb*=mix(vec3(.53,.67,.74),vec3(1.06,1.04,.94),smoothstep(-1.1,.6,ca));'}")
R("if(edge<1.27){\n","""${Z2&&N<4?`diffuseColor.rgb=mix(vec3(.10,.33,.42),diffuseColor.rgb,step(1.13,edge));`:Z2?`
     vec2 cu=floor(field.xz*7.),co=floor(field.xz*vec2(3.1,3.7));float hc=fract(sin(dot(cu,vec2(12.9898,78.233)))*43758.5),hd=fract(sin(dot(co,vec2(39.3,11.1)))*24634.6);
     vec3 bed=mix(vec3(.36,.30,.20),vec3(.56,.52,.41),hc)*(.78+.34*hd);
     float shore=edge-1.13;
     vec3 bank=mix(bed*vec3(.62,.70,.66),diffuseColor.rgb,smoothstep(.04,.62,shore+.12*(hd-.5)));
     diffuseColor.rgb=mix(bed*mix(vec3(.40,.62,.62),vec3(.95),smoothstep(-1.4,-.1,shore)),bank,smoothstep(-.06,.05,shore));`:''}
if(edge<1.27&&${Z2?'false':'true'}){
""")
# hạt vật liệu trên gỗ, đá
R(" diffuseColor.rgb*=.85+.17*speck+.18*coarse;"," ${N<2?'':'diffuseColor.rgb*=.85+.17*speck+.18*coarse;'}")
# núi pixel của Codex thay 3 dải núi đa giác, từ bước 3
R("  if(name!=='Meadow'&&!name.startsWith('Ridge'))continue;","  if(name!=='Meadow'&&(!name.startsWith('Ridge')||(Z2?N>=3:VX.co(Z))))continue;")
# cây nhiều dáng, vị trí gốc giữ nguyên
R("    leaf.geometry=geo;\n   }\n","    leaf.geometry=geo;if(Z2||VX.la(Z)){const o=tr.position;BS.cay({T,tr,i,che:[2,3.5,5,6.5].some(k=>dist(o.x,o.z-k)<1.6)})}\n   }\n")
# phần đất xa tan vào sương: hết mép phẳng ở chân trời
R("   m.onBeforeCompile=function(shader,engine){\n     prior.call(this,shader,engine);","   m.onBeforeCompile=function(shader,engine){\n     prior.call(this,shader,engine);if(Z2?N>=3:VX.co(Z))BS.xa(shader);")
R("       gl_FragColor.rgb=floor(dayColor*23.+.5)/23.;\n","       ${Z2?(N>=3?BS.XA:''):VX.co(Z)?VX.XA(Z):''}\n       gl_FragColor.rgb=floor(dayColor*23.+.5)/23.;\n")
# trời, nắng, bóng
R("sky=new T.CanvasTexture(s);sky.colorSpace=T.SRGBColorSpace;","sky=Z2?BS.troi(T,D):new T.CanvasTexture(s);sky.colorSpace=T.SRGBColorSpace;")
R("scene.fog=new T.FogExp2(0xe0cfbe,.019);","scene.fog=new T.FogExp2(0xe0cfbe,Z2?.015:.019);")
R("scene.fog.color.setHex(parseInt(D.fog,16));","scene.fog.color.setHex(Z2?(N<3?0xb9c4c4:0xd6ecdf):parseInt(D.fog,16));")
R("light.intensity=night?.86:3.24;","light.intensity=night?.86:Z2&&N<7?1.5:3.24;if(Z2)fill.intensity=N<7?2.1:1.32;")
R('light.castShadow=typeof WX==="undefined"||WX.mode!=="rain";','light.castShadow=N>=7&&(Z2||typeof WX==="undefined"||WX.mode!=="rain");')
R(" air(g,W,H,now);"," if(N>=3)air(g,W,H,now);")
R("  if(!window.RKSun){","  if(N>=7){if(!window.RKSun){");R("   g.drawImage(rays93,W*off-pad,0)\n","   g.drawImage(rays93,W*off-pad,0)}\n")
R("sh.uniforms.sun7=sun7;","sh.uniforms.sun7=N>=3?sun7:{value:0};")
# gió một hướng: gốc đứng yên, ngọn và tán cùng nghiêng theo một đợt
R("transformed.x+=uv.y*(sw*.046+gust(position,rtime)+b*side*.55);","transformed.x+=uv.y*(${N<8?'0.':Z2?'sw*.03+.075+1.35*gust(position,rtime)':'sw*.046+gust(position,rtime)'}+${N<9?'0.':'b*side*.55'});")
R("transformed.y-=uv.y*b*.32;transformed.z+=uv.y*b*.14;}","${N<9?'':'transformed.y-=uv.y*b*.32;transformed.z+=uv.y*b*.14;'}}")
R("if(tr.visible)tr.rotation.z=.012*sin(clock.value*1.72+tr.position.x*.61+tr.position.z*.87);","if(tr.visible)tr.rotation.z=N<8?0:Z2?-.012-.016*(.6+.4*sin(tr.position.x*.35+tr.position.z*.21-clock.value*1.1)):.012*sin(clock.value*1.72+tr.position.x*.61+tr.position.z*.87);if(N<1)tr.visible=false;")
R("tail.value.lerp(hero.value,1-exp(-dt*5.5));","tail.value.lerp(hero.value,1-exp(-dt*(Z2?1.9:5.5)));")
R("  m.visible=dz<14&&dz>-31&&d<34&&view.intersectsObject(m);","  m.visible=N>=2&&dz<14&&dz>-31&&d<34&&view.intersectsObject(m);")
# người và quái đứng đúng trên mặt ván cầu
R("  const y=height(x,z);\n  p.set(x,y,z)","  const y=height(x,z)+(Z2&&Math.abs(z-20.5)<1.45?.2*Math.max(0,Math.min(1,(3.05-Math.abs(x-BS.tam(20.5)))/.4)):0);\n  p.set(x,y,z)")
# thông, vách đá, cụm băng dựng lại ở vùng tuyết (vat-moi.js)
R(" if(t==='cliff'&&Z===10){"," if(ice&&TUYET.ve(t,h,{T,P,x,z,Z}))return;\n if(t==='cliff'&&Z===10){")
R("bold 19px serif","19px PixelBold,PixelFont,monospace")
# bỏ các cục tuyết tròn cũ trên thông
R("if(t==='pine')for(let j=0;j<3;j++)for(let i=0;i<7;i++){","if(t==='pine'&&!TUYET.on)for(let j=0;j<3;j++)for(let i=0;i<7;i++){")
# cân màu: trước bước 12 chỉ làm tròn bậc màu
R("vec3 dayColor=clamp((gl_FragColor.rgb-.39)*1.12+.39,0.,1.);","vec3 dayColor=${N<12?'gl_FragColor.rgb':Z2?'clamp((gl_FragColor.rgb-.42)*1.08+.43,0.,1.)':'clamp((gl_FragColor.rgb-.39)*1.12+.39,0.,1.)'};")
R("dayColor=mix(vec3(luma),dayColor,1.12);","${N<12?'':Z2?'dayColor=mix(vec3(luma),dayColor,1.04)*mix(vec3(.96,1.,1.05),vec3(1.03,1.005,.95),smoothstep(.2,.75,luma));':'dayColor=mix(vec3(luma),dayColor,1.12);'}${Z===11||Z===15?'dayColor=mix(dayColor,vec3(luma)*vec3(.965,1.02,1.1)*(1.+.13*smoothstep(.5,.85,luma)),.62*smoothstep(.34,.66,luma));':''}")
R("dayColor+=vec3(-.018,.002,.028)*(1.-smoothstep(.13,.55,luma));","${N<12?'':'dayColor+=vec3(-.018,.002,.028)*(1.-smoothstep(.13,.55,luma));'}")
R(" dressing();\n"," dressing();if(Z2){BS.bui({T,scene,height,mat:colorsOfFall[0],geo:nursery.tree_maple_2.children[1].geometry});BS.init({T,scene,camera,renderer,height,waterAt,D})}else{if(VX.la(Z))BS.bui({T,scene,height,mat:colorsOfFall[0],geo:nursery.tree_maple_2.children[1].geometry});VX.init(Z,{T,scene,camera,renderer})}\n")
R(" for(const fn of motions)fn(clock.value);"," for(const fn of motions)fn(clock.value);if(Z2)BS.update(clock.value,{hero:hero.value,foot:step.value,sun:light.position});")
R("detach(){for(const tr of trees)","detach(){if(Z2)BS.dispose();else VX.dispose();for(const tr of trees)")
R("(guard?'-pixel-clear93':'-pixel-day')","(guard?'-pixel-clear93':'-pixel-day')+'-v'+Z")
# Vực Hư Không: đảo bay đứng trước mặt nhân vật thì mờ hẳn, không che nửa màn hình
R("          if(visibility95<.001)discard;\n        }\n","          if(visibility95<.001)discard;\n        }\n        ${Z===13?'visibility95*=1.-smoothstep(1.,3.5,clearPoint93.z-clearHero93.z)*smoothstep(.9,1.6,clearPoint93.y);if(visibility95<.02)discard;':''}\n")
# môi trường chung (moi-truong.js): gió theo đợt, cỏ rẽ và thưa dày, bóng mây, tuyết, dấu chân. ?canh=0 trả về như cũ
def MOI(z,nuoc,ca):
    R("mix(vec3(.53,.67,.74),",ca)
    R(" mat.onBeforeCompile=s=>{\n  s.uniforms.rtime=clock;s.uniforms.rhero=hero;"," mat.onBeforeCompile=s=>{\n  if(MT.on)return MT.co(s);s.uniforms.rtime=clock;s.uniforms.rhero=hero;")
    R("   const y=height(x,z)-.081,h=","   if(MT.thua(x,z))continue;\n   const y=height(x,z)-.081,h=")
    R("h=(.53+rand()*.37)*","h=MT.cao(x,z)*(.53+rand()*.37)*")
    R("layer<=(ix%2===0&&d>2.25&&a<40&&b<40?1:0)","layer<=((MT.on?d>2.1&&MT.cum(x,z)>.5:ix%2===0&&d>2.25&&a<40&&b<40)?1:0)")
    R("if(tr.visible)tr.rotation.z=","if(tr.visible)tr.rotation.z=MT.on?MT.nghieng(tr.position,clock.value):")
    R("clock.value=now*.001;hero.value.set(CAM.hx,CAM.hy);","clock.value=now*.001;hero.value.set(CAM.hx,CAM.hy);MT.update(clock.value,CAM.hx,CAM.hy,camera,h);")
    R("     if(guard){\n","     if(MT.on)MT.mat(shader,"+z+");\n     if(guard){\n")
    R(" dressing();"," MT.init("+z+",{T,scene,height,nuoc:"+nuoc+",xaDuong:dist});dressing();")
    R("detach(){","detach(){MT.dispose();")
    R("lightAtFoot<.48?","lightAtFoot<.48||MT.on&&"+z+"!==10&&"+z+"!==13&&MT.may(x,z,now*.001)>.6?")
MOI('Z','waterAt',"mix('+MT.CA+',")
R("i<(Z===11?120:25)","i<(Z===11?MT.on?0:120:25)")
# Tháp canh dùng bộ dựng cảnh riêng: cùng chân trời, cây và sương
R(" for(let [a,d,u,v] of segments)for(let i=0;i<105;i++){"," if(Z===11&&TUYET.on)TUYET.duong(b,path,rand);\n for(let [a,d,u,v] of segments)for(let i=0;i<105;i++){")
R("if(ice&&TUYET.ve(t,h,{T,P,x,z,Z}))return;","if(Z===11&&TUYET.on&&window.RKRelics?.draw(t,{...q,B:(c,a,b,d,w,h,...r)=>q.B(c,a,b,d,w,h>.3?h+.06:h,...r)}))return;if(ice&&TUYET.ve(t,h,{T,P,x,z,Z}))return;")
# Núi Tuyết: mặt tuyết pixel, sỏi, bụi quả đỏ, nắng xiên ấm, bóng xanh tím, nền trời xanh nhạt
R("    float z=field.z-22.5;\n         float dx=field.x;","    ${Z===11&&TUYET.on?TUYET.DAT:''}\n    float z=field.z-22.5;\n         float dx=field.x;")
R("MT.init(Z,{T,scene,height,nuoc:waterAt,xaDuong:dist});dressing();","MT.init(Z,{T,scene,height,nuoc:waterAt,xaDuong:dist});dressing();if(Z===11&&TUYET.on)TUYET.vun({T,scene,height,D,xa:dist,nuoc:waterAt});")
R("if(Z2)fill.intensity=N<7?2.1:1.32;","if(Z2)fill.intensity=N<7?2.1:1.32;if(Z===11&&TUYET.on){fill.color.setHex(0xb9c4ff);fill.groundColor.setHex(0x8088c4);fill.intensity=1.34;light.color.setHex(0xffd6a0);light.intensity=3.9}")
R("light.position.set(lx+14+sin(sunAngle)*2,12,lz-6+cos(sunAngle)*3);","light.position.set(lx+14+sin(sunAngle)*2,Z===11&&TUYET.on?8.6:12,lz-6+cos(sunAngle)*3);")
R("grad.addColorStop(.6,'#fff1b7')","grad.addColorStop(.6,Z===11?'#dcebfa':'#fff1b7')")
# máy quay đứng yên thì giữ nền 3D, vẽ lại theo nhịp 31 ms; người, quái, chiêu vẫn vẽ mỗi khung
R("if(B?.m||act||moving||","if((Z===11&&TUYET.giu?0:B?.m)||act||moving||")
R("g.drawImage(window.RKSun,W*(.58+off),-H*.36,W*.64,H*.98);","if(Z===11&&TUYET.on)g.globalAlpha=.3;g.drawImage(window.RKSun,W*(.58+off),-H*.36,W*.64,H*.98);")
s0=s;s=c[L:]
R("  if(name!=='Meadow'&&!name.startsWith('Ridge'))continue;","  if(name!=='Meadow'&&!name.startsWith('Ridge')||name.startsWith('Ridge'))continue;") if "  if(name!=='Meadow'&&!name.startsWith('Ridge'))continue;" in s else R("for(const [name,[pos,colors]] of Object.entries(TowerMesh)){","for(const [name,[pos,colors]] of Object.entries(TowerMesh)){if(name.startsWith('Ridge'))continue;")
R("    leaf.geometry=geo;\n   }\n","    leaf.geometry=geo;{const o=tr.position;BS.cay({T,tr,i,che:[2,3.5,5,6.5].some(k=>dist(o.x,o.z-k)<1.6)})}\n   }\n")
R("     prior.call(this,shader,engine);","     prior.call(this,shader,engine);BS.xa(shader);")
R("       gl_FragColor.rgb=floor(dayColor*23.+.5)/23.;\n","       ${VX.XA(3)}\n       gl_FragColor.rgb=floor(dayColor*23.+.5)/23.;\n")
R(" dressing();\n"," dressing();BS.bui({T,scene,height,mat:colorsOfFall[0],geo:nursery.tree_maple_2.children[1].geometry});VX.init(3,{T,scene,camera,renderer})\n")
R("detach(){for(const tr of trees)","detach(){VX.dispose();for(const tr of trees)")
R("(guard?'-pixel-clear93':'-pixel-day')","(guard?'-pixel-clear93':'-pixel-day')+'-v3'")
# cây hình trụ thô ở nửa đông bản đồ: thay bằng cùng loại cây lá như nửa tây, gốc giữ nguyên
R("nursery[i%3===2&&i!==14?'oak':'tree_maple_2'].clone()","nursery.tree_maple_2.clone()");R("if(i%3===2&&i!==14)tr.scale.set(h*.56,h*.76,h*.56);\n  else if(","if(")
MOI('3','(x,z)=>z>17.5&&z<44.5?Math.abs(x-creek(z))-1.1:9','mix(${MT.CA},')
dau=c[:K];i=dau.index('\n')+1;dau=dau[:i]+'window.RKRelics?.paths(DayAtlas[11]);\n'+dau[i:] # nhánh đường của phe-tich.js, chỉ Núi Tuyết
dau=dau.replace("window.RKRelics?.paths(DayAtlas[11]);","window.RKRelics?.paths(DayAtlas[11]);\nRKForest.build(DayAtlas[7]);\nRKExpedition.build(DayAtlas);",1)
import runpy
# Z===7: nhúng khuôn và mã riêng để cả bản thử và bản đóng gói chạy ngoại tuyến.
forest07=open('vung-ve/07.js',encoding='utf-8').read()
chart07=open('khuon-ve/07.json',encoding='utf-8').read()
dau=dau.replace('RKForest.build(DayAtlas[7]);',forest07+'\nObject.assign(RKForest,forest07('+chart07+',chartLines,deckLine,clearance));\nRKForest.build(DayAtlas[7]);',1)
s0=s0.replace("return a*(sin(x*.34","return (Z===7?RKForest.rise(x,z):D.hills?RKExpedition.rise(D,x,z):0)+a*(sin(x*.34",1)
s0=s0.replace("if(t==='tree'||Z2","if(Z===7)RKForest.draw(t,{B,C,O,K,fire,scene,T,motions,x,y,z,height});\n  if(t==='tree'||Z2",1)
s0=s0.replace('if(!M.g[z][x])return false;', 'if(Z===7||D.expanded)return !!M.g[z][x];\n if(!M.g[z][x])return false;',1)
s0=s0.replace("for(const mesh of foreground93){","for(const mesh of foreground93){\n   if(mesh.userData.foreground93.type==='span')continue;",1)
s0=s0.replace(" border(Z,waterAt);"," if(D.expanded)RKExpedition.bridges(D,waterAt,height,put,slab,merge);\n border(Z,waterAt);",1)
s0=s0.replace(" border(Z,waterAt);"," RKExpedition.skyline(Z,{put,slab,log,stone,loop,T});merge();\n border(Z,waterAt);",1)
s=s.replace(" merge();\n for(let j=0;j<640;j++){"," RKExpedition.skyline(3,{put,slab,log,stone,loop,T});\n merge();\n for(let j=0;j<640;j++){",1)
dau=dau.replace("return RKRoutes[0]})(),CANH_D3","RKRoutes[0].paths.push([1.23,30,32,25,36,19,41,10,39,6,33,6,26],[1.24,46,43,55,43,66,40,74,37,78,30]);\nreturn RKRoutes[0]})(),CANH_D3",1)
s0=s0.replace("function waterAt(x,z){let m=500;","function waterAt(x,z){if(D.coast)return D.coast.at(x,z);let m=500;",1)
s0=s0.replace("const waterGL=D.water.map","const coast=D.coast&&new T.DataTexture(D.coast.data,D.coast.width,D.coast.height,T.RedFormat);\nif(coast){coast.minFilter=coast.magFilter=T.LinearFilter;coast.needsUpdate=true}\nconst waterGL=coast?'((texture2D(rkShore,clamp(field.xz/vec2(90.,50.),0.,1.)).r*255.-128.)/32.)':D.water.map",1)
s0=s0.replace("Object.assign(s.uniforms,{rtime:clock,rhero:hero,stepOrigin:step});","Object.assign(s.uniforms,{rtime:clock,rhero:hero,stepOrigin:step});if(coast){s.uniforms.rkShore={value:coast};s.fragmentShader='uniform sampler2D rkShore;\\n'+s.fragmentShader}",1)
s0=s0.replace("detach(){MT.dispose();if(Z2)","detach(){coast?.dispose();MT.dispose();if(Z2)",1)
s0=s0.replace("water+=.008*wave","${Z===6?'water=mix(vec3(.006,.095,.22),vec3(.035,.54,.55),smoothstep(-2.7,.95,edge));water+=vec3(.38,.35,.3)*smoothstep(.86,1.07,edge);':''} water+=.008*wave",1)
s0=s0.replace("return (Z===7?RKForest.rise","return (Z===6?coralRise(x,z):0)+(Z===7?RKForest.rise",1)
s0=s0.replace("pos[i+1]=height(pos[i],pos[i+2]);if(Z2","pos[i+1]=height(pos[i],pos[i+2])-(Z===6?coralRise(pos[i],pos[i+2]):0);if(Z2",1)
s0=s0.replace(" if(D.expanded)RKExpedition.bridges"," if(Z===6)coralCoast({put,T,stone,slab,log,merge,height,scene,motions});\n if(D.expanded)RKExpedition.bridges",1)
s0=s0.replace("if(Z===7)RKForest.draw","if(Z===-1&&DawnQuay.prop(t,{B,C,O,P,K,x,y,z,T,scene,motions,loop,item}))continue;\n  if(Z===7)RKForest.draw",1)
s0=s0.replace("return (Z===6?coralRise","return (Z===-1?DawnQuay.rise(x,z):0)+(Z===6?coralRise",1)
s0=s0.replace("if(D.coast)return","if(Z===-1)return Math.abs(x-DawnQuay.canal(z))-2.6;if(D.coast)return",1)
s0=s0.replace("const waterGL=coast?","const waterGL=Z===-1?'abs(field.x-30.+.24*field.z-2.7*sin(.29*field.z))-2.6':coast?",1)
s0=s0.replace("-(Z===6?coralRise(pos[i],pos[i+2]):0);if(Z2","-(Z===6?coralRise(pos[i],pos[i+2]):Z===-1&&pos[i+2]>10?DawnQuay.rise(pos[i],pos[i+2]):0);if(Z2",1)
s0=s0.replace(" if(Z===6)coralCoast"," if(Z===-1)DawnQuay.draw({put,slab,log,stone,height,merge});\n if(Z===6)coralCoast",1)
s0=s0.replace("   if(mesh.userData.foreground93.type==='span')continue;","   if(mesh.userData.foreground93.type==='span')continue;\n   if(mesh.userData.foreground93.type==='cave'){\n    const alpha=T.MathUtils.smoothstep(hz,35,38.4);\n    mesh.visible=alpha>0;mesh.material.opacity=alpha;mesh.material.transparent=alpha<1;mesh.material.depthWrite=alpha===1;continue\n   }",1)
s0=s0.replace("o.type==='tree'&&!(Z===-1","(o.type==='tree'||o.type==='bloom')&&!(Z===-1",1)
s0=s0.replace("const colorsOfFall=[0,.43,.93]","const colorsOfFall=[0,.43,.93,2]",1)
s0=s0.replace("     `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>","     ${v===2?'diffuseColor.rgb=mix(vec3(.43,.028,.125),vec3(1.55,.72,.88),clamp(diffuseColor.r*2.4,0.,1.));':''}\n     `).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>",1)
s0=s0.replace("leaf.material=colorsOfFall[[0,1,0,2,1][i%5]];","const blossom=Z===-1&&D.objects.some(o=>o.type==='bloom'&&o.x===tr.position.x&&o.z===tr.position.z);\n    leaf.material=colorsOfFall[blossom?3:[0,1,0,2,1][i%5]];",1)
s0=s0.replace("singleProp?0:Z===7?","singleProp?0:(Z===7||Z===6)?",1)
s0=s0.replace("   if(mesh.userData.foreground93.type==='span')continue;","   if(Z===6&&['palm','coral'].includes(mesh.userData.foreground93.type)){\n    const o=mesh.userData.foreground93;\n    const distance=Math.hypot(o.x-hx,o.z-hz);\n    mesh.visible=distance<(o.type==='palm'?31:21)&&o.z<hz+9;\n    mesh.castShadow=distance<12&&o.type==='palm';\n    if(!mesh.visible)continue\n   }\n   if(mesh.userData.foreground93.type==='span')continue;",1)
s0=s0.replace("if(Z===-1)return Math.abs(x-DawnQuay.canal(z))-2.6;","",1)
s0=s0.replace("Z===-1?'abs(field.x-30.+.24*field.z-2.7*sin(.29*field.z))-2.6':coast?","coast?",1)
s0=s0.replace("Z===-1&&pos[i+2]>10?DawnQuay.rise(pos[i],pos[i+2]):0","Z===-1?DawnQuay.deckRise(pos[i],pos[i+2]):0",1)
s0=s0.replace("   if(mesh.userData.foreground93.type==='span')continue;","   if(['canyon','crystal','marsh'].includes(mesh.userData.foreground93.type)){mesh.visible=mesh.geometry.boundingBox.min.z<hz+1;if(!mesh.visible)continue}\n   if(mesh.userData.foreground93.type==='span')continue;",1)
s0=s0.replace("RKExpedition.skyline(Z,{put,slab,log,stone,loop,T})","RKExpedition.skyline(Z,{put,slab,log,stone,loop,T,merge})",1)
s0=s0.replace("const plaza=(x>4&&x<33&&z>10&&z<21.85+.29*sin(x*2.7))||Math.abs(x-18)<1.86&&z<14||Math.abs(x-10)<1.33&&z<29;","const plaza=dist(x,z)<1.95||Math.hypot(x-52.5,z-19.5)<7;",1)
assert s0.count('Z2?.015:.019')==1;s0=s0.replace('Z2?.015:.019','Z2?.015:Z===-1?.0105:.019') # Thành: sương mỏng để thấy rõ cung điện
# Thành: vật sát ngay trước máy quay cũng mờ đi, kể cả khi tia nhìn đi trên nóc
_a="   const target=.018+.982*T.MathUtils.smoothstep(margin,1.02,2.1);";assert s0.count(_a)==1
s0=s0.replace(_a,_a.replace('const target','const c4=camera.position,gan=Z===-1&&b.z>hz+1?Math.max(a.x-1-c4.x,c4.x-b.x-1,c4.z-b.z-4.5,c4.y-b.y-2.2):9;\n   const target').replace('(margin,','(Math.min(margin,gan+1.02),'))
# Trong Thành, ẩn ngay phần tường và nhà nằm giữa máy quay và người chơi.
s0=s0.replace('const box=mesh.geometry.boundingBox,a=box.min,b=box.max;',"""const box=mesh.geometry.boundingBox,a=box.min,b=box.max;
   if(Z===-1){
    const kind=mesh.userData.foreground93.type;
    if(kind==='townWall'||kind==='house'||kind==='stall'){
     mesh.visible=b.z<=hz+.25||a.z>camera.position.z+.5||a.x>hx+2.4||b.x<hx-2.4;
     if(!mesh.visible)continue;
    }
   }""",1)
exec(open("vung-ve/ghep.py",encoding="utf-8").read())
dau,s0=ghep(dau,s0)
exec(open('vung-ve/nhom-d.py',encoding='utf-8').read())
dau=ghep_nhom_d(dau)
dau,s0,s=runpy.run_path("vung-ve/ghep_b.py")["noi"](dau,s0,s)
# Thánh kỵ sĩ mặc đồ thường cũng dùng bộ hình 2D mới; hiệp sĩ 3D cũ chỉ hiện khi trang không có bộ 2D
_k="const showKnight=S.cls==='paladin'&&";_t=dau+s0+s;assert _t.count(_k)==2;_t=_t.replace(_k,_k+'!(window.MON&&MON.J.paladin)&&')
# nhân vật luôn rõ: dưới bóng cây, bóng mây chỉ dịu nhẹ, không tối sầm
_b='brightness(.78) saturate(.86)';assert _t.count(_b)==2,_t.count(_b);_t=_t.replace(_b,'brightness(.96) saturate(1.02)')
# thành: lò rèn, quán trọ, sạp vũ khí, sạp giáp (hình Gemini có sẵn trong kho)
import base64 as _b64
_t+='\nObject.assign(anhKhoi,{'+','.join('"18/%s":"data:image/webp;base64,%s"'%(k,_b64.b64encode(open('../choi/kiem-phim-assets/'+f,'rb').read()).decode()) for k,f in (('lo-ren','c_fforge.webp'),('quan-tro','c_finn.webp'),('sap-vu-khi','v_armstall.webp'),('sap-giap','v_armorstall.webp')))+'})\n'
open('canh-suoi.js','w',encoding='utf-8',newline='\n').write(_t);s=s0
# trang chơi thử: vào thẳng Bờ Suối bằng nhân vật giả, không ghi bản lưu nào
t=open('ban-xoay.html' if '--chinh' in sys.argv else '_xoay.html',encoding='utf-8').read()
import json,glob,os
GJ={os.path.basename(f)[:-7]:json.load(open(f)) for f in glob.glob('xoay/*_g[0-9][0-9]2d.json')};assert len(GJ)==30
# tà áo bay cùng chiều gió của cảnh: chỉ khi đứng hoặc thủ thế, đang ở Bờ Suối, từ bước 8
GIO='''<script>window.GIO=(()=>{const J=%s,A={};return(K,t,now,trai)=>{if(BS.n<8||CANH.key!==2||view!='battle')return null;const d=/^(dung|thu)/.exec(t);if(!d)return null;const k=K.replace('_d','_g');if(!J[k])return null;let a=A[k];if(!a){a=A[k]=new Image();a.src='xoay/'+k+'2d.webp'}if(!a.complete||!a.naturalWidth)return null;const n=d[1]+(trai?'n':'p')+(now/(d[1]=='dung'?280:215)|0)%%4;return{t:n,q:J[k][n],A:a}}})()</script>'''%json.dumps(GJ,separators=(',',':'))
# cỡ quái theo loài, tính bằng số lần chiều cao người (người cao khoảng 2 ô); chỉ đổi hình vẽ, không đụng máu, sát thương, ô đứng
def Q(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:90]);t=t.replace(a,b)
Q("const monSm=m=>","""const CO={'Slime':.55,'Hình Nộm Rơm':1,'Hình Nộm Bao Bố':.95,'Quỷ Lùn Sừng':.75,'Ếch Độc':.6,'Cua Đỏ':.52,'Dơi Ma':.75,'Goblin':.78,'Nấm Quỷ':.85,'Goblin Cung Thủ':.82,'Sói Ma':.72,'Orc Trinh Sát':1.05,'Sứa Điện':.85,'Người Cá Gai':.95,'Bạch Tuộc':.8,'Cá Mập Quỷ':1.15,'Ong Bắp Cày':.65,'Nhện':.6,'Cú Ma':.75,'Treant Hắc Ám':1.35,'Bọ Cạp':.8,'Rắn Cát':.9,'Xác Ướp':1,'Quỷ Cát':1.15,'Ma Đầm Lầy':1,'Thây Ma Đầm':1,'Cá Sấu':1.05,'Phù Thủy Đầm':.95,'Dơi Hang':.75,'Quỷ Lửa':1.05,'Orc':1.15,'Người Đá':1.35,'Sói Tuyết':.75,'Người Tuyết':1.2,'Yeti':1.3,'Phượng Băng':.85,'Bộ Xương':1,'Ác Quỷ Đỏ':.95,'Rồng Con':1,'Hiệp Sĩ Ma':1.1,'Ma Trơi':.7,'Bóng Chữ':.95,'Mắt Hư Không':.85,'Thiên Thạch':1.3,'Long Nhân':1.15,'Phi Long':1.2,'Kỳ Nhông Dung Nham':.75,'Hiệp Sĩ Băng':1.1,'Tinh Linh Băng':1,'Golem Băng':1.35,'Thiên Binh Sa Ngã':1.1,'Sư Thứu':1.15,'Tượng Thần Canh':1.35,'Golem Phù Văn':1.4,'Sách Ma':.65,'Pháp Sư Hắc Ám':.95},COQ=n=>2*(CO[n]||1);
const monSm=m=>""")
Q("h:(MSM.has(tt(c)[0])?.7:1.12)+(c%4)*.03,","h:COQ(tt(c)[0])*(.95+(c%4)*.03),")
Q("h:q.boss?2.9:(MSM.has(q.t[0])?.8:1.3)*(en&&B.m.el?1.25:1),","h:q.boss?3.6:COQ(q.t[0])*(en&&B.m.el?1.15:1),")
Q("(wide&&e.t=='mon'&&!e.en?(e.q.boss?.8:.79):1)","1")
a='<script src="canh.js"></script>';assert t.count(a)==1;t=t.replace(a,'<script src="suoi.js"></script><script src="nui-suoi.js"></script><script src="suoi-12.js"></script><script src="vung-ve/08.js"></script><script src="vung-ve/09.js"></script><script src="vung-ve/10.js"></script><script src="vung-ve/11.js"></script><script src="vung-ve/12.js"></script><script src="vung-xa.js"></script><script src="moi-truong.js"></script><script src="phe-tich.js"></script><script src="vat-v4.js"></script><script src="vat-moi.js"></script><script src="canh-suoi.js"></script>'+GIO)
CHINH="--chinh" in sys.argv # --chinh: bản game chính, không có công cụ thử, dùng bản lưu thật
V="""<script>(async()=>{const q=new URLSearchParams(location.search);if(q.get('tay')==='1')return;for(let i=0;i<150&&!(window.DICHVU&&window.T0);i++)await new Promise(r=>setTimeout(r,100));
const c=ALLC.includes(q.get('lop'))?q.get('lop'):'paladin',l=Math.max(1,Math.min(60,+q.get('cap')||60));const nr=Math.random;let sd=+q.get('seed')||673;Math.random=()=>{sd=(Math.imul(sd,1664525)+1013904223)>>>0;return sd/4294967296};{const im=RK.image;RK.image=function(){const a=im.apply(this,arguments);if(CANH.key===11&&TUYET.on&&window.RKRelics)a.addEventListener('load',()=>{const c=document.createElement('canvas'),W=c.width=a.naturalWidth,H=c.height=a.naturalHeight,b=c.getContext('2d');b.drawImage(a,0,0);b.scale(W/90,H/50);b.lineCap=b.lineJoin='round';b.strokeStyle='#dfe9f6a0';b.lineWidth=.9;for(const[r,...p]of CANH.D.paths.slice(8)){b.beginPath();for(let i=0;i<p.length;i+=2)b.lineTo(p[i]+.5,p[i+1]+.5);b.stroke()}a.src=c.toDataURL()},{once:true});return a}}const vg=+(q.get('vung')??2);await T0(c,l,vg===18?0:vg>=0&&vg<=17?vg:2,vg===18);Math.random=nr;if(q.get('en')==='1')setUI('en');window.VAOXONG=true})()</script><script src="do-khung.js"></script><script src="hud-moi.js"></script><script src="font-game.js"></script><script src="qa.js"></script>"""
if CHINH:V='<script>window.CHINH=1</script><script src="do-khung.js"></script><script src="hud-moi.js"></script><script src="font-game.js"></script>'
i=t.rindex('</body>') if '</body>' in t else len(t);t=t[:i]+V+t[i:]
# số sát thương gọn: cộng dồn theo từng con, đứng lệch bên, chớp nhẹ hơn. Chỉ hiển thị, chỉ ở Bờ Suối
def U(a,b):
    global t
    assert t.count(a)==1,(t.count(a),a[:80]);t=t.replace(a,b)
# Tâm đài nằm trong vành cấm đi. Tìm đường đến ô trống sát vành,
# rồi dùng chính thao tác P khi người chơi bước về phía đài.
U("if(c=='P'){vStop();renderVillage();openWarp();", "if(c=='P'||DawnQuay.rim(nx,ny)){vStop();renderVillage();openWarp();")
U("if(adjT||tgt=='G'){", """if(tgt==='P'){
 for(let y=ty-3;y<=ty+3;y++)for(let x=tx-3;x<=tx+3;x++){
  if(!vBlocked(x,y)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([i,j])=>DawnQuay.rim(x+i,y+j)))goal.add(x+','+y)
 }
}else if(adjT||tgt=='G'){""")
# bộ dò hình mất: trước đây 2,5 giây đọc ngược GPU một lần (khựng 15-230 ms). Giờ chỉ dò sau khi máy ngủ, đổi thẻ hoặc mất ngữ cảnh
U("setInterval(gfxCheck,2500);","{let l=performance.now();setInterval(()=>{const n=performance.now();if(n-l>7000)gfxCheck();l=n},2500)}addEventListener('focus',()=>setTimeout(gfxCheck,300));")
U("function camText(s,c,on,o){","const SV=()=>CANH.key!=null&&view=='battle',SO=(q,L)=>{for(let k=0;k<5;k++){const v=L.find(u=>u!==q&&u.x!=null&&Math.abs(u.x-q.x)<46*q.rt&&Math.abs(u.y-q.y)<17*q.rt);if(!v)break;q.y=v.y-18*q.rt}};\nfunction camText(s,c,on,o){if(on=='e'&&SV()&&/^\\d+$/.test(s)){const t0=o&&o.t||performance.now(),v=CAM.txt.find(q=>q.num&&q.m===B.m&&Math.abs(t0-q.t)<620);if(v){v.num+=+s;v.crit=v.crit||o&&o.crit;v.c=v.crit?'#ffd23c':v.c;v.s=v.num+(v.crit?'!':'');v.d=Math.max(v.d,Math.min(1300,t0-v.t+620));return}o=Object.assign({},o,{num:+s,m:B.m,d:820});if(o.crit)s+='!'}\n")
U("const l=CAM.txt.filter(q=>q.on=='e'&&n-q.t<650);","const l=CAM.txt.filter(q=>q.on=='e'&&!q.num&&n-q.t<650);")
U("if(q.x==null){q.x=o.x+","if(q.x==null&&q.num){const v=A&&o.x<A.x?-1:1;q.rt=rt;q.x=o.x+v*o.s*.42;q.y=o.y+o.h*.06;q.r=20;SO(q,CAM.txt)}if(q.x==null){q.x=o.x+")
U("const k=t<.15?1.5-t*3.3:1,fs=(q.sm?15:q.big?26:20)*rt*(q.crit?1.35:1)*k;","const nho=SV()&&(q.num||q.pi!=null),k=t<.15?(nho?1.2-t*1.33:1.5-t*3.3):1,fs=nho?(q.pi!=null?11:q.crit?19:14)*rt*k:(q.sm?15:q.big?26:20)*rt*(q.crit?1.35:1)*k,vn=nho?.6:1;if(nho&&q.pi!=null&&!q.rt){q.rt=rt;q.r=18;SO(q,CAM.txt)}")
U("g.lineWidth=9*rt;g.strokeStyle='rgba(16,6,4,.62)';g.strokeText(q.s,q.x,q.y-t*(q.r||50)*rt+2*rt);g.lineWidth=5*rt;","g.lineWidth=9*rt*vn;g.strokeStyle='rgba(16,6,4,.62)';g.strokeText(q.s,q.x,q.y-t*(q.r||50)*rt+2*rt);g.lineWidth=5*rt*vn;")
U("if(CAM.fx.length){g.save();g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothing","if(CAM.fx.length){g.save();g.globalAlpha=SV()?.74:1;g.globalCompositeOperation='source-over';g.imageSmoothing")
U("g.globalAlpha=.85*(1-t)*(1-t);g.fillStyle=q.c||'#fff';","g.globalAlpha=(typeof SV=='function'&&SV()?.34:.85)*(1-t)*(1-t);g.fillStyle=q.c||'#fff';")
if not CHINH:t=t.replace('<head>',"<head><script>/* bản thử: bộ nhớ riêng trong trang, không đụng bản lưu nào */{const m={};const st=new Proxy({},{get:(_,k)=>k==='getItem'?a=>m[a]??null:k==='setItem'?(a,b)=>{m[a]=''+b}:k==='removeItem'?a=>{delete m[a]}:k==='clear'?()=>{for(const a in m)delete m[a]}:m[k],set:(_,k,v)=>(m[k]=''+v,true),deleteProperty:(_,k)=>delete m[k],has:(_,k)=>k in m,ownKeys:()=>Object.keys(m),getOwnPropertyDescriptor:(_,k)=>k in m?{value:m[k],enumerable:true,configurable:true}:undefined});Object.defineProperty(window,'localStorage',{value:st})}</script>",1)
# vật che: mỗi vật giữ một tấm mép mềm riêng, vẽ lại khi góc nhìn đổi. Trước đây 14 vật dùng chung một tấm nên trình duyệt sao chép 14 lần mỗi khung
_c=open('main92/che-khuat.js',encoding='utf-8').read()
def K(a,b):
    global _c
    assert _c.count(a)==1,(_c.count(a),a[:80]);_c=_c.replace(a,b)
K("const feather=document.createElement('canvas'),fg=feather.getContext('2d');\n function eraseSoft(g,src,x,y,w,h){","const MEM=new Map();\n function eraseSoft(g,src,x,y,w,h,o){")
K("  if(feather.width<w)feather.width=Math.ceil(w/64)*64;\n  if(feather.height<h)feather.height=Math.ceil(h/64)*64;\n","""  let e=MEM.get(o);const key=khoa(x,y,w,h);
  if(e&&e.key===key){g.drawImage(e.c,0,0,w,h,x,y,w,h);return}
  if(!e){if(MEM.size>=40)MEM.delete(MEM.keys().next().value);e={c:document.createElement('canvas')};e.g=e.c.getContext('2d');MEM.set(o,e)}e.key=key;
  const feather=e.c,fg=e.g;if(feather.width<w)feather.width=Math.ceil(w/64)*64;
  if(feather.height<h)feather.height=Math.ceil(h/64)*64;
""")
# vật cao che cả quái đứng xa phía sau, tính theo tia nhìn từ máy quay
K("E.some(e=>e.y<o.y&&o.y-e.y<6&&Math.abs(e.x-o.x)<o.r+1.3)","E.some(e=>e.y<o.y&&o.y-e.y<30&&Math.abs(e.x+(c.position.x-e.x)*(o.y-e.y)/Math.max(1,c.position.z-e.y)-o.x)<Math.max(o.r,(bounds(o).max.x-o.box.min.x)*.5)+(o.y-e.y<6?1.3:.9))")
K("eraseSoft(g,dst,X,Y,ww,hh);","eraseSoft(g,dst,X,Y,ww,hh,o);")
K("if(cx+1.55*rx<x||cx-1.55*rx>x+w||cy+1.55*ry<y||cy-1.55*ry>y+h){g","const xa=cx+1.55*rx<x||cx-1.55*rx>x+w||cy+1.55*ry<y||cy-1.55*ry>y+h;if(xa&&src!==scratch95){g")
K("  fg.save();fg.translate(cx-x,cy-y);","  if(!xa){fg.save();fg.translate(cx-x,cy-y);")
K("fg.fillRect(-1.56,-1.56,3.12,3.12);fg.restore();","fg.fillRect(-1.56,-1.56,3.12,3.12);fg.restore()}")
# vật quá nhiều hoặc quá gần không vào được bộ đệm cũ: vẫn giữ kết quả khi máy quay đứng yên
K(" function eraseSoft(g,src"," const khoa=(x,y,w,h)=>[serial93,x,y,w,h,...gap93.map(v=>v.toFixed(2))].join();\n function eraseSoft(g,src")
K("  let dst,X,Y,ww,hh,hit,stamp;","  let dst,X,Y,ww,hh,hit,stamp;if(W!==width93||H!==height93||cam93.elements.some((a,i)=>Math.abs(a-m.elements[i])>1e-7)){width93=W;height93=H;cam93.copy(m);serial93++}")
K("   if(!(ww>0&&hh>0)){X=Y=0;ww=W;hh=H}\n","   if(!(ww>0&&hh>0)){X=Y=0;ww=W;hh=H}\n   {const e=MEM.get(o);if(e&&e.key===khoa(X,Y,ww,hh)){g.globalAlpha=o.mesh?o.mesh.material.opacity:1;g.filter='none';g.shadowColor='transparent';g.globalCompositeOperation='destination-out';g.drawImage(e.c,0,0,ww,hh,X,Y,ww,hh);g.restore();return}}\n")
K("xoa(){cache.clear();","xoa(){cache.clear();MEM.clear();")
# một nét gom hàng nghìn tam giác làm trình duyệt chậm theo bình phương: tô từng nhóm 256
K("const coords=new Float64Array(6);function ve(g,P,M,W,H){const e=M.elements;","const coords=new Float64Array(6);function ve(g,P,M,W,H){const e=M.elements;let nhom=0;")
K("g.lineTo(q[4],q[5])}g.closePath()}}","g.lineTo(q[4],q[5])}g.closePath();if(++nhom===256){g.fill();g.beginPath();nhom=0}}}")
open('che-khuat-suoi.js','w',encoding='utf-8',newline='\n').write(_c)
U('<script src="che-khuat.js"></script>','<script src="che-khuat-suoi.js"></script>')
# khung đầu sau khi đổi lớp chưa có tên bộ cũ
U('(J[K2]._h||130)','(J[K2]?._h||130)')
# ---- chủ dự án: tầm đánh rộng hơn, quái dày hơn. Sát thương từng con và số con ra đòn mỗi lượt giữ nguyên (trần 2 con ở vùng tập, 3 con ở vùng sau)
U("const VISN=3;","const VISN=5;/* đàn hiện 6 con, chiêu lan trúng cả 6 */const TAMV=()=>S.cls=='archer'?10:isMage(S.cls)?7:5;")
U("isMage(S.cls)?(rngM(q)?3:2):S.cls=='berserk'?1:2;","S.cls=='archer'?7:isMage(S.cls)?(rngM(q)?5:4):S.cls=='berserk'?1:2;")
U("const fightD=q=>q.boss||bigM(q)?2:","const fightD=q=>q.boss||bigM(q)?(S.cls=='archer'?7:isMage(S.cls)?4:2):")
U("if(R>(q.boss?3:2))continue;let d=99;","if(R>(q.boss?Math.max(3,TAMV()):TAMV()))continue;let d=99;")
if not CHINH:U("if(CHB(...c,4,4)>2)return;","if(CHB(...c,4,4)>TAMV())return;")
# quái đã ở gần thì đứng đánh luôn, không lùi ra cho đủ tầm; quái lao tới vừa vào tầm là vào trận
U("function placeFight(M,q){const D=fightD(q),l=q.n-1,c0=memCell(q,l),","function placeFight(M,q){const l=q.n-1,c0=memCell(q,l),D0=fightD(q),D=Math.min(D0,Math.max(S.cls=='berserk'&&!q.boss&&!bigM(q)?1:2,CHB(c0[0],c0[1],M.px,M.py))),")
U("(x,y)=>!terr(M,x,y)),mx=D+1;let b=null","(x,y)=>!terr(M,x,y)),mx=D0+1;let b=null")
U("if(adj(q)){q.al=0;tryEngage();","if(adj(q,Math.max(2,TAMV()-1))){q.al=0;tryEngage();")
# sửa kẹt đòn: con đầu đàn bị đồng đội chiếm chỗ thì chọn ô thật sự trống và tới được (kin), không chọn lại đúng ô bị chiếm.
# đứng yên mà ngoài tầm thì thử tìm chỗ lại mỗi 0,8 giây. Sát thương, tầm đánh, nhịp giữ nguyên
U("function placeFight(M,q){","function placeFight(M,q,kin){")
U("ok=canStand(M,q,l,occSet(M,q),heroSet(M)),Z=flood(M,c0[0],c0[1],14,ok)","ok=canStand(M,q,l,kin?occSet(M,q,l):occSet(M,q),heroSet(M)),Z=flood(M,c0[0],c0[1],14,ok)")
U("+z*.35+(los?0:3)","+z*(kin?1.2:.35)+(los?0:3)")
U("if(now-p.w>800){p.w=0;","if(now-p.w>(l&&en?350:800)){p.w=0;")
U("if(l){if(en){if(!placeFight(M,q)){","if(l){if(en){if(!placeFight(M,q,1)){")
U("if(!t||t[0]==p.c[0]&&t[1]==p.c[1]){p.w=0;break}","if(!t||t[0]==p.c[0]&&t[1]==p.c[1]){p.w=0;if(t&&l&&en&&now>=(p.r||0)&&CHB(p.c[0],p.c[1],M.px,M.py)>fightD(q)+1){p.r=now+800;if(placeFight(M,q,1))continue}break}")
# chỉ khai chiến từ xa khi đường tới con đó gần thẳng, tránh đánh vòng qua cây, đá
U("if(d<=8)L.push({d,i,j,","if(d<=(R>2?R+4:8))L.push({d,i,j,")
U("gn=zz.per+(z<5?13:26);","gn=Math.round((zz.per+(z<5?13:26))*1.25);")
U("Math.abs(q.x-free[j][0])<6&&Math.abs(q.y-free[j][1])<4","Math.abs(q.x-free[j][0])<5&&Math.abs(q.y-free[j][1])<4")
# câu dài tự xuống dòng trong khung, cùng cỡ chữ; khung không chạm bàn phím gợi ý và ô chiêu
U("#app.vbat2 .bfight #word .cur{background:#ffdb86","#app.vbat2 .bfight .bword{max-width:100%;box-sizing:border-box}#app.vbat2 .bfight #word{text-wrap:balance}\n@media(min-width:1001px){#app.vbat2 .bfight{max-width:min(760px,calc(100vw - 616px))!important}}\n#app.vbat2 .bfight #word .cur{background:#ffdb86")
# người trong làng cao 0,95 lần hero
U("+'.png',h:1.5,x:x+.5,y:y+.5,t:'npc'","+'.png',h:VAT.on?VAT.NGUOI:1.5,x:x+.5,y:y+.5,t:'npc'")
# bóng tiếp xúc nhỏ sát đáy vật phẩm
U("  if(e.t=='item'&&e.glint&&al>.3){","  if(e.t=='item'&&VAT.on&&!e.portal&&img){softShade(g,X,Y-s*.01,w*.46,Math.max(3,s*.055),0,al*.62)}\n  if(e.t=='item'&&e.glint&&al>.3){")
# rương nẹp sắt, giếng, NPC pixel theo vùng
U("L.push({i:im(o[0]),x:i.x+.5,y:i.y+.5,h:o[1],t:'item'","const vm=VAT.on&&o[0]!='c_crystal.webp';L.push({get i(){return vm?VAT.hinh(i.t,z):im(o[0])},x:i.x+.5,y:i.y+.5,h:vm?VAT.CAO[i.t]:o[1],t:'item'")
U("(e.t=='mon'||e.t=='npc'&&!e.still||","(e.t=='mon'||e.t=='item'&&VAT.on||e.t=='npc'&&!e.still||")
# nhân vật ghép từng món, 4 hướng: nhan-vat.js nạp ngay sau phần nhân vật cũ
U("return{on,J,A,anh,hat,mat,nguoi,","return{on,J,A,anh,hat,mat,nguoi,phu,")
MJ={os.path.basename(f)[2:-5]:json.load(open(f)) for f in glob.glob('xoay-mon/m_*.json')}
open('nhan-vat.js','w',encoding='utf-8',newline='\n').write(open('xoay/ken-codex.js',encoding='utf-8').read()+open('xoay/mon2d.js',encoding='utf-8').read().replace('/*TOADO*/{}',json.dumps(MJ,separators=(',',':'))))
U('<script src="do-khung.js"></script>','<script src="nhan-vat.js"></script><script src="do-khung.js"></script>')
U("pixelField?1/Math.max(1,Math.round(innerHeight/360))","pixelField?(location.search.includes('net=1')?1:1/Math.max(1,Math.round(innerHeight/360)))")
U("if(adj(q,Math.max(2,TAMV()-1)))","if(adj(q,S.cls=='archer'?6:isMage(S.cls)?5:3))")
# tìm quái xa hơn: loang đường đi đủ dài cho tầm mới; quái cũng thấy người từ xa hơn
U("Z=flood(M,M.px,M.py,9,(x,y)=>","Z=flood(M,M.px,M.py,15,(x,y)=>")
U("const AG={see:5,les:4,leash:7,","const AG={see:7,les:5,leash:9,")
# không ngắt dòng giữa một từ: gom chữ cái của từng từ vào một khối, từ quá dài vẫn được phép xuống dòng
U("${dark&&c!=' '?'•':sh(c)}</span>`}).join('')}","${dark&&c!=' '?'•':sh(c)}</span>`}).reduce((o,h,i,a)=>{const w=T.w,c=[...w];if(c.length<2||!w.includes(' '))return o+h;const cach=c[i]==' ',dau=!cach&&(i==0||c[i-1]==' '),het=!cach&&(i==c.length-1||c[i+1]==' ');return o+(dau?'<span class=tu>':'')+h+(het?'</span>':'')},'')}")
U("#app.vbat2 .bfight #word .cur{background:#ffdb86","#app.vbat2 .bfight #word .tu{display:inline-block;max-width:100%}#app.vbat2 .bfight #word .cur{background:#ffdb86")
# còn màn tải thì quái chưa được đánh úp
U("if(DLG||MENU||B.dead||B.ko||B.m||B.ev||document.hidden){M.calm=","if(DLG||MENU||B.dead||B.ko||B.m||B.ev||document.hidden||CAM.ld!=null||CAM.op){M.calm=")
if CHINH:
    U('<script src="nhan-vat.js"></script><script src="do-khung.js"></script>','<script src="nhan-vat.js"></script>')
    # nhân vật lưu từ trước khi có Cung thủ: thêm chỗ cho lớp mới, giữ nguyên mọi thứ đang có
    U("function fixS(s){","function fixS(s){{const f=fresh().heroes;s.heroes=s.heroes||{};for(const k in f)if(!s.heroes[k])s.heroes[k]=f[k]}")
    # tấm hình nhân vật đời trước không đóng kèm
    U("const anh=k=>{if(!J[k])return null;","const anh=k=>{return null;")
U("Lv.${ADVLV[r]} lên ${rankN","Lv.${ADVLV[r]} ${UI=='en'?'to':'lên'} ${rankN")
U("CAM.fx.forEach(q=>{const t=(now-q.t)/q.d;","CAM.fx.forEach(q=>{if(q.runeHD)return;const t=(now-q.t)/q.d;")
U("if(E)CAM.lastE=E;","if(E)CAM.lastE=E;\n if(A)for(const q of CAM.fx){if(!q.runeHD||now<q.t)continue;g.save();try{g.globalAlpha=1;g.globalCompositeOperation='source-over';q.f(g,(now-q.t)/q.d,A,q.fix||E||CAM.lastE||A,q)}finally{g.restore()}}")
# Thành: vào và hồi sinh ở quảng trường (THANH.VAO); cổng ra lùi về đúng ô vừa đứng dù đi từ hướng nào
U("V={px:6,py:7,dir:'u'","V={px:52,py:27,dir:'u'") # nhân vật mới: bắt đầu trên đại lộ trước vòi nước, không còn ở góc làng cũ
# mọi cổng thành dẫn ra Bài 1; vùng xa đi bằng vòi nước
U("function gateMenu(){pickZone(S.unlocked-1>=ZONES.length?ZONES.length-1:S.unlocked-1)}","function gateMenu(){pickZone(0)}")
U("if(c=='G')s.base.push(","if(c=='G'&&r[x-1]!='G'&&VMAP[y-1][x]!='G')s.base.push(")
t=t.replace("⚔ Ra ngoài làng","⚔ Ra Sân tập 1").replace("⚔ Leave village","⚔ To Training Ground 1")
for a,b in((r"V\.px=18;V\.py=20","V.px=52;V.py=27"),(r"let V=\{px:18,py:20","let V={px:52,py:27")):
    t,n=re.subn(a,b,t);assert n,a
U("if(c=='G'){vStop();V.py=ny+1;","if(c=='G'){vStop();V.px=nx-dx;V.py=ny-dy;")
# đòn đánh toàn thân và vệt chiêu (don/): nạp sau phần hiệu ứng của Codex
U('<script src="nhan-vat.js"></script>','<script src="nhan-vat.js"></script><script>\n'+open('don/don.js',encoding='utf-8').read().replace('/*KHUNG*/{}',open('don/khung.json').read()).replace('/*CHAY*/{}',open('don/khung-chay.json').read())+'\n'+open('don/don-thuong.js',encoding='utf-8').read()+'\n'+open('don/ne.js',encoding='utf-8').read().replace('/*LAN*/{}',open('don/khung-lan.json').read())+'\n</script>')
U("sw=CAM.swn||0,fl=190;","sw=CAM.swn||0,fl=window.DON&&!window.DONTAT?DON.fl(k):190;")
U("g.imageSmoothingEnabled=true;\n for(const e of L){if(e.t=='live')","g.imageSmoothingEnabled=true;window.DON?.dat(g,now,proj,eng,he);\n for(const e of L){if(e.t=='live')")
exec(compile(open("quai-chieu/ghep.py",encoding="utf-8").read(),"quai-chieu/ghep.py","exec"))
# ảnh quái: dùng thẳng tệp có thật, không đòi .png khi .webp chưa tải xong (hết lỗi 404 hoa_long.png ở lời thoại boss)
import re as _r
_m=t[t.index('const MIMG='):t.index('function art(')];_ids=set(_r.findall(r"""['"]\s*:\s*['"]([a-z0-9_]+)['"]""",_m))
_A='../choi/kiem-phim-assets/';_old=sorted(x for x in _ids if not os.path.exists(_A+'iso_m_'+x+'.webp') and os.path.exists(_A+x+'.png'))
def _doi(a,b):
    global t
    assert t.count(a)==1,a;t=t.replace(a,b)
_doi("function whoArt(e,n){","const PNGM=new Set("+repr(_old)+");"+chr(10)+"function whoArt(e,n){")
_doi("const mm=MIMG[n];if(mm)return art(e,mm);","const mm=MIMG[n];if(mm)return mArt(e,mm);")
_doi("const g='iso_m_'+f;MALT[g]=MALT[g]||f;return art(e,g)","return art(e,PNGM.has(f)?f:'iso_m_'+f)")
_doi("return a.complete&&!a.naturalWidth?im(f+'.png'):a}","return a}")
_doi("function monFile(f){const a=im('iso_m_'+f+'.webp');if(okI(a))return a;","function monFile(f){const a=im(PNGM.has(f)?f+'.png':'iso_m_'+f+'.webp');")
# ảnh lỗi mạng: thử lại đúng tệp đó một lần
_doi("if(!f&&n&&!/^iso_/.test(n)&&!i.dataset.f3)","if(!f&&n&&!i.dataset.f3)")
_doi("i.src=/^npc|^fig|","i.src=PNGM.has(n)||/^iso_|^npc|^fig|")
# màn hình từ 800 điểm ảnh trở lên vẽ cỡ 540 dòng cho rõ nét (trước là 360, phóng gấp 3 nên nhòe)
_doi('Math.round(innerHeight/360)','Math.round(innerHeight/(innerHeight>=800&&!location.search.includes("net=0")?540:360))')
# Thành: đài phun nước là chỗ dịch chuyển, bỏ viên đá xanh; bản đồ nhỏ, bấm vào là đi tới
_doi("{f:'c_crystal.webp',h:1,x:x+.5,y:y+.5,t:'npc',still:1,portal:1,lab:'Cổng dịch chuyển',cell:[x,y]}","{f:null,h:0,x:x+.5,y:y+.5,t:'npc',still:1,lab:'Cổng dịch chuyển',cell:[x,y]}")
_doi("<div class=vzone>${EN2('Thành Bình Minh','Dawn Town')}</div>","<canvas id=mm class=vmm width=450 height=250 onclick='vMiniGo(event)' onmousemove='vMiniTen(event)' onmouseleave='vMiniTen({target:this,clientX:-999,clientY:-999})'></canvas><div id=mmten class=vmt style='display:none'></div><div class=vzone>${EN2('Thành Bình Minh','Dawn Town')}</div>")
_doi("$('#camslot').replaceWith(CV);paintFigs()}\nlet MENU=0;","$('#camslot').replaceWith(CV);paintFigs();vMini()}\nfunction vMini(){const c=$('#mm');clearTimeout(vMini.t);if(!c)return;if(CANH.key!==-1){vMini.t=setTimeout(vMini,250);return}const g=c.getContext('2d');g.drawImage(RKMapPreview().terrain(),0,0);const o=(x,y,r,m)=>{x=x*5+2;y=y*5+2;g.fillStyle='#1c0e06';g.fillRect(x-r-2,y-r-2,2*r+4,2*r+4);g.fillStyle=m;g.fillRect(x-r,y-r,2*r,2*r)};const L=[];VMAP.forEach((r,y)=>[...r].forEach((k,x)=>{const i='BSAPIEoGW'.indexOf(k);if(i<0||k=='G'&&(r[x-1]=='G'||VMAP[y-1][x]=='G'))return;if(!BTT.naturalWidth)return o(x,y,6,'#ffe066');g.imageSmoothingEnabled=false;L.push([x*5+2,y*5+2,i,k=='W'||k=='o'?19:23])}));for(let n=0;n<40;n++)for(const p of L){for(const q of L)if(p!==q){const dx=p[0]-q[0]||.1,dy=p[1]-q[1],d=Math.hypot(dx,dy),m=(p[3]+q[3])*.88-d;if(m>0){p[0]+=dx/d*m*.3;p[1]+=dy/d*m*.3}}p[0]=Math.max(p[3],Math.min(450-p[3],p[0]));p[1]=Math.max(p[3],Math.min(250-p[3],p[1]))}for(const p of L)g.drawImage(BTT,p[2]*52,0,52,52,p[0]-p[3]|0,p[1]-p[3]|0,2*p[3],2*p[3]);o(V.px,V.py,8,'#fff');o(V.px,V.py,4,'#ff3b5c')}\nconst BTT=new Image();BTT.onload=()=>{try{vMini()}catch(_){}};BTT.src='bieu-tuong.png';\nfunction vMiniTen(e){const r=e.target.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*90,Y=(e.clientY-r.top)/r.height*50;let n='',d=4.5;VMAP.forEach((w,y)=>[...w].forEach((k,x)=>{const h=Math.hypot(x+.5-X,y+.5-Y);if('BSAPIEoGW'.includes(k)&&h<d){d=h;n={B:EN2('Thợ rèn','Blacksmith'),S:EN2('Tiệm vũ khí, trang phục','Arms and outfits'),A:EN2('Trưởng làng: nhiệm vụ','Elder: quests'),P:EN2('Đài phun nước: dịch chuyển','Fountain: teleport'),I:EN2('Quán trọ','Inn'),E:EN2('Học viện','Academy'),o:EN2('Bảng tin','Notice board'),G:EN2('Cổng ra bản đồ','Gate to the map'),W:EN2('Giếng làng','Village well')}[k]}}));const t=$('#mmten');if(t){t.textContent=n;t.style.display=n?'':'none'}}\nfunction vMiniGo(e){const r=$('#mm').getBoundingClientRect();THANH.bam((e.clientX-r.left)/r.width*90,(e.clientY-r.top)/r.height*50)}\nlet MENU=0;")
_doi("</style></head>" if t.count("</style></head>")==1 else "</head>","<style>.vvil .vmt{position:fixed;top:calc(52px + min(360px,32vw)*.5556);right:10px;z-index:31;background:#1c0e06e0;color:#ffe9b0;border:2px solid #8a5a2b;padding:3px 8px;font-size:13px;pointer-events:none}.vvil #mm.vmm{position:fixed!important;top:44px!important;right:10px!important;left:auto!important;width:min(360px,32vw)!important;height:auto!important;z-index:30;pointer-events:auto;cursor:pointer}@media(max-width:700px){.vvil #mm.vmm{top:8px!important;width:130px!important}}</style></head>" if t.count("</style></head>")!=1 else "</style><style>.vvil .vmt{position:fixed;top:calc(52px + min(360px,32vw)*.5556);right:10px;z-index:31;background:#1c0e06e0;color:#ffe9b0;border:2px solid #8a5a2b;padding:3px 8px;font-size:13px;pointer-events:none}.vvil #mm.vmm{position:fixed!important;top:44px!important;right:10px!important;left:auto!important;width:min(360px,32vw)!important;height:auto!important;z-index:30;pointer-events:auto;cursor:pointer}@media(max-width:700px){.vvil #mm.vmm{top:8px!important;width:130px!important}}</style></head>")
# ?cap60=1: nâng mọi nhân vật đã lưu lên cấp 60, mở hết vùng để xem bản đồ; giữ đồ, xu; bản cũ cất ở rk_claude_truoc60
_doi("// Leave legacy saves alone.","if(new URLSearchParams(location.search).has('cap60')){if(Object.keys(SAVES).length){if(!localStorage.rk_claude_truoc60)localStorage.rk_claude_truoc60=JSON.stringify(SAVES);for(const s of Object.values(SAVES)){const h=s.heroes&&s.heroes[s.cls];if(!h)continue;h.sp=(h.sp||0)+Math.max(0,60-h.lv);h.lv=60;h.xp=0;h.hp=99999;s.unlocked=18}localStorage.rk_claude_slots=JSON.stringify(SAVES)}else window.CAP60MOI=1;history.replaceState(null,'',location.pathname)}\n// Leave legacy saves alone.")
# máy chưa có nhân vật nào mà mở ?cap60=1: tạo sẵn 5 lớp cấp 60, mặc trọn bộ Thiên Thần, mở hết vùng
_doi("\nrender();\n","\nif(window.CAP60MOI){const N=UI=='en'?['Paladin','Berserker','Mage','Sage','Archer']:['Thánh Kỵ Sĩ','Cuồng Chiến','Pháp Sư','Hiền Triết','Cung Thủ'],cu=S;ALLC.forEach((k,i)=>{S=fresh();S.id='h60'+k;S.cls=k;S.name=N[i];S.lang=UI;S.intro=1;S.unlocked=18;S.gold=50000;S.when=Date.now()-i;const h=S.heroes[k];h.lv=60;h.sp=59;h.hp=99999;h.mp=999;for(const s of Object.keys(SLOTS))h.eq[s]=mkStar(s,16);SAVES[S.id]=S});S=cu;localStorage.rk_claude_slots=JSON.stringify(SAVES)}\nrender();\n")
_doi("function loadHero(id){S=fixS(SAVES[id]);ORDER=[S.cls];","function loadHero(id){S=fixS(SAVES[id]);ORDER=[S.cls];healAll(0);")
# chạy thay cho đi bộ: 4,2 ô mỗi giây
_doi('const WALK=340;','const WALK=238;');_doi('dist>1.15?4.4:1020/WALK','dist>1.15?6.2:1020/WALK')
if not CHINH:
    sys.path.insert(0,'don');import nhip;t=nhip.ap(t)
TEN='ban-chinh.html' if CHINH else 'ban-suoi.html'
open(TEN,'w',encoding='utf-8',newline='\n').write(t);print(TEN,len(t))
