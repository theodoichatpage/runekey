const Azure=(()=>{
 const T=THREE,parts={},root=new T.Group(),mid=new T.Group(),body=new T.Group();
 root.add(mid);mid.add(body);
 for(const [name,[pivot,tris]] of Object.entries(KnightParts)){
  const geo=new T.BufferGeometry(),pos=[],colors=[];
  for(const row of tris){
    pos.push(...row.slice(0,9));let c=new T.Color(row[9]);
    for(let i=0;i<3;i++)colors.push(c.r,c.g,c.b)
  }
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  mat.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>',`
    vec3 c7=gl_FragColor.rgb;
    c7=mix(c7,vec3(.054,.071,.144),.54*(1.-smoothstep(.02,.34,abs(normal.z))));
    gl_FragColor.rgb=floor(clamp(c7*1.13-.024,.0,1.)*17.+.5)/17.;`)};
  const part=parts[name]=new T.Mesh(geo,mat);part.position.set(...pivot);
  part.castShadow=part.receiveShadow=true;(name.startsWith('boot')?mid:body).add(part)
 }
 let facing=.67,goal=.67,lastX,lastZ,phase=0;
 function pose(scene,x,y,z,t,dt,act,focus,visible=true){
  if(root.parent!==scene)scene.add(root);
  root.visible=visible;if(!visible)return;
  const dx=x-(lastX??x),dz=z-(lastZ??z),d=Math.hypot(dx,dz);
  lastX=x;lastZ=z;
  if(d>.001&&d<1.6){goal=Math.atan2(dx,dz);phase+=d*5.7}
  if(focus)goal=Math.atan2(focus.x-x,focus.y-z);
  facing+=Math.atan2(Math.sin(goal-facing),Math.cos(goal-facing))*(1-Math.exp(-dt*18));
  const walk=Math.min(1,d/Math.max(.001,dt*2.3)),s=Math.sin(phase)*walk;
  const attack=act?.i??-1,raise=act?.up||0;
  root.rotation.y=facing;root.position.set(x,y-.014+raise,z);root.scale.setScalar(1.015);
  mid.position.z=(act?.go||0)*.55;
  body.rotation.z=-(act?.r||0)*.7;body.position.y=.013*Math.sin(t*.003)+.04*walk*Math.abs(Math.cos(phase));
  parts.head.rotation.y=.09*Math.sin(t*.0019);
  parts.cape.rotation.x=.075*Math.cos(t*.004)+walk*.39;
  parts.plume.rotation.x=.11*Math.sin(t*.005)+walk*.17;
  for(let k of [-1,1]){
   let b=parts['boot'+k];b.rotation.x=k*s*.56;b.position.y=.65+.085*walk*Math.max(0,k*Math.cos(phase));
   b.position.z=k*.064;
   parts['arm'+k].rotation.x=k*s*-.33+.045*Math.cos(t*.003);
  }
  if(attack>=0){
   parts['arm-1'].rotation.x=([-.7,.21,-1.4,-1.83,.13,-1.1,-1.35,-.3,-.1][attack]||0)+(act.a||0);
   parts['arm1'].rotation.x=-.4;parts['arm-1'].rotation.y=act.a||0
  }else parts['arm-1'].rotation.y=.12;
 }
 return {pose,root}
})();
