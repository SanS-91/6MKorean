// Node 18+. Mock-DOM regression tests: not a real browser or network benchmark.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import '../assets/learning.js';
import '../assets/audio.js';
import '../assets/backup.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const L=globalThis.KoreanLearningEngine,B=globalThis.KoreanBackup;
const nodes=new Map();
function node(sel){if(!nodes.has(sel))nodes.set(sel,{innerHTML:"",textContent:"",value:"",checked:false,style:{setProperty(){}},classList:{toggle(){},remove(){}},addEventListener(){},setAttribute(){},querySelector(){return node(sel+"-sub")},querySelectorAll(){return []},focus(){},scrollIntoView(){},remove(){}});return nodes.get(sel)}
const doc={querySelector:node,documentElement:node("root"),querySelectorAll:()=>[],title:""};
const win={addEventListener(){},scrollTo(){},speechSynthesis:{getVoices:()=>[],addEventListener(){},cancel(){}}};
const loc={hash:"#home"};
let saved=JSON.stringify({done:{1:true},notes:{1:"keep"},scores:{1:{correct:9,total:10,pct:90}},weak:{배:true}});
const storage={getItem:()=>saved,setItem:(k,v)=>{saved=v}};
let calls=[],fail=false;
const fetch=async p=>{p=p.split("?")[0];calls.push(p);if(fail&&p==="data/lessons-007-012.json")return {ok:false,status:503};try{const j=JSON.parse(read(p));return {ok:true,json:async()=>j}}catch{return {ok:false,status:404}}};
const app=new Function("document","window","location","localStorage","fetch",read("assets/app.js").replace(/\ninit\(\);\s*$/,"\nreturn {init,refresh,loadBatch,sectionCount,clean};"))(doc,win,loc,storage,fetch);
await app.init();
assert.ok(node("#main").innerHTML.includes("오늘의 학습"));
assert.ok(!calls.some(p=>p.includes("lessons-")));
for(const route of ["#roadmap","#review","#library","#progress","#skill-vocab","#skill-topics"]){loc.hash=route;await app.refresh();assert.ok(node("#main").innerHTML.length>500&&!node("#main").innerHTML.includes("Chưa tải được nhóm bài"),route)}
assert.ok(!calls.some(p=>p.includes("lessons-")));
loc.hash="#day-002";await app.refresh();assert.ok(node("#main").innerHTML.includes("lesson-jump")&&node("#main").innerHTML.includes("data-section-check"));
assert.equal(calls.filter(p=>p.includes("lessons-")).length,1);
loc.hash="#day-005";await app.refresh();assert.equal(calls.filter(p=>p.includes("lessons-")).length,1);
loc.hash="#day-007";fail=true;await app.refresh();assert.ok(node("#main").innerHTML.includes("Thử lại"));
loc.hash="#home";await app.refresh();assert.ok(node("#main").innerHTML.includes("오늘의 학습"));
fail=false;loc.hash="#day-007";await app.refresh();assert.ok(node("#main").innerHTML.includes("lesson-jump"));
loc.hash="#day-060";await app.refresh();assert.ok(node("#main").innerHTML.includes("MONTHLY ASSESSMENT")&&node("#main").innerHTML.includes("section-progress-label"));
loc.hash="#skill-reading";await app.refresh();assert.ok(node("#main").innerHTML.includes("skill-batch")&&node("#main").innerHTML.includes("skill-reading-0"));
assert.equal(JSON.parse(saved).notes[1],"keep");
const p=B.restore(JSON.parse(saved),app.clean(),L);assert.ok(p.notes[1]==="keep"&&p.done[1]&&p.srs);
assert.throws(()=>B.restore({done:{1:"yes"},scores:{},notes:{}},app.clean(),L));
assert.throws(()=>B.restore(JSON.parse('{"done":{},"scores":{},"notes":{"__proto__":"bad"}}'),app.clean(),L));
console.log("UI/data loading: 21 checks passed.");
