import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const base=new URL("../dist/",import.meta.url);
const handlers={},root={innerHTML:"",addEventListener(n,f){handlers[n]=f}};
let record={done:{"foundations:0":"2026-12-20"},notes:{"foundations:0":"Retain existing note"}};
let context=vm.createContext({document:{getElementById(){return root}},localStorage:{getItem(){return JSON.stringify(record)},setItem(k,v){assert.equal(k,"infra-academy-v1");record=JSON.parse(v)}},scrollTo(){},scrollY:0,console,setTimeout,clearTimeout});
context.window=context;
const run=s=>vm.runInContext(s,context);
for(const name of ["curriculum.js","equipment.js","atlas-ui.js","science.js","science-ui.js","navigation.js","professional.js","app.js"])run(readFileSync(new URL(name,base),"utf8"));
const click=(act,id="")=>handlers.click({target:{closest:()=>({dataset:{act,id}})}});
assert.equal(run("PRO_COURSE.length"),12);
assert.equal(run("PRO_COURSE.reduce((sum,c)=>sum+c.lessons.length,0)"),36);
for(const c of JSON.parse(run("JSON.stringify(PRO_COURSE)"))){assert.ok(c.lessons.every(x=>x[1].length>500));assert.ok(c.components.length>=5);assert.equal(c.quiz.length,2);assert.ok(c.sources.length)}
assert.ok(readFileSync(new URL("professional-photo-atlas.png",base)).length>100000);
assert.match(root.innerHTML,/Start professional study/);
click("prof-list");assert.equal(run("view"),"professional");assert.match(root.innerHTML,/Healthcare infrastructure/);
click("prof-resume");assert.equal(run("pChapter"),0);assert.equal(run("pSection"),0);
assert.match(root.innerHTML,/Generated illustrative reference/);
assert.match(root.innerHTML,/Animated teaching model/);
click("prof-animation");assert.match(root.innerHTML,/is-paused/);
click("prof-animation");assert.doesNotMatch(root.innerHTML,/pro-scene is-paused/);
click("prof-section","4");assert.equal(run("pSection"),0); // no unread shortcut
click("prof-next");assert.equal(run("pSection"),1);
click("history-back");assert.equal(run("pSection"),0);
click("history-forward");assert.equal(run("pSection"),1);
click("nav","home");click("prof-resume");assert.equal(run("pSection"),1);
click("prof-next");click("prof-next");assert.match(root.innerHTML,/Equipment and material functions/);
assert.match(root.innerHTML,/Worked classroom example/);click("prof-next");
click("prof-choice","1");click("prof-check");click("prof-question-next");assert.equal(run("pQuestion"),0);
click("prof-retry");click("prof-choice","0");click("prof-check");click("prof-question-next");
assert.equal(run("pQuestion"),1);click("prof-choice","1");click("prof-check");click("prof-question-next");
assert.match(root.innerHTML,/Module mastered/);assert.ok(record.professional.done[0]);
assert.equal(record.done["foundations:0"],"2026-12-20");assert.equal(record.notes["foundations:0"],"Retain existing note");
click("nav","home");click("prof-resume");assert.equal(run("pChapter"),1);assert.equal(run("pSection"),0);
for(let i=0;i<12;i++){click("prof-open",String(i));assert.match(root.innerHTML,/pro-scene/);assert.ok(!root.innerHTML.includes('undefined'));click("prof-next");assert.match(root.innerHTML,/pro-scene/);click("prof-next");click("prof-next");assert.match(root.innerHTML,/Worked classroom example/);assert.match(root.innerHTML,/pro-references/)}
assert.equal(run("proCount()"),1);assert.equal(run("proClean({done:{99:'bad',0:'ok'},position:{0:900,1:2}}).position[1]"),2);
console.log("PASS: professional syllabus, 36 substantive lessons, 12 model views, illustrative references, pause/play, gated navigation, resume, assessments, independent progress");
