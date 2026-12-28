/* RuneKey City of Aster — original Codex pixel artwork. No external images. */
(()=>{
'use strict';
const cache=new Map(), C={ink:'#293544',shadow:'#46576a',stone:'#b9c7c4',lit:'#e8e9dc',gold:'#d5a85d',white:'#fff4cf'};
function canvas(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;const p=(col,a,b,w=1,h=1)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};const poly=(col,pts)=>{x.fillStyle=col;let lo=Math.min(...pts.map(a=>a[1])),hi=Math.max(...pts.map(a=>a[1]));for(let y=lo;y<hi;y++){const z=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){let a=pts[j],b=pts[i];if((a[1]<=y+.5&&b[1]>y+.5)||(b[1]<=y+.5&&a[1]>y+.5))z.push(a[0]+(y+.5-a[1])*(b[0]-a[0])/(b[1]-a[1]))}z.sort((a,b)=>a-b);for(let i=0;i+1<z.length;i+=2)x.fillRect(Math.ceil(z[i]-.5),y,Math.max(0,Math.ceil(z[i+1]-.5)-Math.ceil(z[i]-.5)),1)}};fn(p,poly,x);Object.defineProperties(c,{naturalWidth:{value:w},naturalHeight:{value:h},complete:{value:true},src:{value:'rk8:'+cache.size}});return c}
const pal={
 paladin:['#263c5c','#356c91','#6caac1','#dce9e6','#c8a15a','#fff1bc','#d9cbb0'],
 berserk:['#4b343d','#854a43','#bc7656','#a5b4b6','#d49b5d','#ffdfab','#372e32'],
 mage:['#393657','#675a9a','#978bd1','#e1d9ff','#a8a5d9','#a4f0ec','#d7c8d3'],
 sage:['#244e50','#327c72','#68b5a0','#c7e2c9','#d8bd75','#e6ffcf','#e4dcc8'],
 citizen:['#4e4c68','#8a7898','#b7a4bd','#e6d8c4','#a99268','#f5e2b5','#523a32'],
 merchant:['#674c3d','#9c7355','#d3ab70','#e8d2a9','#d2b675','#fff1c5','#45362e']
};
function hero(k,mode='idle',f=0,rank=0,gear=0){let key=[k,mode,f,rank,gear].join('/');if(cache.has(key))return cache.get(key);let [dark,base,mid,metal,gold,glow,hair]=pal[k]||pal.paladin;const robe=k==='mage'||k==='sage'||k==='citizen'||k==='merchant',heavy=k==='berserk',npc=k==='citizen'||k==='merchant',walk=mode==='walk',cast=mode==='cast',atk=mode==='attack',bob=walk&&f%2?1:0,step=walk?[0,3,0,-3][f%4]:0,lean=atk?[0,-2,3,1][f%4]:0,skin='#d7a27f',light='#f1c9a3',sh='#a86f61',ed='#263644';let c=canvas(96,100,(r,P)=>{let dy=bob,dx=lean;const q=(a,x,y,w,h)=>r(a,x+dx,y+dy,w,h),v=(a,pts)=>P(a,pts.map(([x,y])=>[x+dx,y+dy]));
 // trailing cloth, hem and embroidery: strong readable silhouette
 v(ed,[[34,32],[24,39],[19-step,71],[16-step,85],[34,83],[48,86],[61,77],[58,39]]);
 v(dark,[[35,34],[26,42],[22-step,72],[19-step,82],[34,79],[48,83],[58,76],[55,42]]);
 v(base,[[32,40],[28,48],[25-step,73],[22-step,79],[31,77],[35,60],[40,42]]);
 v(mid,[[30,51],[28,73],[25-step,77],[28-step,77],[31,65],[34,48]]);
 q(gold,24-step,78,8,2);q(gold,42,80,7,2);
 // articulated boots; anchoring never moves
 const l=step,rr=-step;P(ed,[[35,65],[44,65],[43+l,89],[48+l,94],[33+l,94],[32+l,90]]);P(dark,[[37,67],[42,68],[41+l,88],[45+l,91],[35+l,92]]);r(mid,36+l,85,4,4);
 P(ed,[[49,65],[58,64],[60+rr,87],[65+rr,94],[49+rr,94],[47+rr,90]]);P(dark,[[51,66],[56,66],[58+rr,88],[62+rr,91],[51+rr,91]]);r(metal,53+rr,84,4,3);
 // torso and layered armor
 v(ed,[[34,32],[44,29],[53,30],[62,35],[63,48],[56,59],[59,72],[49,77],[35,73],[31,57],[30,45]]);
 v(base,[[35,34],[44,32],[55,33],[60,37],[59,50],[54,58],[56,70],[49,74],[37,71],[34,56]]);
 if(robe){v(mid,[[39,37],[45,33],[48,55],[43,69],[38,72],[37,54]]);v(dark,[[50,52],[56,58],[54,69],[49,73],[46,66]]);q(gold,43,44,2,28);q(glow,46,36,3,3);q(gold,38,70,14,2)}
 else{v(metal,[[37,35],[44,33],[55,34],[58,39],[54,49],[47,53],[39,49],[34,43]]);v(mid,[[37,38],[44,36],[46,46],[43,49],[37,45]]);v('#7e929e',[[49,47],[56,39],[55,47],[47,52]]);q(glow,46,39,4,4);q(gold,47,43,2,7);v(dark,[[37,57],[54,56],[56,67],[50,72],[46,63],[41,72],[36,68]]);q(metal,40,60,4,7);q(metal,50,59,4,8)}
 q(ed,35,53,22,5);q(gold,36,53,20,2);q(glow,45,54,5,3);q(dark,46,55,3,1);
 // neck and face, hair is an intentional class signature
 q(sh,42,27,10,8);q(light,43,27,7,6);v(ed,[[39,10],[47,7],[55,9],[60,15],[59,26],[54,32],[43,32],[37,25],[36,17]]);
 v(hair,[[39,10],[47,8],[55,11],[58,16],[56,21],[39,23],[37,17]]);
 v(skin,[[41,16],[54,15],[57,20],[56,26],[52,30],[44,29],[40,25]]);
 q(light,43,17,10,4);q(light,52,21,4,4);q(sh,45,27,8,2);q(ed,43,22,3,2);q(ed,52,22,3,2);q(glow,44,22);q(glow,53,22);q(sh,48,25,2,1);
 v(hair,[[38,13],[42,9],[51,8],[56,12],[54,16],[47,15],[43,20],[39,23]]);
 if(heavy){q('#735347',43,28,10,3);q(hair,37,12,4,13);q(gold,38,14,2,4)}
 if(k==='paladin'){q(metal,38,10,17,3);q(gold,45,8,6,3);q(glow,47,9,2,2);q(hair,37,20,3,9)}
 if(k==='mage'){v(dark,[[36,16],[31,15],[40,10],[46,1],[54,7],[57,12],[63,15],[58,17]]);v(mid,[[40,12],[46,3],[52,8],[53,12]]);q(gold,37,14,21,2);q(glow,46,12,4,3)}
 if(k==='sage'){v(hair,[[39,11],[36,16],[36,30],[33,39],[41,35],[43,21]]);q(gold,39,12,17,2);q(glow,47,11,4,3);q(hair,55,18,4,15)}
 // left arm and small accessory, separated from body
 v(ed,[[33,33],[27,37],[25,47],[29,58],[35,60],[38,53],[33,46],[39,38]]);
 v(robe?mid:metal,[[33,35],[29,38],[27,46],[30,54],[34,56],[35,52],[31,44],[37,38]]);q(gold,29,49,5,2);q(skin,30,54,5,5);
 if(k==='paladin'){v(ed,[[23,47],[32,43],[40,47],[39,62],[32,69],[24,62]]);v(dark,[[25,48],[32,45],[38,49],[37,61],[32,66],[26,61]]);v(mid,[[27,49],[32,47],[35,49],[34,60],[31,63],[27,59]]);q(gold,31,47,2,15);q(gold,27,53,10,2);q(glow,31,53,2,2)}
 else{q(gold,28,55,5,7);q(dark,24,57,6,8);q(gold,25,57,5,2)}
 // weapon arm, compact fine weapon, changes angle on strike and cast
 let hx=60,hy=51;if(atk){hx=[61,57,68,63][f%4];hy=[51,36,48,53][f%4]}if(cast){hx=65;hy=39}
 v(ed,[[57,33],[64,36],[66,45],[hx+5,hy+3],[hx-1,hy+7],[56,49],[54,39]]);
 v(robe?mid:metal,[[58,35],[62,38],[63,45],[hx+2,hy+3],[hx,hy+5],[57,48],[56,39]]);q(gold,hx-2,hy-2,5,2);q(skin,hx-2,hy,5,5);
 if(!npc){if(robe){let tx=hx+4,ty=hy-31;v(ed,[[hx-1,hy+24],[hx+2,hy+26],[tx+2,ty+6],[tx,ty+4]]);v(gold,[[hx,hy+24],[hx+1,hy+24],[tx+1,ty+6],[tx,ty+6]]);v(ed,[[tx,ty-8],[tx+8,ty],[tx,ty+8],[tx-8,ty]]);v(mid,[[tx,ty-6],[tx+6,ty],[tx,ty+6],[tx-6,ty]]);v(glow,[[tx,ty-4],[tx+3,ty],[tx,ty+4],[tx-3,ty]]);q(metal,tx-7,ty+7,14,2)}
 else{let ax=atk&&f===2?23:atk&&f===1?-8:7,ay=atk&&f===2?-3:-29;let tx=hx+ax,ty=hy+ay;v(ed,[[hx-3,hy+8],[hx+2,hy+9],[hx+4,hy-3],[tx+3,ty+2],[tx,ty-3],[tx-4,ty+1],[hx-2,hy-3]]);v(metal,[[hx,hy-3],[tx,ty-2],[tx+1,ty+1],[hx+2,hy-3]]);v(glow,[[hx,hy-4],[tx,ty-2],[tx,ty],[hx+1,hy-3]]);q(gold,hx-5,hy-4,11,2);q(dark,hx-1,hy+4,3,5);if(heavy){v(ed,[[tx-6,ty-4],[tx+7,ty-7],[tx+10,ty+6],[tx+2,ty+10],[tx-5,ty+3]]);v(metal,[[tx-3,ty-3],[tx+6,ty-5],[tx+8,ty+4],[tx+2,ty+7],[tx-3,ty+2]]);q(gold,tx-2,ty-2,5,2)}}}
 if(rank>0){q(glow,42,38,2,2);q(gold,36,60,2,3);q(gold,55,58,2,3);if(rank>2){q(glow,33,37,2,2);q(glow,61,39,2,2);q(gold,37,11,2,2)}}if(gear>0){q(glow,43,54,1,1);q(metal,37,88,3,1)}
 });cache.set(key,c);return c}
