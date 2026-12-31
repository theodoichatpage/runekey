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
   const w=new T.Mesh(new T.PlaneGeometry(420,150),new T.MeshBasicMaterial({color:new T.Color().setRGB(...q.h,T.SRGBColorSpace),fog:false}));w.rotation.x=-Math.PI/2;w.position.set(44,-1.1,42);w.name='NenXa';scene.add(w);
   NUI.init({T,scene,camera,renderer,buoc:12});const o=scene.getObjectByName('BoSuoiPanorama'),m=o.material;m.depthTest=true;
   m.fragmentShader=m.fragmentShader.replace('vec3(.61,.745,.585),smoothstep(.76,1.,y)*.84',v3(q.h)+',smoothstep(.62,.85,y)').replace('vec3 haze=vec3(.77,.852,.77);','vec3 haze=vec3(.77,.852,.77);float l0=smoothstep(.12,.95,dot(sky,vec3(.299,.587,.114)));vec3 r0=l0<.5?mix('+v3(q.a)+','+v3(q.b)+',l0*2.):mix('+v3(q.b)+','+v3(q.c)+',l0*2.-1.);sky=mix(sky,r0,'+q.k.toFixed(2)+');'+(q.t?'sky=mix(sky,sky*.35+'+v3(q.t)+'*.65,(1.-smoothstep(.0,.52,y))*.8);':'')+'haze='+v3(q.h)+';').replace('vec3(.93,.956,.866)','mix('+v3(q.h)+','+v3(q.c)+',.5)');
   if(q.m)m.fragmentShader=m.fragmentShader.replace('texture2D(art,q)','texture2D(art,vec2(1.-q.x,q.y))');
   o.onBeforeRender=(r,s,c)=>NUI.update(performance.now()/1000,{camera:c})},
  dispose(){window.NUI&&NUI.dispose()}}})();
