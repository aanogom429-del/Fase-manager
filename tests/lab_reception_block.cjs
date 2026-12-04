// Real lab engine in a minimal DOM; not browser, full-match or empirical validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose='globalThis.__engine={ftLabPresets,ftStartHybrid,jlStartScenario,update,render,get:()=>({owner,flight,players,bx,by,elapsed,score,passes,shots,turnovers,jmModes,jmStats,running,stage,pos292Roll}),enterDecisionMode,enterFreeMode,pos293Profile,pos306Speed,pos403ContactSpeed,pos305RollingTarget,pos292Step,pos307Control,prepareReception,jxControlAngle,mtReceiverProfile,fmPhysicalLabel,kickTo,capture};\n})();';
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
const {e,logs}=env();e.jlStartScenario('trap',0,e.ftLabPresets.reference404,13001);check(e.fmPhysicalLabel()==='0.404','reference start');check(!logs.length,'startup errors');
for(const length of [2,8,20,45])for(const power of [.8,1,1.2]){
 const g=e.pos293Profile(length,power);
 for(const dir of [-1,1]){
  const f={kind:'pass',x:50,y:32,tx:50+dir*length,ty:32,duration:g.time,age:g.time,groundProfile:g};
  const a=e.pos403ContactSpeed(f,{x:50,y:32}),b=e.pos403ContactSpeed(f,{x:50+dir*length/2,y:32}),c=e.pos403ContactSpeed(f,{x:50+dir*length,y:32});
  check(Math.abs(a-g.start)<1e-8&&Math.abs(c-g.end)<1e-8&&a>b&&b>c,'contact monotonic');
  f.contactSpeed=b;check(e.pos306Speed(f)===b,'actual speed used');
 }
}
const p={controlDuration:.2,controlError:0,role:'midfielder'};
e.pos307Control(p,8);check(p.controlDuration===.2,'slow control');
e.pos307Control(p,25);check(p.controlDuration>.2&&p.controlDuration<=.4,'fast control');
for(const dir of [-1,1]){
 const ball={x:50,y:32},player={id:6,t:dir===1?0:1,x:50+dir*4,y:32,bodyAngle:dir===1?Math.PI:0,speed:8,acceleration:22,braking:30,vx:0,vy:0,cool:0,reactionDelay:0};
 const roll={ux:dir,uy:0,speed:8,source:{t:player.t}};
 const q=e.pos305RollingTarget(player,roll,ball);
 check(q&&(q.x-ball.x)*dir>.2&&q.t<=.8,'reachable rolling interception');
 check(!e.pos305RollingTarget({...player,cool:1},roll,ball),'cooldown blocks prediction');
 check(!e.pos305RollingTarget({...player,x:50+dir*20},roll,ball),'distance blocks prediction');
 const step=e.pos292Step(roll,2);
 check(step.speed===0&&Math.abs(step.distance-64/12)<1e-8,'physical stopping distance');
}
const summary=[];
for(const preset of ['reference401','reference404'])for(const side of [0,1])for(const scene of ['trap','progression','flank']){
 e.jlStartScenario(scene,side,e.ftLabPresets[preset],13001);
 for(let i=0;i<360;i++)e.update(1/120);
 const a=e.get();
 check(Math.abs(a.elapsed-3)<1e-6,'clock');
 check(a.players.every(p=>[p.x,p.y,p.vx,p.vy].every(Number.isFinite)&&p.x>=0&&p.x<=100&&p.y>=0&&p.y<=64),'finite pitch');
 check(Number.isFinite(a.bx)&&Number.isFinite(a.by),'ball finite');
 check(!Object.values(a.jmStats).some(x=>x.errors),'trial errors');
 summary.push({preset,side,scene,passes:a.passes,shots:a.shots,turnovers:a.turnovers,rollChecks:a.jmStats[305].checks,profileChecks:a.jmStats[224].checks});
}
check(!logs.length,'engine logs');
console.log(JSON.stringify({checks:count,summary}));
