// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,get:()=>({owner,flight,players,bx,by,elapsed,passes,shots,turnovers,jmStats,restart,restartGuard,offsidePhase,roll:pos292Roll,loose,ballHeight,trace:[...destinationTrace.values()],handoff:fm580Rows,paths:fm590Rows,collective:fm610Rows,complement:fm614Rows,anticipation:fm630Rows,spatial:fm640Rows,recycle:fm650Rows,coach:fm599Rows,danger:fm599Danger}),fmPhysicalLabel,fm650Choose,fm640WideCandidates,fm510ChooseAction,knownTeammates,pos261Carry,fm599Space,fm599Emergency,fm599Pressing,fm599Wide,fm599Clear,pos292Residual,pos292Step,pos292Advance,movement,setDestinationTrace,fm562Enforce,defensiveOrder,defensiveBlockTargets,fmValidSharedModes,fm520Shape,fm520Targets,fm520Policy,beginRestart,kickTo,capture,observeTeammates,observeRivals,perceivedOpposition,launchTest:(p,x,y,loft)=>{releaseKick(p,x,y,'pass');flight.loft=loft;},setBall:(x,y)=>{bx=x;by=y;}};\n})();";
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

for(const t of [0,1])for(const mode of ["openLink","blockedLink","noLoad"]){
 e.jlStartScenario("supportEscape",t,e.ftLabPresets.profile660,13017);
 const a=e.get(),p=a.owner,mirror=(x,y)=>({x:t?100-x:x,y:t?64-y:y});
 const mates=a.players.filter(q=>q.t===t&&q!==p),wide=mates.find(q=>e.fm599Wide(q)&&(t?q.y<32:q.y>32)),central=mates.find(q=>q.role==="midfielder"&&!e.fm599Wide(q));
 Object.assign(p,mirror(42,14),{bodyAngle:t?-Math.PI/2:Math.PI/2,controlUntil:0,recoveryUntil:0,scanUntil:0});
 Object.assign(wide,mirror(42,54),{cool:0});Object.assign(central,mirror(30,32),{cool:0});
 mates.filter(q=>q!==wide&&q!==central).forEach((q,i)=>Object.assign(q,mirror(8+(i%3)*7,5+Math.floor(i/3)*22),{cool:0}));
 const coords=[[96,32],[48,14],[53,16],[48,23],[42,38],[82,40],[86,18],[89,30],[87,9],[90,52],[93,43]];
 if(mode==="blockedLink")coords[5]=[36,23];
 if(mode==="noLoad"){coords[1]=[78,10];coords[2]=[80,20];coords[3]=[80,28];}
 a.players.filter(q=>q.t!==t).forEach((q,i)=>Object.assign(q,mirror(...coords[i]),{vx:0,vy:0,cool:0}));
 e.setBall(p.x,p.y);e.observeTeammates(p);e.observeRivals(p);
 const v=e.perceivedOpposition(p),known=e.knownTeammates(p),q=e.fm650Choose(p,known,v);
 if(mode==="openLink"){
  check(q?.m.id===central.id,"initial link selector");
  e.fm510ChooseAction(p);let z=e.get();check(z.recycle[t].starts===1,"autonomous start");check(z.flight?.target?.id===central.id,"first actual launch");
  for(let i=0;i<720;i++)e.update(1/120);
  z=e.get();check(z.recycle[t].contacts>=1,"actual first intended contact");check(z.recycle[t].completed<=z.recycle[t].starts,"completion accounting");check(z.recycle[t].profileFlight>0&&z.recycle[t].profileControl===1,"real profile applied");check(z.recycle[t].secondChecks>=1,"second link diagnosed");
 }else check(!q,"negative selector "+mode);
 check(!Object.values(e.get().jmStats).some(q=>q.errors),"errors");
 results.push({t,mode,selected:q?.m.id??null,recycle:{...e.get().recycle[t]}});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));