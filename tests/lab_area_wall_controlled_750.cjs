// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,collective:fm610Rows,complement:fm614Rows,anticipation:fm630Rows,spatial:fm640Rows,recycle:fm650Rows,coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm745Roles,pos262Targets,pos264Plan,pos264Return,fm740Cutback,pos263Service,fm720Action,fm730Request,fm680Action,fm690Outlet,fm690Risk,projectedOpposition,perceivedSpace,fm650Choose,fm640WideCandidates,seedEpisode:p=>{fm650Rows[p.t].completed=1;fm720After.push({t:p.t,id:p.id,at:elapsed,last:'owner'});fm650After.push({t:p.t,id:p.id,at:elapsed,x:p.x,acted:false,two:false});},advanceKickPreparation,orientBody,fm510ChooseAction,knownTeammates,pos261Carry,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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


for(const t of [0,1])for(const mode of ["area","areaBalance","wall","blocked","wallBalance"]){
 e.jlStartScenario("flank",t,e.ftLabPresets.attack750,13061);
 const a=e.get(),p=a.owner,mirror=(x,y)=>({x:t?100-x:x,y:t?64-y:y}),mates=a.players.filter(q=>q.t===t&&q!==p);
 const mid=mates.find(q=>q.role==="midfielder"&&!e.fm599Wide(q)),str=mates.find(q=>q.role==="striker"),area=mode.startsWith("area");
 Object.assign(p,mirror(area?91:76,area?51:48),{bodyAngle:(area?0:-.4)+(t?Math.PI:0),controlUntil:0,recoveryUntil:0,scanUntil:0,vx:0,vy:0,receivedAt:0,attackBalance:mode==="wallBalance",lineCoverFor:null});
 mates.forEach((q,i)=>Object.assign(q,mirror(8+(i%3)*7,5+Math.floor(i/3)*22),{cool:0,vx:0,vy:0,attackBalance:false,lineCoverFor:null}));
 Object.assign(mid,mirror(82,area?30:42),{bodyAngle:t?Math.PI:0,attackBalance:mode==="areaBalance"});
 Object.assign(str,mirror(area?90:45,39));
 const coords=area?[[99,32],[96,12],[80,62],[78,7],[79,21],[70,8],[54,20],[60,40],[62,50],[55,20],[54,44]]:[[99,32],[96,12],[92,62],[89,7],[79,21],[70,8],[82,12],[92,20],[94,56],[88,58],[80,60]];
 if(mode==="blocked")coords[2]=[79,45];
 a.players.filter(q=>q.t!==t).forEach((q,i)=>Object.assign(q,mirror(...coords[i]),{vx:0,vy:0,cool:0}));
 e.setBall(p.x,p.y);a.players.forEach(q=>{e.observeTeammates(q);e.observeRivals(q);});
 if(area){const base=e.fm745Roles(t,p,p);const out=new Map(mates.map(q=>[q,{x:q.x,y:q.y}])),locked=new Map(),priority=new Map(mates.map(q=>[q,3]));e.pos262Targets(t,p,p,out,locked,priority);check(base.has(str)&&base.has(mid),"roles proposed");check(locked.has(str),"near reference assigned");check(locked.has(mid)===(mode==="area"),"balance guard");check(e.get().recycle[t].box750Assignments===locked.size,"assignment accounting");results.push({t,mode,locked:[...locked].map(([q,z])=>({role:q.role,id:q.id,z})),assign:e.get().recycle[t].box750Assignments});}
 else{const v=e.perceivedOpposition(p),q=e.pos264Plan(p,e.knownTeammates(p),v);let after=null;if(mode==="wall"){check(q?.m.id===mid.id,"valid visible wall plan");e.fm510ChooseAction(p);for(let i=0;i<480;i++)e.update(1/120);const z=e.get().recycle[t];after={first:z.wall750FirstContacts,second:z.wall750ReturnContacts,start:z.wall750Starts,returns:z.wall750Returns,other:z.wall750Other};check(after.first<=after.start&&after.second<=after.returns,"wall accounting");}else check(!q,"blocked or balance rejection");results.push({t,mode,plan:q?{m:q.m.id,run:q.run}:null,after});}
 check(!Object.values(e.get().jmStats).some(q=>q.errors),"errors");
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));