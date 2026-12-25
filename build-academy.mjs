import fs from 'node:fs';
const path=new URL('../content/',import.meta.url);
const schools=JSON.parse(fs.readFileSync(new URL('schools.json',path),'utf8'));
const levels=['Fundamentals','Materials','Manufacturing','Equipment','Systems engineering','Construction','Operations','Maintenance','Economics','Reliability and resilience','Industry management','Advanced engineering'];
const merges={foundations:[0,2,4,11,14],electricity:[0],oil:[0],water:[0],maritime:[],rail:[0],telecom:[],data:[0,5],ot:[0],manufacturing:[0],health:[0,5],risk:[]};
let total=0,lessons=0;
for(const s of schools) {
 const units=fs.readFileSync(new URL(s.id+'.txt',path),'utf8').trim().split('\n').map((line,i)=>{
   let [level,title,text,prompt,answer,...rest]=line.split('|');
   if(!title||!text||!prompt||!answer||rest.length)throw Error(s.id+' invalid lesson '+i);
   level=Number(level); if(!Number.isInteger(level)||level<1||level>12)throw Error('Invalid level');
   return {id:s.id+'-l'+(i+1),level,title,text,prompt,answer};
 });
 s.modules=[];
 for(let i=0;i<units.length;i++){
   const u=units[i];let group=[u];if(merges[s.id].includes(i)){let next=units[++i];if(next.level!==u.level)throw Error('Cross-level merge: '+s.id+' '+i);group.push(next);}
   s.modules.push({id:s.id+'-m'+(s.modules.length+1),level:u.level,title:group.length>1?group.map(x=>x.title).join(' · '):u.title,lessons:group});
 }
 if(s.modules.length!==s.count)throw Error(s.id+' expected '+s.count+' got '+s.modules.length);
 if(new Set(s.modules.map(x=>x.level)).size!==12)throw Error('Missing level '+s.id);
 total+=s.modules.length;lessons+=units.length;
}
fs.writeFileSync(new URL('../dist/academy-data.js',import.meta.url),'// Authored instructional modules; built from content/*.txt.\nwindow.SCHOOLS='+JSON.stringify(schools,null,1)+';\nwindow.LEVELS10='+JSON.stringify(levels)+';\n');
console.log(total+' modules; '+lessons+' authored lessons; '+schools.length+' schools');
