// Build/check the compact startup catalog after each content release. Node 18+.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import '../assets/learning.js';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),L=globalThis.KoreanLearningEngine;
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const files=fs.readdirSync(path.join(root,'data')).filter(p=>/^lessons-\d{3}-\d{3}\.json$/.test(p)).sort();
const raw=files.map(p=>fs.readFileSync(path.join(root,'data',p),'utf8'));const bs=raw.map(JSON.parse);
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0')};
let offset=0;const batches=bs.map((b,i)=>{const x={path:'data/'+files[i],from:b.lessons[0].day,to:b.lessons.at(-1).day,readingOffset:offset,readingCount:(b.skillReading||[]).length,revision:hash(raw[i])};offset+=x.readingCount;return x});
const all=bs.flatMap(b=>b.lessons);
if(!all.length||all.some((d,i)=>d.day!==i+1))throw Error('Non-contiguous published days');
for(const [i,b] of bs.entries())if(b.lessons.length!==batches[i].to-batches[i].from+1)throw Error('Invalid batch');
const days=all.map(d=>({day:d.day,koTitle:d.koTitle,subtitle:d.subtitle,sections:d.assessment?["objectives","quiz","practice","speaking","finish"]:["objectives","learn","compare","vocab","examples","listening","practice","speaking","quiz","finish"],quizCount:d.quiz.length,quizVersion:d.quizVersion||1}));
const words=L.build(all).map(({pron,firstDay,...w})=>w);
const data=JSON.stringify({version:1,batches,days,words})+'\n',target=path.join(root,'data','published-index.json');
if(process.argv.includes('--check')){if(fs.readFileSync(target,'utf8')!==data)throw Error('Stale published index; run node scripts/build-index.mjs');}
else fs.writeFileSync(target,data);
console.log('Index:',days.length,'days,',words.length,'sense entries,',Buffer.byteLength(data),'bytes');
