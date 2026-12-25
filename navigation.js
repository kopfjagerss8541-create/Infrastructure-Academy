/* Session-only screen history. Learning records remain in the existing storage layer. */
const academyNavigation={items:[],index:-1,restoring:false,max:100};
function academyScreenState(){
 return {view,courseId,lessonIndex,stage,selected,checked,answers:[...answers],reflect,reviewQueue:[...reviewQueue],reviewIndex,flipped,filter,query,scenarioId,scenarioStep,scenarioSelected,scenarioChecked,scenarioOptions:[...scenarioOptions],scenarioNote,atlasQuery,atlasFilter,atlasPage,libraryMode,equipChallenge:[...equipChallenge],equipIndex,equipChoices:[...equipChoices],equipSelected,equipChecked,deepQ,deepCorrect,pChapter,pSection,pQuestion,pSelected,pChecked,pPlaying,deepInputs:JSON.parse(JSON.stringify(deepInputs)),scroll:window.scrollY||0};
}
function academyPageKey(s){
 switch(s.view){
 case"professional-lesson":return [s.view,s.pChapter,s.pSection,s.pQuestion].join(":");
 case"course":return s.view+":"+s.courseId;
 case"lesson":return [s.view,s.courseId,s.lessonIndex,s.stage,s.stage===1?s.deepQ:""].join(":");
 case"atlas":return [s.view,s.atlasFilter,s.atlasPage].join(":");
 case"equipchallenge":return [s.view,s.equipChallenge.map(x=>x.id).join(","),s.equipIndex].join(":");
 case"review":return [s.view,s.reviewQueue.map(x=>x.id).join(","),s.reviewIndex].join(":");
 case"scenario":return [s.view,s.scenarioId,s.scenarioStep].join(":");
 default:return s.view;
 }
}
function academyRemember(){
 if(academyNavigation.restoring||academyNavigation.index<0)return;
 const s=academyScreenState(),f=academyNavigation.items[academyNavigation.index];
 if(f.key===academyPageKey(s))f.screen=s;
}
function academyVisit(){
 const h=academyNavigation,s=academyScreenState(),k=academyPageKey(s);
 if(h.restoring)return;
 if(h.index>=0&&h.items[h.index].key===k){h.items[h.index].screen=s;return;}
 h.items.splice(h.index+1);
 h.items.push({key:k,screen:s});
 if(h.items.length>h.max)h.items.shift();
 h.index=h.items.length-1;
}
function academyNavMarkup(){
 const h=academyNavigation,back=h.index>0,forward=h.index<h.items.length-1;
 return '<div class="screen-history" aria-label="Page history"><div class="screen-history-inner"><button type="button" data-act="history-back" '+(!back?'disabled':'')+' aria-label="Back to previous page">Back</button><button type="button" data-act="history-forward" '+(!forward?'disabled':'')+' aria-label="Forward to next visited page">Forward</button><button type="button" class="app-update-trigger" data-act="update-app" aria-label="Check for app updates">Update</button></div></div>';
}
function academyMove(delta){
 const h=academyNavigation,n=h.index+delta;
 if(n<0||n>=h.items.length)return false;
 academyRemember();h.index=n;h.restoring=true;
 const s=h.items[n].screen;
 ({view,courseId,lessonIndex,stage,selected,checked,answers,reflect,reviewQueue,reviewIndex,flipped,filter,query,scenarioId,scenarioStep,scenarioSelected,scenarioChecked,scenarioOptions,scenarioNote,atlasQuery,atlasFilter,atlasPage,libraryMode,equipChallenge,equipIndex,equipChoices,equipSelected,equipChecked,deepQ,deepCorrect,pChapter,pSection,pQuestion,pSelected,pChecked,pPlaying,deepInputs}=s);
 answers=[...answers];scenarioOptions=[...scenarioOptions];reviewQueue=[...reviewQueue];equipChallenge=[...equipChallenge];equipChoices=[...equipChoices];deepInputs=JSON.parse(JSON.stringify(deepInputs));
 // Reflect the latest saved writing rather than overwriting it with an earlier screen snapshot.
 if(view==="lesson"){
  reflect=state.notes[courseId+":"+lessonIndex]??reflect;
  if(state.last?.c!==courseId||state.last?.i!==lessonIndex){state.last={c:courseId,i:lessonIndex};save();}
 }
 try{render();window.scrollTo(0,s.scroll||0)}finally{h.restoring=false}
 return true;
}
function academyLessonLinks(){
 if(view!=="lesson"||stage!==0)return "";
 let c=byId[courseId],order=pathOrder(c),p=order.indexOf(lessonIndex);
 return '<div class="lesson-page-links" aria-label="Browse lessons">'+
 btn("Previous lesson","start",p>0?c.id+":"+order[p-1]:"","secondary",p<=0)+
 btn("Next lesson","start",p+1<order.length?c.id+":"+order[p+1]:"","secondary",p+1>=order.length)+'</div>';
}
