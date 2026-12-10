import assert from 'node:assert/strict';
import '../assets/learning.js';
const L=globalThis.KoreanLearningEngine, now=Date.UTC(2026,0,1), day=L.DAY;
const v=(ko,vi,pos='Danh từ')=>({ko,vi,pos});
const lessons=[{day:2,vocab:[v('배','Lê / bụng / thuyền'),v('밤','Đêm / hạt dẻ'),v('치마','Váy')]},{day:49,vocab:[v('배','Bụng'),v('치마','Chân váy'),v('열','Sốt / nhiệt'),v('열','Mười','Số từ thuần Hàn'),v('보다','Xem / nhìn','Động từ'),v('보다','Hơn / so với','Trợ từ')]}];
const ws=L.build(lessons);
assert.equal(ws.filter(w=>w.ko==='배').length,3);
assert.deepEqual(ws.find(w=>w.ko==='배'&&w.vi==='Bụng').days,[2,49]);
assert.equal(ws.filter(w=>w.ko==='밤').length,2);
assert.equal(ws.filter(w=>w.ko==='치마').length,1);
assert.equal(ws.filter(w=>w.ko==='열').length,2);
assert.equal(ws.filter(w=>w.ko==='보다').length,2);
let r=null,t=now;
for(const n of [1,3,7,14,30,30]){r=L.grade(r,'good',t);assert.equal(r.due,t+n*day);t=r.due;}
r=L.grade(r,'again',t);assert.equal(r.due,t+600000);assert.equal(r.step,-1);assert.equal(r.lapses,1);
assert.equal(L.grade(null,'hard',now).due,now+day);assert.equal(L.grade(null,'easy',now).due,now+3*day);
const s={done:{2:true},scores:{2:{pct:90}},notes:{2:'keep'},weak:{'배':true}};
assert.equal(L.migrate(s,ws,now),true);assert.equal(Object.keys(s.weak).length,3);
assert.equal(L.pool(ws,s,'due',now).length,6);assert.equal(s.notes[2],'keep');assert.equal(s.scores[2].pct,90);
assert.equal(L.migrate(s,ws,now+day),false);
const w=ws.find(w=>w.ko==='열');L.enroll(s,[w],now);assert.equal(L.status(w,s,now),'scheduled');assert.equal(L.status(w,s,now+day),'due');
L.mark(s,w,true,now);assert.equal(L.due(w,s,now),true);L.mark(s,w,false,now);assert.equal(s.weak[w.key],undefined);assert.equal(L.due(w,s,now),true);
console.log('Learning engine tests passed.');

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const allLessons=fs.readdirSync(path.join(root,'data')).filter(p=>/^lessons-\d{3}-\d{3}\.json$/.test(p)).sort().flatMap(p=>JSON.parse(fs.readFileSync(path.join(root,'data',p),'utf8')).lessons);
const all=L.build(allLessons);
assert.equal(new Set(all.map(w=>w.key)).size,all.length);
assert.ok(all.every(w=>w.days.length&&w.vi));
for(const [ko,count] of [['배',3],['밤',2],['눈',2],['이',2],['열',2],['일',3],['보다',2],['쓰다',2],['저',2],['안',2]])assert.ok(all.filter(w=>w.ko===ko).length>=count,ko+' missing sense');
const migrated={done:{1:true,2:true},scores:{1:{pct:90}},notes:{1:'test'},answers:{a:'answer'},weak:{배:true},srs:{}};
L.migrate(migrated,all,now);
assert.equal(migrated.scores[1].pct,90);
assert.equal(migrated.notes[1],'test');
assert.equal(migrated.answers.a,'answer');
assert.equal(Object.keys(migrated.weak).length,3);
assert.ok(all.filter(w=>L.valid(migrated.srs[w.key])).every(w=>w.days.some(d=>migrated.done[d])||w.ko==='배'));
console.log('Full dataset:',allLessons.length,'days,',all.length,'sense entries,',new Set(all.map(w=>w.ko)).size,'spellings.');

/* Phase 5.6: repair missing schedules without changing valid schedules or historic scores. */
const m5=all.filter(w=>w.days.some(d=>d>=121&&d<=150));assert.ok(m5.length>0);
const chosen=m5[0],second=m5.find(w=>w.key!==chosen.key),saved=L.grade(null,'easy',now);
const restored={learningVersion:2,done:{[chosen.days.at(-1)]:true},scores:{126:{correct:18,total:20,pct:90,version:1}},notes:{126:'keep'},answers:{a:'keep'},weak:{[second.key]:true},srs:{[chosen.key]:saved}};
assert.equal(L.migrate(restored,all,now),true);assert.deepEqual(restored.srs[chosen.key],saved);assert.ok(L.valid(restored.srs[second.key]));assert.equal(restored.scores[126].version,1);assert.equal(restored.notes[126],'keep');assert.equal(restored.answers.a,'keep');assert.equal(L.migrate(restored,all,now+day),false);
console.log('Month 05 SRS repair and existing progress preserved.');

/* Phase 6.6: every published vocabulary key must match the canonical index */
const canonical=JSON.parse(fs.readFileSync(path.join(root,'data','published-index.json'),'utf8'));
assert.equal(allLessons.length,180);assert.deepEqual(canonical.words.map(w=>w.key),all.map(w=>w.key));assert.deepEqual(canonical.words.map(w=>w.days),all.map(w=>w.days));
console.log('Final 180-day canonical index, stable vocabulary keys and review days passed.');
