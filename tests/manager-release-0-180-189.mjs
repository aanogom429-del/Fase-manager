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
 const probe="\nreturn {step:()=>{update(1/120);ftObserve()},enterFreeMode,playChoice,startSituation,enterDecisionMode, resetKickoff, snapshot:()=>JSON.stringify({elapsed,owner:owner?.id??null,bx,by,ballHeight,score,passes,shots,turnovers,stage,players:players.map(({el,...p})=>p)}), state:()=>({elapsed,live:!restart&&!matchStopped&&!!owner&&!flight,owner:owner?.t??null,carrier:owner?.id??null,ball:[bx,by,ballHeight],players:activePlayers().map(p=>({id:p.id,t:p.t,x:p.x,y:p.y,speed:p.speed,acc:p.acceleration,brake:p.braking})),score:[...score],passes,shots,turnovers}),profile:(v,a,b)=>{for(const p of players){p.speed=Math.min(p.speed,v/(68/64));p.acceleration=Math.min(p.acceleration,a/(68/64));p.braking=Math.min(p.braking,b/(68/64))}}, shadow:()=>ftShadow.report(),hybrid:()=>({active:ftHybrid,support:ftSupportCount,phase:ftPhaseAudit,roles:ftRoleMode,collective:ftCollectiveMode,coord:{...ftCollectiveStats}}),startHybrid:ftStartHybrid,ball:()=>ftBall.report(),ballUnit:()=>ftBall,access:()=>ftAccess.report(),accessUnit:()=>ftAccess,search:ftSearchIntercept,accessArrival:arrivalTime,receiver:()=>ftReceiver.report(),receiverUnit:()=>ftReceiver,receiverCandidates:ftReceiverCandidates,space:()=>ftSpace.report(),spaceMap:ftSpaceMap,spaceUnit:()=>ftSpace,localMargin:ftLocalMargin,spaceCandidate:ftSpatialCandidate,spaceChoices:()=>({...ftSpaceChoices}),policy:()=>({...ftPolicyStats,active:ftPolicyMode}),policySelect:ftPolicySelect,policyFeatures:ftPolicyFeatures,attack:()=>JSON.parse(JSON.stringify(ftAttackStats)),qualityShot:ftQualityShot,carryCandidate:ftCarryCandidate,phase:()=>JSON.parse(JSON.stringify(ftTemporalPhase)),pair:ftPairReading,neural:()=>({...ftNeuralStats,loaded:!!ftNeuralWeights}),loadNeural:ftLoadNeural,unloadNeural:ftUnloadNeural,predictNeural:neuralPredict,validateNeural:validateNeuralModel,width:()=>({...ftWidthStats,active:ftWidthMode}),widthSide:ftWidthSide,widthPenalty:ftWidthPenalty,joint:()=>JSON.parse(JSON.stringify(jmStats)),jointModes:()=>[...jmModes],depthCandidate:jmDepthCandidate,supportPair:jmSupportPair,complementCandidate:jmComplementCandidate,runCandidate:jmRunCandidate,lineCount:jmLineCount,fixCandidate:jmFixCandidate,boxCandidate:jmBoxCandidate,transitionCandidate:jmTransitionCandidate,causalIntercept:jmCausalIntercept,supportThreshold:jmSupportThreshold,jointOpen:jmOpen,lab:()=>JSON.parse(JSON.stringify(jlStats)),place:jlPlaceScenario,scenario:()=>jlScenario,labStart:jlStartScenario,labRunCandidate:jlRunCandidate,labWaitRelease:jlWaitRelease,labProgressChoice:jlProgressChoice,labCutback:jlCutback,labBoxCandidate:jlBoxCandidate,labShotCandidate:jlShotCandidate,seed:jxSetSeed,draw:jxDraw,sequence:()=>JSON.parse(JSON.stringify(jxStats)),early:jxEarly,controlAngle:jxControlAngle,continuity:jxContinuity,chain:v=>{jxChain=v;jxDecisionChain=v},breakPass:jxBreakPass,timedRun:jxTimedRun,unified:ftUnifiedStart,seedState:()=>jxSeed,decisionChain:()=>jxDecisionChain,resetMeasurement:()=>ftReset('Medición reiniciada',true)};\n";
 const api=new Function("document","requestAnimationFrame","Math","localStorage","return "+(script.slice(0,pos)+probe+script.slice(pos)).trimStart())(dom,()=>0,math,{getItem:()=>null,setItem:()=>{}});
 get('ft-enabled').checked=true;get('ft-enabled').onchange();
 if(config.active!==undefined)api.startHybrid(config.active,!!config.roles,!!config.collective,!!config.space,!!config.policy,config.attack||0,!!config.width,config.joint||[]);else api.enterFreeMode();for(const [id,val] of [['system-blue',config.blue],['system-red',config.red]]){const e=get(id);e.value=val;e.onchange({target:e})}
 return {api,get};
}
const pct=(a,q)=>{if(!a.length)return null;const s=a.slice().sort((a,b)=>a-b),i=(s.length-1)*q,j=Math.floor(i);return s[j]+(s[Math.min(j+1,s.length-1)]-s[j])*(i-j)};
function evaluate(script,config,cap,secs=15){
 const {api,get}=boot(script,config);if(cap)api.profile(...cap);if(config.seeded)api.seed(config.seed);
 let prior=null,vel=null;const metrics={speed:[],acceleration:[],speed_gain:[],braking:[],width_possession:[],depth_possession:[],width_defense:[],depth_defense:[],dist_ball:[]};
 let total=0,valid=0;
 for(let k=1;k<=secs*120;k++){
  api.step();if(k%24)continue;total++;
  const f=api.state(),ok=f.live&&f.ball[2]<=1.5&&[0,1].includes(f.owner);
  if(!ok){prior=null;vel=null;continue;}
  valid++;const cur=new Map(f.players.map(p=>[p.id,[p.x*1.05,p.y*(68/64),p.t]])),next=new Map();
  for(const [id,p] of cur){
   metrics.dist_ball.push(Math.hypot(p[0]-f.ball[0]*1.05,p[1]-f.ball[1]*(68/64)));
   const q=prior?.get(id);if(!q)continue;const v=[(p[0]-q[0])/.2,(p[1]-q[1])/.2],s=Math.hypot(...v);if(s>12)continue;
   metrics.speed.push(s);next.set(id,v);const old=vel?.get(id);if(!old)continue;
   metrics.acceleration.push(Math.hypot(v[0]-old[0],v[1]-old[1])/.2);const delta=(s-Math.hypot(...old))/.2;if(delta>0)metrics.speed_gain.push(delta);if(delta<0)metrics.braking.push(-delta);
  }
  for(const t of [0,1]){const arr=[...cur.values()].filter(p=>p[2]===t);if(arr.length<9)continue;const suffix=t===f.owner?'possession':'defense';metrics['width_'+suffix].push(Math.max(...arr.map(p=>p[1]))-Math.min(...arr.map(p=>p[1])));metrics['depth_'+suffix].push(Math.max(...arr.map(p=>p[0]))-Math.min(...arr.map(p=>p[0])))}
  prior=cur;vel=next;
 }
 const summary=Object.fromEntries(Object.entries(metrics).map(([k,a])=>[k,{n:a.length,p50:pct(a,.5),p90:pct(a,.9),p95:pct(a,.95),p99:pct(a,.99)}]));
 const state=api.state(),s=api.shadow().stats;
 const hy=api.hybrid(),sp=api.space(),choices=api.spaceChoices(),policy=api.policy(),receiver=api.receiver().stats,attack=api.attack(),width=api.width(),joint=api.joint();api.startSituation();const restored=api.state().players.every(p=>p.acc>=18&&p.brake>=28)&&!api.hybrid().active;
 return {joint,width,attack,policy,receiver,space:sp.stats,choices,hybrid:hy,restored,summary,metrics,total,valid,score:state.score,passes:state.passes,shots:state.shots,turnovers:state.turnovers,shadow:{n:s.players,ridge:s.players?s.sumRidge/s.players:null,velocity:s.players?s.sumVelocity/s.players:null,errors:s.errors},finite:state.players.every(p=>[p.x,p.y].every(Number.isFinite)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=64)};
}
const real={speed:[2.1506,4.5511,5.3465,6.8425],acceleration:[1.0607,3.0208,3.9528,6],speed_gain:[.554,1.8924,2.5059,4.0081],braking:[.5355,1.9469,2.7353,4.6684],width_possession:[48.9,62.67,64.63,66.5],depth_possession:[52.67,64.26,68.47,76.3829],width_defense:[37.71,45.54,47.69,53.2929],depth_defense:[53.28,67.86,72.21,78.4029],dist_ball:[25.0941,46.8876,52.8894,68.1832]};
function loss(s,keys){let a=[];for(const k of keys)for(const [i,q] of [50,90,95,99].entries()){const x=s[k]['p'+q],r=real[k][i];if(x===null)return Infinity;a.push(Math.abs(Math.log((x+.1)/(r+.1))))}return a.reduce((a,b)=>a+b,0)/a.length}
function combine(rows){const summary={};for(const k of Object.keys(real)){const arr=rows.flatMap(r=>r.metrics[k]);summary[k]={n:arr.length,p50:pct(arr,.5),p90:pct(arr,.9),p95:pct(arr,.95),p99:pct(arr,.99)}}return {summary,kinematicLoss:loss(summary,['speed','acceleration','speed_gain','braking']),spatialLoss:loss(summary,['width_possession','depth_possession','width_defense','depth_defense','dist_ball']),runs:rows.map(({metrics,...r})=>r)}}














