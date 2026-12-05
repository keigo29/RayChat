/* RayChat の Service Worker（Ray が /chat-sw.js で出す。働く範囲は /chat だけ）
   - 画面（/chat）：まずネットから。つながらないときは、前に開いた画面を出す（会話は Ray につながってから読む）
   - アイコン・manifest：取っておいたものを使う
   - 会話・状態・頼み（/api・/events）には触らない（いつも Ray から直に） */
const CACHE = "raychat-v1";
const SHELL = "/chat";
const FILES = ["/chat/icon-180.png", "/chat/icon-192.png", "/chat/icon-512.png", "/chat.webmanifest"];

self.addEventListener("install", (e) => {
  // 1つ取れなくても（机の Ray には manifest が無い など）、取れたものは取っておく
  e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FILES.map((f) => c.add(f).catch(() => {}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("raychat-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname === SHELL) {
    e.respondWith(fetch(e.request).then(async (res) => {
      // ログインの画面は取っておかない（チャットの画面だけ）
      if (res.ok && (await res.clone().text()).includes("window.RAY_BOOT")) {
        const c = await caches.open(CACHE);
        await c.put(SHELL, res.clone());
      }
      return res;
    }).catch(async () => (await caches.match(SHELL)) || Response.error()));
    return;
  }
  if (FILES.includes(url.pathname)) {
    e.respondWith(caches.match(url.pathname).then((hit) => hit || fetch(e.request)));
  }
});
