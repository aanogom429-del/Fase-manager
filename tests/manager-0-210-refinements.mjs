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
 const probe="\nreturn {step:()=>{update(1/120);ftObserve()},mtPress,mtMark,mtWidth,mtSupport,mtCoverAccess,mtComplementSlots,enterFreeMode,playChoice,startSituation,enterDecisionMode, resetKickoff, snapshot:()=>JSON.stringify({elapsed,owner:owner?.id??null,bx,by,ballHeight,score,passes,shots,turnovers,stage,players:players.map(({el,...p})=>p)}), state:()=>({elapsed,restart:!!restart,flight:flight?.kind??null,stopped:matchStopped,live:!restart&&!matchStopped&&!!owner&&!flight,owner:owner?.t??null,carrier:owner?.id??null,ball:[bx,by,ballHeight],players:activePlayers().map(p=>({id:p.id,t:p.t,x:p.x,y:p.y,speed:p.speed,acc:p.acceleration,brake:p.braking,vx:p.vx,vy:p.vy,bodyAngle:p.bodyAngle,keeper:isKeeper(p)})),score:[...score],passes,shots,turnovers}),profile:(v,a,b)=>{for(const p of players){p.speed=Math.min(p.speed,v/(68/64));p.acceleration=Math.min(p.acceleration,a/(68/64));p.braking=Math.min(p.braking,b/(68/64))}}, shadow:()=>ftShadow.report(),hybrid:()=>({active:ftHybrid,support:ftSupportCount,phase:ftPhaseAudit,roles:ftRoleMode,collective:ftCollectiveMode,coord:{...ftCollectiveStats}}),startHybrid:ftStartHybrid,ball:()=>ftBall.report(),ballUnit:()=>ftBall,access:()=>ftAccess.report(),accessUnit:()=>ftAccess,search:ftSearchIntercept,accessArrival:arrivalTime,receiver:()=>ftReceiver.report(),receiverUnit:()=>ftReceiver,receiverCandidates:ftReceiverCandidates,space:()=>ftSpace.report(),spaceMap:ftSpaceMap,spaceUnit:()=>ftSpace,localMargin:ftLocalMargin,spaceCandidate:ftSpatialCandidate,spaceChoices:()=>({...ftSpaceChoices}),policy:()=>({...ftPolicyStats,active:ftPolicyMode}),policySelect:ftPolicySelect,policyFeatures:ftPolicyFeatures,attack:()=>JSON.parse(JSON.stringify(ftAttackStats)),qualityShot:ftQualityShot,carryCandidate:ftCarryCandidate,phase:()=>JSON.parse(JSON.stringify(ftTemporalPhase)),pair:ftPairReading,neural:()=>({...ftNeuralStats,loaded:!!ftNeuralWeights}),loadNeural:ftLoadNeural,unloadNeural:ftUnloadNeural,predictNeural:neuralPredict,validateNeural:validateNeuralModel,width:()=>({...ftWidthStats,active:ftWidthMode}),widthSide:ftWidthSide,widthPenalty:ftWidthPenalty,joint:()=>JSON.parse(JSON.stringify(jmStats)),jointModes:()=>[...jmModes],depthCandidate:jmDepthCandidate,supportPair:jmSupportPair,complementCandidate:jmComplementCandidate,runCandidate:jmRunCandidate,lineCount:jmLineCount,fixCandidate:jmFixCandidate,boxCandidate:jmBoxCandidate,transitionCandidate:jmTransitionCandidate,causalIntercept:jmCausalIntercept,supportThreshold:jmSupportThreshold,jointOpen:jmOpen,lab:()=>JSON.parse(JSON.stringify(jlStats)),place:jlPlaceScenario,scenario:()=>jlScenario,labStart:jlStartScenario,labRunCandidate:jlRunCandidate,labWaitRelease:jlWaitRelease,labProgressChoice:jlProgressChoice,labCutback:jlCutback,labBoxCandidate:jlBoxCandidate,labShotCandidate:jlShotCandidate,seed:jxSetSeed,draw:jxDraw,sequence:()=>JSON.parse(JSON.stringify(jxStats)),early:jxEarly,controlAngle:jxControlAngle,continuity:jxContinuity,chain:v=>{jxChain=v;jxDecisionChain=v},breakPass:jxBreakPass,timedRun:jxTimedRun,unified:ftUnifiedStart,seedState:()=>jxSeed,decisionChain:()=>jxDecisionChain,resetMeasurement:()=>ftReset('Medición reiniciada',true)};\n";
 const api=new Function("document","requestAnimationFrame","Math","localStorage","return "+(script.slice(0,pos)+probe+script.slice(pos)).trimStart())(dom,()=>0,math,{getItem:()=>null,setItem:()=>{}});
 get('ft-enabled').checked=true;get('ft-enabled').onchange();
 if(config.active!==undefined)api.startHybrid(config.active,!!config.roles,!!config.collective,!!config.space,!!config.policy,config.attack||0,!!config.width,config.joint||[]);else api.enterFreeMode();for(const [id,val] of [['system-blue',config.blue],['system-red',config.red]]){const e=get(id);e.value=val;e.onchange({target:e})}
 return {api,get};
}
const pct=(a,q)=>{if(!a.length)return null;const s=a.slice().sort((a,b)=>a-b),i=(s.length-1)*q,j=Math.floor(i);return s[j]+(s[Math.min(j+1,s.length-1)]-s[j])*(i-j)};