const labCases=[
 {name:'buildup',side:0,seed:4201,blue:'4-3-3',red:'4-4-2'},
 {name:'progression',side:1,seed:4207,blue:'3-5-2',red:'4-2-3-1'},
 {name:'flank',side:0,seed:4211,blue:'3-4-3',red:'4-3-3'},
 {name:'finish',side:0,seed:4217,blue:'4-3-3',red:'4-4-2'},
 {name:'blocked',side:1,seed:4219,blue:'4-2-3-1',red:'3-5-2'}
];
function labRun(script,i,modes=[],secs=12,override={}){
 const c={...labCases[i],...override},{api}=boot(script,{...c,active:false,joint:modes});
 api.place(c.name,c.side);api.seed(c.seed);
 const initial=api.state(),initialBall=initial.ball;
 let finite=true,violations=0;
 for(let k=0;k<secs*120;k++){api.step();const f=api.state();if(!f.players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y))||!f.ball.every(Number.isFinite))finite=false;if(f.players.some(p=>p.x<0||p.x>100||p.y<0||p.y>64))violations++;}
 const result={case:c.name,side:c.side,seed:c.seed,modes,seconds:secs,initialBall,finite,violations,lab:api.lab(),sequence:api.sequence(),joint:api.joint(),final:api.state(),shadow:api.shadow().stats,space:api.space().stats};
 api.startSituation();result.restored=api.jointModes().length===0&&api.scenario()==='free'&&!api.hybrid().active;
 if(!finite||violations||result.lab.errors||result.shadow.errors||result.space.errors||!result.restored)throw Error('safety '+c.name);
 return result;
}
function labUnit(script){
 const {api}=boot(script,{seed:5,blue:'4-3-3',red:'4-3-3',active:false});api.place('finish',0);const a=api.state();api.place('finish',1);const b=api.state();
 if(a.owner!==0||b.owner!==1||Math.abs(a.ball[0]+b.ball[0]-100)>1e-9||Math.abs(a.ball[1]+b.ball[1]-64)>1e-9||a.players.length!==22||b.players.length!==22)throw Error('mirrored setup');
 let reject=false;try{api.place('bad',0)}catch(_){reject=true;}if(!reject)throw Error('bad case');
 api.startSituation();if(api.scenario()!=='free'||api.lab().decisions)throw Error('reset');
 return {mirrored:true,invalid_rejected:true,reset:true};
}


