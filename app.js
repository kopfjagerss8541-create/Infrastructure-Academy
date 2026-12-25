"use strict";
const sectors=window.ACADEMY, foundation=window.FOUNDATIONS, courses=[foundation,...sectors];
const byId=Object.fromEntries(courses.map(c=>[c.id,c]));
const pathOrder=c=>c.order||c.lessons.map((_,i)=>i);
const all=courses.flatMap(c=>pathOrder(c).map(i=>({id:c.id+":"+i,c,i,l:c.lessons[i]})));
const atlas=all.flatMap(x=>(x.l[10]||[]).map((e,j)=>({id:x.id+":"+j,lesson:x.id,c:x.c,e})));
const total=all.length;
const key="infra-academy-v1";
let state;
try{state=JSON.parse(localStorage.getItem(key)||"null")}catch{}
if(!state||typeof state!=="object")state={};
state.done=state.done||{};state.attempts=state.attempts||{};state.reviews=state.reviews||{};state.notes=state.notes||{};state.scenarios=state.scenarios||{};state.last=state.last||null;state.goal=state.goal||2;state.equipment=state.equipment||{};state.science=state.science||{};state.professional=proClean(state.professional);
let atlasQuery="",atlasFilter="all",atlasPage=0,libraryMode="terms",equipChallenge=[],equipIndex=0,equipChoices=[],equipSelected=null,equipChecked=false;
let view="home",courseId="foundations",lessonIndex=0,stage=0,selected=null,checked=false,answers=[],reflect="",reviewQueue=[],reviewIndex=0,flipped=false,filter="all",query="",scenarioId="electricity",scenarioStep=0,scenarioSelected=null,scenarioChecked=false,scenarioOptions=[],scenarioNote="",toastTimer;
const root=document.getElementById("app");
const esc=s=>String(s??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const read=(c,i)=>c.lessons[i];
const savedDate=()=>new Date().toLocaleDateString("en-CA");
const doneCount=c=>c.lessons.reduce((sum,l,i)=>sum+Number(!!state.done[c.id+":"+i]),0);
const completed=()=>all.filter(x=>state.done[x.id]).length;
const firstIncomplete=c=>pathOrder(c).find(i=>!state.done[c.id+":"+i])??-1;
const nextInCourse=(c,i)=>pathOrder(c)[pathOrder(c).indexOf(i)+1]??-1;
const available=()=>all.filter(x=>!state.done[x.id]);
const percent=(n,d)=>d?Math.round(n/d*100):0;
const meter=(n,d)=>'<div class="meter" role="progressbar" aria-valuemin="0" aria-valuemax="'+d+'" aria-valuenow="'+n+'"><span style="width:'+percent(n,d)+'%"></span></div>';
const icon=c=>'<span class="iconbox" style="--sector:'+c.color+'" aria-hidden="true">'+esc(c.icon)+'</span>';
const navItems=[["home","⌂","Learn"],["library","▦","Library"],["review","↺","Review"],["scenarios","◇","Exercises"],["progress","▥","Progress"]];
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{toast("Could not save on this browser.")}}
function toast(message){document.querySelector(".toast")?.remove();let e=document.createElement("div");e.className="toast";e.setAttribute("role","status");e.textContent=message;document.body.appendChild(e);clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.remove(),2500)}
function nav(active){return navItems.map(([id,s,t])=>'<button class="navbtn '+(active===id?"active":"")+'" data-act="nav" data-id="'+id+'"><span class="nav-icon" aria-hidden="true">'+s+'</span><span class="nav-text">'+t+'</span></button>').join("")}
function header(active){return '<header class="header"><div class="head-inner"><button class="brand" data-act="nav" data-id="home"><span class="logo" aria-hidden="true">▦</span><span><span class="brand-name">Infrastructure Academy</span><span class="brand-sub" style="display:block">Professional development</span></span></button><nav class="desk-nav" aria-label="Primary">'+nav(active)+'</nav></div>'+academyNavMarkup()+'</header>'}
function wrap(html,active){academyVisit();root.innerHTML='<div class="screen">'+header(active)+'<main class="wrap">'+html+academyLessonLinks()+'</main><nav class="mobile-nav" aria-label="Primary">'+nav(active)+'</nav></div>'}
function title(t,sub){return '<div class="page-title"><div><h1>'+esc(t)+'</h1><p>'+esc(sub)+'</p></div></div>'}
function back(label,act,id=""){return '<button class="back" data-act="'+act+'" data-id="'+id+'">'+esc(label)+'</button>'}
function btn(label,act,id="",cls="primary",disabled=false){return '<button class="'+cls+'" data-act="'+act+'" data-id="'+esc(id)+'" '+(disabled?"disabled":"")+'>'+esc(label)+'</button>'}
function section(t,sub=""){return '<div class="section-head"><div><h2>'+esc(t)+'</h2>'+(sub?'<p class="muted">'+esc(sub)+'</p>':"")+'</div></div>'}
function card(c){const n=doneCount(c),d=c.lessons.length;return '<button class="sector" data-act="course" data-id="'+c.id+'"><div class="sector-top">'+icon(c)+'<span class="pill '+(n===d?"complete":"")+'">'+(n===d?"Complete":d+" lessons")+'</span></div><div class="grow"><h3>'+esc(c.name)+'</h3><p>'+esc(c.subtitle)+'</p></div>'+meter(n,d)+'<div class="progresslabel"><span>'+n+' of '+d+' completed</span><span>'+percent(n,d)+'%</span></div></button>'}
// The guided path is determined only by completed lessons, not browsing history.
function nextLesson(){return available()[0]||null}
function lastReadLesson(){
 const last=state.last;
 if(!last)return null;
 return all.find(x=>x.c.id===last.c&&x.i===last.i)||null;
}
function homeLearningActions(next,last,n){
 const browse=next?.c||last?.c||foundation;
 return '<div class="learning-actions">'+(next?btn(n?"Continue learning":"Start learning","start",next.id):btn("Review vocabulary","nav","review"))+
 (last?btn("Resume reading","start",last.id,"secondary resume-reading"):"")+
 btn("Browse lessons","course",browse.id,"secondary")+'</div>'+
 (last?'<p class="last-read small">Last opened: '+esc(last.c.name)+' · Lesson '+(pathOrder(last.c).indexOf(last.i)+1)+' of '+last.c.lessons.length+' · '+esc(last.l[0])+'</p>':"");
}
function todayCount(){return Object.values(state.done).filter(d=>d===savedDate()).length}
function due(){return all.filter(x=>state.done[x.id]&&(!state.reviews[x.id]||state.reviews[x.id].due<=Date.now()))}
function showHome(){
 const n=completed(),next=nextLesson(),last=lastReadLesson(),today=todayCount(),ready=due().length;
 const heroTitle=next?next.c.id==="foundations"&&!n?"Understand infrastructure, from the ground up.":"Continue your infrastructure studies":"Your academy is complete";
 const nexttext=next?next.c.name+" · Lesson "+(pathOrder(next.c).indexOf(next.i)+1)+" of "+next.c.lessons.length+" · "+next.l[0]:"Revisit your lessons, review key terms and apply your knowledge.";
 wrap(professionalHome()+'<div class="hero"><section class="hero-main"><div class="label">Your learning path</div><h1>'+esc(heroTitle)+'</h1><p>'+esc(nexttext)+'</p>'+homeLearningActions(next,last,n)+'</section><aside class="panel hero-side"><div><div class="label">Course progress</div><h2>Build your expertise</h2></div><div><div class="metric">'+percent(n,total)+'<span style="font-size:1.5rem">%</span></div>'+meter(n,total)+'<p class="small muted">'+n+' of '+total+' lessons completed</p></div><div class="metrics"><div><div class="metric-sm">10</div><div class="small muted">Sectors</div></div><div><div class="metric-sm">'+today+'/'+state.goal+'</div><div class="small muted">Daily goal</div></div><div><div class="metric-sm">'+ready+'</div><div class="small muted">Review due</div></div></div></aside></div>'+
 section("Study the science","Textbook-style chapters, worked examples, interactive models and reasoning assessments.")+'<div class="panel science-home"><div class="grow"><div class="label">Expanded studies</div><h2>'+Object.keys(window.SCIENCE).length+' science & resilience chapters</h2><p class="muted small">'+deepMastered()+' mastered · Study physical principles and verified service outcomes.</p>'+meter(deepMastered(),Object.keys(window.SCIENCE).length)+'</div>'+btn("Explore science chapters","science-list")+'</div>'+section("Foundation","Build a working vocabulary before exploring individual sectors.")+'<button class="foundation" data-act="course" data-id="foundations">'+icon(foundation)+'<div class="grow"><h3>Minerals & infrastructure foundations</h3><p>Mining, materials, shipping, development and the common asset lifecycle</p></div><span class="count">'+doneCount(foundation)+' / '+foundation.lessons.length+'</span></button>'+
 section("Equipment atlas","Study individual equipment categories and their functions, materials and stewardship.")+'<div class="panel atlas-banner"><div class="atlas-stat">'+atlas.length+'</div><div class="grow"><h3>Explore the equipment catalogue</h3><p class="muted small">Search equipment and practice identifying it by function.</p></div>'+btn("Open atlas","atlas","all")+'</div>'+section("Sector pathways","Explore each industry in sequence, at your own pace.")+'<div class="sectors">'+sectors.map(card).join("")+'</div>'+section("Apply your knowledge","Practice professional decision-making with fictional continuity exercises.")+'<div class="panel"><h3>Executive risk exercises</h3><p class="muted" style="margin:8px 0 14px">Practice selecting evidence, protective performance measures and accountable improvement actions.</p>'+btn("Explore exercises","nav","scenarios")+'</div>',"home");
}
function showCourse(){
 let c=byId[courseId],n=doneCount(c),next=firstIncomplete(c);
 wrap(back("All pathways","nav","home")+'<div class="course-head"><div class="panel"><div class="course-intro">'+icon(c)+'<div><div class="label">'+(c.id==="foundations"?"Foundation":"Sector pathway")+'</div><h1 style="font-size:1.8rem">'+esc(c.name)+'</h1></div></div><p class="muted">'+esc(c.description)+'</p><div class="course-meta"><div class="mini"><div class="label">Strategic consideration</div><strong>'+esc(c.risk)+'</strong></div><div class="mini"><div class="label">Defensive performance</div><strong>'+esc(c.measure)+'</strong></div></div></div><div class="panel"><div class="label">Progress</div><h2 style="margin-top:8px">'+n+' of '+c.lessons.length+' completed</h2>'+meter(n,c.lessons.length)+'<div class="tags">'+c.materials.map(m=>'<span class="tag">'+esc(m)+'</span>').join("")+'</div><div style="margin-top:16px">'+btn(next<0?"Revisit pathway":"Continue pathway","start",c.id+":"+Math.max(0,next))+'</div></div></div>'+courseOverview(c)+section("Lesson sequence","Read, check understanding, then complete the lesson.")+'<div class="path">'+pathOrder(c).map((i,pos)=>{let l=c.lessons[i];let done=!!state.done[c.id+":"+i];return '<button class="path-row '+(done?"done":i===next?"next-row":"")+'" data-act="start" data-id="'+c.id+":"+i+'"><span class="step">'+(done?"✓":pos+1)+'</span><div class="grow"><h3>'+esc(l[0])+'</h3><p class="small">'+(done?"Completed":i===next?"Up next":"Available")+(window.SCIENCE[c.id+":"+i]?(state.science[c.id+":"+i]?" · Science mastered":" · Expanded science chapter"):(l[10]?" · Equipment · 3–5 min":" · Topic · 3–5 min"))+'</p></div><span aria-hidden="true" class="muted">›</span></button>'}).join("")+'</div>',"home")
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function openLesson(c,i){courseId=c;lessonIndex=i;deepStart();stage=0;selected=null;checked=false;answers=shuffle([0,1,2]);reflect=state.notes[c+":"+i]||"";state.last={c,i};save();view="lesson";render()}
// Finish only after the required knowledge check(s); keep any previously saved writing.
function finishLesson(chapter=null){
 const k=courseId+":"+lessonIndex;
 if(chapter)state.science[k]=state.science[k]||{date:savedDate(),questions:chapter.questions.length};
 state.done[k]=state.done[k]||savedDate();
 state.reviews[k]=state.reviews[k]||{due:Date.now()};
 stage=2;save();
}
function lessonFlow(c,i){let flows=c.id==="foundations"?["Resources","Materials","Products","Services","Stewardship"]:["Inputs","Qualified products","Service lifecycle","Assurance","Continuity"];return '<div class="flow" aria-label="Conceptual learning sequence">'+flows.map(v=>'<span>'+v+'</span>').join("")+'</div>'}
function showLesson(){
 let c=byId[courseId],l=read(c,lessonIndex),id=c.id+":"+lessonIndex,done=!!state.done[id];let content="";if(window.SCIENCE[id]){showDeepLesson(c,l,id,window.SCIENCE[id]);return}
 if(stage===0)content='<div class="label">Learn</div><h1>'+esc(l[0])+'</h1><p>'+esc(l[1])+'</p>'+lessonFlow(c,lessonIndex)+(l[10]?equipmentLesson(l[10],c):"")+'<h2>Why it matters</h2><p>'+esc(l[2])+'</p><div class="reading"><div class="label">Key term</div><h3>'+esc(l[8])+'</h3><p>'+esc(l[9])+'</p></div><div class="actions">'+btn("Check understanding","stage","1")+'</div>';
 if(stage===1)content='<div class="label">Knowledge check</div><h1>'+esc(l[3])+'</h1><div class="answers">'+answers.map((v,i)=>'<button class="option '+(checked?(v===0?"correct":selected===v?"incorrect":""):selected===v?"selected":"")+'" data-act="answer" data-id="'+v+'" '+(checked?"disabled":"")+'><span class="letter">'+String.fromCharCode(65+i)+'</span>'+esc(l[4+v])+'</button>').join("")+'</div>'+(checked?'<div class="feedback '+(selected===0?"":"wrong")+'" role="status"><strong>'+(selected===0?"Correct":"Review this idea")+'</strong><p>'+esc(l[7])+'</p></div>':"")+'<div class="actions">'+btn("Back to lesson","stage","0","secondary")+(checked?(selected===0?btn("Complete lesson","complete"):btn("Try again","retry")):btn("Check answer","check","", "primary",selected===null))+'</div>';
 if(stage===2)content='<div class="label">Lesson completed</div><h1>Well done.</h1><div class="lesson-summary"><span class="step" style="background:#16796e;color:white">✓</span><div><strong>'+esc(l[0])+'</strong><p class="small">Added to your review queue.</p></div></div><p style="margin-top:16px">You have completed '+doneCount(c)+' of '+c.lessons.length+' lessons in this pathway.</p>'+meter(doneCount(c),c.lessons.length)+'<div class="actions">'+btn("Pathway overview","course",c.id,"secondary")+(nextInCourse(c,lessonIndex)>=0?btn("Next lesson","start",c.id+":"+nextInCourse(c,lessonIndex)):btn("All sectors","nav","home"))+'</div>';
 wrap('<div class="lesson-shell">'+back(c.name,"course",c.id)+'<div class="lesson-head"><span class="small muted">Lesson '+(pathOrder(c).indexOf(lessonIndex)+1)+' of '+c.lessons.length+'</span><span class="small muted">'+(["Read","Knowledge check","Completed"][stage])+'</span></div><div class="chips">'+[0,1,2].map(s=>'<div class="'+(s<=stage?"on":"")+'"></div>').join("")+'</div><div class="panel lesson-panel">'+content+'</div></div>',"home")
}
function showLibrary(){
 const filtered=all.filter(x=>(filter==="all"||x.c.id===filter)&&(!query||[x.l[8],x.l[9],x.l[0],x.c.name,...(window.SCIENCE[x.id]?.sections||[]).flat()].some(v=>v.toLowerCase().includes(query.toLowerCase()))));
 wrap(title("Reference library","Search key concepts across materials, infrastructure and continuity.")+libraryTabs()+'<input class="search" type="search" id="search" placeholder="Search terms, definitions or sectors" value="'+esc(query)+'" aria-label="Search glossary"><div class="filters">'+[["all","All sectors"],...courses.map(c=>[c.id,c.name])].map(([k,v])=>'<button class="filter '+(filter===k?"active":"")+'" data-act="filter" data-id="'+k+'">'+esc(v)+'</button>').join("")+'</div><div class="small muted" style="margin-bottom:12px">'+filtered.length+' concepts</div><div class="glossary">'+(filtered.length?filtered.map(x=>'<div class="entry"><div class="label">'+esc(x.c.name)+'</div><h3>'+esc(x.l[8])+'</h3><p>'+esc(x.l[9])+'</p><button class="textbtn" data-act="start" data-id="'+x.id+'">Study concept</button></div>').join(""):'<div class="panel empty">No matching terms.</div>')+'</div>'+section("Further learning","Authoritative public education and resilience resources.")+'<div class="panel source-list">'+window.REFERENCES.map(([n,url,d])=>'<div><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(n)+'</a><p>'+esc(d)+'</p></div>').join("")+'</div>',"library")
}
function showReview(){
 if(!reviewQueue.length||reviewIndex>=reviewQueue.length){let ds=due();wrap(title("Review","Use active recall and spaced repetition to strengthen memory.")+'<div class="panel"><div class="label">Due today</div><div class="metric" style="margin:10px 0">'+ds.length+'</div><p class="muted">'+(ds.length?"Concepts from completed lessons are ready to review.":"No scheduled reviews are due right now. You can revisit completed terms anytime.")+'</p><div class="actions">'+btn("Review due cards","begin-review","due","primary",!ds.length)+btn("Study all completed cards","begin-review","all","secondary",!completed())+'</div></div><div class="notice">Review ratings schedule the next date: Again tomorrow, Good in three days, Easy in seven days. Cards are drawn from completed lessons.</div>',"review");return}
 let x=reviewQueue[reviewIndex];wrap('<div class="lesson-shell">'+title("Active recall",x.c.name)+'<div class="lesson-head"><span class="small muted">Card '+(reviewIndex+1)+' of '+reviewQueue.length+'</span>'+btn("End review","end-review","","secondary")+'</div>'+meter(reviewIndex,reviewQueue.length)+'<button class="flashcard" data-act="flip" data-id=""><div class="label">'+(flipped?"Definition":"Recall this term")+'</div><h2>'+esc(flipped?x.l[9]:x.l[8])+'</h2><p>'+(flipped?"Tap to show the term":"Think of the meaning, then tap to reveal")+'</p></button>'+(flipped?'<div class="review-bar">'+btn("Again · 1 day","rate","1","secondary")+btn("Good · 3 days","rate","3")+btn("Easy · 7 days","rate","7","secondary")+'</div>':'<div class="actions">'+btn("Reveal answer","flip")+'</div>')+'</div>',"review")
}
const scenarios={
electricity:["A fictional utility conducts a storm-season tabletop. Its team proposes reporting restoration success using a single undocumented figure.","Define the service objective, observation period and evidence criteria","Restoration outcomes against agreed service objectives"],
oil:["A fictional energy supplier faces a routine commercial shipment delay and must review its contractual fulfillment records.","Verify commitments and fulfilled deliveries; document exceptions","Verified supply fulfillment versus agreed commitments"],
water:["A fictional water utility conducts an approved continuity exercise focused on public-health coordination and communications.","Evaluate exercise objectives with observers and assign improvements","Observed exercise objective achievement and action closure"],
maritime:["A fictional logistics provider experiences a weather-related schedule interruption. Management wants to evaluate recovery.","Define the event and recovery criterion; validate service records","Elapsed time to verified commercial service recovery"],
rail:["A fictional passenger transport operator reviews an annual continuity exercise after a seasonal service interruption.","Assess the plan's objectives, documented exercise results and follow-up","Continuity objectives demonstrated and improvements resolved"],
telecom:["A fictional communications provider prepares a report on service commitments during a severe-weather reporting period.","Define service scope and period; verify performance records","Communications performance against defined service commitments"],
data:["A fictional computing service provider reviews monthly contractual performance and wants an executive availability indicator.","Specify service criteria and period; confirm documented availability","Measured service availability against agreed criteria"],
ot:["A fictional industrial organization reviews its approved assurance program at a scheduled governance meeting.","Request authorized validation records and accountable review","Proportion of assurance requirements supported by approved evidence"],
manufacturing:["A fictional manufacturer conducts a business continuity exercise after a routine supplier disruption.","Verify agreed production and quality recovery objectives","Recovery performance against business and quality objectives"],
healthcare:["A fictional healthcare organization conducts a patient-centered continuity tabletop without interrupting clinical care.","Evaluate patient safety objectives and coordinated decision-making","Documented achievement of essential care exercise objectives"]
};
function showScenarios(){
 wrap(title("Executive exercises","Practice defensive risk decisions using fictional organizations.")+'<div class="scenario-grid">'+sectors.map(c=>'<button class="sector" data-act="scenario" data-id="'+c.id+'"><div class="sector-top">'+icon(c)+'<div class="grow"><h3>'+esc(c.name)+'</h3><p>'+esc(c.measure)+'</p></div>'+(state.scenarios[c.id]?'<span class="pill complete">Done</span>':'')+'</div><p>'+esc(c.risk)+'</p></button>').join("")+'</div>',"scenarios")
}
function prepareScenario(){let c=byId[scenarioId],s=scenarios[c.id];scenarioSelected=null;scenarioChecked=false;scenarioOptions=shuffle(scenarioStep===0?[[s[1],true],["Report only a favorable anecdote",false],["Choose a metric without first defining the service",false]]:scenarioStep===1?[[s[2],true],["Total number of organization meetings",false],["Unverified subjective rating",false]]:[["Assign an accountable owner, due date and verified closure criteria",true],["Save the report without follow-up",false],["Treat one exercise as proof of permanent readiness",false]]);}
function showScenario(){
 let c=byId[scenarioId],s=scenarios[scenarioId];
 let q=["What should the executive team do first?","Which performance measure best fits the stated service?","How should the team act on its findings?"][scenarioStep];
 let content=scenarioStep<3?'<div class="label">Decision '+(scenarioStep+1)+' of 3</div><h1>'+esc(q)+'</h1><div class="reading"><strong>Fictional case</strong><p>'+esc(s[0])+'</p><p class="small">Strategic consideration: '+esc(c.risk)+'</p></div><div class="answers">'+scenarioOptions.map(([t,b],i)=>'<button class="option '+(scenarioChecked?(b?"correct":scenarioSelected===i?"incorrect":""):scenarioSelected===i?"selected":"")+'" data-act="scenario-choice" data-id="'+i+'" '+(scenarioChecked?"disabled":"")+'><span class="letter">'+String.fromCharCode(65+i)+'</span>'+esc(t)+'</button>').join("")+'</div>'+(scenarioChecked?'<div class="feedback '+(scenarioOptions[scenarioSelected][1]?"":"wrong")+'"><strong>'+(scenarioOptions[scenarioSelected][1]?"Supported decision":"Reconsider the decision")+'</strong><p>'+esc(["Define the service and seek accountable, validated evidence before drawing a conclusion.","Measure the service-related outcome, rather than activity counts or a subjective rating.","Assign responsibility and verify improvement actions. An exercise is evidence, not a guarantee."][scenarioStep])+'</p></div>':"")+'<div class="actions">'+(scenarioChecked?(scenarioOptions[scenarioSelected][1]?btn(scenarioStep===2?"Write executive brief":"Next decision","scenario-next"):btn("Try again","scenario-retry")):btn("Check decision","scenario-check","","primary",scenarioSelected===null))+'</div>':scenarioStep===3?'<div class="label">Executive reflection</div><h1>Write your recommendation</h1><p>Draft a three-sentence brief summarizing the service objective, the chosen performance measure, and your recommended governance action.</p><textarea id="scenario-note" class="writebox" aria-label="Executive recommendation" placeholder="Service objective… Evidence… Recommendation…">'+esc(scenarioNote)+'</textarea><div class="reading"><strong>Assessment guide</strong><p>Identify '+esc(c.risk.toLowerCase())+', report '+esc(c.measure.toLowerCase())+' using validated evidence, and assign an owner to review and close improvement actions.</p></div><p class="small muted">Self-assess the brief against the guide. It is saved locally and is not automatically scored.</p><div class="actions">'+btn("Complete exercise","scenario-complete")+'</div>':'<div class="label">Exercise completed</div><h1>Decision-making practice complete</h1><p>Your exercise is recorded in your progress. Continue practicing across the other sectors.</p><div class="actions">'+btn("Choose another exercise","nav","scenarios")+'</div>';
 wrap('<div class="lesson-shell">'+back("All exercises","nav","scenarios")+'<div class="page-title">'+icon(c)+'<div><h2>'+esc(c.name)+'</h2><p>Executive continuity exercise</p></div></div><div class="chips">'+[0,1,2,3,4].map(i=>'<div class="'+(i<=scenarioStep?"on":"")+'"></div>').join("")+'</div><div class="panel lesson-panel">'+content+'</div></div>',"scenarios");
}
function showProgress(){
 let n=completed(),attempts=Object.values(state.attempts),sum=attempts.reduce((a,b)=>a+b.total,0),correct=attempts.reduce((a,b)=>a+b.correct,0);
 wrap(title("Your progress","Build a durable body of infrastructure and risk-management knowledge.")+'<div class="score-grid"><div class="panel"><div class="label">Lessons</div><div class="metric">'+n+'/'+total+'</div></div><div class="panel"><div class="label">Check accuracy</div><div class="metric">'+(sum?percent(correct,sum)+"%":"—")+'</div></div><div class="panel"><div class="label">Exercises</div><div class="metric">'+Object.keys(state.scenarios).length+'/10</div></div></div>'+section("Professional engineering study")+'<div class="panel"><h3>'+proCount()+' of '+PRO_COURSE.length+' professional modules mastered</h3>'+meter(proCount(),PRO_COURSE.length)+btn("Review syllabus","prof-list")+'</div>'+section("Science mastery")+'<div class="panel"><h3>'+deepMastered()+' of '+Object.keys(window.SCIENCE).length+' expanded chapters mastered</h3>'+meter(deepMastered(),Object.keys(window.SCIENCE).length)+'<p class="small muted" style="margin:10px 0 14px">Chapter mastery requires correct answers to all assessment questions.</p>'+btn("Study science chapters","science-list") +'</div>'+section("Equipment practice")+'<div class="panel"><h3>'+Object.values(state.equipment).filter(a=>a.correct>0).length+' of '+atlas.length+' equipment entries recognized</h3><p class="muted small" style="margin:8px 0 14px">Practice equipment identification by function in the atlas.</p>'+btn("Open equipment atlas","atlas","all")+'</div>'+section("Pathway progress")+'<div class="progress-list">'+courses.map(c=>'<div class="progress-row"><button class="textbtn" style="text-align:left" data-act="course" data-id="'+c.id+'">'+esc(c.name)+'</button><span class="small">'+doneCount(c)+'/'+c.lessons.length+'</span>'+meter(doneCount(c),c.lessons.length)+'</div>').join("")+'</div>'+section("Learning settings")+'<div class="panel"><label for="goal"><strong>Daily lesson target</strong></label><select id="goal" class="select">'+[1,2,3,4,5].map(i=>'<option value="'+i+'" '+(state.goal===i?"selected":"")+'>'+i+' lesson'+(i===1?"":"s")+' per day</option>').join("")+'</select><div class="notice">Progress, reviews and writing are stored in this browser. Export a backup before clearing browser data or moving to another device.</div><div class="actions">'+btn("Export backup","export","","secondary")+btn("Import backup","import","","secondary")+'</div><input id="backup" type="file" accept="application/json,.json" hidden><div style="margin-top:14px">'+btn("Reset local progress","reset","","danger")+'</div></div>',"progress")
}
function render(){switch(view){case"home":showHome();break;case"professional":showProfessional();break;case"professional-lesson":showProfessionalLesson();break;case"science-list":showScienceList();break;case"course":showCourse();break;case"lesson":showLesson();break;case"library":showLibrary();break;case"atlas":showAtlas();break;case"equipchallenge":showEquipChallenge();break;case"review":showReview();break;case"scenarios":showScenarios();break;case"scenario":showScenario();break;case"progress":showProgress();break;default:view="home";showHome()}}
function setView(v){view=v;if(v==="review"){reviewQueue=[];reviewIndex=0;flipped=false}if(v==="library"){query="";filter="all";libraryMode="terms"}render();window.scrollTo(0,0)}
root.addEventListener("click",e=>{
 let el=e.target.closest("[data-act]");if(!el||el.disabled)return;let a=el.dataset.act,id=el.dataset.id;
 if(a==="update-app"){academyOpenUpdates();return}if(a==="history-back"){academyMove(-1);return}if(a==="history-forward"){academyMove(1);return}
 academyRemember();
 if(a.startsWith("prof-")&&professionalHandle(a,id))return;
 switch(a){
 case"nav":setView(id);return;
 case"course":courseId=id;view="course";break;
 case"start":{let [c,i]=id.split(":");openLesson(c,Number(i));window.scrollTo(0,0);return}
 case"stage":if(id!=="0"&&id!=="1")return;stage=Number(id);break;
 case"science-list":view="science-list";break;
 case"science-scroll":{let block=root.querySelectorAll?.(".science-section")?.[Number(id)];if(block){e.preventDefault();block.scrollIntoView({behavior:"smooth",block:"start"})}return}
 case"science-begin":deepStart();stage=1;break;
 case"science-read":stage=0;break;
 case"science-check":{if(selected===null||checked)return;checked=true;let k=courseId+":"+lessonIndex,a=state.attempts[k]||{total:0,correct:0};a.total++;a.correct+=selected===0?1:0;state.attempts[k]=a;save();break}
 case"science-retry":selected=null;checked=false;answers=shuffle([0,1,2]);break;
 case"science-next":{let d=deepCurrent();if(view!=="lesson"||stage!==1||!checked||selected!==0||!d||deepQ>=d.questions.length)return;deepCorrect++;deepQ++;selected=null;checked=false;answers=shuffle([0,1,2]);if(deepQ===d.questions.length&&deepCorrect===d.questions.length)finishLesson(d);break}
 case"answer":selected=Number(id);break;
 case"check":{if(selected===null||checked)return;checked=true;let k=courseId+":"+lessonIndex;let stats=state.attempts[k]||{total:0,correct:0};stats.total++;stats.correct+=(selected===0);state.attempts[k]=stats;save();break}
 case"retry":selected=null;checked=false;answers=shuffle([0,1,2]);break;
 case"complete":{if(view!=="lesson"||stage!==1||deepCurrent()||!checked||selected!==0)return;finishLesson();break}
 case"filter":filter=id;break;
 case"atlas":atlasFilter=id||"all";atlasPage=0;atlasQuery="";view="atlas";break;
 case"atlas-filter":atlasFilter=id;atlasPage=0;break;
 case"atlas-prev":atlasPage=Math.max(0,atlasPage-1);break;
 case"atlas-next":atlasPage++;break;
 case"atlas-challenge":{let pool=atlasPool();equipChallenge=shuffle(pool).slice(0,10);equipIndex=0;view="equipchallenge";prepareEquip();break}
 case"equip-choice":equipSelected=Number(id);break;
 case"equip-check":{if(equipSelected===null||equipChecked)return;equipChecked=true;let x=equipChallenge[equipIndex],a=state.equipment[x.id]||{total:0,correct:0};a.total++;a.correct+=equipChoices[equipSelected].correct?1:0;state.equipment[x.id]=a;save();break}
 case"equip-next":equipIndex++;if(equipIndex<equipChallenge.length)prepareEquip();break;
 case"equip-exit":view="atlas";break;
 case"begin-review":reviewQueue=shuffle(id==="due"?due():all.filter(x=>state.done[x.id]));reviewIndex=0;flipped=false;break;
 case"end-review":reviewQueue=[];reviewIndex=0;flipped=false;break;
 case"flip":flipped=!flipped;break;
 case"rate":{let x=reviewQueue[reviewIndex];state.reviews[x.id]={due:Date.now()+Number(id)*86400000,rating:Number(id)};save();reviewIndex++;flipped=false;if(reviewIndex>=reviewQueue.length){reviewQueue=[];toast("Review session complete.")}break}
 case"scenario":scenarioId=id;scenarioStep=0;scenarioNote=state.scenarios[id]?.note||"";prepareScenario();view="scenario";break;
 case"scenario-choice":scenarioSelected=Number(id);break;
 case"scenario-check":if(scenarioSelected===null)return;scenarioChecked=true;break;
 case"scenario-retry":prepareScenario();break;
 case"scenario-next":scenarioStep++;if(scenarioStep<3)prepareScenario();break;
 case"scenario-complete":state.scenarios[scenarioId]={note:scenarioNote,date:savedDate()};save();scenarioStep=4;break;
 case"export":{const blob=new Blob([JSON.stringify({version:1,state},null,2)],{type:"application/json"});let url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="Infrastructure-Academy-Progress.json";link.click();setTimeout(()=>URL.revokeObjectURL(url),3000);return}
 case"import":document.getElementById("backup").click();return;
 case"reset":if(confirm("Reset all local lesson progress, reviews, exercises and reflections?")){state={done:{},attempts:{},reviews:{},notes:{},scenarios:{},equipment:{},science:{},professional:proClean(),last:null,goal:2};save();toast("Local progress reset.")}else return;break;
 default:return
 }
 render();if(!["answer","check","retry","filter","flip","scenario-choice","scenario-check","scenario-retry","rate","atlas-filter","equip-choice","equip-check","science-check","science-retry"].includes(a))window.scrollTo(0,0)
});
root.addEventListener("input",e=>{
 if(updateLab(e.target))return;
 if(e.target.id==="scenario-note"){scenarioNote=e.target.value}
 if(e.target.id==="atlas-search"){atlasQuery=e.target.value;atlasPage=0;let pos=e.target.selectionStart;showAtlas();let f=document.getElementById("atlas-search");f.focus();try{f.setSelectionRange(pos,pos)}catch{}}
 if(e.target.id==="search"){query=e.target.value;let pos=e.target.selectionStart;showLibrary();let f=document.getElementById("search");f.focus();try{f.setSelectionRange(pos,pos)}catch{}}
});
root.addEventListener("change",async e=>{
 if(e.target.id==="goal"){state.goal=Number(e.target.value);save();toast("Daily goal saved.")}
 if(e.target.id==="backup"&&e.target.files[0]){
 try{let data=JSON.parse(await e.target.files[0].text());let s=data.state;if(data.version!==1||!s||!["done","attempts","reviews","notes","scenarios"].every(k=>s[k]&&typeof s[k]==="object"&&!Array.isArray(s[k])))throw Error("invalid");
 let valid=new Set(all.map(x=>x.id));let clean={done:{},attempts:{},reviews:{},notes:{},scenarios:{},equipment:{},science:{},last:null,goal:[1,2,3,4,5].includes(s.goal)?s.goal:2};for(let k of valid){if(typeof s.done[k]==="string")clean.done[k]=s.done[k];if(typeof s.notes[k]==="string")clean.notes[k]=s.notes[k].slice(0,30000);if(Number.isFinite(s.attempts[k]?.total)&&Number.isFinite(s.attempts[k]?.correct)&&s.attempts[k].total>=s.attempts[k].correct&&s.attempts[k].correct>=0)clean.attempts[k]={total:s.attempts[k].total,correct:s.attempts[k].correct};if(Number.isFinite(s.reviews[k]?.due))clean.reviews[k]={due:s.reviews[k].due,rating:Number(s.reviews[k].rating)||1}}for(let c of sectors){if(s.scenarios[c.id]&&typeof s.scenarios[c.id].note==="string")clean.scenarios[c.id]={note:s.scenarios[c.id].note.slice(0,30000),date:String(s.scenarios[c.id].date||"")}}for(let x of atlas){let a=s.equipment?.[x.id];if(Number.isFinite(a?.total)&&Number.isFinite(a?.correct)&&a.correct>=0&&a.total>=a.correct)clean.equipment[x.id]={total:a.total,correct:a.correct}}for(let k of Object.keys(window.SCIENCE)){let a=s.science?.[k];if(a&&typeof a.date==="string"&&a.questions===window.SCIENCE[k].questions.length)clean.science[k]={date:a.date,questions:a.questions}}clean.professional=proClean(s.professional);if(confirm("Replace local progress with this backup?")){state=clean;save();render();toast("Progress imported.")}
 }catch{toast("Invalid progress backup.")}}
});
render();
