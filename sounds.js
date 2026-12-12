"use strict";

/* Звуки через WebAudio — без внешних файлов */
var Sounds = (function () {
  var enabled = localStorage.getItem("yi-sound") !== "off";
  var ctx = null;

  function ensureCtx() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type) {
    if (!enabled) return;
    var c = ensureCtx();
    if (!c) return;
    try {
      var osc = c.createOscillator();
      var gain = c.createGain();
      osc.type = type || "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + dur);
    } catch (e) { /* звук не критичен */ }
  }

  return {
    click: function () { tone(520, 0.07, "sine"); },
    good: function () { tone(660, 0.1, "sine"); setTimeout(function () { tone(880, 0.14, "sine"); }, 90); },
    bad: function () { tone(220, 0.18, "sawtooth"); },
    finish: function () { tone(523, 0.12); setTimeout(function () { tone(659, 0.12); }, 110); setTimeout(function () { tone(784, 0.2); }, 220); },
    isEnabled: function () { return enabled; },
    toggle: function () {
      enabled = !enabled;
      localStorage.setItem("yi-sound", enabled ? "on" : "off");
      return enabled;
    }
  };
})();
