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
