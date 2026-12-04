// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,render,get:()=>({owner,flight,players,bx,by,elapsed,score,passes,shots,turnovers,jmModes,jmStats}),fmAuditExport,fmPhysicalLabel,fmStationaryRecoverer,setupReception:(p,source)=>{owner=null;flight={from:source,target:p,t:source.t,kind:'pass',x:source.x,y:source.y,tx:p.x,ty:p.y,duration:.4,age:.4,contactSpeed:15};loose=false;},capture,releaseKick};\n})();";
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
const {e,logs,nodes}=env();
check(e.fmPhysicalLabel()==="0.440","start");
for(const side of [0,1]){
 const ball={x:50,y:32},p={id:1,t:side,x:50.5,y:32,cool:.1},q={id:2,t:1-side,x:51.5,y:32,cool:0};
 check(e.fmStationaryRecoverer(ball,[p,q],side)===q,"cooldown does not block eligible rival");
 check(e.fmStationaryRecoverer(ball,[{...p,cool:0}],side).id===p.id,"eligible teammate");
 check(e.fmStationaryRecoverer(ball,[{...q,x:52}],side)===null,"rival radius");
 check(e.fmStationaryRecoverer(ball,[{...q,sentOff:true}],side)===null,"sent off");
}
const results=[];
for(const seed of [73,13001,25003])for(const scene of ["trap","progression","flank"])for(const preset of ["reference420","reference430"]){
 e.jlStartScenario(scene,0,e.ftLabPresets[preset],seed);
 for(let i=0;i<1200;i++)e.update(1/120);
 const a=e.get(),data=JSON.parse(e.fmAuditExport());
 check(a.players.every(p=>[p.x,p.y,p.vx,p.vy].every(Number.isFinite)),"finite players");
 check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");
 check(data.context.seed===seed&&data.context.scenario===scene,"export context");
 check(data.episodes.every(x=>x.start<=x.end&&x.context.seed===seed&&["tight","near","open"].includes(x.pressureBand)),"episode context");
 check(data.episodes.every(x=>Number.isFinite(x.advance)&&Number.isFinite(x.distance)&&x.distance>=0),"displacement");
 check(data.episodes.every(x=>!x.passResult||x.passResult.retained===(x.outcome==="passReceived")),"receipt outcome");
 results.push({seed,scene,preset,passes:a.passes,shots:a.shots,turnovers:a.turnovers,episodes:data.episodes.length,stops:data.episodes.filter(x=>x.control?.stationaryAfterMoving).length,progress:data.episodes.filter(x=>x.passResult?.advance>=5).length,exits:data.episodes.filter(x=>x.passResult?.pressureExit).length,switches:data.episodes.filter(x=>x.passResult?.switch).length});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));