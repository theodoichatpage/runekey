// node kiem-luat.cjs <thư mục Realm> <display.js>
const fs=require('fs'),D=process.argv[2]+'/',rd=f=>fs.readFileSync(D+f,'utf8'),src=rd(process.argv[3]||'honey/display.js');
const run=luat=>new Function('location','Image','reveal','TOWER',rd('routes.js')+rd('grove/world.js')+rd('meadow/terrain.js')+(luat?fs.readFileSync(__dirname+'/luat-thap.js','utf8'):'')+`
;return{RK,RKRoutes,L:${luat?'RKLuat':'null'},TOWER}`)({search:''},class{},()=>{},{fieldBlocked:()=>false});
const A=run(false),B=run(true),L=B.L,err=[];
const lst=re=>JSON.stringify(eval(src.match(re)[1]));
if(lst(/of (\[\[7,22,\.18,4\].*?\]\])\)/)!==JSON.stringify(L.FENCE))err.push('rào lệch display.js');
if(lst(/for\(const \[x,z\] of (\[\[16,14\],\[22,18\],\[8,24\],\[29,21\].*?\]\])\)\{\s*let m=new T\.Sprite/)!==JSON.stringify(L.LAMP))err.push('đèn lệch display.js');
if(JSON.stringify(eval(src.match(/const spots=(\[\[8\.3.*?\]\]);/)[1]).map(a=>a.slice(0,2)))!==JSON.stringify(L.TREE))err.push('cây lệch display.js');
const s=L.props(),mk=()=>({groups:Array.from({length:24},(_,i)=>({n:3,x:0,y:0,boss:i===23})),items:Array.from({length:10},()=>({x:0,y:0}))});
function dem(R,n){let vat=0,nuoc=0,sau=0,kho=0,nem=0;for(let i=0;i<n;i++){let M;try{M=R.RK.map(0,mk())}catch(e){nem++;continue}
 for(const q of[...M.groups,...M.items]){if(s.has(q.y*90+q.x))vat++;if(L.wet(q.x,q.y))nuoc++;if(L.behind(q.x,q.y)&&!q.boss)sau++}
 const lock=new Set(M.groups.filter(q=>q.n).map(q=>q.y*90+q.x)),Q=[[M.px,M.py]],S=new Set([M.py*90+M.px]);
 for(let j=0;j<Q.length;j++)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const x=Q[j][0]+a,y=Q[j][1]+b,k=y*90+x;if(!M.g[y][x]&&!S.has(k)&&!s.has(k)){S.add(k);if(!lock.has(k))Q.push([x,y])}}
 for(const q of[...M.groups,...M.items])if(!S.has(q.y*90+q.x))kho++}
 return{ban:n,trongVatCan:vat,trongNuoc:nuoc,sauRao:sau,khongToiDuoc:kho,nemLoi:nem}}
console.log('trước',dem(A,60));const r=dem(B,60);console.log('sau  ',r);
if(r.trongVatCan||r.trongNuoc||r.sauRao||r.khongToiDuoc||r.nemLoi)err.push('đặt quái/rương chưa sạch');
console.log(err.length?'LỖI: '+err.join('; '):'ĐẠT');process.exit(err.length?1:0);
