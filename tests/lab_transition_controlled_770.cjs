// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,lossPending:fm760Loss}),fmPhysicalLabel,fm770Choice,fm770Plan,blockAttitude,arrivalTime,perceives,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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
const results=[];
for(const t of [0,1])for(const mode of ["access","noCover","noAccess","orderRetreat","downgrade"]){
 const {e,logs,nodes}=env();e.jlStartScenario("progression",t,e.ftLabPresets.transition770,13070);
 const a=e.get(),press=a.owner,defenders=a.players.filter(p=>p.t===t&&p.role!=="keeper"&&p!==press),cover=defenders[0],op=a.players.find(p=>p.t!==t&&p.role==="midfielder"),mirror=(x,y)=>({x:t?100-x:x,y:t?64-y:y}),ball=mirror(50,32);
 Object.assign(press,mirror(mode==="noAccess"?33:48.8,32),{bodyAngle:t?Math.PI:0,vx:0,vy:0,defPolicy:mode==="orderRetreat"?"replegar":"auto",cool:0});
 defenders.forEach((p,i)=>Object.assign(p,mirror(24+i%3*3,12+Math.floor(i/3)*18),{bodyAngle:t?Math.PI:0,vx:0,vy:0,defPolicy:"auto",cool:0}));
 Object.assign(cover,mirror(mode==="noCover"?52:42,36));
 Object.assign(op,ball,{bodyAngle:t?0:Math.PI,vx:0,vy:0});
 e.capture(op,"pérdida sembrada");
 const order=[press,cover,...defenders.filter(p=>p!==cover)];
 const q=e.fm770Choice(t,order,ball);e.fm770Plan(t,order,ball);
 const expected=mode==="noCover"?"contener":mode==="noAccess"||mode==="orderRetreat"?"replegar":"presionar";
 check(q===expected,"context "+mode+" got "+q+" time "+e.arrivalTime(press,ball,1.2)+" vision "+e.perceives(press,ball));check(e.get().lossPending[t]?.attitude770===expected,"initial plan");
 const applied=e.blockAttitude(t,ball,press);check(applied===expected,"effective attitude "+mode+" got "+applied);
 if(mode==="downgrade"){Object.assign(cover,mirror(52,36));e.fm770Plan(t,order,ball);check(e.get().lossPending[t].attitude770==="contener","downgrade");Object.assign(cover,mirror(42,36));e.fm770Plan(t,order,ball);check(e.get().lossPending[t].attitude770==="contener","no oscillation");}
 e.capture(press,"recuperación sembrada");const row=e.get().paths[t];check(row.lossEpisodes===1&&row.lossRecovered2===1&&!e.get().lossPending[t],"contact observer");check(!logs.length,"logs");results.push({t,mode,q,applied,down:row.transitionDowngrade});
}
console.log(JSON.stringify({checks:count,results}));