// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,lossPending:fm760Loss}),fmPhysicalLabel,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
const instrument=src.replace(marker,expose);
if(instrument===src)throw Error('instrumentation');
function env(){
 const nodes={};
 class E{constructor(){this.style={};this.dataset={};this.children=[];this.hidden=false;this.textContent='';this.value='';}setAttribute(k,v){this[k]=v;}append(...v){this.children.push(...v);}appendChild(v){this.append(v);}replaceChildren(...v){this.children=v;}querySelectorAll(){return this.children;}insertAdjacentElement(_,e){if(e.id)nodes[e.id]=e;}insertAdjacentHTML(){}}
 const document={head:new E(),getElementById:id=>nodes[id]||(nodes[id]=new E()),createElement:()=>new E()},logs=[];
 new Function('document','requestAnimationFrame','fetch','console',instrument)(document,()=>{},async()=>({ok:false}),{error:(...a)=>logs.push(a.map(String).join(' '))});
 return {e:globalThis.__engine,logs,nodes};
}
let count=0;function check(v,m){if(!v)throw Error(m);count++;}
const results=[];
const pair=process.argv[5]==="observer"?["defense749","observe765"]:process.argv[5]==="repeat"?["observe765","observe765"]:["transition770","transition780"];
for(const preset of pair)for(const t of [0,1])for(const scene of [process.argv[2]||"trap"])for(const height of ["bajo","medio","alto"]){
 const {e,logs,nodes}=env();e.jlStartScenario(scene,t,e.ftLabPresets[preset],Number(process.argv[3]||13002));const def=1-t;
 nodes["def-height-"+def].value=height;nodes["def-height-"+def].onchange();
 nodes["def-policy-"+def].value=height==="alto"?"recuperar":height==="bajo"?"replegar":"auto";nodes["def-policy-"+def].onchange();e.setDestinationTrace(true);
 let feasibleBad=0,limitedBad=0,n=0,changes=0,duplicate=0,badCover=0,actualDouble=0,prev=null,rapid=0,lastChange=-Infinity;
 for(let i=0;i<Number(process.argv[4]||720);i++){const old=e.get().owner;e.update(1/120);const a=e.get(),p=a.owner;
  if(!p||p!==old||p.t!==t||a.flight||a.restart){prev=null;lastChange=-Infinity;continue;}
  const press=a.players.find(q=>q.t===def&&q.defDuty==="press"),cover=a.players.find(q=>q.t===def&&q.defDuty==="cover");
  if(!press||!cover)continue;const trace=a.trace.filter(r=>r.team===def&&r.appliedX!==undefined);
  const lead=trace.find(r=>r.id===press.id),c=trace.find(r=>r.id===cover.id);
  if(!lead||!c)continue;n++;if(prev!==null&&prev!==press.id){changes++;if(a.elapsed-lastChange<.4)rapid++;lastChange=a.elapsed;}prev=press.id;
  const dir=def?-1:1,gap=r=>Math.hypot(r.appliedX-p.x,r.appliedY-p.y);
  if(trace.filter(r=>a.players[r.id].role!=="keeper"&&gap(r)<5).length>1)duplicate++;
  if((lead.appliedX-c.appliedX)*dir<3.49){badCover++;const depth=def?100-lead.appliedX:lead.appliedX;if(depth>=5.5)feasibleBad++;else limitedBad++;}
  if(a.players.filter(q=>q.t===def&&q.role!=="keeper"&&Math.hypot(q.x-p.x,q.y-p.y)<3).length>1)actualDouble++;
 }
 const a=e.get();check(!logs.length,"logs");check(n>0,"observations");for(let t=0;t<2;t++){const r=a.paths[t];check(r.lossEpisodes===r.lossRecovered2+r.lossRecovered5+r.lossExpired+r.lossCensored+Number(!!a.lossPending[t]),"loss accounting");check(r.transitionSteps===r.transitionEffectivePress+r.transitionEffectiveContain+r.transitionEffectiveRetreat+r.transitionEffectiveProtect+r.transitionEffectiveBalance,"effective readings");check(r.transitionObservedEpisodes<=r.lossEpisodes&&r.transitionOpponentGain5Episodes<=r.transitionObservedEpisodes,"episode bounds");check([r.transitionPriorityMismatchSteps,r.transitionActualNearSteps,r.transitionActualCoveredSteps,r.transitionActualDoubleSteps,r.transitionEmergencySteps,r.transitionDestinationGapSteps,r.transitionRefresh].every(v=>v>=0&&v<=r.transitionSteps),"step bounds");if(preset!=="transition780")check(!r.transitionRefresh,"control not refreshed");}check(!Object.values(a.jmStats).some(q=>q.errors),"errors");check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)),"finite");results.push({preset,t,scene,height,n,changes,rapid,duplicate,badCover,feasibleBad,limitedBad,actualDouble,passes:a.passes,losses:a.turnovers,handoff:a.handoff[def],paths:{...a.paths[def]},lossRows:a.paths.map(r=>({...r})),lossPending:a.lossPending.map(b=>b?{...b}:null)});
}
if(process.argv[5]==="observer"||process.argv[5]==="repeat"){const keys=["n","rapid","duplicate","badCover","feasibleBad","limitedBad","actualDouble","losses","changes","passes"];for(let i=0;i<6;i++)check(keys.every(k=>results[i][k]===results[i+6][k]),"paired reproducibility / neutral observer");}
console.log(JSON.stringify({checks:count,results}));