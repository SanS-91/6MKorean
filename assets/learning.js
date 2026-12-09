/* 6MKorean learning engine — pure data functions, no DOM or network. */
(function(root){
"use strict";
const DAY=86400000, intervals=[1,3,7,14,30];
const norm=s=>String(s??"").normalize("NFC").trim().toLowerCase().replace(/\s+/g," ");
const alias=new Set("치마 위 밥 앞 밖 학교 좋아요 정말 친구 책상 번호 약속 따뜻하다 찍다 타다 운동 주문 주문하다 더 가격 신다 정류장 가능하다 오전 오후 정하다 깨끗하다 늦다 문제 확인하다 놓다 머리 예약 받다".split(" "));
function sense(w){
 if(w.senseId)return String(w.senseId);
 const k=w.ko,p=w.pos||"",v=norm(w.vi);
 if(k==="저")return p.includes("Định")?"that":"i";
 if(k==="이")return p.includes("Số")?"two":"this";
 if(k==="안")return p.includes("Phó")?"not":"inside";
 if(k==="일")return p.includes("Số")?"one":p.includes("đơn vị")?"date":"work";
 if(k==="열")return p.includes("Số")?"ten":"fever";
 if(k==="보다")return p.includes("Trợ")?"than":"see";
 if(k==="쓰다")return p.includes("Tính")?"bitter":"write-use";
 if(k==="배")return v.includes("bụng")?"belly":v.includes("lê")?"pear":"boat";
 if(k==="눈")return v.includes("tuyết")?"snow":"eye";
 if(k==="밤")return v.includes("đêm")?"night":"chestnut";
 if(alias.has(k))return "base";
 return norm(p)+"|"+v;
}
function key(w){return "s:"+encodeURIComponent(norm(w.ko))+":"+encodeURIComponent(sense(w));}
const split={
 "배":[["pear","Quả lê","배를 먹다 — ăn lê"],["belly","Bụng","배가 아프다 — đau bụng"],["boat","Thuyền","배를 타다 — đi thuyền"]],
 "눈":[["snow","Tuyết","눈이 와요 — tuyết rơi"],["eye","Mắt","눈을 감다 — nhắm mắt"]],
 "밤":[["night","Đêm","밤에 — vào ban đêm"],["chestnut","Hạt dẻ","밤을 먹다 — ăn hạt dẻ"]]
};
function expand(vocab,day){
 return (vocab||[]).flatMap(w=>{
  const v=norm(w.vi),sp=split[w.ko],multi=sp&&sp.every(x=>v.includes(norm(x[1]).replace(/^quả /,"")));
  // Day 2's gloss uses 'lê'; Day 3 uses 'đêm / hạt dẻ'; Day 19 'tuyết / mắt'.
  const list=multi?sp.map(([senseId,vi,note])=>({...w,senseId,vi,note})): [w];
  return list.map(x=>({...x,day,key:key(x)}));
 });
}
function build(lessons){
 const map=new Map();
 for(const d of lessons)for(const w of expand(d.vocab,d.day)){
  const prev=map.get(w.key);
  if(!prev)map.set(w.key,{...w,days:[d.day],glosses:[w.vi],firstDay:d.day});
  else{if(!prev.days.includes(d.day))prev.days.push(d.day);if(!prev.glosses.includes(w.vi))prev.glosses.push(w.vi);}
 }
 return [...map.values()];
}
function blank(now){return {step:-1,due:now,last:null,reviews:0,lapses:0};}
function valid(r){return r&&Number.isInteger(r.step)&&r.step>=-1&&r.step<=4&&Number.isFinite(r.due)&&Number.isInteger(r.reviews)&&r.reviews>=0&&Number.isInteger(r.lapses)&&r.lapses>=0;}
function grade(old,quality,now){
 const r=valid(old)?old:blank(now);let step=r.step,delay;
 if(quality==="again"){step=-1;delay=10*60000;}
 else if(quality==="hard"){step=Math.max(-1,step-1);delay=DAY;}
 else if(quality==="good"||quality==="easy"){step=Math.min(4,step+(quality==="good"?1:2));delay=intervals[Math.max(0,step)]*DAY;}
 else throw Error("Unknown review grade");
 return {step,due:now+delay,last:now,reviews:r.reviews+1,lapses:r.lapses+(quality==="again"?1:0)};
}
function due(w,state,now){const r=state.srs[w.key];return valid(r)&&r.due<=now;}
function status(w,state,now){return due(w,state,now)?"due":valid(state.srs[w.key])?"scheduled":"new";}
function pool(words,state,kind,now){
 const ws=words.filter(w=>kind==="all"||kind==="weak"&&state.weak[w.key]||kind==="due"&&due(w,state,now)||kind==="new"&&!valid(state.srs[w.key]));
 return kind==="due"?ws.sort((a,b)=>state.srs[a.key].due-state.srs[b.key].due):ws;
}
function enroll(state,words,now,delay=DAY){for(const w of words)if(!valid(state.srs[w.key]))state.srs[w.key]={...blank(now),step:0,due:now+delay};}
function mark(state,w,on,now){if(on){state.weak[w.key]=true;if(!valid(state.srs[w.key]))state.srs[w.key]=blank(now);else state.srs[w.key]={...state.srs[w.key],due:Math.min(state.srs[w.key].due,now)};}else delete state.weak[w.key];}
function migrate(state,words,now){
 let changed=false;
 if(!state.srs||typeof state.srs!=="object"||Array.isArray(state.srs)){state.srs={};changed=true;}
 if(!state.weak||typeof state.weak!=="object"||Array.isArray(state.weak)){state.weak={};changed=true;}
 if(state.learningVersion===2){
  // Repair missing/invalid schedules after restore; never overwrite valid reviews.
  for(const w of words)if(!valid(state.srs[w.key])&&(state.weak[w.key]===true||w.days.some(d=>state.done?.[d]===true))){
   state.srs[w.key]=blank(now);changed=true;
  }
  return changed;
 }
 const old={...state.weak};
 for(const w of words){
  if(old[w.ko])mark(state,w,true,now);
  else if(w.days.some(d=>state.done?.[d])&&!valid(state.srs[w.key]))state.srs[w.key]=blank(now);
 }
 for(const k of Object.keys(old))if(!k.startsWith("s:"))delete state.weak[k];
 state.learningVersion=2;return true;
}
root.KoreanLearningEngine={DAY,intervals,key,expand,build,blank,valid,grade,due,status,pool,enroll,mark,migrate};
})(globalThis);
