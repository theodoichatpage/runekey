// Luật đứng và đi cho Tháp canh 3D. Nạp SAU display.js, không đổi hình ảnh.
//  1. Vật cản đè lên đường (tháp, rào, đèn, đá, cây) thành ô chặn cho cả người, quái và rương.
//  2. Suối ngoài đường không lội được; chỗ đường cắt suối vẫn là chỗ lội qua.
//  3. Quái và vật phẩm không đứng trong nước, cũng không đứng ngay sau hàng rào:
//     hình nhân vật vẽ đè lên cảnh 3D nên đứng sau rào trông như mắc vào rào (máy thấp, khuất khoảng 4 ô).
const RKLuat=(()=>{
const W=90,H=50,key=(x,y)=>y*W+x;
// Ba danh sách này chép từ display.js; kiem-luat.cjs báo nếu hai bên lệch nhau.
const FENCE=[[7,22,.18,4],[20.5,22.76,-.27,3],[23,14,.48,3],[38,23,0,4],[52,30,-.1,4],[69,25,-.05,3],[26,8,.2,4],[12,29,.15,4]];
const LAMP=[[16,14],[22,18],[8,24],[29,21],[37,12],[47,25],[66,23],[76,21],[52,39]];
const TREE=[[8.3,18.8],[25.7,12],[21.8,-10],[5,21],[26,24],[8,-9],[30,16],[11,31],[39,16],[49,19],[22.8,9],[3,13],[28,9],[17,5],[8,8],[21.8,-1]];
const {sin,cos,exp}=Math;
const height=(x,z)=>.33*sin(x*.23+z*.09)+.24*cos(z*.41+x*.07)+.12*sin(x*.59-z*.32)+1.28*exp(-((x-12)**2+(z-10)**2)/54)+1.5*exp(-((x-44)**2+(z-17)**2)/43)+1.12*exp(-((x-61)**2+(z-37)**2)/63);
const creek=z=>14.5+.30*(z-22.5)+.56*sin((z-22.5)*.87);
const wet=(x,y)=>y+.5>18&&y+.5<44&&Math.abs(x+.5-creek(y+.5))<1.2;
const behind=(x,y)=>FENCE.some(([a,b,d,n])=>{const L=1.55*(n-1),t=(x+.5-a)/L;if(t<-1.6/L||t>1+1.6/L)return false;const v=b+d*(n-1)*Math.max(0,Math.min(1,t))-(y+.5);return v>-.3&&v<4.4});
const bad=(x,y)=>wet(x,y)||behind(x,y);
let solid=null;
function props(){
 if(solid)return solid;
 solid=new Set();
 const disk=(x,z,r)=>{for(let u=Math.floor(x-r);u<=x+r;u++)for(let v=Math.floor(z-r);v<=z+r;v++)if(Math.hypot(u+.5-x,v+.5-z)<=r)solid.add(key(u,v))};
 disk(12,10,2.85);
 for(const [x,z] of TREE)disk(x,z,.77);
 for(const [x,z,d,n] of FENCE)for(let i=0;i<=(n-1)*8;i++)disk(x+1.55*i/8,z+d*i/8,.54);
 for(const [x,z] of LAMP)disk(x,z,.74);
 const rock=TowerMesh.Outcrops[0];
 for(let i=0;i<rock.length;i+=3)if(rock[i+1]>height(rock[i],rock[i+2])+.13)disk(rock[i],rock[i+2],.59);
 for(const p of [RKRoutes[0].spawn,RKRoutes[0].boss])solid.delete(key(...p));
 return solid
}
const shape=RK.shape;
RK.shape=function(id){
 const r=shape.call(this,id);if(id!==0)return r;
 const s=props(),g=r.grid;
 for(const [x,y] of r.route)if(s.has(key(x,y)))g[y][x]=1;
 // Ô đường bị cô lập sau khi chặn thì bỏ khỏi đường, để map() vẫn thấy một vùng liền.
 const q=[RKRoutes[0].spawn],seen=new Set([key(...q[0])]);
 for(let i=0;i<q.length;i++)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=q[i][0]+a,y=q[i][1]+b,k=key(x,y);if(!g[y][x]&&!seen.has(k)){seen.add(k);q.push([x,y])}}
 for(const [x,y] of r.route)if(!g[y][x]&&!seen.has(key(x,y)))g[y][x]=1;
 return{grid:g,route:r.route.filter(([x,y])=>!g[y][x])}
};
const map=RK.map;
RK.map=function(id,base){
 const M=map.call(this,id,base);if(id!==0)return M;
 const all=[...M.groups,...M.items],used=new Set(all.map(q=>key(q.x,q.y)));used.add(key(M.px,M.py));
 for(const q of all)if(!q.boss&&bad(q.x,q.y)){
  let best=1e9,to;
  for(const [x,y] of M.road){const d=(x-q.x)**2+(y-q.y)**2;if(d<best&&!bad(x,y)&&!used.has(key(x,y))&&(x-M.px)**2+(y-M.py)**2>16
   &&!all.some(o=>o!==q&&Math.abs(o.x-x)<2&&Math.abs(o.y-y)<2)&&[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>!M.g[y+b][x+a]&&!used.has(key(x+a,y+b))).length>2){best=d;to=[x,y]}}
  if(to){used.delete(key(q.x,q.y));[q.x,q.y]=to;used.add(key(...to))}
 }
 return M
};
const field=TOWER.fieldBlocked;
TOWER.fieldBlocked=function(x,y,M){
 if(x<1||y<1||x>=M.W-1||y>=M.H-1)return true;
 if(props().has(key(x,y)))return true;
 if(!M.g[y][x])return false;
 if(wet(x,y))return true;
 // display.js nhớ danh sách vật cản ngay lần hỏi đầu, nên chỉ hỏi khi cảnh đã dựng xong cây và đèn.
 return RK.frame?.three?field(x,y,M):false
};
return{FENCE,LAMP,TREE,props,wet,behind,creek}
})();
