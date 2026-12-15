// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,collective:fm610Rows,complement:fm614Rows,anticipation:fm630Rows,spatial:fm640Rows,recycle:fm650Rows,coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm740Cutback,pos263Service,fm720Action,fm730Request,fm680Action,fm690Outlet,fm690Risk,projectedOpposition,perceivedSpace,fm650Choose,fm640WideCandidates,seedEpisode:p=>{fm650Rows[p.t].completed=1;fm720After.push({t:p.t,id:p.id,at:elapsed,last:'owner'});fm650After.push({t:p.t,id:p.id,at:elapsed,x:p.x,acted:false,two:false});},advanceKickPreparation,orientBody,fm510ChooseAction,knownTeammates,pos261Carry,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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


// Seeded final-third state, not a full build-up. Only update after the normal decision.
for(const preset of ["cutback738","attack740"])for(const t of [0,1])for(const mode of ["open","blocked","hidden"]){
 e.jlStartScenario("flank",t,e.ftLabPresets[preset],13051);
 const a=e.get(),p=a.owner,mirror=(x,y)=>({x:t?100-x:x,y:t?64-y:y}),mates=a.players.filter(q=>q.t===t&&q!==p);
 const receiver=mates.find(q=>q.role==="midfielder"&&!e.fm599Wide(q));
 Object.assign(p,mirror(94,54),{bodyAngle:Math.atan2(t?19:-19,t?12:-12),controlUntil:0,recoveryUntil:0,scanUntil:0,vx:0,vy:0,receivedAt:0});
 if(mode==="hidden")p.bodyAngle=t?Math.PI:0;
 Object.assign(receiver,mirror(82,35),{cool:0,vx:0,vy:0});
 mates.filter(q=>q!==receiver).forEach((q,i)=>Object.assign(q,mirror(8+(i%3)*7,5+Math.floor(i/3)*22),{cool:0}));
 const coords=[[99,32],[95,16],[70,55],[70,15],[68,34],[73,6],[66,20],[60,40],[62,50],[55,20],[54,44]];
 if(mode==="blocked")coords[2]=[88,45];
 a.players.filter(q=>q.t!==t).forEach((q,i)=>Object.assign(q,mirror(...coords[i]),{vx:0,vy:0,cool:0}));
 e.setBall(p.x,p.y);e.observeTeammates(p);e.observeRivals(p);
 const view=e.perceivedOpposition(p),known=e.knownTeammates(p),q=e.fm740Cutback(p,known,view);
 let after=null;
 if(mode==="open"){
  check(q?.kind==="cutback"&&q.m.id===receiver.id,"visible cutback");e.fm510ChooseAction(p);
  for(let i=0;i<360;i++)e.update(1/120);
  const z=e.get(),service=z.recycle[t].serviceByKind.cutback;
  check(z.jmStats[364].changes>=1,"full policy choice");check(service.requests===1&&service.launches===1&&service.contacts===1,"real intended contact");check(service.shots<=service.contacts,"shot accounting");
  after={service,mode:z.jmStats[364],passes:z.passes,losses:z.turnovers};
 }else check(!q,"reject blocked or hidden target");
 check(!Object.values(e.get().jmStats).some(q=>q.errors),"errors");
 results.push({preset,t,mode,kind:q?.kind,target:q?.m.id,expected:receiver.id,after});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));