/* Load before canh-suoi.js. Call RKRelics.paths(DayAtlas[11]) directly after DayAtlas is defined.
   In extra(t,h,v,q), before TUYET.ve: if(Z===11 && TUYET.on && RKRelics.draw(t,q))return;
   Reuse cliff colliders and the existing merged foreground meshes, no new draw loop. */
window.RKRelics=(()=>{
 const enabled=!/[?&](?:vat|relics)=0(?:&|$)/.test(location.search);
 const trails=[[1.18,18,20,18,16,19,13,18,10,19,6,18,3,15,3,12,2],[1.1,18,10,21,9,25,10,28,12,28,16,30,18],[1.12,26,20,28,24,30,25,35,24,37,21,41,20,43,17,44,14],[1.15,35,24,35,27,34,30],[1.16,58,22,60,25,60,29,58,31,55,34,52,33,49,30,45,28],[1.08,60,29,63,30,65,27,67,24],[1.05,18,3,22,2,25,3],[1.1,18,10,15,9,11,9,7,11,6,15,6,18,10,20]];
 const seen=new WeakSet();
 function paths(d){
  if(!enabled||!d||d.zone!==11||seen.has(d))return;
  seen.add(d);for(const p of trails)d.paths.push(p.slice())
 }
 function draw(type,{x,z,B,C}){
  if(!enabled||type!=='cliff')return false;
  const gate=z===6&&(x===15||x===23),wall=z===6&&(x===26||x===12),
    spire=Math.abs(x-40.67)<.02&&Math.abs(z-24.22)<.02,
    fallen=Math.abs(x-65.29)<.02&&Math.abs(z-5.11)<.02;
  if(!(gate||wall||spire||fallen))return false;
  let seed=(x*17073+z*931)|0;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const stone=[0x556385,0x778099,0x66728c,0x8995ae,0x586583],dark=0x303e5c,ice=0xe8f4ff,gold=0xb99456;
  const color=()=>stone[Math.floor(random()*stone.length)];
  function ivy(X,Y,Z,count){
   let u=X;
   for(let k=0;k<count;k++){
    const l=.18+.3*random(),d=.13+.23*random();
    B(k%3?0x394e3d:0x56613d,u,Y-l*.42,Z,d,l,.094,random()*.25-.12);
    B(k%2?0x879249:0x657642,u+d*.43,Y-.1,Z+.045,d*.68,.14,.10,.17);
    u+=(random()-.48)*.14;Y-=l*.86
   }
  }
  function course(X,Y,Z,W,H,D,snow,roll=0){
   B(color(),X,Y,Z,W,H,D,roll);
   if(snow)B(ice,X-Math.sin(roll)*(H*.5+.06),Y+Math.cos(roll)*(H*.5+.06),Z,W+.08,.15,D+.08,roll)
  }
  if(gate){
   // A fractured archivolt. Keep both supports on their own occluder.
   const sign=x===15?1:-1;
   course(0,.35,0,2.5,.95,2.4,true);
   course(0,1,0,2.1,.4,2.05,false);
   for(let j=0;j<5;j++){
    course(random()*.06,1.72+j*1.01,0,1.68,.985,1.7,false);
    if(j!==2||sign<0)B(dark,0,1.72+j*1.01,.867,.74,.984,.065)
   }
   for(const i of [-1,1])B(0xa6a5ad,i*.65,3.74,.84,.22,5.1,.26);
   B(gold,0,4,.937,.17,3.79,.08);
   B(0xd3b673,0,4.82,.991,.54,.54,.09,Math.PI/4);
   B(0x79dcf1,0,4.82,1.05,.31,.31,.07,Math.PI/4);
   course(0,6.41,0,2.07,.38,2.04,false);course(0,6.86,0,2.68,.53,2.2,true);
   const count=sign>0?7:4;
   for(let i=0;i<count;i++){
    const a=(i+.5)*Math.PI/16,dx=sign*4*(1-Math.cos(a)),y=7.11+4*Math.sin(a);
    course(dx,y,0,1.08,.88,1.66,i>=2,-sign*a);
    B(dark,dx+sign*.25*Math.cos(a),y-.25*Math.sin(a),.85,.15,.79,.075,-sign*a)
   }
   for(let i=0;i<(sign>0?3:1);i++)course(-sign*.54,7.57+.79*i,-.24,1.25-i*.16,.78,1.38,i===(sign>0?2:0),.04*i);
   ivy(-.68,7.09,1.13,sign>0?7:3);ivy(-.36,7.09,1.13,3);
   if(sign>0)ivy(2.64,11.33,.92,5);
   ivy(.84,1.24,1.02,3)
  }else if(wall){
   const tall=x===26;
   for(let i=-1;i<=1;i++){
    const count=tall?5-i:2+(i===1?1:0);
    for(let j=0;j<count;j++)course(i*.94,j*.77+.28,0,.93,.75,1.56,j===count-1,.018*i);
    if(i!==0)ivy(i*.94,count*.77-.09,.84,2+(tall?3:0))
   }
  }else if(spire){
   // Cracked belfry on the inner switchback.
   for(let j=0;j<6;j++)course(-.033*j,j*.79+.3,0,1.89,.78,1.96,false);
   course(-.2,4.92,0,2.44,.42,2.4,true);
   for(const sign of [-1,1]){
    const n=sign<0?5:3;
    for(let j=0;j<n;j++)course(sign*.72-.19,5.5+j*.69,0,.53,.68,1.29,j===n-1,sign*.024*j)
   }
   B(dark,-.12,2.37,1,.58,2.34,.095);
   B(gold,-.12,3.52,1.07,.56,.56,.11,.785);
   ivy(.37,5.08,1.25,6);ivy(.72,5.08,1.25,4);ivy(-.93,1.34,1.01,3)
  }else{
   for(let i=0;i<4;i++)course(.08*i,.37+i*.79,0,1.65,.78,1.81,i===3,-.10);
   course(-.88,1.03,.51,1.95,.88,1.0,true,-.82);ivy(.51,3.03,.96,6)
  }
  for(let j=0;j<5;j++)course((random()-.5)*2.48,.12,1.05+.37*random(),.31+random()*.42,.26+.38*random(),.53,j%2===0,random()*.52-.26);
  return true
 }
 return {paths,draw}
})();