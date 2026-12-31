// RuneKey: all pose construction happens at load. No pixel readback.
(()=>{
'use strict';
if(new URLSearchParams(location.search).get('quaiart')==='0')return;
const data=/*DATA*/[], actors=new Map(), boxes=[], pi=Math.PI;
const api=window.RKArt={actors,boxes,clear(){boxes.length=0},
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
  g.translate(w/2+stride*W,h);g.rotate(swing*-.105);g.scale(1,squash);g.translate(-W/2,-H);
  // Bind adjacent pieces to the torso. The overlap at the joint hides seams.
  function part(x,y,r,b,px,py,ang,dy=0){
   g.save();g.translate(px*W,py*H+dy*H);g.rotate(ang);g.translate(-px*W,-py*H);
   g.drawImage(src,x*W,y*H,(r-x)*W,(b-y)*H,x*W,y*H,(r-x)*W,(b-y)*H);
   if((j===5||kind==='gaze')&&X>=x&&X<=r&&Y>=y&&Y<=b){
    const m=g.getTransform(),u=X*W,v=Y*H;
    socket=[(w/2-m.a*u-m.c*v-m.e)/h,(m.b*u+m.d*v+m.f)/h-.54];
   }
   g.restore();
  }
  const wing=flags.includes('W')||flags.includes('R'),left=flags.includes('W')?.24:.19;
  const neck=['breath','gale','eclipse','inferno','magma'].includes(kind);
  const flap=.31*(beat||swing*2)+step*.06;
  if(!neck&&kind!=='tail')part(0,0,left+.018,.805,left,.52,flags.includes('W')?-flap:swing*.54+step*.045);
  part(.78,0,1,.805,.78,.5,wing?flap:-swing*.25+beat*.05);
  if(!neck&&kind!=='tail')part(left,0,.796,.805,.5,.8,0);
  if(neck||kind==='tail'){
   const split=kind==='tail'?.52:.6;
   part(split-.018,0,.796,.805,.5,.8,0);
   part(0,.53,split,.805,.5,.8,0);
   part(0,0,split,.56,split,.55,-swing*(kind==='tail'?.52:.16),-.025*swing);
  }
  for(let side=0;side<2;side++){
   const s=side?1:-1;
   part(side?.49:0,.78,side?1:.51,1,side?.69:.31,.78,s*step*.075,-Math.max(0,s*step)*.035);
  }
  if(j===7){g.resetTransform();g.globalCompositeOperation='source-atop';g.fillStyle='#fff1d97a';g.fillRect(0,0,w,h)}
  c.rkPose=true;
  if(kind==='gaze')c.eye=[-socket[0]*h/w,socket[1]-.445];
  frames.push(c);
 }
 actors.set(id,{frames,socket,kind,color:'#'+color,flags,beat:106+n%6*13});
}
data.forEach((rows,i)=>{
 const img=im('quai-lo'+(i+1)+'.png');
 const ready=()=>{
  let n=0;
  function build(){
   bake(img,rows[n],n);
   if(++n<rows.length){if(window.requestIdleCallback)window.requestIdleCallback(build,{timeout:160});else window.requestAnimationFrame(build)}
  }
  build();
 };
 if(okI(img))ready();else img.addEventListener('load',ready,{once:true});
});
const original=monAnim;
monAnim=function(id,phase,at,hit){
 const a=actors.get(id);
 if(!a)return original.apply(this,arguments);
 const now=performance.now(),t=now-(at??-1e9),d=now-(hit??-1e9);
 const j=d>=0&&d<132?7:t>=0&&t<470?(t<130?4:t<300?5:6):Math.abs(Math.floor(now/a.beat+(phase||0)*4))%4;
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
