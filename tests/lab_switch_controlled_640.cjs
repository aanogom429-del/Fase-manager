// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,collective:fm610Rows,complement:fm614Rows,anticipation:fm630Rows,spatial:fm640Rows,coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm640WideCandidates,fm640Switch,knownTeammates,fm510ChooseAction,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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

// Controlled mirrored cases on the real engine. We invoke the selector and
// kickTo for the positive case, then advance actual dynamics to contact.
// This is not a claim that the full autonomous decision policy selects it.
for(const t of [0,1])for(const mode of ["open","blocked","hidden","unloaded"]){
 e.jlStartScenario("supportEscape",t,e.ftLabPresets.switch640,13015);
 const a=e.get(),p=a.owner,mirror=(x,y)=>({x:t?100-x:x,y:t?64-y:y});
 const mates=a.players.filter(q=>q.t===t&&q!==p),wide=mates.find(q=>e.fm599Wide(q)&&(t?q.y<32:q.y>32));
 check(!!wide,"wide teammate");
 Object.assign(p,mirror(42,14));p.bodyAngle=t?-Math.PI/2:Math.PI/2;p.controlUntil=0;p.recoveryUntil=0;p.scanUntil=0;
 Object.assign(wide,mirror(42,52));wide.cool=0;
 mates.filter(q=>q!==wide).forEach((q,i)=>{Object.assign(q,mirror(8+(i%3)*7,5+Math.floor(i/3)*22));q.cool=0;});
 const opp=a.players.filter(q=>q.t!==t),coords=[[96,32],[56,14],[57,22],[55,28],[78,55],[82,40],[86,18],[89,30],[87,9],[90,52],[93,43]];
 if(mode==="blocked")coords[4]=[42,34];
 if(mode==="unloaded"){coords[1]=[78,10];coords[2]=[80,20];coords[3]=[80,28];}
 if(mode==="hidden")p.bodyAngle=t?Math.PI/2:-Math.PI/2;
 opp.forEach((q,i)=>{Object.assign(q,mirror(...coords[i]));q.vx=q.vy=0;q.cool=0;});
 e.setBall(p.x,p.y);e.observeTeammates(p);e.observeRivals(p);
 const view=e.perceivedOpposition(p),known=e.knownTeammates(p),c=e.fm640WideCandidates(p,known,view),m=e.fm640Switch(p,known,view);
 check(mode==="open"?m?.id===wide.id:!m,"selector "+mode);
 if(mode==="open"){
  e.kickTo(p,m.x,m.y,"pass",m.actual);
  for(let i=0;i<240;i++)e.update(1/120);
  const r=e.get().spatial[t];
  check(r.switchLaunches===1,"real launch");check(r.switchContacts===1,"actual target contact");
  check(r.choices===0,"manual selector call not autonomous choice");
 }
 check(!Object.values(e.get().jmStats).some(q=>q.errors),"errors");
 results.push({t,mode,loaded:c.loaded,selected:m?.id??null,spatial:e.get().spatial[t]});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));