/* ===== LỚP THỨ NĂM: CUNG THỦ. Chèn ngay sau bảng STG, trước khi game dựng nhân vật ===== */
BASEN.archer='Thợ Săn';ADVN.archer=['Xạ Thủ','Du Hiệp','Thần Tiễn','Thánh Cung'];
CLS.archer={n:'Cung Thủ',e:'🏹',hp:1.05,atk:1.2,def:1,crit:10,mp:42,mpk:3,sk:'Xuyên Vân Tiễn',skd:'Mũi tên xuyên cả đàn',w:'Cung gỗ'};
SK.archer=[['pier','Xuyên Vân Tiễn','Chiêu chính: mũi tên lớn xuyên cả đàn',r=>`Công x${10+3*r}`],['eagl','Tâm Nhãn','Bị động: tăng chí mạng',r=>`+${4*r}% chí mạng`],['trip','Tam Liên Tiễn','Bị động: tăng công',r=>`+${6*r}% công`],['dodg','Bước Gió','Bị động: mọi chiêu hồi nhanh hơn',r=>`+${3*r}% tốc hồi chiêu`],['pois','Tên Độc','Bị động: chí mạng mạnh hơn',r=>`chí mạng +${10*r}%`],['snar','Bẫy Dây Leo','Bị động: mỗi từ gõ xong hồi máu',r=>`hồi ${r}% máu`],
 ['frst','Băng Tiễn','Bị động: tăng công',r=>`+${3*r}% công`,'hệ Băng'],['thun','Lôi Tiễn','Bị động: chí mạng mạnh hơn',r=>`chí mạng +${12*r}%`,'hệ Lôi'],['rain','Mưa Tên','Bị động: tăng máu tối đa',r=>`+${4*r}% máu`,'hệ Khí'],['fvol','Hỏa Tiễn Liên Châu','Bị động: tăng công',r=>`+${4*r}% công`,'hệ Hỏa'],['wstm','Phong Tiễn Cuồng Vũ','Bị động: mọi chiêu hồi nhanh hơn',r=>`+${4*r}% tốc hồi chiêu`,'hệ Gió'],['star','Thiên Tinh Tiễn','Bị động: tăng công',r=>`+${6*r}% công`,'hệ Quang']];
SK.archer.forEach((s,i)=>SKRQ[s[0]]=SKREQ[i]);STG.archer=[[1,2,3,0],[2,3,4,0],[4,5,6,7],[6,7,8,9],[8,9,10,11]];
Object.assign(EN,{'Cung Thủ':'Archer','Thợ Săn':'Hunter','Xạ Thủ':'Marksman','Du Hiệp':'Ranger','Thần Tiễn':'Sharpshooter','Thánh Cung':'Saint Archer','Cung gỗ':'Wooden bow','Cung':'Bow','Xuyên Vân Tiễn':'Cloudpiercer','Tâm Nhãn':"Mind's Eye",'Tam Liên Tiễn':'Triple Shot','Bước Gió':'Wind Step','Tên Độc':'Venom Arrow','Bẫy Dây Leo':'Vine Snare','Băng Tiễn':'Frost Arrow','Lôi Tiễn':'Thunder Arrow','Mưa Tên':'Arrow Rain','Hỏa Tiễn Liên Châu':'Fire Volley','Phong Tiễn Cuồng Vũ':'Gale Arrows','Thiên Tinh Tiễn':'Starfall Arrow',
 'Chiêu chính: mũi tên lớn xuyên cả đàn':'Main skill: a great arrow through the whole pack','Bắn xa liên tiếp, hay chí mạng, ít giáp':'Rapid shots from afar, high crit, light armor',
 'Mũi tên lớn xuyên cả đàn: Công x':'Great arrow through the pack: Attack x','Nhắm chuẩn một mũi: Công x':'One aimed shot: Attack x',' từ tới chắc chắn chí mạng':' next words always crit','Ba mũi tên liền tay: Công x':'Three quick arrows: Attack x','Bắn lùi theo gió: Công x':'Shot on the wind: Attack x','Mũi tên tẩm độc: Công x':'Poisoned arrow: Attack x',', độc 4 giây':', poison 4 seconds','Dây leo trói chân quái: Công x':'Vines bind the foes: Attack x',', trói ':', binds ','Mũi tên băng: Công x':'Frost arrow: Attack x',', đóng băng ':', freezes ','Mũi tên sét: Công x':'Thunder arrow: Attack x',', tê liệt 1 giây':', shocks 1 second','Tên rơi kín trời: Công x':'Arrows fill the sky: Attack x','Loạt tên lửa: Công x':'Volley of fire arrows: Attack x','Bão tên gió cuốn: Công x':'Whirling storm of arrows: Attack x','Sao băng hóa thành tên giáng xuống: Công x':'Falling stars turn to arrows: Attack x'});
