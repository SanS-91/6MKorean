import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(new URL('../data/'+p,import.meta.url),'utf8'));
const h=read('review-handbook.json'),c=read('curriculum.json'),idx=read('published-index.json');
assert.equal(h.version,1);assert.equal(Object.keys(h.skills).length,8);
assert.deepEqual(h.topicGroups.flatMap(g=>g.cycles).sort((a,b)=>a-b),Array.from({length:30},(_,i)=>i));
assert.equal(c.days.length,180);assert.equal(idx.words.length,2157);
const ids=new Set();let sections=0,rows=0,exercises=0,dialogs=0;
for(const [skill,ss] of Object.entries(h.skills)){assert.ok(ss.length>=6);const levels=new Set();for(const s of ss){sections++;assert.ok(s.id&&s.ko&&s.vi&&s.intro&&s.rows.length);assert.ok(!ids.has(s.id),s.id);ids.add(s.id);for(const r of s.rows){rows++;assert.ok([0,1,2,3].includes(r.level)&&r.form&&r.rule&&r.ko&&r.vi);levels.add(r.level);if(r.guide)assert.ok(/^[A-Za-z0-9 -]+$/.test(r.guide),r.guide)}for(const e of s.exercises){exercises++;assert.ok([0,1,2,3].includes(e.level)&&e.prompt&&e.answer&&e.id&&!ids.has(e.id));ids.add(e.id);if(e.options){assert.ok(e.options.length>=2&&Number.isInteger(e.correct)&&e.correct>=0&&e.correct<e.options.length&&new Set(e.options).size===e.options.length)}if(e.range)assert.ok(e.multiline&&e.range[0]<e.range[1]);if(e.audio)assert.ok(/[가-힣]/.test(e.audio));}for(const d of s.dialogs||[]){dialogs++;assert.ok(d.lines.length>=4&&new Set(d.lines.map(x=>x[0])).size===2&&d.lines.every(x=>x.length===3&&x.every(Boolean)))}for(const d of s.sources||[])assert.ok(c.days[d-1]&&c.days[d-1].type!=='assessment')}
assert.ok(levels.has(0)||[1,2,3].every(l=>levels.has(l)),skill+' missing levels');}
console.log(JSON.stringify({skills:8,sections,rows,exercises,dialogs,topicGroups:h.topicGroups.length,cycles:30,roadmapDays:c.days.length,libraryEntries:idx.words.length}));
