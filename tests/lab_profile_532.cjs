// Regression for 0.532. Real engine + minimal DOM, controlled opposition; not browser validation.
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../lab/experimental.html'),'utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(src);
const marker='requestAnimationFrame(frame);\n})();';
const expose="globalThis.__engine={ftLabPresets,jlStartScenario,update,players,fmPhysicalLabel,fm530Profile,angleDelta,activate:t=>{fm530Build={t,until:elapsed+7,contacts:1,targets:[]}},get:()=>({owner,flight,players,elapsed,restart,jmStats}),fmValidSharedModes};\n})();";
const instrument=src.replace(marker,expose);
if(instrument===src)throw Error('instrumentation');
const nodes={};class E{constructor(){this.style={};this.dataset={};this.children=[];this.hidden=false;this.textContent='';this.value='';}setAttribute(k,v){this[k]=v;}append(...v){this.children.push(...v);}appendChild(v){this.append(v);}replaceChildren(...v){this.children=v;}querySelectorAll(){return this.children;}insertAdjacentElement(_,e){if(e.id)nodes[e.id]=e;}insertAdjacentHTML(){}}
const doc={head:new E(),getElementById:id=>nodes[id]||(nodes[id]=new E()),createElement:()=>new E()},logs=[];
new Function('document','requestAnimationFrame','fetch','console',instrument)(doc,()=>{},async()=>({ok:false}),{error:(...a)=>logs.push(a.map(String).join(' '))});
const e=globalThis.__engine;let count=0;function check(v,m){if(!v)throw Error(m);count++;}
const results=[];
for(const side of [0,1])for(const preset of ["reference530","reference532"]){
 e.jlStartScenario("progression",side,e.ftLabPresets[preset],13001);
 check(e.fmPhysicalLabel()===(preset==="reference532"?"0.532":"0.530"),"label "+preset);
 check(e.fmValidSharedModes(e.ftLabPresets[preset]),"compatible");
 e.activate(side);
 const p=e.players.find(q=>q.t===side&&q.role==="fullback"),r=e.players.find(q=>q.t!==side&&q.role==="winger"),dir=side?-1:1;
 p.x=side?70:30;p.y=5;p.bodyAngle=Math.PI/2;
 const view={uncertainty:.2,rivals:[{id:r.id,x:p.x,y:13,radius:0}]};
 const rear={x:p.x-12*dir,y:5};
 const q=e.fm530Profile(p,rear,view);
 check(!!q===(preset==="reference532"),"rear profile "+side+" "+preset);
 if(q){check(Math.abs(e.angleDelta(q.angle,Math.atan2(rear.y-p.y,rear.x-p.x)))<=Math.PI/2+1e-8,"incoming");check(Math.abs(e.angleDelta(q.angle,side?Math.PI:0))<=Math.PI/2+1e-8,"forward");}
 check(!e.fm530Profile(p,rear,{...view,uncertainty:.9}),"uncertainty");
 check(!e.fm530Profile(p,rear,{...view,rivals:[{id:r.id,x:p.x+2*dir,y:6,radius:0}]}),"blocked");
 results.push({side,preset,angle:q?.angle??null});
}
check(!logs.length,"runtime logs");
console.log(JSON.stringify({checks:count,results}));