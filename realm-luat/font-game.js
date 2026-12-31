/* Font chung của Runekey: XFVN Bynex (PixelFont, PixelBold), nhúng sẵn trong trang.
   Mọi kiểu chữ thêm sau, kể cả tệp HUD của Codex, đều tự đổi về font này; không cần chỉnh tay. */
(()=>{
const F='Runekey',ho=`${F}, PixelFont, monospace`,mat={PixelFont:'400',PixelBold:'700'};
for(const s of document.styleSheets){let R;try{R=s.cssRules}catch(_){continue}
 for(const r of R)if(r instanceof CSSFontFaceRule){const n=r.style.getPropertyValue('font-family').replace(/["']/g,''),src=r.style.getPropertyValue('src');
  if(mat[n]&&src){const f=new FontFace(F,src,{weight:mat[n]});document.fonts.add(f);f.load().catch(()=>{})}}}
const goc=document.createElement('style');goc.id='rk-font';
goc.textContent=`:where(html,body){font-family:${ho}}:where(button,input,select,textarea){font-family:inherit}html{font-synthesis:none}`;
document.head.prepend(goc);
const doi=R=>{for(const r of R){if(r.cssRules&&r.cssRules.length)doi(r.cssRules);const s=r.style;if(!s||r instanceof CSSFontFaceRule)continue;const f=s.getPropertyValue('font-family');
 if(f&&!/Pixel|Runekey|inherit|var\(/.test(f))s.setProperty('font-family',ho,s.getPropertyPriority('font-family'))}};
const quet=()=>{for(const s of document.styleSheets)try{doi(s.cssRules)}catch(_){}};
quet();
new MutationObserver(L=>{for(const m of L)for(const n of m.addedNodes)if(n.nodeType==1&&(n.tagName=='STYLE'||n.tagName=='LINK'||n.querySelector?.('style'))){quet();return}}).observe(document.documentElement,{childList:true,subtree:true});
window.FONTGAME={ho,quet};
})();
