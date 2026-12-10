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
const app=new Function("document","window","location","localStorage","fetch",read("assets/app.js").replace(/\ninit\(\);\s*$/,"\nreturn {init,refresh,loadBatch,sectionCount,clean,quizPass,setBatch:i=>skillBatch=i,setHandbookScope:i=>handbookScope=i,libraryQuery,libraryModeSet:m=>libraryMode=m,libraryParamsSet:p=>Object.assign(libraryParams,p),libraryParams,setMonth:i=>month=i,skillGroups,reviewWords,startReviewSession,reviewSessionStatus,setReview:(m,c,l,p)=>{reviewMonth=m;reviewCycle=c;reviewLimit=l;reviewPool=p},setReviewCalendar:m=>reviewCalendarMonth=m};"))(doc,win,loc,storage,fetch);
await app.init();
assert.ok(node("#main").innerHTML.includes("오늘의 학습"));
assert.ok(!calls.some(p=>p.includes("lessons-")));
for(const route of ["#roadmap","#review","#library","#progress","#skill-vocab"]){loc.hash=route;await app.refresh();assert.ok(node("#main").innerHTML.length>500&&!node("#main").innerHTML.includes("Chưa tải được nhóm bài"),route)}
assert.ok(!calls.some(p=>p.includes("lessons-")));
loc.hash="#day-002";await app.refresh();assert.ok(node("#main").innerHTML.includes("lesson-jump")&&node("#main").innerHTML.includes("data-section-check"));
assert.equal(calls.filter(p=>p.includes("lessons-")).length,1);
loc.hash="#day-005";await app.refresh();assert.equal(calls.filter(p=>p.includes("lessons-")).length,1);
loc.hash="#day-007";fail=true;await app.refresh();assert.ok(node("#main").innerHTML.includes("Thử lại"));
loc.hash="#home";await app.refresh();assert.ok(node("#main").innerHTML.includes("오늘의 학습"));
fail=false;loc.hash="#day-007";await app.refresh();assert.ok(node("#main").innerHTML.includes("lesson-jump"));
loc.hash="#day-060";await app.refresh();assert.ok(node("#main").innerHTML.includes("MONTHLY ASSESSMENT")&&node("#main").innerHTML.includes("section-progress-label"));
loc.hash="#skill-reading";await app.refresh();assert.ok(node("#main").innerHTML.includes("hb-reading-read-test")&&node("#main").innerHTML.includes("data-hb-scope"));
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
for(let i=0;i<=3;i++){app.setHandbookScope(i);for(const g of app.skillGroups){loc.hash="#skill-"+g.id;await app.refresh();inspectRoute(loc.hash+" scope "+i)}}app.setHandbookScope(0);
for(let i=1;i<=6;i++){app.setMonth(i);loc.hash="#roadmap";await app.refresh();const h=inspectRoute(loc.hash+" month "+i);assert.equal((h.match(/class="day cycle-tone-/g)||[]).length,30);assert.ok(!h.includes("skill-hub"));}
assert.throws(()=>B.restore({done:{},notes:{},scores:{1:{correct:1,total:10,pct:100}}},app.clean(),L));
assert.equal(B.restore({done:{},notes:{},scores:{1:{correct:2,total:3,pct:67}}},app.clean(),L).scores[1].pct,67);
console.log("Full coverage:",allDays.length,"lessons,",32,"handbook skill/scope routes, 6 roadmap months; threshold and backup guards passed.");

assert.equal(app.clean().rate,"auto");assert.equal(B.restore({done:{},scores:{},notes:{},rate:"auto",audioStandard:1},app.clean(),L).rate,"auto");assert.ok(audioControls>0);console.log("Rendered audio controls:",audioControls);

/* Month 03 final QA: assessment translation, listening labels, and portable progress. */
loc.hash="#day-090";await app.refresh();
const assessment90=allDays.find(d=>d.day===90);
assert.ok(assessment90?.assessment);
const assessmentHTML=node("#main").innerHTML;
assert.ok(assessmentHTML.includes("MONTHLY ASSESSMENT")&&assessmentHTML.includes("3개월 차 종합 평가"));
assert.equal((assessmentHTML.match(/class="assess-passage ko"/g)||[]).length,10);
assert.equal((assessmentHTML.match(/data-answer="90-assessment-writing-/g)||[]).length,6);
const reverseTask=assessment90.practice.find(t=>t.sourceKo&&t.answerLanguage==="vi");
assert.ok(reverseTask);
assert.ok(assessmentHTML.includes('lang="ko">'+reverseTask.sourceKo+'</p>'));
assert.ok(assessmentHTML.includes('lang="vi">'+reverseTask.answer+'</b>'));
assert.ok(assessmentHTML.includes('data-speak="'+reverseTask.sourceKo+'"'));
assert.ok(!assessmentHTML.includes('data-speak="'+reverseTask.answer+'"'));
assert.ok(assessmentHTML.includes('placeholder="Viết bản dịch tiếng Việt…"'));
assert.ok(assessmentHTML.includes('data-audio-skill="listening" data-audio-day="90"'));
assert.equal(app.quizPass(assessment90,{correct:23,total:30,version:1}),true);
assert.equal(app.quizPass(assessment90,{correct:22,total:30,version:1}),false);
loc.hash="#day-085";await app.refresh();
assert.ok(node("#main").innerHTML.includes('placeholder="Viết cả đoạn bằng tiếng Việt…"'));
const restored90=B.restore({done:{1:true,60:true,90:true},scores:{90:{correct:24,total:30,pct:80,version:1,groups:{listening:{correct:8,total:10},reading:{correct:8,total:10},language:{correct:8,total:10}}}},notes:{90:"giữ nguyên"},answers:{"90-assessment-writing-0":"한국어"},sectionChecks:{90:{objectives:true,quiz:true,practice:true,speaking:true,finish:true}},assessmentRubrics:{90:{writing:{0:2,1:2,2:1},speaking:{0:2,1:1,2:1}}},srs:{[idx.words[0].key]:L.grade(null,"good",1700000000000)},audioStandard:1,rate:"auto"},app.clean(),L);
assert.equal(restored90.done[90],true);
assert.equal(restored90.scores[90].pct,80);
assert.equal(restored90.notes[90],"giữ nguyên");
assert.equal(restored90.answers["90-assessment-writing-0"],"한국어");
assert.equal(restored90.assessmentRubrics[90].writing[0],2);
assert.ok(L.valid(restored90.srs[idx.words[0].key]));
for(const b of idx.batches){assert.equal(calls.filter(p=>p===b.path).length,b.path==="data/lessons-007-012.json"?2:1,b.path+" fetch count")}
console.log("Month 03 final QA: reverse translation, listening labels, Day 090 backup, cache reuse passed.");

/* Phase 4.6 — Month 04 regression */
loc.hash="#day-120";await app.refresh();const a120=allDays.find(d=>d.day===120),h120=inspectRoute(loc.hash);
assert.ok(a120?.assessment&&a120.quiz.length===30);
assert.equal((h120.match(/class="assess-passage ko"/g)||[]).length,10);
assert.equal((h120.match(/data-answer="120-assessment-writing-/g)||[]).length,6);
assert.ok(h120.includes('data-audio-skill="listening" data-audio-day="120"'));
const rev120=a120.practice.find(t=>t.sourceKo&&t.answerLanguage==="vi");assert.ok(rev120&&h120.includes('lang="ko">'+rev120.sourceKo+'</p>')&&!h120.includes('data-speak="'+rev120.answer+'"'));
assert.equal(app.quizPass(a120,{correct:23,total:30,version:a120.quizVersion||1}),true);
assert.equal(app.quizPass(a120,{correct:22,total:30,version:a120.quizVersion||1}),false);
assert.equal(app.quizPass(a120,{correct:30,total:30,version:1}),false);
loc.hash="#day-119";await app.refresh();assert.ok(node("#main").innerHTML.includes('placeholder="Viết cả đoạn bằng tiếng Việt…"'));
console.log("Month 04 assessment, translation and quiz-version regression: passed.");

/* Phase 5.6 — Month 05 release regression */
assert.ok(idx.days.length>=150);assert.ok(idx.batches.length>=25);assert.ok(idx.words.length>=1937);assert.ok(idx.days.every((d,i)=>d.day===i+1));
for(const n of [126,132,143,148,150]){const d=allDays.find(x=>x.day===n);assert.equal(d.quizVersion,2);assert.equal(app.quizPass(d,{correct:d.quiz.length,total:d.quiz.length,version:1}),false);assert.equal(app.quizPass(d,{correct:Math.ceil(d.quiz.length*.75),total:d.quiz.length,version:2}),true);}
loc.hash='#day-150';await app.refresh();const d150=allDays.find(x=>x.day===150),h150=inspectRoute(loc.hash);assert.equal((h150.match(/class="assess-passage ko"/g)||[]).length,10);assert.equal((h150.match(/data-answer="150-assessment-writing-/g)||[]).length,6);assert.ok(h150.includes('data-audio-skill="listening" data-audio-day="150"'));assert.ok(d150.listening.every(x=>x.vi&&x.vi!=='Đối chiếu nội dung nghe với câu hỏi và lời giải.'));assert.equal(app.quizPass(d150,{correct:23,total:30,version:2}),true);assert.equal(app.quizPass(d150,{correct:22,total:30,version:2}),false);
loc.hash='#home';await app.refresh();assert.ok(node('#main').innerHTML.includes('Đã có '+idx.days.length+'/180 ngày học'));
loc.hash='#roadmap';app.setMonth(5);await app.refresh();assert.ok(node('#main').innerHTML.includes('30 bài đã phát hành'));app.setMonth(6);await app.refresh();assert.ok(node('#main').innerHTML.includes('MONTH 06 · '+Math.max(0,Math.min(30,idx.days.length-150))+'/30 bài đã phát hành'));
console.log('Month 05 release regression: assessment, quiz version, dynamic publication status.');

/* Month 06 — verify every newly published day and reasoning content. */
for(const d of allDays.filter(d=>d.day>=151&&d.day<=156)){assert.equal(d.reading.lines.length,6);assert.ok(d.reading.questions.length>=5);assert.ok(d.listening.length>=6);assert.ok(d.practice.some(t=>t.multiline));loc.hash='#day-'+d.day;await app.refresh();inspectRoute(loc.hash);}
console.log('Month 06 first batch, inference and practice regression: passed.');

/* Month 06 — Phase 6.3 data chart and fictional training material */
if(idx.days.length>=168){const d164=allDays.find(x=>x.day===164);const g=d164.charts.find(x=>x.kind==='percentBars');assert.deepEqual(g.series,['2025','2026']);assert.ok(g.series.every((_,j)=>g.rows.reduce((n,r)=>n+r.values[j],0)===100));loc.hash='#day-164';await app.refresh();const chart164=inspectRoute(loc.hash);assert.ok(chart164.includes('lesson-data-chart'));assert.ok(chart164.includes('10%포인트'));assert.ok(chart164.includes('Dữ liệu giả định'));for(const d of allDays.filter(x=>x.day>=163&&x.day<=168)){assert.equal(d.reading.lines.length,6);assert.equal(d.listening.length,6);assert.ok(d.practice.some(x=>x.multiline));}console.log('Phase 6.3 chart totals, rendering and writing practice passed.');}

/* Phase 6.4 — argumentation and TOPIK II PBT 54 practice */
if(idx.days.length>=174){for(const d of allDays.filter(x=>x.day>=169&&x.day<=174)){assert.equal(d.reading.lines.length,6);assert.equal(d.listening.length,6);assert.ok(d.practice.some(t=>t.multiline));}const d174=allDays.find(x=>x.day===174);assert.ok(d174.practice.some(t=>t.prompt.includes('54번')&&t.note.includes('26đ')));console.log('Phase 6.4 argumentation and essay task passed.');}

if(idx.days.length>=174){const t=allDays.find(x=>x.day===174).practice.find(x=>x.prompt.includes('54번'));const count=[...t.answer.replace(/\n/g,'')].length;assert.ok(count>=600&&count<=700);console.log('TOPIK II Q54 model length:',count);}

/* Phase 6.5 — complete 180-day roadmap and final assessment */
if(idx.days.length>=180){assert.equal(idx.days.length,180);assert.equal(idx.batches.length,30);const d179=allDays.find(x=>x.day===179),d180=allDays.find(x=>x.day===180);for(const n of [51,52,53,54])assert.ok(d179.practice.some(t=>t.prompt.includes(n+'번')));for(const [n,lo,hi] of [[53,200,300],[54,600,700]]){const t=d179.practice.find(x=>x.prompt.includes(n+'번'));const size=[...t.answer.replace(/\n/g,'')].length;assert.ok(size>=lo&&size<=hi);}assert.equal(d180.quiz.length,30);for(const k of ['listening','reading','language'])assert.equal(d180.quiz.filter(q=>q.group===k).length,10);loc.hash='#day-180';await app.refresh();const h=inspectRoute(loc.hash);assert.ok(h.includes('FINAL ASSESSMENT')&&h.includes('Cuối lộ trình'));assert.equal((h.match(/class="assess-passage ko"/g)||[]).length,10);assert.equal((h.match(/data-answer="180-assessment-writing-/g)||[]).length,6);assert.equal(app.quizPass(d180,{correct:23,total:30,version:1}),true);assert.equal(app.quizPass(d180,{correct:22,total:30,version:1}),false);console.log('Phase 6.5 full roadmap and final assessment regression passed.');}

/* Final release: writing length and course assessment history */
loc.hash='#day-174';await app.refresh();let finalH=inspectRoute(loc.hash);assert.ok(finalH.includes('data-writing-min="600"')&&finalH.includes('data-writing-max="700"')&&finalH.includes('paragraph-model'));
loc.hash='#day-179';await app.refresh();finalH=inspectRoute(loc.hash);assert.ok(finalH.includes('data-writing-min="200"')&&finalH.includes('data-writing-max="300"')&&finalH.includes('data-writing-min="600"'));
loc.hash='#progress';await app.refresh();finalH=inspectRoute(loc.hash);assert.ok(finalH.includes('평가 기록')&&finalH.includes('assessment-history')&&finalH.includes('Day 180'));
assert.equal(idx.days.length,180);assert.equal(idx.words.length,2157);assert.equal(new Set(idx.words.map(w=>w.key)).size,idx.words.length);
console.log('Final release: TOPIK writing counter, assessment history and full index passed.');


/* Phase 6.8 independent handbook regression, all 8 skills and all scope modes. */
const hb=JSON.parse(read("data/review-handbook.json"));
loc.hash='#review';await app.refresh();let rv=inspectRoute(loc.hash);
assert.ok(rv.includes('review-hero')&&rv.includes('skill-hub')&&rv.includes('hb-quick'));
assert.ok(!rv.includes('id="review-flash"')&&!rv.includes('id="audio-status"'));
assert.ok(rv.indexOf('skill-hub')<rv.indexOf('id="review-calendar"')&&rv.indexOf('id="review-calendar"')<rv.indexOf('hb-quick'));
assert.equal((rv.match(/class="review-day /g)||[]).length,5);
assert.equal((rv.match(/class="skill-card /g)||[]).length,8);
app.setReviewCalendar(6);await app.refresh();rv=inspectRoute(loc.hash);assert.ok(rv.includes('DAY 180')&&!rv.includes('DAY 030'));
const prevFetch=calls.filter(p=>p.includes('lessons-')).length;
for(const n of [0,1,2,3]){app.setHandbookScope(n);for(const g of app.skillGroups){loc.hash='#skill-'+g.id;await app.refresh();rv=inspectRoute(loc.hash);assert.equal((rv.match(/class="panel skill-part hb-section"/g)||[]).length,hb.skills[g.id].length);assert.ok(rv.includes('hb-toc')&&rv.includes('data-hb-scope')&&!rv.includes('id="skill-batch"'));assert.equal(rv.includes('id="review-flash"'),g.id==='vocab');if(g.id==='vocab')assert.ok(rv.indexOf('hb-content')<rv.indexOf('id="review-flash"'));}}
assert.equal(calls.filter(p=>p.includes('lessons-')).length,prevFetch);
assert.equal(calls.filter(p=>p==='data/review-handbook.json').length,1);
app.setHandbookScope(0);loc.hash='#skill-grammar';await app.refresh();rv=inspectRoute(loc.hash);assert.ok(rv.includes('원인과 결과')&&rv.includes('느라고')&&rv.includes('150 bài có mô tả ngữ pháp'));
loc.hash='#skill-writing';await app.refresh();rv=inspectRoute(loc.hash);assert.ok(rv.includes('data-writing-min="600"')&&rv.includes('data-writing-max="700"'));
loc.hash='#skill-speaking';await app.refresh();rv=inspectRoute(loc.hash);assert.ok(rv.includes('record-start')&&rv.includes('Tôi đóng vai'));
loc.hash='#skill-listening';await app.refresh();rv=inspectRoute(loc.hash);assert.ok(rv.includes('data-speak')&&rv.includes('data-skill-choice'));
loc.hash='#skill-vocab';app.setReview(6,5,10,'all');await app.refresh();const scoped=app.reviewWords('all');assert.ok(scoped.length>=10&&scoped.every(w=>w.days.some(d=>d>=175&&d<=180)));assert.ok(app.reviewSessionStatus().includes('0/10'));
assert.equal(JSON.parse(saved).notes[1],'keep');assert.equal(JSON.parse(saved).done[1],true);
console.log('Phase 6.8: all skill scopes, independent handbook load, SRS, TOPIK counters, preserved progress passed.');

/* Phase 6.9: nested recap-first layers; compact Library lookup. */
app.setHandbookScope(0);
for(const g of app.skillGroups){loc.hash='#skill-'+g.id;await app.refresh();const h=inspectRoute(loc.hash);assert.equal((h.match(/class="panel skill-part hb-section"[^>]* open>/g)||[]).length,hb.skills[g.id].length,g.id);assert.equal((h.match(/class="hb-recap"/g)||[]).length,hb.skills[g.id].length,g.id);assert.ok(h.includes('class="hb-layer hb-layer-deep"')&&h.includes('class="hb-layer hb-layer-practice"'));assert.ok(!/class="hb-layer hb-layer-(?:deep|practice)"[^>]*\bopen\b/.test(h));}
loc.hash='#library';await app.refresh();let lib=inspectRoute(loc.hash);assert.ok(lib.includes('lib-hero')&&lib.includes('lib-reference')&&lib.includes('lib-pages-top'));assert.ok(!lib.includes('Kiến thức · Hangul & phát âm'));let result=node('#library-results').innerHTML;assert.equal((result.match(/class="lib-entry"/g)||[]).length,24);assert.equal((result.match(/class="lib-detail"/g)||[]).length,24);assert.ok(!/class="lib-detail"[^>]*\bopen\b/.test(result));assert.ok(result.includes('data-weak')&&result.includes('data-srs')&&result.includes('data-speak'));
const blank={q:"",month:"",topic:"",pos:"",status:"",sort:"course",size:24};assert.equal(app.libraryQuery(idx.words,blank).length,2157);
let found=app.libraryQuery(idx.words,{...blank,q:'cay'});assert.ok(found.some(w=>w.ko==='나무'));
found=app.libraryQuery(idx.words,{...blank,q:'나무'});assert.equal(found[0].ko,'나무');
found=app.libraryQuery(idx.words,{...blank,month:"6",topic:"6-5"});assert.ok(found.length>0&&found.every(w=>w.days.some(d=>d>=175&&d<=180)));
assert.equal(app.libraryQuery(idx.words,{...blank,month:"1",topic:"6-5"}).length,0);
app.libraryModeSet("cards");app.libraryParamsSet({q:"나무",size:12});await app.refresh();lib=inspectRoute(loc.hash);assert.ok(lib.includes('lib-results lib-cards'));assert.ok(node('#library-results').innerHTML.includes('나무'));assert.ok(JSON.parse(saved).notes[1]==='keep');
console.log('Phase 6.9: 8 recap-first skills, collapsed layers, list/cards, search, scoped filters and Library details passed.');

/* Home positioning: realistic outcome, at end of Home, no contradictory target in header. */
loc.hash='#home';await app.refresh();const position=inspectRoute(loc.hash);assert.ok(position.includes('home-positioning')&&position.includes('From Zero to Intermediate')&&position.includes('A2–B1')&&position.includes('TOPIK 3'));assert.ok(position.indexOf('home-positioning')>position.indexOf('home-footnote'));assert.ok(position.endsWith('</section>'));assert.ok(!position.includes('hướng tới TOPIK cấp 4')&&!position.includes('TOPIK cấp 4 là mục tiêu hướng tới'));loc.hash='#roadmap';await app.refresh();const rp=inspectRoute(loc.hash);assert.ok(rp.includes('Hướng tới TOPIK 3')&&!rp.includes('Hướng tới TOPIK 4')&&!rp.includes('home-positioning'));console.log('Home positioning and consistent TOPIK target passed.');
