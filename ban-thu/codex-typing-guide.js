/* RuneKey: an isolated, opt-in replayable mastery gate for the first seven lessons. */
(() => {
  'use strict';
  const names = ['Út trái','Áp út trái','Giữa trái','Trỏ trái','Trỏ phải','Giữa phải','Áp út phải','Út phải','Cái'];
  const groups = ['qaz','wsx','edc','rtfgvb','yuhjnm','ik,','ol.','p;',' '];
  const finger = k => groups.findIndex(g => g.includes(k));
  const home = ['a','s','d','f','j','k','l',';',' '];
  const titles = ['Hai phím có gờ','Hai ngón giữa','Hai ngón áp út','Hoàn thiện hàng cơ sở','Vươn ngón trỏ và dấu cách','Hàng phím trên','Hàng phím dưới'];
  const lessons = [
    ['fj','fj'],['dk','fjdk'],['sl','fjdksl'],['a;','asdfjkl;'],
    ['gh ','asdfghjkl; '],['qwertyuiop','asdfghjkl; qwertyuiop'],
    ['zxcvbnm','asdfghjkl; qwertyuiopzxcvbnm']
  ].map(([fresh,pool],i)=>({title:titles[i],fresh:[...fresh],pool:[...pool]}));
  const label = k => k===' ' ? 'SPACE' : k.toUpperCase();
  const code = k => k===' ' ? 'Space' : k===';' ? 'Semicolon' : 'Key'+k.toUpperCase();
  // Check knowledge of the correct finger, without pretending to observe the user's hands.
  function quizKeys(z){
    const keys=lessons[z].fresh;
    return keys.length<=3?[...keys]:[keys[0],keys[Math.floor(keys.length/2)],keys.at(-1)];
  }
  function quizOptions(k,position=0){
    const f=finger(k), other=f===8?[3,4]:[7-f, f===0?1:f===7?6:f<4?f-1:f+1];
    const choices=[...new Set([f,...other])];
    for(let i=0;choices.length<3;i++)if(!choices.includes(i))choices.push(i);
    const shift=position%choices.length;
    return choices.slice(shift).concat(choices.slice(0,shift));
  }
  function sequence(z, phase, random=Math.random) {
    const l=lessons[z], result=[];
    const repetitions=phase==='test'?(z===0?8:4):(z===0?6:3);
    for(let i=0;i<repetitions;i++){
      const batch=[...l.fresh];
      for(let n=batch.length-1;n>0;n--){const j=Math.floor(random()*(n+1));[batch[n],batch[j]]=[batch[j],batch[n]]}
      if(phase!=='test'&&batch.length>1&&batch[0]===result.at(-1)) batch.push(batch.shift());
      for(const k of batch){
        result.push(k);
        if(l.pool.length>l.fresh.length){
          const candidates=l.pool.filter(x=>!l.fresh.includes(x)&&x!==k);
          if(candidates.length) result.push(candidates[Math.floor(random()*candidates.length)]);
        }
      }
    }
    // Avoid a trivial alternating pattern in the F/J assessment while keeping equal counts.
    if(phase==='test'&&z===0&&result.every((k,i)=>i===0||k!==result[i-1])) [result[1],result[2]]=[result[2],result[1]];
    return result;
  }
  function classify(e,k){
    if(e.repeat||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.keyCode===229)return 'ignore';
    if(typeof e.key!=='string'||e.key.length!==1)return 'ignore';
    return e.code===code(k)&&e.key.toLowerCase()===k?'correct':'wrong';
  }
  const accuracy=(good,bad)=>good+bad?good/(good+bad):1;
  const passed=(good,bad,expected)=>good===expected&&accuracy(good,bad)>=0.9;
  if(typeof module==='object'&&module.exports){module.exports={lessons,sequence,classify,passed,finger,quizKeys,quizOptions};return}
  let state=null, dialog=null, saved={};
  const key='kptest_finger_v1';
  try { saved=JSON.parse(localStorage.getItem(key)||'{}')||{} } catch {}
  const persist=()=>{try{localStorage.setItem(key,JSON.stringify(saved))}catch{}};
  function button(text,cls,fn){
    const el=document.createElement('button');el.type='button';el.className='rk-guide-btn '+cls;el.textContent=text;el.onclick=fn;return el;
  }
  function close(){
    if(!state)return;
    const prior=state.focus;state=null;
    if(dialog){dialog.close();dialog.remove();dialog=null}
    if(prior?.isConnected)prior.focus();
  }
  function start(phase){
    state.phase=phase;state.seq=sequence(state.z,phase);state.pos=0;state.bad=0;state.hint=false;state.held.clear();render();
  }
  function startQuiz(){
    state.phase='quiz';state.checks=quizKeys(state.z);state.checkPos=0;state.hint=false;render();
  }
  function answerFinger(f){
    const s=state;
    if(!s||s.phase!=='quiz')return;
    const k=s.checks[s.checkPos];
    if(f!==finger(k)){s.hint=true;render();return}
    s.hint=false;s.checkPos++;
    if(s.checkPos===s.checks.length)start('guided');else render();
  }
  function keyboard(next, reveal){
    return '<div class="rk-guide-keyboard" aria-hidden="true">'+['qwertyuiop','asdfghjkl;','zxcvbnm,.'].map((row,i)=>'<div class="rk-guide-row rk-guide-row-'+i+'">'+[...row].map(k=>'<span class="rk-guide-key rk-f'+finger(k)+(home.includes(k)?' rk-home':'')+(reveal&&k===next?' rk-next':'')+'">'+label(k)+'</span>').join('')+'</div>').join('')+'<div class="rk-guide-row"><span class="rk-guide-key rk-f8 rk-space'+(reveal&&next===' '?' rk-next':'')+'">SPACE · NGÓN CÁI</span></div></div>';
  }
  function hands(next,reveal){
    return '<div class="rk-hands">'+[[0,1,2,3,8],[8,4,5,6,7]].map((h,i)=>'<div class="rk-hand"><span>Tay '+(i?'phải':'trái')+'</span><div class="rk-fingers">'+h.map(f=>'<span class="rk-finger rk-f'+f+(reveal&&finger(next)===f?' rk-finger-active':'')+'"><b>'+ (f===8?'␣':label(home[f]))+'</b><small>'+names[f].replace(/ (trái|phải)$/,'')+'</small></span>').join('')+'</div></div>').join('')+'</div>';
  }
  function render(){
    const s=state,l=lessons[s.z], setup=s.phase==='setup',quiz=s.phase==='quiz',done=s.phase==='done',fail=s.phase==='retry',ready=s.phase==='ready';
    const practice=s.phase==='guided'||s.phase==='test', next=quiz?s.checks[s.checkPos]:practice?s.seq[s.pos]:l.fresh[0];
    const reveal=setup||s.phase==='guided'||s.hint;
    const acc=Math.round(accuracy(s.pos,s.bad)*100);
    dialog.innerHTML='<div class="rk-guide-top"><div><span class="rk-guide-kicker">Học viện RuneKey · Bài '+(s.z+1)+'</span><h2 id="rk-guide-title">'+l.title+'</h2></div><button type="button" class="rk-guide-exit" aria-label="Thoát bài luyện">×</button></div>'+
      '<div class="rk-guide-steps" aria-label="Tiến trình"><span class="'+(setup||quiz?'current':'')+'">1 · Đặt tay</span><span class="'+(s.phase==='guided'?'current':'')+'">2 · Luyện gõ</span><span class="'+(!setup&&!quiz&&s.phase!=='guided'?'current':'')+'">3 · Kiểm tra</span></div>'+
      (setup?'<p class="rk-guide-copy"><b>Đặt tay trước khi gõ:</b> Tìm hai gờ F/J bằng ngón trỏ. Đặt các ngón còn lại trên A S D / K L ;, hai ngón cái gần Space. Giữ cổ tay thả lỏng, nhìn màn hình. Sau mỗi phím, đưa ngón về vị trí ban đầu.</p><div class="rk-guide-target">Phím mới: <strong>'+l.fresh.map(label).join(' · ')+'</strong></div>':
      quiz?'<div class="rk-guide-quiz"><p>Kiểm tra cách đặt tay · '+(s.checkPos+1)+'/'+s.checks.length+'</p><div class="rk-guide-target"><strong>'+label(next)+'</strong><span>Phím này dùng ngón nào?</span></div><p class="rk-guide-feedback" role="status">'+(s.hint?'Hãy nhìn màu phím và ngón tương ứng bên dưới, rồi chọn lại.':'Chọn đúng ngón trước khi bắt đầu luyện thực tế.')+'</p></div>':
      done?'<div class="rk-guide-result"><h3>Hoàn thành bài luyện!</h3><p>Độ chính xác '+acc+'%. Bạn đã gõ đủ mọi phím mới. Hãy giữ đúng vị trí ngón tay khi chiến đấu.</p></div>':
      fail?'<div class="rk-guide-result"><h3>Thử lại khi sẵn sàng</h3><p>Độ chính xác '+acc+'% · cần ít nhất 90%. Không cần gõ nhanh. Luyện lại đúng ngón rồi thử tiếp.</p></div>':
      ready?'<div class="rk-guide-result"><h3>Đã luyện xong, hãy thử tự nhớ</h3><p>Đặt tay về hàng cơ sở. Bài kiểm tra không tô sáng ngón, trừ khi bạn gõ nhầm. Không giới hạn thời gian, cần đúng ít nhất 90%.</p></div>':
      '<div class="rk-guide-stats"><span>Tiến độ <b>'+s.pos+'/'+s.seq.length+'</b></span><span>Chính xác <b>'+acc+'%</b></span></div><div class="rk-guide-progress"><i style="width:'+(100*s.pos/s.seq.length)+'%"></i></div><div class="rk-guide-target"><span>Gõ phím</span><strong>'+label(next)+'</strong><span>'+ (reveal?'Dùng ngón '+names[finger(next)].toLowerCase()+' · về '+label(home[finger(next)]):'Tự nhớ vị trí ngón tay')+'</span></div><div class="rk-guide-strip" aria-hidden="true">'+s.seq.slice(Math.max(0,s.pos-3),s.pos+9).map((k,i)=>{const n=Math.max(0,s.pos-3)+i;return '<span class="'+(n<s.pos?'good':n===s.pos?'active':'')+'">'+label(k)+'</span>'}).join('')+'</div><p class="rk-guide-feedback" role="status">'+(s.hint?'Chưa đúng. Thả phím, dùng ngón được chỉ dẫn rồi thử lại.':s.phase==='test'?'Không giới hạn thời gian · đạt từ 90% chính xác.':'Gõ chậm, đều · không nhìn bàn phím.')+'</p>')+
      (!done&&!fail&&!ready&&(!quiz||s.hint)?hands(next,reveal)+keyboard(next,reveal):'')+
      '<p class="rk-guide-note">Game kiểm tra phím và độ chính xác, không thể nhận biết ngón tay thật. Tự đối chiếu màu và vị trí ngón để hình thành thói quen đúng.</p><div class="rk-guide-actions"></div>';
    dialog.querySelector('.rk-guide-exit').onclick=close;
    const actions=dialog.querySelector('.rk-guide-actions');
    if(setup)actions.append(button('Kiểm tra cách đặt tay','primary',startQuiz));
    else if(quiz){
      actions.classList.add('rk-quiz-options');
      for(const f of quizOptions(next,s.checkPos))actions.append(button('Ngón '+names[f].toLowerCase(),'secondary',()=>answerFinger(f)));
      actions.append(button('Xem lại sơ đồ','secondary',()=>{s.phase='setup';s.hint=false;render()}));
    }
    else if(ready)actions.append(button('Luyện lại','secondary',()=>start('guided')),button('Bắt đầu kiểm tra','primary',()=>start('test')));
    else if(fail)actions.append(button('Luyện lại','primary',()=>start('guided')),button('Kiểm tra lại','secondary',()=>start('test')));
    else if(done)actions.append(button('Luyện lại','secondary',()=>start('guided')),button(s.replay?'Hoàn thành':'Vào thử thách','primary',()=>{const {id,z,resume}=state;saved[id]=saved[id]||{};saved[id][z]=true;persist();close();resume()}));
    else actions.append(button('Xem lại cách đặt tay','secondary',()=>{s.phase='setup';render()}));
    if(practice)dialog.focus();else actions.querySelector('button')?.focus();
  }
  function accept(e){
    const s=state;
    if(!s)return;
    e.stopImmediatePropagation();
    if(e.key==='Tab')return; // native modal keyboard navigation; do not trigger the game's Tab shortcut.
    if(e.key==='Escape'){e.preventDefault();close();return}
    if(s.phase!=='guided'&&s.phase!=='test')return;
    if(e.key==='Enter'&&e.target?.tagName==='BUTTON')return;
    e.preventDefault();
    if(!e.isTrusted||!e.code||s.held.has(e.code))return;
    const outcome=classify(e,s.seq[s.pos]);if(outcome==='ignore')return;
    s.held.add(e.code);
    if(outcome==='wrong'){s.bad++;s.hint=true}
    else {s.pos++;s.hint=false}
    if(s.pos===s.seq.length){
      if(s.phase==='guided'){s.phase='ready';render();return}
      s.phase=passed(s.pos,s.bad,s.seq.length)?'done':'retry';
    }
    render();
  }
  // Installed before the game scripts, so practice input cannot move characters or deal damage.
  window.addEventListener('keydown',accept,true);
  window.addEventListener('keyup',e=>{if(state){state.held.delete(e.code);e.stopImmediatePropagation()}},true);
  window.addEventListener('blur',()=>state?.held.clear());
  window.RKTypingGuide={
    gate(profile,z,resume,replay=false){
      if(!profile?.id||!lessons[z]||(!replay&&(profile.seen?.includes(z)||saved[profile.id]?.[z])))return false;
      if(state)return true;
      if(!('HTMLDialogElement' in window))return false;
      state={id:profile.id,z,resume,replay,phase:'setup',seq:[],pos:0,bad:0,held:new Set(),focus:document.activeElement};
      dialog=document.createElement('dialog');dialog.className='rk-guide';dialog.tabIndex=-1;dialog.setAttribute('aria-labelledby','rk-guide-title');
      dialog.addEventListener('cancel',e=>{e.preventDefault();close()});
      document.body.append(dialog);
      try{dialog.showModal();render()}catch(e){dialog.remove();dialog=null;state=null;return false}
      return true;
    },
    practice(profile,z,resume){return this.gate(profile,z,resume,true)}
  };
})();
