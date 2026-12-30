/* Bản thử: nhân vật Lv60 đủ đồ, mở mọi vùng, đổi vùng bằng travel(z). z=-1 là thành. Không dùng chung bản lưu. */
window.travel=async(z,lop)=>{const cho=ms=>new Promise(r=>setTimeout(r,ms)),c=lop||window.LOP||new URLSearchParams(location.search).get('lop')||'paladin';window.LOP=c;
 S=fresh();S.id='thu-'+c;S.cls=c;S.name='Thử';titleDone=true;ORDER=[c];const h=S.heroes[c];h.lv=+(window.CAP||new URLSearchParams(location.search).get('cap')||60);SK[c].forEach(q=>h.sk[q[0]]=3);S.unlocked=ZONES.length;for(let i=0;i<ZONES.length;i++){S.beaten.push(i);S.seen.push(i)}S.advQ=0;
 for(const s of Object.keys(SLOTS))h.eq[s]=mk(s,ztier(Math.max(0,Math.min(13,z<0?13:z))),3);h.hp=hs(c).maxhp;B=null;
 if(z<0){V.px=18;V.py=38;V.dir='u';view='village';render()}else pickZone(z);await cho(300);for(let i=0;i<30&&DLG;i++)dlgNext()};
window.VUNG_THU=ZONES.map(z=>String(z.n).replace(/<[^>]+>/g,''));
addEventListener('load',()=>setTimeout(()=>travel(+(new URLSearchParams(location.search).get('z')??-1)),200));
