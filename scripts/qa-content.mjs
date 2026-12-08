// Node.js 18+, no dependencies. Static content QA, not language certification.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const c=read('data/curriculum.json');
const ds=fs.readdirSync(path.join(root,'data')).filter(p=>/^lessons-\d{3}-\d{3}\.json$/.test(p)).sort().flatMap(p=>read('data/'+p).lessons).sort((a,b)=>a.day-b.day);
const errors=[],warnings=[],totals={vocab:0,examples:0,listening:0,practice:0,quiz:0},counts={days:ds.length,metadata:0,assessment:0};
const check=(ok,msg)=>{if(!ok)errors.push(msg)};
const norm=s=>String(s??"").normalize("NFC").replace(/[^\p{L}\p{N}]/gu,"").toLowerCase();
const meta=(m,l)=>{check(m&&["reading","guide","pos","form","change"].every(k=>typeof m[k]==="string"&&m[k].trim()),l+" missing annotation");if(m?.guide)check(!/[^\x00-\x7F→·~–—]/u.test(m.guide),l+" non-Latin guide");counts.metadata++};
check(c.days?.length===180,"Expected 180 roadmap days");
for(const [i,d] of c.days.entries())check(d.day===i+1&&d.id==="day-"+String(i+1).padStart(3,"0")&&d.month===Math.ceil((i+1)/30)&&d.minutes===90&&d.koTitle,"Invalid roadmap day "+(i+1));
check(ds.length>0&&ds.length<=180,"Published day count invalid");
for(const [i,d] of ds.entries()){
const l="Day "+d.day,cm=c.days[d.day-1];check(d.day===i+1,l+" duplicate or missing day");check(cm&&cm.koTitle===d.koTitle,l+" title mismatch");check(d.studyPlan?.reduce((s,x)=>s+x.minutes,0)===90,l+" study plan != 90");
for(const k of Object.keys(totals)){check(Array.isArray(d[k]),l+" missing "+k);totals[k]+=(d[k]||[]).length;}
for(const k of ["vocab","examples","dialogueMeta"])for(const [j,m] of (d[k]||[]).entries())meta(m,l+" "+k+" "+(j+1));
for(const [j,m] of (d.reading?.lines||[]).entries())meta(m,l+" reading "+(j+1));
for(const k of ["listening","practice"])for(const [j,t] of (d[k]||[]).entries())meta(t.meta,l+" "+k+" "+(j+1));
check((d.dialogue||[]).length===(d.dialogueMeta||[]).length,l+" dialogue annotation count");
for(const [j,q] of (d.quiz||[]).entries()){check(q.prompt?.trim()&&Array.isArray(q.options)&&q.options.length>=2&&Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length&&q.explanation?.trim(),l+" quiz "+(j+1)+" malformed");if(Array.isArray(q.options))check(new Set(q.options.map(x=>String(x).normalize("NFC").trim())).size===q.options.length,l+" quiz "+(j+1)+" duplicate options");}
if(d.assessment){counts.assessment++;check(d.quiz.length===30&&["listening","reading","language"].every(g=>d.quiz.filter(q=>q.group===g).length===10),l+" assessment group counts");check(d.practice.length===6&&d.assessment.speakingTasks?.length===3,l+" assessment output counts");check(d.assessment.objectiveMinutes+d.assessment.writingMinutes+d.assessment.speakingMinutes+d.assessment.reviewMinutes===90,l+" assessment timing");}
const examples=new Set((d.examples||[]).map(x=>norm(x.ko)));
const groups={listening:(d.listening||[]).map(x=>x.ko),practice:(d.practice||[]).map(x=>x.sourceKo||x.answer),dialogue:(d.dialogue||[]).map(x=>x[1]),reading:(d.reading?.lines||[]).map(x=>x.ko)};
if(cm?.type==="lesson"&&d.day>6)for(const [k,a] of Object.entries(groups)){const n=a.filter(x=>examples.has(norm(x))).length;if(a.length&&n/a.length>.2)warnings.push(l+" "+k+" exact example reuse "+n+"/"+a.length);}
}
console.log(JSON.stringify({errors,warnings,totals,counts},null,2));
if(errors.length)process.exitCode=1;
