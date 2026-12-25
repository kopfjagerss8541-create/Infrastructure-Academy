/* Offline support for the existing educational app's static files.
 * No learning records, credential material or arbitrary routes are cached.
 * The release endpoint is intentionally network-only. */
const BUILD = 16;
const PREFIX = "infrastructure-academy-static-";
const CACHE = PREFIX + BUILD;
const scope = new URL(self.registration.scope);
const absolute = path => new URL(path, scope).href;
const shell = absolute("index.html");
const resources = [
  ["index.html", "text/html"], ["legacy.html", "text/html"], ["textbook.html", "text/html"], ["chapters/carver.html", "text/html"], ["chapters/ch12.html", "text/html"], ["chapters/ch11.html", "text/html"], ["chapters/ch10.html", "text/html"], ["chapters/ch01.html", "text/html"], ["chapters/ch02.html", "text/html"], ["chapters/ch03.html", "text/html"], ["chapters/ch04.html", "text/html"], ["chapters/ch05.html", "text/html"], ["chapters/ch06.html", "text/html"], ["chapters/ch07.html", "text/html"], ["chapters/ch08.html", "text/html"], ["chapters/ch09.html", "text/html"],
  ...["academy.css", "academy-data.js", "academy-equipment.js", "academy-labs.js", "academy-app.js", "styles.css", "curriculum.js", "equipment.js", "atlas-ui.js", "science.js", "science-ui.js", "navigation.js", "update.js", "professional.js", "app.js", "manifest.webmanifest"].map(path => [
    path + "?v=" + BUILD,
    path.endsWith(".css") ? "text/css" : path.endsWith(".js") ? "javascript" : "json"
  ]),
  ["icon.png", "image/png"], ["icon512.png", "image/png"], ["professional-photo-atlas.png", "image/png"], ["engineering-photos.png", "image/png"],
  ...["foundations","electricity","oil","water","maritime","rail","telecom","data","ot","manufacturing","health","risk"].map(s=>["films/"+s+".mp4","video/mp4"])
];
const staticUrls = new Set(resources.map(([path]) => absolute(path)));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    // Validate every response before adding anything to a cache. Avoid sign-in
    // pages, redirects, and mismatched app versions.
    const entries = await Promise.all(resources.map(async ([path, type]) => {
      const url = absolute(path);
      const response = await fetch(url, {cache:"reload",credentials:"same-origin",redirect:"error"});
      const contentType = response.headers.get("content-type") || "";
      if (!response.ok || response.redirected || !contentType.toLowerCase().includes(type)) {
        throw Error("Offline asset unavailable");
      }
      if (url === shell && !(await response.clone().text()).includes('name="academy-build" content="'+BUILD+'"')) {
        throw Error("Unexpected app version");
      }
      return [url, response];
    }));
    const cache = await caches.open(CACHE);
    await Promise.all(entries.map(([url,response]) => cache.put(url,response)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    await Promise.all((await caches.keys()).filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== scope.origin) return;
  // Only the app's own static assets and entry page are eligible for
  // offline fallback. Never intercept version.json, authentication or APIs.
  const navigation = request.mode === "navigate" && (url.pathname === scope.pathname || url.pathname === new URL(shell).pathname || url.pathname === new URL(absolute("legacy.html")).pathname);
  if (!navigation && !staticUrls.has(url.href)) return;
  event.respondWith((async () => {
    try {
      // Always prefer the current release, including explicit server
      // authorization errors. Fall back only on a network failure.
      return await fetch(request, {cache:"no-store"});
    } catch (error) {
      const cached = await (await caches.open(CACHE)).match(navigation ? (url.pathname.endsWith("/legacy.html") ? absolute("legacy.html") : shell) : url.href);
      if (cached) {
        const range = request.headers?.get("Range");
        if (range && url.pathname.endsWith(".mp4")) {
          const bytes = await cached.arrayBuffer(), m = /^bytes=(\d+)-(\d*)$/.exec(range);
          if (m) {
            const start = Number(m[1]), end = Math.min(bytes.byteLength-1, m[2] ? Number(m[2]) : bytes.byteLength-1);
            if (start <= end) return new Response(bytes.slice(start,end+1), {status:206,headers:{"Content-Type":"video/mp4","Content-Range":"bytes "+start+"-"+end+"/"+bytes.byteLength,"Content-Length":String(end-start+1),"Accept-Ranges":"bytes"}});
            return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+bytes.byteLength}});
          }
        }
        return cached;
      }
      throw error;
    }
  })());
});
