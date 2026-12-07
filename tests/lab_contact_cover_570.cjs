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
const {e,logs,nodes}=env(),results=[];
for(const preset of ["consolidated","reception568"])for(const t of [0,1])for(const kind of ["flight","roll"]){
 e.jlStartScenario("progression",t,e.ftLabPresets[preset],13001);
 let a=e.get(),p=a.owner,dir=t?-1:1;
 p.x=t?82:18;p.y=32;p.bodyAngle=t?Math.PI:0;
 for(const q of a.players)if(q!==p){q.x=t?95:5;q.y=q.id%2?4:60;q.cool=20;}
 e.setBall(p.x,p.y);e.launchTest(p,p.x+dir*40,p.y,7);a=e.get();
 const q=a.players.find(q=>q.t!==t&&q.role==="centreBack");
 // Isolate actual swept contact; one eligible, almost stationary defender.
 q.x=a.flight.tx+dir*(kind==="roll"?7:-1.5);q.y=a.flight.ty;q.vx=q.vy=0;q.speed=.01;q.acceleration=.01;q.cool=0;
 let contact=null,landed=false;
 for(let i=0;i<500;i++){const old=e.get(),wasFlight=!!old.flight,wasRoll=!!old.roll;e.update(1/120);a=e.get();landed||=!!a.roll;
  if(a.owner){contact={id:a.owner.id,stage:wasRoll?"roll":wasFlight?"flight":"loose",t:a.elapsed,landed};break;}}
 check(contact?.id===q.id&&contact.stage===kind,"real "+kind+" contact");check(!a.flight&&!a.roll,"contact clears flight and residual");check(a.turnovers>=1,"opponent turnover");check(!Object.values(a.jmStats).some(q=>q.errors),"errors");
 results.push({preset,t,kind,contact});
}
for(const preset of ["consolidated","reception568"])for(const t of [0,1])for(const scene of ["finish","flank"]){
 e.jlStartScenario(scene,t,e.ftLabPresets[preset],13002);const def=1-t;
 nodes["def-height-"+def].value="bajo";nodes["def-height-"+def].onchange();
 nodes["def-policy-"+def].value="replegar";nodes["def-policy-"+def].onchange();e.setDestinationTrace(true);
 let n=0,changes=0,duplicate=0,badCover=0,actualDouble=0,prev=null;
 for(let i=0;i<720;i++){const old=e.get().owner;e.update(1/120);const a=e.get(),p=a.owner;
  if(!p||p!==old||p.t!==t||a.flight||a.restart){prev=null;continue;}
  const press=a.players.find(q=>q.t===def&&q.defDuty==="press"),cover=a.players.find(q=>q.t===def&&q.defDuty==="cover");
  if(!press||!cover)continue;const trace=a.trace.filter(r=>r.team===def&&r.appliedX!==undefined);
  const lead=trace.find(r=>r.id===press.id),c=trace.find(r=>r.id===cover.id);
  if(!lead||!c)continue;n++;if(prev!==null&&prev!==press.id)changes++;prev=press.id;
  const dir=def?-1:1,gap=r=>Math.hypot(r.appliedX-p.x,r.appliedY-p.y);
  if(trace.filter(r=>a.players[r.id].role!=="keeper"&&gap(r)<5).length>1)duplicate++;
  if((lead.appliedX-c.appliedX)*dir<3.49)badCover++;
  if(a.players.filter(q=>q.t===def&&q.role!=="keeper"&&Math.hypot(q.x-p.x,q.y-p.y)<3).length>1)actualDouble++;
 }
 check(n>0,"near-area observations");check(!Object.values(e.get().jmStats).some(q=>q.errors),"errors");results.push({preset,t,scene,n,changes,duplicate,badCover,actualDouble});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));