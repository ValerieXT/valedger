const VERSION = '9bfd6739754f', FILES = ["./","./icon.svg","./icon-180.png","./icon-512.png","./manifest.webmanifest","./assets/index-DJCEsa3r.js","./assets/index.esm-C3_w8Uu9.js","./assets/index.esm-DVcXc3jS.js","./assets/index.esm-eQ0In2Ff.js","./assets/ocr-C6heyf9Y.js","./assets/src-DSoah4Js.js","./assets/archivo-extra-wdth-normal-BQFh15pT.woff2","./assets/archivo-latin-ext-wdth-normal-DoIm6L5f.woff2","./assets/archivo-latin-wdth-normal-BiZWqQLQ.woff2","./assets/archivo-vietnamese-wdth-normal-C1wPPP73.woff2","./assets/index-BlIt5sl3.css"]
// vite.config.js puts VERSION and FILES above this line.
const APP = `valedger-${VERSION}`, OCR = 'valedger-ocr'

self.addEventListener('install', e => e.waitUntil(caches.open(APP).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))))
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith('valedger-') && k !== APP && k !== OCR).map(k => caches.delete(k))))
  .then(() => clients.claim())))
self.addEventListener('message', e => { if (e.data === 'install') skipWaiting() })

self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== location.origin) return
  e.respondWith((async () => {
    const hit = await caches.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true })
    if (hit) return hit
    const answer = await fetch(request)
    // The receipt reader is large, so it is kept from its first use on.
    if (answer.ok && url.pathname.includes('/ocr/')) { const copy = answer.clone(); e.waitUntil(caches.open(OCR).then(c => c.put(request, copy))) }
    return answer
  })())
})
