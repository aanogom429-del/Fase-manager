// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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
for(const preset of ["consolidated","coach596"])for(const t of [0,1])for(const scene of ["progression","buildup","flank","circulation"]){
 e.jlStartScenario(scene,t,e.ftLabPresets[preset],13001);e.setDestinationTrace(true);
 let n=0,close=0,overlap=0,width=0,depth=0,travel=0,changes=0,previous=new Map(),oldCarrier=null;
 for(let i=0;i<720;i++){const old=e.get().owner;e.update(1/120);const a=e.get(),p=a.owner;if(!p||p!==old||p.t!==t||a.flight||a.restart){previous.clear();oldCarrier=null;continue;}const ps=a.players.filter(q=>q.t===t&&q!==p&&q.role!=="keeper"),tr=ps.map(q=>({q,r:a.trace.find(r=>r.id===q.id)})).filter(x=>x.r);
 if(!tr.length)continue;n++;let gaps=tr.map(x=>Math.hypot(x.r.appliedX-p.x,x.r.appliedY-p.y));close+=gaps.filter(g=>g<10).length;
 for(let j=0;j<tr.length;j++)for(let k=j+1;k<tr.length;k++)if(Math.hypot(tr[j].r.appliedX-tr[k].r.appliedX,tr[j].r.appliedY-tr[k].r.appliedY)<6)overlap++;
 width+=Math.max(...tr.map(x=>x.r.appliedY),p.y)-Math.min(...tr.map(x=>x.r.appliedY),p.y);
 depth+=Math.max(0,...tr.filter(x=>x.q.role==="striker").map(x=>(x.r.appliedX-p.x)*(t?-1:1)));
 for(const {q,r} of tr){travel+=Math.hypot(q.x-r.x,q.y-r.y);const v=previous.get(q.id);if(oldCarrier===p&&v&&Math.hypot(v.x-r.appliedX,v.y-r.appliedY)>3)changes++;previous.set(q.id,{x:r.appliedX,y:r.appliedY});}oldCarrier=p;
 }
 const a=e.get();check(n>0,"samples");check(!Object.values(a.jmStats).some(q=>q.errors),"errors");results.push({preset,t,scene,n,close,overlap,width:width/n,depth:depth/n,travel,changes,passes:a.passes,losses:a.turnovers,coach:a.coach[t]});
}
for(const preset of ["consolidated","coach596"])for(const t of [0,1]){
 e.jlStartScenario("finish",1-t,e.ftLabPresets[preset],13002);let a=e.get(),p=a.players.find(q=>q.t===t&&q.role==="centreBack"),att=a.owner;
 p.x=t?90:10;p.y=32;p.bodyAngle=t?Math.PI:0;att.x=p.x+(t?-3:3);att.y=32;
 e.capture(p,"intercepta rechace de prueba");e.setDestinationTrace(true);
 let cleared=false,first=null,press=0,lead=0;for(let i=0;i<240;i++){e.update(1/120);a=e.get();if(a.flight&&a.flight.t===t){first={clearance:!!a.flight.clearance,loft:a.flight.loft??0,target:a.flight.target?.id??null,time:a.elapsed};cleared=first.clearance;break;}if(a.owner?.t!==t||a.restart)break;if(a.danger)press++;const d=a.players.find(q=>q.t!==t&&q.defDuty==="press"),r=a.trace.find(q=>q.id===d?.id);if(r?.source?.includes("Presión inmediata"))lead++;}
 check(!Object.values(a.jmStats).some(q=>q.errors),"errors");results.push({preset,t,kind:"rebound",first,cleared,press,lead,coach:a.coach});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));