const cases=[{seed:9701,blue:'4-3-3',red:'4-2-3-1'},{seed:9719,blue:'4-4-2',red:'3-4-3'},{seed:9721,blue:'3-5-2',red:'4-3-3'}];
const modes={global:{active:false},coverage:{active:false,joint:[204]},complement:{active:false,joint:[207]},both:{active:false,joint:[204,207]}};
const metricKeys=['widthPoss','depthPoss','widthDef','depthDef','nearestMate','nearestRival','carrierPressure','supportAngle','supportDistance'];
const fresh=()=>({frames:0,...Object.fromEntries(metricKeys.map(k=>[k,{n:0,sum:0}]))});
function add(z,k,v){if(Number.isFinite(v)){z[k].n++;z[k].sum+=v;}}
const distance=(a,b)=>Math.hypot((a.x-b.x)*1.05,(a.y-b.y)*68/64);
function trial(script,c,mode){
 const {api}=boot(script,{...c,...modes[mode]});api.seed(c.seed);
 const zones={defensive:fresh(),middle:fresh(),attacking:fresh()};let samples=0,eligible=0,box=0,invalid=0;
 for(let tick=1;tick<=30*120;tick++){
  api.step();if(tick%24)continue;samples++;
  const f=api.state();if(!f.ball.every(Number.isFinite)||!f.players.every(p=>[p.x,p.y].every(Number.isFinite))){invalid++;continue;}
  if(!f.live||f.players.length!==22||f.ball[2]>1.5||f.ball[0]<0||f.ball[0]>100||f.ball[1]<0||f.ball[1]>64)continue;
  const ball={x:f.ball[0],y:f.ball[1]};
  const ordered=f.players.slice().sort((a,b)=>distance(a,ball)-distance(b,ball)||a.id-b.id);
  const holder=ordered[0],d0=distance(holder,ball),d1=distance(ordered[1],ball);
  if(d0>1.5||d1<d0+.5||holder.t!==f.owner||holder.id!==f.carrier)continue;
  if(f.players.filter(p=>p.t===0).length!==11||f.players.filter(p=>p.t===1).length!==11)continue;
  const x=(holder.t===0?ball.x:100-ball.x)*1.05,y=ball.y*68/64;
  const z=zones[x<35?'defensive':x<70?'middle':'attacking'];z.frames++;eligible++;
  if(x>=88.5&&Math.abs(y-34)<=20.16)box++;
  const out=f.players.filter(p=>!p.keeper);
  for(const t of [0,1]){
   const ps=out.filter(p=>p.t===t);if(ps.length!==10)continue;const suff=t===holder.t?'Poss':'Def';
   add(z,'width'+suff,(Math.max(...ps.map(p=>p.y))-Math.min(...ps.map(p=>p.y)))*68/64);
   add(z,'depth'+suff,(Math.max(...ps.map(p=>p.x))-Math.min(...ps.map(p=>p.x)))*1.05);
  }
  for(const p of out){
   add(z,'nearestMate',Math.min(...out.filter(q=>q.t===p.t&&q.id!==p.id).map(q=>distance(p,q))));
   add(z,'nearestRival',Math.min(...out.filter(q=>q.t!==p.t).map(q=>distance(p,q))));
  }
  add(z,'carrierPressure',Math.min(...f.players.filter(q=>q.t!==holder.t).map(q=>distance(holder,q))));
  const mates=out.filter(p=>p.t===holder.t&&p.id!==holder.id).sort((a,b)=>distance(a,holder)-distance(b,holder)||a.id-b.id);
  if(mates.length>=2){const [a,b]=mates;const dA=distance(a,holder),dB=distance(b,holder);if(dA*dB>0){
   const a1=Math.atan2((a.y-holder.y)*68/64,(a.x-holder.x)*1.05),a2=Math.atan2((b.y-holder.y)*68/64,(b.x-holder.x)*1.05);
   add(z,'supportAngle',Math.acos(Math.max(-1,Math.min(1,Math.cos(a1-a2))))*180/Math.PI);add(z,'supportDistance',distance(a,b));
  }}
 }
 const f=api.state(),joint=api.joint(),lab=api.lab(),errors=api.shadow().stats.errors+lab.errors+api.sequence().errors+Object.values(joint).reduce((s,r)=>s+r.errors,0);api.startSituation();
 return {seed:c.seed,mode,seconds:f.elapsed,samples,eligible,box,zones,shots:f.shots,passes:f.passes,turnovers:f.turnovers,progress:lab.progressReceipts,thirdEntries:lab.thirdEntries,boxEntries:lab.boxEntries,joint:Object.fromEntries([204,207].map(v=>[v,joint[v]])),invalid,errors,restored:!api.hybrid().active&&!api.jointModes().length};
}
const script=readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];

