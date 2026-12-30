// Mở bản của Codex cùng luật, không sửa tệp nào: node phuc-vu.cjs <thư mục Realm> [cổng] [bản]
const http=require('http'),fs=require('fs'),path=require('path');
const D=path.resolve(process.argv[2]),PORT=+process.argv[3]||8741,V=process.argv[4]||'thap-v7.html';
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
http.createServer((q,r)=>{
 const u=new URL(q.url,'http://x'),n=decodeURIComponent(u.pathname);
 if(n==='/luat-thap.js'){r.writeHead(200,{'content-type':T['.js']});return r.end(fs.readFileSync(path.join(__dirname,'luat-thap.js')))}
 const R=['/ban-rieng.html','/_thu.html','/che-khuat.js','/canh.js','/noi-canh.js','/_xoay.html','/ban-xoay.html'].includes(n)||/^\/xoay\/[a-z_0-9]+2d\.webp$/.test(n);// bản riêng của Claude, hình lấy từ thư mục Codex
 if(R){r.writeHead(200,{'content-type':T[path.extname(n)]});return r.end(fs.readFileSync(path.join(__dirname,n)))}
 const f=path.join(D,n==='/'?V:n);
 if(!f.startsWith(D+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 let b=fs.readFileSync(f);
 if(f.endsWith('.html')&&!u.searchParams.has('goc'))b=Buffer.from(b.toString('utf8').replace('<script src="forest/models.js"></script>','$&<script src="luat-thap.js"></script>'));
 if(f.endsWith('.html')&&u.searchParams.has('nhanh'))b=Buffer.from(b.toString('utf8').replace('now-CAM.last<30','now-CAM.last<12'));
 r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(b)
}).listen(PORT,'127.0.0.1',()=>console.log('http://127.0.0.1:'+PORT));
