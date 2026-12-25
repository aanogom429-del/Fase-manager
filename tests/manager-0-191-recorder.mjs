import {readFileSync} from 'node:fs';

function makeDOM(){
 const nodes=new Map();function el(tag='div'){return {tagName:tag.toUpperCase(),style:{},dataset:{},children:[],attributes:{},value:'',checked:false,hidden:false,open:false,disabled:false,textContent:'',innerHTML:'',className:'',
 setAttribute(k,v){this.attributes[k]=String(v)},getAttribute(k){return this.attributes[k]??null},removeAttribute(k){delete this.attributes[k]},appendChild(c){this.children.push(c);return c},append(...c){this.children.push(...c)},replaceChildren(...c){this.children=[...c]},insertAdjacentElement(w,c){this.children.push(c);return c},insertAdjacentHTML(){},querySelectorAll(q){return q==='button'?this.children.filter(x=>x?.tagName==='BUTTON'):[]},querySelector(){return null},addEventListener(){},remove(){},classList:{add(){},remove(){},toggle(){},contains(){return false}},click(){this.onclick?.({target:this})}}}
 const get=id=>{if(!nodes.has(id)){const e=el();e.id=id;e.value=id==='speed'||id==='saved-slot'?'1':id==='technique'?'pass':'';nodes.set(id,e)}return nodes.get(id)};
 return {getElementById:get,createElement:el,createElementNS:(_,t)=>el(t),head:el('head'),body:el('body'),querySelectorAll:()=>[]};
}
function boot(script,config){
 const dom=makeDOM(),get=dom.getElementById;let seed=config.seed;
 const math=Object.create(Math);math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const pos=script.lastIndexOf("})();");
 const probe="\nreturn {step:()=>{update(1/120);ftObserve()}, recordStart:()=>ftRecordStart(),recordStop:()=>ftRecordStop(),recordJSON:()=>ftRecordJSON(),recordRender:()=>ftRecordRender(),enterFreeMode,playChoice,startSituation,enterDecisionMode, resetKickoff, snapshot:()=>JSON.stringify({elapsed,owner:owner?.id??null,bx,by,ballHeight,score,passes,shots,turnovers,stage,players:players.map(({el,...p})=>p)}), state:()=>({elapsed,live:!restart&&!matchStopped&&!!owner&&!flight,owner:owner?.t??null,carrier:owner?.id??null,ball:[bx,by,ballHeight],players:activePlayers().map(p=>({id:p.id,t:p.t,x:p.x,y:p.y,speed:p.speed,acc:p.acceleration,brake:p.braking})),score:[...score],passes,shots,turnovers}),profile:(v,a,b)=>{for(const p of players){p.speed=Math.min(p.speed,v/(68/64));p.acceleration=Math.min(p.acceleration,a/(68/64));p.braking=Math.min(p.braking,b/(68/64))}}, shadow:()=>ftShadow.report(),hybrid:()=>({active:ftHybrid,support:ftSupportCount,phase:ftPhaseAudit,roles:ftRoleMode,collective:ftCollectiveMode,coord:{...ftCollectiveStats}}),startHybrid:ftStartHybrid,ball:()=>ftBall.report(),ballUnit:()=>ftBall,access:()=>ftAccess.report(),accessUnit:()=>ftAccess,search:ftSearchIntercept,accessArrival:arrivalTime,receiver:()=>ftReceiver.report(),receiverUnit:()=>ftReceiver,receiverCandidates:ftReceiverCandidates,space:()=>ftSpace.report(),spaceMap:ftSpaceMap,spaceUnit:()=>ftSpace,localMargin:ftLocalMargin,spaceCandidate:ftSpatialCandidate,spaceChoices:()=>({...ftSpaceChoices}),policy:()=>({...ftPolicyStats,active:ftPolicyMode}),policySelect:ftPolicySelect,policyFeatures:ftPolicyFeatures,attack:()=>JSON.parse(JSON.stringify(ftAttackStats)),qualityShot:ftQualityShot,carryCandidate:ftCarryCandidate,phase:()=>JSON.parse(JSON.stringify(ftTemporalPhase)),pair:ftPairReading,neural:()=>({...ftNeuralStats,loaded:!!ftNeuralWeights}),loadNeural:ftLoadNeural,unloadNeural:ftUnloadNeural,predictNeural:neuralPredict,validateNeural:validateNeuralModel,width:()=>({...ftWidthStats,active:ftWidthMode}),widthSide:ftWidthSide,widthPenalty:ftWidthPenalty,joint:()=>JSON.parse(JSON.stringify(jmStats)),jointModes:()=>[...jmModes],depthCandidate:jmDepthCandidate,supportPair:jmSupportPair,complementCandidate:jmComplementCandidate,runCandidate:jmRunCandidate,lineCount:jmLineCount,fixCandidate:jmFixCandidate,boxCandidate:jmBoxCandidate,transitionCandidate:jmTransitionCandidate,causalIntercept:jmCausalIntercept,supportThreshold:jmSupportThreshold,jointOpen:jmOpen,lab:()=>JSON.parse(JSON.stringify(jlStats)),place:jlPlaceScenario,scenario:()=>jlScenario,labStart:jlStartScenario,labRunCandidate:jlRunCandidate,labWaitRelease:jlWaitRelease,labProgressChoice:jlProgressChoice,labCutback:jlCutback,labBoxCandidate:jlBoxCandidate,labShotCandidate:jlShotCandidate,seed:jxSetSeed,draw:jxDraw,sequence:()=>JSON.parse(JSON.stringify(jxStats)),early:jxEarly,controlAngle:jxControlAngle,continuity:jxContinuity,chain:v=>{jxChain=v;jxDecisionChain=v},breakPass:jxBreakPass,timedRun:jxTimedRun,unified:ftUnifiedStart,seedState:()=>jxSeed,decisionChain:()=>jxDecisionChain,resetMeasurement:()=>ftReset('Medición reiniciada',true)};\n";
 const api=new Function("document","requestAnimationFrame","Math","localStorage","return "+(script.slice(0,pos)+probe+script.slice(pos)).trimStart())(dom,()=>0,math,{getItem:()=>null,setItem:()=>{}});
 get('ft-enabled').checked=true;get('ft-enabled').onchange();
 if(config.active!==undefined)api.startHybrid(config.active,!!config.roles,!!config.collective,!!config.space,!!config.policy,config.attack||0,!!config.width,config.joint||[]);else api.enterFreeMode();for(const [id,val] of [['system-blue',config.blue],['system-red',config.red]]){const e=get(id);e.value=val;e.onchange({target:e})}
 return {api,get};
}

