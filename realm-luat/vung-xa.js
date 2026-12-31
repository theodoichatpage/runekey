/* ===== Chân trời, núi pixel và sương riêng cho từng vùng (trừ Bờ Suối, vùng 2 có suoi-12.js) =====
   Chỉ hiển thị. Dùng chung hình núi của Codex, tô lại theo bảng màu mỗi vùng. Nạp sau suoi-12.js, trước canh-suoi.js.
   h = màu sương chân trời; a,b,c = tối, vừa, sáng của núi; k = mức tô; t = màu đỉnh trời; m = lật hình; la = có bụi lá xa */
const VX=(()=>{const V={
 '-1':{h:[.86,.84,.66],a:[.36,.48,.46],b:[.72,.78,.70],c:[1,.97,.86],k:.35,la:1},
 0:{h:[.84,.82,.60],a:[.36,.42,.38],b:[.78,.76,.58],c:[1,.96,.80],k:.45,m:1,la:1},
 1:{h:[.74,.83,.62],a:[.28,.46,.42],b:[.62,.80,.72],c:[1,1,.90],k:.2,la:1},
 3:{h:[.89,.72,.55],a:[.40,.26,.32],b:[.80,.55,.44],c:[1,.88,.70],k:.82,m:1,la:1},
 4:{h:[.80,.82,.63],a:[.32,.44,.44],b:[.68,.76,.68],c:[1,.96,.84],k:.35,m:1,la:1},
 5:{h:[.86,.82,.56],a:[.38,.46,.38],b:[.80,.78,.54],c:[1,.97,.80],k:.45,la:1},
 6:{h:[.74,.87,.88],a:[.22,.46,.58],b:[.56,.80,.86],c:[1,1,.96],k:.45,m:1},
 7:{h:[.40,.62,.53],a:[.06,.22,.23],b:[.25,.50,.46],c:[.74,.92,.76],k:.88},
 8:{h:[.93,.77,.54],a:[.56,.34,.25],b:[.88,.64,.42],c:[1,.93,.76],k:.84,t:[.42,.68,.86],m:1},
 9:{h:[.48,.58,.40],a:[.10,.18,.14],b:[.34,.46,.32],c:[.74,.82,.56],k:.92},
 10:{h:[.21,.19,.28],a:[.05,.05,.10],b:[.17,.16,.26],c:[.42,.37,.46],k:.97,m:1},
 11:{h:[.80,.88,.97],a:[.40,.52,.72],b:[.66,.78,.92],c:[.96,.985,1],k:.93},
 12:{h:[.45,.37,.52],a:[.13,.10,.22],b:[.41,.33,.50],c:[.86,.70,.76],k:.93,m:1},
 13:{h:[.29,.20,.47],a:[.07,.04,.20],b:[.27,.18,.50],c:[.70,.53,.88],k:.96},
 14:{h:[.72,.38,.22],a:[.24,.07,.09],b:[.68,.29,.17],c:[1,.76,.42],k:.95,m:1},
 15:{h:[.74,.85,.95],a:[.24,.37,.58],b:[.56,.72,.90],c:[.96,.99,1],k:.80},
 16:{h:[.93,.89,.78],a:[.42,.50,.64],b:[.78,.79,.80],c:[1,.98,.90],k:.6,t:[.36,.62,.90],m:1},
 17:{h:[.36,.31,.50],a:[.09,.08,.21],b:[.31,.27,.48],c:[.73,.63,.82],k:.94}};
 const v3=a=>'vec3('+a.map(n=>n.toFixed(3)).join(',')+')';
 return{V,co:z=>!!V[z],la:z=>!!(V[z]&&V[z].la),
  XA:z=>'float xa26=max(max(1.-smoothstep(-11.5,-4.,xa3.x),smoothstep(96.,103.5,xa3.x)),max(1.-smoothstep(-15.5,-3.5,xa3.z),.62*smoothstep(27.,58.,cameraPosition.z-xa3.z)));dayColor=mix(dayColor,'+v3(V[z].h)+',xa26);',
  init(z,{T,scene,camera,renderer}){const q=V[z];if(!q||!window.NUI)return;
   const w=new T.Mesh(new T.PlaneGeometry(420,150),new T.MeshBasicMaterial({color:new T.Color().setRGB(...q.h,T.SRGBColorSpace),fog:false}));w.rotation.x=-Math.PI/2;w.position.set(44,-1.1,42);w.name='NenXa';scene.add(w);if(z===7&&new URLSearchParams(location.search).get('beffroi')!=='0')forestBelfry(T,scene);
   NUI.init({T,scene,camera,renderer,buoc:12});const o=scene.getObjectByName('BoSuoiPanorama'),m=o.material;m.depthTest=true;
   m.fragmentShader=m.fragmentShader.replace('vec3(.61,.745,.585),smoothstep(.76,1.,y)*.84',v3(q.h)+',smoothstep(.62,.85,y)').replace('vec3 haze=vec3(.77,.852,.77);','vec3 haze=vec3(.77,.852,.77);float l0=smoothstep(.12,.95,dot(sky,vec3(.299,.587,.114)));vec3 r0=l0<.5?mix('+v3(q.a)+','+v3(q.b)+',l0*2.):mix('+v3(q.b)+','+v3(q.c)+',l0*2.-1.);sky=mix(sky,r0,'+q.k.toFixed(2)+');'+(q.t?'sky=mix(sky,sky*.35+'+v3(q.t)+'*.65,(1.-smoothstep(.0,.52,y))*.8);':'')+'haze='+v3(q.h)+';').replace('vec3(.93,.956,.866)','mix('+v3(q.h)+','+v3(q.c)+',.5)');
   if(q.m)m.fragmentShader=m.fragmentShader.replace('texture2D(art,q)','texture2D(art,vec2(1.-q.x,q.y))');
   o.onBeforeRender=(r,s,c)=>NUI.update(performance.now()/1000,{camera:c})},
  dispose(){window.NUI&&NUI.dispose()}}})();