function unit(script){
 const {api}=boot(script,{seed:9701,blue:'4-3-3',red:'4-3-3',active:false});
 const view={uncertainty:.1,rivals:[{id:80,x:90,y:50,radius:0}]};
 const holder={id:99,t:0,x:30,y:32,bodyAngle:0};
 const mk=(id,x,y)=>({id,t:0,x,y,bodyAngle:Math.atan2(holder.y-y,holder.x-x)});
 const front=mk(91,40,30),front2=mk(92,37,24),rear=mk(93,27,42);
 const value=p=>p.id===93?9:10;
 const out=api.mtComplementSlots([front,front2],[front,front2,rear],holder,value,view);
 if(!out||!out.includes(rear)||out.filter(p=>p===front||p===front2).length!==1)throw Error('complement positive');
 if(api.mtComplementSlots([front,rear],[front,front2,rear],holder,value,view)||api.mtComplementSlots([front,front2],[front,front2,{...rear,bodyAngle:rear.bodyAngle+Math.PI}],holder,value,view)||api.mtComplementSlots([front,front2],[front,front2,rear],holder,value,{...view,uncertainty:.9}))throw Error('complement negative');
 const p={id:9,t:0,x:35,y:40,bodyAngle:-.7},base={x:33,y:40},ball={x:45,y:32},press={x:42,y:32};
 const q=api.mtCoverAccess(p,base,ball,press,view);
 if(!q||Math.hypot(q.x-base.x,q.y-base.y)>2.50001)throw Error('cover positive');
 if(api.mtCoverAccess(p,base,ball,null,view)||api.mtCoverAccess({...p,bodyAngle:2.4},base,ball,press,view)||api.mtCoverAccess(p,base,ball,press,{...view,uncertainty:.9}))throw Error('cover negative');
 return {complementPositive:true,complementAlreadyBalanced:true,complementHidden:true,complementUncertain:true,coverBounded:true,coverMissingPress:true,coverBlind:true,coverUncertain:true};
}

if(process.argv[2]==='unit'){console.log(JSON.stringify(unit(script)));}else{
const i=Number(process.argv[2]);if(!cases[i])throw Error('case index 0–4 required');
console.log(JSON.stringify((process.argv[3]?[process.argv[3]]:Object.keys(modes)).map(m=>trial(script,cases[i],m)),null,2));

}
