// 0.570: factorial interior reception comparison in live engine, minimal DOM.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,players,fmPhysicalLabel,fm530Profile,angleDelta,fm560Outlet,fm560Reason,fm538Free,fm538Contact,fm538Tick,fm530Contact,observeRivals,knownTeammates,perceivedOpposition,activate:t=>{fm530Build={t,until:elapsed+7,contacts:1,targets:[]}},get:()=>({owner,flight,players,elapsed,restart,jmStats,rows:fm538Rows,base:fm530Rows,second:fm538Second,episode:fm538Episode,passes,turnovers,continuity:fm550Rows,samples:fm550Samples,plan:fm550Plan,interior:fm560Rows,samples510:fm510Samples,reception:fm570Rows,episodes:fm570Samples}),fmValidSharedModes};\n})();";
const instrument=src.replace(marker,expose);
if(instrument===src)throw Error('instrumentation');
const nodes={};class E{constructor(){this.style={};this.dataset={};this.children=[];this.hidden=false;this.textContent='';this.value='';}setAttribute(k,v){this[k]=v;}append(...v){this.children.push(...v);}appendChild(v){this.append(v);}replaceChildren(...v){this.children=v;}querySelectorAll(){return this.children;}insertAdjacentElement(_,e){if(e.id)nodes[e.id]=e;}insertAdjacentHTML(){}}
const doc={head:new E(),getElementById:id=>nodes[id]||(nodes[id]=new E()),createElement:()=>new E()},logs=[];
new Function('document','requestAnimationFrame','fetch','console',instrument)(doc,()=>{},async()=>({ok:false}),{error:(...a)=>logs.push(a.map(String).join(' '))});
const e=globalThis.__engine;let count=0;function check(v,m){if(!v)throw Error(m);count++;}
const results=[];
for(const preset of ["consolidated","interior558","interior562","reception568"])for(const t of [0,1])for(const seed of [13001,13002])for(const height of ["medio","alto"])for(const scene of ["interior560","interiorBlocked560"]){
 e.jlStartScenario(scene,t,e.ftLabPresets[preset],seed);
 nodes["def-height-"+(1-t)].value=height;nodes["def-height-"+(1-t)].onchange();
 nodes["def-policy-"+(1-t)].value=height==="alto"?"recuperar":"auto";nodes["def-policy-"+(1-t)].onchange();
 check(e.fmValidSharedModes(e.ftLabPresets[preset]),"compatible");
 let receivedAt=null,after4=null;
 for(let i=0;i<960;i++){e.update(1/120);const a=e.get();
  if(receivedAt===null&&a.interior[t].received>0)receivedAt=a.elapsed;
  if(receivedAt!==null&&after4===null){
   if(a.restart)after4="censored";
   else if(a.owner&&a.owner.t!==t||a.flight&&a.flight.t!==t)after4="lost";
   else if(a.elapsed-receivedAt>=4)after4=a.owner?.t===t||a.flight?.t===t?"retained":"censored";
  }
 }
 const a=e.get(),r=a.interior[t],q=a.reception[t];
 check(!Object.values(a.jmStats).some(q=>q.errors),"trial");check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)),"finite");
 check(r.received+r.intercepted+r.other<=r.launched&&r.launched<=r.requests,"pass accounting");
 check(r.retained+r.lost+r.retentionCensored<=r.received,"retention accounting");
 check(q.retained+q.lost+q.retentionCensored<=q.receipts&&q.firstCarry+q.firstPass+q.firstScan+q.otherFirst<=q.receipts,"episode accounting");
 if(scene==="interiorBlocked560")check(r.requests===0,"blocked countercase");
 results.push({preset,t,scene,seed,height,passes:a.passes,losses:a.turnovers,rows:r,reception:q,episodes:a.episodes,after4});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));