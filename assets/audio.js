/* Korean audio: per-voice adaptive speed; direct Apple mobile speech; optional fixed clips. */
(function(root){
"use strict";
const primary="ko-KR-SunHiNeural", secondary="ko-KR-InJoonNeural";
const normalize=s=>String(s??"").normalize("NFC").trim().replace(/\s+/g," ");
const key=(text,role="A")=>JSON.stringify([role==="B"?"B":"A",normalize(text)]);
const korean=v=>/^ko(?:[-_]|$)/i.test(v?.lang||"");
function available(synth){try{return Array.from(synth?.getVoices?.()||[])}catch{return []}}
const exact=v=>/^ko[-_]kr$/i.test(v?.lang||"");
const id=v=>String(v?.voiceURI||v?.name||"");
const google=v=>korean(v)&&/google/i.test(String(v?.name||"")+" "+id(v));
const yuna=v=>korean(v)&&/yuna|유나/i.test(String(v?.name||"")+" "+id(v));
const speedProfiles={google:[.8,.85,.85,.9,.95,1],yuna:[.9,1,1,1,1.05,1.1],other:[.85,.9,.9,.95,1,1.05]};
function effectiveRate(v,options={}){
 if(options.rate!==undefined&&options.rate!=="auto"&&Number.isFinite(Number(options.rate))&&Number(options.rate)>0)return Math.min(1.25,Math.max(.65,Number(options.rate)));
 const month=Math.max(1,Math.min(6,Math.ceil(Number(options.day||1)/30)||1));
 const family=google(v)?"google":yuna(v)?"yuna":"other",base=speedProfiles[family][month-1],skill=options.shadow?"shadow":options.skill;
 return Math.round(Math.max(.65,skill==="vocab"||skill==="pronunciation"?Math.max(speedProfiles[family][0],base-.05):skill==="shadow"?base-(family==="yuna"?.15:.1):base)*100)/100;
}
const quality=v=>(exact(v)?100:0)+(/neural|natural|premium|enhanced/i.test(v.name)?40:0)+(v.default?3:0);
const rank=(v,role)=> (exact(v)?100:0)+(/neural|natural|premium|enhanced/i.test(v.name)?20:0)+(role==="A"?/sun.?hi|heami|yuna|유나|선희|female/i.test(v.name)?30:0:/in.?joon|hyun.?su|지훈|인준|male\b/i.test(v.name)&&!/female/i.test(v.name)?30:0)+(v.default?3:0);
function choose(voices,settings={}){
 const list=voices.filter(korean),sort=role=>[...list].sort((a,b)=>rank(b,role)-rank(a,role)||id(a).localeCompare(id(b)));
 const preference=v=>settings.appleMobile?(yuna(v)?3:google(v)?2:v.localService===true?1:0):google(v)?3:0;
 const ranked=[...list].sort((a,b)=>preference(b)-preference(a)||quality(b)-quality(a)||id(a).localeCompare(id(b)));
 const preferred=ranked.find(v=>settings.appleMobile?yuna(v):google(v))||null;
 const main=list.find(v=>id(v)===settings.voiceMain)||ranked[0]||null;
 const explicitA=list.find(v=>id(v)===settings.voiceA);
 const a=explicitA||sort("A").find(v=>!preferred||id(v)!==id(preferred))||preferred||null;
 const requestedB=list.find(v=>id(v)===settings.voiceB&&id(v)!==id(a));
 const b=requestedB||(preferred&&id(preferred)!==id(a)?preferred:null)||sort("B").find(v=>id(v)!==id(a))||a;
 return {a,b,main,preferred,distinct:!!a&&!!b&&id(a)!==id(b),voices:ranked};
}
function rolePitch(pair,role,contrast=false){return role!=="M"&&contrast&&!pair.distinct&&pair.a?(role==="B"?.82:1.12):1;}
function dialogue(lines,skip="",mode="roles"){const roles=[...new Set(lines.map(x=>x[0]))];return lines.map(x=>({text:x[1],role:mode==="main"?"M":roles.indexOf(x[0])%2?"B":"A",silent:skip!==""&&x[0]===skip}));}
function queue(input,options={}){
 const seq=(Array.isArray(input)?input:[input]).map(x=>typeof x==="string"?{text:normalize(x),role:"M",silent:false}:{text:normalize(x?.text),role:x?.role==="B"?"B":x?.role==="A"?"A":"M",silent:!!x?.silent}).filter(x=>x.text);
 const repeat=[1,2,3].includes(Number(options.repeat))?Number(options.repeat):1;
 return Array.from({length:repeat},()=>seq).flat();
}
function clip(manifest,item){
 const p=manifest?.clips?.[key(item.text,item.role)];
 return typeof p==="string"&&/^audio\/clips\/[a-f0-9]{64}\.mp3$/.test(p)?p:null;
}
function create(env){
 let generation=0,timer=null,watchdog=null,media=null,active=false,utterance=null;
 const bad=new Set();
 const clear=()=>{env.clearTimeout(timer);env.clearTimeout(watchdog);timer=watchdog=null};
 function cancel(){const busy=active||utterance||env.synth?.speaking||env.synth?.pending;generation++;active=false;clear();if(media){media.onended=media.onerror=null;media.pause();media=null;}if(utterance){utterance.onstart=utterance.onend=utterance.onerror=null;utterance=null;}if(busy)try{env.synth?.cancel();}catch{}}
 function play(input,options={}){
  cancel();const token=generation,items=queue(input,options),gap=Math.min(5000,Math.max(150,Number(options.gap)||650));
  if(!items.length){env.status("Không có nội dung audio.",true);return}
  active=true;let i=0,used=new Set(),manifest=options.manifest||{};
  const live=()=>token===generation;
  function fail(msg){if(!live())return;cancel();env.status(msg,true);}
  function next(){if(!live())return;clear();if(i>=items.length){active=false;env.status("Đã phát xong · "+[...used].join(" / "));return;}const item=items[i];
   const label=(i+1)+"/"+items.length+" · "+(item.role==="M"?"Giọng học chính":"Vai "+item.role);
   function done(){if(!live())return;clear();i++;timer=env.setTimeout(next,options.shadow?Math.max(gap,Math.min(8000,1500+item.text.length*100)):gap);}
   if(item.silent){env.status("Đến lượt bạn nói · "+label);timer=env.setTimeout(done,Math.min(12000,Math.max(2500,item.text.length*140)));return;}
   function browser(){if(!live())return;const synth=env.synth,voices=choose(available(synth),options);const v=item.role==="M"?voices.main:item.role==="B"?voices.b:voices.a;
    if(!synth||!env.Utterance){fail("Trình duyệt không hỗ trợ đọc tiếng Hàn.");return;}
    const system={system:true,name:"Giọng hệ thống ko-KR",lang:"ko-KR"},candidateId=x=>x.system?"system-ko-KR":id(x);
    const ranked=env.appleMobile?[...voices.voices].sort((a,b)=>Number(google(b))-Number(google(a))||Number(b.localService===true)-Number(a.localService===true)):voices.voices;
    const candidates=options.systemVoice===true?[system]:[v,...ranked,system].filter(Boolean);
    const unique=[...new Map(candidates.map(x=>[candidateId(x),x])).values()];
    const fresh=unique.filter(x=>!bad.has(candidateId(x)));const order=fresh.length?fresh:unique;
    let n=0;
    function attempt(){
     if(!live())return;
     const candidate=order[n++];if(!candidate){fail("Không phát được giọng Hàn. Bấm nghe lại; trên iPhone kiểm tra âm lượng và giọng tiếng Hàn trong Cài đặt.");return;}
     const cid=candidateId(candidate),name=candidate.name,rate=effectiveRate(candidate,options);
     let u,started=false,finished=false;
     const guard=()=>live()&&!finished&&utterance===u;
     const failed=code=>{if(!guard())return;finished=true;clear();utterance=null;
      u.onstart=u.onend=u.onerror=null;
      if(!started&&!["not-allowed","canceled","interrupted"].includes(code)){
       bad.add(cid);
       if(n<order.length){env.status("Đang tự chuyển sang giọng Hàn khác…");if(synth.speaking||synth.pending)try{synth.cancel();}catch{}attempt();return;}
      }
      fail("Audio chưa phát được ("+code+"). Bấm nghe lại; ứng dụng sẽ tự chọn giọng dự phòng. Trên iPhone kiểm tra âm lượng và giọng tiếng Hàn.");};
     try{
      u=new env.Utterance(item.text);utterance=u;
      if(!candidate.system)u.voice=candidate;
      u.lang=candidate.lang||"ko-KR";u.rate=rate;u.pitch=candidate.system||candidate!==v?1:rolePitch(voices,item.role,options.contrast===true);
      u.onstart=()=>{if(!guard())return;started=true;clear();bad.delete(cid);env.status("Browser TTS · "+name+" · "+label+" · "+rate+"×");watchdog=env.setTimeout(()=>failed("quá thời gian"),Math.max(30000,item.text.length*450));};
      u.onend=()=>{if(!guard())return;finished=true;utterance=null;bad.delete(cid);used.add("TTS "+name);done();};
      u.onerror=e=>failed(e.error||"lỗi phát");
      env.status("Đang chuẩn bị · "+name+" · "+label+" · "+rate+"×");
      watchdog=env.setTimeout(()=>failed("chưa bắt đầu"),5000);
      if(synth.paused&&typeof synth.resume==="function")synth.resume();
      synth.speak(u);
     }catch(e){if(u&&guard())failed("lỗi giọng");else{bad.add(cid);attempt();}}
    }
    attempt();
   }
   const selected=choose(available(env.synth),options);const selectedVoice=item.role==="M"?selected.main:item.role==="B"?selected.b:selected.a;
   const src=options.mode==="browser"||options.systemVoice===true||google(selectedVoice)||(env.appleMobile===true&&!!selectedVoice)?null:clip(manifest,item);
   if(!src||!env.Audio){browser();return}
   try{const a=new env.Audio(src);media=a;let settled=false;
    const fallback=()=>{if(!live()||settled)return;settled=true;clear();a.onended=a.onerror=null;a.pause();if(media===a)media=null;browser();};
    a.playbackRate=effectiveRate(null,options);a.onended=()=>{if(!live()||settled)return;settled=true;media=null;used.add("MP3 cố định");done();};a.onerror=fallback;
    env.status("MP3 cố định · "+(item.role==="B"?secondary:primary)+" · "+label);
    watchdog=env.setTimeout(fallback,Math.max(30000,item.text.length*450));Promise.resolve(a.play()).catch(fallback);
   }catch(e){browser();}
  }
  next();
 }
 return {play,cancel,isActive:()=>active};
}

// Apple mobile compatibility: restore the direct Phase 2 speech path.
// Keep queue/roleplay support, but no MP3 probing, pitch manipulation or start watchdog.
function legacyVoice(voices,settings={},role="M"){
 const ko=voices.filter(korean);
 const explicit=role==="A"?settings.voiceA:role==="B"?settings.voiceB:settings.voiceMain;
 const pair=choose(ko,{...settings,appleMobile:true});
 return role==="M"?(ko.find(v=>id(v)===explicit)||ko.find(yuna)||ko.find(google)||ko.find(v=>exact(v)&&v.default)||ko.find(exact)||ko[0]||null):role==="A"?pair.a:pair.b;
}
function createLegacy(env){
 let generation=0,timer=null,current=null,active=false;
 const bad=new Set();
 function cancel(){generation++;active=false;env.clearTimeout(timer);timer=null;current=null;try{env.synth?.cancel()}catch{}}
 function play(input,options={}){
  const synth=env.synth;
  if(!synth||!env.Utterance){env.status("Thiết bị không hỗ trợ giọng đọc trình duyệt.",true);return;}
  const items=queue(input,options);
  if(!items.length)return;
  cancel();const token=generation,gap=Math.min(5000,Math.max(150,Number(options.gap)||650));
  active=true;let i=0,used=new Set();
  function next(){
   if(token!==generation)return;
   if(i>=items.length){active=false;current=null;env.status("Đã phát xong · "+[...used].join(" / "));return;}
   const item=items[i];
   const finish=()=>{if(token!==generation)return;current=null;i++;if(i<items.length)timer=env.setTimeout(next,options.shadow?Math.max(gap,Math.min(8000,1500+item.text.length*100)):gap);else next();};
   if(item.silent){env.status("Đến lượt bạn nói · "+(i+1)+"/"+items.length);timer=env.setTimeout(finish,Math.min(12000,Math.max(2500,item.text.length*140)));return;}
   const all=available(synth).filter(korean),preferred=legacyVoice(all,options,item.role);
   const system={system:true,name:"Giọng hệ thống ko-KR"};
   const keyOf=v=>v.system?"system-ko-KR":id(v);
   const candidates=options.systemVoice===true?[system]:[preferred,...all.filter(v=>exact(v)&&v.default),...all.filter(exact),...all,system].filter(Boolean);
   const unique=[...new Map(candidates.map(v=>[keyOf(v),v])).values()];
   const fresh=unique.filter(v=>!bad.has(keyOf(v))),order=fresh.length?fresh:unique;
   let j=0;
   function say(){
    if(token!==generation)return;
    const v=order[j++];if(!v){active=false;env.status("Không phát được audio. Hãy kiểm tra giọng tiếng Hàn trên iPhone.",true);return;}
    let u,started=false;const rate=effectiveRate(v,options);
    function error(code){if(token!==generation||current!==u)return;current=null;
     if(!started&&!["canceled","interrupted","not-allowed"].includes(code)){bad.add(keyOf(v));if(j<order.length){say();return;}}
     active=false;env.status("Không phát được audio: "+code+". Bấm nghe lại để thử giọng khả dụng.",true);
    }
    try{
     u=new env.Utterance(item.text);current=u;
     if(!v.system)u.voice=v;
     u.lang="ko-KR";u.rate=rate;
     u.onstart=()=>{if(token===generation&&current===u){started=true;bad.delete(keyOf(v));used.add(v.name);env.status("Đang phát "+(i+1)+"/"+items.length+" · "+v.name+" · "+rate+"× (iOS tương thích)");}};
     u.onend=()=>{if(token===generation&&current===u){used.add(v.name);finish();}};
     u.onerror=e=>error(e.error||"lỗi phát");
     env.status("Đang chuẩn bị · "+v.name+" (iOS tương thích)");
     if(synth.paused&&typeof synth.resume==="function")synth.resume();
     synth.speak(u);
    }catch(e){if(u&&current===u)error("lỗi giọng");else{bad.add(keyOf(v));say();}}
   }
   say();
  }
  next();
 }
 return {play,cancel,isActive:()=>active};
}
root.KoreanAudio={primary,secondary,key,korean,id,choose,rolePitch,dialogue,queue,clip,create,createLegacy,legacyVoice,effectiveRate,speedProfiles};
})(globalThis);
