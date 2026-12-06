// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,render,get:()=>({owner,flight,players,bx,by,elapsed,score,passes,shots,turnovers,jmModes,jmStats,running,stage,pos292Roll,restart}),enterDecisionMode,enterFreeMode,restorePosition,savePosition,fmPhysicalLabel,fmSharedEngine,fmValidSharedModes,fmAuditExport,ftEndHybrid,pos293Profile,pos292Step};\n})();";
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
const {e,logs,nodes}=env();check(e.fmPhysicalLabel()==="0.510","startup");
const modes=e.ftLabPresets.consolidated;
check([321,323,324,325].every(v=>!modes.includes(v)),"unproven support modes excluded");
check(e.fmValidSharedModes(modes)&&!e.fmValidSharedModes([...modes,modes[0]])&&!e.fmValidSharedModes([...modes,999]),"mode compatibility");
for(const preset of ["coach294","consolidated","pair470","assign490","reference420","consolidated"]){
 e.jlStartScenario("trap",0,e.ftLabPresets[preset],73);
 check(e.fmSharedEngine()===(preset!=="coach294"),"compatibility on preset replacement");
}
for(const side of [0,1]){
 e.jlStartScenario("supportEscape",side,modes,73);
 for(const t of [0,1]){
  nodes["def-height-"+t].value=t?"bajo":"alto";nodes["def-height-"+t].onchange();
  nodes["def-policy-"+t].value=t?"replegar":"recuperar";nodes["def-policy-"+t].onchange();
 }
 const signature=()=>JSON.stringify({p:e.get().players.map(p=>[p.x,p.y,p.vx,p.vy,p.defHeight,p.defPolicy,p.formation]),ball:[e.get().bx,e.get().by],modes:[...e.get().jmModes]});
 const before=signature();e.enterDecisionMode();check(e.get().stage==="choose"&&signature()===before,"guided preserves state and defensive settings");check(e.savePosition().engine==="physical-0400","save schema retained");e.restorePosition();check(signature()===before&&e.fmPhysicalLabel()==="0.510","checkpoint restores state");e.enterFreeMode();check(signature()===before,"free state restored");
}
const results=[];
for(const preset of ["coach294","consolidated"])for(const [i,scene] of ["trap","supportEscape"].entries()){
 for(const [t,id] of ["system-blue","system-red"].entries()){nodes[id].value="4-3-3";nodes[id].onchange();nodes["def-height-"+t].value="medio";nodes["def-height-"+t].onchange();nodes["def-policy-"+t].value="auto";nodes["def-policy-"+t].onchange();}
 e.jlStartScenario(scene,i,e.ftLabPresets[preset],13001+i);
 const start=Date.now();let maxSpeed=0,maxRoll=0;
 for(let j=0;j<7200;j++){e.update(1/120);if(j%120===119){const a=e.get();check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=64),"finite in field");check([a.bx,a.by,a.elapsed].every(Number.isFinite),"finite ball");maxSpeed=Math.max(maxSpeed,...a.players.map(p=>Math.hypot(p.vx,p.vy)));maxRoll=Math.max(maxRoll,a.pos292Roll?.speed??0);}}
 const a=e.get(),audit=JSON.parse(e.fmAuditExport());check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");check(Math.abs(a.elapsed-60)<1e-6,"clock");check(audit.auditAvailable===(preset==="consolidated"),"audit availability explicit");
 results.push({preset,scene,side:i,passes:a.passes,shots:a.shots,turnovers:a.turnovers,score:a.score,maxSpeed,maxRoll,wallMs:Date.now()-start,auditAvailable:audit.auditAvailable,receipts:audit.auditAvailable?audit.summary.teams.reduce((n,x)=>n+x.receipts,0):null});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));