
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
window.VUNG=async L=>{const R=[];for(const z of L){try{const t=performance.now();await T0('berserk',Math.min(60,(ZONES[z].lv[0]||1)+1),z);const M=B.map;for(let i=0;i<80&&!RK.frame?.three;i++)await W(100);R.push([z,CANH.key,Math.round(performance.now()-t),M.region,M.groups.filter(q=>TOWER.fieldBlocked(q.x,q.y,M)||M.g[q.y][q.x]).length,!!RK.frame?.three,CANH.tt?.memory.geometries])}catch(e){R.push([z,'LOI',e.message])}}return{R,ERR}};

// bấm chuột thật vào từng dịch vụ trong thành; che = phần hình NPC bị vật cảnh phía trước che
window.DICHVU=async(ds,en)=>{const R=[];const o=T0;await T0('mage',5,0,1);if(en){setUI('en');await W(300)}
 const CH=()=>{const r={};for(const q of CAM.rects.filter(q=>q.e.cell&&q.e.f)){const c=document.createElement('canvas');c.width=CV.width;c.height=CV.height;const g=c.getContext('2d');g.fillRect(q.x,q.y,q.w,q.h);const n=()=>{const d=g.getImageData(0,0,c.width,c.height).data;let s=0;for(let i=3;i<d.length;i+=4)s+=d[i]>99;return s},a=n();OCC.list([q.e]).filter(o=>!o.ks).forEach(o=>OCC.cut(g,o));r[VMAP[q.e.cell[1]][q.e.cell[0]]]=a?Math.round(100-n()/a*100):null}return r};
 await W(900);const che=CH();
 for(const k of ds){B=null;view='village';SHEET=0;closeWarp();while(DLG)dlgNext();V.px=18;V.py=20;CAM.hx=CAM.x=18.5;CAM.hy=CAM.y=20.5;S.heroes.mage.hp=5;render();await W(500);const [x,y]=THANH.CHO[k][0];
  const q=CAM.rects.find(q=>q.e.cell&&q.e.cell[0]==x&&q.e.cell[1]==y);let kieu='bam';const b=CV.getBoundingClientRect();
  if(q){const X=b.left+(q.x+q.w/2)*b.width/CV.width,Y=b.top+(q.y+q.h/2)*b.height/CV.height;const o={clientX:X,clientY:Y,bubbles:true};for(const t of['pointerdown','mousedown','pointerup','mouseup','click'])CV.dispatchEvent(new (t[0]=='p'?PointerEvent:MouseEvent)(t,o))}
  await W(120);if(!V.walk&&!DLG&&!SHEET&&!WARP&&view=='village'){kieu='ham';vGo(x,y)}
  let t=0;const kq=()=>DLG?'loi thoai':SHEET?'bang '+tab:WARP?'cong':view=='battle'?'ra vung '+(B&&B.z):0;while(!kq()&&t<60){await W(100);t++}
  R.push([k,kieu,kq(),k=='W'||k=='I'?'HP '+Math.round(S.heroes.mage.hp):'',V.px+','+V.py])}
 return{che,R,gieng:VSC.base.filter(e=>/well/.test(e.f||'')).length,ERR}};
