'use strict';
/* Простое хранилище поверх localStorage (результаты тестов никуда не отправляются). */
const Storage = {
  get: function(key, fallback){
    try{
      const v = localStorage.getItem('yi_' + key);
      return v === null ? fallback : JSON.parse(v);
    }catch(e){ return fallback; }
  },
  set: function(key, value){
    try{ localStorage.setItem('yi_' + key, JSON.stringify(value)); }catch(e){}
  },
  remove: function(key){
    try{ localStorage.removeItem('yi_' + key); }catch(e){}
  }
};
