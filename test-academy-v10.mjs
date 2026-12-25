import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const base=new URL('../dist/',import.meta.url), read=s=>fs.readFileSync(new URL(s,base),'utf8');
const store={}, listeners={}, root={innerHTML:'', addEventListener(n,fn){listeners[n]=fn}};
const ctx=vm.createContext({window:null, document:{getElementById:id=>id==='academy'?root:null}, localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v},location:{hash:'#home'},history:{state:{idx:0},replaceState(s,t,h){this.state=s;ctx.location.hash=h},pushState(s,t,h){this.state=s;ctx.location.hash=h}},scrollTo(){},addEventListener(){},console});ctx.window=ctx;
for(const file of ['curriculum.js','equipment.js','science.js','academy-data.js','academy-equipment.js','academy-labs.js','academy-app.js'])vm.runInContext(read(file),ctx,{filename:file});
const {schools,lessons,eq}=ctx.ACADEMY10_TEST;
assert.equal(schools.length,12);assert.equal(schools.reduce((n,s)=>n+s.modules.length,0),230);assert.equal(lessons.length,245);assert.equal(eq.length,268);
assert.equal(new Set(lessons.map(l=>l.id)).size,245);
for(const s of schools){assert.equal(new Set(s.modules.map(m=>m.level)).size,12);assert.equal(s.count,s.modules.length);assert.ok(s.sources.length);assert.ok(fs.statSync(new URL('films/'+s.id+'.mp4',base)).size>10000);let l=ctx.LABS10[s.lab];assert.ok(l.compute(l.controls.map(c=>c[4])).every(x=>Number.isFinite(x[1])))}
for(const l of lessons){assert.ok(l.text.length>100 && l.answer.length>0 && l.prompt.length>10)}
assert.ok(root.innerHTML.includes('Start foundations'));assert.ok(root.innerHTML.includes('268'));
function click(data){listeners.click({target:{closest:()=>({dataset:data})}})}
click({go:'lesson/foundations-l1'});assert.match(root.innerHTML,/Dimensions and engineering units/);
let b={dataset:{act:'complete',id:'foundations-l1'}};listeners.click({target:{closest:()=>b}});assert.ok(JSON.parse(store['infra-academy-v10']).done['foundations-l1']);
click({go:'home'});assert.match(root.innerHTML,/Algebra, ratios and trigonometry/);
for(const s of schools){click({go:'school/'+s.id});assert.match(root.innerHTML,/Continue this course/);click({go:'school/'+s.id+'/references'});assert.match(root.innerHTML,/Engineering and industry sources/)}
click({go:'device/'+eq[0].id});assert.match(root.innerHTML,/Acquisition and lifecycle costs/);
click({go:'review'});assert.match(root.innerHTML,/Reveal answer/);
click({go:'progress'});assert.match(root.innerHTML,/1 \/ 30 completed/);
console.log('PASS: 12 schools, 230 modules, 245 authored lessons, 268 equipment entries, all levels, 12 films and finite lab outputs, guided progression, route rendering and local completion.');
