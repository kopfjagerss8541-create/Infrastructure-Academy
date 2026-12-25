import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const base = new URL("../dist/",import.meta.url);
const read = name => readFileSync(new URL(name,base),"utf8");
const build=JSON.parse(read("version.json")).version;
const html=read("index.html");
assert.ok(html.includes('name="academy-build" content="'+build+'"'));
assert.ok(html.includes('name="apple-mobile-web-app-title"'));
assert.ok(html.includes('navigator.serviceWorker.register('));
assert.ok(html.includes('updateViaCache:"none"'));
const manifest=JSON.parse(read("manifest.webmanifest"));
assert.equal(manifest.display,"standalone"); assert.equal(manifest.scope,"./");
for(const icon of manifest.icons)assert.ok(readFileSync(new URL(icon.src,base)).length>0);
const handlers={},cacheMap=new Map();
let activated=false,claimed=false,network="online",badAsset=false,downloads=0;
const caches={
 async keys(){return [...cacheMap.keys()]},
 async delete(key){return cacheMap.delete(key)},
 async open(key){
   if(!cacheMap.has(key))cacheMap.set(key,new Map());
   const storage=cacheMap.get(key);
   return {async put(url,r){storage.set(url,r)},async match(url){return storage.get(url)?.clone()}};
 }
};
const context=vm.createContext({
 URL,caches,
 self:{registration:{scope:"https://academy.example/"},addEventListener(name,fn){handlers[name]=fn},async skipWaiting(){activated=true},clients:{async claim(){claimed=true}}},
 fetch:async (input,opts)=>{
   const address=typeof input==="string"?input:input.url;
   const url=new URL(address);
   if(network==="offline")throw Error("offline");
   if(network==="denied")return new Response("Denied",{status:403});
   downloads++;
   const path=url.pathname.slice(1);
   const type=path.endsWith(".html")?"text/html":path.endsWith(".js")?"text/javascript":path.endsWith(".css")?"text/css":path.endsWith(".png")?"image/png":path.endsWith(".mp4")?"video/mp4":"application/manifest+json";
   if(badAsset&&path==="app.js")return new Response("Sign in",{headers:{"content-type":"text/html"}});
   const bytes=readFileSync(new URL(path||"index.html",base));
   return new Response(bytes,{headers:{"content-type":type}});
 }
});
vm.runInContext(read("sw.js"),context);
function lifecycle(name){let p;handlers[name]({waitUntil(v){p=v}});return p}
function request(path,mode="cors",method="GET"){
 let result;
 handlers.fetch({request:{url:new URL(path,"https://academy.example/").href,mode,method},respondWith(p){result=p}});
 return result;
}
badAsset=true;
await assert.rejects(lifecycle("install"),/Offline asset unavailable/);
assert.equal(activated,false);
assert.equal(cacheMap.size,0);
badAsset=false;
await lifecycle("install");
assert.equal(activated,true);
assert.equal(cacheMap.get("infrastructure-academy-static-"+build).size,34);
cacheMap.set("infrastructure-academy-static-"+(build-1),new Map());
cacheMap.set("unrelated-cache",new Map());
await lifecycle("activate");assert.equal(claimed,true);
assert.equal(cacheMap.has("infrastructure-academy-static-"+(build-1)),false);
assert.equal(cacheMap.has("unrelated-cache"),true);
assert.equal(request("/version.json?check=123"),undefined);
assert.equal(request("/auth"),undefined);
assert.equal(request("/index.html","navigate","POST"),undefined);
assert.equal(request("https://other.example/app.js"),undefined);
assert.equal((await request("/?v="+build,"navigate")).status,200);
network="denied";
assert.equal((await request("/","navigate")).status,403,"authorization failure must not fall back");
network="offline";
const offline=await request("/?v="+build,"navigate");
assert.ok((await offline.text()).includes('name="academy-build" content="'+build+'"'));
assert.equal((await request("/app.js?v="+build)).status,200);
assert.equal(request("/app.js?v="+(build+1)),undefined);
assert.equal(request("/version.json"),undefined);
assert.equal(request("/other-private-page","navigate"),undefined);
console.log("PASS: manifest/build consistency, validated cache installation, online-first shell, offline fallback, no stale release check, no credential/API cache, preserve authorization errors");
