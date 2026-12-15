// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,collective:fm610Rows,complement:fm614Rows,anticipation:fm630Rows,spatial:fm640Rows,recycle:fm650Rows,longPending:fm720After.map(b=>({t:b.t,at:b.at})),coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm650Choose,fm640WideCandidates,fm510ChooseAction,knownTeammates,pos261Carry,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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
const ablation=process.argv[3]==="ablation";
if(ablation)e.ftLabPresets={...e.ftLabPresets,...Object.fromEntries([353,354,355,356,357,358].map(m=>["only"+m,[...e.ftLabPresets.route670,m]]))};


// Development-selected synthetic initial geometry, not an independent holdout.
// Every step after setup uses the normal game clock and autonomous update.
for(const preset of (ablation?["only353","only354","only355","only356","only357","only358"]:["support730","attack740"]))for(const t of [0,1])for(const mode of (ablation?["openRoute"]:process.argv[3]==="geometry"?["wider","deeper","middle"]:["openRoute","blockedLink","noLoad"])){
 e.jlStartScenario("supportEscape",t,e.ftLabPresets[preset],Number(process.argv[2]||13017));
 if(!ablation)check(e.fmPhysicalLabel().startsWith(preset==="support730"?"0.730":"0.740"),"active preset");
 const a=e.get(),p=a.owner,mirror=(x,y)=>({x:t?100-x:x,y:t?64-y:y});
 const mates=a.players.filter(q=>q.t===t&&q!==p),wide=mates.find(q=>e.fm599Wide(q)&&(t?q.y<32:q.y>32)),central=mates.find(q=>q.role==="midfielder"&&!e.fm599Wide(q));
 Object.assign(p,mirror(42,14),{bodyAngle:t?-Math.PI/2:Math.PI/2,controlUntil:0,recoveryUntil:0,scanUntil:0});
 Object.assign(wide,mirror(mode==="wider"?45:mode==="deeper"?39:mode==="middle"?41:42,mode==="wider"?57:mode==="deeper"?53:mode==="middle"?55:54),{cool:0});Object.assign(central,mirror(mode==="wider"?32:mode==="deeper"?29:mode==="middle"?33:34,mode==="wider"?37:mode==="deeper"?31:mode==="middle"?35:34),{cool:0});
 mates.filter(q=>q!==wide&&q!==central).forEach((q,i)=>Object.assign(q,mirror(8+(i%3)*7,5+Math.floor(i/3)*22),{cool:0}));
 const coords=[[96,32],[48,14],[53,16],[48,23],[42,38],[82,40],[86,18],[89,30],[87,9],[90,52],[93,43]];
 if(mode==="blockedLink")coords[5]=[38,24];
 if(mode==="noLoad"){coords[1]=[78,10];coords[2]=[80,20];coords[3]=[80,28];}
 a.players.filter(q=>q.t!==t).forEach((q,i)=>Object.assign(q,mirror(...coords[i]),{vx:0,vy:0,cool:0}));
 e.setBall(p.x,p.y);
 for(let i=0;i<1920;i++)e.update(1/120);
 const z=e.get(),r=z.recycle[t];check(!Object.values(z.jmStats).some(q=>q.errors),"errors");check(r.contacts<=r.launches&&r.launches<=r.requests&&r.completed<=r.starts&&r.routeStarts<=r.starts&&r.routeChanged<=r.routeStarts,"accounting");check(r.retention4<=r.retention2&&r.retention2<=r.completed&&r.postPassContact<=r.postPassLaunch&&r.postCarryAdvance<=r.completed&&r.episodeLost+r.episodeCensored+r.episodeRetained<=r.completed&&r.episodeRetained===r.retention4,"outcomes");check(z.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)),"finite");

 check(r.longRetained+r.longLost+r.longCensored+z.longPending.filter(b=>b.t===t).length===r.completed,"long accounting");check(r.longLateLost<=r.longLost&&r.longLost===r.longDuelLost+r.longFlightLost+r.longOtherLost&&r.longRetained<=r.retention4,"long outcomes");
 check(r.support730VisibleEpisodes<=r.support730ArrivalEpisodes&&r.support730ArrivalEpisodes<=r.completed,"support arrival accounting");check(r.support730Contact+r.support730Intercepted+r.support730Other<=r.support730Launch&&r.support730Launch<=r.support730Requests,"support pass accounting");
 results.push({preset,t,mode,r:{starts:r.starts,completed:r.completed,retention4:r.retention4,episodeLost:r.episodeLost,postGainMax:r.postGainMax,firstContacts:r.firstContacts,secondContacts:r.secondContacts,chainEnd:r.chainEnd},long:{retained:r.longRetained,lost:r.longLost,late:r.longLateLost,duel:r.longDuelLost,flight:r.longFlightLost,censored:r.longCensored,pending:z.longPending.filter(b=>b.t===t).length,passes:r.keepPass,carries:r.keepCarry},support:{arrival:r.support730ArrivalEpisodes,visible:r.support730VisibleEpisodes,profile:r.wideProfileApplied,steps:r.support730Steps,held:r.support730Held,requests:r.support730Requests,launch:r.support730Launch,contact:r.support730Contact,cancel:r.support730Cancelled},mode364:z.jmStats[364],passes:z.passes,losses:z.turnovers});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));