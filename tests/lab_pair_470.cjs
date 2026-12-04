// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats}),fmAuditExport,fmPhysicalLabel,fm470Triangle,fm470Pair,fm470Observe,markScan:p=>pos291Scans.set(p,{stamp:p.receivedAt??-1,until:elapsed+1}),observeRivals,observeTeammates,perceivedOpposition};\n})();";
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
const {e,logs,nodes}=env();check(e.fmPhysicalLabel()==="0.470","start");
for(const side of [0,1]){
 const dir=side?-1:1,b={x:50,y:15},a={x:50-dir*9,y:25},c={x:50+dir*9,y:25};
 check(e.fm470Triangle(b,a,c),"functional triangle");
 check(!e.fm470Triangle(b,a,{x:50-dir*12,y:28}),"same lane rejected");
 check(!e.fm470Triangle(b,a,{x:50+dir*30,y:25}),"long distance rejected");
 check(!e.fm470Triangle(b,a,{...a}),"overlap rejected");
}
for(const side of [0,1]){
 e.jlStartScenario("trap",side,e.ftLabPresets.pair470,73);
 const a=e.get(),p=a.owner,dir=side?-1:1,mirror=x=>side?100-x:x,op=a.players.filter(x=>x.t!==side),mates=a.players.filter(x=>x.t===side&&x!==p&&x.role==="midfielder"),u=mates[0],v=mates[1];
 p.x=mirror(40);p.y=16;p.bodyAngle=Math.PI/2;u.x=mirror(31);u.y=28;v.x=mirror(49);v.y=28;
 for(const q of [u,v]){q.bodyAngle=Math.atan2(p.y-q.y,p.x-q.x);q.attackBalance=false;q.lineCoverFor=null;}
 for(const q of op){q.x=mirror(85);q.y=60;}op[0].x=mirror(30);op[0].y=16;
 for(const q of [p,u,v]){q.rivalMemory=op.map(r=>({id:r.id,x:r.x,y:r.y,seenAt:0}));q.visualMemory=[];}
 const ranked=[u,v],priority=new Map([[u,2],[v,2]]),locked=new Map([[p,{x:p.x,y:p.y}]]),out=new Map([[u,{x:mirror(31),y:22}],[v,{x:mirror(49),y:22}]]);
 e.markScan(p);
 const pair=e.fm470Pair(side,p,p,ranked,out,locked,priority);
 check(pair?.length===2,"pair created");
 check((pair[0].q.x-p.x)*dir<=-3&&(pair[1].q.x-p.x)*dir>=3,"roles differentiated");
 check(e.fm470Pair(side,p,p,ranked,out,locked,priority)===pair,"valid pair retained");
 locked.set(pair[0].p,pair[0].q);
 check(e.fm470Pair(side,p,p,ranked,out,locked,priority)===null,"locked support invalidates plan");
 const row=JSON.parse(e.fmAuditExport()).supportCoordination.teams[side];
 check(row.plans===1&&row.reused===1&&row.invalidated===1,"plan accounting");
}
const results=[];
for(const [i,formation] of ["4-3-3","4-2-3-1","4-4-2","3-4-3","3-5-2"].entries())for(const side of [0,1])for(const preset of ["consolidated","support460","pair470"]){
 for(const id of ["system-blue","system-red"]){nodes[id].value=formation;nodes[id].onchange();}
 e.jlStartScenario("trap",side,e.ftLabPresets[preset],13001+i);
 for(let j=0;j<960;j++)e.update(1/120);
 const a=e.get(),data=JSON.parse(e.fmAuditExport());
 check(a.players.every(p=>p.formation===formation&&[p.x,p.y,p.vx,p.vy].every(Number.isFinite)),"finite formation");
 check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");
 check(data.supportCoordination.teams.every(row=>Object.values(row).every(v=>Number.isFinite(v)&&v>=0)&&row.samples>=row.twoAvailable&&row.twoAvailable>=row.triangles&&row.triangles>=row.securityAndContinuity),"metric hierarchy");
 results.push({formation,side,preset,passes:a.passes,shots:a.shots,turnovers:a.turnovers,rows:data.supportCoordination.teams,circulation:data.comparableCirculation.teams.map(x=>({completed:x.completed,progressed:x.progressed}))});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));