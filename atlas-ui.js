// Equipment atlas surfaces and recall exercises. Loaded before app initialization.
function libraryTabs(current="terms"){
 return '<div class="library-tabs" aria-label="Library sections">'+btn("Concepts","nav","library",current==="terms"?"primary":"secondary")+btn("Equipment atlas","atlas","all",current==="atlas"?"primary":"secondary")+'</div>';
}
function equipmentCard(e,c,compact=false,lesson=""){
 const key=lesson&&atlas.find(x=>x.lesson===lesson&&x.e===e)?.id, learned=key&&state.equipment[key]?.correct>0;
 const [name,symbol,role,materials,care]=e;
 return '<article class="equipment-card"><div class="equipment-card-head"><div class="equipment-symbol" style="--sector:'+esc(c.color)+'" aria-hidden="true">'+esc(symbol)+'</div><div class="grow">'+(!compact?'<div class="label">'+esc(c.name)+'</div>':'')+'<h3>'+esc(name)+'</h3>'+(learned?'<span class="pill complete">Recognized</span>':'')+'</div></div><dl class="equipment-facts"><div><dt>Function</dt><dd>'+esc(role)+'</dd></div><div><dt>Typical materials</dt><dd>'+esc(materials)+'</dd></div><div><dt>Care & stewardship</dt><dd>'+esc(care)+'</dd></div></dl>'+(!compact&&lesson?'<button class="textbtn" data-act="start" data-id="'+esc(lesson)+'">Study related lesson</button>':'')+'</article>'
}
function equipmentLesson(items,c){
 return '<section class="equipment-section"><h2>Equipment in this lesson</h2><div class="equipment-grid lesson-equipment">'+items.map(e=>equipmentCard(e,c,true)).join("")+'</div></section>';
}
const serviceConcepts={
 foundations:[["Materials","Ores, refined and recycled feedstocks"],["Products","Mechanical and electrical product families"],["Services","Asset development and use"],["Stewardship","Quality and lifecycle governance"]],
 electricity:[["Generation","Production of electrical energy"],["Transmission","Broad transport of electricity"],["Distribution","Electricity service to customers"],["End use","Homes, businesses and facilities"]],
 oil:[["Resource","Oil and natural gas"],["Production","Regulated resource production"],["Commercial service","Processing and distribution"],["End use","Qualified industrial and consumer products"]],
 water:[["Water resources","Source stewardship"],["Public service","Safe water and quality"],["Customer use","Water availability"],["Wastewater service","Responsible used-water management"]],
 maritime:[["Goods","Commercial cargo"],["Transportation","Vessel services"],["Commercial handling","Terminals and warehousing"],["Receivers","Documents and delivery"]],
 rail:[["Vehicles","Passenger and freight"],["Civil assets","Transportation infrastructure"],["Facilities","Customer and freight services"],["Service outcome","Safe, reliable mobility"]],
 telecom:[["Materials","Manufactured products"],["Communications","Voice and data service"],["Users","Customer-facing devices"],["Assurance","Service commitments"]],
 data:[["Computing","Processing information"],["Storage","Retaining information"],["Connectivity","Exchanging information"],["Availability","Verified digital service"]],
 ot:[["Equipment","Industrial product categories"],["Measurement","Information about physical quantities"],["Awareness","Qualified personnel"],["Assurance","Reviewed safety and quality evidence"]],
 manufacturing:[["Inputs","Qualified raw materials"],["Production","Manufactured goods"],["Quality","Reviewed conformity"],["Delivery","Customer service and product stewardship"]],
 healthcare:[["Products","Qualified medical materials and devices"],["Clinical services","Assessment and treatment support"],["Facilities","Appropriate care environment"],["Continuity","Patient safety and care commitments"]]
};
function courseOverview(c){
 let items=serviceConcepts[c.id]||[];
 return section("Service concepts","Explore how broad categories contribute to the service.")+'<div class="service-concepts">'+items.map(([t,d])=>'<div class="concept-card"><div class="concept-mark" style="background:'+esc(c.color)+'"></div><h3>'+esc(t)+'</h3><p>'+esc(d)+'</p></div>').join("")+'</div><div class="actions">'+btn("Browse this sector’s equipment","atlas",c.id,"secondary")+'</div>';
}
function atlasPool(){return atlas.filter(x=>(atlasFilter==="all"||x.c.id===atlasFilter)&&(!atlasQuery||[x.c.name,...x.e.filter((_,i)=>i!==1)].some(v=>v.toLowerCase().includes(atlasQuery.toLowerCase()))))}
function showAtlas(){
 const filtered=atlasPool(),size=12,pageCount=Math.max(1,Math.ceil(filtered.length/size));
 atlasPage=Math.min(atlasPage,pageCount-1);
 let visible=filtered.slice(atlasPage*size,atlasPage*size+size);
 wrap(title("Equipment atlas","Study the function, common materials, and care of equipment and related stewardship products.")+libraryTabs("atlas")+'<div class="atlas-intro panel"><div class="grow"><div class="label">Equipment identification</div><h2 style="margin:5px 0">Practice by function</h2><p class="small muted">Identify a product category from its purpose in a ten-question practice session.</p></div>'+btn("Start practice","atlas-challenge","","primary",!filtered.length)+'</div><input class="search" type="search" id="atlas-search" placeholder="Search equipment, materials or functions" value="'+esc(atlasQuery)+'" aria-label="Search equipment"><div class="filters">'+[["all","All sectors"],...courses.map(c=>[c.id,c.name])].map(([k,v])=>'<button class="filter '+(atlasFilter===k?"active":"")+'" data-act="atlas-filter" data-id="'+k+'">'+esc(v)+'</button>').join("")+'</div><div class="small muted" style="margin-bottom:12px">'+filtered.length+' matching entries · Page '+(atlasPage+1)+' of '+pageCount+'</div><div class="equipment-grid">'+(visible.length?visible.map(x=>equipmentCard(x.e,x.c,false,x.lesson)).join(""):'<div class="panel empty">No matching equipment entries.</div>')+'</div>'+(pageCount>1?'<div class="actions pagination">'+btn("Previous page","atlas-prev","","secondary",atlasPage===0)+btn("Next page","atlas-next","","secondary",atlasPage+1>=pageCount)+'</div>':'')+'<div class="notice">Conceptual education about equipment families. Actual specifications, installation, service and regulatory procedures require qualified professionals and approved documentation.</div>',"library");
}
function norm(s){return s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}
function prepareEquip(){
 let x=equipChallenge[equipIndex];equipSelected=null;equipChecked=false;if(!x)return;
 const names=new Set([norm(x.e[0])]),role=norm(x.e[2]),funcWords=role.split(" ").filter(w=>w.length>5);
 const pool=shuffle(atlas.filter(y=>y.c.id===x.c.id&&y.id!==x.id)).concat(shuffle(atlas.filter(y=>y.c.id!==x.c.id)));
 let distractors=[];
 for(const y of pool){
  let n=norm(y.e[0]),f=norm(y.e[2]);if(names.has(n)||f===role||f.includes(role)||role.includes(f)||funcWords.filter(w=>f.includes(w)).length>1)continue;
  if(n.includes(norm(x.e[0]))||norm(x.e[0]).includes(n))continue;
  names.add(n);distractors.push({name:y.e[0],correct:false});if(distractors.length>=3)break;
 }
 equipChoices=shuffle([{name:x.e[0],correct:true},...distractors]);
}
function showEquipChallenge(){
 let x=equipChallenge[equipIndex];
 if(!x){let known=equipChallenge.filter(x=>state.equipment[x.id]?.correct>0).length;wrap('<div class="lesson-shell">'+title("Practice complete","Build familiarity with equipment categories through active recall.")+'<div class="panel"><div class="metric">'+known+'/'+equipChallenge.length+'</div><p class="muted" style="margin:10px 0 16px">Entries in this practice set recognized at least once.</p>'+btn("Back to atlas","equip-exit")+'</div></div>',"library");return;}
 wrap('<div class="lesson-shell">'+back("Equipment atlas","equip-exit")+'<div class="lesson-head"><span class="small muted">Equipment practice</span><span class="small muted">'+(equipIndex+1)+' of '+equipChallenge.length+'</span></div>'+meter(equipIndex,equipChallenge.length)+'<div class="panel lesson-panel"><div class="label">'+esc(x.c.name)+'</div><h1>Which equipment category matches this function?</h1><div class="reading"><h3>'+esc(x.e[2])+'</h3></div><div class="answers">'+equipChoices.map((o,i)=>'<button class="option '+(equipChecked?(o.correct?"correct":equipSelected===i?"incorrect":""):equipSelected===i?"selected":"")+'" data-act="equip-choice" data-id="'+i+'" '+(equipChecked?"disabled":"")+'><span class="letter">'+String.fromCharCode(65+i)+'</span>'+esc(o.name)+'</button>').join("")+'</div>'+(equipChecked?'<div class="feedback '+(equipChoices[equipSelected].correct?"":"wrong")+'" role="status"><strong>'+(equipChoices[equipSelected].correct?"Correct":"Review the equipment")+'</strong><p>'+esc(x.e[0])+': '+esc(x.e[2])+'</p></div>'+equipmentCard(x.e,x.c,true):"")+'<div class="actions">'+(equipChecked?btn(equipIndex+1===equipChallenge.length?"Finish practice":"Next item","equip-next"):btn("Check answer","equip-check","","primary",equipSelected===null))+'</div></div></div>',"library")
}
