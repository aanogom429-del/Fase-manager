// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,orders:offBallOrders}),fmPhysicalLabel,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,manual:(p,q)=>{offBallOrders=[{i:p.id,kind:'move',x:q.x,y:q.y,possession:owner.t,readyAt:elapsed,until:elapsed+1}];delete p.intentAt;},fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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
for(const preset of ["consolidated","handoff578","paths588"]){e.jlStartScenario("progression",1,e.ftLabPresets[preset],13003);e.setDestinationTrace(true);let a=e.get(),p=a.players.find(q=>q.t===0&&q.role==="midfielder"),q={x:22,y:12};e.manual(p,q);let n=0;for(let i=0;i<36;i++){e.update(1/120);a=e.get();if(!a.owner||a.owner.t!==1||!a.orders.length)break;const r=a.trace.find(r=>r.id===p.id);check(r?.appliedX===q.x&&r?.appliedY===q.y,"explicit move order preserved");check(p.defDuty!=="press"&&p.defDuty!=="cover","ordered player excluded from autonomous assignment");n++;}check(n>0,"order exercised");results.push({preset,n});}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));