function offenseUnit(script){
 const {api}=boot(script,{seed:5,blue:'4-3-3',red:'4-3-3',active:false});
 const p={id:99,n:10,t:0,x:30,y:32,bodyAngle:0,vx:0,vy:0,speed:8,acceleration:5,braking:6,turnRate:3,reactionDelay:0,cool:0,role:'striker',formation:'4-3-3'};
 const mk=(id,x,y)=>{const a={...p,id,n:id,x,y,role:'midfielder',bodyAngle:Math.atan2(p.y-y,p.x-x)};return {...a,actual:a,memoryAge:0};};
 const a=mk(1,37,32),b=mk(2,44,32),view={rivals:[{id:80,x:10,y:32,radius:0}],uncertainty:.1};
 const tests={};function ok(k,v){if(!v)throw Error('fixture '+k);tests[k]=true;}
 const runner={...p,x:50},ball={x:40,y:32},base={x:51,y:26},rv={rivals:[{id:80,x:90,y:50,radius:0}],uncertainty:.1};
 ok(163,!!api.labRunCandidate(runner,base,ball,rv,[mk(3,44,35)],[])&&!api.labRunCandidate({...runner,role:'fullback'},base,ball,rv,[mk(3,44,35)],[]));
 ok(164,api.labWaitRelease(p,[a,b],view,.5)?.id===b.id&&!api.labWaitRelease(p,[a,b],view,.2)&&!api.labWaitRelease(p,[{...b,memoryAge:.3}],view,.5));
 const pool=[{m:a,value:10},{m:b,value:9}];
 ok(165,api.labProgressChoice(p,a,pool,view,[])?.id===b.id&&!api.labProgressChoice(p,a,pool,{rivals:[],uncertainty:1},[]));
 const wide={...p,x:82,y:10,bodyAngle:Math.PI/2},receiver=mk(4,80,32);
 ok(166,api.labCutback(wide,[receiver],rv)?.id===4&&!api.labCutback({...wide,y:32},[receiver],rv));
 ok(167,!!api.labBoxCandidate(runner,{x:86,y:32},{x:76,y:32},[{x:85,y:35}])&&!api.labBoxCandidate(runner,{x:86,y:32},ball,[{x:85,y:35}]));
 const shooter={...p,x:85},goal={x:100,y:32,clearance:4};
 ok(168,api.labShotCandidate(shooter,goal,15,0,7,rv)&&!api.labShotCandidate(shooter,{...goal,clearance:1},15,0,7,rv)&&!api.labShotCandidate({...shooter,bodyAngle:Math.PI},goal,15,0,7,rv));
 return tests;
}
function shotReplicate(script,caseIndex,seeds){return seeds.flatMap((seed,i)=>[[],[168]].map(m=>labRun(script,caseIndex,m,3,{seed,side:i%2})));}


