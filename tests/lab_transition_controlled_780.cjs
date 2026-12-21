// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,lossPending:fm760Loss}),fmPhysicalLabel,fm770Choice,fm770Plan,fm780Read,fm780Refresh,fm780Final,blockAttitude,arrivalTime,perceives,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;},coachOrder:(p)=>offBallOrders.push({i:p.id,until:elapsed+1})};\n})();";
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
for(const t of [0,1])for(const preset of ['transition770','transition780'])for(const kind of ['downgrade','initial','safeCache','noDelay','emergency','continued','behind','direct','coachOrder']){
 const {e,logs}=env();e.jlStartScenario('progression',t,e.ftLabPresets[preset],13070);
 const a=e.get(),press=a.owner,defenders=a.players.filter(p=>p.t===t&&p.role!=='keeper'&&p!==press),cover=defenders[0],op=a.players.find(p=>p.t!==t&&p.role==='midfielder'),mirror=(x,y)=>({x:t?100-x:x,y:t?64-y:y}),ball=mirror(50,32);
 Object.assign(press,mirror(48.8,32),{bodyAngle:t?Math.PI:0,vx:0,vy:0,defPolicy:'auto',cool:0});
 defenders.forEach((p,i)=>Object.assign(p,mirror(24+i%3*3,12+Math.floor(i/3)*18),{bodyAngle:t?Math.PI:0,vx:0,vy:0,defPolicy:'auto',cool:0}));
 Object.assign(cover,mirror(42,36));Object.assign(op,ball,{bodyAngle:t?0:Math.PI,vx:0,vy:0});e.capture(op,'pérdida sembrada');
 const order=[press,cover,...defenders.filter(p=>p!==cover)],q=mirror(46,32);
 check(e.fmPhysicalLabel().startsWith(preset==='transition780'?'0.780':'0.770'),'effective preset');
 const initial=['initial','safeCache','noDelay','emergency','behind','direct','coachOrder'].includes(kind);
 if(!initial){e.fm770Plan(t,order,ball);check(e.get().lossPending[t].attitude770==='presionar','initial press');e.fm780Read(t,order,ball,'presionar',false);}
 Object.assign(cover,mirror(52,36));e.fm770Plan(t,order,ball);check(e.get().lossPending[t].attitude770==='contener','contain');
 if(kind==='continued')e.fm780Read(t,order,ball,'contener',false);
 Object.assign(press,{intentAt:kind==='noDelay'?e.get().elapsed:e.get().elapsed+.4,intentX:mirror(kind==='safeCache'?45:kind==='behind'?40:50,32).x,intentY:ball.y});
 if(kind==='coachOrder')e.coachOrder(press);
 const prev={x:press.x,y:press.y,vx:press.vx,vy:press.vy,at:press.intentAt};
 let changed;
 if(kind==='direct'){e.defensiveBlockTargets(t,order,ball);changed=press.intentAt===undefined;}
 else {const reading=e.fm780Read(t,order,ball,'contener',kind==='emergency');changed=e.fm780Refresh(t,reading,press,q);}
 const expect=preset==='transition780'&&['downgrade','initial','direct'].includes(kind);
 check(changed===expect,kind+' refresh '+preset+' t='+t+' got='+changed);
 check(press.x===prev.x&&press.y===prev.y&&press.vx===prev.vx&&press.vy===prev.vy,'no teleport or acceleration');
 check(expect?press.intentAt===undefined:press.intentAt===prev.at,'cache preservation');
 const row=e.get().paths[t];check(row.transitionRefresh===Number(expect),'refresh counted');check(row.transitionObservedEpisodes===1,'episode counted once');check(row.transitionEffectiveContain>=1,'effective contain');check(!logs.length,'logs');
 e.capture(press,'recuperación sembrada');check(row.lossRecovered2===1&&!e.get().lossPending[t],'contact observer');
 results.push({t,preset,kind,changed});
}
console.log(JSON.stringify({checks:count,results}));
