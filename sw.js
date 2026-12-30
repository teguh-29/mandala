const C='mandala-v2';
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||(u.origin!==location.origin&&u.hostname!=='cdn.jsdelivr.net'))return;
  e.respondWith(fetch(e.request).then(res=>{const copy=res.clone();if(res.ok)caches.open(C).then(c=>c.put(e.request,copy));return res}).catch(()=>caches.match(e.request)));
});
