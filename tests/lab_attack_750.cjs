// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,collective:fm610Rows,complement:fm614Rows,anticipation:fm630Rows,spatial:fm640Rows,recycle:fm650Rows,coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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
const {e,logs,nodes}=env(),results=[];
const presets=["cutback738","attack750"],formations=["4-3-3","4-2-3-1","4-4-2","3-4-3","3-5-2"];
function run(preset,formation,t,scene,seed){
 for(const id of ["system-blue","system-red"]){nodes[id].value=formation;nodes[id].onchange();}
 e.jlStartScenario(scene,t,e.ftLabPresets[preset],seed);
 check(e.fmValidSharedModes(e.ftLabPresets[preset]),"compatible");
 const def=1-t;nodes["def-height-"+def].value=process.argv[4]||"medio";nodes["def-height-"+def].onchange();nodes["def-policy-"+def].value=process.argv[5]||"auto";nodes["def-policy-"+def].onchange();
 for(let i=0;i<960;i++)e.update(1/120);
 const a=e.get(),r=a.collective[t];check(r.samples>0,"samples");check(!Object.values(a.jmStats).some(q=>q.errors),"errors");check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)),"finite");check(r.retention4<=r.retention2&&r.retention2<=r.received&&r.weakSideWide<=r.weakSideSamples,"observer bounds");const ar=a.anticipation[t];check(ar.arrivals<=ar.plans&&ar.received<=ar.plans&&ar.plans<=ar.flights,"plan bounds");const sr=a.spatial[t];check(sr.switchContacts+sr.switchInterceptions+sr.switchOther+sr.switchCensored<=sr.switchLaunches&&sr.switchRetention2<=sr.switchContacts,"switch accounting");const rr=a.recycle[t];check(rr.contacts<=rr.launches&&rr.launches<=rr.requests&&rr.completed<=rr.starts&&rr.retention4<=rr.retention2&&rr.profileControl<=rr.contacts&&rr.profileFlight+rr.profileControl<=rr.profileChecks&&rr.postForward+rr.postCarry+rr.postOther===rr.postChecks&&rr.routeStarts<=rr.starts&&rr.routeChanged<=rr.routeStarts&&rr.postPassContact<=rr.postPassLaunch&&rr.postCarryAdvance<=rr.completed&&rr.serviceContacts+rr.serviceIntercepted+rr.serviceOther<=rr.serviceLaunches&&rr.serviceLaunches<=rr.serviceRequests&&rr.episodeLost+rr.episodeCensored+rr.episodeRetained<=rr.completed&&rr.episodeRetained===rr.retention4&&rr.secondContacts<=rr.firstContacts&&rr.firstContacts<=rr.starts&&rr.preSupportArrivals<=rr.completed&&rr.wideProfileApplied<=rr.wideProfileChecks,"chain bounds");for(const [k,v] of Object.entries(rr.serviceByKind))check(v.contacts+v.intercepted+v.other<=v.launches&&v.launches<=v.requests&&v.shots<=v.contacts,"service "+k);check(Object.values(rr.serviceByKind).reduce((n,v)=>n+v.launches,0)===rr.serviceLaunches,"service launch total");results.push({preset,formation,t,scene,seed,r,spatial:sr,recycle:rr,passes:a.passes,losses:a.turnovers,mode364:a.jmStats[364],mode365:a.jmStats[365],wall:{starts:rr.wall750Starts,returns:rr.wall750Returns,first:rr.wall750FirstContacts,second:rr.wall750ReturnContacts,other:rr.wall750Other},assign:rr.box750Assignments});
}
for(const preset of presets)for(const formation of formations)for(const scene of [process.argv[2]||"flank"])for(const t of [0,1])run(preset,formation,t,scene,Number(process.argv[3]||13010));
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));