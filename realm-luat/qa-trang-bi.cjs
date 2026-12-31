// node realm-luat/qa-trang-bi.cjs
// Headless checks of the shipped outfit selector. No writes or actual save data.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname,name),'utf8').replace(/\r\n/g,'\n');
const runtime = read('nhan-vat.js');
const source = read('xoay/mon2d.js');
const j = runtime.indexOf('const J=',runtime.indexOf('window.MON='))+8;
const json = runtime.slice(j,runtime.indexOf(',CAP=[',j));
JSON.parse(json);
assert(runtime.endsWith(source.replace('/*TOADO*/{}',json)),'Rebuild nhan-vat.js with ghep-suoi.py');
const code = runtime.slice(runtime.indexOf('window.MON='),runtime.indexOf('/* bản thử: đồ khởi đầu'));
const levels = [1,6,16,28,45,60];
const slots = ['weapon','armor','helm','gloves','boots','shield'];
const classes = ['paladin','archer','mage','berserk','sage'];
// Expose the internal animation tick only in this test instance.
const create = Function('window','document','X2D','performance','Image','RKVeil','S','gainXp','MON',
  code.replace('return{J,xem','return{tick:ken,J,xem')+
  ';MON=window.MON;return {a:MON,up:()=>gainXp(S.cls,1)}');
function fixture(cls,lv=1,missing='none') {
  const hero = {lv,eq:Object.fromEntries(slots.map(s=>[s,{hinh:0}]))};
  class Sprite {
    get complete(){return !this.src.includes('_'+missing+String(lv+1).padStart(2,'0'))}
    get naturalWidth(){return this.complete?2000:0}
  }
  const game = create({}, {createElement:()=>({getContext:()=>({})})}, {}, {now:()=>0},
    Sprite,{swap:.55,duration:1860},{cls,heroes:{[cls]:hero}},()=>hero.lv++);
  return {...game,hero};
}
let count=0,changes=0,frames=0,transitions=0;
for(const c of classes) {
  const {a,hero}=fixture(c);
  assert.deepEqual(a.CAP.map(Number),levels);
  assert.deepEqual(a.O,slots);
  for(let lv=1;lv<=60;lv++) {
    hero.lv=lv;
    const tier=levels.filter(x=>lv>=x).length-1;
    assert.equal(a.thai(c),tier);
    for(const s of slots) {
      assert.equal(a.bac(c,s),tier);
      a.xem[s]=(tier+1)%6;
      for(const k of slots) assert.equal(a.bac(c,k),s===k?(tier+1)%6:tier);
      delete a.xem[s];
      changes++;
    }
    count++;
  }
  for(const [dir,prefix] of [['n',''],['r','r'],['b','t'],['b','l']]) {
    const atlas=a.J[c]._s[dir];
    for(let i=0;i<12;i++) {
      const key=prefix+(i<4?'dung'+i:'di'+(i-4));
      const [x,y,w,h,ax,ay]=atlas[key];
      assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=atlas._wh[0]&&y+h<=atlas._wh[1],c+key);
      // A foot anchor may lie below the cropped frame during a lifted step.
      assert(Number.isFinite(ax)&&Number.isFinite(ay));
      frames++;
    }
  }
  for(let tier=1;tier<levels.length;tier++) {
    for(const missing of ['n','b','r','g','none']) {
      const {a,up}=fixture(c,levels[tier]-1,missing);
      let refresh=0;
      a.refreshGear=()=>refresh++;
      up();
      a.tick(1100);
      assert.equal(a.thai(c),missing==='none'?tier:tier-1);
      a.tick(4150);
      assert.equal(a.thai(c),tier);
      assert.equal(a.ken,null);
      assert.equal(refresh,1);
      transitions++;
    }
  }
}
assert.deepEqual([count,changes,frames,transitions],[300,1800,240,125]);
console.log({count,changes,frames,transitions});
