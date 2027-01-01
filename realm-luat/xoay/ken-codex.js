/* RuneKey. Draw in hero-local canvas coordinates, before/after X2D.draw.
   RKVeil.paint(ctx, classId, centerX, airborneFeetY, bodyHeight, elapsedMs / 1860, foreground);
   RKVeil.lift(t) returns vertical offset as a fraction of body height. Swap at t=.55.
   A single normalized clock drives layers and height. No gameplay state or RNG. */
(()=>{
'use strict';
const ink={
 paladin:['#813908','#eba026','#ffdf7d','#fffbe0','#fffef6'],
 sage:['#244e98','#548eed','#83edff','#d9ffff','#ffffff'],
 archer:['#0d5c4d','#29b780','#8cfac0','#fff2a4','#ffffec'],
 mage:['#140e28','#361850','#763ac4','#e577fa','#ffe6ff'],
 berserk:['#220f1f','#5c1b2b','#db4330','#ff9d33','#fff4ad']
};
const tau=Math.PI*2, sat=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=sat(x),x*x*(3-2*x));
function lift(t){return (.47+.024*Math.sin(t*14))*ease(t/.31)*ease((1-t)/.24)}
const lights=new Map();
function light(p,dark){
 if(lights.has(p))return lights.get(p);
 const tile=document.createElement('canvas');tile.width=tile.height=160;
 const ctx=tile.getContext('2d'),grad=ctx.createRadialGradient(80,80,0,80,80,80);
 grad.addColorStop(0,p[4]+'ee');grad.addColorStop(.24,p[3]+'cd');
 grad.addColorStop(.51,p[2]+'95');grad.addColorStop(.78,p[dark?2:1]+'37');
 grad.addColorStop(1,p[1]+'00');ctx.fillStyle=grad;ctx.fillRect(0,0,160,160);
 lights.set(p,tile);return tile
}
function paint(g,c,x,y,h,t,front){
 if(!(t>0&&t<1&&h>0))return;
 const p=ink[c]||ink.paladin,dark=c==='mage'||c==='berserk';
 const a=ease(t/.16)*ease((1-t)/.2),seal=ease((t-.18)/.30)*(1-ease((t-.60)/.16)),burst=ease((t-.59)/.36);
 g.save();
 try{
  g.translate(x,y-h*.50);g.scale(h/96,h/96);
  const base=g.globalAlpha;
  function box(x,y,w,v,k,b=1){g.globalAlpha=base*sat(b);g.fillStyle=p[k];g.fillRect(Math.round(x),Math.round(y),w,v)}
  function star(x,y,r,b){box(x-1,y-r,2,2*r,3,b);box(x-r*.68,y-1,Math.ceil(1.36*r),2,3,b);box(x-1,y-1,2,2,4,b)}
  if(!front){
   const foot=48+lift(t)*96,flash=Math.exp(-(((t-.66)/.08)**2));
   const halo=light(p,dark),energy=a*(.72+.12*Math.cos(t*21)+.15*seal);
   const r=74+13*seal+32*flash+10*burst;
   g.save();
   g.globalAlpha=base*energy*(dark?.86:.74);
   g.drawImage(halo,-r*1.22,foot-r*.32,2.44*r,.64*r);
   g.globalCompositeOperation='lighter';
   g.globalAlpha=base*a*(.21+.27*flash);
   g.drawImage(halo,-r,-r,r*2,r*2);
   g.globalAlpha=base*a*(.39+.35*flash);
   g.drawImage(halo,-r*.65,foot-r*.14,r*1.3,r*.28);
   for(let i=0;i<9;i++){
    const v=i*2.4+t*3,X=Math.cos(v)*29;
    box(X,foot-18-(i%3)*7,1+i%3,22+(i%3)*6,3,a*(.08+.17*flash))
   }
   g.restore();
   for(let i=0;i<68;i++){
    const v=tau*i/68, r=34+burst*24;
    box(Math.cos(v)*r,foot+Math.sin(v)*r*.245,i%4?2:4,i%4?1:2,i%4?2:3,a*(i%4?.6:.97))
   }
  }
  // Faceted shell. The rows close from the bottom and peel open along a bright seam.
  if(seal>0||!front){
   for(let j=-60;j<=60;j+=2){
    const v=j/62, w=Math.round(Math.sqrt(1-v*v)*(61-7*v)), rim=2+Math.round(3*(1-v*v));
    const q=front?sat((seal*1.22-(v+1)*.1)*1.08):a*.57;
    if(!q)continue;
    const r=Math.ceil(w*q),k=dark?0:3;
    box(-r,j,2*r,2,k,q);
    if(front&&r>6){box(-r+3,j,Math.ceil(r*.43),2,dark?2:4,q*(.18+.12*Math.sin(v*3+t*7)));
     box(r*.60,j,Math.ceil(r*.38),2,dark?1:2,q*.32)}
    for(let s=-1;s<=1;s+=2){
     const edge=s<0?-r:r-rim;
     box(edge,j,rim,2,2,q);box(s*r,j,2,2,4,q);
     if(front)box(s*Math.round(r*(.65+.16*Math.sin(v*4+t*11))),j,2,2,dark?2:4,q*.54)
    }
   }
  }
  // Three bands spiral around the sprite. Split each orbit at its depth crossing.
  for(let i=0;i<99;i++){
   const u=(i%33)/33, b=u*tau+Math.floor(i/33)*tau/3+t*8;
   if((Math.sin(b)>0)!==front)continue;
   const r=(24+34*Math.sin(u*Math.PI))*(.76+seal*.3+burst*.65);
   box(Math.cos(b)*r,55-110*u+Math.sin(b)*6,4,2,i%6?2:4,a*(1-burst)*.9)
  }
  if(!front)return;
  if(seal>.55){
   const q=(seal-.55)/.45;
   for(let j=-20;j<=20;j+=2){const r=Math.round((20-Math.abs(j))*.61);box(-r,j,2*r+1,2,1,q);box(r,j,2,2,3,q);box(-r,j,2,2,3,q)}
   star(0,0,11,q);box(0,-49,1,98,4,q*.6)
  }
  for(let i=0;i<24;i++){
   const seed=(i*47%101)/101,v=tau*i/24, f=(t*1.45+seed)%1;
   if(t<.60){const X=Math.cos(v)*(30+seed*34),Y=59-f*123;box(X,Y,2,2+i%4,2+i%3,a*Math.sin(f*Math.PI))}
   else {const r=28+burst*(32+seed*31),X=Math.cos(v)*r,Y=Math.sin(v)*r-16*burst+seed*burst*21;
    if(i%4===0)star(X,Y,6,1-burst);
    else box(X,Y,2+i%3,3+i%5,1+i%4,1-burst)}
  }
 }finally{g.restore()}
}
window.RKVeil={paint,lift,duration:1860,swap:.55};
})();

