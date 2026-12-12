'use strict';
/* Регистр тестов + вспомогательные функции. Загружается до файлов с данными тестов. */
const TestRegistry = {};
function registerTest(def){ TestRegistry[def.id] = def; }

const utils = {
  esc: function(s){
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  },
  shuffled: function(arr){
    const a = arr.slice();
    for(let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  },
  round: function(x, d){
    const p = Math.pow(10, d || 0);
    return Math.round(x * p) / p;
  }
};
