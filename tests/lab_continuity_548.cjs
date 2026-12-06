// Regression for 0.532. Real engine + minimal DOM, controlled opposition; not browser validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,players,fmPhysicalLabel,fm530Profile,angleDelta,fm538Free,fm538Contact,fm538Tick,fm530Contact,observeRivals,knownTeammates,perceivedOpposition,activate:t=>{fm530Build={t,until:elapsed+7,contacts:1,targets:[]}},get:()=>({owner,flight,players,elapsed,restart,jmStats,rows:fm538Rows,base:fm530Rows,second:fm538Second,episode:fm538Episode,passes,turnovers,continuity:fm550Rows,samples:fm550Samples,plan:fm550Plan}),fmValidSharedModes};\n})();";
const instrument=src.replace(marker,expose);
if(instrument===src)throw Error('instrumentation');
const nodes={};class E{constructor(){this.style={};this.dataset={};this.children=[];this.hidden=false;this.textContent='';this.value='';}setAttribute(k,v){this[k]=v;}append(...v){this.children.push(...v);}appendChild(v){this.append(v);}replaceChildren(...v){this.children=v;}querySelectorAll(){return this.children;}insertAdjacentElement(_,e){if(e.id)nodes[e.id]=e;}insertAdjacentHTML(){}}
const doc={head:new E(),getElementById:id=>nodes[id]||(nodes[id]=new E()),createElement:()=>new E()},logs=[];
new Function('document','requestAnimationFrame','fetch','console',instrument)(doc,()=>{},async()=>({ok:false}),{error:(...a)=>logs.push(a.map(String).join(' '))});
const e=globalThis.__engine;let count=0;function check(v,m){if(!v)throw Error(m);count++;}
const results=[];
for(const preset of ["reference538","consolidated"])for(const t of [0,1])for(const scene of ["lateral550","lateral550R"])for(const seed of [13001,13002])for(const height of ["medio","alto"]){
 e.jlStartScenario(scene,t,e.ftLabPresets[preset],seed);
 nodes["def-height-"+(1-t)].value=height;nodes["def-height-"+(1-t)].onchange();
 nodes["def-policy-"+(1-t)].value=height==="alto"?"recuperar":"auto";nodes["def-policy-"+(1-t)].onchange();
 let received=false;for(let i=0;i<960;i++){e.update(1/120);const a=e.get();received ||= a.owner?.t===t&&a.owner?.role==="fullback";}
 const a=e.get();check(!Object.values(a.jmStats).some(q=>q.errors),"trial");check(a.players.every(p=>[p.x,p.y,p.vx,p.vy,p.bodyAngle].every(Number.isFinite)),"finite");
 results.push({preset,t,scene,seed,height,received,passes:a.passes,losses:a.turnovers,rows:a.rows[t],base:a.base[t],continuity:a.continuity[t],samples:a.samples});
}
for(const preset of ["reference538","consolidated"])for(const t of [0,1]){
 e.jlStartScenario("goalKick520",t,e.ftLabPresets[preset],13001);
 nodes["def-height-"+(1-t)].value="medio";nodes["def-height-"+(1-t)].onchange();nodes["def-policy-"+(1-t)].value="auto";nodes["def-policy-"+(1-t)].onchange();
 for(let i=0;i<1440;i++)e.update(1/120);const a=e.get();check(!Object.values(a.jmStats).some(q=>q.errors),"trial");
 results.push({preset,t,scene:"goalKick520",passes:a.passes,losses:a.turnovers,rows:a.rows[t],base:a.base[t],continuity:a.continuity[t],samples:a.samples});
}
check(!logs.length,"logs");console.log(JSON.stringify({checks:count,results}));