function building(type){const key='b'+type;if(cache.has(key))return cache.get(key);
 const gate=type==='gate',roof={hall:['#344f70','#447a96','#77aeb9'],inn:['#624c6c','#97749b','#c8a1ac'],forge:['#764c45','#ad7159','#d49f78'],armory:['#315c62','#4e8c85','#87b8a3'],gate:['#335574','#4c83a1','#82afc0']}[type]||['#344f70','#447a96','#77aeb9'];
 const c=canvas(gate?224:208,gate?180:160,(r,P)=>{const w=gate?224:208,base=gate?173:154,stone='#c6d1c9',shade='#94a7a9',light='#ebeadc',edge='#53687a',dark='#445565';const [rd,rm,rl]=roof;
 function wall(a,b,ww,hh){r(dark,a-1,b,ww+2,hh+1);r(stone,a,b,ww,hh);r(light,a,b,ww,3);for(let y=b+7;y<b+hh-2;y+=9){r(shade,a,y,ww,1);for(let x=a+((y-b)%18<9?9:18);x<a+ww-1;x+=19)r(shade,x,y,1,8)}r(shade,a+ww-5,b,5,hh);r(light,a+2,b+4,3,hh-6)}
 function spire(x,y,ww,hh){P(edge,[[x-ww/2-2,y+hh],[x,y-4],[x+ww/2+2,y+hh]]);P(rd,[[x-ww/2,y+hh-1],[x,y],[x+ww/2,y+hh-1]]);P(rm,[[x-ww/2+2,y+hh-2],[x,y],[x+3,y+hh-2]]);P(rl,[[x-ww/2+4,y+hh-3],[x,y+4],[x-2,y+hh-3]]);r(C.gold,x-1,y-7,3,8);r(C.white,x-3,y-5,7,2);for(let yy=y+12;yy<y+hh;yy+=7){let h=(yy-y)/hh*ww/2;r(rd,x-h,yy,2*h,1)}}
 function win(a,b,ww=13,hh=23){P(edge,[[a,b+5],[a+ww/2,b],[a+ww,b+5],[a+ww,b+hh],[a,b+hh]]);P('#31566e',[[a+2,b+6],[a+ww/2,b+2],[a+ww-2,b+6],[a+ww-2,b+hh-2],[a+2,b+hh-2]]);r('#93c9d6',a+3,b+7,3,hh-10);r(C.gold,a+ww/2,b+4,1,hh-5);r(C.gold,a+2,b+hh/2,ww-4,1);r(light,a-2,b+hh,ww+4,3)}
 function tower(x,y,ww,hh){wall(x,y,ww,hh);r(edge,x-2,y+hh-6,ww+4,4);r(light,x-3,y+hh-9,ww+6,3);win(x+ww/2-6,y+10,12,22);spire(x+ww/2,y-43,ww+14,46)}
 if(gate){wall(22,66,180,98);tower(10,56,43,110);tower(171,56,43,110);wall(55,43,114,121);spire(112,5,126,42);for(let i=0;i<7;i++){r(light,58+i*16,48,8,8)}P(dark,[[83,160],[83,102],[96,85],[112,79],[128,85],[141,102],[141,160]]);P('#52616a',[[89,160],[89,104],[100,91],[112,85],[124,91],[135,104],[135,160]]);P('#233d4e',[[94,160],[94,106],[105,95],[112,91],[119,95],[130,106],[130,160]]);win(64,64,13,22);win(147,64,13,22);r(C.gold,108,52,8,18);r('#94d4dd',110,53,4,13);for(let i=0;i<3;i++)r(shade,61-i*4,164+i*3,102+i*8,3)}
 else{wall(23,66,160,78);P(edge,[[10,67],[53,25],[157,25],[198,67]]);P(rd,[[14,64],[55,28],[155,28],[193,64]]);P(rm,[[18,62],[56,30],[155,30],[183,62]]);P(rl,[[20,61],[56,30],[78,30],[48,61]]);for(let y=36;y<64;y+=6){const q=(y-30)*1.13;r(rd,54-q,y,101+2*q,1);for(let x=60-(y-30);x<155+(y-30);x+=14)r(rd,x,y+1,1,4)}r(edge,10,65,187,5);r(light,19,70,170,3);tower(24,47,32,97);tower(152,47,32,97);wall(65,50,78,95);P(edge,[[61,52],[104,15],[147,52]]);P(rm,[[65,50],[104,19],[143,50]]);P(rl,[[68,48],[104,19],[97,48]]);r(C.gold,102,11,4,10);r(light,63,53,82,3);win(73,64,15,28);win(120,64,15,28);P(edge,[[91,143],[91,115],[104,102],[117,115],[117,143]]);P('#52616a',[[94,143],[94,116],[104,106],[114,116],[114,143]]);r(C.gold,105,126,2,3);r(light,88,143,32,3);r(shade,82,146,44,3);r(light,78,149,52,3);r(shade,16,145,176,2);r(C.gold,100,57,8,8);r(glowSafe(),102,59,4,4)}
 // banners and stone trim
 for(let x of gate?[73,143]:[61,138]){r(dark,x-2,80,12,2);P(rd,[[x,82],[x+8,82],[x+8,105],[x+4,110],[x,105]]);r(rl,x+1,83,1,20);r(C.gold,x+3,89,2,9);r(C.gold,x+1,93,6,2)}
 function glowSafe(){return '#d6f4ea'}
 });cache.set(key,c);return c}
