import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const dist = new URL("../dist/",import.meta.url);
const handlers = {};
const root = {innerHTML:"",addEventListener(name,fn){handlers[name]=fn}};
let record = {};
const context = vm.createContext({
 document:{getElementById(id){if(id==="app")return root;throw Error("Unexpected element "+id)}},
 localStorage:{getItem(){return JSON.stringify(record)},setItem(key,value){assert.equal(key,"infra-academy-v1");record=JSON.parse(value)}},
 scrollTo(){},scrollY:0,console,setTimeout,clearTimeout
});
context.window=context;
const evalApp = source=>vm.runInContext(source,context);
function click(act,id=""){handlers.click({target:{closest(){return{dataset:{act,id}}}}});}
function hasButton(label,act,id){
 const expected = new RegExp('data-act="'+act+'" data-id="'+id+'"[^>]*>'+label+'</button>');
 assert.match(root.innerHTML,expected);
}
function info(){return JSON.parse(evalApp('JSON.stringify(all.map(x=>({id:x.id,c:x.c.id,i:x.i})))'));}
const scripts = ["curriculum.js","equipment.js","atlas-ui.js","science.js","science-ui.js","navigation.js","professional.js","app.js"];
for(const file of scripts)evalApp(readFileSync(new URL(file,dist),"utf8"));
const lessons=info(),first=lessons[0],fourth=lessons[3],second=lessons[1];
assert.equal(lessons.length,112);
assert.equal(first.c,"foundations");
hasButton("Start learning","start",first.id);
assert.doesNotMatch(root.innerHTML,/>Resume reading<\/button>/);
// Reproduce an existing 0-completion user who browsed lesson 4.
evalApp(`state.last={c:${JSON.stringify(fourth.c)},i:${fourth.i}};state.notes[${JSON.stringify(fourth.id)}]="Saved reflection";save();showHome()`);
hasButton("Start learning","start",first.id);
hasButton("Resume reading","start",fourth.id);
hasButton("Browse lessons","course",first.c);
assert.match(root.innerHTML,/Lesson 1 of 9/);
assert.match(root.innerHTML,/Last opened:.*Lesson 4 of 9/);
assert.match(root.innerHTML,/0 of 112 lessons completed/);
click("start",fourth.id);
assert.equal(evalApp("lessonIndex"),fourth.i);
assert.match(root.innerHTML,/Lesson 4 of 9/);
click("nav","home");
hasButton("Start learning","start",first.id);
click("start",first.id);
assert.match(root.innerHTML,/Lesson 1 of 9/);
click("nav","home");
hasButton("Resume reading","start",first.id);
assert.equal(record.notes[fourth.id],"Saved reflection");
assert.equal(Object.keys(record.done).length,0);
// A completed lesson moves the guided path forward. Out-of-order reading or
// completion never hides an earlier incomplete lesson.
evalApp(`state.done[${JSON.stringify(first.id)}]="2026-12-21";state.done[${JSON.stringify(fourth.id)}]="2026-12-21";save();showHome()`);
hasButton("Continue learning","start",second.id);
assert.match(root.innerHTML,/2 of 112 lessons completed/);
// Browse page opens the pathway and does not change progress.
click("course",first.c);
assert.equal(evalApp("view"),"course");
assert.equal(Object.keys(record.done).length,2);
click("nav","home");
hasButton("Continue learning","start",second.id);
// Back/forward restoration updates the reading bookmark only.
click("start",fourth.id);
click("start",second.id);
click("history-back");
assert.equal(evalApp("lessonIndex"),fourth.i);
assert.equal(record.last.i,fourth.i);
assert.equal(Object.keys(record.done).length,2);
click("history-forward");
assert.equal(record.last.i,second.i);
click("nav","home");
hasButton("Continue learning","start",second.id);
hasButton("Resume reading","start",second.id);
// Invalid bookmarks cannot break the home page, and all-complete shows review.
evalApp('state.last={c:"invalid",i:999};showHome()');
hasButton("Continue learning","start",second.id);
assert.doesNotMatch(root.innerHTML,/>Resume reading<\/button>/);
evalApp('for(const x of all)state.done[x.id]="2026-12-21";showHome()');
assert.match(root.innerHTML,/Your academy is complete/);
hasButton("Review vocabulary","nav","review");
console.log("PASS: first incomplete, lesson 4 bookmark, explicit resume, browse, later completion, history, invalid bookmark, completion, saved notes");
