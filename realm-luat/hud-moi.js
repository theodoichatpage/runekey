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
 #app.vbat2 .bwrap .bzone{top:16px!important;padding:8px 14px!important}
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
 body #xpb span{inset:auto auto 6px 50%;transform:translateX(-50%);background:#09182ce6;color:#d9faff;padding:1px 9px;border-radius:7px;font:700 10px/13px "Segoe UI",sans-serif;white-space:nowrap;letter-spacing:.4px}
 @media(prefers-reduced-motion:reduce){body #xpb i{transition:none}}
 `;
 document.head.appendChild(style);
})();