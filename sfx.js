(function(){
  const KEY='yi_sound';
  let on = localStorage.getItem(KEY)!=='0';
  let ctx=null;
  function ac(){ if(!ctx){ try{ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){} } return ctx; }
  function tone(f,dur,type,vol,when){
    const c=ac(); if(!c||!on) return;
    const o=c.createOscillator(), g=c.createGain();
    o.type=type||'sine'; o.frequency.value=f;
    g.gain.setValueAtTime(vol||.12, c.currentTime+(when||0));
    g.gain.exponentialRampToValueAtTime(.0001, c.currentTime+(when||0)+dur);
    o.connect(g).connect(c.destination);
    o.start(c.currentTime+(when||0)); o.stop(c.currentTime+(when||0)+dur+.05);
  }
  window.SFX={
    get enabled(){return on;},
    toggle(){ on=!on; localStorage.setItem(KEY,on?'1':'0'); const b=document.getElementById('sfxBtn'); if(b) b.textContent=on?'🔊':'🔇'; return on; },
    click(){ tone(520,.07,'triangle',.1); },
    flip(){ tone(340,.09,'sine',.08); tone(480,.08,'sine',.06,.05); },
    tick(){ tone(880,.03,'square',.04); },
    fanfare(){ [523,659,784,1046].forEach((f,i)=>tone(f,.22,'triangle',.12,i*.12)); },
    good(){ tone(660,.12,'sine',.1); tone(880,.15,'sine',.1,.1); }
  };
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.getElementById('sfxBtn');
    if(b){ b.textContent=on?'🔊':'🔇'; b.addEventListener('click',()=>SFX.toggle()); }
    document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>SFX.flip()));
    document.querySelectorAll('.ans').forEach(a=>a.addEventListener('click',()=>SFX.click()));
    document.querySelectorAll('input[type=range]').forEach(r=>r.addEventListener('input',()=>SFX.tick()));
  });
})();