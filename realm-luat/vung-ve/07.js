function forest07(chart,chartLines,deckLine,clearance){
 const {sin,cos,abs,hypot,max,min}=Math;
 const [tower,cliff,fall,gate,camp,entry,red,hollow]=chart.moc.map(([,x,z,w,h])=>[x*.9,z*.5,w*.9,h*.5]);
 const [cx,cz,cw,ch]=cliff, rx=cw/2,rz=ch/2;
 const river=chartLines({duong:chart.nuoc,cau:[]},2.05);
 const [bridge,stairs]=chart.cau.map(deckLine);
 const [bx,bz]=bridge[0], [ex,ez]=bridge.at(-1);
 const edge=(x,z)=>hypot((x-cx)/rx,(z-cz)/rz);
 function build(d){
  const paths=chartLines(chart,2.42);
  for(const path of paths.slice(chart.duong.length))path[0]=2.08;
  // Đường sau tháp nối bậc đá biệt lập với đầu đường bắc.
  paths.push([1.7,48.1,7.5,47.8,13,45.8,16.8,42.7,16]);
  const data=new Uint8Array(4500);
  for(let k=0;k<data.length;k++){
   const dist=clearance(river,k%90+.5,(k/90|0)+.5);
   data[k]=max(0,min(255,128+Math.round(32*dist)));
  }
  d.coast={data,width:90,height:50,at(x,z){
   return x>=0&&x<90&&z>=0&&z<50?(data[Math.floor(z)*90+Math.floor(x)]-128)/32:4
  }};
  const objects=[];
  function add(type,[x,z],radius,height){objects.push({type,x,z,radius,height,v:0})}
  add('bell',[tower[0],tower[1]-.45],2.1,8.5);add('fall',fall,2,6);
  add('arch',[gate[0],gate[1]-2.85],1.1,5);add('smallGate',[entry[0]-1,entry[1]-.6],.85,4);
  add('canvas07',[camp[0]-1,camp[1]-.8],1.6,3);
  add('campfire',[camp[0]-1.6,camp[1]+1.2],.75,1);
  // Tách từng viên đá khỏi tán đỏ để vùng mờ tiền cảnh không nuốt cả cây.
  for(let i=0;i<24;i++){
   const t=i*Math.PI/12,x=red[0]+6.1*sin(t),z=red[1]+1.8+4.2*cos(t);
   if(clearance(paths,x,z)>.82)add('menhir07',[x,z],.57,1.8+.72*cos(x*3));
  }
  add('scarlet',[red[0],red[1]-1.8],1.5,8);add('roots',[hollow[0]+1,hollow[1]-2.4],1.6,5);
  add('span',bridge[0],0,1);add('steps',stairs[0],0,1);
  // Tách từng trụ đá để chỉ làm mờ phần chắn máy quay.
  for(let i=0;i<48;i++){
   const t=i*Math.PI/24,x=cx+rx*cos(t),z=cz+rz*sin(t);
   if(z>cz-4&&clearance(paths,x,z)>1.3&&clearance(river,x,z)>1.2)add('basalt',[x,z],1,4);
  }
  // Tầng đá thứ hai lùi vào trong để chừa khoảng nhìn lên tháp.
  for(let i=0;i<21;i++){
   const t=i*Math.PI/20,x=cx+rx*.71*cos(t),z=cz-2+rz*.6*sin(t);
   if(clearance(paths,x,z)>1.7)add('ridge07',[x,z],1,3);
  }
  add('tree',[33,17],1,6.5);
  for(const z of [9,19,32,41])add('tree',[-1,z],1,7.3+2*sin(z));
  const views=[tower,fall,gate,camp,entry,red,hollow,bridge[bridge.length>>1],stairs[0]];
  for(let i=0;i<570;i++){
   const x=45+44*sin(i*31.32),z=25+24*cos(i*18.13);
   if(edge(x,z)<1.07||clearance(paths,x,z)<1.6||clearance(river,x,z)<1.4)continue;
   if(abs(x-red[0])<7&&z<red[1]+7)continue;
   if(views.some(([a,b])=>abs(x-a)<5&&z>b-2&&z<b+20))continue;
   if(objects.every(o=>hypot(x-o.x,z-o.z)>o.radius+2.1))add('tree',[x,z],1,5.6+1.7*cos(i));
  }
  Object.assign(d,{paths,spawn:[3,45],boss:[80,8],objects,water:[['coast']],occluders:[]});
 }
 function rise(x,z){
  // Giữ lòng suối thấp dần từ chân thác về cầu.
  const east=max(0,min(1,(x-fall[0]+3)/3));
  const ramp=(1-east)*max(0,min(1,z/12))+east*max(0,.48-.012*(z-fall[1]));
  const shoulder=hypot((x-cx)/rx,max(0,z-cz)/rz);
  const rim=max(0,min(1,(1.07-shoulder)*4));
  const t=max(0,min(1,(x-bx)/(ex-bx)));
  const arch=.92*sin(t*Math.PI)*max(0,min(1,4-abs(z-bz-(ez-bz)*t)));
  return arch+3.8*ramp*rim*(1-.42*max(0,min(1,(z-17)/7)));
 }
 function draw(type,{B,C,O,K,fire,scene,T,motions,x,y,z,height}){
  const stone=[0x64695e,0x939583,0xccc4a5,0x797f75],moss=0x92ad38,gold=0xe3972b;
  // Cụm cỏ, hoa tím và đá rêu ở hai bên chân công trình.
  if(['smallGate','arch','bell','roots','canvas07','fall'].includes(type)){
   const width=type==='smallGate'?2:type==='bell'?2.7:3.9;
   for(const side of [-1,1])for(let j=0;j<7;j++){
    const a=side*(width+j*.38),b=.85+sin(j*2.3),h=height(x+a,z+b)-y;
    O(stone[j%4],a,h+.08,b,.96,.79+.38*cos(j),.99);
    O(moss,a,h+.37,b,.84,.34,.94);
    for(let k=0;k<3;k++){
     const u=a+.16*k;
     B(0x497a32,u,h+.28,b+.46,.09,.63,.11,.22*cos(j+k));
     O(k===1?0xd2b8ff:0x9478cd,u,h+.56+.16*sin(j+k),b+.46,.16,.27,.16);
    }
   }
  }
  // Mái bạt võng giữa bốn cọc.
  if(type==='canvas07'){
   for(const a of [-2.7,2.7])for(const b of [-1.4,1.4])
    C(0x714528,a,1.52,b,.16,3.45,.16);
   for(let j=-9;j<=9;j++){
    const a=j*.31,h=2.44+.065*a*a;
    B(j%3?0xe7bc79:0xffd591,a,h,0,.335,.11,3.34,.13*a);
    B(0xc99559,a,h-.14,1.65,.33,.28,.08,.13*a);
    B(0x926336,a,h*.5,-1.48,.33,h,.12);
   }
   for(let i=0;i<3;i++){
    const a=-2+i*1.19;
    B(0x935b31,a,.39,0,1,.78,1);
    for(const u of [-.42,.42])B(0x503526,a+u,.4,.51,.08,.8,.07);
   }
   B(0x603d20,2.98,2.85,1.4,.84,.11,.12);
   fire(3.28,2.41,1.4,0xffbd54,.76);
  }
  if(type==='basalt'||type==='ridge07'){
   for(let j=-1;j<=1;j++){
    const a=j*.68,b=.45*cos(x+j),h=(type==='basalt'?2.28:1.26)+.65*sin(x*3+j)+.38*cos(z);
    B(stone[j+1],a,h/2-1,b,1.05,h+2,1.65,.08*j,x);
    O(moss,a,h,b,1.46,.55,1.78);
    for(let k=0;k<4;k++)B(k%2?0x496b31:moss,a+.16*k,h-.23*k,b+.77,.22,.44,.26);
   }
  }
  if(type==='span'||type==='steps'){
   const wood=type==='span',line=wood?bridge:stairs;
   line.forEach(([u,v],i)=>{
    const [U,V]=line[i+1]||line[i-1],yaw=Math.atan2(v-V,U-u)+(i===line.length-1?Math.PI:0);
    const a=u-x,b=v-z,h=height(u,v)-y+(wood ? .09:0);
    B(wood?(i%3?0xb57b43:0xe9b36b):stone[i%4],a,h-(wood ? .04:.13),b,wood ? .331:.42,wood ? .22:.38,4.75,0,yaw);
    if(wood)for(const s of [-1,1]){
     const p=a+s*2.34*sin(yaw),q=b+s*2.34*cos(yaw),end=i===0||i===line.length-1;
     B(0x72462b,p,h+.69,q,.41,.11,.13,0,yaw);
     if(end||i%7===0)C(0x563823,p,h+.33,q,.21,end?3.8:1.42,.21);
     if(end){
      const side=i===0?-1:1;
      B(0x77431f,p,h+3.1,q,1.84,.15,.15);
      C(0x533319,p,h+1.46,q,.22,3.76,.22);
      B(stone[1],p,h+.2,q,.5,.54,.5);
      B(0x483122,p+.73*side,h+2.85,q,.06,.54,.06);
      B(gold,p+.73*side,h+2.46,q,.32,.44,.32);
      fire(p+.73*side,h+2.45,q+.18,0xffaf36,.6);
     }
    }
   });
  }
  if(type==='menhir07'){
   const size=1.8+.72*cos(x*3);
   O(stone[Math.floor(x)%4],0,size*.42,0,1.18,size,.95);
   O(moss,0,.25,0,1.23,.45,1.02);
  }
  if(type==='scarlet'||type==='roots'){
   const boss=type==='scarlet',bark=0x583521;
   if(boss){
    C(bark,0,2.25,-1,1.48,5.3,1.55,-.14);
    for(let i=-3;i<=3;i++){
     C(0x75402b,i*.59,3.33,-.77,.54,3.9,.48,-i*.36);
     C(0x986137,i*.37,.52,.46,.36,2.82,.46,-i*.42);
    }
   }else{
    // The hollow canopy surrounds the camera from behind at the boss arena.
    // Its rear face lies beyond the normal player-to-camera fade test.
    let canopy;
    motions.push(()=>{
     canopy??=scene.children.find(m=>m.userData.foreground93?.type==='roots');
     if(canopy)canopy.visible=CAM.hy>z-6;
    });
    O(0x0e2022,0,1.22,0,5,4,2.1);
    for(let i=0;i<=18;i++){
     const t=i*Math.PI/18,a=3.8*cos(t),b=3.72*sin(t);
     for(let j=0;j<3;j++)O([0x543019,0x986035,0x714121][j],a,b+.25*j,2.08-.15*j,1.15,.66,1.3,t);
     O(moss,a,b+1.02,1.75,.86,.43,.85);
    }
    for(let j=-3;j<=3;j++){
     const h=.48+.25*cos(j*2);
     C(0x99fff1,j*.47,h/2,1.86,.1,h,.1);
     O(0x42fff4,j*.47,h,1.86,.49,.24,.45);
    }
   }
   for(const s of [-1,1]){
    for(let j=0;j<5;j++){
     const r=boss ? .74:2.45;
     C(j%2?bark:0x84512e,s*(r+j*.21),boss ? .52:1.48,j*.28,.69,boss?2.8:4.6,.84,s*(boss?1.12:.55));
    }
    C(bark,s*1.8,4,-.5,.64,5,.84,-s*.93);
   }
   const leaves=boss?[0x951532,0xe1244b,0xff626c,0xff3645]:[0x254b30,0x416930,0x829638,0x568536];
   for(let j=0;j<48;j++){
    const a=sin(j*2.4)*Math.sqrt(j)*.8,b=cos(j*2.4)*Math.sqrt(j)*.43-(boss?2:0);
    const h=(boss?7:6.7)-j*.043+.4*sin(j);
    O(leaves[j%4],a,h,b-.55,3,2.1,2.64,j*.3);
    if(boss)for(let k=0;k<4;k++)
     O(leaves[(j+k)%4],a+.76*cos(k*2),h+.59*sin(k*2),b+.61,.99,.71,1.1);
   }
  }
  if(type==='smallGate'){
   for(const s of [-1,1])for(let j=0;j<5;j++)
    B(stone[(j+2)%4],s*1.46,j*.41+.2,0,.64,.4,.78);
   for(let i=0;i<11;i++){
    const t=i*Math.PI/10;B(stone[i%4],1.46*cos(t),2+1.46*sin(t),0,.68,.52,.72,t);
   }
  }
  if(type==='arch'||type==='bell'){
   const bell=type==='bell',width=bell?1.65:3.65;
   for(const d of bell?[-1.48,1.48]:[0]){
    for(let s of [-1,1]){
     for(let i=-4;i<7;i++)B(stone[(i+4+(s+1))%4],s*width,i*.48+.22,d,i%6 ? .67:.95,.46,i%6 ? .83:1.05);
     B(0xb9ac90,s*width,3.37,d,1.06,.19,1.12)
    }
    for(let i=0;i<15;i++){
     const t=(i+.5)*Math.PI/15,a=width*cos(t),b=3.53+1.65*sin(t);
     B(stone[i%4],a,b,d,bell ? .73:.98,.337,.88,t);
     if(i%3!==0)O(moss,a,b+.32,d+.23,.78,.38,.71);
     for(let j=0;j<(i*7)%9;j++) O(j%2?0x486634:moss,a+.09*sin(j),b+.23-j*.2,d+.48,.23,.34,.18)
    }
   }
   if(bell){
    B(stone[2],0,5.48,0,4.52,.34,3.95);
    for(const side of [-1,1]){
     C(stone[1],side*1.04,6.06,1,.53,1.12,.63);
     for(let i=0;i<5;i++){
      B(stone[i%4],side*(1-i*.23),6.65+i*.235,1,.57,.47,.67,-side*.77);
      O(moss,side*(1.85-i*.25),5.72,1.82,.76,.31,.63);
     }
    }
    B(stone[2],0,7.72,1,.55,.48,.7);
    C(0x573421,0,4.45,0,.14,1.78,.14);
    for(let i=0;i<9;i++){let w=1.06+.6*(i/8)**3;C(i%4?gold:0xfacc67,0,3.83-.16*i,0,w,.173,w)}
    O(0x67331b,0,2.36,0,.35,.51,.35);
    for(let j=0;j<24;j++){let t=j*2.4;O(stone[j%4],2.48*sin(t),-1.55,2.38*cos(t),1.64,3.3,1.54);O(moss,2.48*sin(t),.02,2.38*cos(t),1.45,.42,1.21)}
   }
  }
  if(type==='fall'){
   for(let j=0;j<18;j++){
    const u=(j%2?1:-1)*(2.97+j*.28),h=5.95+.74*sin(j*2);
    B(stone[j%4],u,h/2-1,-j*.16,1.96,h+2,2.67,0,j*.12);
    O(moss,u,h,-j*.16,2.68,.82,3.05);
   }
   for(let j=0;j<13;j++){B(j%3?0x6cc8eb:0xe1ffff,j*.31-1.86,2.61,.09*cos(j)+.52,.34,6.3,.45);O(0xd4f9ed,j*.31-1.86,.57,1.12,1.04,1.12,1.54)}
   // Chỉ cập nhật bóng đổ gần người chơi, bỏ qua vật ngoài tầm nhìn.
   let distant;
   motions.push(()=>{
    distant??=scene.children.filter(m=>m.userData.foreground93);
    for(const mesh of distant){
     const o=mesh.userData.foreground93;
     const d=hypot(o.x-CAM.hx,o.z-CAM.hy);
     mesh.castShadow=d<18;
     if(o.type!=='roots')mesh.visible=d<43&&o.z<CAM.hy+17;
    }
   });
   const spray=new T.InstancedMesh(new T.BoxGeometry(.085,.64,.09),new T.MeshBasicMaterial({color:0xe5ffff}),55);
   const m=new T.Matrix4();spray.position.set(x,y,z+.88);scene.add(spray);spray.frustumCulled=false;
   motions.push(t=>{for(let j=0;j<55;j++)spray.setMatrixAt(j,m.makeTranslation(1.86*sin(j*8),5-(j*1.27+t*5)%5,.12*cos(j)));spray.instanceMatrix.needsUpdate=true})
  }
 }
 return {build,rise,draw}
}
if(typeof module!=="undefined")module.exports=forest07;
