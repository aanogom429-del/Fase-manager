// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,collective:fm610Rows,complement:fm614Rows,anticipation:fm630Rows,spatial:fm640Rows,recycle:fm650Rows,coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm650Choose,fm650Request,advanceKickPreparation,orientBody,setSecond:(p,side,originY,from)=>{owner=p;flight=null;bx=p.x;by=p.y;decision=0;fm650Chain={id:++fm650Serial,t:p.t,originX:p.x,originY,side,until:elapsed+5,holder:p.id,visited:[from.id,p.id],hops:1,pending:false,source:null};fm650Rows[p.t].starts=1;fm650Rows[p.t].requests=1;fm650Rows[p.t].launches=1;fm650Rows[p.t].contacts=1;},fm640WideCandidates,fm510ChooseAction,knownTeammates,pos261Carry,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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


for(const t of [0,1])for(const mode of ["clear","blocked","expires"]){
 e.jlStartScenario("supportEscape",t,e.ftLabPresets.profile660,13024);
 const a=e.get(),from=a.owner,mirror=(x,y)=>({x:t?100-x:x,y:t?64-y:y}),mates=a.players.filter(q=>q.t===t&&q!==from);
 const p=mates.find(q=>q.role==="midfielder"&&!e.fm599Wide(q)),wide=mates.find(q=>e.fm599Wide(q)&&(t?q.y<32:q.y>32));
 Object.assign(p,mirror(42,32),{bodyAngle:t?Math.PI:0,controlUntil:0,recoveryUntil:0,scanUntil:0,vx:0,vy:0});
 Object.assign(wide,mirror(50,54),{cool:0,vx:0,vy:0});
 a.players.filter(q=>q.t===t&&q!==p&&q!==wide).forEach((q,i)=>Object.assign(q,mirror(8+(i%3)*7,5+Math.floor(i/3)*22),{cool:0,vx:0,vy:0}));
 const coords=[[96,32],[77,8],[77,20],[77,40],[77,56],[88,8],[88,24],[88,40],[88,56],[92,20],[92,44]];
 a.players.filter(q=>q.t!==t).forEach((q,i)=>Object.assign(q,mirror(...coords[i]),{vx:0,vy:0,cool:0}));
 e.setSecond(p,t?-1:1,t?50:14,from);e.observeTeammates(p);e.observeRivals(p);
 const q=e.fm650Choose(p,e.knownTeammates(p),e.perceivedOpposition(p));
 check(q?.m.id===wide.id&&q.turn,"turn selector");
 e.fm650Request(p,q);check(!!p.kickPreparation?.weak660,"prepared turn");
 if(mode==="blocked"){const rival=a.players.find(q=>q.t!==t&&q.role!=="keeper");Object.assign(rival,mirror(46,43));e.advanceKickPreparation();check(!p.kickPreparation&&!e.get().flight,"blocked cancel");}
 else if(mode==="expires"){p.kickPreparation.weak660.until=-1;e.advanceKickPreparation();check(!p.kickPreparation&&!e.get().flight,"expired cancel");}
 else{for(let i=0;i<60&&p.kickPreparation;i++){e.orientBody(p,p.x,p.y,1/120);e.advanceKickPreparation();}check(e.get().flight?.target===wide,"real launch");}
 const r=e.get().recycle[t];check(r.turnRequests===1,"request");check(r.turnLaunched===(mode==="clear"?1:0),"launch accounting");check(r.turnCancelled===(mode==="clear"?0:1),"cancel accounting");if(mode==="clear"){for(let i=0;i<720;i++)e.update(1/120);const post=e.get().recycle[t];check(post.contacts<=post.launches&&post.completed<=post.starts,"post launch accounting");check(post.contacts===2&&post.completed===1,"real second intended contact");check(post.retention2===1&&post.retention4<=post.retention2,"retained two seconds");check(post.postChecks===1&&post.postCarry===1,"next carry available");results.push({t,mode,r:{...r},post:{...post}});}else results.push({t,mode,r:{...r}});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));