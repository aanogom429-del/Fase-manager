// Focused numerical regression for lab 0.401; not an integration/browser test.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(script);
const extract=(name,next)=>script.slice(script.indexOf('function '+name+'('),script.indexOf('function '+next+'(')).trim();
const source=extract('leadPassTarget','canFirstTouch')+'\n'+extract('pos293Profile','pos293Fraction');
// The arrival estimate and DOM/mode checks are controlled stubs, intentionally.
const factory=new Function('modes','guided','value',
 'const jmOn=v=>modes.includes(v),$=()=>({value}),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),arrivalTime=(p,q,r)=>Math.max(0,d(p,q)-r)/p.speed;'+source+';return {leadPassTarget,pos293Profile,pos293Time,fmGuidedPassPower,fmPassPower};');
let checks=0;const assert=(x,msg)=>{if(!x)throw Error(msg);checks++;};
const api=factory([293,311],true,'1.2'),old=factory([293],true,'1.2'),free=factory([293,311],false,'1.2'),legacy=factory([],true,'1.2');
assert(api.fmGuidedPassPower()===1.2,'guided selected power');
assert(free.fmGuidedPassPower()===1,'free power normal');
assert(old.fmGuidedPassPower()===1,'legacy power normal');
for(const v of [null,undefined,NaN,Infinity,-5,'bad',.7,1.3])assert(api.fmPassPower(v)===1,'fallback power');
for(const length of [1,5,12,20,40,60]){
 const a=api.pos293Time(length,.8),b=api.pos293Time(length),c=api.pos293Time(length,1.2);
 assert(a>b&&b>c,'time ordering '+length);
 assert(Math.abs(old.pos293Time(length,.8)-b)<1e-10,'historic behavior');
 assert(Math.abs(legacy.pos293Time(length,1.2)-length/35)<1e-10,'historic linear');
 for(const power of [.8,1,1.2])assert(Math.abs(api.pos293Time(length,power)-api.pos293Profile(length,power).time)<1e-10,'flight time equality');
}
for(const dir of [-1,1]){
 const p={x:50-dir*3,y:32},target={x:50,y:32,vx:dir*2,vy:0,speed:7};
 const q=[.8,1,1.2].map(power=>api.leadPassTarget(p,target,power));
 assert(q.every(q=>q.anticipated),'anticipation');
 assert((q[0].x-q[1].x)*dir>0&&(q[1].x-q[2].x)*dir>0,'lead ordering');
 const stationary=api.leadPassTarget(p,{...target,vx:0},1.2);
 assert(!stationary.anticipated&&stationary.x===target.x,'stationary');
 assert(api.leadPassTarget(p,target).x===api.leadPassTarget(p,target,1).x,'normal default');
 const far={...p,x:50-dir*25},capped=[.8,1,1.2].map(power=>api.leadPassTarget(far,target,power));
 assert(capped.every(q=>Math.abs(q.x-target.x)<=2.4+1e-9),'bounded horizon');
}
console.log('PASS lab through-pass power: '+checks+' checks; syntax compiled.');
