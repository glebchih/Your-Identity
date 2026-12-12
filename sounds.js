'use strict';
/* Мини-звуки через Web Audio API. Переключатель 🔊/🔇 сохраняется. */
const Sound = (function(){
  let enabled = Storage.get('sound', true);
  let ctx = null;
  function ac(){
    if(ctx === null){
      try{ ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch(e){ ctx = false; }
    }
    return ctx || false;
  }
  function tone(freq, dur, type){
    if(!enabled) return;
    const c = ac(); if(!c) return;
    try{
      const o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      o.connect(g); g.connect(c.destination);
      const t = c.currentTime;
      g.gain.setValueAtTime(0.045, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.start(t); o.stop(t + dur + 0.02);
    }catch(e){}
  }
  return {
    isEnabled: function(){ return enabled; },
    toggle: function(){ enabled = !enabled; Storage.set('sound', enabled); },
    click:  function(){ tone(520, 0.05); },
    pop:    function(){ tone(740, 0.08, 'triangle'); },
    graded: function(ok){ if(ok){ tone(880, 0.12); } else { tone(220, 0.22, 'sawtooth'); } },
    fanfare: function(){
      tone(523, 0.12);
      setTimeout(function(){ tone(659, 0.12); }, 130);
      setTimeout(function(){ tone(784, 0.22); }, 260);
    }
  };
})();
