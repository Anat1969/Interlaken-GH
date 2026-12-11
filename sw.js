/* רשת קודם, ואם אין חיבור: העותק האחרון. כך היומן נפתח גם בלי קליטה. */
var C='trip-v20',OFF='trip-offline';
/* שירותים חיצוניים שנשמרים לקריאה בלי רשת: תמונות, גופן, ספריית המפה. */
var EXT=/(^|\.)(wikimedia\.org|wikipedia\.org|unpkg\.com|googleapis\.com|gstatic\.com)$/;
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','app.css','app.js','data.js','guide.js','recs.js','routes.js','icon.svg','manifest.json'])}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return /^trip-v/.test(k)&&k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request; if(r.method!=='GET')return;
  var u=new URL(r.url);
  if(u.origin!==location.origin){
    if(!EXT.test(u.hostname))return;
    /* חיצוני: העותק השמור קודם, ורק אם אין: רשת, ושומרים. */
    e.respondWith(caches.match(r.url).then(function(m){return m||fetch(r.url,{mode:'cors'}).catch(function(){return fetch(r)}).then(function(x){if(x.ok||x.type==='opaque'){var cp=x.clone();caches.open(OFF).then(function(c){c.put(r.url,cp)})}return x})}));
    return;
  }
  if(/\.(mp4)$/.test(u.pathname))return;
  e.respondWith(fetch(r).then(function(x){if(x.ok){var cp=x.clone();caches.open(C).then(function(c){c.put(r,cp)})}return x}).catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match('./')})}));
});
