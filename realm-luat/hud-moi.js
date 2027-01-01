// RuneKey • HUD layer. Reads the native xpBar width, no game-state callbacks.
(()=>{
 if(document.getElementById('rk-winter-hud'))return;
 const style=document.createElement('style');
 style.id='rk-winter-hud';
 style.textContent=`
 #app.vbat2 .bwrap :is(.vhud,.bzone,.bfight,.skbar),body #thudo button.m{
  color:#fff6df!important;background:linear-gradient(158deg,#162e46f7,#091629f2)!important;
  border:1px solid #ebca86!important;border-radius:9px!important;
  box-shadow:0 0 0 2px #091321bc,0 4px 10px #06102340,inset 0 0 0 3px #708dba15!important;
 }
 #app.vbat2 .bwrap .vhud{top:16px!important;left:16px!important;padding:7px 12px 9px 8px!important}
 #app.vbat2 .vhud .vhp{border-radius:50%;box-shadow:0 0 0 2px #e7c582;background:#0d1828;overflow:hidden}
 #app.vbat2 .vhud .hb{height:13px!important;border-radius:5px!important}
 #app.vbat2 .vhud #bmp{background:linear-gradient(90deg,#2563cc,#39bcf8)!important}
 #app.vbat2 .bwrap .bzone{padding:5px 16px 6px!important;font:600 12px/1.32 Runekey, PixelFont, monospace!important;color:#dce9fa!important}
 @media(min-width:1010px){#app.vbat2 .bwrap .bzone{top:16px!important;text-align:center}
 #app.vbat2 .bwrap .bzone b{display:block;font:700 17px/1.35 Runekey, PixelFont, monospace;color:#ffe6b3;letter-spacing:.3px}
 #app.vbat2 .bwrap .bzone b:before,#app.vbat2 .bwrap .bzone b:after{content:"◆";color:#72e4ff;font-size:9px;vertical-align:middle;margin:0 11px}}
 #rk-form-title{position:fixed;z-index:28;top:clamp(99px,17vh,172px);left:50%;transform:translateX(-50%);padding:6px 14px;border:1px solid #ffdb90;border-radius:8px;background:#0d1934ed;color:#ffe39b;font:700 clamp(14px,1.5vw,22px)/1.25 Runekey, PixelFont, monospace;text-align:center;pointer-events:none;max-width:82vw;width:max-content;box-shadow:0 2px 8px #09152866}
 @media(max-width:760px){#rk-form-title{top:16px;max-width:38vw;box-sizing:border-box;padding:4px;font-size:12px}}
 @media(max-width:540px){#rk-form-title{top:80px;left:auto;right:8px;transform:none}}
 #app.vbat2 .bzone b{color:#fff3cd;font-size:1.12em}
 #app.vbat2 .bwrap #mm{border:2px solid #efcf91!important;border-radius:9px!important;box-shadow:0 0 0 2px #0c1829,0 3px 8px #09162640!important}
 #app.vbat2 .bwrap #bf{bottom:32px!important;padding:10px 14px 8px!important;box-sizing:border-box}
 #app.vbat2 .bwrap #bf #word .ok{color:#90ed98!important}
 #app.vbat2 .bwrap #bf #word .cur{color:#162136!important;background:#ffcf70!important;box-shadow:inset 0 1px 1px #fff1ac,0 0 8px #fdba4a4a!important}
 #app.vbat2 .bwrap #bf #word .rest{color:#fff5dc!important;text-shadow:0 2px #091323!important}
 #app.vbat2 .bwrap #bf #hint{color:#c5d8e6!important}
 #app.vbat2 .bwrap .skbar{bottom:32px!important;right:14px!important;padding:6px 8px 8px}
 #app.vbat2 .skbar .skc{color:#cee0ec;text-align:center}
 #app.vbat2 .skbar .skrow{gap:clamp(5px,.7vw,11px)!important}
 #app.vbat2 .skbar .skrow .skbt{width:clamp(36px,4vw,54px);height:clamp(36px,4vw,54px);margin:0;border-color:#f8d78e!important}
 @media(min-width:1001px){
 body:has(#app.vbat2) #thudo:not(.mo){top:auto!important;left:16px!important;bottom:32px!important;transform:none!important}
 body:has(#app.vbat2 #kbw.kbl) #thudo:not(.mo){bottom:180px!important}
 #thudo button.m{padding:8px 14px!important}
 }
 @media(max-width:760px){#app.vbat2 .bwrap #bf{bottom:128px!important;padding:6px!important}
 #app.vbat2 .bwrap .skbar{bottom:29px!important}}
 body #xpb{height:4px;bottom:0;background:#0d1929;border:0;box-shadow:0 -1px 0 #0b1522,0 -2px 4px #0a142a33}
 body #xpb i{background:linear-gradient(90deg,#298cc9,#5be7ff 80%,#bafffa);transition:width .32s ease-out;max-width:100%}
 body #xpb i::after{content:"";position:absolute;right:-3px;top:-2px;width:8px;height:8px;border-radius:50%;background:#fffde3;box-shadow:0 0 3px 1px #fff,0 0 8px 3px #41eaff,0 0 18px 5px #15aaff;z-index:2}
 body #xpb i[style*="width: 0%"]::after{display:none}
 body #xpb span{inset:auto auto 6px 50%;transform:translateX(-50%);background:#09182ce6;color:#d9faff;padding:1px 9px;border-radius:7px;font:700 10px/13px Runekey, PixelFont, monospace;white-space:nowrap;letter-spacing:.4px}
 @media(prefers-reduced-motion:reduce){body #xpb i{transition:none}}
 `;
 document.head.appendChild(style);
 // Preserve other floating combat labels and isolate the form announcement from the sprite.
 if(typeof camText==='function'){
  const original=camText;
  camText=function(s,c,on,o){
   if(on!=='a'||!o?.big||typeof s!=='string'||!s.startsWith('Thăng bậc: '))return original.apply(this,arguments);
   document.getElementById('rk-form-title')?.remove();
   const label=document.createElement('div');
   label.id='rk-form-title';label.setAttribute('role','status');
   label.textContent=typeof tr_==='function'?tr_(s):s;
   document.body.appendChild(label);
   setTimeout(()=>label.remove(),o.d||2600);
  };
 }
})();
// Bố cục tập gõ trong các bài học phím. Dùng lại chữ và bàn phím của trận.
(()=>{
 if(typeof renderBattle!=='function'||typeof upd!=='function'||document.getElementById('rk-practice-style'))return
 const style=document.createElement('style')
 style.id='rk-practice-style'
 style.textContent=`
 #rk-practice{
  position:absolute;z-index:35;bottom:18px;left:50%;transform:translateX(-50%);
  box-sizing:border-box;width:min(850px,calc(100% - 24px));padding:12px 16px;
  display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.08fr);gap:18px;
  color:#fff0d2;background:linear-gradient(145deg,#18343c,#0d222b);
  border:2px solid #e8c481;border-radius:19px;
  box-shadow:0 5px 18px #07182088,inset 0 0 0 3px #52736f66;
  font:500 16px/1.3 Runekey, PixelFont, monospace;
 }
 #rk-practice:not(.has-kb){width:min(420px,calc(100% - 24px));grid-template-columns:minmax(0,1fr)}
 #app.vbat2 #rk-practice #bf{
  position:static!important;inset:auto!important;transform:none!important;
  width:auto!important;max-width:none!important;min-width:0!important;height:auto!important;
  min-height:0!important;margin:0!important;padding:0!important;overflow:visible!important;
  display:flex!important;flex-direction:column;justify-content:center;gap:5px;
  background:none!important;border:0!important;box-shadow:none!important;
 }
 #rk-practice-guide{display:flex;flex-direction:column;gap:3px;text-align:left}
 #rk-practice-guide small{color:#69dfc2;font:700 13px/1.2 Runekey, PixelFont, monospace;letter-spacing:.08em}
 #rk-practice-guide strong{color:#fff0d2;font:700 clamp(18px,1.7vw,24px)/1.18 Runekey, PixelFont, monospace}
 #rk-practice-guide span{color:#b5d2cc;font:500 15px/1.3 Runekey, PixelFont, monospace}
 #rk-practice .bmon,#rk-practice #cbo{display:none!important}
 #rk-practice .bword{padding:0!important;margin:0!important;width:100%!important;min-width:0!important;text-align:left!important}
 #app.vbat2 #rk-practice #word{
  display:block!important;box-sizing:border-box;width:100%!important;max-width:100%!important;
  margin:4px 0!important;padding:8px 10px!important;border:1px solid #476b68!important;
  border-radius:9px!important;background:#0a1c23!important;text-align:center!important;
  font:700 clamp(25px,2.5vw,38px)/1.35 Runekey, PixelFont, monospace!important;
  letter-spacing:.15em!important;text-transform:uppercase;white-space:normal!important;
 }
 #app.vbat2 #rk-practice #word .cur{background:#ffd78a!important;color:#193039!important;border-radius:5px!important}
 #app.vbat2 #rk-practice #word .ok{color:#8be6b5!important}
 #app.vbat2 #rk-practice #word .rest{color:#a5bcb7!important}
 #app.vbat2 #rk-practice #hint{color:#e8c481!important;font:600 16px/1.35 Runekey, PixelFont, monospace!important;text-align:left!important}
 #app.vbat2 #rk-practice #kbw{
  position:static!important;inset:auto!important;transform:none!important;display:block!important;
  width:auto!important;min-width:0!important;height:auto!important;margin:0!important;
  padding:0 0 0 16px!important;border:0!important;border-left:1px solid #52736f!important;
  border-radius:0!important;background:none!important;box-shadow:none!important;box-sizing:border-box;
 }
 #rk-practice #kbw:before{
  content:attr(data-title);display:block;margin:0 0 7px;color:#b5d2cc;
  font:700 13px/1.2 Runekey, PixelFont, monospace;letter-spacing:.05em;
 }
 #rk-practice #kbw[hidden]{display:none!important}
 #rk-practice #kbw:after{
  content:attr(data-note);display:block;margin-top:6px;color:#69dfc2;
  font:600 13px/1.2 Runekey, PixelFont, monospace;
 }
 #app.vbat2 #rk-practice .kb{zoom:1!important;transform:none!important;margin:0!important;width:100%!important}
 #app.vbat2 #rk-practice .kb>div{display:flex!important;gap:3px!important;margin:0!important;padding:0!important;justify-content:flex-start!important}
 #app.vbat2 #rk-practice .kb{display:block!important;max-width:none!important}
 #app.vbat2 #rk-practice .kb>div{width:100%!important;box-sizing:border-box!important}
 #rk-practice-guide{width:100%;align-self:stretch}
 #app.vbat2 #rk-practice .kb>div:nth-child(2){padding-left:2%!important}
 #app.vbat2 #rk-practice .kb>div:nth-child(3){padding-left:4%!important}
 #app.vbat2 #rk-practice .kb .k{
  flex:1 1 0;box-sizing:border-box;min-width:0!important;width:auto!important;
  height:clamp(23px,2.5vw,34px)!important;margin:2px 0!important;padding:0!important;
  display:grid!important;place-items:center;border:1px solid #43636a!important;
  border-radius:5px!important;background:#24434b!important;color:#fff0d2!important;
  opacity:1!important;text-shadow:none!important;font:700 clamp(10px,1.15vw,17px)/1 Runekey, PixelFont, monospace!important;
 }
 #app.vbat2 #rk-practice .kb .k.bump{border:2px solid #69dfc2!important;box-shadow:inset 0 -3px #69dfc2!important}
 #app.vbat2 #rk-practice .kb .k.on{background:#ffd78a!important;color:#193039!important;border-color:#ffd78a!important}
 #app.vbat2 #rk-practice .kb .k.sp{flex:1!important;height:24px!important}
 #app.vbat2 .bwrap:has(#rk-practice) .skbar{display:none!important}
 @media(max-width:700px){
  #rk-practice.has-kb{width:min(430px,calc(100% - 16px));grid-template-columns:minmax(0,1fr);gap:8px;bottom:8px;padding:9px 12px}
  #app.vbat2 #rk-practice #kbw{border-left:0!important;border-top:1px solid #52736f!important;padding:6px 0 0!important}
  #rk-practice #kbw:after{display:none}
  #rk-practice-guide span{font-size:13px}
 }
 @media(max-height:540px) and (min-width:701px){
  #rk-practice{bottom:6px;padding:7px 12px;gap:10px}
  #app.vbat2 #rk-practice .kb .k{height:23px!important}
 }
 `
 document.head.appendChild(style)
 const vi=['Đặt tay trên F và J','Đặt ngón giữa lên D và K','Đặt ngón áp út lên S và L','Đặt ngón út lên A','Tập G, H và phím cách','Tập hàng phím trên','Tập hàng phím dưới']
 const en=['Place index fingers on F and J','Place middle fingers on D and K','Place ring fingers on S and L','Place left pinky on A','Practice G, H and Space','Practice the top row','Practice the bottom row']
 function sync(){
  const wrap=document.querySelector('#app.vbat2 .bwrap')
  if(typeof B==='undefined'||!B||typeof view==='undefined'||view!=='battle'||!B.m||ZONES[B.z]?.mode!=='keys'){
   const panel=wrap?.querySelector('#rk-practice')
   if(panel){
    const fight=panel.querySelector('#bf'),keys=panel.querySelector('#kbw')
    fight?.querySelector('#rk-practice-guide')?.remove()
    if(keys){keys.hidden=false;keys.style.removeProperty('display')}
    if(fight)wrap.insertBefore(fight,panel)
    if(keys)wrap.insertBefore(keys,panel)
    panel.remove()
   }
   return
  }
  const fight=wrap?.querySelector('#bf'),keys=wrap?.querySelector('#kbw')
  if(!wrap||!fight||!keys)return
  let panel=wrap.querySelector('#rk-practice')
  if(!panel){
   panel=document.createElement('section');panel.id='rk-practice'
   wrap.appendChild(panel)
  }
  if(fight.parentNode!==panel)panel.appendChild(fight)
  if(keys.parentNode!==panel)panel.appendChild(keys)
  let guide=fight.querySelector('#rk-practice-guide')
  if(!guide){
   guide=document.createElement('div');guide.id='rk-practice-guide'
   guide.append(document.createElement('small'),document.createElement('strong'),document.createElement('span'))
   fight.insertBefore(guide,fight.firstChild)
  }
  const english=UI==='en',hasKeys=!!keys.querySelector('.kb')
  const labels=english?['TYPING PRACTICE',en[B.z]||'Practice the keys','Type the highlighted keys.']:
   ['TẬP GÕ',vi[B.z]||'Tập các phím','Gõ lần lượt các phím sáng lên.']
  for(let i=0;i<3;i++)if(guide.children[i].textContent!==labels[i])guide.children[i].textContent=labels[i]
  panel.classList.toggle('has-kb',hasKeys)
  keys.hidden=!hasKeys
  keys.style.display=hasKeys?'':'none'
  keys.dataset.title=english?'KEYBOARD GUIDE':'BÀN PHÍM GỢI Ý'
  keys.dataset.note=english?'F / J · Index finger home keys':'F / J · Vị trí đặt hai ngón trỏ'
 }
 const originalUpdate=upd,originalRender=renderBattle
 upd=function(){const result=originalUpdate.apply(this,arguments);sync();return result}
 renderBattle=function(){const result=originalRender.apply(this,arguments);sync();return result}
 sync()
})()