function sequenceUnit(script){
 const {api}=boot(script,{seed:7,blue:'4-3-3',red:'4-3-3',active:false});
 api.seed(123);const a=[api.draw('shot_error',1),api.draw('shot_error',1)];
 api.seed(123);for(let i=0;i<20;i++)api.draw('pass_choice',1);const b=[api.draw('shot_error',1),api.draw('shot_error',1)];
 if(JSON.stringify(a)!==JSON.stringify(b)||a[0]===a[1])throw Error('stream separation');
 const p={id:99,n:10,t:0,x:30,y:32,bodyAngle:0,vx:0,vy:0,speed:8,acceleration:5,braking:6,turnRate:3,reactionDelay:0,cool:0,role:'midfielder',formation:'4-3-3',controlError:0};
 const mk=(id,x,y)=>{const a={...p,id,n:id,x,y,bodyAngle:Math.atan2(p.y-y,p.x-x)};return {...a,actual:a,memoryAge:0};};
 const m=mk(1,40,32),view={rivals:[{id:80,x:10,y:32,radius:0}],uncertainty:.1};
 if(api.early(p,[m],view,.5)?.id!==1||api.early(p,[m],view,.1))throw Error('early');
 api.chain({a:2,b:99,t:0,time:0,fromX:20,toX:30});
 if(api.continuity(p,[m],view,.4)?.id!==1||api.continuity(p,[m],view,.8))throw Error('continuity');
 const f={kind:'pass',t:0};if(api.controlAngle(p,f,view)?.angle!==0||api.controlAngle({...p,controlError:Math.PI},f,view))throw Error('control');
 const r=labRun(script,3,[],3,{seed:4701});
 const s=r.sequence;if(s.shots!==s.shotGoals+s.shotSaved+s.shotBlocked+s.shotOut+s.shotOther+s.shotCensored&&s.shots!==s.shotGoals+s.shotSaved+s.shotBlocked+s.shotOut+s.shotOther+s.shotCensored+1)throw Error('shot accounting');
 return {stream_separation:true,early:true,continuity:true,control:true,shot_accounting:true};
}
function paired(script,i,modes,seed,secs=12,side=labCases[i].side){return [[],modes].map(m=>labRun(script,i,m,secs,{seed,side}));}


