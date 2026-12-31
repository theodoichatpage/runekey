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

// Primary trail ends at the arena. All additional trails meet a junction on the network.
const RKExpedition=(()=>{
 const plans={
 0:[[18,20,12,24,11,32,19,37,30,35,36,26,46,22,56,24,63,32,74,32],
 [18,20,26,20,32,26,30,35],[12,24,6,16,8,8],[26,20,34,11,46,10,51,15,46,22],[56,24,62,15,74,12,82,20,74,32],[63,32,52,41,42,40,36,26]],
 1:[[18,20,28,20,32,13,43,13,47,21,41,28,41,36,52,39,63,34,67,24,80,22],
 [18,20,13,25,7,25,7,38,23,38,28,31,28,20],[28,31,41,28],[47,21,58,21,58,10,71,7,79,12,80,22],[58,21,67,24],[63,34,72,42,83,39]],
 2:[[18,20,14,20,7,20,6,28,11,34,20,34,29,29,36,36,49,36,55,28,50,21,57,15,70,17,79,10],
 [18,20,24,14,30,15,29,29],[30,15,39,8,47,9,50,21],[36,36,31,43,20,44,20,34],[55,28,66,35,81,31,84,22,70,17]],
 4:[[18,20,18,10,19,5,30,6,36,12,35,22,43,27,52,23,60,29,62,38,75,38],
 [18,20,10,24,5,34,19,40,30,35,35,22],[18,20,26,27,30,35],[36,12,47,8,57,12,52,23],[60,29,71,19,82,22,84,33,75,38],[43,27,41,39,52,42,62,38]],
 5:[[18,20,9,27,12,35,26,40,39,37,44,27,38,19,41,10,53,7,65,13,70,23,82,26],
 [18,20,30,17,38,19],[30,17,24,7,11,6],[39,37,50,42,60,34,56,24,44,27],[60,34,72,38,82,26],[56,24,65,13]],
 6:[[18,20,25,24,30,19,30,12,41,12,46,20,42,28,50,36,63,36,70,27,67,16,77,10],
 [18,20,10,19,6,26,13,33,23,33,25,24],[23,33,32,42,43,41,50,36],[30,19,38,23,42,28],[46,20,55,16,60,8,67,16],[70,27,82,28,84,38,76,43]],
 8:[[18,20,11,24,8,33,15,41,29,41,34,33,31,22,36,14,48,9,59,13,56,24,64,29,78,29],
 [18,20,31,22],[34,33,45,35,56,24],[45,35,52,43,70,41,78,29],[59,13,70,7,81,13,78,29],[11,24,6,12,11,6]],
 9:[[18,20,22,27,13,27,13,37,26,37,31,31,39,31,39,41,58,41,58,27,68,27,68,13,80,13],
 [18,20,8,20,8,11,13,11],[22,27,31,27,31,14,39,14,39,31],[39,14,44,8,58,8,58,27],[68,27,76,34,83,34,83,24,80,13]],
 10:[[18,20,27,23,28,34,38,40,51,36,54,28,46,23,46,10,59,7,66,16,62,26,73,35],
 [18,20,10,17,5,25,11,36,28,34],[27,23,35,12,46,10],[38,40,39,28,46,23],[54,28,62,26],[66,16,78,13,84,23,73,35]],
 12:[[18,20,28,23,33,17,33,8,47,8,47,21,58,21,65,15,78,15],
 [18,20,9,22,6,34,18,40,30,35,28,23],[30,35,42,35,47,21],[42,35,51,42,65,42,71,31,58,21],[71,31,82,29,78,15],[33,17,40,18,47,21]],
 13:[[18,20,25,20,32,12,43,12,50,20,47,30,56,38,68,34,73,23,82,16],
 [18,20,10,24,10,35,20,40,31,33,25,20],[31,33,40,39,47,30],[50,20,61,19,66,9,76,6,82,16],[61,19,68,34],[73,23,84,32,82,41]],
 14:[[18,20,23,27,17,35,26,41,38,38,43,31,38,21,42,12,55,7,63,14,61,26,76,31],
 [18,20,9,22,5,30,17,35],[23,27,31,18,38,21],[43,31,50,37,59,40,76,31],[63,14,73,9,83,17,76,31],[50,37,61,26]],
 15:[[18,20,27,26,35,20,42,20,48,26,48,37,61,37,69,29,69,18,78,10],
 [18,20,9,24,9,36,21,40,27,26],[21,40,36,42,48,37],[35,20,34,10,43,6,53,11,48,26],[53,11,62,8,69,18],[69,29,80,37,85,23,78,10]],
 16:[[18,20,11,27,13,36,26,42,35,34,34,22,46,16,56,20,58,30,68,36,80,33],
 [18,20,26,17,34,22],[35,34,46,29,58,30],[46,16,42,7,57,6,68,13,73,23,80,33],[56,20,68,13],[11,27,5,19,6,10]],
 17:[[18,20,26,25,34,13,47,7,61,10,72,18,75,30,67,40,51,43,38,38,34,28,41,20,53,17,62,24,58,32,48,32,46,26],
 [18,20,9,24,8,36,23,41,38,38],[26,25,34,28],[34,13,41,20],[61,10,53,17],[75,30,62,24],[67,40,58,32],[72,18,82,11,85,6]]
 };
 const features={
  0:['target','flag','dummy'],1:['crop','mill','hay'],2:['reed','rock','bush'],4:['tent','flag','campfire'],5:['mill','hay','fence'],6:['palm','coral','wreck'],8:['remnant','palm','rock'],9:['root','cap','lily'],10:['gem','torch','cliff'],12:['column','torch','keep'],13:['isle','meteor','gem'],14:['rib','cliff','dragon'],15:['gem','throne','cliff'],16:['marble','cloud','sun'],17:['obelisk','gem','dial']
 };
 const waters={1:[['river',36,1.55,0]],5:[['river',52,1.8,0]],6:[['sea',16,0,0],['pool',33,30,7],['pool',61,25,8]],8:[['pool',21,12,5],['pool',44,23,7]],9:[['river',14,2,0],['pool',21,11,6],['pool',45,20,7],['pool',70,30,9]],10:[['river',49,2.1,0]],12:[['river',52,2.2,0]],15:[['pool',39,31,7],['pool',63,20,5]],16:[['river',49,1.7,0]]};
 function build(atlas){

 const snow=atlas[11];
 snow.paths.push([1.42,24,28,20,34,12,36,8,41,16,45,30,43,39,37,35,31],
 [1.37,39,37,49,42,61,41,70,35,67,24],[1.27,70,35,80,39,85,33,77,24]);

 for(const p of snow.paths)for(let i=1;i<p.length;i+=2)if(p[i+1]===3){
  if(p[i]===18)p[i]=19;
  if(p[i]===15)p[i+1]=2
 }
 const oldOcclusion=new Set(snow.occluders.map(i=>snow.objects[i]));
 snow.objects=snow.objects.filter(o=>(o.z===6&&[15,23].includes(o.x))||!snow.paths.some(([r,...p])=>{
  for(let i=2;i<p.length;i+=2){
   const [a,b,c,d]=p.slice(i-2,i+2),u=c-a,v=d-b,x=o.x-a-.5,z=o.z-b-.5;
   const t=Math.max(0,Math.min(1,(x*u+z*v)/(u*u+v*v)));
   if(Math.hypot(x-u*t,z-v*t)<r+o.radius+.23)return true
  }
  return false
 }));
 snow.occluders=snow.objects.flatMap((o,i)=>oldOcclusion.has(o)?[i]:[]);
 snow.expanded=true;
 const town=atlas[-1];
 town.paths.push([1.55,10,29,6,35,13,40,23,39,30,35,35,31],
 [1.5,27,20,29,26,39,26,42,20,35,15]);
 for(const [key,roads] of Object.entries(plans)){
  const z=+key,d=atlas[z],end=roads[0].slice(-2);
  d.boss=end;d.paths=roads.map((p,i)=>[i?1.37:1.58,...p]);
  for(let j=-2;j<=2;j++)d.paths.push([1.16,end[0]-3,end[1]+j,end[0]+3,end[1]+j]);
  if(waters[z])d.water=waters[z];
  const lines=[];
  for(const [r,...p] of d.paths)for(let i=2;i<p.length;i+=2){
   const [x,y,X,Y]=p.slice(i-2,i+2),a=X-x,b=Y-y;
   lines.push([x+.5,y+.5,a,b,a*a+b*b,r])
  }
  const clear=(x,y,r)=>lines.every(([u,v,a,b,l,w])=>{
   const t=Math.max(0,Math.min(1,((x-u)*a+(y-v)*b)/l));
   return Math.hypot(x-u-t*a,y-v-t*b)>r+w+.38
  });
  const keep=new Set(d.occluders.map(i=>d.objects[i]));
  d.objects=d.objects.filter(o=>clear(o.x,o.z,o.radius));
  d.occluders=d.objects.flatMap((o,i)=>keep.has(o)?[i]:[]);
  const kinds=features[z];
  for(let i=0,n=0;i<130&&n<15;i++){
   const t=kinds[n%3],orig=d.objects.find(o=>o.type===t);
   const radius=orig?.radius||1.3,x=31+(i*17.9)%54,y=5+(i*7.27)%39;
   if(!clear(x,y,radius)||d.objects.some(o=>Math.hypot(o.x-x,o.z-y)<o.radius+radius+1))continue;
   if(d.water.some(([k,a,b,c])=>k==='sea'?y<a:k==='river'?Math.abs(x-a)<b+1:Math.hypot(x-a,y-b)<c)&&!['lily','coral','isle','meteor'].includes(t))continue;
   d.objects.push({...orig,type:t,x,z:y,radius,height:orig?.height||2,v:orig?.v||0});n++
  }
  d.hills=roads[0].flatMap((a,i)=>i%4===2?[[a,roads[0][i+1],9+((z+i)%5),(.42+((z+i)%4)*.32)*([1,2,6,9].includes(z)?.28:1)]]:[]);
  d.expanded=true
 }
 }
 function rise(d,x,y){
  let h=0;
  for(const [a,b,r,s] of d.hills){let f=Math.max(0,1-((x-a)**2+(y-b)**2)/(r*r));h+=s*f*f}
  return h
 }
 function bridges(d,water,height,put,slab,merge){
  if(!d.water.length)return;
  const stone=[12,13,14,15,16,17].includes(d.zone),placed=new Set();
  for(const [r,...p]of d.paths.slice(0,-5))for(let i=2;i<p.length;i+=2){
   const [a,b,c,e]=p.slice(i-2,i+2),u=c-a,v=e-b,l=Math.hypot(u,v),n=Math.ceil(l/.47),yaw=Math.atan2(-v,u);
   for(let j=0;j<=n;j++){
    const x=a+.5+u*j/n,y=b+.5+v*j/n,k=Math.round(x*10)+','+Math.round(y*10);
    if(water(x,y)>.55||placed.has(k)||(d.zone===2&&Math.abs(y-20.5)<2))continue;
    placed.add(k);
    const h=height(x,y);
    put(slab,stone?(j%2?0x858298:0x9897a7):(j%3?0x97623f:0xc38a57),x,h+.065,y,l/n+.025,.16,2*r+.88,0,yaw);
    for(const side of [-1,1]){
     const m=side*(r+.47)/l,X=x-v*m,Y=y+u*m;
     put(slab,stone?0xcab788:0x643c29,X,h+.24,Y,l/n+.037,.24,.17,0,yaw);
     if(j%5===1)put(slab,stone?0x747181:0x493026,X,h+.36,Y,.26,1.05,.26,0,yaw)
    }
   }
  }
  if(placed.size)merge(true,{type:'span'})
 }

// Silhouettes behind the playable space. All parts merge into the existing static mesh batches.
function skyline(zone,{put,slab,log,stone,loop,T}){
 const box=(c,x,y,z,w,h,d,a=0)=>put(slab,c,x,y,z,w,h,d,a);
 const drum=(c,x,y,z,w,h)=>put(log,c,x,y,z,w,h,w);
 const peak=new T.CylinderGeometry(.025,.54,1,8);
 const jewel=(c,x,y,z,w,h,a=0)=>put(stone,c,x,y,z,w,h,w,a);
 const gilt=0xe3ae4e,ivory=0xede1c4,blue=0x344b84;
 function spire(x,z,h,w,c,roof){
  drum(c,x,h*.5-1,z,w,h+2);
  for(const k of [.28,.71,.94,1])drum(k===1?gilt:c,x,h*k,z,w*1.12,.19);
  for(let j=-1;j<=1;j++)box(0x283452,x+w*.31*j,h*.83,z+w*(j?.39:.5),.28,1.04,.19);
  put(peak,roof,x,h+w*.59,z,w*1.2,w*1.2,w*1.2);
  drum(gilt,x,h+w*1.22,z,.11,1.74);jewel(gilt,x,h+w*1.43,z,.41,.65)
 }
 function arcade(x,z,w,h,c,cap){
  for(let s of [-1,1]){
   const a=x+s*w/2;box(c,a,h*.5-1,z,1.25,h+2,1.64);
   for(let j=0;j<4;j++)box(j===3?cap:c,a,h*j/3,z,1.59,.28,1.87)
  }
  for(let i=0;i<19;i++){
   const a=(i+.5)*Math.PI/19;
   box(i===9?cap:c,x+w*.5*Math.cos(a),h+w*.5*Math.sin(a),z,i===9?1.54:1.04,w*.083,1.55,a)
  }
 }
 if([-1,12,15,16].includes(zone)){
  const dark=zone===12,c=dark?0x514962:zone===15?0x99dbf4:ivory,roof=dark?0x4a275d:zone===15?0x2e9ec9:blue;
  const mid=zone===-1?18:20;
  for(let i=-3;i<=3;i++){
   const a=mid+i*5.3,h=9-Math.abs(i)*1.38;
   box(c,a,h*.5-1,-6,5.36,h+2,5);
   for(let k=-1;k<=1;k++){box(roof,a+k*1.35,h-1.5,-3.47,.74,1.65,.17);box(gilt,a+k*1.35,h-2.37,-3.42,.93,.16,.22)}
   for(let j=0;j<5;j++)box(roof,a,h+j*.46,-6,5.55,.57,5.6-j*1.03);
   if(i)spire(a+Math.sign(i)*2.1,-3,h+1.6+(i%2?1.15:0),3.1,c,roof)
  }
  arcade(mid,-1.8,6,4,c,gilt);
  if(zone===-1){
  put(loop,gilt,mid,8.8,-2.9,4.5,4.5,4.5);
  put(log,roof,mid,8.8,-3.13,4.1,.21,4.1,0,0,Math.PI/2);
  for(let j=0;j<12;j++)box(gilt,mid+1.74*Math.sin(j*.524),8.8+1.74*Math.cos(j*.524),-2.94,.14,.44,.12,-j*.524);
  box(gilt,mid+.5,9.15,-2.8,1.61,.13,.16,.62);box(gilt,mid-.32,9.4,-2.8,.14,1.51,.17,.54)
  }else{
   const c=dark?0xb94996:zone===15?0x50cdea:gilt;
   put(loop,c,mid,8.5,-2.9,3.65,3.65,3.65);
   for(let i=0;i<8;i++)box(c,mid+1.26*Math.sin(i*.785),8.5+1.26*Math.cos(i*.785),-2.93,.31,1.85,.35,-i*.785);
   jewel(ivory,mid,8.5,-2.6,1.38,2.17)
  }
 }
 if(zone===4){
  arcade(18.5,10,6.8,4.5,0x948980,0xd9c39a);
  for(const x of [13.8,23.2])spire(x,10,7,3.95,0x887f70,0xa14a31)
 }
 if([0,1,2,3,5,6,8,9,10,11,14].includes(zone)){
  const colors={3:0x9e6638,6:0x625942,8:0xb66736,10:0x464052,11:0x8299b4,14:0x523936};
  for(let i=0;i<35;i++){
   const x=-13+i*3.4,z=-7-4*Math.cos(i*2.61),h=(5+3*Math.sin(i*.79)+2*Math.cos(i*3.5))*([8,10,11,14].includes(zone)?1.48:.66);
   if((zone===6||zone===5)&&i%10<7)continue;
   const c=colors[zone]||0x64665b;
   jewel(c,x,h*.23,z,8,h*1.75,.28*Math.sin(i));
   if(zone===8){for(let k=0;k<4;k++)drum(k%2?0xc77942:0xb66134,x,h*(.28+k*.22),z,6.8-k*.38,h*.245)}
   else if(zone!==10&&zone!==14)jewel(zone===11?0xeaf8ff:zone===3?0xbb6524:0x698736,x,h*.82,z,6.8,h*.58)
  }
 }
 if(zone===3)for(const x of [35,57,74])spire(x,-2,9+(x%4),4,0x837668,0x673e38);
 if(zone===11){arcade(58,1,7,5.1,0xb0c3ce,ivory);spire(63,1,7,2.85,0xb0c3ce,blue)}
 if(zone===8||zone===9)arcade(20,2,7,4.3,zone===8?0xcd8c55:0x697659,gilt);
 if(zone===13){
  for(let i=0;i<9;i++){
   const x=2+i*10,z=-6-6*Math.sin(i*4),y=2+2*Math.sin(i*2);
   jewel(0x463457,x,y-2,z,9,7);drum(0x766383,x,y+1,z,7.6,.7);
   if(i%2)arcade(x,z,3.3,4,0x796891,0xc587fc);
   else jewel(0xc15aff,x,y+3,z,1.27,5)
  }
 }
 if(zone===17){
  for(let i=0;i<6;i++){
   drum(i%2?0x3c3e5d:0x545479,18,1.6*i,-1,10-i*.7,1.67);
   drum(0x6bbdda,18,1.6*i+.75,-1,10.3-i*.7,.14)
  }
  jewel(0x58dafa,18,11.1,-1,2.4,5.2)
 }
 peak.dispose()
}
 return {build,rise,bridges,skyline}
})();
