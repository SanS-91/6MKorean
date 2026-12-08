// Optional, explicitly authorized offline generation. Node 18+, Azure Speech.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import '../assets/audio.js';
import '../assets/learning.js';
const A=globalThis.KoreanAudio,L=globalThis.KoreanLearningEngine,root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const manifestPath=path.join(root,'audio','manifest.json'),manifest=read('audio/manifest.json');
const days=fs.readdirSync(path.join(root,'data')).filter(x=>/^lessons-\d{3}-\d{3}\.json$/.test(x)).sort().flatMap(p=>read('data/'+p).lessons);
const opts=Object.fromEntries(process.argv.slice(2).filter(x=>x.startsWith('--')&&x.includes('=')).map(x=>x.slice(2).split('=')));
const selected=days.filter(d=>(!opts.from||d.day>=Number(opts.from))&&(!opts.to||d.day<=Number(opts.to)));
const inventory=new Map();
function add(t,role='A'){if(typeof t!=='string'||!/[가-힣ㄱ-ㅎㅏ-ㅣ]/u.test(t))return;const text=t.normalize('NFC').trim().replace(/\s+/g,' ');if(!text)return;inventory.set(A.key(text,role),{text,role});}
function reading(p){if(!p?.lines?.length)return;for(const l of p.lines)add(l.ko);add(p.lines.map(l=>l.ko).join(' '));}
for(const d of selected){
 for(const w of L.expand(d.vocab,d.day))add(w.ko);
 for(const x of [...(d.examples||[]),...(d.expansion||[]),...(d.listening||[])])add(x.ko);
 for(const g of d.grammar||[])for(const x of g.examples||[])add(x.ko);
 for(const c of d.comparisons||[])for(const x of c.items||[])add(x.ko);
 for(const c of d.charts||[])if(c.audio)for(const x of c.cells||[])add(x);
 for(const x of A.dialogue(d.dialogue||[]))add(x.text,x.role);
 for(const x of d.practice||[]){if(x.sourceKo)add(x.sourceKo);else if(x.multiline)add(x.answer);}
 for(const q of d.quiz||[])add(q.audio);
 reading(d.reading);
}
for(const p of fs.readdirSync(path.join(root,'data')).filter(x=>/^lessons-\d{3}-\d{3}\.json$/.test(x))){const b=read('data/'+p);if(b.lessons.some(d=>selected.some(s=>s.day===d.day)))for(const x of b.skillReading||[])reading(x);}
add('안녕하세요. 오늘도 한국어를 공부해요.','A');add('네, 같이 연습해요.','B');
const pending=[...inventory.entries()].filter(([k])=>!A.clip(manifest,{text:JSON.parse(k)[1],role:JSON.parse(k)[0]})||!fs.existsSync(path.join(root,manifest.clips[k])));
const chars=pending.reduce((s,[,x])=>s+[...x.text].length,0);
console.log(JSON.stringify({days:selected.length,uniqueClips:inventory.size,pending:pending.length,textCharacters:chars,execute:process.argv.includes('--execute')},null,2));
if(!process.argv.includes('--execute'))process.exit(0);
const limit=Number(opts.limit),region=process.env.SPEECH_REGION,key=process.env.SPEECH_KEY;
if(!Number.isInteger(limit)||limit<1||!key||!region||!/^[a-z0-9]+$/i.test(region))throw Error('Set SPEECH_KEY and SPEECH_REGION locally and supply --limit=N after reviewing the dry run and Azure charges.');
const xml=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
fs.mkdirSync(path.join(root,'audio','clips'),{recursive:true});
for(const [k,x] of pending.slice(0,limit)){
 const voice=x.role==='B'?A.secondary:A.primary,hash=createHash('sha256').update('azure|24khz-48kbitrate|'+voice+'|'+x.text).digest('hex'),rel='audio/clips/'+hash+'.mp3';
 const ssml='<speak version="1.0" xml:lang="ko-KR"><voice name="'+voice+'">'+xml(x.text)+'</voice></speak>';
 const response=await fetch('https://'+region+'.tts.speech.microsoft.com/cognitiveservices/v1',{method:'POST',headers:{'Ocp-Apim-Subscription-Key':key,'Content-Type':'application/ssml+xml','X-Microsoft-OutputFormat':'audio-24khz-48kbitrate-mono-mp3','User-Agent':'6MKorean-offline'},body:ssml,signal:AbortSignal.timeout(60000)});
 if(!response.ok)throw Error('Speech service returned HTTP '+response.status+'; no retry automatically.');
 const data=Buffer.from(await response.arrayBuffer());if(data.length<100)throw Error('Empty or invalid audio response.');
 fs.writeFileSync(path.join(root,rel),data);manifest.clips[k]=rel;
 fs.writeFileSync(manifestPath+'.tmp',JSON.stringify(manifest,null,2)+'\n');fs.renameSync(manifestPath+'.tmp',manifestPath);
 console.log('Generated '+hash.slice(0,12)+' '+voice+' ('+data.length+' bytes)');
}
