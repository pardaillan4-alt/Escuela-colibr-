// Escuelita Colibrí: guarda la app para que funcione sin internet.
// Al abrir se pide a la red (para recibir actualizaciones). Si no hay conexión o tarda más de 4 segundos, se abre la copia guardada
// y la nueva se termina de bajar por detrás; la página avisa cuando está lista (src/motor/version-nueva.js).
const CACHE = "colibri-v112";
const FOTOS = "colibri-fotos"; // las fotos se guardan aparte y no se borran al actualizar
const VOZ = "colibri-voz"; // el programa de la voz natural (se guarda para usarla sin internet)
const PAGINA = "./index.html";
const ARCHIVOS = [PAGINA, "./manifest.webmanifest", "./iconos/icon-192.png", "./iconos/icon-512.png", "./iconos/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS.map(u => new Request(u, { cache: "no-cache" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FOTOS && k !== VOZ).map(k => caches.delete(k)))).then(() => self.clients.claim())); });

async function abrir(e, r) {
  const c = await caches.open(CACHE), vieja = await c.match(PAGINA), et = vieja && vieja.headers.get("etag");
  if (vieja && self.navigator && navigator.onLine === false) return vieja;
  // Se le dice al servidor qué versión hay guardada: si es la misma contesta «no ha cambiado» y no se gastan datos.
  const red = fetch(r.url, { cache: et ? "no-store" : "no-cache", credentials: "same-origin", headers: et ? { "If-None-Match": et } : {} }).then(async res => {
    if (res.status === 304 && vieja) return vieja;
    if (!res.ok) throw new Error("respuesta " + res.status);
    if (res.redirected) res = new Response(res.body, { status: 200, headers: res.headers });
    await c.put(PAGINA, res.clone());
    return res;
  });
  if (!vieja) return red;
  e.waitUntil(red.catch(() => {}));
  const res = await Promise.race([red.catch(() => null), new Promise(ok => setTimeout(ok, 4000, null))]);
  return res || vieja;
}

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method === "GET" && /^(images\.unsplash\.com|commons\.wikimedia\.org|upload\.wikimedia\.org)$/.test(new URL(r.url).hostname)) {
    // Fotos: primero la copia guardada; si no está, se descarga y se guarda para usarla sin internet.
    e.respondWith(caches.open(FOTOS).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === "opaque") c.put(r, res.clone()); return res; }))));
    return;
  }
  if (r.method === "GET" && new URL(r.url).hostname === "cdn.jsdelivr.net") {
    // Programa de la voz natural: primero la copia guardada, para que funcione sin internet.
    e.respondWith(caches.open(VOZ).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; }))));
    return;
  }
  // La música se pide directo a la red (no se guarda: los archivos son grandes y se piden por partes).
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin || r.url.endsWith(".pdf") || r.url.includes("/music/")) return;
  // La página de la app
  if (r.mode === "navigate" && /\/(index\.html)?$/.test(new URL(r.url).pathname)) { e.respondWith(abrir(e, r)); return; }
  e.respondWith(fetch(r).then(res => { if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(r, copia)); } return res; })
    .catch(() => caches.match(r).then(m => m || (r.mode === "navigate" ? caches.match(PAGINA) : Response.error()))));
});
