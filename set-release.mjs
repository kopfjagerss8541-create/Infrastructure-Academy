// Before each release, run: node scripts/set-release.mjs <next version>
// Update the page's reported version, release metadata, and cache keys together.
import {readFileSync, writeFileSync} from "node:fs";
const version = Number(process.argv[2]);
if (!Number.isSafeInteger(version) || version < 1) throw Error("Provide a positive integer release version.");
for (const page of ["index.html","legacy.html"]) {
const index = new URL("../dist/"+page, import.meta.url);
let html = readFileSync(index, "utf8");
if (!/<meta name="academy-build" content="\d+">/.test(html)) throw Error("Missing academy-build meta tag");
html = html.replace(/(<meta name="academy-build" content=")\d+(">)/, (_, opening, closing) => opening + version + closing);
html = html.replace(/((?:src|href)="\.\/[^"?#]+\.(?:js|css|webmanifest))(?:\?v=\d+)?"/g, (_, path) => path + "?v=" + version + '"');
writeFileSync(index, html);
}
writeFileSync(new URL("../dist/version.json", import.meta.url), JSON.stringify({version}));

// Keep the service worker's cache namespace and precache URLs in sync.
const worker = new URL("../dist/sw.js", import.meta.url);
let sw;
try { sw = readFileSync(worker, "utf8"); } catch (error) { if (error.code !== "ENOENT") throw error; }
if (sw !== undefined) {
  if (!/const BUILD = \d+;/.test(sw)) throw Error("Missing worker build");
  writeFileSync(worker, sw.replace(/const BUILD = \d+;/, "const BUILD = " + version + ";"));
}
