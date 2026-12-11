/* רשת קודם, ואם אין חיבור: העותק האחרון. כך היומן נפתח גם בלי קליטה. */
var C='trip-v10';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','app.css','app.js','data.js','guide.js','recs.js','routes.js','icon.svg'])}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  var r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin||/\.(mp4)$/.test(r.url))return;
  e.respondWith(fetch(r).then(function(x){if(x.ok){var cp=x.clone();caches.open(C).then(function(c){c.put(r,cp)})}return x}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('./')})}));
});
