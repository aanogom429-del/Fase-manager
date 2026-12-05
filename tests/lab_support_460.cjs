// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats}),fmAuditExport,fmPhysicalLabel,fm460Contact,fm460Rejects,fm460Support,fm460Progress,markWeak:p=>fm460Weak.set(p,{receivedAt:p.receivedAt,until:elapsed+1.5}),observeTeammates,observeRivals,knownTeammates,perceivedOpposition};\n})();";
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
const {e,logs,nodes}=env();check(e.fmPhysicalLabel()==="0.499","start");
for(const side of [0,1])for(const preset of ["reference450","consolidated"]){
 e.jlStartScenario("trap",side,e.ftLabPresets[preset],73);
 const dir=side?-1:1,p=e.get().owner;
 p.x=50-dir*5;p.y=22;e.fm460Contact(p,{kind:"pass",t:side,x:50,y:10});
 p.y=32;e.fm460Contact(p,{kind:"pass",t:side,x:p.x,y:22});
 p.y=48;e.fm460Contact(p,{kind:"pass",t:side,x:p.x,y:32});
 let row=JSON.parse(e.fmAuditExport()).comparableCirculation.teams[side];
 check(row.started===1&&row.completed===1,"identical three-contact definition");
 p.x+=dir*6;e.fm460Contact(p,{kind:"pass",t:side,x:p.x-dir*6,y:48});
 row=JSON.parse(e.fmAuditExport()).comparableCirculation.teams[side];check(row.progressed===1,"progress after switch");
 const v={rivals:[{x:side?5:95,y:60,radius:0}],uncertainty:.1};p.x=50;p.y=32;p.bodyAngle=side?Math.PI:0;p.receivedAt=0;e.markWeak(p);
 const m=e.get().players.find(x=>x.t===side&&x!==p&&x.role!=="keeper");m.x=p.x+dir*10;m.y=32;m.cool=0;
 const known={id:m.id,actual:m,x:m.x,y:m.y,memoryAge:0};
 check(preset==="reference450"?!e.fm460Progress(p,[known],v):e.fm460Progress(p,[known],v)?.m===known,"weak-side progressive pass");
 check(!e.fm460Progress(p,[known],{...v,uncertainty:.9}),"uncertainty blocks");
 e.fm460Rejects(p,[{...known,memoryAge:.5}],v,null);
 row=JSON.parse(e.fmAuditExport()).comparableCirculation.teams[side];check(row.visibility===1&&row.geometry===1,"reason flags");
}
const results=[];
const formations=["4-3-3","4-2-3-1","4-4-2","3-4-3","3-5-2"];
for(const [i,formation] of formations.entries())for(const side of [0,1])for(const preset of ["reference450","consolidated","support460"]){
 for(const id of ["system-blue","system-red"]){nodes[id].value=formation;nodes[id].onchange();}
 e.jlStartScenario("trap",side,e.ftLabPresets[preset],13001+i);
 for(let j=0;j<960;j++)e.update(1/120);
 const a=e.get(),data=JSON.parse(e.fmAuditExport());
 check(a.players.every(p=>p.formation===formation&&[p.x,p.y,p.vx,p.vy].every(Number.isFinite)),"formations finite");
 check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");
 check(data.comparableCirculation.teams.every(row=>Object.values(row).every(v=>Number.isFinite(v)&&v>=0)),"numeric observer");
 results.push({formation,side,preset,passes:a.passes,shots:a.shots,turnovers:a.turnovers,supports:a.jmStats[321].changes,weakProgress:a.jmStats[322].changes,rows:data.comparableCirculation.teams});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));