/* RuneKey • cổ tự chiến đấu. Overlay only, follows the game's existing impact clock. */
;(()=>{
 if(typeof skillFx!=='function'||typeof monAnim!=='function'||new URLSearchParams(location.search).get('runeart')==='0')return;
 // Paths in an eight-unit carving grid. The small side cuts encode skill slot 1..12.
 const seals={
  paladin:['#ffa528',[[0,4,0,-4],[-3,-2,0,-4,3,-2],[-3,0,0,3,3,0],[-2,-1,2,-1]]],
  berserk:['#ff5437',[[-3,-4,1,0,-2,4],[3,-4,-1,0,2,4],[-3,-1,-3,1,-1,3],[3,-1,3,1,1,3]]],
  mage:['#a586ff',[[0,-4,3,0,0,4,-3,0,0,-4],[-1,0,0,-1,1,0,0,1,-1,0],[-3,-3,-3,-2],[3,3,3,2]]],
  sage:['#22dacc',[[-3,-4,3,-4,-2,2,0,4,2,2,-3,-4],[-3,4,3,4],[0,-2,0,-4],[-3,0,-2,0],[2,0,3,0]]],
  archer:['#81dc45',[[0,4,0,-4],[-3,-1,0,-4,3,-1],[-3,1,0,3,3,1],[-2,-1,0,1,2,-1]]]
 };
 const defs=new Map();
 for(const [cls,[color,paths]] of Object.entries(seals)){
  SK[cls].forEach(([id],i)=>{
   const strokes=paths.slice();
   for(let j=0;j<4;j++)if((i+1)&(1<<j)){
    const x=j&1?4:-4,y=j&2?2:-2;
    strokes.push([x,y,x*1.25,y*1.5]);
   }
   defs.set(id,{color,strokes,self:SKD[id]?.[0]==='self'||['eagl','dodg','rage'].includes(id)});
  });
 }
 function carve(g,x,y,size,def,progress,opacity){
  if(opacity<=0)return;
  const u=size/8;
  g.save();g.translate(Math.round(x),Math.round(y));g.scale(u,u);
  g.beginPath();
  for(let i=0;i<def.strokes.length;i++){
   const p=def.strokes[i],step=Math.min(1,progress*def.strokes.length-i)*(p.length/2-1);
   if(step<=0)break;
   g.moveTo(p[0],p[1]);
   for(let j=0;j<step;j++){
    const k=j*2,t=Math.min(1,step-j);
    g.lineTo(p[k]+(p[k+2]-p[k])*t,p[k+1]+(p[k+3]-p[k+1])*t);
   }
  }
  g.lineJoin='miter';g.miterLimit=1.6;g.lineCap='butt';
  g.globalAlpha=.94*opacity;g.strokeStyle='#211735';g.lineWidth=1.29;g.stroke();
  g.globalAlpha=opacity;g.strokeStyle=def.color;g.lineWidth=.83;g.stroke();
  g.translate(-.07,-.075);g.strokeStyle='#fff8da';g.lineWidth=.32;g.stroke();
  if(progress>.84){
   g.fillStyle='#fff4bc';g.globalAlpha=opacity*(progress-.84)*6;
   for(const x of [-4.45,4.45]){
    g.beginPath();g.moveTo(x,-.6);g.lineTo(x+.32,0);g.lineTo(x,.6);g.lineTo(x-.32,0);g.closePath();g.fill();
   }
  }
  g.restore();
 }
 function rune(g,t,a,e,q){
  const ms=t*q.d,wind=Math.min(1,ms/q.delay),after=Math.max(0,(ms-q.delay)/390);
  const target=q.def.self?a:e,dir=target.x<a.x?-1:1;
  const size=.75*Math.max(44,Math.min(98,a.h*.59));
  const r=Math.max(0,(wind-.72)/.28),v=r*r*(3-2*r);
  const x0=a.x+dir*Math.max(size*.84,a.h*.68),y0=a.y-a.h*.24;
  const impactX=target.x+(q.def.self?0:dir*size*.64);
  const x=x0+(impactX-x0)*v,y=y0+(target.y+target.h*(q.def.self?.27:.12)-y0)*v-Math.sin(v*Math.PI)*size*.48;
  const opacity=Math.min(1,(1-after)*1.4);
  if(!q.def.self&&v>0&&v<1){
   g.fillStyle=q.def.color;g.globalAlpha=.74;
   for(let j=1;j<5;j++)g.fillRect(x+(x0-x)*j*.09,y+(y0-y)*j*.09,(6-j)*.75,(6-j)*.75);
  }
  carve(g,x,y,size*(.84+.16*wind+.28*after),q.def,Math.min(1,wind*1.7),opacity);
  if(after>0){
   g.fillStyle=q.def.color;g.globalAlpha=opacity;
   for(let j=0;j<8;j++){
    const angle=j*Math.PI/4,d=size*(.48+.54*after);
    g.fillRect(x+Math.cos(angle)*d-1.5,y+Math.sin(angle)*d-1.5,3,3);
   }
  }
 }
 const original=skillFx;
 skillFx=function(id,n,delay,rank){
  const result=original.apply(this,arguments),def=defs.get(id);
  if(def&&delay>0)CAM.fx.push({t:n,d:delay+390,delay,def,runeHD:true,f:rune,fix:!def.self&&CAM.E?{...CAM.E}:null});
  return result;
 };
 // Render once per pose, never read back the canvas during combat.
 const ids=['slime','ech_doc','cua_do','nam_quy','doi_ma','thuy_quy'];
 const boxes=[[28,24,406,427],[509,31,457,420],[1016,95,500,359],[16,518,418,452],[442,551,528,411],[985,506,539,475]];
 // Joint poses are baked once. The combat loop only selects an existing frame.
 const poses=new Map(),sheet=im('rune_pets.webp'),stock=monAnim;
 const beat=[135,160,128,225,82,172];
 const clamp=x=>Math.max(0,Math.min(1,x));
 function pose(src,i,j){
  const c=document.createElement('canvas'),W=c.width=src.width,H=c.height=src.height;
  const g=c.getContext('2d'),s=Math.sin(j*Math.PI/4),b=(1-Math.cos(j*Math.PI/4))/2;
  const hit=j>=8,u=hit?[-.64,1,.65,-.18][j-8]:0;
  const dst=g.createImageData?.(W,H),pixels=src.pix;
  if(!pixels||!dst?.data)g.drawImage(src,0,0);
  else{
   const out=new Uint32Array(dst.data.buffer);
   for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const X=x/W-.5,Y=y/H,side=X<0?-1:1,flank=clamp((Math.abs(X)-.21)*5);
    const high=clamp((.92-Y)*1.18);
    let dx=0,dy=0;
    switch(i){
     case 0:{ // Slime: elastic landing, sprout lags behind the body.
      const bounce=hit?u*.10:b*.034;
      dy=-high*bounce;dx=-X*bounce*.72+clamp((.38-Y)*4)*(.049*s+.06*u);break;
     }
     case 1:{ // Frog: paired expanding vocal sacs; legs coil before the hop.
      const cx=X+.08-side*.22,cy=Y-.43;
      const air=clamp(1-19*(cx*cx+cy*cy))*(hit?.28*(1-u):.34*b);
      dx=cx*air-.038*u*high;dy=cy*air-high*(.009*s+.067*u);break;
     }
     case 2:{ // Crab: lift opposing pincers; close both on the snap.
      const claw=clamp((.67-Y)*4)*clamp((Math.abs(X)-.12)*6);
      dx=-side*claw*(.018*b+.058*u);dy=-claw*(side*s*.05+.032*u);
      dy-=clamp((Y-.62)*4)*flank*Math.max(0,s*side)*.026;break;
     }
     case 3:{ // Mushroom: sleepy nod, cap tilts around its stalk.
      const brim=clamp((.76-Y)*5);
      dx=brim*(.023*s-.055*u);dy=brim*(X*(.095*s-.19*u)+.021*b-.028*u);break;
     }
     case 4:{ // Bat: wing tips lead, torso follows the downstroke.
      const wing=clamp((Math.abs(X)-.19)*3.7)*clamp((Y-.16)*6);
      dx=-X*wing*(.09*b+.05*u);dy=wing*(.16*s-.09*u)-.027*s-.046*u;break;
     }
     case 5:{ // Water spirit: tail sweep and a delayed fan of the gills.
      const tail=clamp((X-.2)*4)*clamp((Y-.35)*4),fin=flank*clamp((.54-Y)*6);
      dx=-tail*(.034*b+.033*u)+fin*side*.018*s;
      dy=tail*(.092*s-.075*u)+fin*(.032*Math.cos(j*Math.PI/4)-.037*u)-high*.016*b;break;
     }
    }
    const xx=Math.round(x-dx*W),yy=Math.round(y-dy*H);
    if(xx>=0&&yy>=0&&xx<W&&yy<H)out[y*W+x]=pixels[yy*W+xx];
   }
   g.putImageData(dst,0,0);
  }
  return Object.assign(c,{naturalWidth:W,naturalHeight:H,complete:true,src:'rune-pet-'+i+'-'+j+'-'});
 }
 function build(){
  if(poses.size||sheet.naturalWidth!==1536||sheet.naturalHeight!==1024)return;
  const bases=boxes.map(([x,y,w,h],i)=>{
   const c=document.createElement('canvas'),W=c.width=Math.round(144*w/h),H=c.height=144;
   const g=c.getContext('2d',{willReadFrequently:true});
   g.imageSmoothingQuality='high';
   g.drawImage(sheet,x,y,w,h,W*.045,H*.098,W*.91,H*.895);
   try{const d=g.getImageData(0,0,W,H);if(d?.data)c.pix=new Uint32Array(d.data.buffer)}catch{}
   poses.set(ids[i],{i,frames:[Object.assign(c,{naturalWidth:W,naturalHeight:H,complete:true,src:'rune-pet-'+i+'-0-'})]});return c;
  });
  let n=0;
  function bake(){
   const i=n%6,j=1+Math.floor(n/6);
   poses.get(ids[i]).frames[j]=pose(bases[i],i,j);
   if(++n<66)schedule();else bases.forEach(c=>delete c.pix);
  }
  function schedule(){
   if(typeof requestIdleCallback==='function')requestIdleCallback(bake,{timeout:80});
   else if(typeof requestAnimationFrame==='function')requestAnimationFrame(bake);
   else bake();
  }
  schedule();
 }
 if(okI(sheet))build();else sheet.addEventListener('load',build,{once:true});
 monAnim=function(f,phase,at){
  const item=poses.get(f);
  if(!item)return stock.apply(this,arguments);
  const now=performance.now(),t=now-(at??-1e9);
  const j=t>=0&&t<470?(t<125?8:t<245?9:t<345?10:11):Math.abs(Math.floor(now/beat[item.i]+(phase||0)*5))%8;
  return item.frames[j]||item.frames[0];
 };
 const attack=monAtk;
 monAtk=function(m,mi,mt,now,G){
  const start=CAM.fx.length,ret=attack.apply(this,arguments);
  const name=mt&&G?.ts?G.ts[mi]?.[0]:m.name.replace('Tinh Anh ','');
  const f=MIMG[name];
  if(poses.has(f)){
   const mouth={ech_doc:[.12,-.15],doi_ma:[.12,-.08],thuy_quy:[.19,-.17]}[f];
   for(let i=start;mouth&&i<CAM.fx.length;i++){
    const q=CAM.fx[i],p=q.fix;
    if(p&&q.f===FX.mon&&q.mi===(mt?mi:null))p.tip=[p.h*mouth[0],p.h*mouth[1]];
   }
  }
  return ret;
 };
})();
