import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const dist = new URL("../dist/",import.meta.url),handlers={};
const root={innerHTML:"",addEventListener(event,fn){handlers[event]=fn}};
let record={};
const context=vm.createContext({
 document:{getElementById(id){if(id==="app")return root;throw Error("Unexpected element "+id)}},
 localStorage:{getItem(){return JSON.stringify(record)},setItem(key,value){assert.equal(key,"infra-academy-v1");record=JSON.parse(value)}},
 scrollTo(){}, scrollY:0, console, setTimeout, clearTimeout
});
context.window=context;
const run=code=>vm.runInContext(code,context);
const click=(act,id="")=>handlers.click({target:{closest(){return{dataset:{act,id}}}}});
function visible(text){assert.ok(root.innerHTML.includes(text),"Expected: "+text)}
function noWriting(){
 assert.doesNotMatch(root.innerHTML,/Apply concept|Apply & reflect|Apply your understanding|Written synthesis|Explain it in your own words|id="reflection"/);
}
for(const file of ["curriculum.js","equipment.js","atlas-ui.js","science.js","science-ui.js","navigation.js","professional.js","app.js"])run(readFileSync(new URL(file,dist),"utf8"));
const standard=run("all.find(x=>!window.SCIENCE[x.id]).id");
const science=run("all.find(x=>window.SCIENCE[x.id]).id");
run(`state.notes[${JSON.stringify(standard)}]="Existing lesson reflection";state.notes[${JSON.stringify(science)}]="Existing chapter synthesis";save()`);
click("start",standard); noWriting(); visible("Check understanding"); click("stage","1");
click("complete"); assert.equal(record.done[standard],undefined);
click("answer","1");click("check");visible("Try again");click("complete");assert.equal(record.done[standard],undefined);
click("retry");click("answer","0");click("check");visible("Complete lesson");noWriting();
click("complete");visible("Lesson completed");noWriting();assert.ok(record.done[standard]);assert.ok(record.reviews[standard]);assert.equal(record.notes[standard],"Existing lesson reflection");assert.equal(run("stage"),2);
click("history-back");visible("Complete lesson");noWriting();
click("history-forward");visible("Lesson completed");noWriting();
click("start",science);noWriting();click("science-begin");
const count=run("deepCurrent().questions.length");
assert.ok(count>1);
click("science-next");assert.equal(run("deepQ"),0);
click("answer","1");click("science-check");visible("Try again");click("science-next");assert.equal(run("deepQ"),0);click("science-retry");
for(let i=0;i<count;i++){
 click("answer","0");click("science-check");noWriting();
 visible(i===count-1?"Complete chapter":"Next question");
 assert.equal(record.done[science],undefined);
 click("science-next");
}
visible("Science assessment complete.");noWriting();assert.ok(record.done[science]);assert.ok(record.reviews[science]);assert.equal(record.science[science].questions,count);assert.equal(record.notes[science],"Existing chapter synthesis");assert.equal(run("stage"),2);
click("nav","progress");visible("Chapter mastery requires correct answers to all assessment questions.");assert.doesNotMatch(root.innerHTML,/requires correct answers and a written synthesis/);
click("nav","scenarios");visible("Exercises");
console.log("PASS: direct completion after correct answers; no writing prompts; wrong answers blocked; prior notes, mastery, reviews, history and independent exercises preserved");
