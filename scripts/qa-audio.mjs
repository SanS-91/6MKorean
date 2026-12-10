import assert from 'node:assert/strict';
import '../assets/audio.js';
const A=globalThis.KoreanAudio;
const voices=[{name:'English',lang:'en-US',voiceURI:'en'},{name:'Korean generic',lang:'ko',voiceURI:'ko'},{name:'SunHi Neural',lang:'ko-KR',voiceURI:'sun'},{name:'InJoon Neural',lang:'ko-KR',voiceURI:'in'}];
assert.equal(A.choose(voices).a.voiceURI,'sun');assert.equal(A.choose(voices).b.voiceURI,'in');
assert.equal(A.choose(voices,{voiceA:'in',voiceB:'sun'}).a.voiceURI,'in');
assert.equal(A.choose([voices[0]]).a,null);assert.equal(A.choose([voices[2]]).distinct,false);
assert.deepEqual(A.dialogue([['가','안녕'],['나','네'],['가','감사합니다']],'가').map(x=>[x.role,x.silent]),[['A',true],['B',false],['A',true]]);
assert.equal(A.queue(['가','나'],{repeat:3}).length,6);assert.equal(A.queue(['',' 가 ']).length,1);
const path='audio/clips/'+'a'.repeat(64)+'.mp3',manifest={clips:{[A.key('안녕','B')]:path}};
assert.equal(A.clip(manifest,{text:'안녕',role:'B'}),path);assert.equal(A.clip(manifest,{text:'안녕',role:'A'}),null);
assert.equal(A.clip({clips:{[A.key('안녕')]: 'https://external.invalid/a.mp3'}},{text:'안녕'}),null);
let tasks=new Map(),n=0,spoken=[],status=[],audios=[];
class Audio {constructor(src){this.src=src;audios.push(this)}play(){return Promise.resolve()}pause(){this.paused=true}}
class Utterance {constructor(text){this.text=text}}
const env={synth:{getVoices:()=>voices,speak:u=>{spoken.push(u);u.onstart()},cancel(){}},Utterance,Audio,status:(...x)=>status.push(x),setTimeout:(fn,ms)=>{tasks.set(++n,{fn,ms});return n},clearTimeout:id=>tasks.delete(id)};
const tick=()=>{const x=[...tasks.entries()].sort((a,b)=>a[1].ms-b[1].ms)[0];if(x){tasks.delete(x[0]);x[1].fn();}};
const player=A.create(env);
player.play([{text:'안녕',role:'B'},{text:'가',role:'A'}],{manifest,rate:.85});
assert.equal(audios.length,1);assert.equal(audios[0].playbackRate,.85);audios[0].onended();tick();assert.equal(spoken.at(-1).voice.voiceURI,'sun');spoken.at(-1).onend();tick();assert.equal(player.isActive(),false);
player.play({text:'안녕',role:'B'},{manifest});audios.at(-1).onerror();assert.equal(spoken.at(-1).voice.voiceURI,'in');
const old=spoken.at(-1).onend;player.cancel();old();assert.equal(tasks.size,0);
player.play(['가','나'],{repeat:2,shadow:true});let start=spoken.length;spoken.at(-1).onend();assert.ok([...tasks.values()][0].ms>=1500);tick();assert.equal(spoken.length,start+1);player.cancel();
player.play([{text:'안녕',silent:true},{text:'네',role:'B'}]);start=spoken.length;tick();tick();assert.equal(spoken.length,start+1);assert.equal(spoken.at(-1).voice.voiceURI,'in');player.cancel();
console.log('Audio engine: all assertions passed.');

assert.equal(A.choose(voices,{voiceA:'sun',voiceB:'sun'}).b.voiceURI,'in');
const single=A.choose([voices[2]]);
assert.equal(A.rolePitch(single,'A',true),1.12);
assert.equal(A.rolePitch(single,'B',true),.82);
assert.equal(A.rolePitch(single,'B',false),1);
assert.equal(A.rolePitch(A.choose(voices),'B'),1);
env.synth.getVoices=()=>[voices[2]];
player.play([{text:'안녕',role:'A'},{text:'네',role:'B'}],{contrast:true});
assert.equal(spoken.at(-1).pitch,1.12);spoken.at(-1).onend();tick();
assert.equal(spoken.at(-1).pitch,.82);player.cancel();
console.log('Single voice fallback and duplicate voice selection: passed.');