function tile(n){let key='t'+n;if(cache.has(key))return cache.get(key);let seed=26311;const R=()=>((seed=seed*16807%2147483647)/2147483647);const c=canvas(96,96,(r,P)=>{if(n==='grass'){r('#94b477',0,0,96,96);for(let i=0;i<160;i++){let a=Math.floor(R()*96),b=Math.floor(R()*96),h=2+Math.floor(R()*4),col=i%3?'#99bb7e':'#88a871';for(let y=0;y<h;y++)for(let x=0;x<2;x++)r(col,(a+x)%96,(b+y)%96)}for(let i=0;i<20;i++){let a=Math.floor(R()*96),b=Math.floor(R()*96);r('#789965',a,b,1,2);r('#c3ce95',(a+1)%96,(b+95)%96)}}
 else{r('#8c9994',0,0,96,96);for(let y=-12;y<96;y+=12)for(let x=-24;x<96;x+=24){let a=x+(Math.floor((y+12)/12)%2)*12,b=y,col=['#c4c8bb','#d1d0c2','#b6c0b6','#c5c2b1'][Math.floor(R()*4)];for(let xx of [a,a+96]){P(col,[[xx+2,b+1],[xx+22,b+1],[xx+23,b+3],[xx+22,b+10],[xx+2,b+10],[xx+1,b+8],[xx+1,b+3]]);r('#e3dfce',xx+3,b+2,18,1);r('#a4b1a6',xx+3,b+9,18,1)}}}});cache.set(key,c);return c}
function plaza(c,TP,PAD){const x=c.getContext('2d'),X=v=>(v+PAD)*TP;const old=x.globalAlpha;x.save();x.fillStyle=x.createPattern(tile('cobble'),'repeat');x.fillRect(X(4.8),X(3.7),TP*3.4,TP*7.8);x.fillStyle='#8a9d9a';x.fillRect(X(4.8),X(3.7),3,TP*7.8);x.fillRect(X(8.2)-3,X(3.7),3,TP*7.8);let a=X(6.5),b=X(6.6);x.translate(a,b);x.fillStyle='#cbd3c0';x.beginPath();x.arc(0,0,TP*1.12,0,Math.PI*2);x.fill();x.strokeStyle='#9aab9a';x.lineWidth=3;x.stroke();x.strokeStyle='#c7a66c';x.lineWidth=2;x.beginPath();x.arc(0,0,TP*.94,0,Math.PI*2);x.stroke();x.rotate(Math.PI/4);x.strokeRect(-TP*.51,-TP*.51,TP*1.02,TP*1.02);x.strokeStyle='#809a91';x.strokeRect(-TP*.36,-TP*.36,TP*.72,TP*.72);x.restore();x.globalAlpha=old}
window.RKCity={hero,building,tile,plaza};
})();