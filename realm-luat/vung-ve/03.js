(atlas,c)=>{
 const d=atlas[3]={zone:3,title:'Tháp canh',alt:'Trăng lên',sky:'7da6c5',fog:'ffe1ba',style:'autumn',objects:[]}
 const props=[['thap',44,9,11],['cong',55,13,10],['vom',35,39,6,.86],['vom',32,13,6,.82],
 ['gieng',74,10,6],['hang',82,29,10],['vom',79,10,5,.72]]
 dungVungB(d,c,props,(t,g)=>{
  const {B,C,O}=g
  if(t==='hang')return hangB(g,0xab8024)
  if(t==='vom'||t==='cong')vomB(g)
  if(t==='gieng'||t==='thap'){
   const tower=t==='thap',r=tower?4:2.6,n=tower?13:2
   C(tower?0x695349:0x186284,0,.34,0,2*r,.73,2*r)
   for(let j=0;j<=n;j++)for(let k=0;k<20;k++){
    if(j===n&&tower&&k%2)continue
    const a=(k+.5*(j%2))*Math.PI/10
    const dark=tower&&((j<5&&(k===0||k===19||k===1))||(j>=7&&j<10&&k%4===0))
    B(dark?0x39241e:[0xe7d2b2,0xcdb9a2,0xa48e7e][(j+k)%3],r*Math.sin(a),.38+j*.74,r*Math.cos(a),r*.32,.72,j===n?.98:.83,0,a)
   }
   if(tower)for(let i=0;i<4;i++)B(0xb5a290,0,.11+i*.2,5.8-i*.42,3.76,.33,.55)
  }
  if(t==='thap'||t==='cong'){
   B(0x6c3118,-4,4,1,.17,8.7,.17);B(0xd72516,-3.4,6.9,1,1.3,2.7,.13)
   for(const a of [-1,1])for(let j=0;j<4;j++)B(0xad9b87,a*4.5,j*.73,0,3,.68,1.1)
   for(let j=0;j<20;j++)O(j%2?0xb92e13:0xfe8a12,4*Math.cos(j),.53+Math.sin(j*4)*.5,2+Math.sin(j)*2,1.45,1.4,1.33)
  }
 })
 d.hills=[[45,10,30,5.4],[45,32,21,2],[74,12,16,2]]
 rungB(d,c,240)
}
