'use strict';
/* Service Worker: офлайн-кэш Your Identity. */
const CACHE = 'your-identity-v4.2';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './storage.js',
  './sounds.js',
  './utils.js',
  './iq.js',
  './eq.js',
  './sq.js',
  './aq.js',
  './mbti-types.js',
  './mbti.js',
  './classification.js',
  './assistant.js',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }));
  self.skipWaiting();
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; })
      .map(function(k){ return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(function(cached){
      if(cached) return cached;
      return fetch(e.request).then(function(resp){
        if(resp && resp.status === 200 && resp.type === 'basic'){
          const copy = resp.clone();
          caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
        }
        return resp;
      }).catch(function(){ return cached; });
    })
  );
});