const heami={name:'Microsoft Heami - Korean (Korean)',lang:'ko-KR',voiceURI:'heami'},google={name:'Google 한국의',lang:'ko-KR',voiceURI:'Google 한국의'},englishGoogle={name:'Google US English',lang:'en-US',voiceURI:'google-en'};
const pair=A.choose([heami,google,englishGoogle]);
assert.equal(pair.main.voiceURI,google.voiceURI);assert.equal(pair.a.voiceURI,'heami');assert.equal(pair.b.voiceURI,google.voiceURI);
assert.equal(A.choose([heami,google],{voiceMain:'heami'}).main.voiceURI,'heami');
assert.equal(A.choose([heami,englishGoogle]).main.voiceURI,'heami');
assert.equal(A.choose([englishGoogle]).main,null);
assert.equal(A.queue('안녕하세요.')[0].role,'M');assert.equal(A.queue({text:'안녕하세요.'})[0].role,'M');
assert.equal(A.rolePitch(A.choose([heami]),'M',true),1);assert.equal(A.rolePitch(A.choose([heami]),'A'),1);
env.synth.getVoices=()=>[heami,google,englishGoogle];
player.play('안녕',{manifest:{clips:{[A.key('안녕','A')]:path}}});assert.equal(spoken.at(-1).voice.voiceURI,google.voiceURI);assert.equal(spoken.at(-1).pitch,1);player.cancel();
player.play([{text:'안녕',role:'A'},{text:'네',role:'B'}]);assert.equal(spoken.at(-1).voice.voiceURI,'heami');spoken.at(-1).onend();tick();assert.equal(spoken.at(-1).voice.voiceURI,google.voiceURI);player.cancel();
env.synth.getVoices=()=>[heami];player.play('안녕');assert.equal(spoken.at(-1).voice.voiceURI,'heami');assert.equal(spoken.at(-1).pitch,1);player.cancel();
console.log('Google Korean main voice, dialogue and fallback: passed.');

assert.deepEqual(A.dialogue([['A','안녕'],['B','네']],'A','main').map(x=>[x.role,x.silent]),[['M',true],['M',false]]);
assert.deepEqual(A.dialogue([['A','안녕'],['B','네']],'','main').map(x=>x.role),['M','M']);
const mobile=A.create({...env,appleMobile:true});env.synth.getVoices=()=>[];
mobile.play('안녕하세요.');assert.equal(spoken.at(-1).lang,'ko-KR');assert.equal(spoken.at(-1).voice,undefined);assert.equal(spoken.at(-1).pitch,1);mobile.cancel();
env.synth.getVoices=()=>[heami];mobile.play('안녕');assert.equal(spoken.at(-1).voice.voiceURI,'heami');mobile.cancel();
mobile.play('안녕',{systemVoice:true});assert.equal(spoken.at(-1).lang,'ko-KR');assert.equal(spoken.at(-1).voice,undefined);mobile.cancel();
const noStart=[];const retry=A.create({...env,appleMobile:true,synth:{getVoices:()=>[heami],speak:u=>noStart.push(u),cancel(){}}});retry.play('안녕');noStart[0].onerror({error:'voice-unavailable'});assert.equal(noStart.length,2);assert.equal(noStart[1].voice,undefined);assert.equal(noStart[1].lang,'ko-KR');retry.cancel();
console.log('Default dialogue main voice and Apple mobile fallback: passed.');

const alt={name:'Yuna',lang:'ko-KR',voiceURI:'yuna',localService:true};
let tried=[];const fallbackSynth={getVoices:()=>[google,alt,englishGoogle],speak:u=>tried.push(u),cancel(){}};
const automatic=A.create({...env,appleMobile:true,synth:fallbackSynth});automatic.play('안녕');assert.equal(tried[0].voice.voiceURI,'yuna');tried[0].onerror({error:'voice-unavailable'});assert.equal(tried[1].voice.voiceURI,google.voiceURI);tried[1].onstart();tried[1].onend();tick();automatic.play('안녕하세요');assert.equal(tried.at(-1).voice.voiceURI,google.voiceURI);automatic.cancel();
tried=[];const empty=A.create({...env,synth:{getVoices:()=>[],speak:u=>tried.push(u),cancel(){}}});empty.play('안녕');assert.equal(tried[0].lang,'ko-KR');assert.equal(tried[0].voice,undefined);empty.cancel();
tried=[];const broken=A.create({...env,synth:{getVoices(){throw Error('voices unavailable')},speak:u=>tried.push(u),cancel(){}}});broken.play('안녕');assert.equal(tried[0].lang,'ko-KR');broken.cancel();
tried=[];const silent=A.create({...env,appleMobile:true,synth:fallbackSynth});silent.play('안녕');tick();assert.equal(tried.length,2);assert.equal(tried[1].voice.voiceURI,google.voiceURI);silent.cancel();
tried=[];const denied=A.create({...env,appleMobile:true,synth:fallbackSynth});denied.play('안녕');tried[0].onerror({error:'not-allowed'});assert.equal(tried.length,1);assert.equal(denied.isActive(),false);
console.log('Auto fallback on errors, silent start and missing voice list: passed.');

