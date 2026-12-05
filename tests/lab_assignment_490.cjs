// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats}),fmAuditExport,fmPhysicalLabel,fm490Choose,fm490Observe,fm490Contact,fm490Launch,kickTo,capture,observeRivals,observeTeammates,perceivedOpposition};\n})();";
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
for(const side of [0,1]){
 e.jlStartScenario("supportEscape",side,e.ftLabPresets.assign490,73);
 const state=e.get(),p=state.owner,dir=side?-1:1,mirror=x=>side?100-x:x,op=state.players.filter(x=>x.t!==side),mates=state.players.filter(x=>x.t===side&&x!==p&&x.role==="midfielder"),[u,v,w]=mates;
 p.x=mirror(40);p.y=16;p.bodyAngle=Math.PI/2;u.x=mirror(31);u.y=28;v.x=mirror(49);v.y=28;w.x=mirror(35);w.y=20;
 for(const q of [u,v,w]){q.attackBalance=false;q.lineCoverFor=null;q.cool=0;}
 for(const q of op){q.x=mirror(85);q.y=60;}
 p.rivalMemory=op.map(r=>({id:r.id,x:r.x,y:r.y,seenAt:0}));
 p.visualMemory=[u,v].map(r=>({id:r.id,x:r.x,y:r.y,seenAt:0}));
 const q=e.fm490Choose([u,w],[u,v,w],p,()=>1);
 check(q?.[0]===u&&q?.[1]===v,"preserve viable incumbent, replace unavailable support");
 check(e.fm490Choose([u,v],[u,v,w],p,()=>1)===null,"keep valid pair");
 v.attackBalance=1;check(e.fm490Choose([u,w],[u,v,w],p,()=>1)===null,"protect balance");v.attackBalance=0;
 const target={x:u.x,y:u.y+3};e.fm490Observe(side,p,[u],new Map([[u,target]]));u.y+=3;e.fm490Observe(side,p,[u],new Map([[u,target]]));
 check(JSON.parse(e.fmAuditExport()).supportCoordination.assignment[side].arrivals===1,"real position arrival counted once");
 u.attackSupport=1; p.bodyAngle=Math.atan2(u.y-p.y,u.x-p.x);e.kickTo(p,u.x,u.y,"pass",u);
 check(!!e.get().flight,"real launch");e.capture(u,"controlled test contact");
 const row=JSON.parse(e.fmAuditExport()).supportCoordination.assignment[side];
 check(row.launches===1&&row.received===1,"support reception tracked");
}
const results=[];
for(const [i,scene] of ["supportEscape","trap","circulation"].entries())for(const side of [0,1])for(const preset of ["consolidated","assign490"]){
 e.jlStartScenario(scene,side,e.ftLabPresets[preset],13001+i);
 for(let j=0;j<2400;j++)e.update(1/120);
 const a=e.get(),data=JSON.parse(e.fmAuditExport());
 check(a.players.every(p=>[p.x,p.y,p.vx,p.vy].every(Number.isFinite)),"finite players");
 check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");
 check(data.supportCoordination.assignment.every((x,t)=>x.launches===x.received+x.intercepted+x.otherContact+x.censored+(data.supportCoordination.pendingPass?.team===t?1:0)),"contact accounting");
 results.push({scene,side,preset,passes:a.passes,shots:a.shots,turnovers:a.turnovers,rows:data.supportCoordination.teams,assignment:data.supportCoordination.assignment,circulation:data.comparableCirculation.teams.map(x=>({completed:x.completed,progressed:x.progressed}))});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));