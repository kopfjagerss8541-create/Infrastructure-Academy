import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const files = new URL('../dist/',import.meta.url), read = f => readFileSync(new URL(f,files),'utf8');
const manifest=JSON.parse(read('version.json')),html=read('index.html'),installed=manifest.version;
assert.ok(html.includes('name="academy-build" content="'+installed+'"'));
for(const [,path,v] of html.matchAll(/(?:src|href)="\.\/([^"?#]+\.(?:js|css|webmanifest))\?v=(\d+)"/g)) {
  assert.equal(Number(v),installed); read(path);
}
assert.ok(read('navigation.js').includes('data-act="update-app"'));
assert.ok(read('app.js').includes('if(a==="update-app"){academyOpenUpdates();return}'));
async function scenario(remote) {
  const elements = {};
  const ids = ['dialog','version','status','check','install','close'];
  for(const id of ids) {
    elements['academy-update-'+id] = {disabled:false, open:false, textContent:'', handlers:{}, addEventListener(name,fn){this.handlers[name]=fn}, showModal(){this.open=true},close(){this.open=false}};
  }
  const requests=[], reload=[];
  const window={location:{href:'https://academy.example/?old=1#topic',replace:href=>reload.push(href)}};
  const document={getElementById:id=>elements[id],querySelector:()=>({content:String(installed)})};
  const context={document,window,URL,AbortController,setTimeout,clearTimeout,Date,fetch:async (href,opts)=>{requests.push({href,opts});if(remote==='failure')throw Error('network');return {ok:true,json:async()=>({version:remote})}},get localStorage(){throw Error('Updater must not access progress storage')}};
  vm.runInNewContext(read('update.js'),context);
  const el=id=>elements['academy-update-'+id];
  window.academyOpenUpdates();await new Promise(resolve=>setImmediate(resolve));
  assert.equal(el('dialog').open,true);
  assert.equal(new URL(requests[0].href).pathname,'/version.json');
  assert.ok(new URL(requests[0].href).searchParams.has('check'));
  assert.equal(requests[0].opts.cache,'no-store');
  if(remote==='failure'||remote<installed||!Number.isInteger(remote)) {assert.match(el('status').textContent,/Could not check/);assert.equal(el('install').disabled,true);assert.equal(reload.length,0);}
  else {
    assert.equal(el('install').textContent,remote>installed?'Update now':'Reload app');
    assert.equal(el('install').disabled,false);
    el('install').handlers.click();
    const url=new URL(reload[0]);
    assert.equal(url.origin,'https://academy.example');
    assert.equal(url.searchParams.get('v'),String(remote));
    assert.ok(url.searchParams.has('refresh'));
    assert.equal(url.hash,'');
  }
  el('close').handlers.click(); assert.equal(el('dialog').open,false);
}
await scenario(installed+1); await scenario(installed); await scenario('failure'); await scenario(installed-1); await scenario('bad');
console.log('PASS: current version, available release, same-origin reload, network error, malformed or stale release, close, and no storage access');
