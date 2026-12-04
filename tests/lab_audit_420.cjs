// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,render,get:()=>({owner,flight,players,bx,by,elapsed,score,passes,shots,turnovers,jmModes,jmStats,running,stage,pos292Roll,restart}),enterDecisionMode,enterFreeMode,fmAuditSnapshot,fmPhysicalLabel,kickTo,capture,restorePosition,ftRender};\n})();";
const instrument=src.replace(marker,expose);
if(instrument===src)throw Error('instrumentation');
function env(){
 const nodes={};
 class E{constructor(){this.style={};this.dataset={};this.children=[];this.hidden=false;this.textContent='';this.value='';}setAttribute(k,v){this[k]=v;}append(...v){this.children.push(...v);}appendChild(v){this.append(v);}replaceChildren(...v){this.children=v;}querySelectorAll(){return this.children;}insertAdjacentElement(_,e){if(e.id)nodes[e.id]=e;}insertAdjacentHTML(){}}
 const document={head:new E(),getElementById:id=>nodes[id]||(nodes[id]=new E()),createElement:()=>new E()},logs=[];
 new Function('document','requestAnimationFrame','fetch','console',instrument)(document,()=>{},async()=>({ok:false}),{error:(...a)=>logs.push(a.map(String).join(' '))});
 return {e:globalThis.__engine,logs,nodes};
}
let count=0;
function check(v,m){if(!v)throw Error(m);count++;}
const {e,logs,nodes}=env();
check(e.fmPhysicalLabel()==="0.420","start");
const formations=["4-3-3","4-2-3-1","4-4-2","3-4-3","3-5-2"];
const result=[];
for(const [i,formation] of formations.entries())for(const side of [0,1]){
 const select=nodes[side?"system-red":"system-blue"];select.value=formation;select.onchange();
 const other=nodes[side?"system-blue":"system-red"];other.value=formations[(i+1)%5];other.onchange();
 e.jlStartScenario(["trap","progression","flank","finish","buildup"][i],side,e.ftLabPresets.consolidated,13001+i);
 for(const t of [0,1]){const height=nodes["def-height-"+t],policy=nodes["def-policy-"+t];height.value=["alto","medio","bajo"][(i+t)%3];height.onchange();policy.value=["recuperar","auto","replegar"][(i+t)%3];policy.onchange();check(e.get().players.filter(p=>p.t===t).every(p=>p.defHeight===height.value&&p.defPolicy===policy.value),"defense options");}
 check(e.get().players.filter(p=>p.t===side).every(p=>p.formation===formation),"formation");
 for(let j=0;j<1200;j++){e.update(1/120);if(j%120===119){const a=e.get();check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=64),"finite players");check(Number.isFinite(a.bx)&&Number.isFinite(a.by),"finite ball");}}
 const a=e.get(),audit=e.fmAuditSnapshot();check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");check(audit.teams.every(row=>Object.values(row).every(v=>Number.isFinite(v)&&v>=0)),"audit numeric");check(audit.teams.every((row,t)=>row.controls===row.controlCompleted+row.controlLost+row.controlCensored+(audit.pending===t?1:0)),"control accounting");
 result.push({formation,side,passes:a.passes,shots:a.shots,turnovers:a.turnovers,receipts:audit.teams.reduce((n,x)=>n+x.receipts,0),roll:audit.teams.reduce((n,x)=>n+x.rollContacts,0),momentum:audit.teams.reduce((n,x)=>n+x.momentumDistance,0)});
}
e.jlStartScenario("trap",0,e.ftLabPresets.consolidated,73);
const a=e.get(),signature=()=>JSON.stringify(e.get().players.map(p=>[p.x,p.y,p.vx,p.vy]));
const before=signature(),ball=[a.bx,a.by];e.enterDecisionMode();
check(e.get().stage==="choose"&&e.fmPhysicalLabel()==="0.420","guided retains engine");
check(signature()===before,"guided preserves positions");
check(e.get().bx===ball[0]&&e.get().by===ball[1],"guided preserves ball");
e.restorePosition();check(signature()===before&&e.fmPhysicalLabel()==="0.420","restore positions");
e.enterFreeMode();check(signature()===before&&e.fmPhysicalLabel()==="0.420","free positions");
e.ftRender();check(nodes["fm-audit-state"].textContent.includes("recepciones"),"audit panel");
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,result}));