/* TigerSlide: simpan app untuk guna luar talian. Tukar VERSI setiap kali index.html dikemas kini. */
var VERSI='tigerslide-v15';
var TERAS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(VERSI).then(function(c){return c.addAll(TERAS);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==VERSI;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin===location.origin){
    /* app sendiri: cuba rangkaian dahulu (dapat versi terbaru), jika luar talian guna simpanan */
    e.respondWith(fetch(r).then(function(res){var c=res.clone();caches.open(VERSI).then(function(x){x.put(r,c);});return res;}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('./index.html');});}));
  }else if(/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host)){
    /* pustaka import/OCR & fon: simpan selepas kali pertama diguna */
    e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){if(res.ok||res.type==='opaque'){var c=res.clone();caches.open(VERSI).then(function(x){x.put(r,c);});}return res;});}));
  }
});
