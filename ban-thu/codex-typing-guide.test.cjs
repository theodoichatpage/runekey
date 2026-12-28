// Run: node ban-thu/codex-typing-guide.test.cjs
// No browser, save file, or game assets are modified.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const guide = require('./codex-typing-guide.js');

let count=0;
for(let z=0;z<guide.lessons.length;z++){
  const lesson=guide.lessons[z],checks=guide.quizKeys(z);
  assert(checks.length>=2&&checks.length<=3);
  assert.equal(new Set(checks).size,checks.length);
  checks.forEach((key,i)=>{
    const options=guide.quizOptions(key,i);
    assert.equal(options.length,3);
    assert.equal(new Set(options).size,3);
    assert(options.includes(guide.finger(key)));
  });
  for(let i=0;i<100;i++)for(const phase of ['guided','test']){
    const seq=guide.sequence(z,phase);
    for(const k of lesson.fresh)assert(seq.filter(c=>c===k).length>=(phase==='test'?4:3));
    assert(seq.every(k=>guide.finger(k)>=0&&lesson.pool.includes(k)));
    assert(guide.passed(seq.length,0,seq.length));
    assert(!guide.passed(seq.length-1,0,seq.length));
    assert(!guide.passed(seq.length,seq.length,seq.length));
    count++;
  }
}
const cls=(key,code,expected,extra={})=>guide.classify({key,code,...extra},expected);
assert.equal(cls('f','KeyF','f'),'correct');
assert.equal(cls('F','KeyF','f'),'correct');
assert.equal(cls('f','KeyJ','f'),'wrong');
assert.equal(cls('j','KeyJ','f'),'wrong');
assert.equal(cls(' ','Space',' '),'correct');
assert.equal(cls(';','Semicolon',';'),'correct');
assert.equal(cls('f','KeyF','f',{repeat:true}),'ignore');
assert.equal(cls('f','KeyF','f',{ctrlKey:true}),'ignore');
assert.equal(cls('f','KeyF','f',{isComposing:true}),'ignore');
for(let i=0;i<100;i++){const seq=guide.sequence(0,'test');assert(seq.some((k,j)=>j>0&&k===seq[j-1]),'F/J assessment must not simply alternate');}
assert(guide.passed(16,1,16));
assert(!guide.passed(16,2,16));

// Mock only the dialog/event interfaces used by this module. This is a logic test,
// not visual rendering or a way to claim detection of the player's actual fingers.
let dialog, resumed=0;
const callbacks={}, writes={};
function node(tag){
  return {
    tagName:tag.toUpperCase(),isConnected:true,children:[],
    classList:{add(){}},focus(){},append(...items){this.children.push(...items)},
    setAttribute(){},addEventListener(){},remove(){this.isConnected=false},close(){},showModal(){},
    querySelector(q){if(q==='.rk-guide-actions')return this.actions;if(q==='.rk-guide-exit')return this.exit;if(q==='button')return this.children[0]},
    set innerHTML(x){this.html=x;this.actions=node('div');this.exit=node('button')},
    get innerHTML(){return this.html}
  };
}
const window={HTMLDialogElement:class{},addEventListener(k,f){callbacks[k]=f}};
const document={body:{append(x){dialog=x}},activeElement:node('button'),createElement:node};
vm.runInNewContext(fs.readFileSync(require.resolve('./codex-typing-guide.js'),'utf8'),{
  window,document,localStorage:{getItem(){return null},setItem(k,v){writes[k]=v}},Math,JSON,Set
});
const g=window.RKTypingGuide,profile={id:'test',seen:[]};
const click=t=>{const b=dialog.actions.children.find(x=>x.textContent===t);assert(b,t);b.onclick()};
const key=(k,repeat=false,trust=true)=>{
  const e={key:k,code:k===' '?'Space':'Key'+k.toUpperCase(),repeat,isTrusted:trust,stopImmediatePropagation(){},preventDefault(){}};
  callbacks.keydown(e);callbacks.keyup(e);
};
const next=()=>dialog.html.match(/<span>Gõ phím<\/span><strong>([^<]+)<\/strong>/u)[1].toLowerCase();
assert(g.gate(profile,0,()=>resumed++));
click('Kiểm tra cách đặt tay');
assert(dialog.html.includes('Phím này dùng ngón nào?'));
click('Ngón trỏ phải'); // wrong answer to F
assert(dialog.html.includes('chọn lại'));
click('Ngón trỏ trái');
click('Ngón trỏ phải'); // J
const target=next();
key(target,true);key(target,false,false);assert(dialog.html.includes('0/12'));
key('q');assert(dialog.html.includes('0/12')&&dialog.html.includes('Chưa đúng'));
for(let i=0;i<12;i++)key(next());
click('Bắt đầu kiểm tra');key('q');key('q');
for(let i=0;i<16;i++)key(next());
assert(dialog.html.includes('Thử lại'));
click('Kiểm tra lại');
for(let i=0;i<16;i++)key(next());
assert(dialog.html.includes('Hoàn thành bài luyện'));
click('Vào thử thách');assert.equal(resumed,1);
assert.equal(JSON.parse(writes.kptest_finger_v1).test[0],true);
assert.equal(g.gate(profile,0,()=>{}),false);
assert(g.practice(profile,0,()=>{}));dialog.exit.onclick();
assert(g.gate({id:'another',seen:[]},0,()=>{}));dialog.exit.onclick();
assert.equal(g.gate({id:'old',seen:[0]},0,()=>{}),false);
console.log('PASS: '+count+' generated drills, seven finger quizzes, keyboard checks, accuracy, mocked lesson flow and isolated saves.');
