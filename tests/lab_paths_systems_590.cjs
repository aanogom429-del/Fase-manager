// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows}),fmPhysicalLabel,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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
const {e,logs,nodes}=env(),results=[];
for(const preset of ["consolidated","handoff578","paths588"])for(const t of [0,1])for(const formation of ["4-4-2","3-5-2"])for(const scene of ["flank","progression"]){
 const height="medio";for(const id of ["system-blue","system-red"]){nodes[id].value=formation;nodes[id].onchange();}
 e.jlStartScenario(scene,t,e.ftLabPresets[preset],13003);const def=1-t;
 nodes["def-height-"+def].value=height;nodes["def-height-"+def].onchange();
 nodes["def-policy-"+def].value=height==="alto"?"recuperar":height==="bajo"?"replegar":"auto";nodes["def-policy-"+def].onchange();e.setDestinationTrace(true);
 let n=0,changes=0,duplicate=0,badCover=0,actualDouble=0,prev=null,rapid=0,lastChange=-Infinity,streak=0,longest=0,episodesDouble=0,goalLimited=0,goalValid=0;
 for(let i=0;i<720;i++){const old=e.get().owner;e.update(1/120);const a=e.get(),p=a.owner;
  if(!p||p!==old||p.t!==t||a.flight||a.restart){prev=null;lastChange=-Infinity;streak=0;continue;}
  const press=a.players.find(q=>q.t===def&&q.defDuty==="press"),cover=a.players.find(q=>q.t===def&&q.defDuty==="cover");
  if(!press||!cover)continue;const trace=a.trace.filter(r=>r.team===def&&r.appliedX!==undefined);
  const lead=trace.find(r=>r.id===press.id),c=trace.find(r=>r.id===cover.id);
  if(!lead||!c)continue;n++;if(prev!==null&&prev!==press.id){changes++;if(a.elapsed-lastChange<.4)rapid++;lastChange=a.elapsed;}prev=press.id;
  const dir=def?-1:1,gap=r=>Math.hypot(r.appliedX-p.x,r.appliedY-p.y);
  if(trace.filter(r=>a.players[r.id].role!=="keeper"&&gap(r)<5).length>1)duplicate++;
  if((lead.appliedX-c.appliedX)*dir<3.49){badCover++;const u=def?100-lead.appliedX:lead.appliedX;if(u<5.5){goalLimited++;if((p.x-c.appliedX)*dir>=-0.1&&Math.hypot(lead.appliedX-c.appliedX,lead.appliedY-c.appliedY)>=4&&gap(c)>=4.9)goalValid++;}}
  if(a.players.filter(q=>q.t===def&&q.role!=="keeper"&&Math.hypot(q.x-p.x,q.y-p.y)<3).length>1){actualDouble++;if(!streak)episodesDouble++;streak++;longest=Math.max(longest,streak);}else streak=0;
 }
 const a=e.get();check(n>0,"observations");check(e.fmValidSharedModes(e.ftLabPresets[preset]),"compatible");check(!Object.values(a.jmStats).some(q=>q.errors),"errors");check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)),"finite");results.push({preset,t,scene,height,formation,n,changes,rapid,duplicate,badCover,actualDouble,passes:a.passes,losses:a.turnovers,handoff:a.handoff[def],paths:a.paths[def],longestDouble:longest/120,episodesDouble,goalLimited,goalValid});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));