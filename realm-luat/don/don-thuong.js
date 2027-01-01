/* ===== đòn thường khi chữ chưa gõ xong: tự vung nhẹ, -1 HP. Không hạ gục, không tính chuỗi, không đổi luật gõ ===== */
(()=>{const NHIPX=650,NHIPG=820;let cuoi=0;
 window.DONTHUONG=()=>{const n=performance.now(),xa=isMage(S.cls)||S.cls=='archer',NHIP=xa?NHIPX:NHIPG;
  if(view!='battle'||!S.cls||!B||B.dead||B.ko||!B.m||B.ev||DLG||MENU||SHEET||WARP||PK||document.hidden)return 0;
  const m=B.m,G=B.map&&B.map.groups[B.g];if(!G||m.hp<=1||S.heroes[S.cls].hp<=0||!CAM.E||!RDY()||!canHit(G,G.n-1))return 0;
  if(n-cuoi<NHIP||n-(CAM.sw||-9e9)<NHIP||n-(CAM.atk||-9e9)<700||n-(CAM.mv||-9e9)<250||n-(CAM.cast||-9e9)<(ADUR[CAM.ck]||900)+250)return 0;
  cuoi=n;let v=(CAM.swn||0)+1;if(v%3==2)v++;CAM.swn=v;CAM.sw=n;CAM.nhe=1; // đòn gõ thật được phép cắt ngang đòn nhẹ
  const C=BMC[S.cls],co=window.DON&&DON.on(S.cls),I=co&&xa?330:IMPACT(S.cls);if(co)DON.tung(n,n+I,1);
  const fl=co?0:isMage(S.cls)?310:190;
  setTimeout(()=>{if(CAM.sw!==n||!B||B.m!==m||B.dead||m.hp<=1)return;if(!co)shoot(-1,performance.now(),(v%2?1:-1)*.2,.75,C[v%2]);
   m.hp=Math.max(1,m.hp-1);camText('-1','#fff','e',{t:performance.now()+fl});
   // cận chiến: lưỡi vũ khí quét trúng cả hai con đứng cạnh
   if(!xa)for(let i=0,k=0;i<Math.min(VISN,G.n-1)&&k<2;i++)if(CAM.MP[i]&&canHit(G,i)){CAM.HQ.push({t:performance.now()+40*k++,i,d:1})}},I);return 1};
 setInterval(()=>{try{DONTHUONG()}catch(e){}},100)})();
