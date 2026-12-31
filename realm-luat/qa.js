/* Trang soát tỷ lệ: ban-suoi.html?qa=1&lop=mage&cap=60&vung=11
   Dùng đúng cảnh, bóng, che khuất và cỡ vẽ của game. Chỉ thêm hình vào khung vẽ, không đụng luật; bản thử không ghi bản lưu. */
(async()=>{const q=new URLSearchParams(location.search);if(q.get('qa')!=='1')return;
 while(!window.VAOXONG)await new Promise(r=>setTimeout(r,100));
 const M=B.map,z=B.z,C=CANH.cur,H=2.016;// người cao 2,016 ô: đo khi làm bước chân
 const NPC=[['Trưởng làng','npc_truong_lang'],['Cô giáo','npc_co_giao'],['Chủ quán','npc_chu_quan'],['Thợ rèn','npc_tho_ren'],['Thương nhân','npc_thuong_nhan'],['Bà Tư','npc_ba_tu'],['Nông dân','npc_nong_dan'],['Tiên','npc_tien'],['Em bé','npc_em_be']];
 const cat=[8,14].includes(z),VP=[['Rương',()=>VAT.hinh('chest',z),VAT.CAO.chest],['Rương mở',()=>VAT.mo(z),()=>VAT.caoMo(z)],['Thùng',()=>VAT.hinh('loot',z),VAT.CAO.loot],['Giếng',()=>VAT.hinh('spring',cat?2:z),VAT.CAO.spring],['Giếng mái đất nung',()=>VAT.hinh('spring',cat?z:8),VAT.CAO.spring]];
 M.groups.forEach(g=>g.n=0);M.items.length=0;M.calm=1e15;
 // chỗ trống và phẳng nhất
 let best=null,bs=1e9;for(let y=6;y<M.H-6;y++)for(let x=13;x<M.W-13;x++){let bad=0,a=1e9,b=-1e9;for(let i=-10;i<=10&&bad<bs;i++)for(let j=-1;j<=3;j++){if(terr(M,x+i,y+j))bad+=3;if(j%2==0&&i%3==0){const h=C.height(x+i+.5,y+j+.5);a=Math.min(a,h);b=Math.max(b,h)}}
  for(const o of CANH.D.objects)if(o.z>y-1&&o.z<y+9&&Math.abs(o.x-x)<11)bad+=1.5;const s=bad+(b-a)*3;if(s<bs){bs=s;best=[x,y]}}
 const[X,Y]=best;[M.px,M.py]=best;CAM.x=CAM.hx=X+.5;CAM.y=CAM.hy=Y+.5;reveal(M);
 const cao=new Map(),tyle=(i,h)=>{if(!i||i.complete===false||!(i.naturalWidth||i.width))return null;const k=i.src||i;if(!cao.has(k)){const c=document.createElement('canvas'),w=c.width=i.naturalWidth||i.width,v=c.height=i.height||i.naturalHeight,g=c.getContext('2d');g.drawImage(i,0,0);const d=g.getImageData(0,0,w,v).data;let t=v,b=0;for(let y=0;y<v;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>60){t=Math.min(t,y);b=y;break}if(b<=t)return null;cao.set(k,(b-t+1)/v)}return h*cao.get(k)/H};
 const D=[-9.8,-7.7,-5.6,-3.5,3.3,5.1,6.9,8.6,10.2],E=[];
 NPC.forEach(([n,f],i)=>E.push({n,i:im(f+'.png'),h:VAT.NGUOI,x:X+.5+D[i],y:Y+.5,t:'npc',ph:i,cell:[-9,-9]}));
 VP.forEach(([n,f,h],i)=>E.push({n,get i(){return f()},get h(){return typeof h=='function'?h():h},x:X+.5+[-6.6,-4.3,-1.9,1.35,5.2][i],y:Y+5.2,t:'item',ph:i}));
 E.forEach(e=>e.q={boss:1,x:-9,y:-9,n:0});
 const goc=battleScene;battleScene=function(){const s=goc.apply(this,arguments);E.forEach(e=>{const r=tyle(e.i,e.h);e.r=r;e.nl=1;e.lab=e.n});s.ents=E.slice();return s};
 // nhãn đặt dưới chân, hai dòng, không che hình và không đè nhau
 const nh=document.createElement('div');document.body.append(nh);E.forEach(e=>{e.o=document.createElement('div');e.o.className='qan';nh.append(e.o)});
 setInterval(()=>{const c=$('#cam')||document.querySelector('canvas'),b=c.getBoundingClientRect(),k=b.width/(CAM.cw||c.width);E.forEach(e=>{const r=(CAM.rects||[]).find(r=>r.e===e);e.o.hidden=!r;if(!r)return;e.o.innerHTML=e.n+'<br>'+(e.r?e.r.toFixed(2):'');e.o.style.left=b.left+(r.x+r.w/2)*k+'px';e.o.style.top=b.top+(r.y+r.h)*k+7+'px'})},200);
 const css=document.createElement('style');css.textContent='.qan{position:fixed;z-index:65;transform:translateX(-50%);padding:1px 4px;background:#14202bd0;color:#ffe9b0;font-size:11px;line-height:1.15;text-align:center;white-space:nowrap;pointer-events:none}#qa{position:fixed;right:12px;bottom:12px;z-index:70;display:flex;gap:8px;align-items:center;padding:8px 10px;background:#14202be8;border:2px solid #b99456;color:#f3e6c4;font-size:13px}#qa select{font:inherit;background:#24384a;color:inherit;border:2px solid #8a6a3a;padding:4px}.bsk,.skrow,#thudo{display:none!important}';document.head.append(css);
 const e=document.createElement('div');e.id='qa';const cho=(ten,k,L,v)=>'<label>'+ten+' <select data-k="'+k+'">'+L.map(([a,b])=>'<option value="'+a+'"'+(String(a)==String(v)?' selected':'')+'>'+b+'</option>').join('')+'</select></label>';
 const bac=[1,6,16,28,45,60],cap=+q.get('cap')||60;
 e.innerHTML=cho('Lớp','lop',[['paladin','Thánh kỵ sĩ'],['berserk','Cuồng chiến'],['mage','Pháp sư'],['sage','Hiền triết'],['archer','Cung thủ']],S.cls)+cho('Bậc','cap',bac.map(v=>[v,v]),bac.filter(v=>v<=cap).pop())+cho('Vùng','vung',ZONES.map((o,i)=>[i,o.n]),z);
 e.onchange=v=>{q.set(v.target.dataset.k,v.target.value);location.search=q};document.body.append(e);
 window.QA={E,cho:best};renderBattle()})();
