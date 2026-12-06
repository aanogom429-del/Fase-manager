// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats}),fmAuditExport,fmPhysicalLabel,fm510Alternatives,fm510Choice,fm510Request,chooseAction,knownTeammates,projectedOpposition,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,advanceKickPreparation};\n})();";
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
for(const side of [0,1]){
 e.jlStartScenario("progression",side,e.ftLabPresets.tactical510,73);
 const a=e.get(),p=a.owner,dir=side?-1:1,angle=side?Math.PI:0;
 const q=a.players.find(x=>x.t===side&&x!==p&&x.role!=="keeper");p.x=50;p.y=32;p.bodyAngle=angle;p.role="midfielder";p.formation="4-3-3";p.recoveryUntil=0;p.scanUntil=0;
 // Choice-level controlled fixture: known alternative features, not a synthetic success in free play.
 const feature={m:{id:q.id,actual:q,x:50+dir*14,y:32},advance:14,length:14,angle:.2,risk:1,space:8,lines:1};
 const base={goalDist:50,uncertainty:.2,pressure:7,futurePressure:6,forward:feature,safety:null,carry:{advance:7}};
 // Use actual non-pivot interior if scenario holder is pivot.
 const interior=a.players.find(x=>x.t===side&&x.role==="midfielder"&&x!==p&&x.id%11!==6);const actor=interior||p;actor.x=50;actor.y=32;actor.bodyAngle=angle;actor.scanUntil=0;actor.recoveryUntil=0;
 const choice=e.fm510Choice(actor,base);
 check(choice?.kind==="progress","clear forward gain");
 check(!e.fm510Choice(actor,{...base,carry:{advance:12}}),"carry competitive");
 check(!e.fm510Choice(actor,{...base,goalDist:20}),"finishing preserved");
 check(!e.fm510Choice(actor,{...base,uncertainty:.9}),"uncertainty blocks");
 check(!e.fm510Choice(actor,{...base,forward:{...feature,risk:4}}),"risk blocks");
 const safety={...feature,advance:-6,angle:.4,space:8,risk:1,lines:0};
 check(e.fm510Choice(actor,{...base,pressure:3.5,futurePressure:3.2,forward:null,carry:null,safety})?.kind==="safety","safe release");
 check(!e.fm510Choice(actor,{...base,pressure:6,futurePressure:6,forward:null,carry:null,safety}),"no forced recycle");
 check(!e.fm510Choice(actor,{...base,pressure:3.5,futurePressure:3.2,forward:null,carry:null,safety:{...safety,angle:2}}),"no unprepared backward kick");
 const rcv=a.players.find(x=>x.t===side&&x!==p&&x.role!=="keeper");rcv.x=50+dir*10;rcv.y=32;rcv.cool=0;p.bodyAngle=angle;
 e.kickTo(p,rcv.x,rcv.y,"pass",rcv);e.fm510Request(p,{kind:"progress",candidate:{m:{id:rcv.id}}});check(!!e.get().flight,"actual launch");
 e.capture(rcv,"controlled contact");let row=JSON.parse(e.fmAuditExport()).tacticalDecisions.teams[side];
 check(row.policyRequested===1&&row.policyLaunched===1&&row.policyReceived===1,"actual contact accounting");
}
for(const side of [0,1]){
 e.jlStartScenario("trap",side,e.ftLabPresets.tactical510,73);
 const a=e.get(),p=a.owner,mirror=x=>side?100-x:x,op=a.players.filter(x=>x.t!==side),mates=a.players.filter(x=>x.t===side&&x!==p);
 p.x=mirror(48);p.y=32;p.bodyAngle=side?Math.PI:0;p.scanUntil=0;p.recoveryUntil=0;p.receivedAt=-1;
 const m=mates.find(x=>x.role==="midfielder"&&x.id%11!==6);for(const q of mates){q.x=mirror(12);q.y=60;}m.x=mirror(64);m.y=32;m.cool=0;
 for(const q of op){q.x=mirror(86);q.y=60;}op[0].x=mirror(55);op[0].y=40;op[1].x=mirror(78);op[1].y=22;op[2].x=mirror(85);op[2].y=32;
 e.observeTeammates(p);e.observeRivals(p);const v=e.perceivedOpposition(p),alts=e.fm510Alternatives(p,e.knownTeammates(p),v,e.projectedOpposition(p,v));
 check(alts.forward?.m.actual===m&&alts.forward.lines>=1,"actual perceived progressive option");
 check(e.fm510Choice(p,alts)?.kind==="progress","actual candidate selected");
 e.chooseAction(p);let data=JSON.parse(e.fmAuditExport()).tacticalDecisions;
 check(data.samples.at(-1).branch==="tactical_progress"&&data.teams[side].policyLaunched===1,"real chooseAction requests and launches");
 e.capture(m,"controlled contact");data=JSON.parse(e.fmAuditExport()).tacticalDecisions;check(data.teams[side].policyReceived===1,"actual selected receiver contact");
}
const results=[];
for(const [i,scene] of ["progression","supportEscape","trap","finish"].entries())for(const side of [0,1])for(const preset of ["consolidated","tactical510"]){
 e.jlStartScenario(scene,side,e.ftLabPresets[preset],13001+i);
 for(let j=0;j<1800;j++)e.update(1/120);
 const a=e.get(),data=JSON.parse(e.fmAuditExport()),t=data.tacticalDecisions;
 check(a.players.every(p=>[p.x,p.y,p.vx,p.vy].every(Number.isFinite)),"finite players");
 check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");
 check(t.teams.every(row=>row.decisions===Object.values(row.branches).reduce((a,b)=>a+b,0)&&row.decisions===Object.values(row.actions).reduce((a,b)=>a+b,0)),"decision accounting");
 check(t.teams.every((row,tidx)=>row.policyRequested===row.policyCancelled+row.policyLaunched+(t.pending?.t===tidx&&!t.pending.launched?1:0)&&row.policyLaunched===row.policyReceived+row.policyIntercepted+row.policyOther+row.policyCensored+(t.pending?.t===tidx&&t.pending.launched?1:0)),"policy accounting");
 results.push({scene,side,preset,passes:a.passes,shots:a.shots,turnovers:a.turnovers,rows:t.teams,changes:a.jmStats[326].changes});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));