/* RayChat の Service Worker（Ray が /chat-sw.js で出す。働く範囲は /chat だけ）
   - 画面（/chat）と部品（/chat/app.css・/chat/app.js）：まずネットから。つながらないときは、前に開いた分を出す（会話は Ray につながってから読む）
   - アイコン・manifest：取っておいたものを使う
   - 会話・状態・頼み（/api・/events）には触らない（いつも Ray から直に）
   - 知らせ（Web Push）：答えができたら出す。押したら、そのチャットを開く */
const CACHE = "raychat-v3";
const SHELL = "/chat";
// 画面の部品（2026-12-12 に index.html から分けた）：画面と同じく、まずネットから。つながらないときは取っておいたもの
const PARTS = ["/chat/app.css", "/chat/app.js"];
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
  if (PARTS.includes(url.pathname)) {
    e.respondWith(fetch(e.request).then(async (res) => {
      if (res.ok) await (await caches.open(CACHE)).put(url.pathname, res.clone());
      return res;
    }).catch(async () => (await caches.match(url.pathname)) || Response.error()));
    return;
  }
  if (FILES.includes(url.pathname)) {
    e.respondWith(caches.match(url.pathname).then((hit) => hit || fetch(e.request)));
  }
});

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.title || "Ray チャット", {
    body: d.body || "答えができました", tag: d.tag || "raychat", renotify: true,
    icon: "/chat/icon-192.png", badge: "/chat/icon-192.png", data: { url: d.url || "/chat" },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/chat", location.origin);
  if (url.origin !== location.origin || !url.pathname.startsWith("/chat")) return;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => new URL(c.url).pathname.startsWith("/chat"));
    if (open) return open.navigate(url.href).then((c) => (c || open).focus()).catch(() => open.focus());
    return self.clients.openWindow(url.href);
  }));
});
