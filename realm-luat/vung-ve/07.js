function forest07(chart,chartLines,deckLine,clearance){
 const {sin,cos,abs,hypot,max,min}=Math;
 const [tower,cliff,fall,gate,camp,entry,red,hollow]=chart.moc.map(([,x,z,w,h])=>[x*.9,z*.5,w*.9,h*.5]);
 const [cx,cz,cw,ch]=cliff, rx=cw/2,rz=ch/2;
 const river=chartLines({duong:chart.nuoc,cau:[]},3.25);
 const [bridge,stairs]=chart.cau.map(deckLine);
 const planks=deckLine([65,59.8,79,54.2]);
 const [bx,bz]=bridge[0], [ex,ez]=bridge.at(-1);
 const edge=(x,z)=>hypot((x-cx)/rx,(z-cz)/rz);
 function build(d){
  const paths=chartLines(chart,2.7);
  for(const path of paths.slice(chart.duong.length))path[0]=2.45;
  // Đường sau tháp nối bậc đá biệt lập với đầu đường bắc.
  paths.push([2.1,48.1,7.5,47.8,13,45.8,16.8,42.7,16]);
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
  add('arch',[gate[0],gate[1]-3.55],1.1,5);add('smallGate',[entry[0]-1,entry[1]-1.2],.85,4);
  add('canvas07',[camp[0]-1.65,camp[1]-1.35],1.6,3);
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
  for(const z of [9,19,30,35,39,43,47])add('tree',[-2.4,z],1,7.3+2*sin(z));
  for(let j=-5;j<=5;j++){
   const x=cx+j*1.54,z=cz+rz-2-.032*j*j;
   if(clearance(paths,x,z)>1.5)add('basalt',[x,z],1,4);
  }
  const views=[tower,fall,gate,camp,entry,red,hollow,bridge[bridge.length>>1],stairs[0]];
  // Giữ hành lang nhìn về từng mốc, trồng kín hai bên đường.
  for(let i=0;i<1450;i++){
   const x=45+44*sin(i*31.32),z=25+24*cos(i*18.13);
   const margin=clearance(paths,x,z);
   if(edge(x,z)<1.02||margin<.64||clearance(river,x,z)<.8)continue;
   if(margin<2.25&&objects.every(o=>hypot(x-o.x,z-o.z)>o.radius+1.08)){
    add('bank07',[x,z],.38,.87);continue;
   }
   if((abs(x-entry[0])<4&&z>24)|| (abs(x-gate[0])<9&&z<14)||(x<9&&z>33))continue;
   if(abs(x-red[0])<7&&z<red[1]+7)continue;
   if(views.some(([a,b])=>abs(x-a)<5.4&&z>b-3&&z<b+9))continue;
   if(objects.every(o=>hypot(x-o.x,z-o.z)>o.radius+1.76))add(i%3?'oak07':'tree',[x,z],1,8+1.7*cos(i));
  }
  for(let i=0;i<30;i++)if(abs(i*3.5-6-gate[0])>6)add('oak07',[i*3.5-6,-4-2*sin(i)],1,10);
  Object.assign(d,{ground:'365f32',fog:'558977',paths,spawn:[3,45],boss:[80,8],objects,water:[['coast']],occluders:[]});
 }
 function rise(x,z){
  // Giữ lòng suối thấp dần từ chân thác về cầu.
  const east=max(0,min(1,(x-fall[0]+3)/3));
  const ramp=(1-east)*max(0,min(1,z/12))+east*max(0,.48-.012*(z-fall[1]));
  const shoulder=hypot((x-cx)/rx,max(0,z-cz)/rz);
  const rim=max(0,min(1,(1.07-shoulder)*4));
  const t=max(0,min(1,(x-bx)/(ex-bx)));
  const arch=1.32*sin(t*Math.PI)*max(0,min(1,4-abs(z-bz-(ez-bz)*t)));
  return arch+5.25*ramp*rim*(1-.42*max(0,min(1,(z-17)/7)));
 }
 function draw(type,{B,C,O,K,fire,scene,T,motions,x,y,z,height}){
  // Nới ngang và cao theo từng mốc, giữ nguyên điểm đặt trên bản đồ.
  const scale={bell:[1.54,1.03],arch:[1.74,1.32],smallGate:[2.07,1.72],
   canvas07:[1.96,1.75],scarlet:[1.36,1.11],roots:[1.56,1.15],fall:[1.49,1.26]}[type];
  if(scale){
   const [w,h]=scale;
   const resize=fn=>(color,a,b,c,u,v,l,...angles)=>fn(color,a*w,b*h,c,u*w,v*h,l,...angles);
   B=resize(B);C=resize(C);O=resize(O);
   const flame=fire;
   fire=(a,b,c,color,size)=>flame(a*w,b*h,c,color,size*w);
  }
  const stone=[0x64695e,0x939583,0xccc4a5,0x797f75],moss=0x92ad38,gold=0xe3972b;
  if(type==='oak07'){
   const h=8+1.3*sin(x*z),lean=.18*cos(x*3);
   C(0x412d20,0,h*.33,0,1.48,h*.92,1.62,lean);
   for(let j=0;j<6;j++){
    const t=j*1.047,dx=cos(t),dz=sin(t);
    C(j%2?0x694425:0x54351d,dx,.45,dz,.64,3.1,.65,1.07,-t);
    C(0x50301b,dx*1.15,h*.66,dz*1.15,.69,4.55,.66,-.86,-t);
    O([0x123e2a,0x215530,0x386e27][j%3],dx*2.4,h-.9+.55*sin(j+x),dz*2.1,5.38,3.25,4.86,j);
    O(j%2?0x46832d:0x67982d,dx*2,h+.4,dz*2,4.2,2.4,4.21,j);
   }
   O(0x417927,0,h+.75,0,6,3.54,5);
  }
  if(type==='bank07'){
   for(let i=0;i<5;i++){
    const a=.73*sin(i*2.38+x),b=.6*cos(i*1.75);
    O(stone[i%4],a,.13,b,.97,.91+.29*sin(z+i),.96);
    O(i%2?0x618839:0x386524,a,.43,b,1.08,.52,1.01);
    for(let k=0;k<3;k++){
     const u=a+k*.17,h=.52+.47*abs(sin(x*k+i));
     B(0x42712c,u,h/2,b+.4,.075,h,.08);
     O(k===1?0xd6aeff:0x9866de,u,h,b+.4,.18,.37,.2);
    }
   }
  }
  // Cụm cỏ, hoa tím và đá rêu ở hai bên chân công trình.
  if(['smallGate','arch','bell','roots','canvas07','fall'].includes(type)){
   const width=type==='smallGate'?2:type==='bell'?2.7:3.9;
   for(const side of [-1,1])for(let j=0;j<7;j++){
    const a=side*(width+j*.38),b=.85+sin(j*2.3),h=(height(x+a*scale[0],z+b)-y)/scale[1];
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
    const a=j*.68,b=.45*cos(x+j),h=(type==='basalt'?3.15:2.41)+.65*sin(x*3+j)+.38*cos(z);
    B(stone[j+1],a,h/2-2.6,b,1.46,h+5.2,2.03,.08*j,x);
    O(moss,a,h,b,1.86,.76,2.26);
    for(let k=0;k<3;k++){
     B(stone[(k+j+1)%4],a,h-k*.81-.64,b+.87,.93,.79,.54,.07*j);
     O(k%2?moss:0x50702a,a+.19,h-k*.81-.24,b+1.06,.84,.24,.49);
    }
    if(j===0&&type==='ridge07'&&sin(x)>.25){
     const n=2+Math.floor(3*abs(cos(x)));
     for(let k=0;k<n;k++)B(stone[k%4],k*.1,h+.46+k*.84,b,1,.81,.85,-.13);
     B(stone[2],1.34,h+.49,b,2.42,.63,.95,.18);
     O(moss,1.26,h+.85,b,2,.43,1);
    }
    for(let k=0;k<4;k++)B(k%2?0x496b31:moss,a+.16*k,h-.23*k,b+.77,.22,.44,.26);
   }
  }
  if(type==='span'||type==='steps'){
   const wood=type==='span',line=wood?planks:stairs;
   line.forEach(([u,v],i)=>{
    const [U,V]=line[i+1]||line[i-1],yaw=Math.atan2(v-V,U-u)+(i===line.length-1?Math.PI:0);
    const a=u-x,b=v-z,h=height(u,v)-y+(wood ? .15:0);
    B(wood?(i%3?0xb57b43:0xe9b36b):stone[i%4],a,h-(wood ? .04:.13),b,wood ? .331:.42,wood ? .22:.38,5.74,0,yaw);
    if(wood)for(const s of [-1,1]){
     const p=a+s*2.81*sin(yaw),q=b+s*2.81*cos(yaw),end=i===0||i===line.length-1;
     B(0x72462b,p,h+.69,q,.41,.11,.13,0,yaw);
     if(end||i%7===0)C(0x563823,p,h+.33,q,.21,end?3.8:1.42,.21);
     if(end){
      const side=i===0?-1:1;
      B(0x77431f,p,h+4.42,q,1.84,.15,.15);
      C(0x533319,p,h+2.05,q,.31,5.22,.22);
      B(stone[1],p,h+.2,q,.5,.54,.5);
      B(0x483122,p+.73*side,h+4.03,q,.06,.54,.06);
      B(gold,p+.73*side,h+3.53,q,.51,.69,.51);
      fire(p+.73*side,h+3.53,q+.18,0xffaf36,.6);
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
     B(stone[i%4],a,b,d,bell ? .73:.82,bell ? .41:1.36,.88,t);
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
   for(let j=0;j<13;j++){B(j%3?0x6cc8eb:0xe1ffff,j*.31-1.86,2.61,.09*cos(j)+.52,.34,6.3,.45);O(0xd4f9ed,j*.31-1.86,.57,1.12,1.04,.58+.42*cos(j*2),1.57+.52*sin(j))}
   const ribbons=new T.InstancedMesh(new T.BoxGeometry(.41,7.45,.12),new T.MeshBasicMaterial(),15);
   const matrix=new T.Matrix4();
   for(let j=0;j<15;j++){
    ribbons.setMatrixAt(j,matrix.makeTranslation((j-7)*.39,3.68,.79+.04*cos(j)));
    ribbons.setColorAt(j,new T.Color([0x67bbdf,0xb8ecf7,0x489fc7,0x81d5ee][j%4]));
   }
   ribbons.position.set(x,y,z);scene.add(ribbons);
   // Tia nắng xuyên qua các khoảng hở giữa tán cây.
   const ray=new T.PlaneGeometry(1,19);
   const sunlight=new T.ShaderMaterial({
     transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
     vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
     fragmentShader:'varying vec2 v;void main(){float a=sin(3.14159*v.y)*(1.-smoothstep(.07,.5,abs(v.x-.5)));gl_FragColor=vec4(1.,.87,.41,.095*a);}'
   });
   for(let i=0;i<15;i++){
    const m=new T.Mesh(ray,sunlight);
    m.position.set(4+i*5.7,6,24+17*sin(2.37*i));m.rotation.z=.56;m.scale.x=1+i%4;scene.add(m);
   }
   // Chỉ cập nhật bóng đổ gần người chơi, bỏ qua vật ngoài tầm nhìn.
   let distant;
   motions.push(()=>{
    distant??=scene.children.filter(m=>m.userData.foreground93);
    for(const mesh of distant){
     const o=mesh.userData.foreground93;
     const d=hypot(o.x-CAM.hx,o.z-CAM.hy);
     mesh.castShadow=d<18;
     if(o.type==='oak07'){
      mesh.visible=d<34&&o.z<CAM.hy+5&&!(abs(o.x-CAM.hx)<4.9&&o.z>CAM.hy-2);
      continue;
     }
     if(o.type!=='roots')mesh.visible=d<43&&o.z<CAM.hy+17;
    }
   });
   const spray=new T.InstancedMesh(new T.BoxGeometry(.085,.64,.09),new T.MeshBasicMaterial({color:0xe5ffff}),55);
   const m=new T.Matrix4();spray.position.set(x,y,z+1.06);scene.add(spray);spray.frustumCulled=false;
   motions.push(t=>{for(let j=0;j<55;j++)spray.setMatrixAt(j,m.makeTranslation(2.81*sin(j*8),7.2-(j*1.27+t*6)%7.2,.12*cos(j)));spray.instanceMatrix.needsUpdate=true})
  }
 }
 return {build,rise,draw}
}
if(typeof module!=="undefined")module.exports=forest07;