const iosDefault={name:'Yuna',lang:'ko-KR',voiceURI:'ios-default',default:true},iosOther={name:'Korean Premium',lang:'ko-KR',voiceURI:'ios-other'};
assert.equal(A.legacyVoice([iosOther,iosDefault]).voiceURI,'ios-default');assert.equal(A.legacyVoice([iosOther,iosDefault,google]).voiceURI,'ios-default');
let iosCalls=[],iosCancel=0;const iosSynth={getVoices:()=>[iosOther,iosDefault],speak:u=>iosCalls.push(u),cancel:()=>iosCancel++};const ios=A.createLegacy({...env,synth:iosSynth});
ios.play('안녕하세요.');assert.equal(iosCancel,1);assert.equal(iosCalls[0].text,'안녕하세요.');assert.equal(iosCalls[0].voice.voiceURI,'ios-default');assert.equal(iosCalls[0].lang,'ko-KR');assert.equal(iosCalls[0].pitch,undefined);assert.equal(tasks.size,0);iosCalls[0].onstart();iosCalls[0].onend();assert.equal(ios.isActive(),false);
ios.play(['가','나'],{rate:.75});assert.equal(iosCalls.at(-1).rate,.75);iosCalls.at(-1).onend();tick();assert.equal(iosCalls.at(-1).text,'나');ios.cancel();
ios.play('안녕');iosCalls.at(-1).onerror({error:'voice-unavailable'});assert.equal(iosCalls.at(-1).voice.voiceURI,'ios-other');iosCalls.at(-1).onend();ios.play('안녕');assert.equal(iosCalls.at(-1).voice.voiceURI,'ios-other');ios.cancel();
iosSynth.getVoices=()=>[];ios.play('안녕');assert.equal(iosCalls.at(-1).voice,undefined);assert.equal(iosCalls.at(-1).lang,'ko-KR');ios.cancel();
iosSynth.getVoices=()=>[iosOther];ios.play([{text:'가',silent:true},{text:'나',role:'M'}]);tick();tick();assert.equal(iosCalls.at(-1).text,'나');ios.cancel();
console.log('Phase 2 direct Apple mobile compatibility path: passed.');

assert.equal(A.choose([google,alt],{appleMobile:true}).main.voiceURI,'yuna');
assert.equal(A.legacyVoice([google,alt]).voiceURI,'yuna');
for(let m=1;m<=6;m++){const day=(m-1)*30+1;assert.equal(A.effectiveRate(google,{day}),A.speedProfiles.google[m-1]);assert.equal(A.effectiveRate(alt,{day}),A.speedProfiles.yuna[m-1]);assert.equal(A.effectiveRate(heami,{day}),A.speedProfiles.other[m-1]);assert.equal(A.effectiveRate(google,{day,rate:.75,shadow:true}),.75);}
assert.equal(A.effectiveRate(google,{day:62,skill:'vocab'}),.8);assert.equal(A.effectiveRate(alt,{day:62,skill:'vocab'}),.95);assert.equal(A.effectiveRate(google,{day:62,shadow:true}),.75);assert.equal(A.effectiveRate(alt,{day:62,shadow:true}),.85);
env.synth.getVoices=()=>[google];player.play('안녕',{day:62,rate:'auto'});assert.equal(spoken.at(-1).rate,.85);player.cancel();
iosSynth.getVoices=()=>[google,iosDefault];const freshIos=A.createLegacy({...env,synth:iosSynth});freshIos.play('안녕',{day:62,rate:'auto'});assert.equal(iosCalls.at(-1).voice.voiceURI,'ios-default');assert.equal(iosCalls.at(-1).rate,1);freshIos.cancel();
console.log('Six-month adaptive rate and device voice policy: passed.');

/* Month 05 profile & legacy iOS: no watchdog/pitch on direct path. */
assert.equal(A.effectiveRate(google,{day:121}),.95);
assert.equal(A.effectiveRate(alt,{day:150}),1.05);
assert.equal(A.effectiveRate(google,{day:139,skill:'vocab'}),.9);
assert.equal(A.effectiveRate(alt,{day:149,shadow:true}),.9);
assert.equal(A.effectiveRate(alt,{day:150,rate:.75}),.75);
const m5ios=A.createLegacy({...env,synth:iosSynth});iosSynth.getVoices=()=>[google,alt];m5ios.play('한국어를 공부해요.',{day:150,rate:'auto'});assert.equal(iosCalls.at(-1).voice.voiceURI,'yuna');assert.equal(iosCalls.at(-1).rate,1.05);assert.equal(iosCalls.at(-1).pitch,undefined);assert.equal(tasks.size,0);m5ios.cancel();
console.log('Month 05 audio rate and iOS direct path passed.');

/* Phase 6.6 final month and device compatibility */
assert.equal(A.effectiveRate(google,{day:180}),1);assert.equal(A.effectiveRate(alt,{day:180}),1.1);assert.equal(A.effectiveRate(alt,{day:180,shadow:true}),.95);assert.equal(A.effectiveRate(google,{day:180,skill:'vocab'}),.95);assert.equal(A.effectiveRate(alt,{day:180,rate:.85}),.85);
console.log('Month 06 Google/Yuna speed and override checks passed.');
