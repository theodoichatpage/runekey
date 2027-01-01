const fs=require('fs');setTimeout(()=>{console.log('HET GIO');process.exit(1)},115000);const sl=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const L=await(await fetch('http://127.0.0.1:9377/json/list')).json(),t=L.find(x=>x.type=='page');const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let id=0;const P={},ERR=[],N4=[];
const S=(m,p={})=>new Promise(r=>{const i=++id;P[i]=r;ws.send(JSON.stringify({id:i,method:m,params:p}))});
ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.method=='Page.javascriptDialogOpening'){console.log('HOP THOAI',d.params.type,d.params.message);S('Page.handleJavaScriptDialog',{accept:true})}if(d.id&&P[d.id]){P[d.id](d.result||d);delete P[d.id]}else if(d.method=='Runtime.exceptionThrown')ERR.push((d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text).slice(0,300));else if(d.method=='Network.responseReceived'&&d.params.response.status>=400)N4.push(d.params.response.url)};
const E=async x=>{const r=await S('Runtime.evaluate',{expression:`(async()=>{const W=t=>new Promise(r=>setTimeout(r,t));${x}})()`,awaitPromise:true,returnByValue:true});return r.exceptionDetails?'LOI '+(r.exceptionDetails.exception?.description||''):r.result?.value};
const SH=async n=>fs.writeFileSync(n,Buffer.from((await S('Page.captureScreenshot',{format:'jpeg',quality:88})).data,'base64'));
await S('Runtime.enable');await S('Network.enable');await S('Page.enable');await S('Emulation.setDeviceMetricsOverride',{width:1280,height:720,deviceScaleFactor:1,mobile:false});await S('Emulation.setFocusEmulationEnabled',{enabled:true});


// quét vật cản thật của từng cảnh: cắt lát từ trên xuống, chỗ có vật cao 0,5–1,3 trên mặt đất là chặn
const U='http://127.0.0.1:8746/index.html';await S('Page.navigate',{url:U+'?qa='+Date.now()});for(let i=0;i<90;i++){await sl(300);if(await E("return document.readyState=='complete'&&typeof S!='undefined'&&!!window.MON"))break}
fs.mkdirSync('co',{recursive:true});
for(const z of process.argv.slice(2).map(Number)){const r=await E(`const DN=()=>{while(DLG){if(DLG.lines[DLG.i][3])dlgPick(0);else dlgNext()}};localStorage.clear();S=fresh();S.id='t';S.cls='archer';S.name='Thu';S.heroes.archer.lv=60;S.intro=1;S.unlocked=18;S.heroes.archer.hp=hs('archer').maxhp;ORDER=['archer'];titleDone=true;if(${z}<0)goVillage();else pickZone(${z});for(let i=0;i<120&&(!RK.frame?.three||CAM.ld!=null||CAM.op||CANH.key!==${z});i++){DN();await W(100)}await W(1500);
const T=THREE,c=CANH.cur,R=c.renderer||CANH.gl(),sc=c.scene,K=6,w=90*K,h=50*K,rt=new T.WebGLRenderTarget(w,h,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}),mat=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide,blending:T.NoBlending});
const an=[],hien=[];const KM={};sc.traverse(o=>{const x=o.isPoints||o.isSprite||o.isLine||o.isMesh&&(o.material.type=='ShaderMaterial'||/Meadow|Grass|NenXa|Panorama|Bui|DauChan|Sky/i.test(o.name)||o.material.transparent&&o.material.opacity<.95);if(x){if(o.visible){an.push(o);o.visible=false}}else if(!o.visible){hien.push(o);o.visible=true}if(o.isMesh&&!x){const k=(o.name||'')+(o.material.transparent?'T':'')+(o.material.alphaTest?'A':'');KM[k]=(KM[k]||0)+1}});
const cf=sc.fog,bg=sc.background;sc.background=null;sc.overrideMaterial=mat;
const G=new Float32Array(w*h);for(let j=0;j<h;j++)for(let i=0;i<w;i++)G[j*w+i]=c.height((i+.5)/K,(j+.5)/K);let lo=1e9,hi=-1e9;for(const v of G){lo=Math.min(lo,v);hi=Math.max(hi,v)}
const cam=new T.OrthographicCamera(-45,45,25,-25,0,40);cam.up.set(0,0,-1);const out=new Uint8Array(w*h),px=new Uint8Array(w*h*4);const D0=[];
for(let b=Math.floor(lo*2)/2;b<=hi;b+=.5){const top=b+1.55;cam.position.set(45,top,25);cam.lookAt(45,top-1,25);cam.updateMatrixWorld();cam.updateProjectionMatrix();R.setRenderTarget(rt);R.setClearColor(0xffffff,1);R.clear();R.render(sc,cam);R.readRenderTargetPixels(rt,0,0,w,h,px);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const g=G[j*w+i];if(g<b||g>=b+.5)continue;const k=((h-1-j)*w+i)*4,d=(px[k+3]/255+px[k+2]/255/256+px[k+1]/255/65536)*(255/256),y=top-d*40;if(d>.99)out[j*w+i]=2;else if(y>g+.5)out[j*w+i]=1;if(i%97==0&&j%61==0)D0.push([i,j,+g.toFixed(2),+y.toFixed(2)])}}
R.setRenderTarget(null);sc.overrideMaterial=null;sc.background=bg;an.forEach(o=>o.visible=true);hien.forEach(o=>o.visible=false);
const M=B&&B.map,rd=[];for(let y=0;y<50;y++)for(let x=0;x<90;x++)rd.push(M?(M.g[y][x]?0:1):(THANH.dung()[y][x]!='T'?1:0));
let s='';for(let i=0;i<out.length;i+=8192)s+=String.fromCharCode(...out.slice(i,i+8192));return{z:${z},w,h,lo,hi,an:an.length,D0:D0.slice(0,2),KM,rd:rd.join(''),o:btoa(s)}`);
if(typeof r=='string'||!r){console.log(z,r);continue}fs.writeFileSync('co/'+z+'.json',JSON.stringify(r));console.log(z,r.lo.toFixed(1),r.hi.toFixed(1),r.an,JSON.stringify(r.KM).slice(0,260))}
console.log(JSON.stringify(ERR));process.exit()})()
