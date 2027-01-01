/* ===== đòn đánh theo chuỗi 3: dáng toàn thân + vệt chiêu vẽ sẵn. Chỉ đổi hình, không đụng sát thương, nhịp gõ, bản lưu ===== */
window.DONK=/*KHUNG*/{};window.CHAYK=/*CHAY*/{};
window.DON=(()=>{const A={},tai=c=>{let a=A[c];if(!a){a=A[c]=new Image();a.src='xoay-mon/h_'+c+'2d.webp'}return a.complete&&a.naturalWidth?a:null},CW=336,CH=252,
 GAN={berserk:1,paladin:1},THA=100,/* ms từ lúc vung tới lúc buông đạn */on=c=>!window.DONTAT&&!!window.DONK[c]&&!!tai(c),tha=c=>GAN[c]||!on(c)?IMPACT(c):THA,fl=c=>GAN[c]?(c=='paladin'&&(CAM.swn||0)%3==2?130:40):IMPACT(c)-THA,GOC={berserk:.74,paladin:.76,mage:.64,sage:.63,archer:.64},KHO=new Map();
 // thu ô hiệu ứng về đúng cỡ hạt của nhân vật rồi phóng nguyên hạt
 function o(c,i,w){const a=tai(c);if(!a)return null;const n=(window.X2D&&X2D.n)||1,W=Math.max(8,Math.round(w/n/6)*6),H=Math.round(W*CH/CW),k=c+i+'|'+W;let v=KHO.get(k);if(!v){v=document.createElement('canvas');v.width=W;v.height=H;const g=v.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(a,i%4*CW,(i/4|0)*CH,CW,CH,0,0,W,H);if(KHO.size>160)KHO.delete(KHO.keys().next().value);KHO.set(k,v)}return[v,n]}
 function ve(g,c,i,x,y,w,q={}){const r=o(c,i,w);if(!r)return;const[v,n]=r,W=v.width*n,H=v.height*n;g.save();g.globalAlpha*=q.mo??1;g.translate(Math.round(x),Math.round(y));if(q.goc)g.rotate(q.goc);g.scale(q.lat?-1:1,q.up?-1:1);g.imageSmoothingEnabled=false;g.drawImage(v,Math.round(-W*(q.ax??.5)),Math.round(-H*(q.ay??.5)),W,H);g.restore()}
 const muot=v=>1-(1-v)*(1-v),chon=(m,L)=>{for(let i=0;i<L.length;i+=2)if(m<L[i])return L[i+1];return-1};
 // lưỡi liềm quanh người (rìu) hoặc bay tới mục tiêu (kiếm)
 function liem(g,t,a,e,q){const m=t*q.d,i=chon(m,[40,0,85,1,215,2,340,3]);if(i<0)return;const dr=e.x<a.x?-1:1,w=a.h*2.7*q.w;let x=a.x+dr*a.h*.42,y=a.y-a.h*.04;if(q.bay){const p=muot(Math.min(1,m/q.bay));x+=(e.x-dr*a.h*.15-x)*p;y+=(e.y-y)*p}ve(g,q.c,i,x,y,w,{lat:dr<0,up:q.up,mo:i==3?1-(m-215)/170:1})}
 function vong(g,t,a,e,q){const m=t*q.d,i=chon(m,[50,4,105,5,240,6,380,7]);if(i<0)return;ve(g,q.c,i,a.x,a.y+a.h*.2,a.h*2.7*q.w,{lat:e.x<a.x,mo:i==7?1-(m-240)/190:1})}
 // vật bay: đầu hình đi tới mục tiêu rồi nổ
 function bay(g,t,a,e,q){const m=t*q.d,dr=e.x<a.x?-1:1,x0=a.x+dr*a.h*.4,y0=a.y-a.h*.08,x1=e.x,y1=e.y,w=a.h*q.to*q.w;if(m<q.bay){const p=Math.pow(m/q.bay,1.25),an=Math.atan2(y1-y0,x1-x0);if(q.gom!=null&&m<75)ve(g,q.c,q.gom,x0,y0,w*.8,{lat:dr<0});ve(g,q.c,q.hinh[(m/55|0)%2],x0+(x1-x0)*p,y0+(y1-y0)*p,w,{ax:.8,goc:an,up:dr<0});return}
  const k=m-q.bay,i=chon(k,[95,q.no[0],230,q.no[1]]);if(i>=0)ve(g,q.c,i,x1,y1,w*q.nt,{lat:dr<0,mo:i==q.no[1]?1-(k-95)/170:1})}
 function pha(g,t,a,e,q){const m=t*q.d,i=chon(m,[60,4,120,5,310,6,460,7]);if(i>=0)ve(g,q.c,i,e.x,e.y+e.h*.5,a.h*2.1*q.w,{ay:.93,mo:i==7?1-(m-310)/190:1})}
 // dấu trên đất, nằm dưới chân người và quái
 let D=[];function dat(g,now,proj,eng,he){if(!D.length)return;D=D.filter(d=>now-d.t<d.d);for(const d of D){if(now<d.t)continue;if(!d.p){const w=d.o=='a'?he:eng;if(!w){d.d=0;continue}d.p=[w.x,w.y]}const p=proj(d.p[0],d.p[1]),m=now-d.t,i=chon(m,[70,8,260,9,760,10,1300,11]);if(i>=0)ve(g,d.c,i,p.x,p.y,p.s*3.5,{ay:GOC[d.c],mo:i==11?1-(m-760)/560:1})}}
 const day=(c,t,o)=>{if(D.length>3)D.shift();D.push({c,t,o,d:1320})};
 let chi=false;const v0=volley;volley=function(d,crit){chi=!!crit;return v0.apply(this,arguments)};
 // đòn chính được tung lúc vung, tới đích đúng mốc trừ máu `cham`; volley chỉ còn thêm dấu đất và rung
 const tung=(now,cham)=>{const k=S.cls;DON.truoc=null;if(!on(k)||!CAM.E)return;const b=(CAM.swn||0)%3,e={...CAM.E},F=fl(k),q={rkFull:true,mi:null,fix:e,c:k,w:1,t:cham-F};
  if(k=='berserk')Object.assign(q,b==2?{t:cham-60,d:380,f:vong}:{d:345,f:liem,up:b==0});
  else if(k=='paladin')Object.assign(q,b==2?{d:F+235,f:bay,hinh:[5,6],no:[6,7],to:2.1,nt:1,bay:F,gom:4}:{d:345,f:liem,up:b==0,bay:F,w:.86});
  else if(k=='sage'&&b==2)Object.assign(q,{t:cham-60,d:465,f:pha});
  else{const lon=b==2;Object.assign(q,{d:F+235,f:bay,hinh:lon?[4,5]:[0,1],...(k=='archer'&&lon?{hinh:[5,6],gom:4}:{}),no:lon?(k=='archer'?[7,3]:[6,7]):[2,3],to:lon?1.95:1.45,nt:lon?1.1:1,bay:F})}
  CAM.fx.push(q);DON.truoc=q};
 const s0=shoot;shoot=function(i,t0,cv,w,c){const k=S.cls;if(window.DONTAT||!DONK[k]||!tai(k))return s0.apply(this,arguments);const n=performance.now(),e=i<0?CAM.E:CAM.MP[i],b=(CAM.swn||0)%3,F=i<0?0:fl(k),P=q=>CAM.fx.push({rkFull:true,mi:i<0?null:i,fix:e&&{...e},c:k,w:1,...q});
    if(i<0){if(Math.abs(Math.abs(cv)-.2)>.01)return;/* mỗi cú vung một vệt lớn, không chồng nhiều vệt */
   if(b==2||chi){day(k,n+F,k=='berserk'&&b==2?'e':'e');if(k=='berserk'||chi)CAM.shake=n+110}
   if(DON.truoc&&chi)DON.truoc.w*=1.18;DON.truoc=null;return}
  else if(k=='berserk'||k=='paladin')return;
  return P({t:t0,d:F+235,f:bay,hinh:[0,1],no:[2,3],to:1.45,nt:1,bay:F,w:.68})};
 return{on,tha,tung,truoc:null,fl,dat,tai,ve,get D(){return D}}})();
