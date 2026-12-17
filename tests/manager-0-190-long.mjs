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
 const probe="\nreturn {step:()=>{update(1/120);ftObserve()},enterFreeMode,playChoice,startSituation,enterDecisionMode, resetKickoff, snapshot:()=>JSON.stringify({elapsed,owner:owner?.id??null,bx,by,ballHeight,score,passes,shots,turnovers,stage,players:players.map(({el,...p})=>p)}), state:()=>({elapsed,restart:!!restart,flight:flight?.kind??null,stopped:matchStopped,live:!restart&&!matchStopped&&!!owner&&!flight,owner:owner?.t??null,carrier:owner?.id??null,ball:[bx,by,ballHeight],players:activePlayers().map(p=>({id:p.id,t:p.t,x:p.x,y:p.y,speed:p.speed,acc:p.acceleration,brake:p.braking,vx:p.vx,vy:p.vy,bodyAngle:p.bodyAngle,keeper:isKeeper(p)})),score:[...score],passes,shots,turnovers}),profile:(v,a,b)=>{for(const p of players){p.speed=Math.min(p.speed,v/(68/64));p.acceleration=Math.min(p.acceleration,a/(68/64));p.braking=Math.min(p.braking,b/(68/64))}}, shadow:()=>ftShadow.report(),hybrid:()=>({active:ftHybrid,support:ftSupportCount,phase:ftPhaseAudit,roles:ftRoleMode,collective:ftCollectiveMode,coord:{...ftCollectiveStats}}),startHybrid:ftStartHybrid,ball:()=>ftBall.report(),ballUnit:()=>ftBall,access:()=>ftAccess.report(),accessUnit:()=>ftAccess,search:ftSearchIntercept,accessArrival:arrivalTime,receiver:()=>ftReceiver.report(),receiverUnit:()=>ftReceiver,receiverCandidates:ftReceiverCandidates,space:()=>ftSpace.report(),spaceMap:ftSpaceMap,spaceUnit:()=>ftSpace,localMargin:ftLocalMargin,spaceCandidate:ftSpatialCandidate,spaceChoices:()=>({...ftSpaceChoices}),policy:()=>({...ftPolicyStats,active:ftPolicyMode}),policySelect:ftPolicySelect,policyFeatures:ftPolicyFeatures,attack:()=>JSON.parse(JSON.stringify(ftAttackStats)),qualityShot:ftQualityShot,carryCandidate:ftCarryCandidate,phase:()=>JSON.parse(JSON.stringify(ftTemporalPhase)),pair:ftPairReading,neural:()=>({...ftNeuralStats,loaded:!!ftNeuralWeights}),loadNeural:ftLoadNeural,unloadNeural:ftUnloadNeural,predictNeural:neuralPredict,validateNeural:validateNeuralModel,width:()=>({...ftWidthStats,active:ftWidthMode}),widthSide:ftWidthSide,widthPenalty:ftWidthPenalty,joint:()=>JSON.parse(JSON.stringify(jmStats)),jointModes:()=>[...jmModes],depthCandidate:jmDepthCandidate,supportPair:jmSupportPair,complementCandidate:jmComplementCandidate,runCandidate:jmRunCandidate,lineCount:jmLineCount,fixCandidate:jmFixCandidate,boxCandidate:jmBoxCandidate,transitionCandidate:jmTransitionCandidate,causalIntercept:jmCausalIntercept,supportThreshold:jmSupportThreshold,jointOpen:jmOpen,lab:()=>JSON.parse(JSON.stringify(jlStats)),place:jlPlaceScenario,scenario:()=>jlScenario,labStart:jlStartScenario,labRunCandidate:jlRunCandidate,labWaitRelease:jlWaitRelease,labProgressChoice:jlProgressChoice,labCutback:jlCutback,labBoxCandidate:jlBoxCandidate,labShotCandidate:jlShotCandidate,seed:jxSetSeed,draw:jxDraw,sequence:()=>JSON.parse(JSON.stringify(jxStats)),early:jxEarly,controlAngle:jxControlAngle,continuity:jxContinuity,chain:v=>{jxChain=v;jxDecisionChain=v},breakPass:jxBreakPass,timedRun:jxTimedRun,unified:ftUnifiedStart,seedState:()=>jxSeed,decisionChain:()=>jxDecisionChain,resetMeasurement:()=>ftReset('Medición reiniciada',true)};\n";
 const api=new Function("document","requestAnimationFrame","Math","localStorage","return "+(script.slice(0,pos)+probe+script.slice(pos)).trimStart())(dom,()=>0,math,{getItem:()=>null,setItem:()=>{}});
 get('ft-enabled').checked=true;get('ft-enabled').onchange();
 if(config.active!==undefined)api.startHybrid(config.active,!!config.roles,!!config.collective,!!config.space,!!config.policy,config.attack||0,!!config.width,config.joint||[]);else api.enterFreeMode();for(const [id,val] of [['system-blue',config.blue],['system-red',config.red]]){const e=get(id);e.value=val;e.onchange({target:e})}
 return {api,get};
}
const pct=(a,q)=>{if(!a.length)return null;const s=a.slice().sort((a,b)=>a-b),i=(s.length-1)*q,j=Math.floor(i);return s[j]+(s[Math.min(j+1,s.length-1)]-s[j])*(i-j)};

