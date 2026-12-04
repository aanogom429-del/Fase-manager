// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,render,get:()=>({owner,flight,players,bx,by,elapsed,score,passes,shots,turnovers,jmModes,jmStats}),fmAuditExport,fmPhysicalLabel,fm450Info,fm450Outlet,fm450Request,fm450Contact,fm450Diagnose,fm450Tick,kickTo,kickState,capture,chooseAction,observeTeammates,observeRivals,knownTeammates,perceivedOpposition,advanceKickPreparation};\n})();";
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
check(e.fmPhysicalLabel()==="0.470","start");
for(const side of [0,1]){
 e.jlStartScenario("trap",side,e.ftLabPresets.reference450,73);
 const a=e.get(),p=a.owner,dir=side?-1:1;
 const others=a.players.filter(q=>q.t===side&&q!==p&&q.role!=="keeper");
 const q=others[0],r=others[1],w=others[2];
 for(const x of a.players){x.x=side?5:95;x.y=60;x.cool=0;}
 p.x=50;p.y=10;p.bodyAngle=Math.PI/2;
 q.x=50-dir*5;q.y=20;q.bodyAngle=Math.PI/2;
 r.x=q.x;r.y=32;r.bodyAngle=Math.PI/2;
 w.x=r.x;w.y=48;w.bodyAngle=Math.PI/2;
 const asMate=x=>({id:x.id,x:x.x,y:x.y,actual:x,memoryAge:0});
 // Use actual kick and capture functions; controlled contact injection, not free play.
 e.kickTo(p,q.x,q.y,"pass",q);const k=e.kickState(p);
 e.fm450Request(p,{kind:"reset",m:asMate(q)},k);
 check(e.get().flight===k,"first kick released");
 e.capture(q,"test contact");
 check(e.fm450Info(q)?.hops===1,"first actual receipt advances chain");
 const v={rivals:[{x:side?10:90,y:55,radius:0}],uncertainty:.1};
 check(e.fm450Outlet(q,[asMate(p),asMate(r)],v,e.fm450Info(q))?.actual===r,"interior link");
 e.kickTo(q,r.x,r.y,"pass",r);e.fm450Request(q,{kind:"switch",m:asMate(r)},e.kickState(q));e.capture(r,"test contact");
 check(e.fm450Info(r)?.hops===2,"second link retains objective");
 check(e.fm450Outlet(r,[asMate(q),asMate(w)],v,e.fm450Info(r))?.actual===w,"weak-side link");
 e.kickTo(r,w.x,w.y,"pass",w);e.fm450Request(r,{kind:"switch",m:asMate(w)},e.kickState(r));e.capture(w,"test contact");
 const row=JSON.parse(e.fmAuditExport()).recycle.teams[side];
 check(row.requested===3&&row.launched===3&&row.received===3&&row.completed===1,"three actual contacts complete switch");
 check(!e.fm450Info(w),"stop chain after reaching weak side");
 // Independent interception case.
 e.jlStartScenario("trap",side,e.ftLabPresets.reference450,73);
 const b=e.get(),u=b.owner,z=b.players.find(x=>x.t===side&&x!==u&&x.role!=="keeper"),opp=b.players.find(x=>x.t!==side);
 u.x=50;u.y=10;u.bodyAngle=Math.PI/2;z.x=50;z.y=20;opp.x=50;opp.y=15;
 e.kickTo(u,z.x,z.y,"pass",z);e.fm450Request(u,{kind:"reset",m:asMate(z)},e.kickState(u));e.capture(opp,"test interception");
 check(JSON.parse(e.fmAuditExport()).recycle.teams[side].intercepted===1,"interception terminates");
}
const results=[];
for(const side of [0,1])for(const seed of [73,13001])for(const preset of ["reference440","reference450"]){
 e.jlStartScenario("trap",side,e.ftLabPresets[preset],seed);
 for(let i=0;i<1800;i++)e.update(1/120);
 const a=e.get(),data=JSON.parse(e.fmAuditExport());
 check(a.players.every(p=>[p.x,p.y,p.vx,p.vy].every(Number.isFinite)),"finite players");
 check(!Object.values(a.jmStats).some(x=>x.errors),"trial errors");
 check(data.recycle.teams.every(row=>row.readings===row.noVisible+row.noSafe+row.available),"diagnostic accounting");
 results.push({side,seed,preset,passes:a.passes,shots:a.shots,turnovers:a.turnovers,recycle:data.recycle.teams});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));