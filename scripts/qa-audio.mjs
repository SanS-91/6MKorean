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
assert.equal(A.rolePitch(single,'A'),1.12);
assert.equal(A.rolePitch(single,'B'),.82);
assert.equal(A.rolePitch(single,'B',false),1);
assert.equal(A.rolePitch(A.choose(voices),'B'),1);
env.synth.getVoices=()=>[voices[2]];
player.play([{text:'안녕',role:'A'},{text:'네',role:'B'}]);
assert.equal(spoken.at(-1).pitch,1.12);spoken.at(-1).onend();tick();
assert.equal(spoken.at(-1).pitch,.82);player.cancel();
console.log('Single voice fallback and duplicate voice selection: passed.');