const cases=[
 {seed:6101,blue:'4-3-3',red:'4-2-3-1'},
 {seed:6113,blue:'4-2-3-1',red:'4-4-2'},
 {seed:6121,blue:'4-4-2',red:'3-4-3'},
 {seed:6131,blue:'3-4-3',red:'3-5-2'},
 {seed:6143,blue:'3-5-2',red:'4-3-3'}
];
const modes={original:{},global:{active:false},rupture:{active:false,joint:[153]},continuity:{active:false,joint:[173]},combined:{active:false,joint:[153,173]}};
const seconds=90;
function trial(script,c,mode){
 const {api}=boot(script,{...c,...modes[mode]});
 api.seed(c.seed);
 const counts={controlled:0,flight:0,restart:0,other:0,stopped:0,team:[0,0],third:[0,0],box:[0,0],radial:[0,0,0],radialTransitions:0,radialPairs:0,controlSwitches:0,teamChangeSamples:0,adjacentControlled:0,orientationSamples:0,frontBall:0};
 const metrics={widthPoss:[],depthPoss:[],widthDef:[],depthDef:[],nearestMate:[],nearestRival:[],supportAngle:[],supportDistance:[],speed:[],acceleration:[],speedGain:[],braking:[]};
 let previous=null,vel=null,previousOwner=null,violations=0,invalid=0,steps=0,stoppedEarly=false;
 const dist=(a,b)=>Math.hypot((a.x-b.x)*1.05,(a.y-b.y)*68/64);
 for(let tick=1;tick<=seconds*120;tick++){
  api.step();steps++;
  const f=api.state();if(!f.ball.every(Number.isFinite)||!f.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)))invalid++;
  if(f.players.some(p=>p.x<0||p.x>100||p.y<0||p.y>64))violations++;
  if(f.stopped){stoppedEarly=true;break;}if(tick%24)continue;
  if(!f.live||f.ball[2]>1.5||![0,1].includes(f.owner)){
   if(f.restart)counts.restart++;else if(f.flight)counts.flight++;else counts.other++;
   previous=null;vel=null;previousOwner=null;continue;
  }
  counts.controlled++;counts.team[f.owner]++;
  const advance=f.owner===0?f.ball[0]:100-f.ball[0];
  if(advance>=100*2/3)counts.third[f.owner]++;
  if(advance>=100-16.5/1.05&&Math.abs(f.ball[1]-32)<=20.16/(68/64))counts.box[f.owner]++;
  const ball={x:f.ball[0],y:f.ball[1]},cur=new Map(),nextVel=new Map();
  const roster=f.players.map(p=>p.id).sort((a,b)=>a-b).join(',');
  const same=previous&&previous.roster===roster&&previous.owner===f.owner;
  if(previousOwner!==null){counts.adjacentControlled++;if(previousOwner!==f.owner)counts.teamChangeSamples++;}
  previousOwner=f.owner;
  for(const p of f.players){
   const db=dist(p,ball),bin=db<=5?0:db<=20?1:2;
   counts.radial[bin]++;cur.set(p.id,{...p,bin});
   if(same){const q=previous.cur.get(p.id);if(q){counts.radialPairs++;if(q.bin!==bin)counts.radialTransitions++;
    const v=[(p.x-q.x)*1.05/.2,(p.y-q.y)*(68/64)/.2],s=Math.hypot(...v);
    if(s<=12){metrics.speed.push(s);nextVel.set(p.id,v);const old=vel?.get(p.id);if(old){metrics.acceleration.push(Math.hypot(v[0]-old[0],v[1]-old[1])/.2);const dv=(s-Math.hypot(...old))/.2;if(dv>0)metrics.speedGain.push(dv);if(dv<0)metrics.braking.push(-dv);}}
   }}
   if(!p.keeper){
    const mates=f.players.filter(q=>q.id!==p.id&&q.t===p.t&&!q.keeper),rivals=f.players.filter(q=>q.t!==p.t&&!q.keeper);
    if(mates.length)metrics.nearestMate.push(Math.min(...mates.map(q=>dist(p,q))));
    if(rivals.length)metrics.nearestRival.push(Math.min(...rivals.map(q=>dist(p,q))));
    if(db>0.5){counts.orientationSamples++;const a=Math.atan2(ball.y-p.y,ball.x-p.x)-p.bodyAngle;if(Math.cos(a)>=0)counts.frontBall++;}
   }
  }
  for(const t of [0,1]){const ps=f.players.filter(p=>p.t===t&&!p.keeper);if(ps.length<2)continue;const w=(Math.max(...ps.map(p=>p.y))-Math.min(...ps.map(p=>p.y)))*68/64,d=(Math.max(...ps.map(p=>p.x))-Math.min(...ps.map(p=>p.x)))*1.05;metrics[t===f.owner?'widthPoss':'widthDef'].push(w);metrics[t===f.owner?'depthPoss':'depthDef'].push(d);}
  const owner=f.players.find(p=>p.id===f.carrier);
  if(owner){const mates=f.players.filter(q=>q.t===owner.t&&q.id!==owner.id&&!q.keeper).sort((a,b)=>dist(a,owner)-dist(b,owner)||a.id-b.id);if(mates.length>=2){const [a,b]=mates;metrics.supportDistance.push(dist(a,b));const da=Math.atan2((a.y-owner.y)*68/64,(a.x-owner.x)*1.05),db=Math.atan2((b.y-owner.y)*68/64,(b.x-owner.x)*1.05);metrics.supportAngle.push(Math.acos(Math.max(-1,Math.min(1,Math.cos(da-db))))*180/Math.PI);}}
  previous={cur,roster,owner:f.owner};vel=nextVel;
 }
 const state=api.state(),lab=api.lab(),seq=api.sequence(),joint=api.joint(),phase=api.phase(),shadow=api.shadow().stats;
 const stat=a=>({n:a.length,mean:a.length?a.reduce((s,v)=>s+v,0)/a.length:null,p50:pct(a,.5),p90:pct(a,.9)});
 const row={seed:c.seed,blue:c.blue,red:c.red,mode,seconds:state.elapsed,steps,counts,metrics:Object.fromEntries(Object.entries(metrics).map(([k,a])=>[k,stat(a)])),passes:state.passes,shots:state.shots,turnovers:state.turnovers,score:state.score,lab,sequence:seq,joint:Object.fromEntries([153,173].map(k=>[k,joint[k]])),phase,shadow:{n:shadow.players,errors:shadow.errors},invalid,violations,stoppedEarly};
 api.startSituation();row.restored=!api.hybrid().active&&!api.jointModes().length&&api.seedState()===null;
 row.safe=!invalid&&!violations&&!shadow.errors&&!lab.errors&&!seq.errors&&row.restored&&!stoppedEarly;
 return row;
}
const script=readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const i=Number(process.argv[2]);if(!Number.isInteger(i)||!cases[i])throw Error('case index 0–4 required');
const selected=process.argv[3]?[process.argv[3]]:Object.keys(modes);
if(selected.some(m=>!Object.hasOwn(modes,m)))throw Error('unknown mode');
console.log(JSON.stringify(selected.map(m=>trial(script,cases[i],m)),null,2));
