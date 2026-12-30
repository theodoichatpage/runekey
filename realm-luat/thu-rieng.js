
/* đếm ô sai luật, vị trí người trên vật cản, số khung hình */
window.RIENG=async(c,z,wpm,acc,T,boss,en)=>{const o=T0;if(en){window.T0_=o;T0=async(...a)=>{await o(...a);setUI('en');await W(200)}}
 let kd=0,n=0;const id=setInterval(()=>{if(view=='battle'&&B&&B.map&&B.map.region===0){n++;if(TOWER.fieldBlocked(B.map.px,B.map.py,B.map))kd++}},40);
 let fr=0;const cd=camDraw;const r=await GO2(c,Math.max(1,ZONES[z].lv[0]+1),z,wpm,acc,T,boss);clearInterval(id);T0=o;return{...r,ket:kd,mau:n,region:B&&B.map&&B.map.region,g:B&&B.map&&B.map.groups.map(q=>q.n).join(),ERR}};
// boss ở Tháp canh rất xa điểm vào: đặt người trên đường gần boss rồi đi bộ tới
window.BOSSR=async(c,lv,wpm,T)=>{await T0(c,lv,3);const M=B.map,q=M.groups.find(q=>q.boss);M.groups.forEach(o=>{if(!o.boss)o.n=0});
 const p=M.road.filter(([x,y])=>{const d=Math.abs(x-q.x)+Math.abs(y-q.y);return d>5&&d<8&&!blocked(x,y)})[0];M.px=p[0];M.py=p[1];CAM.hx=CAM.x=p[0]+.5;CAM.hy=CAM.y=p[1]+.5;reveal(M);await W(600);
 const w=WATCH(),st=[p+'',q.x+','+q.y];for(let i=0;i<120&&!B.m;i++){if(!B.walk)goTo(q.x,q.y);await W(80);while(DLG)dlgNext()}
 const vao=!!B.m,t0=performance.now(),mx=B.m&&B.m.max;let k=0,hp=100;const ms=12000/wpm;while(vao&&B.m&&!B.ko&&performance.now()-t0<T){while(DLG)dlgNext();const n=B.T&&!B.T.done&&tyNext(B.T);if(n&&n.k){document.body.dispatchEvent(new KeyboardEvent('keydown',{key:n.k,code:n.k==' '?'Space':'Key'+n.k.toUpperCase(),bubbles:true,cancelable:true}));k++}hp=Math.min(hp,S.heroes[c].hp/hs(c).maxhp*100);await W(ms)}
 return{st,vao,phim:k,giay:Math.round((performance.now()-t0)/1000),boss_con:B.m?Math.round(B.m.hp/mx*100):0,thap:Math.round(hp),ko:!!B.ko,...w(),ERR}};

// mở lần lượt từng vùng: thời gian dựng, lỗi, số ô quái nằm trong vật cản
window.VUNG=async L=>{const R=[];for(const z of L){try{const t=performance.now();await T0('berserk',Math.min(60,(ZONES[z].lv[0]||1)+1),z);const M=B.map;R.push([z,CANH.key,Math.round(performance.now()-t),M.region,M.groups.filter(q=>TOWER.fieldBlocked(q.x,q.y,M)||M.g[q.y][q.x]).length,!!RK.frame?.three,CANH.tt.memory.geometries])}catch(e){R.push([z,'LOI',e.message])}}return{R,ERR}};
