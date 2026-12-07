// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()]}),fmPhysicalLabel,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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
const {e,logs,nodes}=env();const results=[];
for(const t of [0,1])for(const preset of ["reference538","coach596"]){
 e.jlStartScenario("progression",t,e.ftLabPresets[preset],13001);
 check(e.fmValidSharedModes(e.ftLabPresets[preset]),"compatible");
 let a=e.get(),p=a.owner,dir=t?-1:1;
 p.x=t?82:18;p.y=32;p.bodyAngle=t?Math.PI:0;
 for(const q of a.players)if(q!==p){q.x=t?95:5;q.y=q.id%2?4:60;q.cool=20;}
 e.setBall(p.x,p.y);e.launchTest(p,p.x+dir*40,p.y,7);a=e.get();const f=a.flight,land=f.tx;
 // All players cooled down during the flight and roll, so no successful contact stops it.
 let landing=false,firstSpeed=null,maxAdvance=0,previous=Infinity,monotone=true;
 for(let i=0;i<500;i++){e.update(1/120);a=e.get();if(!a.flight&&!landing){landing=true;firstSpeed=a.roll?.speed??0;}if(landing){maxAdvance=Math.max(maxAdvance,(a.bx-land)*dir);if(a.roll){monotone&&=a.roll.speed<=previous+1e-8;previous=a.roll.speed;}}if(a.restart||a.owner)break;}
 check(landing,"landed");check(preset==="coach596"?firstSpeed>0:firstSpeed===0,"residual speed");
 check(preset==="coach596"?maxAdvance>5:maxAdvance<.05,"actual horizontal advance after bounce");
 check(monotone&&!a.roll,"decelerates to stop");
 check(!Object.values(a.jmStats).some(q=>q.errors),"errors");
 results.push({type:"landing",t,preset,firstSpeed,maxAdvance});
}
// An uncontacted aerial ball near the byline must be allowed to leave after landing.
for(const t of [0,1]){
 e.jlStartScenario("progression",t,e.ftLabPresets.coach596,13001);
 let a=e.get(),p=a.owner,dir=t?-1:1;p.x=t?45:55;p.y=12;p.bodyAngle=t?Math.PI:0;
 for(const q of a.players)if(q!==p){q.x=t?95:5;q.y=q.id%2?4:60;q.cool=20;}
 e.setBall(p.x,p.y);e.launchTest(p,p.x+dir*41,p.y,7);let landed=false;
 for(let i=0;i<500;i++){e.update(1/120);a=e.get();landed||=!!a.roll;if(a.restart)break;}
 check(landed&&a.restart?.kind==="goalKick","rolling across byline is goal kick");check(!a.roll,"roll cleared on restart");results.push({type:"exit",t,kind:a.restart.kind});
}
for(const t of [0,1])for(const preset of ["reference538","coach596"])for(const height of ["bajo","medio","alto"]){
 e.jlStartScenario("trap",t,e.ftLabPresets[preset],13001);
 const def=1-t;nodes["def-height-"+def].value=height;nodes["def-height-"+def].onchange();
 nodes["def-policy-"+def].value=height==="alto"?"recuperar":height==="bajo"?"replegar":"auto";nodes["def-policy-"+def].onchange();
 e.setDestinationTrace(true);let n=0,duplicate=0,badCover=0,violations=0,actualDouble=0,goalLimited=0;
 for(let i=0;i<720;i++){const oldOwner=e.get().owner;e.update(1/120);const a=e.get(),p=a.owner;if(!p||p!==oldOwner||a.restart||a.flight||p.t!==t||p.x<12||p.x>88)continue;
 const press=a.players.find(q=>q.t===def&&q.defDuty==="press"),cover=a.players.find(q=>q.t===def&&q.defDuty==="cover");
 const trace=a.trace.filter(r=>r.team===def&&r.appliedX!==undefined);
 const lead=trace.find(r=>r.id===press?.id),c=trace.find(r=>r.id===cover?.id);
 if(!lead||!c)continue;n++;
 const dir=def?-1:1;const gap=r=>Math.hypot(r.appliedX-p.x,r.appliedY-p.y);
 if(trace.filter(r=>a.players[r.id].role!=="keeper"&&gap(r)<5).length>1)duplicate++;
 if((lead.appliedX-c.appliedX)*dir<3.49){const u=def?100-lead.appliedX:lead.appliedX;if(u<5.5&&(p.x-c.appliedX)*dir>=-.1&&Math.hypot(lead.appliedX-c.appliedX,lead.appliedY-c.appliedY)>=4&&gap(c)>=4.5)goalLimited++;else badCover++;}
 if(trace.some(r=>r.id!==press.id&&a.players[r.id].role!=="keeper"&&gap(r)<4.5))violations++;
 if(a.players.filter(q=>q.t===def&&q.role!=="keeper"&&Math.hypot(q.x-p.x,q.y-p.y)<3).length>1)actualDouble++;
 }
 check(n>0,"observed controlled possession");check(!Object.values(e.get().jmStats).some(q=>q.errors),"errors");
 if(preset==="coach596"){check(violations===0,"no secondary target within 4.5");check(badCover===0,"cover behind lead");check(duplicate===0,"no double pressure destination");}
 results.push({type:"defense",t,preset,height,n,duplicate,badCover,violations,actualDouble,goalLimited});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));