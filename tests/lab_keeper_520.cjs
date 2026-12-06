// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase}),fmPhysicalLabel,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition};\n})();";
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
const {e,logs,nodes}=env();const candidate=process.argv.includes("--candidate"),preset=candidate?e.ftLabPresets.consolidated:e.ftLabPresets.reference520;e.jlStartScenario("goalKick520",0,preset,13001);check(candidate?e.fmPhysicalLabel()!=="0.520":e.fmPhysicalLabel()==="0.520","selected preset startup");
const results=[];
for(const formation of ["4-3-3","4-2-3-1","4-4-2","3-4-3","3-5-2"])for(const side of [0,1])for(const mode of ["short","long"]){
 for(const id of ["system-blue","system-red"]){nodes[id].value=formation;nodes[id].onchange();}
 nodes["gk-policy-"+side].value=mode;nodes["gk-policy-"+side].onchange();
 e.jlStartScenario("goalKick520",side,preset,13001);
 let a=e.get(),k=a.players[a.restart.taker],dir=side?-1:1;
 const plan=e.fm520Shape(side,{x:a.restart.x,y:a.restart.y},mode);
 check(plan.out.size===10,"all field players assigned");
 const backs=[...plan.out].filter(([p])=>p.role==="centreBack"),wide=[...plan.out].filter(([p])=>p.role==="fullback");
 if(mode==="short"){check(backs.every(([p,q])=>(q.x-a.restart.x)*dir<=7),"centre backs close");check(wide.every(([p,q])=>q.y===5||q.y===59),"fullbacks open");check([...plan.out].filter(([p])=>p.role==="midfielder").every(([p,q])=>q.x!==a.restart.x),"midfield stagger");}
 else{check(!!plan.target&&plan.target.role==="striker","long striker reference");check([...plan.out].filter(([p,q])=>Math.hypot(q.x-plan.landing.x,q.y-plan.landing.y)<=15).length>=4,"second ball density");}
 let launch=null;for(let i=0;i<2400;i++){e.update(1/120);a=e.get();if(a.flight?.keeperPlan520&&!a.restart){launch=a.flight;break;}}
 check(!!launch,"actual goal kick launched "+formation+" "+side+" "+mode);
 check(launch.keeperPlan520.kind===mode,"selected intent");check(a.restartGuard?.kind==="goalKick"&&a.offsidePhase?.exempt,"restart laws");
 check(mode==="long"?launch.loft===7:!launch.loft,"flight type");
 const maxError=Math.max(...launch.keeperPlan520.targets.map(([id,q])=>Math.hypot(a.players[id].x-q.x,a.players[id].y-q.y)));
 check(maxError<.15,"team ready before launch");
 let second=false;for(let i=0;i<600;i++){e.update(1/120);const a=e.get();second ||= !!a.flight?.keeperPlan520?.second;}
 a=e.get();check(a.players.every(p=>[p.x,p.y,p.vx,p.vy].every(Number.isFinite)),"finite players");check(!Object.values(a.jmStats).some(q=>q.errors),"trial errors");
 results.push({formation,side,mode,launchTime:launch.duration,preparedError:maxError,second,passes:a.passes,turnovers:a.turnovers});
}
for(const side of [0,1])for(const mode of ["short","long","auto"]){
 for(const id of ["system-blue","system-red"]){nodes[id].value="4-3-3";nodes[id].onchange();}
 nodes["gk-policy-"+side].value=mode;nodes["gk-policy-"+side].onchange();
 e.jlStartScenario("goalKick520",side,preset,13001);
 let a=e.get();for(let i=0;i<2400;i++){e.update(1/120);a=e.get();if(a.flight?.keeperPlan520&&!a.restart)break;}
 check(!!a.flight?.keeperPlan520,"restart in all policies");
 check(a.flight.keeperPlan520.kind===(mode==="auto"?"short":mode),"auto open short outlet");
 e.jlStartScenario("progression",side,preset,13001);
 a=e.get();const p=a.owner,k=a.players.find(q=>q.t===side&&q.role==="keeper"),mirror=x=>side?100-x:x;
 p.x=mirror(18);p.y=32;p.bodyAngle=side?0:Math.PI;k.x=mirror(5.5);k.y=32;k.bodyAngle=side?Math.PI:0;
 for(const q of a.players)if(q!==p&&q!==k){q.x=mirror(q.t===side?35:85);q.y=q.id%2?10:54;q.cool=0;}
 e.kickTo(p,k.x,k.y,"pass",k);const targets=e.fm520Targets(side);check(targets?.size===10,"team plans during backpass");
 let received=false,distributed=null;for(let i=0;i<1200;i++){e.update(1/120);a=e.get();if(a.owner===k)received=true;if(a.flight?.from===k&&a.flight?.keeperPlan520){distributed=a.flight.keeperPlan520.kind;break;}}
 check(received&&!!distributed,"actual backpass receipt and distribution");check(mode==="auto"||distributed===mode,"backpass policy");
 check(a.offsidePhase?.exempt===false,"open play does not inherit goal kick exemption");
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));