/*CUOI*/
/* ===== Cung thủ: tác dụng, dáng, âm thanh và hiệu ứng của 12 chiêu (chèn ở cuối, sau các bảng chiêu) ===== */
WPN.archer='Cung';CSTAT.archer=[3,4,2];CDESC.archer='Bắn xa liên tiếp, hay chí mạng, ít giáp';HITK.archer=['h_wind','h_slash'];PKF.archer=['pier','trip','h_wind'];PKA.archer=['draw','sky','draw'];SKPIC.archer=[];
Object.assign(ACT,{pier:{cd:15,d:r=>`Mũi tên lớn xuyên cả đàn: Công x${10+3*r}`,f:(k,r,a)=>a*(10+3*r)},
 eagl:{cd:11,d:r=>`Nhắm chuẩn một mũi: Công x${5+r}, ${1+(r>>2)} từ tới chắc chắn chí mạng`,f:(k,r,a)=>{B.sure=1+(r>>2);return a*(5+r)}},
 trip:{cd:11,d:r=>`Ba mũi tên liền tay: Công x${7+2*r}`,f:(k,r,a)=>a*(7+2*r)},
 dodg:{cd:12,d:r=>`Bắn lùi theo gió: Công x${4+r}, giảm 60% sát thương ${2+(r>>2)} đòn tới`,f:(k,r,a)=>{B.guard=2+(r>>2);return a*(4+r)}},
 pois:{cd:14,d:r=>`Mũi tên tẩm độc: Công x${6+2*r}, độc 4 giây`,f:(k,r,a)=>{B.dot={t:performance.now(),n:4,v:a*(1+.3*r)};return a*(6+2*r)}},
 snar:{cd:14,d:r=>`Dây leo trói chân quái: Công x${5+2*r}, trói ${(1.2+r*.15).toFixed(1)} giây`,f:(k,r,a)=>{B.freeze=performance.now()+1200+r*150;return a*(5+2*r)}},
 frst:{cd:14,d:r=>`Mũi tên băng: Công x${9+3*r}, đóng băng ${(1+r*.12).toFixed(1)} giây`,f:(k,r,a)=>{B.freeze=performance.now()+1000+r*120;return a*(9+3*r)}},
 thun:{cd:14,d:r=>`Mũi tên sét: Công x${12+4*r}, tê liệt 1 giây`,f:(k,r,a)=>a*(12+4*r)},
 rain:{cd:14,d:r=>`Tên rơi kín trời: Công x${13+4*r}`,f:(k,r,a)=>a*(13+4*r)},
 fvol:{cd:16,d:r=>`Loạt tên lửa: Công x${16+5*r}, thiêu 4 giây`,f:(k,r,a)=>{B.dot={t:performance.now(),n:4,v:a*(1+.3*r)};return a*(16+5*r)}},
 wstm:{cd:15,d:r=>`Bão tên gió cuốn: Công x${17+5*r}`,f:(k,r,a)=>a*(17+5*r)},
 star:{cd:20,d:r=>`Sao băng hóa thành tên giáng xuống: Công x${25+8*r}`,f:(k,r,a)=>a*(25+8*r)}});