// Rừng Thì Thầm · Trạm chuông ngoài ranh giới bắc.
// Bốn hình chiếu pixel, mỗi hàng tương ứng một lớp đá.
function forestBelfry(T,scene){
 const front=['##.......','###....##','#####.###','#########','####.####','###...###','##.....##','##.....##','##.....##','##.....##','###...###','#########','#########','####.####','####.####','#########','#########','#########']
 const back=front.map(s=>[...s].reverse().join(''))
 const side=['..##..','..###.','.####.','######','######','##..##','##..##','##..##','##..##','##..##','######','######','######','######','######','######','######','######']
 const top=['.#######.','#########','##.....##','##.....##','#########','.#######.']
 const solid=(x,h,z)=>front[h]?.[x]==='#'&&back[h]?.[8-x]==='#'&&side[h]?.[z]==='#'&&top[z]?.[x]==='#'
 const blocks=[],o=new T.Object3D()
 function add(x,y,z,w,h,d,c,tilt=0){
  o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=tilt;o.updateMatrix()
  blocks.push([o.matrix.clone(),c])
 }
 for(const [cx,cz,s,cut] of [[14,-6,1.05,0],[24,-9,.9,8],[51,-12,1.3,3],[64,-8,.83,11],[80,-14,1.02,6]]){
  for(let h=cut;h<18;h++)for(let z=0;z<6;z++)for(let x=0;x<9;x++){
   if(!solid(x,h,z))continue
   const u=cx+(x-4)*s,v=cz+(z-3)*s,y=(16.5-h)*s
   const n=Math.abs(Math.sin(x*321+h*71+z*11+cx)*917)%1
   add(u,y,v,s*.997,s*.989,s*(h===11?1.31:1),[0x657671,0x73827a,0x819082][Math.floor(n*3)])
   if(!solid(x,h-1,z)){
    add(u,y+s*.53,v,s*1.04,s*.17,s*1.08,0x73934c)
    if(n<.4)add(u,y-s*n*3,v+s*.52,s*.38,s*(1+6*n),s*.19,0x42654a,.09)
   }
  }
  for(let j=0;j<9;j++)add(cx+4*s+j*.68,0,cz+1+Math.sin(j)*1.3,1.6,1+j%3,1.8,0x617265,j*.6)
 }
 const ruins=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),blocks.length)
 blocks.forEach(([m,c],i)=>{ruins.setMatrixAt(i,m);ruins.setColorAt(i,new T.Color(c))})
 ruins.name='WhisperBelfry';scene.add(ruins)
}

