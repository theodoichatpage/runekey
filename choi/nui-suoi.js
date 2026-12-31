// RuneKey | Bờ Suối. Screen backdrop behind opaque terrain, ahead of old sky.
// Load nui-suoi.webp alongside this script. Pass original camera each frame.
(function(){
 const base=document.currentScript?.src||document.baseURI;
 let mesh,texture,cam,view,U;
 function dispose(){
  if(mesh){mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose()}
  texture?.dispose();mesh=texture=U=cam=view=null;
 }
 function init({T,scene,camera,renderer,url=new URL('nui-suoi.webp',base).href,buoc=12}){
  dispose();cam=camera;view=renderer;
  const g=new T.PlaneGeometry(2,2);
  texture=new T.TextureLoader().load(url,tex=>{if(tex===texture)mesh.visible=true},undefined,()=>console.warn('Không tải được nền Bờ Suối',url));
  texture.minFilter=T.LinearFilter;texture.magFilter=T.LinearFilter;texture.generateMipmaps=false;
  U={art:{value:texture},pan:{value:0},aspect:{value:1.778},time:{value:0},stepNo:{value:+buoc}};
  const m=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:U,
  vertexShader:`varying vec2 screen;
    void main(){screen=uv;gl_Position=vec4(position.xy,0.99999,1.);}`,
  fragmentShader:`uniform sampler2D art;
   uniform float pan,aspect,time,stepNo;
   varying vec2 screen;
   void main(){
    float v=1.-screen.y;
    float y=clamp((v+.028)/.47,0.,1.);
    float scale=clamp(aspect*.495,.32,.913);
    float shift=pan*(.51+.49*smoothstep(.4,.86,y));
    vec2 q=vec2(.5+(screen.x-.5)*scale+shift,1.-y);
    vec3 sky=texture2D(art,q).rgb;
    float low=smoothstep(.46,.96,y);
    vec3 haze=vec3(.77,.852,.77);
    sky=mix(sky,haze,.055+.18*low);
    if(stepNo>=10.){
      float x=screen.x+pan;
      float strand=.725+.035*sin(15.*x+.12*time)+.012*sin(37.*x-.105*time);
      float mist=1.-smoothstep(.008,.107,abs(y-strand));
      sky=mix(sky,vec3(.93,.956,.866),mist*.175);
    }
    sky=mix(sky,vec3(.61,.745,.585),smoothstep(.76,1.,y)*.84);
    gl_FragColor=vec4(sky,1.);
   }`});
  mesh=new T.Mesh(g,m);mesh.visible=false;mesh.name='BoSuoiPanorama';
  mesh.frustumCulled=false;mesh.renderOrder=-990;scene.add(mesh);
  update(0,{buoc});return mesh;
 }
 function update(t,{camera=cam,buoc}={}){
  if(!mesh)return;
  U.time.value=t;U.aspect.value=camera?.aspect||view.domElement.width/view.domElement.height;
  U.pan.value=Math.min(.041,Math.max(-.041,((camera?.position.x??18)-28)*.00079));
  if(buoc!=null)U.stepNo.value=+buoc;
 }
 window.NUI={init,update,dispose};
})();