Object.assign(AKIND,{pier:'draw',eagl:'draw',trip:'draw',dodg:'draw',pois:'draw',snar:'draw',frst:'draw',thun:'draw',rain:'sky',fvol:'draw',wstm:'draw',star:'sky'});
Object.assign(HITN,{trip:3,rain:5,fvol:4,wstm:5,star:4});
Object.assign(UEL,{pier:'gust',thun:'spark',fvol:'ember',wstm:'gust',star:'light'});
Object.assign(SEL,{pier:'wind',eagl:'steel',trip:'wind',dodg:'wind',pois:'wood',snar:'wood',frst:'ice',thun:'bolt',rain:'wind',fvol:'fire',wstm:'wind',star:'holy'});
Object.assign(IMP,{pier:['push',.7],eagl:['flinch',.8],trip:['flinch',.6],dodg:['push',.8],pois:[0,0,'burn'],snar:[0,0,'root',1.2],frst:[0,0,'ice',1.1],thun:['flinch',.6,'shock',1],rain:['flinch',.7],fvol:[0,0,'burn'],wstm:['swirl',.8],star:['hop',.7]});
{const PM={pier:'wind',eagl:'holy',trip:'wind',dodg:'wind',pois:'poi',snar:'wind',frst:'ice',thun:'arc',rain:'steel',fvol:'fire',wstm:'wind',star:'holy'};
 const mauC=q=>q=='poi'?['#8a3ad0','#a6f05a','#f0ffd0','#4a1a70']:PAL[q];
 // mũi tên vẽ bằng ô vuông, xoay theo hướng bay
 const ten=(g,x,y,an,L,C,al)=>{const u=Math.max(2,Math.round(L/16));g.save();g.translate(Math.round(x),Math.round(y));g.rotate(an);g.globalCompositeOperation='source-over';g.globalAlpha=al;const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(a*u,b*u,w*u,h*u)};
  R(C[3],-14,-1,13,2);R('#fff2cc',-13,-.5,12,1);R(C[3],-3,-2.5,2,5);R(C[1],-2,-2,2,4);R(C[2],0,-1,2,2);R('#fff',1,-.5,2,1);R(C[0],-15,-2.5,4,2);R(C[0],-15,.5,4,2);R(C[1],-14,-2,2,1);R(C[1],-14,1,2,1);g.restore()};
 FX.mui=(g,t,a,e,q)=>{const C=q.c.length>3?q.c:[q.c[0],q.c[1],'#fff','#5a3a1c'],s=a.s,dr=e.x<a.x?-1:1,x0=a.x+dr*s*.34,y0=a.y-s*.1+(q.oy||0)*s,x1=e.x+(q.jx||0)*e.s,y1=e.y+(q.jy||0)*e.s,v=Math.min(1,t/(q.fl||.5)),arc=(q.up||0)*s,P=v=>[x0+(x1-x0)*v,y0+(y1-y0)*v-Math.sin(v*3.14)*arc],p=P(v),b=P(Math.max(0,v-.05)),an=v>.02?Math.atan2(p[1]-b[1],p[0]-b[0]):dr>0?0:3.14,L=s*.42*(q.w||1);
  if(v<1||q.st){LT(g);for(let i=1;i<9;i++){const w=v-i*.045;if(w<0||v>=1)break;const o=P(w),z=Math.max(2,Math.round(s*.05*(q.w||1)*(1-i/10)));g.globalAlpha=.75*(1-i/9);g.fillStyle=i%2?C[0]:C[1];g.fillRect(Math.round(o[0]-z/2),Math.round(o[1]-z/2),z*2,z)}ten(g,p[0],p[1],an,L,C,v<1?1:Math.max(0,1-(t-.5)*2))}};
 FX.roi=(g,t,a,e,q)=>{const C=q.c,s=e.s,m=CAM.flip?-1:1,x1=e.x+(q.jx||0)*s,y1=gY(e)+(q.jy||0)*s,v=Math.min(1,t/.55),k=v*v,x=x1-(1-k)*s*1.1*m,y=y1-(1-k)*s*3.6;if(v<1){LT(g);for(let i=1;i<6;i++){const z=Math.max(2,Math.round(s*.04));g.globalAlpha=.7*(1-i/6);g.fillStyle=C[i%2];g.fillRect(Math.round(x-i*s*.06*m),Math.round(y-i*s*.19),z,z*3)}}ten(g,x,y,Math.atan2(3.6,1.1*m),s*.38*(q.w||1),C,v<1?1:Math.max(0,1-(t-.55)*2.2))};
 const sf=skillFx;skillFx=function(id,n,VD,R){if(!PM[id])return sf(id,n,VD,R);const c=mauC(PM[id]),G=B.map.groups[B.g],nb=G?Math.min(VISN,G.n-1):0,T=[null,...Array.from({length:nb},(_,i)=>i)],hv=1+R*.03,h=n+VD;
  const ps=(t,d,f,i,o)=>CAM.fx.push(Object.assign({t,d,f,mi:i,fix:i==null?(CAM.E&&{...CAM.E}):CAM.MP[i]&&{...CAM.MP[i]}},o)),
   ban=(t,i,o,bw)=>{ps(t-190,380,FX.mui,i,{c,...o});ps(t,520,FX.boom,i,{c,w:bw||.6})};
  if(R>5||id=='star'||id=='wstm')CAM.fx.push({t:n+40,d:900,f:FX.sigil,m:'buff',c,tall:.7,au:1});
  if(id=='pier'){T.forEach((i,j)=>ban(h+j*70,i,{w:j?1.2:2.3*hv},j?.8:1.3));return}
  if(id=='eagl'){ban(h,null,{w:1.7*hv},1.1);ps(h-330,420,FX.pop,null,{c:c[0]});return}
  if(id=='trip'){for(let z=0;z<3;z++)T.forEach((i,j)=>{if(!j||j%3==z)ban(h+z*120,i,{w:1.05,oy:(z-1)*.12,up:.1},.55)});return}
  if(id=='dodg'){T.forEach((i,j)=>ban(h+j*50,i,{w:j?.9:1.3},.7));ps(h,700,FX.skid,null,{c});return}
  if(id=='pois'||id=='thun'||id=='frst'||id=='snar'){T.forEach((i,j)=>{ban(h+j*60,i,{w:(j?1:1.5)*hv},.9);if(id=='thun')ps(h+40+j*60,420,FX.zap,i,{c,sd:j*7});if(id=='frst')ps(h+60+j*60,950,FX.spikes,i,{c,w:hv});if(id=='snar')ps(h+60+j*60,1100,FX.spikes,i,{c:PAL.wind,w:.8*hv});if(id=='pois')ps(h+60+j*60,900,FX.floor,i,{c,w:1.1})});return}
  if(id=='rain'||id=='star'){const N=(id=='star'?14:10)+T.length*3;for(let j=0;j<N;j++){const i=T[j%T.length],t=n+Math.max(0,VD-260)+j*(id=='star'?42:46),jx=(hs1(j+2)-.5)*1.4,jy=(hs1(j+6)-.5)*.6;ps(t,520,FX.roi,i,{c:id=='star'&&j%3==0?PAL.arc:c,w:(id=='star'?1.5:1.05)*hv,jx,jy});if(j%2==0)ps(t+280,480,FX.boom,i,{c,w:id=='star'?.9:.45,jx,jy})}if(id=='star')T.forEach((i,j)=>{ps(h+j*80,1050,FX.pillar,i,{c,w:(j?.8:1.25)*hv});ps(h+500+j*60,700,FX.floor,i,{c,w:1.7})});return}
  if(id=='fvol'){for(let z=0;z<4;z++)T.forEach((i,j)=>{if(!j||(z+j)%2)ban(h+z*110+j*20,i,{w:1.25*hv,up:.35+.15*z,jx:(hs1(z+j*3)-.5)*.5},.95)});return}
  for(let z=0;z<5;z++)T.forEach((i,j)=>{if(!j||(z+j)%2)ban(h+z*110+j*15,i,{w:1.1*hv,up:(z%2?-.3:.4),jy:(hs1(z*3+j)-.5)*.5},.55)});ps(h-200,1500,null,null,{k:'cycl',sx:1,m:'up',w:2.2*hv})}}
{const o=FX.shot;FX.shot=(g,t,a,e,q)=>S.cls=='archer'?FX.mui(g,t,a,e,{c:q.c,w:.85,fl:.42,up:.06}):o(g,t,a,e,q)}
