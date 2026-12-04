// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,render,get:()=>({owner,flight,players,bx,by,elapsed,score,passes,shots,turnovers,jmModes,jmStats,running,stage,pos292Roll,restart}),enterDecisionMode,enterFreeMode,fmAuditSnapshot,fmPhysicalLabel,kickTo,capture,restorePosition,ftRender,setupRoll:(p,source)=>{owner=null;flight=null;loose=true;bx=p.x;by=p.y;pos292Roll={ux:1,uy:0,speed:8,source:{t:source}};},pos292Advance,setupWall:(p,q,next)=>{owner=null;loose=false;flight={from:p,target:q,t:p.t,kind:\"pass\",x:p.x,y:p.y,tx:q.x,ty:q.y,duration:.4,age:.4,contactSpeed:15};techAction={kind:\"wall\",repeat:true,actor:p,target:q,nextTarget:next,firstTouch:true,phase:0,runX:next.x,runY:next.y};},getWall:()=>techAction,releaseKick};\n})();";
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
check(e.fmPhysicalLabel()==="0.470","start");
const formations=["4-3-3","4-2-3-1","4-4-2","3-4-3","3-5-2"];
const result=[];
for(const [i,formation] of formations.entries())for(const side of [0,1]){
 const select=nodes[side?"system-red":"system-blue"];select.value=formation;select.onchange();
 const other=nodes[side?"system-blue":"system-red"];other.value=formations[(i+1)%5];other.onchange();
 e.jlStartScenario(["trap","progression","flank","finish","buildup"][i],side,e.ftLabPresets.reference420,13001+i);
 for(const t of [0,1]){const height=nodes["def-height-"+t],policy=nodes["def-policy-"+t];height.value=["alto","medio","bajo"][(i+t)%3];height.onchange();policy.value=["recuperar","auto","replegar"][(i+t)%3];policy.onchange();check(e.get().players.filter(p=>p.t===t).every(p=>p.defHeight===height.value&&p.defPolicy===policy.value),"defense options");}
 check(e.get().players.filter(p=>p.t===side).every(p=>p.formation===formation),"formation");
 for(let j=0;j<1200;j++){e.update(1/120);if(j%120===119){const a=e.get();check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=64),"finite players");check(Number.isFinite(a.bx)&&Number.isFinite(a.by),"finite ball");}}
 const a=e.get(),audit=e.fmAuditSnapshot();check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");check(audit.teams.every(row=>Object.values(row).every(v=>Number.isFinite(v)&&v>=0)),"audit numeric");check(audit.teams.every((row,t)=>row.controls===row.controlCompleted+row.controlLost+row.controlCensored+(audit.pending===t?1:0)),"control accounting");
 result.push({formation,side,passes:a.passes,shots:a.shots,turnovers:a.turnovers,receipts:audit.teams.reduce((n,x)=>n+x.receipts,0),roll:audit.teams.reduce((n,x)=>n+x.rollContacts,0),momentum:audit.teams.reduce((n,x)=>n+x.momentumDistance,0)});
}
e.jlStartScenario("trap",0,e.ftLabPresets.reference420,73);
const a=e.get(),signature=()=>JSON.stringify(e.get().players.map(p=>[p.x,p.y,p.vx,p.vy]));
const before=signature(),ball=[a.bx,a.by];e.enterDecisionMode();
check(e.get().stage==="choose"&&e.fmPhysicalLabel()==="0.420","guided retains engine");
check(signature()===before,"guided preserves positions");
check(e.get().bx===ball[0]&&e.get().by===ball[1],"guided preserves ball");
e.restorePosition();check(signature()===before&&e.fmPhysicalLabel()==="0.420","restore positions");
e.enterFreeMode();check(signature()===before&&e.fmPhysicalLabel()==="0.420","free positions");
e.ftRender();check(nodes["fm-audit-state"].textContent.includes("recepciones"),"audit panel");

for(const side of [0,1]){
 e.jlStartScenario("progression",side,e.ftLabPresets.reference420,73);
 const a=e.get(),p=a.owner;
 for(const q of a.players)if(q!==p){q.x=10;q.y=60;}
 p.x=50;p.y=32;p.cool=0;e.setupRoll(p,1-side);e.pos292Advance(1/120);
 check(e.get().owner===p,"rolling capture");
 const row=e.fmAuditSnapshot().teams[side];check(row.rollContacts===1&&row.rollInterceptions===1&&row.receipts===1,"rolling interception counted");
}
for(const side of [0,1]){
 e.jlStartScenario("progression",side,e.ftLabPresets.reference420,73);
 const a=e.get(),q=a.owner,dir=side?-1:1;
 const others=a.players.filter(x=>x.t===side&&x!==q&&x.role!=="keeper");
 const p=others[0],next=others[1];
 for(const x of a.players){x.x=side?90:10;x.y=60;x.cool=0;}
 q.x=50;q.y=32;q.bodyAngle=side?Math.PI:0;p.x=50+dir*6;p.y=32;next.x=50+dir*8;next.y=32;
 e.setupWall(p,q,next);e.capture(q,"test wall");
 check(e.getWall().returnMode==="firstTouch","eligible wall capture");
 e.getWall().phase=1;e.releaseKick(q,next.x,next.y,"pass",next);
 check(e.fmAuditSnapshot().teams[side].wallDirect===1,"actual wall launch counted");
}
const longer=[];
for(const preset of ["coach294","reference404","reference420"]){
 for(const [side,id] of ["system-blue","system-red"].entries()){nodes[id].value="4-3-3";nodes[id].onchange();nodes["def-height-"+side].value="medio";nodes["def-height-"+side].onchange();nodes["def-policy-"+side].value="auto";nodes["def-policy-"+side].onchange();}
 e.jlStartScenario("trap",0,e.ftLabPresets[preset],13001);
 for(let j=0;j<3600;j++){e.update(1/120);if(j%120===119){const a=e.get();check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)),"long finite players");check(Number.isFinite(a.bx)&&Number.isFinite(a.by),"long finite ball");}}
 const a=e.get();check(Math.abs(a.elapsed-30)<1e-6,"30 second clock");
 check(!Object.values(a.jmStats).some(x=>x.errors),"long trial errors");
 longer.push({preset,passes:a.passes,shots:a.shots,turnovers:a.turnovers,audit:e.fmAuditSnapshot()});
}
console.log(JSON.stringify({longer}));

check(!logs.length,"logs");console.log(JSON.stringify({checks:count,result}));