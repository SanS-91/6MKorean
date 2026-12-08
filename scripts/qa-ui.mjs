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
const app=new Function("document","window","location","localStorage","fetch",read("assets/app.js").replace(/\ninit\(\);\s*$/,"\nreturn {init,refresh,loadBatch,sectionCount,clean,quizPass,setBatch:i=>skillBatch=i,setMonth:i=>month=i,skillGroups};"))(doc,win,loc,storage,fetch);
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

loc.hash="#home";await app.refresh();
assert.ok(node("#main").innerHTML.includes("home-paths"));
assert.ok(!node("#main").innerHTML.includes("daygrid"));
assert.ok(!node("#main").innerHTML.includes("skill-hub"));
loc.hash="#roadmap";await app.refresh();
assert.ok(node("#main").innerHTML.includes("daygrid"));
assert.ok(!node("#main").innerHTML.includes("skill-hub"));
loc.hash="#review";await app.refresh();
assert.ok(node("#main").innerHTML.includes("skill-hub"));
loc.hash="#day-010";await app.refresh();
assert.ok(node("#main").innerHTML.includes("Thử giọng A"));
assert.ok(node("#main").innerHTML.includes("Thử giọng B"));
assert.ok(node("#main").innerHTML.includes("role-A")&&node("#main").innerHTML.includes("role-B"));
console.log('Home/Roadmap/Review separation and Day 010 role controls: passed.');

loc.hash="#home";await app.refresh();const home=node("#main").innerHTML;
assert.ok(home.includes('class="hero"'));
assert.equal((home.match(/class="home-month"/g)||[]).length,6);
assert.equal((home.match(/data-home-month="/g)||[]).length,6);
assert.ok(home.includes("270h")&&home.includes("150")&&home.includes("24"));
assert.ok(home.includes("한국어 기초")&&home.includes("한국어 종합 실력"));
assert.ok(!home.includes("daygrid")&&!home.includes("skill-hub"));
loc.hash="#roadmap";await app.refresh();const roadmap=node("#main").innerHTML;
assert.ok(roadmap.includes('class="stats roadmap-stats"')&&roadmap.includes('class="monthhead roadmap-monthhead"'));
assert.equal((roadmap.match(/class="day cycle-tone-/g)||[]).length,30);
assert.equal((roadmap.match(/class="monthtab"/g)||[]).length,6);
assert.ok(!roadmap.includes("skill-hub"));
console.log("Expanded Home and restored Roadmap: passed.");

assert.ok(roadmap.includes('class="roadmap-hero"')&&roadmap.includes('class="roadmap-ring"'));
assert.equal((roadmap.match(/class="roadmap-mini-step"/g)||[]).length,6);
assert.equal((roadmap.match(/class="roadmap-stat-icon"/g)||[]).length,4);
assert.ok(roadmap.includes('class="roadmap-month-themes"')&&roadmap.includes('30 bài đã phát hành'));
loc.hash="#home";await app.refresh();assert.ok(!node("#main").innerHTML.includes('class="roadmap-hero"'));
console.log("Roadmap header refresh: passed.");

const idx=JSON.parse(read("data/published-index.json"));
const allDays=idx.batches.flatMap(b=>JSON.parse(read(b.path)).lessons);
let audioControls=0;
function inspectRoute(label){const h=node("#main").innerHTML;assert.ok(h.length>500&&!h.includes("Chưa tải được nhóm bài")&&!h.includes("Bài học chưa phát hành"),label);const ids=[...h.matchAll(/\sid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length,label+" duplicate HTML IDs");for(const match of h.matchAll(/data-(?:speak|sequence)="([^"]*)"/g)){assert.ok(match[1].length>0,label+" empty audio control");audioControls++;}return h}
for(const d of allDays){loc.hash="#day-"+String(d.day).padStart(3,"0");await app.refresh();const h=inspectRoute(loc.hash);assert.ok(h.includes('id="quizform"')&&h.includes('id="section-progress-label"'));assert.equal(app.quizPass(d,{correct:Math.ceil(d.quiz.length*.75),total:d.quiz.length,version:d.quizVersion||1}),true);assert.equal(app.quizPass(d,{correct:Math.ceil(d.quiz.length*.75)-1,total:d.quiz.length,version:d.quizVersion||1,pct:100}),false);assert.equal(app.quizPass(d,{correct:d.quiz.length,total:d.quiz.length+1,version:d.quizVersion||1}),false);assert.equal(app.quizPass(d,{correct:d.quiz.length,total:d.quiz.length,version:(d.quizVersion||1)+1}),false);}
for(let i=0;i<idx.batches.length;i++){app.setBatch(i);for(const g of app.skillGroups.filter(g=>!["vocab","topics"].includes(g.id))){loc.hash="#skill-"+g.id;await app.refresh();inspectRoute(loc.hash+" batch "+i)}}
for(let i=1;i<=6;i++){app.setMonth(i);loc.hash="#roadmap";await app.refresh();const h=inspectRoute(loc.hash+" month "+i);assert.equal((h.match(/class="day cycle-tone-/g)||[]).length,30);assert.ok(!h.includes("skill-hub"));}
assert.throws(()=>B.restore({done:{},notes:{},scores:{1:{correct:1,total:10,pct:100}}},app.clean(),L));
assert.equal(B.restore({done:{},notes:{},scores:{1:{correct:2,total:3,pct:67}}},app.clean(),L).scores[1].pct,67);
console.log("Full coverage:",allDays.length,"lessons,",idx.batches.length*6,"batch-specific skill routes, 6 roadmap months; threshold and backup guards passed.");

assert.equal(app.clean().rate,"auto");assert.equal(B.restore({done:{},scores:{},notes:{},rate:"auto",audioStandard:1},app.clean(),L).rate,"auto");assert.ok(audioControls>0);console.log("Rendered audio controls:",audioControls);
