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
  d.ve=ctx=>render(d,ctx)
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
 function render(d,{T,scene,height}){
  const {place,update}=cumAnh(T,scene,'07')
  const round=(x,r)=>tronVe(x-.5,r)
  const trunk=(x,y)=>y>.34?[-.09,.08+.50*round(x,.5)*Math.sqrt(Math.max(0,1-((y-.66)/.38)**2))]:[0,.09+.98*round(x,.15)+.12*(1-y)]
  const portal=(x,y)=>[0,y>.72?.17:.11+.1*abs(x-.5)]
  const cliffFace=(x,y)=>[-.15*y,.13+.27*(1-y)+.035*cos(35*x)]
  // Giữ khe sáng giữa lá và giữa các cành. Mỗi cành hoa chỉ dày một lớp.
  const oak=(x,y)=>{
   const crown=round(x,.5)*round(y-.16,.36)
   const root=round(x,.14)*Math.max(0,1-y*2)
   return [-.06*y,.025+.55*crown+.86*root]
  }
  const fern=(x,y)=>[.025*sin(x*13)*(1-y),.014]
  const foliage=[]
  const model={
   bell:['thap',12.1,12.35,(x,y)=>[y<.25?.14-y*.42:0,y<.24?.32:abs(x-.5)<.1?.15:.21]],
   arch:['vom',13.6,7.35,portal],
   smallGate:['cong',9.3,6.55,portal],
   canvas07:['trai',11.4,6.3,(x,y)=>[y>.55?0:-.04,y>.55?.39:.27]],
   scarlet:['cay-do',18,8.7,trunk],
   roots:['hang',15.8,8.3,(x,y)=>[.16*abs(x-.5),.13+.42*abs(x-.5)+.09*y]],
   fall:['thac',12.8,8.15,(x,y)=>abs(x-.52)<.092?[.055,.045]:[-.08,.2+.19*(1-y)+.05*cos(46*x)]]
  }
  for(const {type,x,z} of d.objects){
   const y=height(x,z)
   if(model[type]){
    const [name,w,h,shape]=model[type]
    place(name,x,y-.22,z,w,h,shape)
   }else if(type==='oak07'){
    const w=9.8+1.6*cos(x*z)
    const tree=resolution=>place('cay',x,y-.24,z,w,w*1.08,oak,{resolution,side:w*.5+.75,range:32,front:2})
    foliage.push([tree(62),tree(28),x,z])
   }else if(type==='bank07'){
    place('hoa',x,y-.06,z,2.45,2.02,fern,{resolution:35,range:18,front:-1})
   }
  }
  // Sườn núi bậc thang và hai mảng đá bên thác.
  for(const [x,z,w,h] of [[33,29,11,6.7],[42,31,13,7.1],[51,28,10,6.1],[33,22,9,6],[49,22,10,6]]){
   place('vach',x,-.46,z,w,h,cliffFace,{front:2})
  }
  // Hai lan can cách nhau một mặt cầu. Ván sàn bám độ cao bước chân.
  for(const s of [-1,1]){
   const yaw=Math.atan2(bz-ez,ex-bx)
   place('cau',(bx+ex)/2+s*2.76*sin(yaw),-1.46,(bz+ez)/2+s*2.76*cos(yaw),
    13.8,6.9,(x,y)=>[0,y<.37?.09:.032],{yaw,always:true})
  }
  d.capNhat=(px,pz)=>{
   update(px,pz)
   // Chỉ vẽ một trong hai mẫu dùng chung, mẫu mịn ở gần người chơi.
   for(const [near,far,x,z] of foliage){
    const close=(x-px)**2+(z-pz)**2<14**2
    if(close)far.visible=false
    else near.visible=false
   }
  }
 }
 function draw(type,{B,C,O,K,fire,scene,T,motions,x,y,z,height}){
  const stone=[0x64695e,0x939583,0xccc4a5,0x797f75],moss=0x92ad38
  if(type==='span'||type==='steps'){
   const wood=type==='span',line=wood?planks:stairs;
   line.forEach(([u,v],i)=>{
    const [U,V]=line[i+1]||line[i-1],yaw=Math.atan2(v-V,U-u)+(i===line.length-1?Math.PI:0);
    const a=u-x,b=v-z,h=height(u,v)-y+(wood ? .15:0);
    B(wood?(i%3?0xb57b43:0xe9b36b):stone[i%4],a,h-(wood ? .04:.13),b,wood ? .331:.42,wood ? .22:.38,5.74,0,yaw);
   });
  }
  if(type==='menhir07'){
   const size=1.8+.72*cos(x*3);
   O(stone[Math.floor(x)%4],0,size*.42,0,1.18,size,.95);
   O(moss,0,.25,0,1.23,.45,1.02);
  }
  if(type==='fall'){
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
   const spray=new T.InstancedMesh(new T.BoxGeometry(.047,.45,.05),new T.MeshBasicMaterial({color:0xe5ffff}),55);
   const m=new T.Matrix4();spray.position.set(x,y,z+1.12);scene.add(spray);spray.frustumCulled=false;
   motions.push(t=>{for(let j=0;j<55;j++)spray.setMatrixAt(j,m.makeTranslation(1.02*sin(j*8),6.9-(j*1.27+t*6)%6.9,.12*cos(j)));spray.instanceMatrix.needsUpdate=true})
  }
 }
 return {build,rise,draw}
}
if(typeof module!=="undefined")module.exports=forest07;
