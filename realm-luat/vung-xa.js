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
// Giữ tiết diện và mặt trước/sau. Mặt lộ ra theo chiều sâu lấy màu từ
// những vùng tương đồng của ảnh, với nhịp ngói, gạch hoặc cụm lá theo pixel.
function khoiVeCanhPixel(T,image,width,section){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
 const w=canvas.width=Math.min(136,Math.ceil(width*19))
 const h=canvas.height=Math.round(w*image.height/image.width)
 ctx.drawImage(image,0,0,w,h)
 const rgba=ctx.getImageData(0,0,w,h).data,s=width/w,cells=[]
 const colors=new Map()
 function colorAt(k){
  const n=(rgba[k]<<16)|(rgba[k+1]<<8)|rgba[k+2]
  if(!colors.has(n))colors.set(n,new T.Color(n))
  return colors.get(n)
 }
 for(let i=0;i<w*h;i++){
  const k=i*4
  if(rgba[k+3]<135)continue
  const [center,depth]=section((i%w+.5)/w,1-((i/w|0)+.5)/h)
  const half=Math.max(1,Math.round(depth*w/2)),mid=Math.round(center*w)
  cells[i]={lo:mid-half,hi:mid+half,color:colorAt(k)}
 }
 const xyz=[],rgb=[],indices=[]
 function face(points,col,shade){
  const a=xyz.length/3
  for(const [x,y,z] of points){
   xyz.push((x-w/2)*s,y*s,z*s)
   rgb.push(col.r*shade,col.g*shade,col.b*shade)
  }
  indices.push(a,a+1,a+2,a,a+2,a+3)
 }
 function surface(x,row,depth,dir,base){
  // Lấy mẫu vào phía trong ảnh. Chỉ nhận màu cùng chất liệu với mép.
  const d=Math.max(0,Math.floor(depth))
  const sx=dir===0?x+((d>>2)&1):x+dir*(d+1)
  const sy=dir===0?row+d+1:row
  if(sx>=0&&sx<w&&sy>=0&&sy<h){
   const k=4*(sy*w+sx),q=4*(row*w+x)
   const delta=Math.abs(rgba[k]-rgba[q])+Math.abs(rgba[k+1]-rgba[q+1])+Math.abs(rgba[k+2]-rgba[q+2])
   if(rgba[k+3]>=135&&delta<100)return colorAt(k)
  }
  return base
 }
 cells.forEach(({lo,hi,color},i)=>{
  const x=i%w,row=i/w|0,y=h-1-row
  face([[x,y,hi],[x+1,y,hi],[x+1,y+1,hi],[x,y+1,hi]],color,1)
  face([[x,y,lo],[x,y+1,lo],[x+1,y+1,lo],[x+1,y,lo]],color,.72)
  function side(neighbor,a,b,shade,dir){
   function strip(l,r){
    if(l>=r)return
    // Mỗi dải rộng hai pixel, không thêm vật thể hay lượt vẽ.
    for(let z=l;z<r;z+=2){
     const end=Math.min(r,z+2),d=hi-(z+end)/2
     const col=surface(x,row,d,dir,color)
     const q=4*i,green=rgba[q+1]>rgba[q]*1.05&&rgba[q+1]>rgba[q+2]*1.12
     const u=Math.floor(d),v=dir===0?u:y
     const joint=dir===0?(u%5===0||(x+((u/5|0)&1)*3)%7===0):
      (v%5===0||(u+((v/5|0)&1)*3)%7===0)
     const grain=(((x*13+row*7+u*19)^(u>>1))&7)
     const course=dir===0?(u/5|0):(v/5|0)
     const brick=dir===0?((x+((course&1)*3))/7|0):((u+((course&1)*3))/7|0)
     const tile=((brick*17+course*29)^(brick*7+course*11))&7
     const tint=green?(grain===0?.79:grain===3?1.10:1):
      joint?.72:.88+tile*.035+(grain===0?.04:0)
     face([[...a,z],[...b,z],[...b,end],[...a,end]],col,shade*tint)
    }
   }
   if(!neighbor)return strip(lo,hi)
   strip(lo,Math.min(hi,neighbor.lo))
   strip(Math.max(lo,neighbor.hi),hi)
  }
  side(x&&cells[i-1],[x,y+1],[x,y],.72,1)
  side(x<w-1&&cells[i+1],[x+1,y],[x+1,y+1],.84,-1)
  side(cells[i-w],[x+1,y+1],[x,y+1],1.08,0)
  side(cells[i+w],[x,y],[x+1,y],.52,0)
 })
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:true,fog:false})
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
   'outgoingLight = diffuseColor.rgb * .78 + outgoingLight * .42;\n#include <opaque_fragment>')
 }
 const mesh=new T.Mesh(geo,mat)
 mesh.castShadow=mesh.receiveShadow=true
 return mesh
}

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
  // Các vùng dùng chung phép đùn ảnh cần mặt bên có vân theo chiều sâu.
  // Hàm khoiVe được khai báo bởi canh-suoi.js trước khi gọi build.
  if(typeof khoiVe==='function'&&!khoiVe.rkCanhPixel){
   khoiVe=khoiVeCanhPixel;khoiVe.rkCanhPixel=true
  }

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
 globalThis.RKDrawn?.[11]?.build(snow,chartLines,clearance);
 DawnQuay.build(atlas[-1]);loadCoral(atlas[6]);
 for(const [key,roads] of Object.entries(plans)){
  const z=+key,d=atlas[z],end=roads[0].slice(-2);

  if(globalThis.RKDrawn?.[z]){globalThis.RKDrawn[z].build(d,chartLines,clearance);continue}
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
  if(globalThis.RKDrawn?.[d.zone]||d.zone===6||!d.water.length)return;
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
function skyline(zone,{put,slab,log,stone,loop,T,merge}){
 if(globalThis.RKDrawn?.[zone])return globalThis.RKDrawn[zone].draw(arguments[1])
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
 if(zone===-1){
  const palacePut=put;
  {
  let lift=2.43, shift=4.55
  const put=(geo,c,x,y,z,...args)=>palacePut(geo,c,x,y+lift,z+shift,...args)
  const box=(c,x,y,z,w,h,d,a=0)=>put(slab,c,x,y,z,w,h,d,a)
  const drum=(c,x,y,z,w,h)=>put(log,c,x,y,z,w,h,w)
  const jewel=(c,x,y,z,w,h,a=0)=>put(stone,c,x,y,z,w,h,w,a)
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
  const c=0xffe6bf,roof=0x193984,mid=51.4;
  for(let s of [-1,1]){
   for(let j=0;j<2;j++){
    const x=mid+s*(1.95+j*.56);
    drum(c,x,3.05,3.67,.26,3.12);
    for(let y of [1.68,1.92,4.32,4.57])drum(gilt,x,y,3.67,.39,.16)
   }
   for(let i=0;i<4;i++)box(gilt,mid+s*.64,1.87+i*.64,3.66,1.09,.075,.14);
   box(gilt,mid+s*3.14,4.34,4,.09,1.61,.09)
  }
  for(let j=0;j<12;j++){
   const a=j*Math.PI/6;
   jewel(0xffe191,mid+1.52*Math.sin(a),7.13+1.52*Math.cos(a),4.05,.17,.17);
   box(0xf5cb66,mid+.64*Math.sin(a),7.13+.64*Math.cos(a),3.96,.05,.56,.08,-a)
  }
  for(let i=-3;i<=3;i++){
   const a=mid+i*5.3,h=i?8.45-Math.abs(i)*.98:9.45;
   box(c,a,h*.5-1,0,5.36,h+2,5);
   for(let j=0;j<8;j++)box(roof,a,h+j*.29,0,5.55,.33,5.6-j*.69);
   for(let y of [2,2.32,h-.25,h])box(y===2||y===h?gilt:c,a,y,2.66,5.4,.14,.46)
   if(!i)continue;
   for(let k=-1;k<=1;k++){
    const X=a+1.42*k,Y=h-1.64;
    box(0x553338,X,Y,2.57,.87,2.16,.24);
    box(0xffcc62,X,Y,2.71,.63,1.96,.14);
    box(roof,X,Y,2.82,.065,2,.1);box(roof,X,Y+.3,2.82,.75,.08,.1);
    box(gilt,X,Y-1.1,2.83,1.07,.15,.31)
   }
   spire(a+Math.sign(i)*2.31,2.74,h+.94+(i%2?1.15:0),2.12,c,roof)
  }
  for(let s of [-1,1]){
   spire(mid+s*3.14,3,8.4,1.55,c,roof);
   box(roof,mid+s*1.48,10,3,3.93,.53,2.1,-s*.63);
   box(gilt,mid+s*1.48,10.27,4.08,3.93,.15,.17,-s*.63);
   box(roof,mid+s*3.14,4.21,3.91,.89,3,.1);
   box(gilt,mid+s*3.14,4.4,4,.45,.45,.08,.785)
  }
  box(0x563031,mid,2.73,3,2.65,3.45,1.24);
  box(gilt,mid,2.8,3.7,.09,3.25,.16);
  arcade(mid,3.34,2.84,3.61,c,gilt);
  put(log,roof,mid,7.13,3.59,4.36,.55,4.36,0,0,Math.PI/2);
  for(let w of [4.54,3.54,1.05])put(loop,gilt,mid,7.13,4,w,w,w);
  for(let j=0;j<24;j++){
   const a=j*Math.PI/12;
   box(gilt,mid+1.95*Math.sin(a),7.13+1.95*Math.cos(a),4.1,.11,j%2?.14:.38,.14,-a)
  }
  box(gilt,mid+.56,7.49,4.15,1.64,.13,.16,.59);box(gilt,mid-.32,7.73,4.15,.14,1.51,.17,.54);
  jewel(0xffde60,mid,7.13,4.2,.47,.47);
  for(const s of [-1,1])for(let i=0;i<12;i++){
   const x=mid+s*(3.35+i*.93),z=6+.42*Math.sin(i);
   box(c,x,1.35,z,.98,.91,1.18);
   jewel(0x447526,x,2,z,1.45,1);
   if(i%3===1)jewel(0x244e26,x,3,z,.91,4.38);
   for(let j=0;j<7;j++)jewel([0xff80af,0xffec94,0xfffaf2][j%3],x+.45*Math.sin(j*4),2.33+.18*Math.cos(j*3),z+.39*Math.cos(j),.29,.34)
  }
  lift=shift=0
  const walls=[[23,37,10,36,2,28,2,12,9,3,32,3],[31,37,43,41,54,44,68,42,79,39,87,35,89,25,87,7,76,3,66,3]]
  for(const line of walls){
   for(let i=2;i<line.length;i+=2){
    const x=line[i-2],z=line[i-1],u=line[i]-x,v=line[i+1]-z,n=Math.ceil(Math.hypot(u,v)),yaw=Math.atan2(-v,u)
    for(let j=0;j<n;j++){
     const a=x+u*j/n,b=z+v*j/n
     put(slab,c,a,1.35,b,1.1,3.45,.84,0,yaw)
     put(slab,gilt,a,2.93,b,1.12,.15,.97,0,yaw)
     if(j%2)put(slab,c,a,3.32,b,.79,.62,.95,0,yaw)
    }
    if(i>2)spire(x,z,4.26,2.6,c,roof)
   }
  }
  merge(true,{type:'townWall'})
  }
 }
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
 d.chart=CoralChart
 const {shore}=CoralChart,paths=chartLines(CoralChart),spawn=[8,42],boss=[78,7]
 const objects=CoralChart.objects.filter(o=>clearance(paths,o.x,o.z)>o.radius+.21)
 // The palm behind the grotto already fades in WebGL. Avoid a second canvas mask over the cave.
 const occluders=objects.flatMap((o,i)=>o.type==='palm'&&o.x===9.63&&o.z===32.05?[]:[i])
 const decks=CoralChart.cau.map((p,i)=>[i===3?'stair':'timber',deckLine(p)])
 CoralChart.decks=decks
 const land=shore.split('')
 for(let k=0;k<4500;k++){
  const x=k%90+.5,z=(k/90|0)+.5
  if(clearance(paths,x,z)<.52)land[k]='1'
  if(decks.some(([t,p])=>t!=='stair'&&p.slice(3,-3).some(([a,b])=>Math.hypot(a-x,b-z)<CHART_BRIDGE+.22)))land[k]='0'
 }
 Object.assign(d,{paths,spawn,boss,objects,expanded:true,hills:[],water:[['coast']],occluders})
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
 merge(false,{type:'cave'});
 // Planks follow the fitted image-space deck rather than a second route.
 // The north-west natural arch is a landmark over open water, not a road.
 for(let i=0;i<=36;i++){
  const a=PI*i/36,x=17.1+7.15*cos(a),y=6.75*sin(a)
  for(let j=-2;j<=2;j++)rock(limestone[(i+j+5)%5],x,y+.17*sin(i+j),7+j*.82,2.55,2.36,1.74,a)
  if(i%2===1)foliage(x,y+1.28,7.74,1.78,i)
 }
 merge(false,{type:'arch'})
 for(const [type,deck]of CoralChart.decks){
  const arch=type==='arch',pier=type==='pier',half=CHART_BRIDGE+.52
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
const DawnQuay=(()=>{
 const chart={"hinh":"thanh.png","o":[0,0,1586,992],"duong":[[30,100,30,72,27,67,30,62,37,58,44,58,49,52,51,48],[37,58,31,52,25,45,17,37,14,30,20,26,20,17],[27,67,21,65,17,59,15,53],[57,27,57,23,57.5,18],[48,38,41,39,36,34,34,28,37,24],[68,34,73,28,76,25,82,21],[66,48,76,48,84,49,88,50],[59.5,51,60,58,59,65,55,70,49,74,45,71],[68,60,72,62,80,62,83,56,84,49],[62,80,66,74],[76,75,82,73,88,73,90,68]],"cau":[[80,63,88,63],[66,74,71,71,76,75],[88,50,97,54]],"vong":[58.5,40,10.5,12.5],"nuoc":[[99,48,96,52,92,56,86,57,84,63,79,66,70,66,65,64,64,70,60,74,54,78],[72,68,74,78]],"moc":[["cung dien dong ho",55,9,40,18],["dai phun nuoc",58.5,39,7,16],["nha nguyen mai lam",76.5,37,13,20],["san tap ngua",89,31,17,13],["cong thanh hai thap",30,74,14,20],["cong tay bac",20,14,8,8],["nha tra tren dao",74,55,9,13],["thac hai tang",45,26,7,14],["day cho tay",23,46,40,38]]}
 const {sin,cos,PI,abs,max,min,hypot,atan2,floor}=Math
 const water=chart.nuoc.map((line,i)=>[i?1.8:2.18,...line.map((n,j)=>n*(j%2?.5:.9)-.5)])
 const bridges=chart.cau.map(deckLine)
 const banks=(x,z)=>clearance(water,x,z)
 const pool=[52,19],rim=(x,z)=>hypot(x-pool[0],z-pool[1])<=2.25
 function build(d){
  d.ve=ctx=>render(d,ctx)
  d.spawn=[52,25];d.water=[['canal']];d.objects=[];d.occluders=[]
  const add=(type,x,z,radius,height,v=0)=>d.objects.push({type,x,z,radius,height,v})
  d.paths=chartLines(chart)
  // Nối hai đầu cầu đỏ ở phía đông kênh với đường bờ.
  d.paths.push([1.4,80*.9-.5,62*.5-.5,80*.9-.5,63*.5-.5]);
  d.paths.push([1.4,88*.9-.5,63*.5-.5,91*.9-.5,60*.5-.5,94*.9-.5,55*.5-.5]);
  // East quay stairs connect the island promenade to the lower crossing.
  d.paths.push([2.5,80.5,33.5,81.1,30.3,84,27.5,86.8,26.5])
  const [a,b,u,v]=chart.vong
  const circle=Array.from({length:49},(_,i)=>[(a+u*cos(i*PI/24))*.9-.5,(b+v*sin(i*PI/24))*.5-.5]).flat()
  d.paths.push([1.75,...circle])
  // Paved plaza extends from the outer ring to the rim of the fountain.
  for(let j=-5;j<=5;j++){
   const half=9*Math.sqrt(1-j*j/36)
   d.paths.push([1.22,52-half,19+j,52+half,19+j])
  }
  add('fountain',52.5,19.5,2.25,4)
  add('chapel',68.85,18.3,4,9)
  add('fallTown',40.5,13,2.3,6)
  add('paddock',80.1,15.5,3,4)
  add('southGate',27,37,0,10);add('northGate',18,7,0,5)
  for(const [x,z,v] of [[8,12,0],[13,9,1],[23,9,3],[28,9,2],[6,20,1],[14,22,0],[22,16,1],[28,19,3],[34,23,2],[9,29,0],[18,27,3],[26,15,1],[32,34,2],[38,32.8,0],[66.6,27.65,1]])add('house',x,z,2.85,6,v)
  for(const [x,z]of [[18,24],[30,23],[35,25],[22,19],[12,32],[37,35]])add('stall',x,z,1,2.4)
  add('forge',24,19,.68,2);add('well',36,31,1,3)
  for(const [x,z]of [[23,42],[31,42],[44,24],[62,22],[44,16],[60,16],[49,11],[54,11],[57,29],[64,28],[72,33],[81,32],[16,11],[26,27],[30,32],[69,23]])add('lamp',x,z,.24,2.7)
  for(const [x,z]of [[6,26],[24,14],[40,21],[45,30],[57,12],[75,22],[84,11],[76,33],[82,38],[70,42],[12,36],[39,40],[64,7]])add('bloom',x,z,.55,5.8)
  for(const [x,z]of [[3,12],[10,6],[10,16],[31,6],[37,8],[43,11],[56,9],[60,10],[64,12],[72,8],[79,7],[87,21],[4,33],[16,37],[33,40],[73,39],[59,43],[21,44],[34,46]])add('tree',x,z,.65,6.5)
  const roads=d.paths.slice(0,chart.duong.length)
  const decks=d.paths.slice(chart.duong.length,chart.duong.length+chart.cau.length)
  const edge=(x,z)=>{
   // Lòng kênh xuyên cả ba nhịp cầu, giới hạn trong hai mố.
   const channel=max(abs(x-63.9)-4.13,abs(z-36.5)-4.55)
   const bank=min(banks(x,z),channel)
   if(bank>1||clearance(decks,x,z)<0)return bank
   return max(bank,-clearance(roads,x,z)+.2)
  }
  const data=new Uint8Array(360*200)
  for(let j=0;j<200;j++)for(let i=0;i<360;i++)data[j*360+i]=max(0,min(255,128+32*edge((i+.5)/4,(j+.5)/4)))
  d.coast={width:360,height:200,data,at:edge}
 }
 // Giữ độ cong của cầu f853d85 trên toàn bề rộng lối đi mới.
 const spans=bridges.slice(0,2).map((deck,k)=>({
  deck,lift:k?2.54:1.68,left:deck[0][0],right:deck[deck.length-1][0]
 }));
 function deckRise(x,z){
  // Dầm ngang song song. Nội suy theo x để mép cầu không đứt tại khúc cua.
  let h=0;
  for(const {deck,lift,left,right} of spans){
   if(x<=left||x>=right)continue;
   let i=1;
   while(deck[i][0]<x)i++;
   const [a,b]=deck[i-1],[c,d]=deck[i];
   const distance=abs(z-b-(d-b)*(x-a)/(c-a)),t=(x-left)/(right-left);
   h=max(h,lift*4*t*(1-t)*max(0,min(1,(3.5-distance)/.48)));
  }
  return h
 }
 function rise(x,z){
  const stairs=2.45*max(0,min(1,(14-z)/5))*max(0,min(1,(20-abs(x-50))/7))
  return max(stairs,deckRise(x,z))
 }
 function render(d,{T,scene,height}){
  const {place,update}=cumAnh(T,scene,'18')
  d.capNhat=update
  const cottage=(x,y)=>[-.04,y>.6?.65-.32*(y-.6):y<.16?.62:.54]
  const towers=(x,y)=>[0,(x<.26||x>.74)?.24*min(1,(1-y)*6):.13]
  const canopy=(x,y)=>[0,y<.31?.11:.06+.42*Math.sqrt(max(0,1-(2*x-1)**2-((y-.65)/.38)**2))]
  for(const {type,x,z,v} of d.objects){
   const y=height(x,z)-.06
   if(type==='house')place(v%2?'pho':'nha',x,y,z,6.82,7.15,cottage,{front:1.8,light:.86})
   if(type==='stall')place('sap',x,y,z,4.12,3.69,(u,h)=>[0,h>.67?.45:h<.38?.41:.14],{light:.9})
   if(type==='chapel')place('nha-tho',x,y,z,10.5,10.6,towers)
   if(type==='southGate'||type==='northGate'){
    const w=type==='southGate'?14:10
    place('cong',x,y,z,w,w*.78,towers)
   }
  }
  // Xen các cụm cây dọc bờ, chừa cả đường đi lẫn nền công trình.
  for(let i=0;i<180;i++){
   const x=2+5*(i%18)+sin(i),z=2+5*floor(i/18)+cos(i)
   if(banks(x,z)<1.5||clearance(d.paths,x,z)<1.8||d.objects.some(o=>hypot(x-o.x,z-o.z)<o.radius+3))continue
   place(i%4?'cay':'dao',x,height(x,z)-.1,z,7,7+sin(i),canopy,{resolution:42,front:2,range:34})
  }
  spans.forEach(({deck,left,right},k)=>{
   const w=right-left
   // Mỗi cột ảnh bám theo trục gấp khúc của sàn cầu.
   const rail=(u,h)=>{
    const bend=k?3.5*abs(u-.5)-1.75+.5*(u-.5):.5*(u-.5)
    return [bend/w,(h<.4?.36:.21)/w]
   }
   for(const side of [-1,1]){
    const z=(deck[0][1]+deck[deck.length-1][1])/2+side*2.94
    place(k?'da':'do',(left+right)/2,k?-.14:-.36,z,w,k?4.28:3.97,rail,{always:true,light:k?.92:1.08})
   }
  })
 }
 function prop(type,{B,C,O,P,K,x,y,z,T,scene,motions,loop,item}){
  if(['house','stall','northGate','southGate','chapel'].includes(type))return true
  const marble=0xf1daa0,edge=0xb49160,gold=0xe9a736;
  if(type==='fallTown'){
   for(let j=0;j<2;j++){
    const h=2.3-j*2.3
    B(edge,0,h+.93,j*1.4,5.6,2.55,1.45)
    for(let i=-7;i<=7;i++)B(i%2?0x78ddff:0x34a4c1,i*.26,h+1.05,.8+j*1.4,.27,2.64,.24)
    for(let i=-4;i<=4;i++)O(0xe5ffff,i*.49,h+.22,1.19+j*1.4,.8,.5,.76)
   }
   const jets=new T.InstancedMesh(new T.BoxGeometry(.087,.39,.09),new T.MeshBasicMaterial({color:0xe2fbff}),88),m=new T.Matrix4()
   jets.position.set(x,y,z);scene.add(jets)
   motions.push(t=>{for(let i=0;i<88;i++)jets.setMatrixAt(i,m.makeTranslation(1.78*sin(i*4.3),4.74-2.3*(i%2)-(t*3.47+i*.72)%2.4,1.02+1.4*(i%2)));jets.instanceMatrix.needsUpdate=true})
  }
  if(type==='paddock'){
   for(let s of [-1,1]){
    for(let j=-7;j<=7;j+=2)B(0x753f23,j, .62,s*3.1,.18,1.25,.18)
    for(let h of [.45,.99]){
     B(0xab7642,0,h,s*3.1,14,.13,.19);B(0xab7642,s*7,h,0,.17,.13,6.3)
    }
    for(let i=0;i<3;i++)C([0xeddbb1,0xbc4528,0xffca4a][i],s*4,1.55,-2+i*.13,1.51-i*.49,.18,1.51-i*.49,0,0,1.57)
    B(edge,s*4,.68,-2,.21,1.4,.2)
   }
   for(const [a,b,c]of [[-3,1,0x88472b],[2,.45,0xb5743e],[5,1.5,0x562f26]]){
    O(c,a,1.06,b,1.84,.87,.72);O(c,a-.69,1.49,b,.63,1.25,.55,.43);O(c,a-1.03,1.96,b,.93,.51,.52,.28)
    O(0x302229,a+.95,.84,b,.26,1.29,.34,.25)
    for(let s of [-1,1]){
     B(c,a-.9,2.28,b+s*.14,.13,.34,.12)
     for(let j of [-1,1])B(c,a+j*.59,.53,b+s*.18,.18,1,.19,.08*j)
    }
   }
  }
  if(type==='fountain'){
   for(const [w,h,c]of [[4.5,.16,edge],[4.26,.3,marble],[3.85,.34,0x24c2d6],[2.1,.45,edge],[1.2,.62,marble],[.78,1.05,marble],[2.36,1.38,edge],[2.25,1.49,marble],[2.08,1.54,0x4adce7],[.43,1.87,gold]])C(c,0,h,0,w,h===1.05?.92:.17,w);
   C(gold,0,2.03,0,.27,1.12,.27);O(0x36e5ff,0,2.87,0,.56,.86,.56);
   for(let j=0;j<3;j++)P(loop,gold,0,2.87,0,1.57,1.57,1.57,.32,j*.94,.32);
   const drops=new T.InstancedMesh(new T.BoxGeometry(.073,.126,.072),new T.MeshBasicMaterial({color:0xa6fdff}),168);
   drops.position.set(x,y,z);drops.frustumCulled=false;scene.add(drops);
   const m=new T.Matrix4();
   motions.push(t=>{for(let i=0;i<168;i++){
    const a=(i%12)*PI/6,f=(t*.89+Math.floor(i/12)/14)%1,r=.66+1.04*f;
    drops.setMatrixAt(i,m.makeTranslation(r*cos(a),1.54+f*1.46-f*f*2.58,r*sin(a)))
   }drops.instanceMatrix.needsUpdate=true})
  }
 }
 function draw({put,slab,log,stone,height,merge}){
  const block=(c,x,y,z,w,h,d,a=0)=>put(slab,c,x,y,z,w,h,d,0,a)
  const ivory=0xf4e1b9,blue=0x315cac,gold=0xd9a04c
  for(let i=0;i<20;i++){
   const z=9+i*.26
   block(ivory,51.5,height(51.5,z)+.035,z,4.26,.18,.28)
   for(const s of [-1,1])block(gold,51.5+s*2,height(51.5,z)+.15,z,.16,.16,.28)
  }
  for(let i=0;i<120;i++){
   const a=i*PI/60
   for(const r of [2.5,4,5.9,6.22]){
    const x=52.5+r*sin(a),z=19.5+r*cos(a)
    block(i%3?ivory:i%2?blue:gold,x,height(x,z)+.05,z,r*.054,.058,r===4?.76:.24,a)
   }
  }
  spans.forEach(({deck},k)=>{
   const red=k===0;
   deck.forEach(([x,z],i)=>{
    const [a,b]=deck[max(0,i-1)],[c,d]=deck[min(deck.length-1,i+1)];
    const slope=Math.atan2(height(c,d)-height(a,b),c-a);
    const h=height(x,z);
    const tile=red?(i%2?0xa8683a:0x935731):(i%2?ivory:0xdcc79c);
    put(slab,tile,x,h-.05,z,.44,.21,5.98,slope);
   });
  });
  // Giữ cầu mái xanh phía đông.
  const deck=bridges[2];
  for(let i=1;i<deck.length;i++){
   const [x,z]=deck[i],[a,b]=deck[i-1],yaw=Math.atan2(b-z,x-a),h=height(x,z)
   block(i%3?ivory:0xddc6a0,x,h+.018,z,.49,.19,5.94,yaw)
   for(const s of [-1,1]){
    const X=x+s*2.94*sin(yaw),Z=z+s*2.94*cos(yaw)
    if(i%4===1)block(ivory,X,h+.41,Z,.25,.98,.26)
    block(gold,X,h+.91,Z,.48,.16,.17,yaw)
    if(i%6===1)block(0x854126,X,h+1.56,Z,.17,3.17,.18)
    block(blue,X-s*1.44*sin(yaw),h+3.15,Z-s*1.44*cos(yaw),.5,.22,3.26,yaw)
   }
  }
  merge(true,{type:'span'})
  for(const line of chart.nuoc){
   const bank=deckLine(line)
   for(let i=1;i<bank.length;i++){
    const [x,z]=bank[i],[a,b]=bank[i-1],yaw=Math.atan2(b-z,x-a)
    for(let s of [-1,1]){
     const X=x+s*2.23*sin(yaw),Z=z+s*2.23*cos(yaw)
     if(abs(banks(X,Z))>.36||clearance(DayAtlas[-1].paths,X,Z)<.25)continue
     block(ivory,X,.16,Z,.46,.48,.55,yaw)
     if(i%3===0)put(stone,0x648732,X,.57,Z,.73,.52,.69)
    }
   }
  }
  merge()
 }
 return {banks,pool,rim,build,rise,deckRise,prop,draw}
})();

// Coordinates in the signed-off drawings refer to the whole frame, including the margins.
// World-cell radii. Keep room for sidestepping mobs even on curved decks.
const CHART_ROAD=2.7,CHART_BRIDGE=2.45
function chartLines(c,width=CHART_ROAD){
 return [...c.duong,...c.cau].map((p,j)=>[j<c.duong.length?width:Math.min(width,CHART_BRIDGE),...p.map((v,i)=>v*(i%2?.5:.9)-.5)])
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
const CoralChart={"hinh":"vung-06-11.png","o":[0,0,735,357],"duong":[[9,86,17,84,23,78,25,71,22,62,21,56,17,50,13,42,11.5,34,9,29],[31,51,33,48,36,42,41,37,44,31,43,23,39,18,35,15],[31,51,33,57,36,63,41,66,47,69],[56,25,60,28,66,31,68,34],[56,25,56,18,62,14,68,14,72,19,80,19,87,15],[73,41,76,46,76.5,53,73,59,66,60,58,62,55,69,54,75,58,80,63,81],[14.5,80,17,84]],"cau":[[21,56,31,51],[46,25,56,25],[47,69,54,69],[68,34,73,41],[68,61,77,74,88,78]],"nuoc":"tat ca phan khong phai cat/da la bien","moc":[["vom da",19,14,20,28],["hang da phat sang",14.5,71,14,22],["xac tau dam",50,50,12,18],["choi dong bac",88,11,16,24],["choi dong nam",89,68,17,30],["da bien nam",30,88,12,16]],"shore":"000000000000000000111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111000011000000000000000000000000000000000000111110000000001111000100000000000000000000000000000011110000000000000000000000000111000000111111100000011111111110000000000111000000000000000001111000000000000000000000000111000000111111110000011111110100000000001110000000000000000000010000000000111100000000000111000000011111111000111111110000000000011100000000111111100000000000000000111000000000001111000000011111111111111111110000000000111000011100111111111100001100000000000000000001111111111001111111111111111111111000000000110000111000011111111111111111000000000000000111111111111111111111111111111111111100000011100001110000011111111111111111110000000000001111111111111111111100000000000000000010000111100001110000011111111000001111111000000000011111111111111111111000000000000000000010000111100011100000001110000000001111111100000000011111111111111111111100000000000000011100000111100011100000000000000000001111111000000000000111111111111111000000000000000000000000000111000111100000000000000000001111111000000000000111111111111100000000000000000000000000000111000111100000000000000000000101111000000000000111111111111100110000000000000000011000000111000111100000000100000000000101111111000000001111111111111001110000000000000011111100000111111111100000001110000000001111111111100000000100000111111111111000000000000111111100000001111111000000011100000011111111111111100000000000000001111111110000000000001111111000000000111111000000010000000111111111111111000000000000000000111111100000000000000111100000000000001111000000000000001111111111111111000000000000000000011111000000000000000000000000000000001111000000000000011111111111111000000000000000000000011111100000000000000000000000000000001111001000000000111111111111110000000000000000000000011111110000000000000000000000000000001111001000000001111111111110000000000000000000000000111111111000000000000000000000000000001111100000000001111111111110000000000000000000000001111111111000000000000000000000000010001111100000000000111111111110000000000000000000000011111111111000000000000000000000000111111111111000000000000001111111000000000000000000000011111111111000000000000000000000001111111111111100000000000000111111000000000000000000000111111111111100000000000000000000011111111111111110000000000000111110000000000000000000000111111111111100000000000000000000011111111111111110000000000011111110000000000000000000001111111111111100000000011000000000111111111111111111100000000111111110000000000000000000011111111111111100000000111111110000111111111111111111110000000111111111000000000000000011111111000111111000000000111111111000111111111111111111110000000011111111100000000000001111111110000011110000000000011111110000111111111111111111111000000011111111110000000000011111111111000000000000000000011111110000111111111111111111111100000011111111111000000000011111111111100000000000000000111111110000111111111111111111111100000011111111111000000000001111111111110000000000000001111111111000111111111111111111111110000001110001111000000000001111111111100000000000000011111111111100111111111110001111111110000000000000011000000000001111111100000000000000011111111111111100111111111100000111111110000000000000000000000000011111111000000000000000001111111111111000111111111000000111111110000000000000000000000000111111111000000000000000000011111111111111111111111000000011111110000000000000000000000000111111111100000000000000000000111111111111111111111000000011111100000000000000111000000000011111111100000000111110000000011111111111111111111100000111111000000000000001111100000000001111111100000000000000000000000000000111111111111111111111110000001100000001111100000000000011111000000000000000000000000000000011111111111111111110000000011110000000011000011000000000000000011000000000011111100000000111111111111111111100000000111110000000000000111100000000000000011100000000000001111111111111111111111111100000000001111110000000000001111100000000000000111100000000000001111111111111111111111111100000000001111110110000000000111000000000000000011000000000000011111111111111111111111111100000000000111100000000000000000000000000000000000000000000000111111111111111111111111111110000000000011000000000000000000000000000000000000000000000001111111111111111111111111111111100000000000000000000000000000000000000000000000000000000011111111111111111111111111111111100000000000000000000000000000000000000000000000000000000011111111111111010","objects":[{"type":"wreck","x":45.43,"z":25.78,"height":7.55,"radius":3.5,"v":0},{"type":"rock","x":26.17,"z":45.73,"height":7.83,"radius":1.8059999999999998,"v":1},{"type":"rock","x":30.74,"z":46.58,"height":4.84,"radius":1.204,"v":2},{"type":"rock","x":82.96,"z":15.95,"height":6.98,"radius":3.01,"v":3},{"type":"rock","x":5.19,"z":25.36,"height":1.15,"radius":2.279,"v":0},{"type":"rock","x":61.23,"z":44.87,"height":5.98,"radius":1.634,"v":1},{"type":"rock","x":69.38,"z":45.87,"height":3.99,"radius":1.505,"v":2},{"type":"rock","x":73.33,"z":25.64,"height":3.42,"radius":1.1609999999999998,"v":3},{"type":"palm","x":5.31,"z":15.24,"height":6.98,"radius":0.44,"v":0},{"type":"palm","x":28.27,"z":7.98,"height":6.7,"radius":0.44,"v":1},{"type":"palm","x":58.4,"z":7.98,"height":7.69,"radius":0.44,"v":2},{"type":"palm","x":69.01,"z":7.83,"height":8.4,"radius":0.44,"v":3},{"type":"palm","x":87.28,"z":6.41,"height":6.27,"radius":0.44,"v":0},{"type":"palm","x":34.07,"z":29.77,"height":6.84,"radius":0.44,"v":1},{"type":"palm","x":55.19,"z":38.32,"height":7.26,"radius":0.44,"v":2},{"type":"palm","x":9.63,"z":32.05,"height":6.55,"radius":0.44,"v":3},{"type":"palm","x":3.33,"z":39.6,"height":8.26,"radius":0.44,"v":0},{"type":"palm","x":9.88,"z":49,"height":5.98,"radius":0.44,"v":1},{"type":"palm","x":81.85,"z":49.57,"height":6.41,"radius":0.44,"v":2},{"type":"palm","x":80,"z":33.05,"height":5.84,"radius":0.44,"v":3},{"type":"palm","x":87.04,"z":38.75,"height":5.84,"radius":0.44,"v":0},{"type":"coral","x":21.48,"z":15.53,"height":1.99,"radius":0.46,"v":1},{"type":"coral","x":17.65,"z":18.38,"height":1.99,"radius":0.46,"v":2},{"type":"coral","x":40.62,"z":21.51,"height":1.99,"radius":0.46,"v":3},{"type":"coral","x":42.72,"z":2.99,"height":1.99,"radius":0.46,"v":0},{"type":"coral","x":47.78,"z":3.7,"height":1.99,"radius":0.46,"v":1},{"type":"coral","x":39.01,"z":41.17,"height":1.99,"radius":0.46,"v":2},{"type":"coral","x":44.32,"z":43.73,"height":1.99,"radius":0.46,"v":3},{"type":"coral","x":49.75,"z":46.3,"height":1.99,"radius":0.46,"v":0},{"type":"coral","x":84.57,"z":20.09,"height":1.99,"radius":0.46,"v":1},{"type":"coral","x":29.38,"z":33.05,"height":1.99,"radius":0.46,"v":2},{"type":"coral","x":51.36,"z":17.81,"height":1.99,"radius":0.46,"v":3},{"type":"coral","x":57.53,"z":11.11,"height":1.99,"radius":0.46,"v":0},{"type":"coral","x":59.63,"z":28.63,"height":1.99,"radius":0.46,"v":1},{"type":"coral","x":55.8,"z":23.08,"height":1.99,"radius":0.46,"v":2},{"type":"coral","x":6.05,"z":40.74,"height":1.99,"radius":0.46,"v":3},{"type":"coral","x":64.57,"z":25.78,"height":1.99,"radius":0.46,"v":0}]};
