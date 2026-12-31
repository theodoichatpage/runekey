// Bờ Suối • world space, t in seconds. Purely cosmetic.
(function(){
 let scene,mesh,drops,at,surface,u,last=-Infinity,slot=0,px,pz,lastStep;
 const center=z=>14+1.05*Math.sin(z*.33);
 function dispose(){
   for(const o of [mesh,drops])if(o){o.removeFromParent();o.geometry.dispose();o.material.dispose()}
   scene=mesh=drops=u=at=surface=undefined;last=-Infinity;lastStep=px=pz=undefined;
 }
 function init({T,scene:root,height,waterAt}){
   dispose();scene=root;at=waterAt;surface=height;
   const v=[],idx=[],data=[],nx=24,nz=400;
   for(let j=0;j<=nz;j++){
     const z=-18+j*80/nz;
     for(let i=0;i<=nx;i++){
       const a=i*4/nx-2,x=center(z)+a,k=j*(nx+1)+i;
       const ford=Math.min(1,Math.max(0,2.6-Math.abs(z-29.5)));
       const edge=Math.max(0,1-Math.abs(a)/2);
       const wake=Math.max(0,1-Math.abs(Math.abs(a)-1.44)*4)*Math.max(0,1-Math.abs(z-20.85)*1.25);
       const foam=Math.max(wake,Math.max(0,1-edge*5)*(.4+.27*Math.sin(z*4+a*2)),ford*.3);
       v.push(x,height(x,z)+.021,z);data.push(edge*(1-.73*ford),foam);
       if(i<nx&&j<nz)idx.push(k,k+nx+1,k+1,k+1,k+nx+1,k+nx+2);
     }
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(v,3));
   g.setAttribute('flow',new T.Float32BufferAttribute(data,2));g.setIndex(idx);
   u={stage:{value:0},t:{value:0},rip:{value:Array.from({length:4},()=>new T.Vector3(0,0,-100))}};
   mesh=new T.Mesh(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
   vertexShader:`uniform float t;attribute vec2 flow;varying vec2 p;varying float depth,foam;
   void main(){vec3 v=position;p=v.xz;depth=flow.x;foam=flow.y;
   v.y+=depth*(.014*sin(p.y*6.-t*3.)+.009*sin(p.x*9.+p.y*4.-t*2.));
   gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);}`,
   fragmentShader:`uniform float t,stage;
uniform vec3 rip[4];
varying vec2 p;
varying float depth,foam;
void main(){
 vec2 q=vec2(p.x-14.-1.05*sin(p.y*.33),p.y); q.y-=.38*sin(q.x*3.)*foam;
 float d=clamp(depth,0.,1.);
 float r=0.;
 if(stage>=9.)for(int i=0;i<4;i++){
   float a=t-rip[i].z;
   if(a>=0.&&a<.78){
    float s=length(p-rip[i].xy);
    r+= (1.-smoothstep(.015,.069,abs(s-a*.95)))*(1.-a/.78);
   }
 }
 float x=q.x*3.8+sin(q.y*3.7+t)*.65;
 float y=q.y*8.5-t*3.+sin(x+t*.6);
 float w=sin(x+y)*.46+sin(1.8*y-x*.45)*.34+cos(2.8*x-y)*.2;
 float shade=smoothstep(.14,.92,d+.055*w);
 vec3 col=mix(vec3(.46,.84,.76),vec3(.075,.46,.62),shade);
 float glint=smoothstep(.69,.93,w);
 if(stage>=5.){
   float sky=.5+.5*sin(q.x*1.9+q.y*.72+w*.52+t*.23);
   col=mix(col,vec3(.67,.9,.99),sky*sky*.24);
   col+=vec3(.105,.102,.074)*smoothstep(.36,.45,w)*(1.-d*.75);
   col+=glint*.19;
 }else col=vec3(.24,.65,.77)+w*.035;
 if(stage>=6.){
   float f=smoothstep(.38,.72,foam+w*.32);
   col=mix(col,vec3(.89,1.,.98),f*.91);
 }
 if(stage>=11.)col+=vec3(1.,.96,.72)*smoothstep(.84,.99,w)*.45;
 gl_FragColor=vec4(mix(col,vec3(.96,1.,1.),min(r,.93)),min(.99,.45+d*.48+foam*.36+r*.5));
}`}));
   mesh.name='BoSuoiFlow';mesh.visible=false;scene.add(mesh);
   const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(new Float32Array(24*3),3));
   drops=new T.Points(pg,new T.PointsMaterial({color:0xe3ffff,size:.035,transparent:true,opacity:.87,depthWrite:false}));
   drops.frustumCulled=false;drops.visible=false;scene.add(drops);
 }
 function update(t,{buoc=12,hero,foot}={}){
   if(!mesh)return;
   mesh.visible=buoc>=4;drops.visible=false;u.t.value=t;u.stage.value=+buoc;
   if(buoc<9)return;
   const x=hero?.x,z=hero?.y;
   const dist=Math.hypot(x-px,z-pz);
   if(t<last||dist>3){last=-Infinity;for(const r of u.rip.value)r.z=-100}
   if(px===undefined||dist>3){px=x;pz=z}
   const stepped=foot&&foot.z!==lastStep&&Math.abs(t-foot.z)<.2;
   if(foot)lastStep=foot.z;
   if((stepped||dist>.41)&&dist<=3&&t-last>.17){
     px=x;pz=z;
     const fx=stepped?foot.x:x,fz=stepped?foot.y:z;
     if(Number.isFinite(fx+fz)&&at(fx,fz)<0&&Math.abs(fz-20.5)>1.25){
       u.rip.value[slot].set(fx,fz,t);slot=(slot+1)%4;last=t;
     }
   }
   const pos=drops.geometry.attributes.position;let n=0;
   for(const r of u.rip.value){
     const a=t-r.z;if(a<0||a>.34)continue;
     for(let i=0;i<6;i++){
       const h=(1.25+.23*(i%3))*a-5*a*a;
       if(h>0)pos.setXYZ(n++,r.x+Math.cos(i*2.4)*a*1.24,surface(r.x,r.y)+.04+h,r.y+Math.sin(i*2.4)*a);
     }
   }
   if(n){pos.needsUpdate=true;drops.geometry.setDrawRange(0,n);drops.visible=true}
 }
 window.SUOI={init,update,dispose};
})();
