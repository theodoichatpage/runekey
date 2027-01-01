// Mở bản của Codex cùng luật, không sửa tệp nào: node phuc-vu.cjs <thư mục Realm> [cổng] [bản]
const http=require('http'),fs=require('fs'),path=require('path');
const D=path.resolve(process.argv[2]||path.join(__dirname,'..','choi')),PORT=+process.argv[3]||8741,V=process.argv[4]||'thap-v7.html';
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
http.createServer((q,r)=>{
 const u=new URL(q.url,'http://x'),n=decodeURIComponent(u.pathname);
 if(n==='/luat-thap.js'){r.writeHead(200,{'content-type':T['.js']});return r.end(fs.readFileSync(path.join(__dirname,'luat-thap.js')))}
 const R=/^\/vung-ve\/[0-9]{2}\.js$/.test(n)||['/thu-vung.html','/ban-rieng.html','/_thu.html','/che-khuat.js','/canh.js','/noi-canh.js','/_xoay.html','/ban-xoay.html','/ban-suoi.html','/canh-suoi.js','/suoi-12.js','/vung-xa.js','/moi-truong.js','/vat-moi.js','/hud-moi.js','/font-game.js','/vat-v4.js','/phe-tich.js','/qa.js','/che-khuat-suoi.js','/nhan-vat.js','/nui-suoi.js','/nui-suoi.png'].includes(n)||/^\/xoay(-mon)?\/[a-z_0-9]+2d\.webp$/.test(n);// bản riêng của Claude, hình lấy từ thư mục Codex
 // bộ hình người và vật phẩm mới nằm trong choi/, dùng cho mọi thư mục nguồn
 const NM=/^\/kiem-phim-assets\/((?:chieu-pixel|chieu-chuoi|quai-lo[1-5]|quai-dang|rune_pets|npc_[a-z_]+|c_chest|c_chestopen|c_crate|c_well2?)\.(?:png|webp))$/.exec(n);if(NM){let f=path.join(__dirname,'..','choi','kiem-phim-assets',NM[1]);if(!fs.existsSync(f))f=f.replace(/\.png$/,'.webp');/* ảnh đã nén sang webp */if(fs.existsSync(f)){r.writeHead(200,{'content-type':T[path.extname(f)],'cache-control':'no-cache'});return r.end(fs.readFileSync(f))}}
 const CT=/^\/kiem-phim-assets\/((?:skill|wpic|emo)_[a-z0-9_]*archer[a-z0-9_]*\.webp)$/.exec(n);if(CT){const f=path.join(__dirname,'xoay','cung',CT[1]);if(fs.existsSync(f)){r.writeHead(200,{'content-type':'image/webp'});return r.end(fs.readFileSync(f))}}
 if(n==='/suoi.js'||n==='/do-khung.js'){r.writeHead(200,{'content-type':T['.js'],'cache-control':'no-store'});let f=path.join(D,'..','Pixel2027',n);if(!fs.existsSync(f))f=path.join(__dirname,'..','nguon-codex','Pixel2027',n);return r.end(fs.existsSync(f)?fs.readFileSync(f):'')}// phần nước và bộ đo của Codex, đọc thẳng bản mới nhất
 if(R){r.writeHead(200,{'content-type':T[path.extname(n)]});return r.end(fs.readFileSync(path.join(__dirname,n)))}
 let f=path.join(D,n==='/'?V:n);const BD=/^\/dawn\/ref\/M(\d\d)\.png$/.exec(n);if(BD&&!fs.existsSync(f))f=path.join(D,'ban-do',BD[1]+'.webp');// máy khác không có Realm: dùng cảnh đã đóng gói trong choi/
 if(n==='/'&&!fs.existsSync(f)){r.writeHead(302,{location:'/ban-suoi.html?lop=archer&buoc=12'});return r.end()}
 if(!f.startsWith(D+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}
 let b=fs.readFileSync(f);
 if(f.endsWith('.html')&&!u.searchParams.has('goc'))b=Buffer.from(b.toString('utf8').replace('<script src="forest/models.js"></script>','$&<script src="luat-thap.js"></script>'));
 if(f.endsWith('.html')&&u.searchParams.has('nhanh'))b=Buffer.from(b.toString('utf8').replace('now-CAM.last<30','now-CAM.last<12'));
 r.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(b)
}).listen(PORT,'127.0.0.1',()=>console.log('http://127.0.0.1:'+PORT));
