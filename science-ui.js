/* Textbook-style lesson renderer with classroom-scale models and multi-question assessment. */
let deepQ=0,deepCorrect=0,deepInputs={};
const LABS={
 energy:{title:"Household energy",a:["Hypothetical appliance power (W)",10,100,5,40],b:["Hours used",1,10,1,5],formula:"Energy (kWh) = watts ÷ 1,000 × hours",calc:(a,b)=>[a*b/1000,"kWh"],hint:"A higher power or longer run time increases energy transfer at constant power."},
 mass:{title:"Classroom mass fraction",a:["Constituent mass (g)",10,100,5,30],b:["Total sample mass (g)",100,500,25,200],formula:"Mass fraction (%) = constituent mass ÷ total mass × 100",calc:(a,b)=>[100*a/b,"%"],hint:"The constituent mass is part of the total mass. This educational model describes a harmless classroom mixture."},
 density:{title:"Classroom block density",a:["Mass of model block (g)",50,500,25,300],b:["Volume (cm³)",50,250,25,100],formula:"Density = mass ÷ volume",calc:(a,b)=>[a/b,"g/cm³"],hint:"At fixed volume, greater mass means greater density. At fixed mass, larger volume means lower density."},
 ratio:{title:"Classroom objective achievement",a:["Cards meeting the rule",0,20,1,16],b:["Total cards",20,40,1,20],formula:"Achievement (%) = accepted cards ÷ total cards × 100",calc:(a,b)=>[100*a/b,"%"],hint:"This is an arithmetic classroom illustration only. The result is not a model of an infrastructure incident, service failure or actual risk."},
 rate:{title:"Classroom count per time",a:["Paper cards sorted",10,100,5,60],b:["Elapsed minutes",1,10,1,3],formula:"Average rate = total count ÷ elapsed time",calc:(a,b)=>[a/b,"cards/min"],hint:"At fixed count, the average rate decreases when the observation period becomes longer."},
 wave:{title:"Classroom rope wave",a:["Cycles per second (Hz)",1,5,1,2],b:["Wavelength (m)",0.5,2,0.5,0.5],formula:"Wave speed = frequency × wavelength",calc:(a,b)=>[a*b,"m/s"],hint:"This is an idealized mechanical rope wave, not a radio or communications-system model."},
 force:{title:"Toy-cart net force",a:["Model-cart mass (kg)",1,5,1,2],b:["Acceleration (m/s²)",1,5,1,1],formula:"Net force = mass × acceleration",calc:(a,b)=>[a*b,"N"],hint:"This is a simplified toy-cart calculation; actual vehicles require specialized engineering."},
 units:{title:"Byte-to-bit conversion",a:["Bytes in a model message",1,32,1,12],b:null,formula:"Bits = bytes × 8",calc:(a)=>[8*a,"bits"],hint:"There are eight bits in a byte. This illustrates representation, not a computing service's performance."},
 efficiency:{title:"Classroom energy accounting",a:["Useful output units",0,100,5,75],b:null,formula:"Efficiency = useful output ÷ 100 input units × 100",calc:(a)=>[a,"%"],hint:"The classroom model assumes 100 abstract input energy units; the remaining units are other energy transfers."}
};
function deepCurrent(){return window.SCIENCE[courseId+":"+lessonIndex]}
function deepLabel(id){return window.SCIENCE[id]?"Science chapter":""}
function deepMastered(){return Object.keys(window.SCIENCE).filter(id=>!!state.science[id]).length}
function deepPending(){return all.find(x=>window.SCIENCE[x.id]&&!state.science[x.id])}
function deepStart(){
 deepQ=0;deepCorrect=0;deepInputs={};selected=null;checked=false;answers=shuffle([0,1,2]);
}
function deepScienceCard(id){let x=all.find(x=>x.id===id);if(!x)return"";let d=window.SCIENCE[id],done=!!state.science[id];return '<button class="path-row '+(done?"done":"")+'" data-act="start" data-id="'+esc(id)+'"><span class="step">'+(done?"✓":"∑")+'</span><div class="grow"><div class="label">'+esc(x.c.name)+'</div><h3>'+esc(x.l[0])+'</h3><p class="small">'+esc(d.objective)+'</p><p class="small">'+d.sections.length+' study sections · '+d.questions.length+' questions</p></div></button>'}
function showScienceList(){
 let ordered=all.filter(x=>window.SCIENCE[x.id]), mastered=deepMastered(),next=deepPending();
 wrap(title("Science & resilience chapters","Study the underlying principles, examine worked examples, and demonstrate reasoning across all sectors.")+'<div class="panel science-list-head"><div class="grow"><div class="label">Chapter mastery</div><h2 style="margin:6px 0">'+mastered+' of '+ordered.length+' chapters mastered</h2>'+meter(mastered,ordered.length)+'<p class="small muted">Previous lesson completions remain intact. Chapter mastery is tracked separately with the expanded assessments.</p></div>'+(next?btn("Continue deep study","start",next.id):btn("Review first chapter","start",ordered[0].id))+'</div>'+courses.map(c=>{let chapters=ordered.filter(x=>x.c.id===c.id);return chapters.length?section(c.name)+ '<div class="path">'+chapters.map(x=>deepScienceCard(x.id)).join("")+'</div>':""}).join(""),"home");
}
function chapterLab(lab){
 let m=LABS[lab];if(!m)return"";
 if(!deepInputs[lab])deepInputs[lab]={a:m.a[4],b:m.b?m.b[4]:1};
 let [v,u]=m.calc(deepInputs[lab].a,deepInputs[lab].b);
 function slider(k,s){return '<label class="lab-label" for="lab-'+k+'">'+esc(s[0])+'<strong id="lab-'+k+'-value">'+deepInputs[lab][k]+'</strong></label><input class="lab-range" id="lab-'+k+'" data-lab="'+lab+'" data-param="'+k+'" type="range" min="'+s[1]+'" max="'+s[2]+'" step="'+s[3]+'" value="'+deepInputs[lab][k]+'">'}
 return '<div class="lab-panel"><div class="label">Interactive classroom model</div><h2>'+esc(m.title)+'</h2><p class="muted small">'+esc(m.hint)+'</p><div class="lab-controls">'+slider("a",m.a)+(m.b?slider("b",m.b):"")+'</div><div class="lab-output" aria-live="polite"><span>'+esc(m.formula)+'</span><div><strong id="lab-result">'+fmt(v)+'</strong> <span id="lab-unit">'+esc(u)+'</span></div></div>'+(u==="%"?'<div class="meter lab-meter"><span id="lab-fill" style="width:'+Math.max(0,Math.min(100,v))+'%"></span></div>':"")+'</div>';
}
function fmt(v){return Number(v.toFixed(3)).toLocaleString("en-US")}
function updateLab(el){
 let k=el.dataset.param,n=el.dataset.lab;
 if(!n||!LABS[n]||!deepInputs[n])return false;
 let m=LABS[n],val=Number(el.value);
 if(!Number.isFinite(val))return true;
 deepInputs[n][k]=val;let out=m.calc(deepInputs[n].a,deepInputs[n].b);
 let label=document.getElementById("lab-"+k+"-value"),result=document.getElementById("lab-result"),fill=document.getElementById("lab-fill");
 if(label)label.textContent=val;if(result)result.textContent=fmt(out[0]);if(fill)fill.style.width=Math.max(0,Math.min(100,out[0]))+"%";
 return true;
}
function chapterVisual(id){
 if(id==="electricity:2")return '<div class="science-visual"><div class="label">Compare the quantities</div><div class="quantity-grid">'+[["V","Voltage","Energy per charge"],["A","Current","Charge per time"],["W","Power","Energy per time"],["Wh","Energy","Accumulated transfer"]].map(([symbol,t,d])=>'<div class="quantity"><strong>'+symbol+'</strong><h3>'+t+'</h3><p>'+d+'</p></div>').join("")+'</div><p class="small muted">These are different physical quantities, not interchangeable units.</p></div>';
 if(id==="electricity:8")return '<div class="science-visual"><div class="label">Conceptual voltage comparison</div><div class="transform-compare"><div><h3>Step-up</h3><div class="rel-bar rel-low">Lower relative voltage</div><div class="rel-bar rel-high">Higher relative voltage</div></div><div><h3>Step-down</h3><div class="rel-bar rel-high">Higher relative voltage</div><div class="rel-bar rel-low">Lower relative voltage</div></div></div><p class="small muted">Relative comparison only; not ratings or equipment specifications.</p></div>';
 if(id==="electricity:5")return '<div class="science-visual"><div class="label">Classroom energy accounting</div><div class="energy-strip"><span>Useful output</span><span>Other transfers</span></div><p class="small muted">Both portions together account for input energy.</p></div>';
 if(id==="telecom:0")return '<div class="science-visual"><div class="label">Classroom wave</div><div class="wave-viz"><div></div><div></div><div></div><div></div></div><div class="wave-caption">A wavelength is the distance between equivalent points on a repeating wave. Frequency counts repetitions per second.</div></div>';
 if(id==="foundations:0"||id==="manufacturing:0")return '<div class="science-visual"><div class="label">Compare material properties</div><div class="quantity-grid">'+[["↻","Ductility","Plastic deformation"],["◇","Hardness","Local deformation resistance"],["∿","Conductivity","Charge transport"],["▥","Strength","Defined mechanical performance"]].map(([symbol,t,d])=>'<div class="quantity"><strong>'+symbol+'</strong><h3>'+t+'</h3><p>'+d+'</p></div>').join("")+'</div></div>';
 return "";
}
function showDeepLesson(c,l,id,d){
 let content="";
 if(stage===0){
  let paragraphs=d.sections.map(([heading,body],i)=>'<section class="science-section" id="science-'+i+'"><div class="section-index">Topic '+(i+1)+' of '+d.sections.length+'</div><h2>'+esc(heading)+'</h2><p>'+esc(body)+'</p>'+(i===1?chapterVisual(id):"")+'</section>').join("");
  content='<div class="label">Science chapter</div><h1>'+esc(l[0])+'</h1><div class="chapter-objective"><div class="label">Learning objective</div><p>'+esc(d.objective)+'</p></div><div class="chapter-outline"><strong>In this chapter</strong>'+d.sections.map(([heading],i)=>'<a href="#science-'+i+'" data-act="science-scroll" data-id="'+i+'">'+esc(heading)+'</a>').join("")+'</div>'+paragraphs+'<div class="worked-example"><div class="label">Worked example</div><h2>'+esc(d.example[0])+'</h2><p>'+esc(d.example[1])+'</p></div>'+(d.lab?chapterLab(d.lab):"")+(l[10]?equipmentLesson(l[10],c):"")+'<div class="reading"><div class="label">Core concept</div><h3>'+esc(l[8])+'</h3><p>'+esc(l[9])+'</p></div><div class="actions">'+btn("Start "+d.questions.length+"-question assessment","science-begin")+'</div>';
 } else if(stage===1){
  let q=d.questions[deepQ];
  if(!q){deepStart();showDeepLesson(c,l,id,d);return}
  content='<div class="label">Reasoning assessment</div><div class="lesson-head"><strong>Question '+(deepQ+1)+' of '+d.questions.length+'</strong><span class="small muted">'+deepCorrect+' understood</span></div>'+meter(deepQ,d.questions.length)+'<h1>'+esc(q[0])+'</h1><div class="answers">'+answers.map((v,i)=>'<button class="option '+(checked?(v===0?"correct":selected===v?"incorrect":""):selected===v?"selected":"")+'" data-act="answer" data-id="'+v+'" '+(checked?"disabled":"")+'><span class="letter">'+String.fromCharCode(65+i)+'</span>'+esc(q[1+v])+'</button>').join("")+'</div>'+(checked?'<div class="feedback '+(selected===0?"":"wrong")+'" role="status"><strong>'+(selected===0?"Correct":"Review the principle")+'</strong><p>'+esc(q[4])+'</p></div>':"")+'<div class="actions">'+btn("Review chapter","science-read","","secondary")+(checked?(selected===0?btn(deepQ+1===d.questions.length?"Complete chapter":"Next question","science-next"):btn("Try again","science-retry")):btn("Check answer","science-check","","primary",selected===null))+'</div>';
 }else{
  content='<div class="label">Chapter assessment complete</div><h1>Science assessment complete.</h1><div class="lesson-summary"><span class="step" style="color:#fff;background:#16796e">✓</span><div><strong>'+esc(l[0])+'</strong><p class="small">'+d.questions.length+' questions understood.</p></div></div><p style="margin-top:16px">You have mastered '+deepMastered()+' of '+Object.keys(window.SCIENCE).length+' expanded science chapters.</p>'+meter(deepMastered(),Object.keys(window.SCIENCE).length)+'<div class="actions">'+btn("Science chapters","science-list","","secondary")+(nextInCourse(c,lessonIndex)>=0?btn("Continue pathway","start",c.id+":"+nextInCourse(c,lessonIndex)):btn("All pathways","nav","home"))+'</div>';
 }
 wrap('<div class="lesson-shell">'+back(c.name,"course",c.id)+'<div class="lesson-head"><span class="small muted">Lesson '+(pathOrder(c).indexOf(lessonIndex)+1)+' of '+c.lessons.length+'</span><span class="small muted">'+["Study","Assessment","Mastered"][stage]+'</span></div><div class="chips">'+[0,1,2].map(s=>'<div class="'+(s<=stage?"on":"")+'"></div>').join("")+'</div><div class="panel lesson-panel deep-panel">'+content+'</div></div>',"home")
}
