// Optional probe for independent QA runs. Only loaded when ?doFPS=1.
if(new URLSearchParams(location.search).get('doFPS')==='1'){
 const out=document.createElement('output');
 out.style.cssText='position:fixed;left:50%;top:2px;transform:translateX(-50%);z-index:2147483647;background:#061620dd;color:#afffda;font:13px monospace;padding:4px 8px;pointer-events:none';
 document.body.appendChild(out);
 let prev=0,start=0,frames=[],sum=0,delay=5000;
 function sample(t){
   if(document.hidden){prev=start=sum=0;frames.length=0;out.textContent='Tạm dừng';}
   else if(!start){start=t;out.textContent='Làm nóng 5s';}
   else if(t-start>=delay){
    if(prev){frames.push(t-prev);sum+=t-prev}
    prev=t;
    if(frames.length&&(!(frames.length%30)||sum>=15000)){
      const a=frames.slice().sort((a,b)=>a-b);
      out.textContent=(sum>=15000?'Đã đo ':'')+(sum/1000).toFixed(1)+'s · '+(1000*a.length/sum).toFixed(1)+' FPS · p95 '+a[Math.ceil(.95*a.length)-1].toFixed(1)+' ms · max '+a[a.length-1].toFixed(1)+' ms';
    }
   }
   if(sum<15000)requestAnimationFrame(sample);
 }
 requestAnimationFrame(sample);
}
