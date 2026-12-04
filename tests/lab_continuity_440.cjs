// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,render,get:()=>({owner,flight,players,bx,by,elapsed,score,passes,shots,turnovers,jmModes,jmStats}),fmAuditExport,fmPhysicalLabel,fm440Corridor,fm440ShortCarry,pos291Action,markSwitch:(p,side)=>pos291Switch.set(p,{stamp:p.receivedAt??-1,side,hops:0,at:elapsed}),advancePlayer,observeRivals,perceivedOpposition};\n})();";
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
 const dir=side?-1:1,angle=side?Math.PI:0;
 const p={id:6,t:side,role:"midfielder",x:50,y:32,vx:dir*5,vy:0,bodyAngle:angle,controlAngle:angle,controlError:.2,braking:30};
 const view={rivals:[{x:50,y:49,radius:0}],uncertainty:.1},blocked={rivals:[{x:50+dir*3,y:32,radius:0}],uncertainty:.1};
 check(!!e.fm440Corridor(p,view),"visible corridor");
 check(!e.fm440Corridor(p,blocked),"pressure blocks");
 check(!e.fm440Corridor(p,view,blocked),"projected pressure blocks");
 check(!e.fm440Corridor({...p,bodyAngle:angle+Math.PI},view),"closed profile");
 check(!e.fm440Corridor({...p,vx:-p.vx},view),"backward motion");
 check(!e.fm440Corridor(p,{...view,uncertainty:.8}),"unknown opposition");
 check(!!e.fm440ShortCarry(p,[],view),"short free advance");
 check(!e.fm440ShortCarry(p,[],view,blocked),"short projected pressure");
 const m={id:5,x:50+dir*10,y:32,memoryAge:0,actual:{id:5,t:side,x:50+dir*10,y:32,cool:0,speed:8,bodyAngle:angle}};
 check(!e.fm440ShortCarry(p,[m],view),"prioritize progressive pass");
 for(const preset of ["reference430","consolidated"]){
  e.jlStartScenario("progression",side,e.ftLabPresets[preset],73);
  const a=e.get(),carrier=a.owner;carrier.x=side?55:45;carrier.y=15;carrier.bodyAngle=Math.PI/2;carrier.receivedAt=0;
  const mate=a.players.find(q=>q.t===side&&q!==carrier&&q.role!=="keeper");mate.x=carrier.x;mate.y=32;mate.cool=0;
  const m={id:mate.id,x:mate.x,y:mate.y,actual:mate,memoryAge:0};
  const v={rivals:[{x:carrier.x+dir*16,y:45,radius:0}],uncertainty:.1};
  e.markSwitch(carrier,1);
  const q=e.pos291Action(carrier,[m],v);
  check(preset==="reference430"?!q:q?.kind==="switch"&&q.m.actual===mate,"recycle beyond old boundary");
 }
}
const results=[];
for(const side of [0,1])for(const seed of [73,13001,25003])for(const scene of ["trap","progression","flank"])for(const preset of ["reference430","consolidated"]){
 e.jlStartScenario(scene,side,e.ftLabPresets[preset],seed);
 for(let i=0;i<1200;i++)e.update(1/120);
 const a=e.get(),data=JSON.parse(e.fmAuditExport());
 check(a.players.every(p=>[p.x,p.y,p.vx,p.vy].every(Number.isFinite)),"finite players");
 check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");
 check(data.context.seed===seed&&data.context.scenario===scene,"export context");
 check(data.episodes.every(x=>typeof x.visibleContinuation==="boolean"&&Number.isFinite(x.perceptionUncertainty)),"diagnostic");
 results.push({side,seed,scene,preset,passes:a.passes,shots:a.shots,turnovers:a.turnovers,episodes:data.episodes.length,opportunities:data.episodes.filter(x=>x.visibleContinuation).length,stops:data.episodes.filter(x=>x.control?.stationaryAfterMoving).length,opportunityStops:data.episodes.filter(x=>x.visibleContinuation&&x.control?.stationaryAfterMoving).length,progress:data.episodes.filter(x=>x.passResult?.advance>=5).length,exits:data.episodes.filter(x=>x.passResult?.pressureExit).length,switches:data.episodes.filter(x=>x.passResult?.switch).length,continuitySteps:a.jmStats[317].changes,shortCarries:a.jmStats[319].changes});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));