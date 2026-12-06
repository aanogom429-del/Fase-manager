// Regression for 0.532. Real engine + minimal DOM, controlled opposition; not browser validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,players,fmPhysicalLabel,fm530Profile,angleDelta,fm538Free,fm538Contact,fm538Tick,fm530Contact,observeRivals,knownTeammates,perceivedOpposition,activate:t=>{fm530Build={t,until:elapsed+7,contacts:1,targets:[]}},get:()=>({owner,flight,players,elapsed,restart,jmStats,rows:fm538Rows,base:fm530Rows,second:fm538Second,episode:fm538Episode,passes,turnovers}),fmValidSharedModes};\n})();";
const instrument=src.replace(marker,expose);
if(instrument===src)throw Error('instrumentation');
const nodes={};class E{constructor(){this.style={};this.dataset={};this.children=[];this.hidden=false;this.textContent='';this.value='';}setAttribute(k,v){this[k]=v;}append(...v){this.children.push(...v);}appendChild(v){this.append(v);}replaceChildren(...v){this.children=v;}querySelectorAll(){return this.children;}insertAdjacentElement(_,e){if(e.id)nodes[e.id]=e;}insertAdjacentHTML(){}}
const doc={head:new E(),getElementById:id=>nodes[id]||(nodes[id]=new E()),createElement:()=>new E()},logs=[];
new Function('document','requestAnimationFrame','fetch','console',instrument)(doc,()=>{},async()=>({ok:false}),{error:(...a)=>logs.push(a.map(String).join(' '))});
const e=globalThis.__engine;let count=0;function check(v,m){if(!v)throw Error(m);count++;}
const results=[];
for(const t of [0,1]){
 e.jlStartScenario("circulation",t,e.ftLabPresets.consolidated,13001);e.activate(t);
 const a=e.get(),p=a.owner,m=a.players.find(q=>q.t===t&&q.role==="midfielder"),r=a.players.find(q=>q.t!==t&&q.role==="winger"),dir=t?-1:1;
 p.x=t?70:30;p.y=5;p.bodyAngle=t?Math.PI:0;
 m.x=p.x+14*dir;m.y=20;m.cool=0;m.vx=0;m.vy=0;
 r.x=p.x+4*dir;r.y=0;r.vx=0;r.vy=0;
 const view={uncertainty:.05,rivals:[{id:r.id,x:r.x,y:r.y,radius:0,seenAt:a.elapsed}]};
 const mate={id:m.id,actual:m,x:m.x,y:m.y,memoryAge:0};
 const q=e.fm538Free(p,[mate],view);
 check(q?.id===m.id,"visible interior outlet "+t);
 check(!e.fm538Free(p,[{...mate,memoryAge:.3}],view),"stale");
 check(!e.fm538Free(p,[mate],{...view,uncertainty:.8}),"uncertain");
 check(!e.fm538Free(p,[mate],{...view,rivals:[{...view.rivals[0],x:p.x+7*dir,y:12.5}]}),"blocked lane");
 const plan={t,kind:"long",second:true};
 e.fm538Contact(p,null,plan);check(e.get().rows[t].secondWon===1,"loose second counted");
 for(let i=0;i<241;i++)e.update(1/120);
 const row=e.get().rows[t];check(row.secondRetained+row.secondLost+row.secondCensored===1,"second outcome "+t);
}
for(const preset of ["reference520","reference530","reference532","reference538"])for(const t of [0,1])for(const height of ["bajo","medio","alto"]){
 e.jlStartScenario("goalKick520",t,e.ftLabPresets[preset],13001);
 nodes["def-height-"+(1-t)].value=height;nodes["def-height-"+(1-t)].onchange();
 nodes["def-policy-"+(1-t)].value=height==="alto"?"recuperar":height==="bajo"?"replegar":"auto";nodes["def-policy-"+(1-t)].onchange();
 check(e.fmPhysicalLabel()===(preset==="reference538"?"0.538":preset.replace("reference","0.")),preset);
 check(e.fmValidSharedModes(e.ftLabPresets[preset]),"compatible");
 for(let i=0;i<1200;i++)e.update(1/120);
 const a=e.get();check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)),"finite");
 check(!Object.values(a.jmStats).some(q=>q.errors),"trial errors");
 results.push({preset,t,height,passes:a.passes,losses:a.turnovers,base:a.base[t],rows:preset==="reference538"?a.rows[t]:null});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));