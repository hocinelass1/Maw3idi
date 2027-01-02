const V="admin-v87",SHELL=["./","index.html","offline.html","manifest.json","a31-192.png","a31-512.png","b1-96.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener("message",e=>{if(e.data==="skip")self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 const net=fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res});
 const back=()=>caches.match(r).then(m=>m||(r.mode==="navigate"?caches.match("offline.html"):Response.error()));
 // شبكة بطيئة: بعد 4 ثوان نعرض النسخة المحفوظة
 const slow=new Promise(ok=>setTimeout(()=>caches.match(r).then(m=>{if(m)ok(m)}),4000));
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(Promise.race([net.catch(back),slow]))});
self.addEventListener("push",e=>{let d={};try{d=e.data.json()}catch(_){}
 e.waitUntil(self.registration.showNotification(d.title||"موعدي",{body:d.body||"",icon:"a31-192.png",badge:"b1-96.png",dir:"auto",tag:d.tag||"maw3idi",renotify:true,vibrate:[120,60,120],data:{url:d.url||"/admin/"}}))});
self.addEventListener("notificationclick",e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||"/admin/";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>{for(const c of l){if("focus" in c)return c.focus()}return clients.openWindow(u)}))});