// Forest layout, in world cells. Both mesh and navigation use the same paths.
const RKForest = (() => {
 const {sin,cos,abs,hypot,max,min}=Math;
 const crossings=[12,36], stream=z=>51+1.05*sin(z*.33);
 function build(d){
  d.spawn=[12,35]; d.boss=[77,10];
  d.paths=[
   [1.65,4,41,12,35,17,32,20,25,16,18,19,11,29,7,38,8,43,12,58,12,63,18,70,18,77,10],
   [1.55,17,32,25,35,29,41,38,42,44,36,57,36,62,30,63,18],
   [1.35,20,25,28,26,33,22,37,22,43,18,43,12],
   [1.3,33,22,37,30,35,36,38,42],
   [1.35,62,30,68,35,78,34,83,27,79,21,70,18],
   [1.25,16,18,10,17,6,21,7,26],
   [1.25,78,34,79,41,85,43],
   [1.4,77,10,82,7],
   ...[8,9,10,11,12].map(z=>[1.12,74,z,80,z])
  ];
  d.water=[['river',51,2.2,0]];
  const lines=[];
  for(const [r,...p] of d.paths) for(let i=2;i<p.length;i+=2){
   const [x,z,X,Z]=p.slice(i-2,i+2),a=X-x,b=Z-z;
   lines.push([x+.5,z+.5,a,b,a*a+b*b,r])
  }
  const clear=(x,z,r)=>lines.every(([u,v,a,b,l,w])=>{
   const t=max(0,min(1,((x-u)*a+(z-v)*b)/l));
   return hypot(x-u-t*a,z-v-t*b)>r+w+.45
  });
  const sites=[['bell',34,16,3.3,8],['arch',13.5,24,2.55,5],['arch',74,27,2.55,5],
    ['campfire',10,24,1,1],['tent',6,18,1.6,2],['tent',12,22,1.6,2],
    ['fall',stream(4),4,3.4,6],['arch',74,4,2.55,5]];
  const free=(x,z,r)=>clear(x,z,r)&&abs(x-stream(z))>3.1+r&&sites.every(([,a,b,s])=>hypot(x-a,z-b)>s+r);
  d.objects=d.objects.filter(o=>free(o.x,o.z,o.radius));
  for(let i=0;i<230;i++){
   const x=45+42*sin(i*31.32),z=25+21*cos(i*18.13);
   if(!free(x,z,1)||d.objects.some(o=>hypot(x-o.x,z-o.z)<2.9))continue;
   d.objects.push({type:'tree',x,z,radius:1,height:6+2*cos(i),v:0})
  }
  for(const [type,x,z,radius,height] of sites)d.objects.push({type,x,z,radius,height,v:0});
  for(const n of crossings)d.objects.push({type:'span',x:stream(n+.5),z:n+.5,radius:0,height:1.4,v:0});
  d.occluders=[];
 }
 function rise(x,z){
  const hill=(a,b,w,h)=>{let k=max(0,1-((x-a)**2+(z-b)**2)/(w*w));return h*k*k};
  return hill(34,16,16,4.1)+hill(76,24,11,2.4)+hill(11,9,10,1.7)+hill(43,41,8,1.2)
 }
 function draw(type,{B,C,O,K,fire,scene,T,motions,x,y,z,height}){
  const stone=[0x615e54,0x888476,0xa6a28b,0x767468],moss=0x658339,gold=0xc48234;
  if(type==='span'){
   for(let i=-10;i<=10;i++){
    let u=i*.4,b=height(x+u,z)-y+.065;
    B(i%3?0x95613c:0xb57b4a,u,b,0,.384,.12,3.85);
    for(let s of [-1,1]){
     if(i%5===0){C(0x553b2c,u,b+.27,1.92*s,.2,1.35,.2);C(0xe5a249,u,b+.83,1.92*s,.23,.09,.23)}
     B(0x72462b,u,b+.68,1.92*s,.43,.105,.13)
    }
   }
   for(let u of [-3.95,3.95]){B(0x492f22,u,1,1.93,.13,2,.13);fire(u,1.93,1.93,0xffac47,.58)}
  }
  if(type==='arch'||type==='bell'){
   const bell=type==='bell';
   for(const d of bell?[-1.48,1.48]:[0]){
    for(let s of [-1,1]){
     for(let i=-4;i<7;i++)B(stone[(i+4+(s+1))%4],s*1.65,i*.48+.22,d,i%6?.67:.95,.46,i%6?.83:1.05);
     B(0xb9ac90,s*1.65,3.37,d,1.06,.19,1.12)
    }
    for(let i=0;i<15;i++){
     const t=(i+.5)*Math.PI/15,a=1.65*cos(t),b=3.53+1.65*sin(t);
     B(stone[i%4],a,b,d,i===7?.99:.73,.337,.88,t);
     if(i%3!==0)O(moss,a,b+.32,d+.23,.78,.38,.71);
     for(let j=0;j<(i*7)%9;j++) O(j%2?0x486634:moss,a+.09*sin(j),b+.23-j*.2,d+.48,.23,.34,.18)
    }
   }
   if(bell){
    for(let i=0;i<5;i++) B(stone[i%4],0,5.68+i*.36,0,4.9-i*.86,.39,4.9-i*.86);
    C(gold,0,7.7,0,.09,1.8,.09);O(0xffc95a,0,8.3,0,.34,.53,.34);
    C(0x573421,0,4.45,0,.14,1.78,.14);
    for(let i=0;i<9;i++){let w=1.06+.6*(i/8)**3;C(i%4?gold:0xfacc67,0,3.83-.16*i,0,w,.173,w)}
    O(0x67331b,0,2.36,0,.35,.51,.35);
    for(let j=0;j<24;j++){let t=j*2.4;O(stone[j%4],2.48*sin(t),-1.55,2.38*cos(t),1.64,3.3,1.54);O(moss,2.48*sin(t),.02,2.38*cos(t),1.45,.42,1.21)}
   }
  }
  if(type==='fall'){
   for(let j=0;j<18;j++){let u=j%2?1:-1;O(stone[j%4],u*(2.2+j*.18),.6,-j*.27,3,9+4*sin(j),3.3);O(moss,u*(2.2+j*.18),4.08+1.75*sin(j),-j*.27,2.68,1.15,3.05)}
   for(let j=0;j<13;j++){B(j%3?0x4cabae:0x85d9d6,j*.31-1.86,2.33,.09*cos(j),.34,5.3,.45);O(0xd4f9ed,j*.31-1.86,.16,.25,.65,.56,.9)}
   const spray=new T.InstancedMesh(new T.BoxGeometry(.065,.58,.07),new T.MeshBasicMaterial({color:0xe5ffff}),55);
   const m=new T.Matrix4();spray.position.set(x,y,z+.39);scene.add(spray);spray.frustumCulled=false;
   motions.push(t=>{for(let j=0;j<55;j++)spray.setMatrixAt(j,m.makeTranslation(1.86*sin(j*8),5-(j*1.27+t*5)%5,.12*cos(j)));spray.instanceMatrix.needsUpdate=true})
  }
 }
 return {build,rise,draw}
})();
