// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats}),fmAuditExport,fmPhysicalLabel,fm480Adjust,markScan:p=>pos291Scans.set(p,{stamp:p.receivedAt??-1,until:elapsed+1}),observeRivals,observeTeammates,perceivedOpposition};\n})();";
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
 e.jlStartScenario("trap",side,e.ftLabPresets.repair480,73);
 const a=e.get(),p=a.owner,mirror=x=>side?100-x:x,op=a.players.filter(x=>x.t!==side),mates=a.players.filter(x=>x.t===side&&x!==p&&x.role==="midfielder"),u=mates[0],v=mates[1];
 p.x=mirror(40);p.y=16;p.bodyAngle=Math.PI/2;u.x=mirror(31);u.y=28;v.x=mirror(49);v.y=28;
 for(const q of [u,v]){q.bodyAngle=Math.atan2(p.y-q.y,p.x-q.x);q.attackBalance=false;q.lineCoverFor=null;q.cool=0;}
 for(const q of op){q.x=mirror(85);q.y=60;}op[0].x=mirror(44);op[0].y=12;
 for(const q of [p,u,v]){q.rivalMemory=op.map(r=>({id:r.id,x:r.x,y:r.y,seenAt:0}));q.visualMemory=[];}
 p.visualMemory=[{id:u.id,x:u.x,y:u.y,seenAt:0}];
 const ranked=[u,v],priority=new Map([[u,2],[v,2]]),locked=new Map([[p,{x:p.x,y:p.y}]]),out=new Map([[u,{x:mirror(31),y:28}],[v,{x:mirror(49),y:22}]]);
 e.markScan(p);
 const repair=e.fm480Adjust(side,p,p,ranked,out,locked,priority);
 check(repair?.p===v&&repair.anchor===u.id,"only blocked support selected");
 check(out.get(u).x===mirror(31)&&out.get(u).y===28,"usable anchor unchanged");
 check(e.fm480Adjust(side,p,p,ranked,out,locked,priority)===repair,"reuse valid plan");
 locked.set(v,repair.q);check(e.fm480Adjust(side,p,p,ranked,out,locked,priority)===null,"protected target cancels");
 const row=JSON.parse(e.fmAuditExport()).supportCoordination.diagnostic[side];check(row.repairPlans===1&&row.repairReused===1&&row.repairInvalidated===1,"accounting");
}
const results=[];
for(const [i,scene] of ["trap","flank","circulation"].entries())for(const side of [0,1])for(const preset of ["consolidated","pair470","repair480"]){
 e.jlStartScenario(scene,side,e.ftLabPresets[preset],13001+i);
 for(let j=0;j<1800;j++)e.update(1/120);
 const a=e.get(),data=JSON.parse(e.fmAuditExport());
 check(a.players.every(p=>[p.x,p.y,p.vx,p.vy].every(Number.isFinite)),"finite players");
 check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");
 check(data.supportCoordination.diagnostic.every(x=>x.pairChecks===x.context+x.perception+x.noPressure+x.existingOutlet+x.insufficientRoles+x.noGeometry+x.noImprovement+x.pairAccepted),"pair gate accounting");
 results.push({scene,side,preset,passes:a.passes,shots:a.shots,turnovers:a.turnovers,rows:data.supportCoordination.teams,diag:data.supportCoordination.diagnostic,circulation:data.comparableCirculation.teams.map(x=>({completed:x.completed,progressed:x.progressed}))});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));