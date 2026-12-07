// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,launchShot:(p,x,y)=>releaseKick(p,x,y,'shot'),setLoose:(x,y,t)=>{owner=null;flight=null;loose=true;pos292Roll=null;bx=x;by=y;lastTouchTeam=t;ballHeight=0;},pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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
for(const t of [0,1])for(const kind of ["blockedShot","secureCatch","looseBall"]){
 const def=1-t,dir=t?-1:1;
 e.jlStartScenario("finish",t,e.ftLabPresets.coach596,13003);let a=e.get(),p=a.owner;
 p.x=t?22:78;p.y=32;p.bodyAngle=t?Math.PI:0;
 for(const q of a.players)if(q!==p){q.x=t?95:5;q.y=q.id%2?4:60;q.cool=20;}
 const defender=a.players.find(q=>q.t===def&&q.role==="centreBack"),keeper=a.players.find(q=>q.t===def&&q.role==="keeper");
 if(kind==="looseBall"){
   const x=t?10:90,y=32;p.x=x-dir*5;p.y=y+4;p.cool=0;defender.x=x+dir*6;defender.y=y-4;defender.cool=0;
   e.setLoose(x,y,t);e.setDestinationTrace(true);let n=0,att=0,df=0;
   for(let i=0;i<60;i++){e.update(1/120);a=e.get();if(a.owner||a.flight||a.restart)break;n++;const tr=a.trace.filter(r=>r.source?.includes("Disputa inmediata de rechace"));att+=tr.filter(r=>r.team===t).length;df+=tr.filter(r=>r.team===def).length;check(tr.filter(r=>r.team===t).length===1,"one attacker contestant");check(tr.filter(r=>r.team===def).length===1,"one defender contestant");}
   check(n>0,"loose contest observed");results.push({t,kind,n,att,df});continue;
 }
 const q=kind==="secureCatch"?keeper:defender;q.x=t?(kind==="secureCatch"?4:10):(kind==="secureCatch"?96:90);q.y=32;q.cool=0;q.speed=.01;q.acceleration=.01;q.bodyAngle=def?Math.PI:0;
 e.setBall(p.x,p.y);e.launchShot(p,t?-2:102,32);let contacted=false,cleared=false,pressed=false,first=null;
 for(let i=0;i<480;i++){e.update(1/120);a=e.get();if(a.owner===q){contacted=true;pressed||=e.fm599Pressing(t);if(kind==="secureCatch"){check(q.keeperReceipt==="blocaje","keeper catch");check(!e.fm599Emergency(q),"secure catch not emergency");break;}}if(contacted&&a.flight&&a.flight.t===def){first={kind:a.flight.kind,clearance:!!a.flight.clearance,loft:a.flight.loft??0,time:a.elapsed};cleared=first.clearance;break;}if(a.restart)break;}
 check(contacted,"actual shot contact");if(kind==="blockedShot"){check(cleared,"actual blocked shot cleared");check(pressed,"counterpressure active");check(a.coach[def].clearLaunches===1,"clear launched");}else check(a.coach[def].clearRequests===0,"no emergency clear for secure keeper");
 results.push({t,kind,contacted,cleared,pressed,first,coach:a.coach});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));