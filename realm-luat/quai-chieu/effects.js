// Hand-authored pixel paths. Combat owns hit times and targets.
(()=>{
'use strict';
if(!window.RKArt)return;
const api=window.RKArt, tau=Math.PI*2,ice='#75dcff',sun='#ffd56c',fire='#ff673f',night='#b27dff',mint='#50edb4',white='#fff8e1';
function dot(g,x,y,r,c){g.fillStyle=c;g.fillRect(Math.round(x-r),Math.round(y-r),Math.ceil(2*r),Math.ceil(2*r))}
function path(g,c,w,...p){
 g.beginPath();g.moveTo(p[0],p[1]);
 for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);
 g.strokeStyle=c;g.lineWidth=w;g.stroke();
}
function ring(g,x,y,r,h,c,w=2,angle=0,end=tau){
 g.beginPath();g.ellipse(x,y,Math.abs(r),Math.abs(h),0,angle,angle+end);g.strokeStyle=c;g.lineWidth=w;g.stroke();
}
function shard(g,x,y,r,c,angle=0,width=.29){
 g.save();g.translate(x,y);g.rotate(angle);g.fillStyle=c;
 g.beginPath();g.moveTo(0,-r);g.lineTo(width*r,0);g.lineTo(0,r*.65);g.lineTo(-width*r,0);g.fill();
 path(g,white,1.6,0,-r*.84,-width*r*.46,0,0,r*.48);g.restore();
}
const legacy={ech_doc:[.12,-.15,'tongue',mint],doi_ma:[.12,-.08,'sonar',night],thuy_quy:[.19,-.17,'surf',ice],cua_do:[.33,.04,'pinch',fire],nam_quy:[0,-.38,'spores',mint],slime:[.23,.02,'goo',ice]};
api.legacy=legacy;
const patterns={
 volt:'bolt',spear:'trident',ink:'bubble',bite:'jaw',tide:'wave',sting:'needle',web:'net',moon:'crescent',root:'vine',silk:'net',tail:'needle',venom:'jaw',wrap:'bind',sand:'spiral',sun:'sun',
 mist:'bubble',rot:'claws',jaws:'jaw',hex:'sigil',hydra:'jaw',echo:'wave',blaze:'flame',maul:'shock',boulder:'stone',royal:'chop',frost:'jaw',carrot:'snow',slam:'shock',plume:'feather',winter:'snow',
 bone:'cross',pitch:'trident',breath:'flame',spectral:'crescent',eclipse:'flame',wisp:'spiral',script:'sigil',gaze:'beam',impact:'stone',abyss:'beam',pike:'needle',gale:'flame',magma:'flame',inferno:'flame',
 sabre:'crescent',snow:'snow',glacier:'shock',prism:'snow',fallen:'trident',gust:'feather',sentinel:'shock',judgement:'cross',sigil:'sigil',pages:'pages',nova:'sun',hush:'bind',
 tongue:'poison',sonar:'wave',surf:'wave',pinch:'jaw',spores:'bubble',goo:'bubble'
};
api.eye=(g,img,w,h,dx,dy)=>{
 const b=img.eye;
 if(!b)return;
 const x=w*b[0],y=h*b[1],a=Math.atan2(dy,dx);
 g.save();g.translate(x,y);g.scale(w*.085,h*.09);
 g.fillStyle='#ffbf2c';g.beginPath();g.arc(0,0,1,0,tau);g.fill();
 g.translate(.4*Math.cos(a),.26*Math.sin(a));g.fillStyle='#210b39';g.beginPath();g.ellipse(0,0,.27,.72,0,0,tau);g.fill();dot(g,-.24,-.4,.16,white);g.restore();
};
const mon=FX.mon;
FX.mon=function(g,t,a,e,q){
 if(!q.signature)return mon.apply(this,arguments);
 g.save();mon.apply(this,arguments);g.restore();
 const [dx,dy,id,c]=q.signature,style=patterns[id];
 if(!style||t>.62||q.j>0)return;
 const k=t/.62,s=Math.min(a.s,e.h)*.24,dir=a.x<e.x?-1:1;
 const x=e.x+dir*dx*e.h,y=e.y+dy*e.h;
 const d=Math.hypot(a.x-x,a.y-y),r=s*(.4+.7*k);
 g.save();g.translate(x,y);g.rotate(Math.atan2(a.y-y,a.x-x));g.globalAlpha=Math.min(.95,(1-k)*3);
 switch(style){
 case 'needle':case 'trident':{
  const N=style==='needle'?0:1;
  for(let i=-N;i<=N;i++)path(g,c,3,0,0,r,i*r*.44,r*2.4,i*r*.44);
  shard(g,2.4*r,0,r,c,1.57);break}
 case 'flame':case 'beam':case 'bolt':case 'poison':{
  if(style==='poison'&&k<.52)break;
  const l=d*Math.min(1,style==='poison'?(k-.52)*3:k*2),b=style==='bolt'?s*.36:0;
  path(g,c,style==='flame'?7:4,0,0,l*.35,b,l*.5,-b,l,0);
  path(g,white,1,0,0,l*.35,b,l*.5,-b,l,0);
  if(style==='flame'||style==='poison')for(let i=1;i<=8;i++)dot(g,l*i/8,Math.sin(i*4+k*19)*r*i*.08,r*.2,i%2?c:style==='flame'?sun:mint);
  break}
 case 'wave':case 'crescent':case 'claws':case 'jaw':case 'chop':{
  let n=style==='claws'||style==='wave'?3:style==='jaw'?2:1;
  for(let i=0;i<n;i++){
   const off=(i-(n-1)/2)*r;
   if(style==='jaw')shard(g,k*r*2,off,r*.65,c,i?0:Math.PI);
   else ring(g,style==='wave'?i*r*.8:0,style==='wave'?0:off*.53,r,r*1.35,c,3,-1.17,2.34);
  }break}
 case 'net':case 'sigil':case 'snow':case 'sun':case 'cross':{
  const n=style==='cross'?4:style==='sun'?9:style==='sigil'?5:6;
  g.rotate(k*2);
  for(let i=0;i<n;i++){g.rotate(tau/n);path(g,c,2,0,0,r,0);if(style==='snow')path(g,white,2,r*.5,-r*.22,r*.72,0,r*.5,r*.22);else dot(g,r,0,2,white)}
  if(style==='net'||style==='sigil')for(let j=1;j<3;j++)ring(g,0,0,r*j*.5,r*j*.5,c,1.5);break}
 case 'feather':case 'pages':case 'stone':
  for(let i=-1;i<=1;i++)shard(g,r,r*.7*i,r*.7,c,k*4+i*.48,style==='stone'?.9:style==='pages'?.65:.21);break;
 case 'vine':case 'bind':case 'spiral':
  for(let i=0;i<4;i++)ring(g,r*.5*i,0,r*.4,r*(style==='spiral'?1-i*.2:.7),c,2,k*5+i,4.7);break;
 case 'shock':ring(g,0,0,r*1.8,r*.75,c,4);ring(g,0,0,r,r*.42,white);break;
 case 'bubble':for(let i=0;i<5;i++)ring(g,i*r*.45,Math.sin(i*4+k*3)*r,r*(.13+i*.05),r*(.13+i*.05),c);break;
 }
 g.restore();
};
// Each zone has a fixed warning footprint, then its own eruption.
const zones=[
 [sun,6,'crack'],[mint,7,'vine'],[ice,3,'surf'],['#d4b4a2',5,'rock'],[sun,4,'slash'],['#cfbaff',3,'claw'],
 ['#4fcaff',6,'tide'],['#cc8cff',8,'web'],['#ffbc54',5,'sand'],[mint,9,'fang'],[fire,8,'crack'],[ice,7,'crown'],
 ['#dc547f',2,'moon'],[night,6,'void'],[fire,9,'lava'],['#c1ffff',5,'ice'],[sun,7,'sword'],['#bc9cff',12,'seal']
];
function warning(g,t,a,e,q){
 if(q.b&&t<q.b&&!q.nen)return; // phần báo trước nằm dưới chân người và quái, vẽ ở BAONEN
 const [c,n,m]=zones[q.zone],s=e.s,r=s*1.45;
 g.save();g.translate(e.x,e.y+e.h*.4);
 const bao=q.b||.39,v=Math.max(0,(t-bao)/(1-bao)),p=Math.sin(v*Math.PI);
 if(!v){const z=(window.X2D&&X2D.n)||2,ry=r*.35,k=Math.min(1,t/bao);g.save();for(let y=-Math.round(ry/z);y<=ry/z;y++){const w=Math.round(r*Math.sqrt(Math.max(0,1-(y*z/ry)**2))/z)*z;g.globalAlpha=.3+.14*k;g.fillStyle='#d8201c';g.fillRect(-w,y*z,2*w,z);g.globalAlpha=.34;g.fillStyle='#ff6a4a';for(let x=-w;x<w;x+=z*10){const X=x-((y*z+w)%(z*10)+z*10)%(z*10);if(X>=-w&&X+z*3<=w)g.fillRect(X,y*z,z*3,z)}const u=Math.round(w*k/z)*z;g.globalAlpha=.2;g.fillStyle='#ff3020';if(Math.abs(y*z)<ry*k)g.fillRect(-u,y*z,2*u,z)}g.restore()}
 if(m==='lava'){
  // The centre stays clear, even if the hero walks across an outer plume.
  g.save();
  g.beginPath();g.rect(-s*3,-s*3,s*6,s*6);
  g.rect(a.x-e.x-a.h*.38,a.y-e.y-e.h*.4-a.h*.61,a.h*.76,a.h*1.03);
  g.clip('evenodd');
  ring(g,0,0,r,r*.32,fire,3);
  ring(g,0,0,r*.94,r*.29,sun,2,-1.57,tau*Math.min(1,t/bao));
  for(let side of [-1,1]){
   paint(g,7,side*r*.84,-s*(.1+.36*p),s*(.44+.56*p),.48+.52*p,side*.09,.7+.52*p);
   for(let i=0;i<4;i++)dot(g,side*r*(.72+i*.12),-s*((t*2+i*.3)%1)*.83,2,i%2?sun:fire);
  }
  g.restore();g.restore();return;
 }
 if(v>0)paint(g,[2,16,17,6,5,8,17,16,13,16,6,11,8,9,7,11,3,9][q.zone],0,-s*.46,s*(1.62+.8*p),p*.85);
 g.globalAlpha=v?1-v*v:.75;
 ring(g,0,0,r,r*.35,c,3);ring(g,0,0,r*.9,r*.315,white,2,-1.57,tau*Math.min(1,t/bao));
 for(let i=0;i<n;i++){
  const b=tau*i/n,x=r*Math.cos(b),y=r*.35*Math.sin(b),u=(i/(n-1)-.5)*2*r;
  dot(g,x,y,3,c);
  if(!v)continue;
  if(m==='crack'||m==='web'||m==='seal'){
   path(g,c,3,0,0,x*.55+(m==='crack'?s*.12:0),y*.55,x,y);
   if(m==='crack')shard(g,x,y-s*p*.33,p*s*.5,c,b*.2);
   if(m==='web'&&i<3)ring(g,0,0,r*i/3,r*i/9,c);
   if(m==='seal')shard(g,x*(1-v),y-s*p,s*.3,c,b);
  }else if(m==='moon'||m==='void'||m==='sand'){
   const h=m==='moon'?s:r*(i+1)/n;
   ring(g,0,-s*p*(i+1)/n,h,h*(m==='moon'?.82:.4),c,4,b+v*6,m==='void'?5:3.3);
  }else if(m==='tide'||m==='surf'){
   ring(g,u,-p*s*(m==='surf'?.4:1)+Math.sin(v*7+i)*s*.2,s*.49,s*.45,c,5,Math.PI,3.6);
  }else if(m==='slash'||m==='claw')path(g,c,5,u-s*.44,-p*s*1.5,u+s*.35,0);
  else if(m==='vine')path(g,c,5,u,0,u+s*.1,-s*p*.56,u-s*.2,-p*s);
  else if(m==='sword'){shard(g,u,-s*(1-v)*2,s*.74,c,Math.PI);path(g,c,4,u-s*.25,-s*(1-v)*2-s*.22,u+s*.25,-s*(1-v)*2-s*.22)}
  else shard(g,u,-s*p*(m==='ice'?1.4:.6),s*p*(m==='crown'?.52+.64*(i%2):m==='lava'?1.15:.8),c,m==='fang'?Math.PI:u/r*.32,m==='rock'?.8:.24);
 }
 g.restore();
}
const wide=bossWide;
// báo trước 0,85 giây tại chỗ nhân vật đang đứng
window.BAONEN=(g,now)=>{for(const q of CAM.fx)if(q.b&&q.f===warning&&now>=q.t&&now<q.t+q.d*q.b){q.nen=1;g.save();try{warning(g,(now-q.t)/q.d,CAM.A||q.fix,q.fix,q)}finally{g.restore();q.nen=0}}};
window.BAOBOSS=(m,now)=>{const c=m.bt0+m.biv-now;if(m.bw||c>850||c<250||!CAM.A||!zones[B.z]||!((m.sn||0)%2==0||m.bs.filter(s=>s!='enrage').length<1))return;m.bw=1;CAM.fx.push({t:now,d:c+760,b:c/(c+760),fix:{...CAM.A},zone:B.z,f:warning,rkFull:true})};
bossWide=function(){
 if(!CAM.A||!zones[B.z])return wide.apply(this,arguments);
 if(B.m?.bw){B.m.bw=0;return}/* vùng đỏ đã hiện sẵn, nay phun đúng lúc trúng */
 CAM.fx.push({t:performance.now(),d:1250,fix:{...CAM.A},zone:B.z,f:warning,rkFull:true});
};

// Extra slot star7 exists in the current Berserker data. Leave all learned slots intact.
const forms={
 holy:'halo',steel:'shield',taunt:'bastion',vital:'heart',regen:'rainlight',judg:'triad',blade:'blades',lion:'sunburst',hfir:'column',hamr:'pentad',hswd:'greatsword',arch:'heptad',
 rage:'rage',edge:'three',blood:'siphon',might:'fault',fury:'eruption',cleave:'funnel',slash:'five',eqk:'quake',lava:'lava',axes:'axes',bdra:'moons',demo:'abyss',star7:'seven',
 fire:'orb',focus:'lens',burst:'nova',wis:'crystal',mana:'wells',ignite:'embers',icec:'frost',volt:'chain',cycl:'cyclone',fdra:'flames',tdra:'storm',mete:'meteors',
 time:'clock',medi:'lotus',wind:'breeze',bless:'aegis',swift:'steps',heal2:'rebirth',wood:'roots',earth:'earth',airs:'razors',wdra:'flood',tree:'canopy',sdra:'vortex',
 pier:'pierce',eagl:'sight',trip:'triple',dodg:'dodge',pois:'venom',snar:'snare',frst:'iceArrow',thun:'boltArrow',rain:'rain',fvol:'volley',wstm:'gust',star:'stars'
};
// Transparent pixel paintings share a single texture. Keys describe shape, not gameplay IDs.
const art=im('chieu-pixel.webp');
const tiles={
 halo:0,shield:1,bastion:1,heart:2,rainlight:0,triad:3,blades:3,sunburst:2,column:7,pentad:4,greatsword:3,heptad:0,
 rage:8,three:5,siphon:8,fault:6,eruption:7,funnel:5,five:8,quake:6,lava:7,axes:5,moons:8,abyss:9,seven:12,
 orb:10,lens:9,nova:12,crystal:11,wells:9,embers:10,frost:11,chain:12,cyclone:13,flames:7,storm:12,meteors:14,
 clock:9,lotus:15,breeze:13,aegis:15,steps:18,rebirth:0,roots:16,earth:6,razors:13,flood:17,canopy:16,vortex:13,
 pierce:18,sight:2,triple:18,dodge:13,venom:18,snare:16,iceArrow:11,boltArrow:12,rain:19,volley:10,gust:18,stars:19
};
function paint(g,i,x,y,size,alpha,angle=0,ratio=1){
 if(!okI(art)||alpha<=0||!Number.isFinite(i))return;
 const W=art.naturalWidth/5,H=art.naturalHeight/4;
 g.save();g.translate(x,y);g.rotate(angle);g.globalAlpha*=Math.min(1,alpha);
 g.imageSmoothingEnabled=false;
 g.drawImage(art,Math.round(i%5*W)+2,Math.round(Math.floor(i/5)*H)+2,Math.floor(W)-4,Math.floor(H)-4,-size*.5,-size*ratio*.5,size,size*ratio);
 g.restore();
}
function flare(g,m,t,s,x,y){
 const i=tiles[m],v=Math.min(1,t*2.45),life=Math.min(1,t*7,(1-t)*3),b=s*(.85+.8*v+.13*Math.sin(t*16)),spin=t*tau;
 if(!okI(art))return;
 switch(m){
 case 'triple':case 'volley':case 'orb':case 'pierce':case 'venom':case 'steps':{
  const N=m==='triple'?3:m==='volley'?5:1;
  for(let j=0;j<N;j++){
   const f=Math.max(0,Math.min(1,t*2-j*.115)),l=j-(N-1)*.5;
   paint(g,i,x*(1-f)+(m==='pierce'?s*f:0),y*(1-f)+s*l*.29-(m==='orb'?s*.45*Math.sin(f*Math.PI):0),s*(N>1?.9:1.45),life,Math.atan2(-y,-x)+l*.08);
  }break}
 case 'blades':case 'gust':case 'three':case 'five':
  for(let j=0;j<3;j++){
   const a=j*tau/3+spin;paint(g,i,Math.cos(a)*s*.66,Math.sin(a)*s*.49,s*.91,life,a+1.57);
  }break;
 case 'shield':case 'bastion':paint(g,i,m==='shield'?x*(1-v):0,0,b,life,-.22*(1-v));break;
 case 'funnel':case 'axes':
  paint(g,13,0,0,b*1.24,life*.64);paint(g,5,0,0,b,life,spin*1.6);break;
 case 'flood':paint(g,i,x*(1-v)+s*t*.6,0,b*1.35,life,-.14*v);break;
 case 'meteors':case 'rain':case 'stars':paint(g,i,s*(1-v),-s*(1-v),b*1.48,life);break;
 case 'greatsword':case 'pentad':case 'triad':case 'storm':case 'chain':case 'column':
  paint(g,i,0,-s*(1-v)*1.2-s*.16,b*1.06,life,0,1.22);break;
 case 'heptad':case 'rebirth':case 'halo':paint(g,i,0,-s*.46*v,b*1.32,life*.93);break;
 case 'fault':case 'earth':case 'quake':paint(g,i,0,s*.21,b*1.38,life,0,m==='fault'?.45:.8);break;
 default:paint(g,i,0,0,b,life*.88,i===9||i===8?spin*.65:0);
 }
}
// Separate physical arrows from spell projectiles.
const arrowForms=new Set(['pierce','triple','venom','iceArrow','boltArrow','rain','volley','gust','stars']);
function arrowTravel(g,t,a,e,q={}){
 const m=q.form||'pierce',s=Math.max(22,Math.min(90,a.s||a.h*.55)),v=Math.max(0,Math.min(1,t));
 const count=m==='triple'?3:m==='volley'?5:m==='rain'?6:m==='gust'?2:m==='stars'?7:1;
 const tip=q.skillId==='fvol'?fire:m==='stars'?sun:m==='iceArrow'?ice:m==='boltArrow'?night:m==='venom'?mint:'#e7c889';
 const alpha=Math.min(1,v*14,(1-v)*12);
 if(alpha<=0)return;
 for(let j=0;j<count;j++){
  const f=Math.max(0,Math.min(1,v*1.22-j*.035)),offset=j-(count-1)/2;
  const rain=m==='rain',star=m==='stars',theta=j*tau/count;
  const x=star?e.x+Math.cos(theta)*s*(1-f)*1.7:rain?e.x+offset*s*.29:a.x+(e.x-a.x)*f;
  const y=star?e.y+Math.sin(theta)*s*(1-f)*1.2:rain?e.y-s*2.1*(1-f):a.y+(e.y-a.y)*f-Math.sin(f*Math.PI)*s*.12+offset*s*.11;
  const angle=star?theta+Math.PI:rain?Math.PI/2:Math.atan2(e.y-a.y,e.x-a.x);
  g.save();g.globalAlpha*=alpha;g.translate(x,y);g.rotate(angle);
  const l=s*(m==='pierce'?.58:.44);
  path(g,'#77502c',Math.max(2,s*.036),-l,0,0,0);
  path(g,'#d6ac6c',Math.max(1,s*.014),-l,0,0,0);
  g.fillStyle=tip;g.beginPath();g.moveTo(s*.13,0);g.lineTo(-s*.06,-s*.085);g.lineTo(-s*.025,0);g.lineTo(-s*.06,s*.085);g.closePath();g.fill();
  path(g,'#b7dca0',Math.max(1,s*.025),-l-s*.06,-s*.08,-l+s*.1,0,-l-s*.06,s*.08);
  if(q.skillId==='fvol'){dot(g,s*.07,0,s*.09,fire);dot(g,s*.1,0,s*.045,sun)}
  if(m==='boltArrow')path(g,night,2,-s*.18,-s*.06,-s*.1,s*.02,-s*.04,-s*.06);
  if(m==='gust')path(g,mint,2,-l-s*.22,-s*.07,-l-s*.12,-s*.07);
  g.restore();
 }
}
function spellTravel(g,t,a,e,cls){
 const v=Math.max(0,Math.min(1,t)),s=Math.max(22,Math.min(90,a.s||a.h*.55));
 const x=a.x+(e.x-a.x)*v,y=a.y+(e.y-a.y)*v-Math.sin(v*Math.PI)*s*.18;
 const col=cls==='sage'?mint:ice,al=Math.min(1,v*12,(1-v)*10);
 if(al<=0)return;g.save();g.globalAlpha*=al;
 if(cls==='sage'){
  for(let i=0;i<3;i++)ring(g,x-s*i*.09,y,s*(.1-i*.018),s*(.15-i*.02),col,Math.max(2,s*.025),v*tau+i,4.2);
 }else{
  for(let i=3;i>=1;i--)dot(g,x-(e.x<a.x?-1:1)*s*i*.07,y,s*(.055-i*.01),col);
  shard(g,x,y,s*.18,col,v*2,.7);dot(g,x,y,s*.04,white);
 }
 g.restore();
}
const shot=FX.shot;
FX.shot=function(g,t,a,e,q){
 const cls=q.rkClass||S.cls;
 if(cls==='paladin')return FX.cut(g,t,a,e,q);
 if(cls==='archer')return arrowTravel(g,Math.min(1,t*470/190),a,e,{form:'pierce'});
 if(cls==='mage'||cls==='sage')return spellTravel(g,Math.min(1,t*470/190),a,e,cls);
 return shot.apply(this,arguments);
};
if(typeof shoot==='function'){
 const fireShot=shoot;
 shoot=function(){
  const j=CAM.fx.length,result=fireShot.apply(this,arguments);
  for(let i=j;i<CAM.fx.length;i++)CAM.fx[i].rkClass=S.cls;
  return result;
 };
}
const BAY=new Set(['orb','pierce','venom','iceArrow','boltArrow','triple','volley','gust']);
const soft=new Set(['lotus','earth','flames','eruption','frost','column','cyclone','funnel']);
const stars={triad:3,pentad:5,heptad:7,three:3,five:5,seven:7};
function draw(g,t,a,e,q){
 if(q.self)e=a;
 const m=q.form,c=q.tint,d=e.x<a.x?-1:1,lv=S.heroes[S.cls].lv,scale=Math.min(1,.48+lv/86),s=Math.min(148,Math.max(36,a.h*.63))*scale;
 const k=Math.min(1,t*1.55),p=Math.sin(t*Math.PI),r=s*(.3+.75*k),u=t*tau;
 const x=(a.x-e.x)*d,y=a.y-e.y;
 g.save();g.translate(e.x,e.y);g.scale(d,1);g.globalAlpha=Math.min(1,6*t,4*(1-t));
 // Khung thật của Gemini dùng chung tỉ lệ và điểm neo. Thiếu ảnh thì dùng lớp cũ.
 const seqId=window.RKSkillSeqIds?.[q.skillId],seq=seqId&&window.RKSkillSeq?.[seqId];
 if(seq){
  const sheet=im('chieu-chuoi.webp');
  if(okI(sheet)){
   // Truc huong anh goc la +X. Phan tu thu 8 (radian) cho phep khai bao truc khac.
   const [sx,sy,w,h,ax,ay,stride,nativeAngle=0]=seq,ms=t*(q.d||690),hit=q.lead||265,frame=ms<hit*.45?0:ms<hit-8?1:ms<hit+190?2:3; // khung đỉnh hiện đúng lúc trừ máu
   const directed=BAY.has(m);
   const travel=directed?Math.min(1,ms/hit):1;
   const z=s/200;
   g.translate(x*(1-travel),y*(1-travel));
   if(directed&&(x!==0||y!==0))g.rotate(Math.atan2(-y,-x)-(Number.isFinite(nativeAngle)?nativeAngle:0));
   else if(d===-1)g.scale(-1,1); // Giu hieu ung tai dich dung chieu anh goc.
   g.imageSmoothingEnabled=false;
   g.drawImage(sheet,sx+frame*stride,sy,w,h,-ax*z,-ay*z,w*z,h*z);
   g.restore();return;
  }
 }
 if(arrowForms.has(m)){g.restore();return arrowTravel(g,Math.min(1,t*(q.d||690)/(q.lead||265)),a,e,q)}
 // Draw a single form without an unrelated shared atlas overlay.
 const ray=(v,len,w,col,ox=0,oy=0)=>path(g,col,w,ox,oy,ox+Math.cos(v)*len,oy+Math.sin(v)*len);
 const arrow=(z,h,b,col,l=s*.62)=>{
  g.save();g.translate(z,h);g.rotate(b);path(g,col,4,-l,0,0,0);path(g,white,1.5,-l,0,0,0);shard(g,0,0,s*.21,col,1.57,.55);path(g,col,2,-l,-5,-l+9,0,-l,5);g.restore();
 };
 const bolt=(X,Y,X2,Y2,C)=>{
  for(const w of [5,1.6])path(g,w===5?C:white,w,X,Y,X*.6+X2*.4+s*.09,Y*.6+Y2*.4,X*.58+X2*.42-s*.12,Y*.47+Y2*.53,X2,Y2);
 };
 const orbit=(n,R,h,b,shape)=>{
  for(let i=0;i<n;i++){const l=b+i*tau/n;shape(R*Math.cos(l),h*Math.sin(l),l,i)}
 };
 const fissure=(n,C)=>orbit(n,r*1.3,r*.44,0,(X,Y,l)=>path(g,C,3,0,s*.5,X*.45-s*.1,Y*.5+s*.5,X,Y+s*.5));
 const spin=(n,C)=>orbit(n,r,r*.41,u,(X,Y,l)=>{
  path(g,'#9c5436',4,X*.44,Y*.44,X,Y);
  ring(g,X,Y,s*.24,s*.25,C,8,l-1,2);ring(g,X,Y,s*.28,s*.29,white,2,l-1,2);
 });
 if(stars[m]){
  const n=stars[m],step=Math.floor(n/2),N=Math.min(n,Math.ceil(k*n));
  let X=x,Y=y;
  for(let i=0;i<N;i++){
   const b=i*step*tau/n-1.57,U=s*Math.cos(b),V=s*.7*Math.sin(b);
   path(g,c,4,X,Y,U,V);path(g,white,1.5,X,Y,U,V);shard(g,U,V,s*.17,c);X=U;Y=V;
  }
  if(k===1)ring(g,0,0,r*.45,r*.18,c,3);
 }else switch(m){
 case 'halo':ring(g,0,-s*.58,r*.6,r*.16,c,4);path(g,white,4,0,-r,0,r*.4);path(g,c,6,-r*.38,-r*.25,r*.38,-r*.25);break;
 case 'shield':case 'bastion':
  for(let i=0;i<(m==='shield'?1:3);i++){const z=m==='shield'?x*(1-k):s*(i-1)*.62;
   path(g,c,5,z-r*.34,-r*.44,z,-r*.61,z+r*.34,-r*.44,z+r*.31,r*.17,z,r*.49,z-r*.31,r*.17,z-r*.34,-r*.44);
   shard(g,z,0,r*.34,white)}break;
 case 'heart':for(let i of [-1,1])path(g,c,5,0,r*.4,i*r*.52,-r*.13,i*r*.37,-r*.42,i*r*.2,-r*.42,0,-r*.24);break;
 case 'rainlight':case 'embers':case 'wells':
  for(let i=0;i<9;i++){const X=(i-4)*s*.2,Y=s*(.6-(t*1.6+i*.32)%1*1.6);
   if(m==='wells')ring(g,X,Y,s*.11,s*.11,night);
   else if(m==='embers')dot(g,X,Y,3+i%3,fire);
   else {path(g,c,3,X,Y-7,X,Y+7);path(g,white,3,X-7,Y,X+7,Y)}}break;
 case 'blades':orbit(8,r,r*.5,u,(X,Y,l)=>shard(g,X,Y,s*.47,c,l+1.57,.16));break;
 case 'sunburst':case 'nova':case 'rage':
  orbit(m==='rage'?5:12,r,r*.88,m==='rage'?-.9:u*.16,(X,Y,l)=>m==='nova'?shard(g,X,Y,s*.24,c,l):ray(l,r*.62,m==='rage'?7:3,c,X*.46,Y*.46));
  ring(g,0,0,r*.46,r*.46,white,3);break;
 case 'column':case 'greatsword':
  if(m==='column'){for(let i=-1;i<=1;i++)path(g,i?sun:white,i?5:12,i*s*.22,-2*s*k,i*s*.22,s*.55)}
  else{const Y=-s*(1-k)*2;shard(g,0,Y,s,white,Math.PI,.13);path(g,c,7,-s*.42,Y-s*.48,s*.42,Y-s*.48);path(g,c,6,0,Y-s*.5,0,Y-s)}break;
 case 'siphon':for(let i=0;i<6;i++){const f=(t+i/6)%1;shard(g,x*f,f*y+s*Math.sin(f*3.14)*.52,s*.14,c)}break;
 case 'fault':case 'quake':case 'lava':case 'eruption':case 'earth':case 'frost':case 'flames':
  if(m==='quake'||m==='fault'){fissure(m==='fault'?3:9,c);if(m==='quake')ring(g,0,s*.52,r*1.5,r*.55,sun,4);break}
  for(let i=-3;i<=3;i++){
   const X=i*s*.27,H=p*s*(.6+.6*Math.cos(i+t*5)**2);
   if(m==='earth'){g.fillStyle='#a78052';g.fillRect(X,s*.55-H,s*.21,H);path(g,sun,3,X,s*.55-H,X+s*.21,s*.55-H)}
   else if(m==='lava')dot(g,X,s*.5-H*1.5,5+(i+3)%3,i%2?fire:sun);
   else shard(g,X,s*.4-H*.4,H,m==='frost'?ice:i%2?fire:sun,m==='frost'?i*.18:m==='flames'?.28*Math.sin(u+i):0,m==='eruption'?.42:.19)
  }break;
 case 'funnel':case 'axes':case 'cyclone':case 'vortex':
  for(let i=0;i<5;i++){const R=s*(.37+i*.18)*p;ring(g,0,s*(.6-i*.28),R,R*.26,c,3,u*2+i,4.8)}
  if(m==='funnel'||m==='axes')spin(m==='axes'?4:2,c);
  if(m==='vortex')orbit(9,r,r,u,(X,Y,l)=>shard(g,X,Y,s*.32,mint,l));break;
 case 'moons':for(let i of [-1,1])ring(g,i*r*.4,0,r*.73,r,c,7,u+i*1.57,3.3);break;
 case 'abyss':ring(g,0,s*.42,r,r*.38,night,8);for(let i of [-1,1])bolt(i*s,-s*1.4,0,s*.42,fire);break;
 case 'orb':{
  const X=x*(1-k),Y=y*(1-k)-s*Math.sin(k*Math.PI)*.42;
  for(let i=5;i>0;i--){const f=Math.max(0,k-i*.035);dot(g,x*(1-f),y*(1-f)-s*Math.sin(f*Math.PI)*.42,s*(.16-i*.018),fire)}
  dot(g,X,Y,s*.19,fire);dot(g,X-s*.025,Y-s*.025,s*.105,sun);dot(g,X,Y,s*.047,white);break}
 case 'lens':case 'sight':case 'clock':
  ring(g,0,0,r*.78,r*.78,c,3);
  if(m==='clock'){orbit(12,r*.72,r*.72,0,(X,Y)=>dot(g,X,Y,2,white));ray(u,r*.6,3,c);ray(u*.17,r*.4,3,white)}
  else if(m==='sight'){orbit(4,r*.44,r*.44,0,(X,Y,l)=>ray(l,r*.54,3,c,X,Y));dot(g,0,0,3,white)}
  else for(let i=0;i<3;i++){g.rotate(1.04);ring(g,0,0,r*.83,r*.27,night,2)}break;
 case 'crystal':shard(g,0,0,r,night,0,.53);ring(g,0,0,r*.78,r*.24,white);break;
 case 'chain':case 'storm':
  if(m==='chain'){bolt(x,y,0,0,night);bolt(0,0,s,-s*.44,ice)}
  else for(let i=-1;i<=1;i++)bolt(i*s*.76,-s*1.5,i*s*.6,s*.3,ice);break;
 case 'meteors':for(let i=0;i<4;i++){const f=Math.min(1,Math.max(0,t*2-i*.22));shard(g,(i-1.5)*s*.5+s*(1-f),s*(.4-2*(1-f)),s*.46,[fire,ice,mint,night][i],.48,.52)}break;
 case 'lotus':case 'rebirth':case 'aegis':
  if(m==='aegis')ring(g,0,s*.35,r,r,c,5,Math.PI,Math.PI);
  else orbit(m==='lotus'?7:2,r*.55,r*.26,0,(X,Y,l)=>shard(g,X,Y,s*.6,c,m==='lotus'?l+1.57:Math.sign(X)*.67,.45));break;
 case 'breeze':case 'steps':case 'dodge':
  for(let i=0;i<4;i++){const X=s*(k-.5-i*.26);if(m==='steps')ring(g,X,s*(.46+i%2*.16),s*.16,s*.08,mint);
   else if(m==='dodge')path(g,c,3,X,-s*.42,X+s*.22,0,X,s*.42);
   else ring(g,X,0,r,r*.32,c,2,i*.55,3.3)}break;
 case 'roots':case 'snare':case 'canopy':
  for(let i=-2;i<=2;i++){
   if(m==='snare')ring(g,0,i*s*.18,r*.67,r*.19,mint,3);
   else {const X=i*r*.37,Y=-p*s*(m==='canopy'?1.12:.5);
    path(g,mint,4,m==='roots'?X:0,s*.5,X*.6,-Y*.27,X,Y);
    shard(g,X,Y,s*.27,m==='canopy'?sun:mint,i*.32)}
  }break;
 case 'razors':orbit(6,r,r*.72,u,(X,Y,l)=>ring(g,X,Y,s*.36,s*.36,c,4,l,2.5));break;
 case 'flood':for(let i=-3;i<=3;i++)ring(g,i*s*.34,s*.24*Math.sin(i+u),s*.33,s*.47,ice,6,3,4);break;
 case 'rain':case 'volley':case 'triple':case 'gust':case 'stars':{
  const n=m==='triple'?3:m==='stars'?7:9;
  for(let i=0;i<n;i++){
   const b=i*tau/n,l=i-(n-1)/2,f=Math.max(0,Math.min(1,t*2-i*.094));
   if(m==='rain')arrow(l*s*.23,s*(2*f-1.55),1.8,c);
   else if(m==='stars')arrow(Math.cos(b)*s*(1-f),Math.sin(b)*s*(1-f),b+Math.PI,sun);
   else if(m==='gust')arrow(Math.cos(b+u)*r,Math.sin(b+u)*r*.64,b+u+1.57,mint,s*.3);
   else arrow((1-f)*x,(1-f)*y+l*s*(m==='triple'?.3:.12),l*.07,m==='volley'?fire:c)
  }break}
 case 'pierce':case 'venom':case 'iceArrow':case 'boltArrow':{
  const X=x*(1-k)+(m==='pierce'?k*s*1.6:0),Y=y*(1-k);
  arrow(X,Y,Math.atan2(-y,-x),m==='iceArrow'?ice:c,m==='pierce'?s*1.3:s*.6);
  if(m==='boltArrow')bolt(x,y,X,Y,ice);
  if(m==='venom')for(let i=0;i<5;i++)dot(g,X-s*i*.13,Y+s*Math.sin(i+u)*.23,4,mint);
  if(m==='iceArrow')for(let i=-1;i<=1;i++)shard(g,X,Y,s*.32,ice,i*.72);break}
 }
 g.restore();
}
const cast=skillFx;
skillFx=function(id,n,delay){
 const j=CAM.fx.length,result=cast.apply(this,arguments);
 if(!forms[id]||!(delay>0))return result;
 const rune=CAM.fx.slice(j).find(q=>q.runeHD);
 if(!rune)return result;
 // Replace picture layers (including animal silhouettes), keep the rune and hit cues.
 for(let i=CAM.fx.length-1;i>=j;i--)if(CAM.fx[i]!==rune&&!CAM.fx[i].runeHD&&CAM.fx[i].f!==FX.targetMark)CAM.fx.splice(i,1);
 if(arrowForms.has(forms[id])||['rage','edge','blood','might','fury','cleave','slash','eqk','lava','axes','bdra','demo','star7'].includes(id)){
  for(let i=CAM.fx.length-1;i>=j;i--)if(CAM.fx[i].runeHD)CAM.fx.splice(i,1);
 }
 const self=rune.def.self&&!stars[forms[id]]&&id!=='steel'&&id!=='time';
 CAM.roi=arrowForms.has(forms[id])||BAY.has(forms[id])?Math.min(delay*.6,265):0; // chiêu bay: dáng buông tay sớm hơn lúc trúng
 CAM.fx.push({t:n+Math.max(0,delay-265),d:stars[forms[id]]?960:690,f:draw,rkFull:true,
  form:forms[id],skillId:id,lead:Math.min(delay,265),tint:rune.def.color,fix:self?null:rune.fix,self});
 return result;
};
const charge=FX.charge;
FX.charge=function(g,t,a,e,q){
 if(S.cls==='archer')return;
 if(S.cls==='berserk'||S.cls==='paladin'){
  const col=S.cls==='paladin'?sun:'#d8b69c';g.save();g.globalAlpha*=Math.min(1,t*3);
  for(let i=0;i<5;i++){const u=(t+i/5)%1;dot(g,a.x+(i-2)*a.s*.15,a.y+a.h*.45-u*a.s*.2,2,col)}g.restore();return
 }
 if(!['mage','sage'].includes(S.cls)){charge.apply(this,arguments);return}
 const s=a.h*(.67-.32*t),n=10;
 g.save();g.globalAlpha=t;
 for(let i=0;i<n;i++){
  const v=i*tau/n+t*(3+5*t),X=a.x+s*Math.cos(v),Y=a.y+s*Math.sin(v)*.53-s*t*.35;
  const col=({ember:fire,spark:night,leaf:mint,drop:ice,light:sun,rock:'#c19b72',gust:mint,snow:ice})[q.el]||(S.cls==='sage'?mint:ice);
  shard(g,X,Y,5+i%4,col,v);
 }
 g.restore();
};
// Ground marks and impact particles use the same pixel scale as the combat layer.
// They only add visual entries to CAM.fx. Combat queues remain untouched.
const groundKinds={
 frost:'ice',crystal:'ice',iceArrow:'ice',orb:'fire',embers:'fire',flames:'fire',
 lava:'fire',meteors:'fire',fault:'crack',quake:'crack',earth:'crack',
 roots:'leaf',canopy:'leaf',lotus:'leaf',breeze:'feather',gust:'feather',
 rebirth:'rune',aegis:'rune',halo:'rune',sunburst:'rune',nova:'rune',
 triad:'rune',pentad:'rune',heptad:'rune',three:'rune',five:'rune',seven:'rune',
 storm:'rune',chain:'rune',column:'rune',eruption:'fire',funnel:'crack'
};
const bigForms=new Set(['triad','pentad','heptad','three','five','seven',
 'nova','meteors','storm','fury','eruption','abyss','column']);
function pix(g,x,y,u,c){
 g.fillStyle=c;g.fillRect(Math.round(x/u)*u,Math.round(y/u)*u,u,u);
}
function ground(g,t,a,e,q){
 const s=Math.max(25,Math.min(82,e.s||e.h*.65)),u=Math.max(2,Math.round(s/24));
 const k=q.kind,fade=Math.min(1,t*12,(1-t)*2.3);
 const colors={ice:ice,fire:fire,crack:'#9a7959',leaf:mint,feather:'#c9f4e4',rune:q.tint||night};
 const c=colors[k]||night;
 g.save();g.translate(e.x,e.y+e.h*.43);g.globalAlpha*=Math.max(0,fade)*.55;
 if(k==='crack'){
  for(let j=-3;j<=3;j++)for(let i=0;i<5;i++){
   const x=j*s*i*.065,y=(i%2?1:-1)*u*.55+i*s*.016;
   pix(g,x,y,u,i%3?c:'#c19b75');
  }
 }else if(k==='leaf'||k==='feather'){
  for(let i=0;i<9;i++){
   const x=(i-4)*s*.19,y=Math.sin(i*2.1)*s*.12;
   pix(g,x,y,u,c);pix(g,x+u,y-u,u,k==='leaf'?'#93ce75':'#f2edcc');
   if(k==='feather')pix(g,x-u,y+u,u,c);
  }
 }else{
  for(let i=0;i<20;i++){
   const b=i*tau/20,x=Math.cos(b)*s*.9,y=Math.sin(b)*s*.24;
   if(k==='fire'&&i%3===0)continue;
   pix(g,x,y,u,c);
   if(k==='ice'||k==='fire')pix(g,x*.65,y*.65-u,u,k==='ice'?white:sun);
  }
 }
 g.restore();
}
function impactPixels(g,t,a,e,q){
 const u=Math.max(2,Math.round((e.s||45)/22)),dir=q.dir||1;
 const x=e.x,y=e.y-e.h*.12;
 g.save();g.globalAlpha*=Math.max(0,1-t);
 if(t<.42){
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)
   if(Math.abs(i)+Math.abs(j)<3)pix(g,x+i*u,y+j*u,u,white);
 }
 for(let i=0;i<9;i++){
  const v=(i%3-1),X=x+dir*u*(1+i%4)*t*5,Y=y+v*u*2*t+u*3*t*t;
  pix(g,X,Y,u,i%3?'#c6d1d9':white);
 }
 g.restore();
}
function sealPixels(g,t,a,e,q){
 // Wind-up opens the seal, the flash lasts 100 ms, residue fades over 750 ms.
 const ms=t*q.d,lead=q.lead,s=Math.max(30,Math.min(85,e.s||e.h*.65));
 const u=Math.max(2,Math.round(s/22)),open=Math.min(1,ms/Math.max(1,lead));
 const after=ms-lead,alpha=after<0?.58:after<100?.85:.55*Math.max(0,1-(after-100)/750);
 g.save();g.translate(e.x,e.y-e.h*.53);g.globalAlpha*=alpha;
 for(let i=0;i<32;i++){
  if(i/32>open&&after<0)continue;
  const b=i*tau/32;
  pix(g,Math.cos(b)*s*open,Math.sin(b)*s*.31*open,u,i%4?q.tint||night:white);
  if(i%4===0&&after>=0&&after<100)
   for(let j=1;j<=3;j++)pix(g,Math.cos(b)*s*(1+j*.12),Math.sin(b)*s*.3-j*u,u,white);
 }
 g.restore();
}
const castMarks=skillFx;
skillFx=function(id,n,delay){
 const start=CAM.fx.length,result=castMarks.apply(this,arguments);
 const form=forms[id],q=CAM.fx.slice(start).find(v=>v.f===draw);
 if(!form||!q||!(delay>0))return result;
 if(arrowForms.has(form))return result;
 const fix=q.fix||CAM.A,kind=groundKinds[form];
 if(!fix)return result;
 if(kind)CAM.fx.push({t:n+delay+70,d:950,f:ground,fix:{...fix},kind,tint:q.tint});
 if(bigForms.has(form)||stars[form]){
  const lead=Math.min(600,Math.max(1,delay));
  CAM.fx.push({t:n+delay-lead,d:lead+850,lead,f:sealPixels,fix:{...fix},tint:q.tint});
 }
 return result;
};
if(typeof hitQ==='function'){
 const processHits=hitQ;
 hitQ=function(now){
  const due=(CAM.HQ||[]).filter(h=>h.i!=null&&h.t<=now&&now-h.t<120)
   .map(h=>({p:CAM.MP[h.i],a:CAM.A,t:h.t})).filter(h=>h.p&&h.a);
  const result=processHits.apply(this,arguments);
  for(const h of due)CAM.fx.push({t:h.t,d:85,f:impactPixels,fix:{...h.p},
   dir:h.p.x>=h.a.x?1:-1});
  return result;
 };
}
// Keep the hit flash neutral for arrows and tied to the caster for spell shots.
function shotImpact(g,t,a,e,q){
 const u=Math.max(2,Math.round((e.s||45)/24)),x=e.x,y=e.y-e.h*.1;
 const col=q.rkClass==='archer'?'#d6ac6c':q.rkClass==='sage'?mint:ice;
 g.save();g.globalAlpha*=Math.max(0,1-t);
 for(let i=0;i<4;i++){
  const b=i*tau/4+.4,r=u*(1+t*3);
  pix(g,x+Math.cos(b)*r,y+Math.sin(b)*r,u,i%2?col:white);
 }
 g.restore();
}
for(const name of ['mapHit','splash']){
 const original=name==='mapHit'?(typeof mapHit==='function'?mapHit:null):(typeof splash==='function'?splash:null);
 if(!original)continue;
 const wrap=function(){
  const j=CAM.fx.length,result=original.apply(this,arguments),cls=S.cls;
  if(['archer','mage','sage'].includes(cls)){
   for(let i=j;i<CAM.fx.length;i++){
    const q=CAM.fx[i];if(q.k){delete q.k;q.f=shotImpact;q.rkClass=cls}
   }
  }
  return result;
 };
 if(name==='mapHit')mapHit=wrap;else splash=wrap;
}
api.forms=forms;
api.preview={draw,warning};
})();


