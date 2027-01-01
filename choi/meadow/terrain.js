// All walkable cells, click projection and foreground depth use one world coordinate system.
const RK = {
  W:90,H:50,scale:30, index:z=>RKRoutes.findIndex(d=>d.zone===z),
  clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),
  alt:new URLSearchParams(location.search).get('alt')==='1',
  frame:null, art:null, target:null, tex:{},
  image(src){const a=new Image();a.src='lands/'+src;return a},
  shape(id){
    const spec=RKRoutes[id], W=this.W,H=this.H;
    const grid=Array.from({length:H},()=>Array(W).fill(1));
    const route=[];
    for(const [r,...points] of spec.paths)for(let j=2;j<points.length;j+=2){
      const [a,b,x,y]=points.slice(j-2,j+2),length=Math.ceil(Math.hypot(x-a,y-b)*4);
      for(let n=0;n<=length;n++){
        const cx=a+(x-a)*n/length,cy=b+(y-b)*n/length;
        for(let Y=Math.floor(cy-r);Y<=Math.ceil(cy+r);Y++)for(let X=Math.floor(cx-r);X<=Math.ceil(cx+r);X++){
          if(X<1||Y<1||X>=W-1||Y>=H-1||Math.hypot(X-cx,Y-cy)>r)continue;
          grid[Y][X]=0;
        }
      }
    }
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(!grid[y][x])route.push([x,y]);
    return {grid,route};
  },
  map(id,base){
    const spec=RKRoutes[id],{grid:g,route}=this.shape(id),[px,py]=spec.spawn;
    const dist=([x,y],[a,b])=>Math.hypot(x-a,y-b);
    // Preserve count, levels and composition of the original groups, including the boss.
    const groups=base.groups,items=base.items;
    const used=[spec.spawn,spec.boss];
    const reach=(block)=>{
      const q=[[px,py]],v=new Set([py*90+px]);
      for(let j=0;j<q.length;j++){
        const [x,y]=q[j];
        for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]]){
          const k=(y+b)*90+x+a;
          if(!g[y+b][x+a]&&!block.has(k)&&!v.has(k)){q.push([x+a,y+b]);v.add(k)}
        }
      }
      return v
    };
    const locked=new Set([spec.boss[1]*90+spec.boss[0]]);
    if(reach(new Set()).size!==route.length)throw Error('Disconnected path '+id);
    const available=route.filter(p=>dist(p,spec.spawn)>(id===0?11:7)&&dist(p,spec.boss)>4);
    const chosen=[];
    for(let j=0;j<groups.length-1;j++){
      let best=-1,choice;
      for(const p of available){
        let d=100;for(const u of used)d=Math.min(d,dist(p,u));
        const score=d*(.94+.12*Math.random());
        if(score>best&&d>=2.5){best=score;choice=p}
      }
      if(!choice)throw Error('Crowded zone '+id);
      available.splice(available.indexOf(choice),1);
      const k=choice[1]*90+choice[0];locked.add(k);
      if(reach(locked).size!==route.length-locked.size){locked.delete(k);j--;continue}
      used.push(choice);chosen.push(choice);
    }
    chosen.sort((a,b)=>dist(a,spec.spawn)-dist(b,spec.spawn));chosen.push(spec.boss);
    groups.forEach((q,i)=>{[q.x,q.y]=chosen[i]});
    const open=reach(locked);
    const spaces=route.filter(p=>open.has(p[1]*90+p[0])&&dist(p,spec.spawn)>4);
    for(const q of items){
      let best=-1,point;
      for(const p of spaces){
        let d=100;for(const u of used)d=Math.min(d,dist(p,u));
        if(d>best){best=d;point=p}
      }
      [q.x,q.y]=point;used.push(point)
    }
    // Open the grass after placing encounters, keeping structures and deep water solid.
    // Existing route cells include bridge decks and remain passable.
    if(id!==0){
      const atlas=typeof DayAtlas!=='undefined'?DayAtlas[spec.zone]:spec;
      const waters=atlas?.water||[],objects=atlas?.objects||[];
      const deep=(x,z)=>(typeof atlas?.coast?.at==='function'&&atlas.coast.at(x,z)<-.55)||waters.some(([kind,a,b,c])=>{
        if(kind==='river')return Math.abs(x-a-1.05*Math.sin(z*.33))<Math.max(0,b-.55);
        if(kind==='pool')return Math.hypot(x-a,z-b)<Math.max(0,c-.55);
        if(kind==='sea')return z<a-.55;
        return false;
      });
      for(let y=1;y<this.H-1;y++)for(let x=1;x<this.W-1;x++){
        if(!g[y][x])continue;
        const X=x+.5,Z=y+.5;
        const obstacle=objects.some(o=>Number.isFinite(o.x)&&Number.isFinite(o.z)&&
          Math.hypot(X-o.x,Z-o.z)<Math.max(.68,(o.radius||1)*(o.type==='tree'?.48:.78)));
        if(!deep(X,Z)&&!obstacle)g[y][x]=0;
      }
    }
    const M={W:this.W,H:this.H,g,lay:{},groups,items,px,py,br:[],seen:new Set(),region:id,road:route};
    reveal(M);this.target=null;this.frame=null;return M
  },
  load(i){
    if(this.art?.i!==i){
      const img=this.image(i+'.png');this.art={img,i};
      img.onload=()=>{if(B?.map?.region===i%6)drawMini()}
    }return this.art.img
  },
  mini(c,M){
    const x=c.getContext('2d'),img=this.load(M.region+(this.alt?6:0));
    x.fillStyle='#1c3028';x.fillRect(0,0,c.width,c.height);
    if(okI(img))x.drawImage(img,0,0,c.width,c.height);
    x.fillStyle='rgba(14,25,30,.33)';x.fillRect(0,0,c.width,c.height);
    x.fillStyle='rgba(255,236,165,.42)';for(const [a,b] of M.road)x.fillRect(a*5,b*5,5,5);
    const mark=(a,b,r,t)=>{x.beginPath();x.arc(5*a+2.5,5*b+2.5,r,0,7);x.fillStyle=t;x.fill();x.strokeStyle='#241f22';x.lineWidth=2;x.stroke()};
    for(const q of M.items)mark(q.x,q.y,4,'#ffe280');
    for(const q of M.groups)if(q.n)mark(q.x,q.y,q.boss?9:4.6,q.boss?'#ff9d44':'#ff6152');
    mark(M.px,M.py,10,'#fff');mark(M.px,M.py,5,'#0cbaa1');
    c.title='Bấm để chọn đường đi';
    c.onclick=e=>{const r=c.getBoundingClientRect();this.click(M,(e.clientX-r.left)/r.width*M.W,(e.clientY-r.top)/r.height*M.H)}
  },
  click(M,x,y){
    if(!M||B.dead||B.ko||DLG)return;
    if(M.region===0&&this.frame?.three){
      const a=Math.floor(x),b=Math.floor(y);
      if(a<1||b<1||a>=M.W-1||b>=M.H-1)return;
      this.target=[a,b,performance.now()];goTo(a,b);return
    }
    const a=Math.floor(x),b=Math.floor(y);
    if(a>0&&b>0&&a<M.W-1&&b<M.H-1&&!terr(M,a,b)){this.target=[a,b,performance.now()];goTo(a,b);return}
    let best=Infinity,p;
    for(const q of M.road){const d=(x-q[0]-.5)**2+(y-q[1]-.5)**2;if(d<best){best=d;p=q}}
    if(best>10)return;
    this.target=[...p,performance.now()];goTo(...p)
  },
  initPlants(sc,id){
    const a=RKRoutes[id],trees=sc.trees=[],tufts=sc.tufts=[];
    const tree=id===2?'c_z_snowpine.webp':id===3?'tree_palm.png':'c_oak2.webp';
    let seed=32+id,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const positions=id===0?[[4,16,6],[6,34,6],[26.8,11,4],[31,8.3,5],[51,20,4],[54,16,3],[36,36,4],[57,38,5],[64,36,3],[77,36,6],[59,12,4],[28,42,7],[9,35,7],[74,8,4],[29,20.6,4.8]]:a.plants;
    for(const [x,y,h] of positions)trees.push({x,y,h:6.9+h*.59,i:im(tree==='c_oak2.webp'&&rand()<.62?'c_oak.webp':tree),t:'flora',tree:true,flip:rand()<.5?-1:1});
    const patch=(x,y,rx,ry,h)=>{
      for(let j=0;j<rx*ry*17;j++){
        const t=rand()*6.283,r=Math.sqrt(rand()),px=x+Math.cos(t)*rx*r,py=y+Math.sin(t)*ry*r;
        tufts.push({x:px,y:py,h:h*(.68+.56*rand())*(1-.48*r**4),k:Math.floor(rand()*12),t:'flora',bend:0});
      }
    };
    if(id===0){
      // Irregular banks along the grassy verges. Keep the stairs and stonework clear.
      for(const args of [[10.9,15.95,3.8,1.15,1.35],[14.8,16.5,2.2,.76,1.16],[21,13.8,1.85,1.44,1.08],[22.4,15.1,1.1,.52,.77],[7.2,11,1.7,1.2,1.25],[16.6,20.1,1.1,.49,.65],[23,18.7,1,.7,.86],[17.2,24.7,3.65,1.08,1.33],[21.8,24.4,2.7,.91,.95],[8,23.4,3.3,.8,1.03],[27.6,20.7,2.6,1.44,1.35],[29.3,17.2,1.14,2.4,1.12],[25.8,10.6,3.2,1.3,1],[29,8,3.3,1,1],[30,6,2,1,.85],[20,28.7,5,1.25,1.26],[33,24,1.9,2,1.4],[38,23.6,3.6,1,1.26],[39.4,29.9,3.32,1.35,1.24],[43,14,3,1,1],[51,14,4,1.43,1.23],[45,34.7,2,1,1.02],[60,30,3.3,.85,1.06],[72,34,2,1,1.1],[68,21,1,2,1],[56,39,4,1,1.23]])patch(...args);
    }
    if(id!==2&&id!==5)for(const [x,y] of B.map.road){
      if((id===0&&x<43&&y<34)||rand()>.22)continue;
      if(id===1&&x>38&&x<55||id===3&&!(x>38&&x<50||x>68&&x<75))continue;
      const sides=[[0,1],[0,-1],[1,0],[-1,0]].filter(([dx,dy])=>B.map.g[y+dy][x+dx]);
      if(!sides.length)continue;
      const [dx,dy]=sides[Math.floor(rand()*sides.length)];
      patch(x+.5+dx*.54,y+.5+dy*.54,dy?1.22:.69,dy?.61:1.12,.78+rand()*.52)
    }
    sc.plantLayer=[];
  },
  grassTiles(key){
    if(this.tileKey===key)return this.tiles;
    this.tileKey=key;
    const colors=key===6?['#1c2931','#233d3b','#33514c','#4b6c5e','#7e9376']:key===1?['#654325','#865b28','#b77c38','#d5a94e','#f4ce7c']:['#46532a','#586b2b','#798932','#96a63c','#bdc85d'];
    return this.tiles=Array.from({length:12},(_,k)=>{
      let seed=41+k*123,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
      const c=document.createElement('canvas');c.width=36;c.height=32;const b=c.getContext('2d');
      b.fillStyle='#23331944';b.beginPath();b.ellipse(18,29,13,2.8,0,0,7);b.fill();
      for(let j=0;j<24;j++){
        const x=8+20*rand(),y=27+rand()*4,h=(8+rand()*19)*(1-Math.abs(x-18)*.026),l=(x-18)*.63+rand()*9-4,shade=Math.floor(rand()*2)+(k%3===0?0:1);
        for(let n=0;n<h;n++){const t=n/h,X=Math.round(x+l*t*t),Y=Math.round(y-n);b.fillStyle=colors[shade+(t>.57?1:0)+(t>.87?1:0)];b.fillRect(X,Y,t>.7?1:2,1)}
      }return c
    })
  },
  ground(g,sc,proj,unit,W,H,id){
    this.grassTiles(id===0&&this.alt?6:id);
    const list=sc.plantLayer;list.length=0;
    for(const e of sc.tufts){
      const x=(e.x-this.frame.ox)*unit,y=(e.y-this.frame.oy)*unit;
      if(x>-unit*2&&x<W+unit*2&&y>0&&y<H+unit*2)list.push(e)
    }
    for(const e of sc.trees){
      const p=proj(e.x,e.y),a=e.i;if(!okI(a))continue;
      const h=e.h*unit,w=h*a.naturalWidth/a.naturalHeight;
      if(p.x< -w||p.x>W+w||p.y< -h*.5||p.y>H+h)continue;
      list.push(e);
      if(!e.shade){
        const c=document.createElement('canvas');c.width=a.naturalWidth;c.height=a.naturalHeight;
        const b=c.getContext('2d');b.drawImage(a,0,0);b.globalCompositeOperation='source-in';b.fillStyle='#172433';b.fillRect(0,0,c.width,c.height);e.shade=c;
      }
      g.save();g.translate(p.x,p.y);
      g.save();g.transform(.86*e.flip,0,-.43,-.24,0,0);g.globalAlpha=this.alt&&id===0?.24:.36;
      g.drawImage(e.shade,-w*.5,-h,w,h);g.restore();
      g.scale(1,.32);const r=w*.38,d=g.createRadialGradient(0,0,0,0,0,r);
      d.addColorStop(0,'#111923bd');d.addColorStop(1,'#101f2500');g.fillStyle=d;g.fillRect(-r,-r,r*2,r*2);g.restore()
    }
  },
  paint(g,W,H,sc,now,dt,eng){
    const id=B.map.region,def=RKRoutes[id],night=this.alt&&id===0;
    const img=this.load(id+(this.alt?6:0));
    if(okI(img))sc.tex=img;
    if(!sc.plantLayer)this.initPlants(sc,id);
    // The wider framing at the tower allows the parapet to remain visible.
    const ramp=id===0?this.clamp(1-Math.hypot(CAM.x-16,CAM.y-17)/16,0,1):0;
    const want=18.5+8*ramp;
    sc.scope=(sc.scope||want)+(want-(sc.scope||want))*(1-Math.exp(-dt*4));
    const unit=Math.max(H/sc.scope,W/74,H/44);
    const ox=this.clamp(CAM.x-W/unit/2,.2,89.6-W/unit-.2);
    const oy=this.clamp(CAM.y-H/unit*(eng?.52:.59+.18*ramp),.1,50.4-H/unit-.1);
    const proj=(x,y)=>({x:(x-ox)*unit,y:(y-oy)*unit,d:7+(CAM.y-y)*.27,s:unit*(1.77+.28*ramp)});
    this.frame={ox,oy,unit,id};
    g.imageSmoothingEnabled=true;
    if(okI(img))g.drawImage(img,ox*30,oy*30,W/unit*30,H/unit*30,0,0,W,H);
    else {g.fillStyle='#24332a';g.fillRect(0,0,W,H)}
    g.save();
    const haze=g.createLinearGradient(0,0,0,H);
    haze.addColorStop(0,night?'#50669230':'#fcf1cb26');haze.addColorStop(.36,'#ebf7ff00');haze.addColorStop(.76,'#08221e00');haze.addColorStop(1,'#08171c44');
    g.fillStyle=haze;g.fillRect(0,0,W,H);
    for(const [x,y] of def.water){
      for(let j=0;j<15;j++){
        let p=proj(x+2*Math.cos(j*34)+Math.sin(now*.001+j)*.1,y+.85*Math.sin(j*45));
        g.fillStyle='rgba(228,251,247,'+(.19+.18*Math.sin(now*.003+j*41))+')';
        g.fillRect(p.x,p.y,unit*(.12+.34*hs1(j)),1.6)
      }
    }
    if(!night){
      for(let j=0;j<3;j++){
        const x=((now/1100+j*31)%110)-10,y=9+15*j,p=proj(x,y);
        const cloud=g.createRadialGradient(p.x,p.y,0,p.x,p.y,unit*9);
        cloud.addColorStop(0,'#14284c26');cloud.addColorStop(1,'#14284c00');g.fillStyle=cloud;g.fillRect(p.x-unit*9,p.y-unit*9,unit*18,unit*18)
      }
    }
    this.ground(g,sc,proj,unit,W,H,id);
    if(this.target&&now-this.target[2]<16000&&B.walk){
      const [x,y]=this.target,p=proj(x+.5,y+.5);
      g.beginPath();g.ellipse(p.x,p.y,unit*.5,unit*.24,0,0,7);g.strokeStyle='#fff6bf';g.lineWidth=2;g.stroke()
    }
    g.restore();
    return proj
  },
  flora(g,e,p,now,dt,W,H){
    const u=this.frame.unit,dx=e.x-CAM.hx,dy=e.y-CAM.hy,h=e.h*u;
    if(e.tree){
      const w=h*e.i.naturalWidth/e.i.naturalHeight;
      g.save();g.translate(p.x,p.y);g.scale(e.flip,1);
      const night=this.alt&&this.frame.id===0;
      if(!e.sprite||e.night!==night){
        e.night=night;const c=e.sprite=document.createElement('canvas');c.width=e.i.naturalWidth;c.height=e.i.naturalHeight;
        const b=c.getContext('2d');b.filter=night?'brightness(49%) saturate(45%) hue-rotate(65deg)':'saturate(75%) brightness(94%)';b.drawImage(e.i,0,0)}
      const near=Math.abs(dx)<w/u*.55&&dy>0&&dy<e.h+.5;
      e.opacity=(e.opacity??1)+((near?.29:1)-(e.opacity??1))*(1-Math.exp(-dt*12));g.globalAlpha=e.opacity;
      g.transform(1,0,.007*Math.sin(now*.0016+e.x),1,0,0);
      g.drawImage(e.sprite,-w*.5,-h,w,h);g.restore();return
    }
    const d=dx*dx*.49+dy*dy*1.13,amount=Math.max(0,1-d);
    const target=amount*(dx===0?e.k%2?1:-1:Math.sign(dx));
    e.bend+=(target-e.bend)*(1-Math.exp(-dt*(amount?21:4.1)));
    const gust=.115*Math.sin(now*.0024+e.x*.8+e.y*.55)+.048*Math.sin(now*.003+e.k);
    g.save();g.translate(p.x,p.y);
    g.transform(1,0,-gust-e.bend*1.14,1-Math.abs(e.bend)*.6,0,0);
    g.drawImage(this.tiles[e.k],-h*.56,-h,h*1.12,h);g.restore()
  },

  air(g,W,H,now,sc){
    const {id,unit,ox,oy}=this.frame;
    if(id===0||id===4||id===1){
      g.save();
      for(let j=0;j<(id===1?28:15);j++){
        const v=now*.000043*(1+hs1(j*13)),x=((hs1(j*8)+v*.4-ox*.018+3)%1)*W,y=((hs1(j+7)+v-oy*.025+3)%1)*H;
        g.fillStyle=id===1?'#ffb64b':'#fff2a0';g.globalAlpha=.42+.27*Math.sin(now/530+j);
        g.fillRect(x,y,j%4+2,2+j%2)
      }g.restore()
    }
  }
};

// Bridge models must remain visible as the camera approaches their deck.
if(typeof DayAtlas!=='undefined')for(const d of Object.values(DayAtlas)){
  if(typeof d.paint!=='function')continue;
  const paint=d.paint;
  d.paint=function(ctx){
    const result=paint.apply(this,arguments),update=d.capNhat;
    const bridges=ctx?.scene?.children?.filter(o=>o.name==='cau'||o.name==='cau-nho')||[];
    if(typeof update==='function'&&bridges.length)d.capNhat=function(...args){
      const r=update.apply(this,args);for(const b of bridges)b.visible=true;return r;
    };
    return result;
  };
}
