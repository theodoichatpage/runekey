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
  init(z,{T,scene,camera,renderer}){const q=V[z];if(!q||!window.NUI)return;driftingLight(z,T,scene);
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
 if(typeof module!=='undefined')return require('./vung-ve/07.js')(require('./khuon-ve/07.json'),chartLines,deckLine,clearance);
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
 DawnQuay.build(atlas[-1]);loadCoral(atlas[6]);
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
  if(z===13)RKIslandField(d);
  d.expanded=true
 }
 }
 function rise(d,x,y){
  let h=0;
  for(const [a,b,r,s] of d.hills){let f=Math.max(0,1-((x-a)**2+(y-b)**2)/(r*r));h+=s*f*f}
  return h
 }
 function bridges(d,water,height,put,slab,merge){
  if(d.zone===6||!d.water.length)return;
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
 // Build distinct silhouettes from the actual player view, not a backdrop.
 if(zone===12){
  const basalt=0x393046,ash=0x615368,edge=0x98819a;
  for(const [x,z,h,w] of [[3,-4,6,3],[9,0,9,4],[13,-6,12,3],[22,-5,10,4],[27,-1,7,3.4],[31,-5,11,4.6],[43,-5,6,4],[57,-3,9,3.2],[70,-2,12,4],[82,-1,8,3]]){
   box(basalt,x,h/2-1,z,w,h+2,w);
   for(const a of [-1,1]){
    box(ash,x+a*w*.44,h*.49,z+w*.46,.56,h+.5,.8);
    put(peak,basalt,x+a*w*.44,h+1.05,z+w*.46,1.2,2.4,1.2)
   }
   for(let i=0;i<4;i++)box(i===3?edge:ash,x,h-i*.22,z,w+.7-i*.14,.16,w+.7-i*.14);
   for(let k=-1;k<=1;k++){
    box(0x1e142e,x+k*.68,h-2.15,z+w*.5,.44,1.98,.2);
    box(0xbb526c,x+k*.68,h-2.11,z+w*.5+.1,.15,1.45,.08);
    box(ash,x+k*w*.39,h+.29,z+w*.49,w*.23,.61,.55)
   }
   put(peak,0x352145,x,h+w*.61,z,w,w*1.22,w);
   drum(gilt,x,h+w*1.3,z,.1,1.25);
   box(0x781e3e,x,h-4.87,z+w*.54,1.12,2.39,.08);
   box(gilt,x,h-4.9,z+w*.56,.53,.53,.09,.785)
  }
  for(const x of [5,24,34,48,62,75])arcade(x,-3,6.7,3.1,ash,edge);
  for(const x of [8,23,65])for(let j=0;j<22;j++){
   const a=j/21;
   put(loop,0x292135,x+a*6.5,6.7-7*a*(1-a),2,.49,.31,.45,0,j%2*.95)
  }
 }
 if(zone===15){
  const ice=0x75bcd9, snow=0xe4fcff;
  for(const [x,h,w] of [[6,7,3],[11,10,3],[17,13,3],[21,11,2.5],[26,9,3],[33,6,2],[49,8,3],[61,10,3],[72,7,4],[81,13,3]]){
   const z=-3+Math.cos(x)*2;
   for(let j=-2;j<=2;j++){
    const a=x+j*w*.45,b=h*(1-.19*Math.abs(j)),d=w*(j?.42:.74);
    drum(j%2?ice:0xade8fc,a,b*.38-1,z,d,b*.76+2);
    put(peak,j%2?0xa6ddff:snow,a,b*.93,z,d,b*.4,d);
    for(const f of [.32,.7,.74])drum(f===.74?gilt:snow,a,b*f,z,d+.18,.16);
    box(0x3269a7,a,b*.53,z+d*.5,d*.44,b*.24,.12);
    box(0xc8faff,a,b*.54,z+d*.5+.07,.09,b*.22,.08)
   }
  }
  for(const x of [5,12,25,32,45,52,59,66,73,80]){arcade(x,1,7,2.1,ice,snow);
   for(let i=0;i<9;i++)put(peak,snow,x-2+i*.5,4.4-.08*(i-4)**2,1.49,.32,-.8-.44*Math.cos(i*5),.32)
  }
 }
 if(zone===16){
  for(const [x,z,r,h]of [[6,-1,4.8,3],[23,-5,6,5],[34,-1,3.7,2],[51,0,4.8,3],[73,-4,6,4]]){
   for(let j=0;j<3;j++)drum(j===1?gilt:ivory,x,h+j*.32,z,2*r+.8-j*.39,.38);
   for(let i=0;i<10;i++){
    const a=i*Math.PI/5,X=x+(r-.61)*Math.sin(a),Z=z+(r-.61)*Math.cos(a);
    drum(ivory,X,h+2.8,Z,.59,4.5);
    for(const b of [.73,4.73,5])drum(gilt,X,h+b,Z,.83,.23);
    jewel(0xf5efff,X,h-1.25+.49*Math.sin(i),Z,4.7,3.6)
   }
   drum(ivory,x,h+5.25,z,2*r+.31,.62);drum(gilt,x,h+5.63,z,2*r+.46,.21);
   for(let i=0;i<8;i++)drum(i%3?0xe5ae4b:0xffdf91,x,h+5.85+i*.36,z,2*r*Math.sqrt(1-(i/8)**2),.42);
   drum(gilt,x,h+9,z,.17,2.04);jewel(ivory,x,h+9.6,z,.75,1.19)
  }
 }
 // Thành Bình Minh: tường, tháp và cung điện nằm trong DawnQuay, không dựng thêm ở đây
 if(zone===4){
  arcade(18.5,10,6.8,4.5,0x948980,0xd9c39a);
  for(const x of [13.8,23.2])spire(x,10,7,3.95,0x887f70,0xa14a31)
 }
 if([0,1,2,3,5,8,9,10,11,14].includes(zone)){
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

// One transparent batch for falling chips, rising sparks or passing cloud ribbons.
function driftingLight(z,T,scene){
 const palette={12:0xff7957,13:0xcc8bff,14:0xffba4b,15:0xd2ffff,16:0xffefbf,17:0x67eaff};
 if(!palette[z])return;
 const count=88,glass=z===15,wind=z===16;
 const shape=new T.PlaneGeometry(1,1);
 const mat=new T.MeshBasicMaterial({color:palette[z],transparent:true,opacity:wind?.36:.79,depthWrite:false,blending:T.AdditiveBlending});
 const dust=new T.InstancedMesh(shape,mat,count),m=new T.Matrix4();
 dust.name='Daylight motes';dust.frustumCulled=false;dust.instanceMatrix.setUsage(T.DynamicDrawUsage);
 dust.onBeforeRender=(_r,_s,camera)=>{
  const time=performance.now()*.001;
  for(let i=0;i<count;i++){
   const f=(i*.618+time*(.052+.021*(i%5)))%1;
   const x=camera.position.x-16+((i*17.51-camera.position.x+320+(wind?time*.8:Math.sin(time+i)))%32);
   const y=.4+(glass?1-f:f)*8;
   const a=Math.sin(Math.PI*f)*(.043+.018*(i%4));
   m.makeScale(wind?a*2.6:a,wind?a*.43:a,1);
   m.setPosition(x,y,camera.position.z-8-(i*3.79)%22);
   dust.setMatrixAt(i,m)
  }
  dust.instanceMatrix.needsUpdate=true
 };
 scene.add(dust)
}
// Signed shoreline shared by the scene, bridges, vegetation and the navigation map.
function RKIslandField(d){
 const islands=
 [[17,20,8,6],[13,36,9,6],[29,32,5,6],[37,12,9,6],[49,23,6,7],[56,38,7,5],[64,11,5,6],[69,31,5,7],[81,14,6,7],[82,39,5,6]];
 const width=360,height=200,data=new Uint8Array(width*height);
 for(let j=0;j<height;j++)for(let i=0;i<width;i++){
  const x=(i+.5)/4,y=(j+.5)/4;
  let v=-5;
  for(const [a,b,w,h] of islands){
   const u=(x-a)/w,r=(y-b)/h;
   v=Math.max(v,(1-Math.sqrt(u*u+r*r))*Math.min(w,h))
  }
  v+=.5*Math.sin(x*.94+y*.55)+.26*Math.cos(y*1.62-x*.3)+.2*Math.sin(y*2.7+x*1.6);
  data[j*width+i]=Math.max(0,Math.min(255,Math.round(128+v*32)))
 }
 d.coast={data,width,height,at(x,z){
  if(x<0||x>=90||z<0||z>=50)return -4;
  return (data[Math.floor(z*4)*width+Math.floor(x*4)]-128)/32
 }};
}
function loadCoral(d){
 const {shore}=CoralChart,paths=chartLines(CoralChart,1.6),spawn=[8,42],boss=[78,7]
 const objects=CoralChart.objects.filter(o=>clearance(paths,o.x,o.z)>o.radius+.21)
 const decks=CoralChart.cau.map((p,i)=>[i===3?'stair':'timber',deckLine(p)])
 CoralChart.decks=decks
 const land=shore.split('')
 for(let k=0;k<4500;k++){
  const x=k%90+.5,z=(k/90|0)+.5
  if(clearance(paths,x,z)<.1)land[k]='1'
  if(decks.some(([t,p])=>t!=='stair'&&p.slice(3,-3).some(([a,b])=>Math.hypot(a-x,b-z)<1.65)))land[k]='0'
 }
 Object.assign(d,{paths,spawn,boss,objects,expanded:true,hills:[],water:[['coast']],occluders:objects.map((_,i)=>i)})
 const data=new Uint8Array(4500)
 for(let k=0;k<data.length;k++){
  let s=4
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
   const n=k+i+90*j
   if(land[n]&&land[n]!==land[k]&&Math.abs(n%90-k%90)<5)s=Math.min(s,Math.hypot(i,j)-.5)
  }
  data[k]=Math.min(255,128+Math.round((land[k]==='1'?32:-32)*s))
 }
 d.coast={data,width:90,height:50,at(x,z){
  return x>=0&&x<90&&z>=0&&z<50?(data[Math.floor(z)*90+Math.floor(x)]-128)/32:-4
 }}
}
function coralRise(){return 0}
const coralHuts=[[79.2,4.3],[80.1,33.8]];
function coralCoast({put,T,stone,slab,log,merge,height,scene,motions}){
 const {sin,cos,PI}=Math;
 const box=(c,x,y,z,w,h,d,a=0)=>put(slab,c,x,y,z,w,h,d,a);
 const rock=(c,x,y,z,w,h,d,a=0)=>put(stone,c,x,y,z,w,h,d,a,x*2);
 const limestone=[0x67636a,0xa99d89,0xccb996,0x94877b,0xdacdad];
 const greens=[0x387849,0x69943b,0x95b83b,0x416e37];
 const sand=0xf2d69e;
 const foliage=(x,y,z,r,i)=>{
  for(let j=0;j<5;j++)rock(greens[(i+j)%4],x+r*.42*cos(j*5),y+.17*sin(j),z+r*.44*sin(j*5),r*.86,r*.62,r*.8,j);
  if(i%3===0)for(let j=0;j<6;j++)rock(j%2?0xff7669:0xffdf63,x+sin(j)*r*.54,y+.25,z+r*.43*cos(j),.19,.21,.21)
 }
 function palm(x,y,z,h){
  for(let j=0;j<10;j++)put(log,j%2?0x93582e:0x593925,x+.4*sin(j*.19),y+j*h*.1,z,.34-j*.01,h*.118,.34-j*.01,-.14);
  for(let j=0;j<9;j++){
   let a=j*2.4;
   for(let k=0;k<4;k++){
    const r=.22+k*.51;
    put(slab,greens[(j+k)%4],x+.4+r*cos(a),y+h+.12*k-.105*k*k+.28*sin(j*8),z-r*sin(a),.73,.15,.64-k*.106,.27-k*.32,a)
   }
  }
 }
 // Cave mouth at (8,32). Deep blue nested stone tunnel with a recessed pool.
 const cx=13.05,cz=37.5;
 for(let j=0;j<5;j++){
  let r=3.32-j*.21;
  for(let i=0;i<=16;i++){
   const a=i*PI/16;
   rock(j===0?limestone[i%5]:j<3?0x544e50:0x253941,cx+cos(a)*r,1.1+sin(a)*r*1.1,cz-j*.93,1.75,.94+.97*(1-j*.12),2.26,a);
   if(!j&&i>1&&i<15&&i%3!==0)foliage(cx+cos(a)*r*1.09,2+sin(a)*r*1.1,cz+.2,1.12,i)
  }
  for(let s of [-1,1])rock(0x756858,cx+s*r,.27,cz-j*.93,1.92,2.83,2.1)
 }
 for(let i=0;i<5;i++)rock([0x101929,0x112a39,0x134458,0x126477,0x18a9ae][i],cx,.12,cz-4.5+i*.24,8-i*1.08,8-i*1.51,1.11);
 for(let j=0;j<18;j++){
  const side=j%2?1:-1,x=cx+side*(4.12+(j%5)*.69),z=cz-1+2.08*cos(j*4),h=4.5+2*sin(j*1.36);
  rock(limestone[j%5],x,h*.29,z,3.42,h*1.63,3.55,.21*sin(j));foliage(x,h*.98,z,1.74,j)
 }
 for(let s of [-1,1]){
  palm(cx+s*5.1,3.58,cz,s===1?3.1:4.15);
  for(let j=0;j<14;j++){
   const x=cx+s*(3.15+Math.abs(sin(j))*2.6),z=cz+1.2+j*.29;
   rock(limestone[j%5],x,.27,z,1.24,.38+1.3*Math.abs(sin(j*3)),1.19);
   if(j%2===0)foliage(x,.83,z,.77,j)
  }
 }
 for(let j=0;j<11;j++){
  let x=cx-2.8+j*.56;
  rock(0x85796f,x,3.63-.18*(x-cx)**2,cz,.36,1.05+.52*cos(j*4),.39);
  if(j%3===1)for(let k=0;k<5;k++)rock(greens[k%4],x+.04*k,4-k*.27,cz+.84,.21,.4,.23)
 }
 merge(true,{type:'cave'});
 // Planks follow the fitted image-space deck rather than a second route.
 // The north-west natural arch is a landmark over open water, not a road.
 for(let i=0;i<=36;i++){
  const a=PI*i/36,x=17.1+7.15*cos(a),y=6.75*sin(a)
  for(let j=-2;j<=2;j++)rock(limestone[(i+j+5)%5],x,y+.17*sin(i+j),7+j*.82,2.55,2.36,1.74,a)
  if(i%2===1)foliage(x,y+1.28,7.74,1.78,i)
 }
 merge(true,{type:'arch'})
 for(const [type,deck]of CoralChart.decks){
  const arch=type==='arch',pier=type==='pier',half=arch?1.87:pier?2:1.5
  for(let j=1;j<deck.length;j++){
   const [x0,z0]=deck[j-1],[x1,z1]=deck[j],x=(x0+x1)/2,z=(z0+z1)/2
   const yaw=Math.atan2(z0-z1,x1-x0),len=Math.hypot(x1-x0,z1-z0),h=height(x,z)
   put(slab,arch?limestone[j%5]:j%3?0xb87544:0xd39a58,x,h-.04,z,len+.095,.24,half*2,0,yaw)
   for(const side of [-1,1]){
    const X=x+side*half*sin(yaw),Z=z+side*half*cos(yaw)
    if(arch){
     const bottom=Math.max(-.48,2.58*Math.sqrt(Math.max(0,1-((x-18.4)/6)**2))-.3)
     const depth=Math.max(.39,h-bottom)
     rock(limestone[j%5],X,h-depth*.5,Z,.94,depth+.62,1.06,.13*sin(j))
     if(j%4===1)foliage(X,h+.27,Z,.84,j)
    }else{
     if(j%6===1)put(log,0x563120,X,h-.21,Z,.2,2.37,.2)
     if(!pier)put(slab,0x744124,X,h+.78,Z,len+.06,.12,.12,0,yaw)
    }
   }
  }
 }
 merge(true,{type:'span'});
 // Reef shelves, fishing huts on stilts and wooden landing piers.
 for(const [x,z] of coralHuts){
  for(const s of [-1,1])for(const t of [-1,1])put(log,0x5c3529,x+s*1.72,1.3,z+t*1.42,.21,3.7,.21);
  for(let j=-6;j<=6;j++)box(j%2?0x96613c:0xc88c54,x+j*.37,.56,z,.36,.19,4.2);
  for(let j=0;j<8;j++)put(log,j%2?0xe5af5e:0xc08543,x,3+j*.21,z,6-j*.65,.31,6-j*.65);
  box(0x823e25,x,2.54,z-1.35,3.48,.25,.34);
  box(0xffd682,x+.95,2.31,z+1.37,.31,.54,.31);
  for(let j=0;j<6;j++)box(0xb67b40,x,.52-j*.076,z+2.2+j*.27,1.87,.12,.29)
 }
 merge();
 const glow=new T.Mesh(new T.PlaneGeometry(4.6,3.2),new T.ShaderMaterial({
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{pulse:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 v;uniform float pulse;void main(){vec2 p=v-vec2(.5,.17);float a=max(0.,1.-length(p*vec2(2.,1.35)));gl_FragColor=vec4(.05,.88,1.,a*a*(.9+.1*sin(pulse*3.)));}'
 }));
 glow.position.set(cx,1.56,cz-1.4);scene.add(glow);
 const cave=scene.children.find(m=>m.userData.foreground93?.type==='cave');
 motions.push(t=>{glow.visible=cave?.visible;glow.material.uniforms.pulse.value=t});
}

// Dawn Town. The same winding canal drives terrain shading, the quays and the walking grid.
/* Thành Bình Minh dựng theo hình vẽ choi/atlas-dawn/18.jpg. TownChart: tọa độ % của hình. Nhà, tường, cổng: tọa độ ô (90x50). */
const TownChart={"duong":[[30,100,30,72,27,67,30,62,37,58,44,58,49,52,51,48],[37,58,31,52,25,45,17,37,14,30,20,26,20,17],[27,67,21,65,17,59,15,53],[57,27,57,23,57.5,18],[48,38,41,39,36,34,34,28,37,24],[68,34,73,28,76,25,82,21],[66,48,76,48,84,49,88,50],[59.5,51,60,58,59,65,55,70,49,74,45,71],[68,60,72,62,80,62,83,56,84,49],[62,80,66,74],[76,75,82,73,88,73,90,68,95,60.5,97,54,98.6,54]],"cau":[[60,59,68,60],[66,74,71,71,76,75],[88,50,97,54]],"vong":[58.5,40,10.5,12.5]};
const DawnQuay=(()=>{
 const {sin,cos,PI,abs,max,min,hypot,atan2}=Math;
 const px=p=>p.map((v,i)=>v*(i%2?50/875:90/1400)); // điểm đo trên hình 1400x875
 const pond=px([1400,420,1345,425,1340,455,1250,480,1195,475,1185,530,1130,560,1010,560,955,535,950,520,865,530,865,560,895,590,890,620,840,640,770,665,720,690,745,710,830,700,865,695,905,655,915,700,930,730,1020,728,1055,665,1075,630,1130,612,1165,575,1225,545,1265,505,1330,480,1400,465]);
 const plaza=[52.65,20,9.1,5.9],HI=2.4;
 const lift=[.95,1.5,1.2];let decks=[],lines=[];
 const smooth=(a,b,v)=>{v=max(0,min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
 function inside(x,z){let r=false;for(let i=0,j=pond.length-2;i<pond.length;j=i,i+=2){const a=pond[i],b=pond[i+1],c=pond[j],d=pond[j+1];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)r=!r}return r}
 function deck(x,z){let h=0;
  decks.forEach((p,k)=>{if(x<p.a-2.4||x>p.b+2.4||z<p.c-2.4||z>p.d+2.4)return;let m=9,s=0;p.forEach(([a,b],i)=>{const q=hypot(a-x,b-z);if(q<m){m=q;s=i/(p.length-1)}});h=max(h,lift[k]*4*s*(1-s)*(1-smooth(1.95,2.35,m)))});return h}
 const terrace=(x,z)=>HI*smooth(0,1,(13.6-z)/4.1)*smooth(29,33,x)*(1-smooth(75,79,x));
 const rise=(x,z)=>max(deck(x,z),terrace(x,z));
 const oval=(x,z,k=1)=>hypot((x-plaza[0])/plaza[2],(z-plaza[1])/plaza[3])<k;
 function tile(x,z){
  const u=(x-plaza[0])/plaza[2],v=(z-plaza[1])/plaza[3],r=hypot(u,v),n=abs(floor(x*3)*7+floor(z*3)*5)%4;
  if(r<1.13){const a=atan2(v,u)*8/PI;if(r>1.02)return['#a68c68','#b39a74'][n%2];if(r>.93)return'#d8bd8c';
   if(r>.5&&r<.86&&abs(a-Math.round(a))<.32*(.9-r)/.4)return Math.round(a)%2?'#58709f':'#7d92b5';if(abs(r-.48)<.03)return'#c08f45';
   return['#e7d3ab','#dfc79b','#ecdab5','#d9c194'][n]}
  if(clearance(lines,x,z)<.75)return['#cbb28b','#bfa47d','#d6bf98','#c4aa83'][n];return null}
 const floor=Math.floor;
 // [x, z, rộng, sâu, kiểu mái, biển hiệu]: vị trí chân nhà đo từ hình
 const NHA=[[13.4,12.4,3.8,3,0],[22.7,12.4,3.8,3,1,3],[27.2,12.2,4,3,2],[8.2,12.6,3.6,3,3],[17.6,17.9,4.6,3.6,0],[21.9,19.2,4.2,3.4,1],[26.4,20.6,4.2,3.4,0],[31.5,23.9,4.2,3.4,1],[36.4,25.9,4.6,3.6,0,1],
  [7.6,18.4,4.4,3.6,1],[9.8,22.4,4.6,3.4,0],[13.2,25,5,3.8,1],[5.6,25.7,3.6,3.2,0],[9.6,29.4,4.2,3.4,1],[11.6,33.6,4.4,3.6,0],[17.4,36.4,4,3,1],[21.2,28.2,5.4,3.8,0],
  [40.6,33.3,5.2,3.8,1],[45.6,30.9,4.2,3.2,0],[35.2,34.3,3.6,3,1],[82.6,32.6,3,2.6,0],[67,27.6,4.8,3.2,0,2]];
 // tường thành: đỉnh có tháp canh
 const TUONG=[px([225,80,170,55,130,65,100,140,35,235,28,330,28,420,32,500,65,585,155,655,322,660]),px([518,660,585,672,650,668,660,745,752,765,845,785,940,765,1000,745]),px([1085,700,1160,690,1240,695,1325,610,1396,590]),px([335,80,400,75,480,110]),px([1140,55,1220,75,1315,95,1385,110,1388,200])];
 function build(d){
  decks=TownChart.cau.map(p=>{const q=deckLine(p);q.a=min(...q.map(v=>v[0]));q.b=max(...q.map(v=>v[0]));q.c=min(...q.map(v=>v[1]));q.d=max(...q.map(v=>v[1]));return q});
  lines=chartLines(TownChart,1.5);lines[3][0]=2.3;d.objects=[];
  for(let k=-2;k<=2;k++){const w=7.4*Math.sqrt(1-(k*1.95/6.2)**2);lines.push([1.75,plaza[0]-w-.5,plaza[1]+k*1.95-.5,plaza[0]+w-.5,plaza[1]+k*1.95-.5])}
  d.paths=lines;d.spawn=[52,25];d.boss=[52,10];d.expanded=false;d.water=[['coast']];
  const add=(type,x,z,radius,height,v=0,o={})=>d.objects.push({type,x,z,radius,height,v,...o});
  const nha=NHA.map(n=>[...n]);
  for(let t=0;t<60;t++)nha.forEach((n,i)=>{const r=min(n[2],n[3])*.5+.35,c=clearance(lines,n[0],n[1]);
   if(c<r){const gx=clearance(lines,n[0]+.1,n[1])-c,gz=clearance(lines,n[0],n[1]+.1)-c,l=hypot(gx,gz)||1;n[0]+=.12*gx/l;n[1]+=.12*gz/l}
   nha.forEach((m,j)=>{const dx=n[0]-m[0],dz=n[1]-m[1],q=hypot(dx,dz*1.15);if(i!==j&&q<4&&q>.01){n[0]+=.05*dx/q;n[1]+=.05*dz/q}})});
  for(const [x,z,w,l,v,b] of nha)add('cot',x,z,min(w,l)*.5,5.6,v,{w,l,b});
  add('tp_palace',51.4,4.7,4,14);add('tp_fountain',52.65,19.6,2.05,4);add('tp_chapel',69.4,18.4,3.6,9,0,{b:0});
  add('southgate',27,42.3,.1,8);add('westgate',18,6.4,.1,6);add('roofbridge',83.2,26,0,5);add('tp_cascade',41,13.6,.1,4);
  add('forge',31.6,32.6,.85,2.8);add('well',30.6,36.6,1.1,3);add('stall',33.4,32.4,1.1,2.4);
  for(const [x,z] of [[47,36.3-2.9],[50.9,32.2],[72.6,27.8],[73.2,29]])add('tro',x,z,.7,2.3);
  for(const [a,b] of [[33.6,38.6],[39.2,47.9],[55.6,66],[66.4,73.6]])add('tp_retain',(a+b)/2,13.3,.2,2.8,0,{w:b-a});
  for(const w of TUONG)for(let i=0;i<w.length;i+=2){add('tp_tower',w[i],w[i+1],1.1,4.8);
   if(i){const a=w[i-2],b=w[i-1],n=Math.ceil(hypot(w[i]-a,w[i+1]-b)/5.5);for(let j=0;j<n;j++)add('tp_rampart',a+(w[i]-a)*(j+.5)/n,b+(w[i+1]-b)*(j+.5)/n,.5,3.4,0,{ux:(w[i]-a)/n,uz:(w[i+1]-b)/n})}}
  for(const [x,z,w,ry] of [[80,19,13,0],[80,13,13,0]])for(let i=0;i<4;i++)add('fence',x-4.8+i*3.2,z,.3,1.1);
  add('target',75.6,14.7,.5,2);add('target',77.4,14.2,.5,2);add('dummy',79,16.4,.4,2);add('dummy',81,16.6,.4,2);add('tent',84,14.4,1.4,3);add('tp_horse',82.6,17.5,.6,1.8,0);add('tp_horse',84.9,17.2,.6,1.8,1);
  const lamp=[[45.4,17.6],[59.9,17.6],[45.6,23.2],[59.7,23.2],[49.6,26.7],[55.6,27.2],[31.2,26.2],[36.6,31],[24.8,36.4],[29.2,39.4],[15.6,19],[62.4,26],[73.9,33.2],[78.6,27.2]];for(const [x,z]of lamp)if(clearance(lines,x,z)>.3)add('lamp',x,z,.28,2.5);
  const green=[[1.6,3],[3.4,8.4],[5.2,1.6],[10.6,9.6],[25,3.4],[29.6,6.4],[28,1.4],[33.2,2.4],[36.8,10.2],[24.3,16],[25.2,17.2],[30.4,19.4],[4.8,21.5],[18.9,24.4],[27.6,27.8+1.2],[5.2,30.6],[7.4,36.2],[14.6,37.4],[33.8,37.4],[36.6,37.6],[48,29.4],[57.6,30.5],[60.6,12],[64.6,11.6],[73.8,6.4],[78.4,8.4],[70.6,8.4],[86.8,10],[76.8,21.2],[82.6,21],[86,19.6],[3,42.4],[11,46.4],[18,45.6],[35.2,46.6],[42.6,47.4],[60.6,48],[70.6,45.6],[72.6,41],[79.4,46.2],[86.4,44.4],[87.4,36.6],[78.2,30.6],[2,47.6],[66,47],[14,3],[64,2],[82,3]];
  const pink=[[2.4,22],[11.6,8.8],[62.6,2.6],[70.8,3.4],[86.4,12.4],[73.2,25.8],[76.8,34.2],[85.4,30.6],[66.6,42.6],[68.8,41.4],[79.2,19.6],[36,18.6],[9.2,40.6]];
  for(const [L,t] of [[green,'tree'],[pink,'bloom']])L.forEach(([x,z],i)=>{if(clearance(lines,x,z)>.9&&!inside(x,z)&&!nha.some(n=>hypot(n[0]-x,n[1]-z)<2.5))add(t,x,z,.65,t==='tree'?5.2+i%4*.8:5.2,i%4)});
  for(const [x,z] of [[33.4,9.6],[35,8.8],[40,9.4],[42.2,8.6],[60.8,8.8],[62.8,9.4],[59.4,14.6],[46.4,14.6],[25.6,9.4],[20.8,9.3],[15.2,9.2],[65.4,21.6],[73.4,21.4],[35.8,42.6],[39,42.2],[43.2,42.8],[19.4,42],[12.2,42.4],[82,41.6]])if(clearance(lines,x,z)>.45)add('tp_cypress',x,z,.45,3.6);
  d.occluders=d.objects.map((_,i)=>i).filter(i=>d.objects[i].type!=='fence');
  const land=new Uint8Array(4500).fill(1),data=new Uint8Array(4500);
  for(let k=0;k<4500;k++){const x=k%90+.5,z=floor(k/90)+.5;if(inside(x,z)&&(clearance(lines.slice(0,TownChart.duong.length),x,z)>.25||deck(x,z)>.3))land[k]=0}
  for(let k=0;k<4500;k++){let s=4;for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){const n=k+i+90*j;if(n>=0&&n<4500&&land[n]!==land[k]&&abs(n%90-k%90)<5)s=min(s,hypot(i,j)-.5)}data[k]=max(0,min(255,128+Math.round((land[k]?32:-32)*s)))}
  d.coast={data,width:90,height:50,at:(x,z)=>x>=0&&x<90&&z>=0&&z<50?(data[floor(z)*90+floor(x)]-128)/32:4};
 }
 const cream=0xf1dfb8,ivory=0xf6e7c4,edge=0xc6a673,gold=0xe5a63c,blue=0x2c4fa6,blue2=0x3a63bd,oak=0x5d3823,rock=0xb9a88c,rock2=0xa39378,leafA=0x4d7f34,leafB=0x74a344;
 function prop(type,{B,C,O,P,K,x,y,z,T,scene,motions,loop,item}){
  const hoa=(a,b,d,n=0)=>{O(n%2?leafA:leafB,a,b,d,.62,.5,.5);for(let k=0;k<3;k++)O([0xff86ae,0xffdc74,0xf7e6ff,0xe96a62][(k+n)%4],a+.2*cos(k*2.1+n),b+.2,d+.14*sin(k*2.1)+.12,.18,.18,.18)};
  const co=(a,b,d,s=1)=>{B(blue,a,b,d,.66*s,1.7*s,.08);B(gold,a,b+.86*s,d+.02,.84*s,.1,.12);O(gold,a,b+.14*s,d+.06,.34*s,.34*s,.08);B(gold,a,b-.84*s,d+.02,.66*s,.09,.1)};
  const cua=(a,b,d,w=.62,h=1.1)=>{B(edge,a,b,d,w+.2,h+.2,.1);B(0x355a86,a,b,d+.05,w,h,.08);B(0xffd985,a,b-.1*h,d+.08,w*.7,h*.6,.05);B(edge,a,b,d+.1,.07,h,.05)};
  const thap=(a,d,h,r,m=blue)=>{C(cream,a,h/2,d,r*2,h,r*2);C(edge,a,.2,d,r*2.2,.4,r*2.2);C(gold,a,h,d,r*2.24,.2,r*2.24);C(edge,a,h*.6,d,r*2.1,.12,r*2.1);K(m,a,h+r*1.6,d,r*2.6,r*3.1,r*2.6);C(gold,a,h+r*3.4,d,.08,1,.08);O(gold,a,h+r*3.15,d,.24,.24,.24);cua(a,h*.76,d+r*.97,.42,.8)};
  if(type==='tp_palace'){
   const than=(a,w,h,d,m)=>{B(cream,a,h/2,0,w,h,d);B(edge,a,.25,.05,w+.3,.5,d+.2);B(edge,a,h,0,w+.4,.24,d+.4);for(let j=0;j<8;j++)B(j%2?blue:blue2,a,h+.2+j*.24,0,w+.3-j*.1,.26,d+.5-j*(d*.115));B(gold,a,h+2.16,0,w-.5,.12,.2)};
   for(const s of [-1,1]){than(s*8.6,8.4,3.6,3.6);for(let i=0;i<5;i++){cua(s*(5.4+i*1.6),2.1,1.86,.74,1.7);B(edge,s*(4.6+i*1.6),1.8,1.9,.22,3.5,.24)}
    than(s*16,6.2,2.6,3);for(let i=0;i<4;i++){B(0x4c3b44,s*(13.8+i*1.45),1.05,1.5,.86,1.9,.16);C(cream,s*(13.1+i*1.45),1.15,1.75,.24,2.3,.24)}
    thap(s*4.7,1.4,7,1,blue);thap(s*12.9,.9,5.6,1.05,blue);thap(s*19.3,.4,4.6,1.15,blue);co(s*3.5,3,2.36,1.1);
    for(let i=0;i<7;i++)hoa(s*(4+i*2.2),.35,3.1,i)
    C(ivory,s*3.9,.7,4.1,1,1.4,1);C(ivory,s*3.9,2,4.1,.5,1.5,.5);O(ivory,s*3.9,2.95,4.1,.46,.52,.46);P(loop,gold,s*3.9,3.6,4.1,1.15,1.15,1.15);P(loop,gold,s*3.9,3.6,4.1,1.15,1.15,1.15,0,1.1)}
   B(cream,0,3.6,.6,7.2,7.2,4);B(edge,0,.25,.7,7.5,.5,4.2);B(edge,0,7.1,.6,7.6,.24,4.4);
   for(let j=0;j<12;j++){B(cream,0,7.2+j*.27,2.4,6.9-j*.56,.3,.4);B(j%2?blue:blue2,0,7.36+j*.29,.4,7.7-j*.6,.32,3.8)}
   for(const s of [-1,1])for(let j=0;j<12;j++)B(gold,s*(3.65-j*.29),7.3+j*.28,2.66,.36,.22,.2,-s*.76);
   C(cream,0,9.6,-.6,2.9,4,2.9);C(gold,0,11.6,-.6,3.2,.22,3.2);K(blue,0,13.3,-.6,3.5,3.4,3.5);C(gold,0,15.5,-.6,.12,1.5,.12);O(gold,0,14.9,-.6,.4,.4,.4);
   const v=(c,w,d)=>P(loop,c,0,5.35,d,w,w,1.6),dia=(c,w,d,t=.12)=>C(c,0,5.35,d,w,t,w,0,0,PI/2);
   dia(gold,4.5,2.62,.16);dia(0x1e3f86,3.9,2.7,.16);dia(0x2f66ad,2.7,2.76,.14);dia(gold,1,2.82,.16);v(gold,4.5,2.78);v(gold,3,2.86);
   for(let i=0;i<12;i++){const a=i*PI/6;O(i%3?0xffe9a6:gold,1.68*sin(a),5.35+1.68*cos(a),2.84,.3,.3,.14)}
   for(let i=0;i<8;i++){const a=i*PI/4;B(gold,.78*sin(a),5.35+.78*cos(a),2.86,.1,.62,.08,-a)}
   B(ivory,.42,5.9,2.94,.13,1.45,.08,-.65);B(ivory,-.4,5.55,2.94,.13,1,.08,1.1);O(0xffd75e,1.05,6.1,2.92,.5,.5,.16);
   for(let j=0;j<4;j++)B([edge,gold,ivory,edge][j],0,1.35+.08*j,2.62+.03*j,2.9-j*.4,2.7-j*.12,.12);B(oak,0,1.2,2.76,1.4,2.3,.12);B(gold,0,1.2,2.84,.08,2.3,.06);for(const s of [-1,1])O(gold,s*.2,1.15,2.86,.14,.14,.1);cua(-2.6,1.8,2.62,.6,1.7);cua(2.6,1.8,2.62,.6,1.7);
  }
  if(type==='tp_fountain'){
   for(const [w,h,c]of [[4.3,.16,edge],[4.05,.34,cream],[3.65,.4,0x2fc4d8],[2,.6,edge],[1.2,.9,cream],[2.3,1.45,edge],[2.2,1.56,cream],[2,1.62,0x55dbe8],[.7,1.95,cream]])C(c,0,h,0,w,h===.9?1:.17,w);
   C(ivory,0,2.4,0,.42,.9,.42);O(ivory,0,3,0,.42,.46,.42);P(loop,gold,0,3.4,0,1,1,1);P(loop,gold,0,3.4,0,1,1,1,0,1.2);O(gold,0,3.4,0,.24,.24,.24);
   const drops=new T.InstancedMesh(new T.BoxGeometry(.08,.14,.08),new T.MeshBasicMaterial({color:0xb4fbff}),144),m=new T.Matrix4();drops.position.set(x,y,z);drops.frustumCulled=false;scene.add(drops);
   motions.push(t=>{for(let i=0;i<144;i++){const a=(i%12)*PI/6,f=(t*.8+floor(i/12)/12)%1,r=.6+1.05*f;drops.setMatrixAt(i,m.makeTranslation(r*cos(a),1.7+f*.9-f*f*2.2,r*sin(a)))}drops.instanceMatrix.needsUpdate=true})
  }
  if(type==='tp_chapel'){
   B(cream,0,2.2,0,4.6,4.4,5.2);B(edge,0,.25,0,4.9,.5,5.5);
   for(let j=0;j<11;j++){B(cream,0,4.4+j*.3,2.5,4.6-j*.4,.32,.24);for(const s of [-1,1])B(j%2?blue:blue2,s*(2.5-j*.225),4.4+j*.3,0,.42,.3,5.7,-s*.5)}
   for(const s of [-1,1]){B(cream,s*3.1,1.4,-.2,2,2.8,3.6);for(let j=0;j<5;j++)B(j%2?blue:blue2,s*(3.7-j*.3),2.9+j*.26,-.2,.5,.26,3.9,-s*.6);thap(s*2.35,2.4,4.7,.45);cua(s*3.1,1.5,1.66,.6,1.4);co(s*1.55,2.2,2.72,.8);for(let j=0;j<3;j++)hoa(s*(1.4+j*.9),.35,3,j)}
   C(gold,0,4.5,2.62,1.75,.14,1.75,0,0,PI/2);C(0x3f77b8,0,4.5,2.7,1.45,.14,1.45,0,0,PI/2);for(let i=0;i<6;i++)B(gold,0,4.5,2.79,.08,1.45,.05,i*PI/6);
   B(edge,0,1.3,2.66,1.7,2.6,.16);B(oak,0,1.15,2.76,1.2,2.2,.12);B(gold,0,1.15,2.84,.07,2.2,.05);thap(0,-1.4,7.6,.6);
  }
  if(type==='cot'){
   const w=item.w,l=item.l,v=item.v,h=2.9,doc=v%2,tile=v===2?[0x3f8c78,0x347463]:v===3?[0x3763ae,0x2f5496]:doc?[0xc65a2c,0xb04c25]:[0xd2672f,0xbb5529],f=l/2;
   B(rock,0,.35,0,w+.1,.7,l+.1);B(0xf0d9aa,0,h/2+.2,0,w,h-.2,l);
   for(const a of [-w/2,-w*.17,w*.17,w/2])B(oak,a,h/2+.2,f,.15,h-.1,.14);for(const b of [.72,1.75,h])B(oak,0,b,f+.02,w+.12,.14,.14);
   for(const s of [-1,1]){B(oak,s*w/2,h/2+.2,-f,.15,h,.15);B(oak,s*w*.34,1.25,f+.02,.1,1.15,.1,s*.55);cua(s*w*.33,2.32,f+.03,.52,.74);B(oak,s*w*.33,1.84,f+.18,.8,.14,.26);hoa(s*w*.33,2.02,f+.22,v+s+1)}
   if(doc){const n=9,m=w/2+.35;for(let j=0;j<n;j++){B(0xf0d9aa,0,h+j*.23,f-.05,w-j*w/n,.25,.14);for(const s of [-1,1])B(tile[j%2],s*(m-j*m/n),h+.02+j*.25,0,m/n+.22,.17,l+.7,-s*.62)}
    for(const s of [-1,1])B(oak,s*m*.5,h+1.1,f+.33,m*1.28,.15,.12,-s*.79);B(oak,0,h+.95,f+.05,.13,1.7,.1);cua(0,h+.75,f+.06,.5,.7)}
   else{const n=8,m=l/2+.4;for(let j=0;j<n;j++)for(const s of [-1,1])B(tile[j%2],0,h+.02+j*.25,s*(m-j*m/n),w+.6,.17,m/n+.24,0,0,s*.72);
    for(const s of [-1,1])for(let j=0;j<7;j++)B(0xf0d9aa,s*w/2,h+j*.25,0,.14,.27,l-j*l/7.6);
    B(0xf0d9aa,0,h+.75,f-.2,1.2,1.1,1);cua(0,h+.72,f+.32,.56,.68);for(const s of [-1,1])B(tile[0],s*.42,h+1.5,f-.1,.98,.15,1.4,-s*.7)}
   B(rock2,w*.3,h+1.75,-.35,.6,1.7,.6);B(rock,w*.3,h+2.6,-.35,.76,.18,.76);
   B(oak,0,1,f+.06,.95,1.75,.14);B(0x8a5a34,0,.98,f+.13,.74,1.55,.08);O(gold,.24,.98,f+.2,.1,.1,.08);
   if(item.b!==undefined||(floor(x*3)%2)){const c=[0xc8413a,0x3f73b5,0xb86fae,0x4b9b72][floor(x)%4];for(let i=0;i<7;i++)B(i%2?ivory:c,(i-3)*w*.13,1.86,f+.62,w*.13,.1,1.2,0,0,.34);for(const s of [-1,1]){B(oak,s*w*.42,.85,f+1.1,.09,1.7,.09);B(0x9a6a3c,s*w*.31,.42,f+.75,.9,.5,.55);for(let k=0;k<3;k++)O([0xe8512f,0xf4b53d,0x84ab3d][k],s*w*.31+(k-1)*.26,.74,f+.75,.25,.25,.25)}}
   if(floor(x*5+z)%2)for(let i=0;i<9;i++)O([0xa979d8,0xc49af0,0x8f62c4][i%3],-w/2+.1+.16*sin(i*2),2.8-i*.23,f+.18+.1*cos(i),.44,.4,.36);
  }
  if((type==='cot'||type==='tp_chapel')&&item.b!==undefined){const s=document.createElement('canvas');s.width=128;s.height=34;const c=s.getContext('2d');c.fillStyle='#412421';c.fillRect(0,0,128,34);c.strokeStyle='#f4bb54';c.lineWidth=2;c.strokeRect(2,2,124,30);c.fillStyle='#ffe6a2';c.textAlign='center';c.font='19px PixelBold,PixelFont,monospace';
   const map=new T.CanvasTexture(s);CANH.bien(c,map,item.b);map.colorSpace=T.SRGBColorSpace;map.magFilter=T.NearestFilter;const m=new T.Mesh(new T.PlaneGeometry(2.4,.64),new T.MeshBasicMaterial({map}));m.position.set(x,y+(type==='cot'?2.5:3.2),z+(type==='cot'?item.l/2+1.02:2.98));scene.add(m)}
  const da=(a,b,d,w,h,l,ry=0)=>{B(rock,a,b,d,w,h,l,0,ry)};
  if(type==='tp_rampart'){const L=hypot(item.ux,item.uz),r=atan2(-item.uz,item.ux),c=item.ux/L,s=item.uz/L;
   da(0,1.35,0,L+.2,2.7,.9,r);for(let j=0;j<4;j++)for(let i=0;i<floor(L/1.1);i++){const u=(i+.5+(j%2)*.4)*1.1-L/2;if(u<L/2)for(const q of [-1,1])B((i+j)%3?rock2:0xc9b99c,u*c-q*.46*s,.42+j*.62,u*s+q*.46*c,.92,.5,.08,0,r)}
   B(0xd3c4a5,0,2.75,0,L+.2,.16,1.15,0,r);for(let i=0;i<L/1.05;i++){const u=(i+.5)*1.05-L/2;if(u<L/2+.2)B(i%2?rock:0xc9b99c,u*c,3.1,u*s,.6,.6,1,0,r)}
   for(let i=0;i<4;i++){const u=(i-1.5)*L/4;O(i%2?leafA:leafB,u*c,.3,u*s+.75,1,.8,.7);O([0xffa9c6,0xfff0c8,0xc79be8][i%3],u*c+.2,.6,u*s+1,.28,.26,.26)}}
  if(type==='tp_tower'){C(rock,0,2,0,2.3,4,2.3);C(rock2,0,.3,0,2.6,.6,2.6);C(0xd3c4a5,0,4,0,2.7,.3,2.7);for(let i=0;i<8;i++){const a=i*PI/4;B(i%2?rock:0xc9b99c,1.12*sin(a),4.45,1.12*cos(a),.56,.65,.4,0,a);for(let j=0;j<4;j++)B((i+j)%3?rock2:0xc9b99c,1.13*sin(a+j%2*.4),.8+j*.8,1.13*cos(a+j%2*.4),.6,.5,.12,0,a+j%2*.4)}B(0x3c3340,0,2.5,1.16,.22,.9,.1)}
  if(type==='southgate'||type==='westgate'){const S=type==='southgate',k=S?1:.72,g=S?4.4:3,m=S?blue:0x2f8a92,h=6.2*k;
   for(const s of [-1,1]){C(rock,s*g,h/2,0,3.1*k,h,3.1*k);C(rock2,s*g,.4,0,3.5*k,.8,3.5*k);for(let j=0;j<6;j++)for(let i=0;i<8;i++){const a=i*PI/4+j%2*.4;B((i+j)%3?rock2:0xcfc0a2,s*g+1.53*k*sin(a),(.9+j*.9)*k,1.53*k*cos(a),.8*k,.6*k,.12,0,a)}
    C(0xd9caa8,s*g,h,0,3.6*k,.35,3.6*k);for(let i=0;i<8;i++){const a=i*PI/4;B(rock,s*g+1.6*k*sin(a),h+.4,1.6*k*cos(a),.6*k,.6,.4,0,a)}
    if(S){K(m,s*g,h+1.7,0,3.3,2.6,3.3);C(gold,s*g,h+3.3,0,.1,1.1,.1)}else O(m,s*g,h+.7,0,2.5,2.2,2.5);
    if(S){co(s*g,3.4,1.68,1.5);co(s*3.1,2,7.4,1.05);C(oak,s*3.1,1.6,7.35,.13,3.2,.13)}
    B(rock,s*2.3*k,1.7*k,0,1*k,3.4*k,2*k);O(0xffc95e,s*1.75*k,2.2*k,1.2*k,.36,.5,.36);B(oak,s*1.95*k,1.5*k,.6,.16,2.8*k,1.2)}
   for(let i=-5;i<=5;i++){const a=i*.29;B(i%2?0xd9caa8:rock,2.05*k*sin(a),(2.7+1.55*cos(a))*k,.1,.7*k,.7*k,2.2*k,-a)}
   B(rock,0,5*k,0,(g*2-2.4*k),1.1*k,2*k);for(let i=-3;i<=3;i++)B(0xc9b99c,i*.85*k,5.85*k,0,.5*k,.6*k,2*k);for(let i=-2;i<=2;i++)B(0x54433c,i*.55*k,(3.95-.12*i*i)*k,.2,.1,.8*k,.1)}
  if(type==='tp_retain'){const w=item.w;B(rock,0,.9-HI*0,0,w,3.4,.6);for(let j=0;j<4;j++)for(let i=0;i<w/1.15;i++)B((i+j)%3?rock2:0xd2c3a3,(i+.5)*1.15-w/2,-.4+j*.62,.33,1,.5,.1);B(ivory,0,2.62,0,w+.2,.18,.9);
   for(let i=0;i<=w/.6;i++)C(ivory,i*.6-w/2,2.95,.1,.2,.6,.2);B(ivory,0,3.28,.1,w+.1,.14,.4);for(let i=0;i<w/1.5;i++)hoa((i+.5)*1.5-w/2,.2,.75,i);if(w>6){co(-w/4,1.3,.42,.9);co(w/4,1.3,.42,.9)}}
  if(type==='tp_cascade'){const wm=new T.MeshBasicMaterial({color:0x9ff0fb,transparent:true,opacity:.82});B(rock,0,1.2,-1.4,4.6,3.6,1);B(ivory,0,3.05,-1.4,4.9,.2,1.3);B(rock,0,.4,.3,5,1.5,1);B(ivory,0,1.2,.3,5.2,.18,1.2);C(edge,0,.1,2.4,5.4,.5,3.4);C(0x35bfd3,0,.36,2.4,4.9,.1,3);
   const f=[[2.1,1.75,-.82,2.5],[3,1.3-.55,.86,1.7]].map(([w,h,d,l])=>{const m=new T.Mesh(new T.PlaneGeometry(w,l),wm);m.position.set(x,y+h,z+d);scene.add(m);return m});
   const st=new T.InstancedMesh(new T.BoxGeometry(.12,.5,.05),new T.MeshBasicMaterial({color:0xf2ffff}),40),q=new T.Matrix4();st.position.set(x,y,z);st.frustumCulled=false;scene.add(st);motions.push(t=>{for(let i=0;i<40;i++){const u=i%2,k=(t*.9+i*.137)%1;st.setMatrixAt(i,q.makeTranslation(sin(i*7.3)*(u?1.4:.95),u?1.6-k*1.6:3-k*2.3,u?.93:-.76))}st.instanceMatrix.needsUpdate=true});for(const s of [-1,1])for(let j=0;j<3;j++)hoa(s*2.6,.4+j*.9,1.2-j,j)}
  if(type==='roofbridge'){const p=decks[2],a=atan2(-(p[p.length-1][1]-p[0][1]),p[p.length-1][0]-p[0][0]),c=cos(a),s=-sin(a),L=8;
   for(let i=0;i<6;i++)for(const q of [-1,1]){const u=(i-2.5)*L/6;C(oak,u*c-q*1.95*s,1.1,u*s+q*1.95*c,.2,3.4,.2)}
   for(let j=0;j<6;j++)for(const q of [-1,1])B(j%2?blue:blue2,-q*(2.3-j*.42)*s,2.85+j*.22,q*(2.3-j*.42)*c,L+.8-j*.12,.16,.6,0,a,q*.45);B(gold,0,4.15,0,L+.2,.14,.24,0,a);B(oak,0,2.72,0,L+.3,.14,.2,0,a)}
  if(type==='tro'){C(ivory,0,.72,0,1.1,.1,1.1);C(oak,0,1.1,0,.1,2.2,.1);K(0xf3e3bd,0,2.35,0,2.3,.6,2.3);for(let i=0;i<3;i++)C(0x9c6838,.85*cos(i*2.1),.28,.85*sin(i*2.1),.4,.5,.4)}
  if(type==='tp_cypress')for(let j=0;j<4;j++)K([0x2f5b34,0x3a6d3b,0x47803f,0x568f45][j],0,1.1+j*.78,0,1.25-j*.23,1.8,1.25-j*.23);
  if(type==='tp_horse'){const c=item.v?0x7b4a2a:0xa56a3a;B(c,0,1.05,0,1.5,.62,.5);for(const a of [-.55,.55])for(const b of [-.16,.16])B(c,a,.4,b,.16,.85,.16);B(c,.82,1.55,0,.36,.95,.34,-.5);B(c,1.18,1.95,0,.62,.32,.3,-.25);B(0x2e2024,.66,1.75,0,.14,.9,.16,-.5);B(0x2e2024,-.82,1,0,.13,.8,.16,-.25);B(0xb23b35,0,1.4,0,.6,.12,.56)}
 }
 function draw({put,slab,log,stone,height,merge}){
  // bậc thang rộng lên cung điện
  for(let i=0;i<16;i++){const z=9.6+i*.27,x=51.35;put(slab,i%2?ivory:0xe6d0a4,x,height(x,z)+.02,z,6.2,.22,.3);}
  for(const s of [-1,1])for(let i=0;i<9;i++){const z=9.4+i*.52,x=51.35+s*3.35,h=height(x,z);put(slab,cream,x,h+.35,z,.42,.9,.54);put(slab,edge,x,h+.84,z,.56,.12,.54);if(i%2)put(stone,i%4===1?0xff8fb0:0xffdf80,x,h+1.05,z,.42,.34,.42)}
  // bậc thấp ở hai cửa phía nam quảng trường và phố chợ
  for(const [a,b,c,d] of [[45.9,24,44.1,26],[53.6,26,54,28.6],[60.8,16.8,62.6,15.2]])for(let i=0;i<=7;i++){const t=i/7,L=hypot(c-a,d-b);put(slab,i%2?ivory:0xdfc79b,a+(c-a)*t,.05+.03*(i%2),b+(d-b)*t,L/7+.03,.1,3.1,0,atan2(-(d-b),c-a))}
  // vòng bồn hoa và lan can quanh quảng trường, chừa lối
  for(let i=0;i<72;i++){const a=i*PI/36,x=plaza[0]+(plaza[2]+.75)*cos(a),z=plaza[1]+(plaza[3]+.75)*sin(a);if(clearance(lines.slice(0,TownChart.duong.length),x,z)<.35)continue;const y=height(x,z);
   put(slab,cream,x,y+.3,z,.62,.6,.62,0,-a);put(slab,edge,x,y+.63,z,.74,.1,.74,0,-a);if(i%2)put(stone,i%4===1?leafB:leafA,x,y+.86,z,.72,.5,.72);else put(stone,[0xff86ae,0xffdc74,0xe96a62][i%3],x,y+.86,z,.42,.36,.42)}
  // kè đá ven kênh
  for(let i=0;i<pond.length;i+=2){const a=pond[i],b=pond[i+1],j=(i+2)%pond.length,c=pond[j],d=pond[j+1],L=hypot(c-a,d-b),r=atan2(-(d-b),c-a);if(a>89.9&&c>89.9)continue;
   for(let u=.35;u<L;u+=.72){const x=a+(c-a)*u/L,z=b+(d-b)*u/L;if(clearance(lines,x,z)<.25)continue;put(slab,rock2,x,.08,z,.74,.6,.6,0,r);put(slab,ivory,x,.42,z,.74,.14,.7,0,r);if(sin(x*3+z*5)>.45)put(stone,[leafB,0xff9cbc,leafA][floor(x*7)%3],x,.64,z,.62,.44,.58)}}
  // hoa súng, thuyền
  for(let i=0;i<46;i++){const x=44+((i*7.37)%46),z=23+((i*3.91)%19);if(!inside(x,z)||deck(x,z)>.05)continue;put(log,0x4f9f4c,x,.07,z,.62,.05,.56);if(i%3===0)put(stone,0xffb3cc,x+.1,.17,z,.24,.22,.24)}
  put(slab,0x8a5630,50.4,.2,37.6,2.4,.3,.9,0,.35);for(const s of [-1,1])put(slab,0x6b4026,50.4+s*.14,.42,37.6+s*.42,2.5,.24,.12,0,.35);
  // ba cây cầu: đỏ, đá vòm, có mái
  decks.forEach((p,k)=>{const red=k===0,c1=red?0xa8683a:ivory,c2=red?0x935731:0xdcc79c,n=p.length-1;
   p.forEach(([x,z],i)=>{const [a,b]=p[max(0,i-1)],[c,d]=p[min(n,i+1)],r=atan2(-(d-b),c-a),L=hypot(c-a,d-b),nx=-(d-b)/L,nz=(c-a)/L,h=height(x,z),s=(height(c,d)-height(a,b))/L;
    put(slab,i%2?c1:c2,x,h-.05,z,.42,.2,3.9,Math.atan(s),r);
    for(const q of [-1,1]){const X=x+nx*q*1.92,Z=z+nz*q*1.92;
     if(red){if(i%3===0)put(slab,0xb93f2c,X,h+.45,Z,.16,.95,.16,0,r);put(slab,0xcf4d33,X,h+.85,Z,.46,.13,.18,Math.atan(s),r);put(slab,0xb93f2c,X,h+.5,Z,.46,.08,.1,Math.atan(s),r)}
     else{put(slab,i%2?cream:0xe2cfa6,X,h+.32,Z,.42,.62,.3,Math.atan(s),r);put(slab,ivory,X,h+.68,Z,.44,.12,.42,Math.atan(s),r);
      const u=i/n,o=abs(((u*3)%1)-.5)*2,low=.1+(1-o*o)*max(0,h-.45);if(u>.06&&u<.94&&h-low>.12)put(slab,o>.72?rock2:rock,X,(low+h)/2,Z,.42,max(.1,h-low),.36,0,r)}}})});
  merge(true,{type:'span'})
 }
 return{build,rise,deck,tile,prop,draw,get lines(){return lines}}
})();

// Coordinates in the signed-off drawings refer to the whole frame, including the margins.
function chartLines(c,width=1.55){
 return [...c.duong,...c.cau].map((p,j)=>[j<c.duong.length?width:1.36,...p.map((v,i)=>v*(i%2?.5:.9)-.5)])
}
function deckLine(p){
 const deck=[]
 for(let i=2;i<p.length;i+=2){
  const x=p[i-2]*.9,z=p[i-1]*.5,dx=p[i]*.9-x,dz=p[i+1]*.5-z,n=Math.ceil(Math.hypot(dx,dz)/.35)
  for(let j=deck.length?1:0;j<=n;j++)deck.push([x+dx*j/n,z+dz*j/n])
 }
 return deck
}
function clearance(paths,x,z){
 let r=Infinity
 for(const [w,...p]of paths)for(let i=2;i<p.length;i+=2){
  const a=p[i-2],b=p[i-1],u=p[i]-a,v=p[i+1]-b,X=x-.5-a,Z=z-.5-b
  const t=Math.min(1,Math.max(0,(u*X+v*Z)/(u*u+v*v||1)))
  r=Math.min(r,Math.hypot(X-u*t,Z-v*t)-w)
 }
 return r
}
const CoralChart={"hinh":"vung-06-11.png","o":[0,0,735,357],"duong":[[9,86,17,84,23,78,25,71,22,62,21,56,17,50,13,42,11.5,34,9,29],[31,51,33,48,36,42,41,37,44,31,43,23,39,18,35,15],[31,51,33,57,36,63,41,66,47,69],[56,25,60,28,66,31,68,34],[56,25,56,18,62,14,68,14,72,19,80,19,87,15],[73,41,76,46,76.5,53,73,59,66,60,58,62,55,69,54,75,58,80,63,81],[14.5,80,17,84]],"cau":[[21,56,31,51],[46,25,56,25],[47,69,54,69],[68,34,73,41],[68,61,77,74,88,78]],"nuoc":"tat ca phan khong phai cat/da la bien","moc":[["vom da",19,14,20,28],["hang da phat sang",14.5,71,14,22],["xac tau dam",50,50,12,18],["choi dong bac",88,11,16,24],["choi dong nam",89,68,17,30],["da bien nam",30,88,12,16]],"shore":"000000000000000000111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111000011000000000000000000000000000000000000111110000000001111000100000000000000000000000000000011110000000000000000000000000111000000111111100000011111111110000000000111000000000000000001111000000000000000000000000111000000111111110000011111110100000000001110000000000000000000010000000000111100000000000111000000011111111000111111110000000000011100000000111111100000000000000000111000000000001111000000011111111111111111110000000000111000011100111111111100001100000000000000000001111111111001111111111111111111111000000000110000111000011111111111111111000000000000000111111111111111111111111111111111111100000011100001110000011111111111111111110000000000001111111111111111111100000000000000000010000111100001110000011111111000001111111000000000011111111111111111111000000000000000000010000111100011100000001110000000001111111100000000011111111111111111111100000000000000011100000111100011100000000000000000001111111000000000000111111111111111000000000000000000000000000111000111100000000000000000001111111000000000000111111111111100000000000000000000000000000111000111100000000000000000000101111000000000000111111111111100110000000000000000011000000111000111100000000100000000000101111111000000001111111111111001110000000000000011111100000111111111100000001110000000001111111111100000000100000111111111111000000000000111111100000001111111000000011100000011111111111111100000000000000001111111110000000000001111111000000000111111000000010000000111111111111111000000000000000000111111100000000000000111100000000000001111000000000000001111111111111111000000000000000000011111000000000000000000000000000000001111000000000000011111111111111000000000000000000000011111100000000000000000000000000000001111001000000000111111111111110000000000000000000000011111110000000000000000000000000000001111001000000001111111111110000000000000000000000000111111111000000000000000000000000000001111100000000001111111111110000000000000000000000001111111111000000000000000000000000010001111100000000000111111111110000000000000000000000011111111111000000000000000000000000111111111111000000000000001111111000000000000000000000011111111111000000000000000000000001111111111111100000000000000111111000000000000000000000111111111111100000000000000000000011111111111111110000000000000111110000000000000000000000111111111111100000000000000000000011111111111111110000000000011111110000000000000000000001111111111111100000000011000000000111111111111111111100000000111111110000000000000000000011111111111111100000000111111110000111111111111111111110000000111111111000000000000000011111111000111111000000000111111111000111111111111111111110000000011111111100000000000001111111110000011110000000000011111110000111111111111111111111000000011111111110000000000011111111111000000000000000000011111110000111111111111111111111100000011111111111000000000011111111111100000000000000000111111110000111111111111111111111100000011111111111000000000001111111111110000000000000001111111111000111111111111111111111110000001110001111000000000001111111111100000000000000011111111111100111111111110001111111110000000000000011000000000001111111100000000000000011111111111111100111111111100000111111110000000000000000000000000011111111000000000000000001111111111111000111111111000000111111110000000000000000000000000111111111000000000000000000011111111111111111111111000000011111110000000000000000000000000111111111100000000000000000000111111111111111111111000000011111100000000000000111000000000011111111100000000111110000000011111111111111111111100000111111000000000000001111100000000001111111100000000000000000000000000000111111111111111111111110000001100000001111100000000000011111000000000000000000000000000000011111111111111111110000000011110000000011000011000000000000000011000000000011111100000000111111111111111111100000000111110000000000000111100000000000000011100000000000001111111111111111111111111100000000001111110000000000001111100000000000000111100000000000001111111111111111111111111100000000001111110110000000000111000000000000000011000000000000011111111111111111111111111100000000000111100000000000000000000000000000000000000000000000111111111111111111111111111110000000000011000000000000000000000000000000000000000000000001111111111111111111111111111111100000000000000000000000000000000000000000000000000000000011111111111111111111111111111111100000000000000000000000000000000000000000000000000000000011111111111111010","objects":[{"type":"wreck","x":45.43,"z":25.78,"height":7.55,"radius":3.5,"v":0},{"type":"rock","x":26.17,"z":45.73,"height":7.83,"radius":1.8059999999999998,"v":1},{"type":"rock","x":30.74,"z":46.58,"height":4.84,"radius":1.204,"v":2},{"type":"rock","x":82.96,"z":15.95,"height":6.98,"radius":3.01,"v":3},{"type":"rock","x":5.19,"z":25.36,"height":6.55,"radius":2.279,"v":0},{"type":"rock","x":61.23,"z":44.87,"height":5.98,"radius":1.634,"v":1},{"type":"rock","x":69.38,"z":45.87,"height":3.99,"radius":1.505,"v":2},{"type":"rock","x":73.33,"z":25.64,"height":3.42,"radius":1.1609999999999998,"v":3},{"type":"palm","x":5.31,"z":15.24,"height":6.98,"radius":0.44,"v":0},{"type":"palm","x":28.27,"z":7.98,"height":6.7,"radius":0.44,"v":1},{"type":"palm","x":58.4,"z":7.98,"height":7.69,"radius":0.44,"v":2},{"type":"palm","x":69.01,"z":7.83,"height":8.4,"radius":0.44,"v":3},{"type":"palm","x":87.28,"z":6.41,"height":6.27,"radius":0.44,"v":0},{"type":"palm","x":34.07,"z":29.77,"height":6.84,"radius":0.44,"v":1},{"type":"palm","x":55.19,"z":38.32,"height":7.26,"radius":0.44,"v":2},{"type":"palm","x":9.63,"z":32.05,"height":6.55,"radius":0.44,"v":3},{"type":"palm","x":3.33,"z":39.6,"height":8.26,"radius":0.44,"v":0},{"type":"palm","x":9.88,"z":49,"height":5.98,"radius":0.44,"v":1},{"type":"palm","x":81.85,"z":49.57,"height":6.41,"radius":0.44,"v":2},{"type":"palm","x":80,"z":33.05,"height":5.84,"radius":0.44,"v":3},{"type":"palm","x":87.04,"z":38.75,"height":5.84,"radius":0.44,"v":0},{"type":"coral","x":21.48,"z":15.53,"height":1.99,"radius":0.46,"v":1},{"type":"coral","x":17.65,"z":18.38,"height":1.99,"radius":0.46,"v":2},{"type":"coral","x":40.62,"z":21.51,"height":1.99,"radius":0.46,"v":3},{"type":"coral","x":42.72,"z":2.99,"height":1.99,"radius":0.46,"v":0},{"type":"coral","x":47.78,"z":3.7,"height":1.99,"radius":0.46,"v":1},{"type":"coral","x":39.01,"z":41.17,"height":1.99,"radius":0.46,"v":2},{"type":"coral","x":44.32,"z":43.73,"height":1.99,"radius":0.46,"v":3},{"type":"coral","x":49.75,"z":46.3,"height":1.99,"radius":0.46,"v":0},{"type":"coral","x":84.57,"z":20.09,"height":1.99,"radius":0.46,"v":1},{"type":"coral","x":29.38,"z":33.05,"height":1.99,"radius":0.46,"v":2},{"type":"coral","x":51.36,"z":17.81,"height":1.99,"radius":0.46,"v":3},{"type":"coral","x":57.53,"z":11.11,"height":1.99,"radius":0.46,"v":0},{"type":"coral","x":59.63,"z":28.63,"height":1.99,"radius":0.46,"v":1},{"type":"coral","x":55.8,"z":23.08,"height":1.99,"radius":0.46,"v":2},{"type":"coral","x":6.05,"z":40.74,"height":1.99,"radius":0.46,"v":3},{"type":"coral","x":64.57,"z":25.78,"height":1.99,"radius":0.46,"v":0}]};
