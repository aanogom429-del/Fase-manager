// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,collective:fm610Rows,complement:fm614Rows,anticipation:fm630Rows,spatial:fm640Rows,recycle:fm650Rows,coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm720Action,fm730Request,fm680Action,fm690Outlet,fm690Risk,projectedOpposition,perceivedSpace,fm650Choose,fm640WideCandidates,seedEpisode:p=>{fm650Rows[p.t].completed=1;fm720After.push({t:p.t,id:p.id,at:elapsed,last:'owner'});fm650After.push({t:p.t,id:p.id,at:elapsed,x:p.x,acted:false,two:false});},advanceKickPreparation,orientBody,fm510ChooseAction,knownTeammates,pos261Carry,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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


// Development-selected synthetic initial geometry, not an independent holdout.
// Every step after setup uses the normal game clock and autonomous update.

// Seeded post-switch state: verifies local choice, not a complete switch.
for(const t of [0,1])for(const mode of ["open","blocked","steady","lateBlock","expires"]){
 e.jlStartScenario("supportEscape",t,e.ftLabPresets.support730,13035);
 const a=e.get(),p=a.owner,mirror=(x,y)=>({x:t?100-x:x,y:t?64-y:y}),mates=a.players.filter(q=>q.t===t&&q!==p);
 const central=mates.find(q=>q.role==="midfielder"&&!e.fm599Wide(q));
 Object.assign(p,mirror(42,54),{bodyAngle:t?Math.PI:0,controlUntil:0,recoveryUntil:0,scanUntil:0,vx:0,vy:0,receivedAt:0});
 Object.assign(central,mirror(44,37),{cool:0,vx:0,vy:0});
 mates.filter(q=>q!==central).forEach((q,i)=>Object.assign(q,mirror(8+(i%3)*7,5+Math.floor(i/3)*22),{cool:0}));
 const coords=[[96,32],[52,54],[75,20],[75,40],[76,56],[84,8],[84,24],[84,40],[88,56],[92,20],[92,44]];
 if(mode==="blocked")coords[2]=[44,45];
 a.players.filter(q=>q.t!==t).forEach((q,i)=>Object.assign(q,mirror(...coords[i]),{vx:i===1&&mode!=="steady"?(t?6:-6):0,vy:0,cool:0}));
 e.setBall(p.x,p.y);e.seedEpisode(p);e.observeTeammates(p);e.observeRivals(p);
 const view=e.perceivedOpposition(p),future=e.projectedOpposition(p,view),known=e.knownTeammates(p),risk=e.fm690Risk(p,view,future),q=e.fm720Action(p,known,view);
 check(risk.closing===(mode!=="steady"),"closing");
 if(["open","lateBlock","expires"].includes(mode)){check(q?.kind==="pass"&&q.m.id===central.id,"safe diagonal turn");e.fm510ChooseAction(p);check(!!p.kickPreparation?.safe730,"full policy preparation");if(mode==="lateBlock"||mode==="expires"){if(mode==="lateBlock"){const rival=a.players.filter(q=>q.t!==t)[2];Object.assign(rival,mirror(44,45));}else p.kickPreparation.safe730.until=-1;e.advanceKickPreparation();check(!p.kickPreparation&&!e.get().flight,"cancel preparation");check(e.get().recycle[t].support730Cancelled===1,"cancel counted");}else{for(let i=0;i<600;i++)e.update(1/120);const post=e.get().recycle[t];check(post.support730Launch===1&&post.support730Contact===1,"real safety contact");check(post.retention2===1,"retained two seconds");}}
 else if(mode==="blocked")check(q?.kind!=="pass","no blocked outlet");
 else check(!q,"no special action if steady");
 check(!Object.values(e.get().jmStats).some(q=>q.errors),"errors");const r=e.get().recycle[t];results.push({t,mode,risk,kind:q?.kind,turn:q?.turn,post:{...r}});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));