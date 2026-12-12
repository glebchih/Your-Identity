/* ===== Your-Identity — звуковой движок (Web Audio, без файлов) ===== */
"use strict";
const SFX = (function(){
  let ctx = null;
  let muted = localStorage.getItem('yi_sfx') === 'off';
  function ac(){
    if(!ctx){
      const AC = window.AudioContext || window.webkitAudioContext;
      if(AC) ctx = new AC();
    }
    return ctx;
  }
  function tone(freq, dur, type, vol, when){
    if(muted) return;
    const c = ac(); if(!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    const t0 = c.currentTime + (when || 0);
    g.gain.setValueAtTime(vol || 0.12, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  return {
    pick:    function(){ tone(520, 0.08, 'sine', 0.12); },
    next:    function(){ tone(420, 0.10, 'triangle', 0.10); tone(560, 0.12, 'triangle', 0.08, 0.06); },
    tick:    function(){ tone(660, 0.04, 'square', 0.05); },
    fanfare: function(){ [523, 659, 784, 1047].forEach(function(f, i){ tone(f, 0.35, 'triangle', 0.14, i*0.12); }); },
    muted:   function(){ return muted; },
    toggle:  function(){ muted = !muted; localStorage.setItem('yi_sfx', muted ? 'off' : 'on'); return !muted; }
  };
})();
window.SFX = SFX;