const extract=h=>h.match(/<script>([\s\S]*?)<\/script>/)[1];
const current=extract(readFileSync('index.html','utf8'));
const previous=extract(readFileSync('baseline.html','utf8'));
function assert(c,msg){if(!c)throw Error(msg);}
const results=[];
for(const c of [{seed:7101,blue:'4-3-3',red:'4-2-3-1'},{seed:7103,blue:'3-4-3',red:'3-5-2',active:false},{seed:7109,blue:'4-4-2',red:'4-3-3',active:false,joint:[153,173]}]){
 const a=boot(previous,c).api,b=boot(current,c).api,z=boot(current,c).api;
 [a,b,z].forEach(v=>v.seed(c.seed));
 assert(z.recordStart(),'start');
 for(let i=1;i<=720;i++){
  [a,b,z].forEach(v=>v.step());
  if(i%120===0)assert(a.snapshot()===b.snapshot()&&b.snapshot()===z.snapshot(),'parity '+i);
 }
 z.recordStop();const data=JSON.parse(z.recordJSON());
 assert(data.complete&&data.frames.length===31,'count '+data.frames.length);
 assert(data.frames.every(f=>f.players.length===22&&f.players.every(p=>[p.x,p.y,p.vx,p.vy,p.angle].every(Number.isFinite))),'players');
 assert(data.frames.slice(1).every((f,i)=>f.tick-data.frames[i].tick===24),'cadence');
 z.startSituation();assert(!z.recordStart(),'guided rejected');assert(z.recordJSON()!==null,'preserve');
 z.enterFreeMode();assert(z.recordStart(),'restart recording');z.startSituation();
 assert(JSON.parse(z.recordJSON()).complete,'reset stop');
 const b2=boot(current,c);assert(b2.api.recordStart(),'context start');const e=b2.get('system-blue');e.value=c.blue==='4-3-3'?'4-4-2':'4-3-3';e.onchange({target:e});b2.api.recordRender();assert(JSON.parse(b2.api.recordJSON()).complete,'formation stop');
 results.push({seed:c.seed,checkpoints:6,samples:data.frames.length,parity:true,cadence:true,reset:true,guidedRejected:true,formationStop:true});
}
console.log(JSON.stringify(results,null,2));
