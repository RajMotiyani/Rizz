// Minimal service worker: makes Rizz installable and shows the app shell offline.
const CACHE = "rizz-v2";
const SHARE = "rizz-share"; // holds things shared into Rizz until the page picks them up
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["/"])));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== SHARE).map((k) => caches.delete(k)))),
  );
  self.clients.claim();
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  // "Share to Rizz": keep the shared screenshots/text, then open the app to use them.
  if (req.method === "POST" && new URL(req.url).pathname === "/share") {
    e.respondWith(
      (async () => {
        try {
          const form = await req.formData();
          const cache = await caches.open(SHARE);
          for (const k of await cache.keys()) await cache.delete(k);
          const files = form.getAll("images").filter((f) => f && typeof f !== "string").slice(0, 3);
          for (let i = 0; i < files.length; i++) {
            await cache.put(`/shared/${i}`, new Response(files[i], { headers: { "Content-Type": files[i].type || "image/png" } }));
          }
          const text = [form.get("title"), form.get("text"), form.get("url")].filter(Boolean).join("\n").trim();
          if (text) await cache.put("/shared/text", new Response(text, { headers: { "Content-Type": "text/plain" } }));
        } catch (err) {
          // fall through to opening the app
        }
        return Response.redirect("/?shared=1", 303);
      })(),
    );
    return;
  }
  if (req.method !== "GET" || new URL(req.url).pathname.startsWith("/api/")) return;
  // Network first, fall back to cache when offline.
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && req.mode === "navigate") {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put("/", copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("/"))),
  );
});
