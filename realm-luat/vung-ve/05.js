(atlas,c)=>{
 const d=atlas[5]
 const props=[['coi',74,14,14,.84],['nha',80,16,7,.86],['coi',15,6,11,.72],['coi',25,3,6,.42],
 ['coi',45,4,7,.46],['vom',51,4,6,.73],['hang',17,31,12,1.28]]
 dungVungB(d,c,props,(t,g)=>{
  if(t==='coi'){
   coiB(g,0xb73115)
   for(const x of [-4,4])for(let j=0;j<6;j++){
    g.B(0x78431f,x,.67,j*1.1,.19,1.6,.19)
    for(const y of [.53,1.15])g.B(0x874926,x,y,j*1.1,.16,.15,1.16)
   }
  }else if(t==='nha')nhaB(g,0xbc3218)
  else if(t==='vom')vomB(g)
  else{
   hangB(g)
   for(let i=0;i<19;i++)g.O(i%2?0xe89eff:0x8c53db,3.5*Math.sin(i),5*Math.abs(Math.cos(i))+.8,2,.65,.64,.69)
  }
 })
 d.hills=[[21,7,18,1.67],[70,12,23,2.1],[45,5,21,1.35]]
 rungB(d,c,46)
 const paint=d.paint
 d.paint=ctx=>{
  paint(ctx)
  const {T,scene,height}=ctx
  const stems=[],ears=[],obj=new T.Object3D()
  let seed=35
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<5400;i++){
   const x=rand()*90,z=rand()*50
   if(clearance(d.paths,x,z)<.38||d.coast.at(x,z)<.34)continue
   for(let j=0;j<5;j++){
    const a=x+rand()-.5,b=z+rand()-.5,y=height(a,b),h=.68+rand()*.72
    const s=.12+.24*rand()
    stems.push([a+s*.5,y+h*.5,b,.09,h+.12,.1,-s/h,j%2?0xd2870c:0xf9b51c])
    ears.push([a+s+.1,y+h+.1,b,.15,.52,.14,-.63,j===1?0xfff5c4:0xffd558])
   }
  }
  for(const group of [stems,ears]){
   const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),group.length)
   group.forEach(([x,y,z,w,h,q,r,col],i)=>{
    obj.position.set(x,y,z);obj.scale.set(w,h,q);obj.rotation.z=r;obj.updateMatrix()
    mesh.setMatrixAt(i,obj.matrix);mesh.setColorAt(i,new T.Color(col))
   })
   mesh.receiveShadow=mesh.castShadow=true;scene.add(mesh)
  }
 }
}
