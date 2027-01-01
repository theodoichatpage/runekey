// RuneKey: all pose construction happens at load. No pixel readback.
(()=>{
'use strict';
if(new URLSearchParams(location.search).get('quaiart')==='0')return;
const data=/*DATA*/[], dang=/*DANG*/{}, actors=new Map(), boxes=[], pi=Math.PI;
const api=window.RKArt={actors,boxes,labels:[],clear(){boxes.length=0;this.labels.length=0},
 place(g,q,y,fs,rt,W,H){
  if(!(q.num||q.pi!=null||this.boxes.length||this.labels.length||/^[+−-]?\d/.test(q.s)))return;
  const w=g.measureText(q.s).width*.5+6*rt,top=fs+6*rt,bot=fs*.36+5*rt;
  const clamp=x=>Math.max(w,Math.min(W-w,x));
  let X=clamp(q.x),Y=y,score=Infinity;
  for(let lane of [0,1,-1,2,-2]){
   const x=clamp(q.x+lane*(w*2+4*rt));
   let v=Math.min(y,H-bot);
   for(let pass=0;pass<=this.labels.length+this.boxes.length;pass++){
    const prev=v;
    for(const list of [this.boxes,this.labels])for(const b of list)
     if(x+w>b[0]&&x-w<b[1]&&v+bot>b[2]&&v-top<b[3])v=b[2]-bot-1;
    if(v===prev)break;
   }
   const cost=Math.abs(x-q.x)*.85+Math.abs(v-y)+(v<top?H:0);
   if(cost<score){X=x;Y=v;score=cost}
   if(cost<1)break;
  }
  this.labels.push([X-w,X+w,Y-top,Y+bot]);
  g.translate(X-q.x,Y-y);
 },
 reserve(now,a,target,q){
  if(q.def.self)target=a;
  const wind=Math.min(1,(now-q.t)/q.delay), dir=target.x<a.x?-1:1;
  const size=.75*Math.max(44,Math.min(98,a.h*.59)),r=Math.max(0,(wind-.72)/.28),v=r*r*(3-2*r);
  const x=(a.x+dir*Math.max(size*.84,a.h*.68))*(1-v)+(target.x+(q.def.self?0:dir*size*.64))*v;
  const y=(a.y-a.h*.24)*(1-v)+(target.y+target.h*(q.def.self?.27:.12))*v-Math.sin(v*pi)*size*.48;
  const b=size*.74+7;
  boxes.push([x-b,x+b,y-b,y+b]);
 },
 lift(x,y,w,h){
  for(let i=0;i<boxes.length;i++){
   const top=y;
   for(const [l,r,t,b] of boxes)if(x+w>l&&x-w<r&&y+h*.45>t&&y-h<b)y=t-h*.45;
   if(y===top)break;
  }
  return y;
 }};
function bake(img,[id,rect,X,Y,kind,color,flags],n){
 const [sx,sy,sw,sh]=rect,H=flags.includes('B')?144:96,W=Math.round(H*sw/sh),frames=[];
 const src=document.createElement('canvas');src.width=W;src.height=H;
 src.getContext('2d').drawImage(img,sx,sy,sw,sh,0,0,W,H);
 let socket;
 for(let j=0;j<8;j++){
  const c=document.createElement('canvas');
  const w=W+Math.ceil(W*.32),h=H+Math.ceil(H*.16);
  Object.assign(c,{width:w,height:h,naturalWidth:w,naturalHeight:h,src:'rk-'+id+'-'+j,complete:true});
  const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const beat=[0,1,0,-1,0,0,0,0][j],step=[-1,0,1,0,0,0,0,0][j];
  const swing=[0,.025,0,-.025,-.32,.41,.13,-.19][j];
  const stride=[0,0,0,0,.03,-.062,-.025,.05][j];
  const squash=[1,1.024,1,.98,.91,1.01,.96,.91][j];
  // Continuous joint weights. Map each source column to integer strips once;
  // adjacent parts share both edges, including the wing roots and weapon grip.
  const both=flags.includes('W'),wing=both||flags.includes('R');
  const neck=['breath','gale','eclipse','inferno','magma'].includes(kind);
  const flap=[0,-.105,0,.18,-.055,.12,.055,.08][j];
  const stretch=neck?.19:kind==='sting'?.14:.085;
  const smooth=x=>x<0?0:x>1?1:x*x*(3-2*x);
  function edge(u){
   const reach=smooth((.58-u)*2);
   const travel=(stride-stretch*swing*reach)*W;
   return Math.round(w*.5+(u-.5)*W+travel);
  }
  let left=edge(0);
  for(let col=0;col<W;col++){
   const u=(col+.5)/W,right=edge((col+1)/W);
   const tip=smooth((.48-u)*2.65),back=smooth((u-.62)*2.8);
   const active=kind==='tail'?smooth((.85-u)*2):tip;
   const lift=(both?tip:0)+(wing?back:0);
   const arm=kind==='sting'?-.26*swing:kind==='tail'?.35*swing:neck?.16*swing:.22*swing;
   const foot=smooth((u-.5)*step*5)*.058;
   const top=Math.max(0,Math.round(h-H*squash+H*(flap*lift+arm*active-.045*step*back)));
   const bottom=Math.round(h-H*foot);
   if(right>left)g.drawImage(src,col,0,1,H,left,top,right-left,bottom-top);
   if(col===Math.floor(X*W)){
    const point=[(w*.5-(left+right)*.5)/h,(top+Y*(bottom-top))/h-.535];
    if(j===5)socket=point;
    if(kind==='gaze')c.eye=[-point[0]*h/w,point[1]-.45];
   }
   left=right;
  }
  if(j===7){g.resetTransform();g.globalCompositeOperation='source-atop';g.fillStyle='#fff1d97a';g.fillRect(0,0,w,h)}
  c.rkPose=true;
  frames.push(c);
 }
 actors.set(id,{id,frames,socket,kind,color:'#'+color,flags,beat:106+n%6*13});
}
// Hand-drawn poses (4 cells: step A, step B, wind-up, strike) replace the warped ones.
function dung(img,[id,,,,kind,color,flags],n){
 const [sx,sy,w,h,ex,ey,H,eye]=dang[id],frames=[];
 for(let j=0;j<8;j++){
  const c=document.createElement('canvas');
  Object.assign(c,{width:w,height:h,naturalWidth:w,naturalHeight:h,src:'rk-'+id+'-'+j,complete:true,rkPose:true});
  const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const o=[0,0,1,1,2,3,3,0][j],bob=j===1||j===3?2:0;
  g.drawImage(img,sx+o*w,sy,w,h,0,bob,w,h-bob);
  if(eye&&j<4){const p=eye[o];c.eye=[(p[0]-w*.5)/w,p[1]/h-.985]}
  if(j===7){g.globalCompositeOperation='source-atop';g.fillStyle='#fff1d97a';g.fillRect(0,0,w,h)}
  frames.push(c);
 }
 actors.set(id,{id,frames,socket:[(w*.5-ex)/h,ey/h-.535],kind,color:'#'+color,flags,beat:106+n%6*13});
}
const moi=Object.keys(dang).length?im('quai-dang.webp'):null;
if(moi){const ready=()=>data.forEach(rows=>rows.forEach((r,n)=>{if(dang[r[0]])dung(moi,r,n)}));
 if(okI(moi))ready();else moi.addEventListener('load',ready,{once:true})}
data.forEach((rows,i)=>{
 const img=im('quai-lo'+(i+1)+'.webp');
 const ready=()=>{
  let n=0;
  function build(){
   if(!dang[rows[n][0]])bake(img,rows[n],n);
   if(++n<rows.length){if(window.requestIdleCallback)window.requestIdleCallback(build,{timeout:160});else window.requestAnimationFrame(build)}
  }
  build();
 };
 if(okI(img))ready();else img.addEventListener('load',ready,{once:true});
});
const original=monAnim;
const buoc=new WeakMap();
// Bước theo quãng đường đã đi: đứng yên thì nhún nhẹ, con biết bay thì luôn vỗ cánh.
function nhip(a,now,phase,q,c,P,en){
 const bay=a.flags?.includes('W')||a.id==='ong',deu=m=>Math.abs(Math.floor(now/(a.beat*m)+(phase||0)*4));
 if(!q||!P||bay)return deu(1)%4;
 let L=buoc.get(q);if(!L)buoc.set(q,L=new Map());
 let s=L.get(c);if(!s)L.set(c,s={x:P[0],y:P[1],d:(phase||0)*.37,t:-1e9});
 const v=Math.hypot(P[0]-s.x,P[1]-s.y);s.x=P[0];s.y=P[1];
 if(v>1.5)s.t=-1e9;else if(v>1e-4){s.d+=v;s.t=now}
 if(now-s.t<120)return Math.abs(Math.floor(s.d/.3))%4;
 return en?deu(2)%4:deu(3)%2;
}
monAnim=function(id,phase,at,hit,q,c,P,en){
 const a=actors.get(id);
 if(!a)return original.apply(this,arguments);
 const now=performance.now(),t=now-(at??-1e9),d=now-(hit??-1e9);
 const j=t>=340&&t<460?5:d>=0&&d<132?7:t>=0&&t<680?(t<340?4:t<560?5:6):nhip(a,now,phase,q,c,P,en);
 return a.frames[j];
};
const attack=monAtk;
monAtk=function(m,mi,mt,now,G){
 const start=CAM.fx.length,ret=attack.apply(this,arguments);
 const name=mt&&G?.ts?G.ts[mi]?.[0]:m.name.replace('Tinh Anh ','');
 const actor=actors.get(MIMG[name]);
 const old=api.legacy?.[MIMG[name]];
 if(actor||old)for(let i=start;i<CAM.fx.length;i++){
  const q=CAM.fx[i];
  if(q.f!==FX.mon)continue;
  if(q.mi!=null&&q.mi!==mi)continue;
  q.signature=actor?[...actor.socket,actor.kind,actor.color]:old;
  q.actor=actor;q.f=cast;
 }
 return ret;
};
function cast(g,t,a,e,q){
 const [dx,dy,kind,color]=q.signature, tip=[dx*e.h,dy*e.h];
 FX.mon(g,t,a,{...e,tip},q);
 if(t>.55||!q.actor)return;
 const dir=a.x<e.x?-1:1,k=t/.55,s=a.s*.13,x=e.x+dir*tip[0],y=e.y+tip[1];
 g.save();g.globalAlpha=1-k;g.translate(x,y);g.rotate(Math.atan2(a.y-y,a.x-x));g.fillStyle=color;
 const style=['straw','crown','punch','fork','curse','quake','knife','chop','bow','fang','axe','claw'].indexOf(kind);
 if(style<0){g.restore();return}
 const count=[6,5,1,3,5,7,1,2,1,2,1,3][style]||4;
 for(let i=0;i<count;i++){
  g.save();const v=i-(count-1)*.5;
  g.rotate(v*(style===4||style===5?2*pi/count:.24));
  g.translate(k*s*2,v*s*.4);
  if(style===1||style===2||style===5){g.rotate(k*pi);g.fillRect(-s*.4,-s*.4,s*.8,s*.8)}
  else if(style===7||style===10||style===11){g.beginPath();g.arc(0,0,s*(1+k),-1.3,1.3);g.strokeStyle=color;g.lineWidth=3;g.stroke()}
  else {g.fillRect(0,-2,s*(style===8?2.7:1.2),4);g.fillStyle='#fffbd5';g.fillRect(s*.4,-1,s*.5,2)}
  g.restore();
 }
 g.restore();
}
})();
