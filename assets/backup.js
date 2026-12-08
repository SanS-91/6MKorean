/* Validated portable backup restore; does not mutate existing state. */
(function(root){
"use strict";
const obj=x=>x!==null&&typeof x==="object"&&!Array.isArray(x);
const own=(x,k)=>Object.prototype.hasOwnProperty.call(x,k);
const day=k=>/^[1-9]\d{0,2}$/.test(k)&&+k<=180;
const bad=k=>["__proto__","constructor","prototype"].includes(k);
const text=x=>typeof x==="string"&&x.length<=100000;
const score=x=>obj(x)&&Number.isInteger(x.correct)&&Number.isInteger(x.total)&&x.total>0&&x.total<=1000&&x.correct>=0&&x.correct<=x.total&&Number.isFinite(x.pct)&&x.pct===Math.round(x.correct/x.total*100)&&(x.version===undefined||Number.isInteger(x.version)&&x.version>=1)&&(x.groups===undefined||obj(x.groups)&&Object.entries(x.groups).every(([k,v])=>!bad(k)&&obj(v)&&Number.isInteger(v.correct)&&Number.isInteger(v.total)&&v.total>0&&v.correct>=0&&v.correct<=v.total));
const sectionIds=new Set(["objectives","learn","compare","vocab","examples","listening","practice","speaking","quiz","finish"]);
function restore(input,defaults,L){
 if(!obj(input)||!own(input,"done")||!own(input,"scores")||!own(input,"notes"))throw Error("Không phải bản sao lưu 6MKorean");
 const next={...defaults};
 const rules={done:(k,v)=>day(k)&&typeof v==="boolean",scores:(k,v)=>day(k)&&score(v),notes:(k,v)=>day(k)&&text(v),answers:(k,v)=>k.length<=160&&text(v),weak:(k,v)=>k.length<=1000&&typeof v==="boolean",sectionChecks:(k,v)=>day(k)&&obj(v)&&Object.entries(v).every(([id,b])=>sectionIds.has(id)&&typeof b==="boolean"),srs:(k,v)=>k.startsWith("s:")&&k.length<=1000&&L.valid(v)&&(v.last===null||Number.isFinite(v.last)),assessmentRubrics:(k,v)=>day(k)&&obj(v)&&Object.entries(v).every(([kind,items])=>["writing","speaking"].includes(kind)&&obj(items)&&Object.entries(items).every(([i,n])=>/^\d{1,2}$/.test(i)&&Number.isInteger(n)&&n>=0&&n<=5))};
 for(const [field,rule] of Object.entries(rules)){if(!own(input,field))continue;const v=input[field];if(!obj(v)||Object.keys(v).length>30000||!Object.entries(v).every(([k,x])=>!bad(k)&&rule(k,x)))throw Error("Dữ liệu không hợp lệ: "+field);next[field]=JSON.parse(JSON.stringify(v));}
 const checks={last:x=>Number.isInteger(x)&&x>=1&&x<=180,learningVersion:x=>x===0||x===2,audioStandard:x=>x===1,rate:x=>["auto",.65,.75,.8,.85,.9,.95,1,1.05,1.1,1.15,1.25].includes(x),audioMode:x=>["auto","browser"].includes(x),audioContrast:x=>typeof x==="boolean",voiceA:text,voiceB:text,voiceMain:text,audioRepeat:x=>[1,2,3].includes(x),audioGap:x=>[350,650,1500,3000].includes(x),pron:x=>typeof x==="boolean",translation:x=>typeof x==="boolean"};
 for(const [k,check] of Object.entries(checks)){if(own(input,k)&&check(input[k]))next[k]=input[k];}
 return next;
}
root.KoreanBackup={restore};
})(globalThis);