const releaseCases=[{seed:5101,blue:'4-3-3',red:'4-2-3-1'},{seed:5107,blue:'4-4-2',red:'3-5-2'},{seed:5113,blue:'3-4-3',red:'4-3-3'}];
function releaseRun(script,i,mode,secs=40){
 const configs={original:{},global:{active:false},roles:{active:false,roles:true},rupture:{active:false,joint:[153]},continuity:{active:false,joint:[173]},access:{active:false,joint:[158]},hybrid:{active:false,joint:process.argv[5]==='replication'?[153,173]:[153,158,173]},support:{active:true}};
 const row=evaluate(script,{...releaseCases[i],...configs[mode],seeded:true},null,secs);
 const {metrics,...r}=row;
 return {mode,seed:releaseCases[i].seed,seconds:secs,...r,kin:loss(r.summary,['speed','acceleration','speed_gain','braking']),spatial:loss(r.summary,['width_possession','depth_possession','width_defense','depth_defense','dist_ball']),widthMean:metrics.width_possession.reduce((a,b)=>a+b,0)/metrics.width_possession.length,depthMean:metrics.depth_possession.reduce((a,b)=>a+b,0)/metrics.depth_possession.length};
}


function releaseUnit(script){
 const {api,get}=boot(script,{seed:5209,blue:'4-3-3',red:'4-2-3-1'});
 api.unified(false);if(!api.hybrid().active||api.jointModes().length||!get('ft-enabled').checked)throw Error('reference');
 api.unified(true);if(JSON.stringify(api.jointModes())!=='[153,173]')throw Error('experimental scope');
 api.seed(99);for(let i=0;i<120;i++)api.step();
 api.startSituation();if(api.hybrid().active||api.jointModes().length||api.seedState()!==null||!api.state().players.every(p=>p.acc>=18&&p.brake>=28))throw Error('rollback');
 api.unified(true);api.seed(42);api.enterDecisionMode();if(api.hybrid().active||api.jointModes().length||api.seedState()!==null)throw Error('guided rollback');
 return {reference:true,explicit_two_modes:true,rollback:true,guided_reset:true};
}


function observerIsolation(script){
 const {api,get}=boot(script,{seed:5101,blue:'4-3-3',red:'4-2-3-1',active:false,joint:[153,173]});
 api.seed(5101);const row={a:1,b:2,t:0,time:0};api.chain(row);
 get('ft-enabled').checked=false;get('ft-enabled').onchange();
 if(api.decisionChain()!==row)throw Error('observer toggle erased decision state');
 api.resetMeasurement();if(api.decisionChain()!==row)throw Error('measurement reset erased decision state');
 api.startSituation();if(api.decisionChain()!==null)throw Error('decision state survived rollback');
 return true;
}

const script=readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];if(process.argv[2]==='unit')console.log(JSON.stringify({lifecycle:releaseUnit(script),observerIsolation:observerIsolation(script)}));else {if(process.argv[5]==='replication') {releaseCases[0]={seed:5209,blue:'4-2-3-1',red:'3-5-2'};releaseCases[1]={seed:5219,blue:'4-4-2',red:'3-4-3'};releaseCases[2]={seed:5231,blue:'3-5-2',red:'4-3-3'};}console.log(JSON.stringify(releaseRun(script,Number(process.argv[2]||0),process.argv[3]||'global',Number(process.argv[4]||40)),null,2));}