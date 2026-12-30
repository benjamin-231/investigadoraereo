/* Investigador Aéreo: arquivo do app instalável.
   Não guarda o site no aparelho: cada abertura busca a versão mais nova.
   Só entra em ação quando não há internet, mostrando um aviso. */
var PAGE = '<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Investigador Aéreo</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0d0d12;color:#fff;font-family:system-ui,sans-serif;text-align:center}main{padding:24px;max-width:380px}div{font-size:56px}h1{font-size:26px;margin:14px 0 8px}p{font-size:17px;line-height:1.5;color:#d5dbe3;margin:0 0 22px}button{background:#AFDCF7;color:#0d0d12;border:0;border-radius:99px;padding:14px 28px;font-size:17px;font-weight:700;cursor:pointer}</style></head><body><main><div aria-hidden="true">📡</div><h1></h1><p></p><button></button></main><script>var T={pt:["Sem internet","O site precisa de conexão. Quando ela voltar, ele abre sozinho.","Tentar de novo"],en:["No internet","The site needs a connection. When it is back, the site opens by itself.","Try again"],es:["Sin internet","El sitio necesita conexión. Cuando vuelva, se abrirá solo.","Intentar de nuevo"]},l="pt";try{l=localStorage.getItem("da_iaa_lang")||l}catch(e){}var t=T[l]||T.pt;document.documentElement.lang=l;document.querySelector("h1").textContent=t[0];document.querySelector("p").textContent=t[1];var b=document.querySelector("button");b.textContent=t[2];b.onclick=function(){location.reload()};addEventListener("online",function(){location.reload()});<\/script></body></html>';

self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  if(e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function(){
    return new Response(PAGE, {status:503, headers:{'Content-Type':'text/html; charset=utf-8'}});
  }));
});
