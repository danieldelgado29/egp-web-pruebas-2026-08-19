self.addEventListener('fetch',e=>{if(e.request.method==='GET' && e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request,{cache:'no-store'}))})
