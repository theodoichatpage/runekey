/* ===== lớp đánh xa chủ động lăn né: thấy đòn sắp tới thì lăn hẳn sang chỗ trống, đứng lại ở đó và đánh tiếp.
   Chỉ dời chỗ đứng trong trận (độ lệch so với ô đang đứng), không đổi ô, va chạm, sát thương hay luật gõ ===== */
window.LANK=/*LAN*/{};
window.NE=(()=>{const XA={mage:1,sage:1,archer:1},D=440,HOI=2300,TAM=2.1;let o=null,a0=null,tr=0;
 const moi=key=>({key,x:0,y:0,fx:0,fy:0,tx:0,ty:0,t:-9e9,cu:null,sd:0}),muot=v=>v<.5?2*v*v:1-2*(1-v)*(1-v);
 // các đòn sắp trúng: [lúc trúng, mức gấp]
 function sap(now){const m=B.m,G=B.map.groups[B.g],L=[];if(m.boss){const t=m.bt0+m.biv,rong=(m.sn||0)%2==0||m.bs.filter(s=>s!='enrage').length<1;if(rong&&t-now<2600)L.push([t,3])}
  if(m.pre)L.push([m.pre.t+m.pre.L-10,m.pre.sp?2:m.boss?1:.45]);for(const q of G?.wq||[])if(q.h&&q.h>now)L.push([q.h+15,q.sp?2:.3]);return L}
 function cho(sc,eng){const M=B.map,A=CAM.A,ex=eng.x-CAM.hx-o.x,ey=eng.y-CAM.hy-o.y,m=Math.hypot(ex,ey)||1;let tot=null,td=-9e9;
  for(let i=0;i<12;i++)for(const d of[1.9,1.5]){const w=i*Math.PI/6,dx=Math.cos(w)*d,dy=Math.sin(w)*d,X=o.x+dx,Y=o.y+dy;if(Math.hypot(X,Y)>TAM)continue;
   let ok=true;for(const f of[.3,.55,.8,1]){const a=Math.floor(CAM.hx+o.x+dx*f),b=Math.floor(CAM.hy+o.y+dy*f);if(terr(M,a,b)||occBy(M,a,b,null)){ok=false;break}}if(!ok)continue;
   // ưu tiên lăn ngang màn hình, xa quái, không dồn mãi một phía
   let s=d+Math.abs(dx)*.5-Math.max(0,(dx*ex+dy*ey)/m)*.5-Math.hypot(X,Y)*.35+Math.random()*.25;const g=Math.hypot(ex-dx,ey-dy);if(g<1.5)s-=(1.5-g)*3;
   if(A)for(let i=0;i<VISN;i++){const p=CAM.MP[i];if(!p)continue;const q=Math.hypot((p.x-A.x)/A.s-dx,(p.y+p.h*.5-A.y-A.h*.5)/(A.s*.55)-dy);if(q<1.1)s-=(1.1-q)*2.5}
   if(s>td){td=s;tot=[dx,dy]}}return tot}
 function buoc(sc,eng,now){const dt=Math.min(80,now-tr);tr=now;const key=sc.id;if(!o||o.key!=key)o=moi(key);
  const ok=eng&&B&&B.m&&!B.dead&&!B.ko&&!DLG&&!MENU&&now-(CAM.mv||-9e9)>110,u=(now-o.t)/D;
  if(u<1&&ok){const k=muot(Math.max(0,u));o.x=o.fx+(o.tx-o.fx)*k;o.y=o.fy+(o.ty-o.fy)*k;return o}
  if(u<1)o.t=-9e9;
  if(!ok){/* bước đi: trở dần về đúng ô */const k=Math.exp(-dt/(now-(CAM.mv||-9e9)<200?70:220));o.x*=k;o.y*=k;if(Math.hypot(o.x,o.y)<.01)o.x=o.y=0;return o}
  const L=sap(now),boss=L.find(q=>q[1]==3);
  for(const[t,g]of L){const c=t-now;if(c<40||c>270)continue;const id=Math.round(t/60);if(o.cu==id)continue;
   if(now-o.t<(g==3?900:HOI))continue;if(g<3&&boss&&boss[0]-now<1500){continue}/* để dành cho chiêu lớn */
   if(g<3&&now-(CAM.cast||-9e9)<420)continue;o.cu=id;if(g<1&&Math.random()>g)continue;
   const v=cho(sc,eng);if(!v)continue;o.fx=o.x;o.fy=o.y;o.tx=o.x+v[0];o.ty=o.y+v[1];o.t=now;o.sd=v[0]<0?-1:1;o.n=(o.n||0)+1;a0=CAM.A&&{...CAM.A};
   B.dodgeFrom=now;B.dodgeUntil=Math.max(now+D,t+70);break}
  return o}
 const f0=combatFootwork;combatFootwork=function(sc,eng,now,bt){if(!bt||!XA[S.cls]||window.NETAT){o=null;return f0.apply(this,arguments)}const q=buoc(sc,eng,now);return{x:q.x,y:q.y,hop:0}};
 const lan=now=>o&&now-o.t<D?(now-o.t)/D:-1;
 // đạn quái đã bắn thì bay tới chỗ nhân vật đứng lúc trước, không bẻ theo người vừa lăn đi
 const m0=FX.mon;FX.mon=function(g,t,a,e,q){if(!q.dich&&a0&&lan(performance.now())>=0&&q.t<o.t+60)q.dich={...a0};return m0.call(this,g,t,q.dich||a,e,q)};
 // bụi pixel nơi bật đi và nơi dừng
 function bui(g,A,now){const u=lan(now);if(!o||now-o.t>D+260||!A)return;const v=(now-o.t)/300,n=(window.X2D&&X2D.n)||2;const ve=(x,y,v)=>{if(v<0||v>=1)return;g.save();g.globalAlpha*=.7*(1-v);for(let i=0;i<10;i++){const k=i%2?1:-1,r=(.06+v*(.1+i*.02))*A.h,s=n*(i%3?2:3);g.fillStyle=i%3?'#e8dcc0':'#fffbe8';g.fillRect(Math.round(x+k*r),Math.round(y-Math.sin(v*3.14)*(.03+i%4*.02)*A.h),s,s)}g.restore()};
  if(a0)ve(a0.x,a0.y+a0.h*.46,v);if(u<0||u>.8)ve(A.x,A.y+A.h*.46,(now-o.t-D*.8)/300)}
 return{lan,bui,XA,get o(){return o},get trai(){return!!o&&o.sd<0}}})();
