/* Devis Vite — hors ligne : le devis doit s'ouvrir même sans réseau. */
var CACHE='devis-vite-v9';
var PREFIX='devis-vite-';   /* nos caches seulement : l'origine est partagee avec les autres applications */
var PAGE='./index.html';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png']);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k.indexOf(PREFIX)===0&&k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  if(req.mode==='navigate'||req.destination==='document'){
    e.respondWith(
      fetch(req,{cache:'no-cache'}).then(function(res){
        if(res && res.ok){ var copy=res.clone(); caches.open(CACHE).then(function(c){c.put(PAGE,copy);}); }
        return res;
      }).catch(function(){
        return caches.open(CACHE).then(function(c){ return c.match(PAGE).then(function(r){ return r || c.match('./'); }); });
      })
    );
  }
});
