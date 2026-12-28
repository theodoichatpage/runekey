function rkWardrobe(img,n){
 // Runtime starter material style; original sprite sheets, silhouettes and animation coordinates are retained.
 const m=/^(fig|walk|atk|hero)_base_(paladin|berserk|mage|sage)\.webp$/.exec(n);
 if(!m||!img.complete||!img.naturalWidth)return img;
 const cache=rkWardrobe.cache||(rkWardrobe.cache=new Map());if(cache.has(n))return cache.get(n);
 const k=m[2],c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;
 const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
 try{
   const d=ctx.getImageData(0,0,c.width,c.height),a=d.data,frames=m[1]=='walk'?4:m[1]=='atk'?9:1,fw=c.width/frames;
   // Hand-authored three-stop material palettes; shaded source luminance drives each channel.
   const mat={
    paladin:{cloth:[[9,39,45],[24,116,109],[117,227,203]],metal:[[28,48,57],[157,184,184],[255,250,231]],trim:[[67,45,30],[207,164,93],[255,247,201]]},
    berserk:{cloth:[[44,18,31],[146,42,67],[243,139,112]],metal:[[28,34,41],[112,128,138],[222,227,223]],trim:[[37,32,39],[108,94,97],[235,188,141]]},
    mage:{cloth:[[29,17,62],[99,65,181],[193,169,246]],metal:[[33,39,63],[140,165,185],[238,250,253]],trim:[[23,50,65],[86,187,193],[234,251,236]]},
    sage:{cloth:[[21,53,44],[123,170,105],[225,240,179]],metal:[[46,55,46],[163,182,155],[255,251,216]],trim:[[65,47,24],[193,159,82],[255,249,204]]}
   }[k];
   const blend=(p,t,ch)=>{const q=t<.5?0:1,f=(t-q*.5)*2;return p[q][ch]+(p[q+1][ch]-p[q][ch])*f};
   for(let i=0;i<a.length;i+=4){
     if(a[i+3]<16)continue;
     const r=a[i],g=a[i+1],b=a[i+2],v=Math.max(r,g,b),mn=Math.min(r,g,b),df=v-mn,s=v?df/v:0,l=(r*.28+g*.55+b*.17)/255;
     let h=0;if(df)h=v===r?(g-b)/df:v===g?2+(b-r)/df:4+(r-g)/df;h=(h*60+360)%360;
     let p=null,w=0,cloth=false;
     if((k=='paladin'||k=='mage')&&h>=185&&h<=267&&s>.35){p=mat.cloth;w=.98;cloth=true}
     else if(k=='sage'&&h>91&&h<179&&s>.27){p=mat.cloth;w=.98;cloth=true}
     else if(k=='berserk'&&(h<16||h>345)&&s>.43){p=mat.cloth;w=.95;cloth=true}
     else if(k=='berserk'&&h>14&&h<52&&l<.42&&s>.24){p=mat.trim;w=.82}
     else if(k!='berserk'&&h>=34&&h<=62&&s>.27){p=mat.trim;w=k=='mage'?.94:.6}
     else if(s<.27&&l>.14&&k!='sage'){p=mat.metal;w=k=='paladin'?.75:.36}
     if(!p)continue;
     let t=Math.min(1,Math.max(0,(l-.07)*1.10));if(cloth){t=Math.min(1,Math.max(0,t+.06));const px=Math.floor((i/4%c.width)%fw),py=Math.floor(i/4/c.width);
       // Fine woven diagonal detail, only in coloured cloth and never in face or silhouette.
       if(l>.23&&l<.66&&((px+2*py)%26===0||(px+2*py)%26===1))t=Math.min(1,t+.085);
     }
     for(let ch=0;ch<3;ch++)a[i+ch]=Math.round(a[i+ch]*(1-w)+blend(p,t,ch)*w);
   }
   ctx.putImageData(d,0,0);c.complete=true;c.naturalWidth=c.width;c.naturalHeight=c.height;c.src=img.src+'#rk-wardrobe-v4';cache.set(n,c);return c;
 }catch(_){return img}
}
