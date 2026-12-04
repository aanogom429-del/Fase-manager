// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose='globalThis.__engine={ftLabPresets,ftStartHybrid,jlStartScenario,update,render,get:()=>({owner,flight,players,bx,by,elapsed,score,passes,shots,turnovers,jmModes,jmStats,running,stage,pos292Roll}),enterDecisionMode,enterFreeMode,pos405ReceptionBrake,pos409TurnFactor,pos310CarryFactor,canFirstTouch,mtReceiverProfile,advancePlayer,prepareReception,fmPhysicalLabel,kickTo,capture,observeRivals,perceivedOpposition};\n})();';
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
const {e,logs}=env();check(e.fmPhysicalLabel()==='0.470','start label');check(!logs.length,'startup errors');
for(const dir of [-1,1]){
 const angle=dir===1?0:Math.PI,p={x:50,y:32,t:dir===1?0:1,role:'midfielder',bodyAngle:angle,controlAngle:angle,vx:dir*5,vy:0,braking:30};
 const open={rivals:[{x:50,y:49,radius:1}],uncertainty:.1},blocked={rivals:[{x:50+dir*3,y:32,radius:1}],uncertainty:.1},look={x:50+dir*3,y:32};
 check(e.pos405ReceptionBrake(p,open,look)===16.5,'open momentum');check(e.pos405ReceptionBrake(p,blocked,look)===30,'blocked brake');check(e.pos405ReceptionBrake(p,{...open,uncertainty:.8},look)===30,'unknown brake');
 check(e.pos409TurnFactor(p,angle)===1,'straight');check(e.pos409TurnFactor(p,angle+Math.PI)<e.pos409TurnFactor(p,angle+Math.PI/2),'reverse lower');check(e.pos409TurnFactor({...p,vx:0},angle+Math.PI)===1,'stationary');
 check(e.pos310CarryFactor(p,open)>e.pos310CarryFactor(p,blocked),'pressure slows');
 // First touch: use live players and the real eligibility function.
 e.jlStartScenario('progression',p.t,e.ftLabPresets.reference420,13001);
 const a=e.get(),receiver=a.owner;
 receiver.x=50;receiver.y=32;receiver.bodyAngle=angle;
 for(const q of a.players)if(q!==receiver){q.x=dir===1?10:90;q.y=60;}
 const target=a.players.find(q=>q.t===p.t&&q!==receiver&&q.role==='midfielder');
 const f={kind:'pass',t:p.t,x:50+dir*6,y:32,tx:50,ty:32,age:.4,duration:.4,contactSpeed:15};
 const straight={x:50+dir*8,y:32},lateral={x:50+dir*8*Math.cos(75*Math.PI/180),y:32+8*Math.sin(75*Math.PI/180)};
 check(e.canFirstTouch(receiver,f,straight,target),'front first touch');
 check(!e.canFirstTouch(receiver,f,lateral,target),'outside kick cone requires control');
 check(!e.canFirstTouch(receiver,{...f,contactSpeed:25},straight,target),'fast pass requires control');
 check(!e.canFirstTouch(receiver,{...f,t:1-p.t},straight,target),'opponent pass not wall');
 const rival=a.players.find(q=>q.t!==p.t);rival.x=receiver.x+dir;rival.y=32;
 check(!e.canFirstTouch(receiver,f,straight,target),'pressure requires control');
}
const summary=[];
for(const preset of ['reference404','reference420'])for(const side of [0,1])for(const scene of ['trap','progression','flank','finish']){
 e.jlStartScenario(scene,side,e.ftLabPresets[preset],13001);
 for(let i=0;i<480;i++)e.update(1/120);
 const a=e.get();
 check(Math.abs(a.elapsed-4)<1e-6,'clock');
 check(a.players.every(p=>[p.x,p.y,p.vx,p.vy].every(Number.isFinite)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=64),'finite pitch');
 check(Number.isFinite(a.bx)&&Number.isFinite(a.by),'ball finite');
 check(!Object.values(a.jmStats).some(x=>x.errors),'trial errors');
 summary.push({preset,side,scene,passes:a.passes,shots:a.shots,turnovers:a.turnovers});
}
check(!logs.length,'engine logs');
console.log(JSON.stringify({checks:count,summary}));
