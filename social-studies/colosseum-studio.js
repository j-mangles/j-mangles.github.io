/* Colosseum architectural reconstruction: schematic elliptical geometry, not a surveyed model. */
(function(g){
"use strict";
const M=g.Model3D, N=32, TAU=2*Math.PI;
const parts=[
{id:"arcade",btn:"Exterior arcades",name:"Exterior arcades",say:"Repeated arches and piers supported the outer façade. Three lower levels had arched openings; the upper attic was a solid wall with windows. The model uses 32 enlarged bays for visibility, not the original bay count."},
{id:"attic",btn:"Attic & awning",name:"Attic and awning",say:"The highest exterior storey included openings and fittings for the system of masts that supported an adjustable awning (velarium). The fabric is not reconstructed."},
{id:"elite",btn:"Lower seating",name:"Lower seating",say:"The emperor and high-status spectators had privileged positions close to the arena. Seating assignments reflected rank; not every spectator had the same view."},
{id:"middle",btn:"Middle seating",name:"Middle seating",say:"Different orders of Roman society were assigned different seating sections. Passageways and barriers directed spectators to designated places."},
{id:"upper",btn:"Upper seating",name:"Upper seating",say:"Lower-status spectators and many women were assigned to more distant sections; exceptions and rules changed. These bands summarize a complex seating system."},
{id:"passage",btn:"Passageways",name:"Radial passages",say:"Stairs and corridors carried spectators through the building. The radial markers illustrate access routes, not an exact historical circulation plan."},
{id:"arena",btn:"Arena floor",name:"Arena",say:"The sand-covered performance floor concealed the service spaces beneath. Public spectacles expressed imperial patronage and often involved coerced and dangerous labour."},
{id:"hypogeum",btn:"Underground",name:"Hypogeum",say:"The underground complex, developed after the amphitheatre first opened in 80 CE, housed corridors, equipment and lifting mechanisms. The simplified partitions below the removable floor suggest this hidden work."}];
const tones={ground:"#d2c5a8",stone:"#cbb795",arch:"#e0ccb0",attic:"#bba17c",elite:"#d1a56f",middle:"#c7bd9e",upper:"#a9b9ae",passage:"#807869",sand:"#d7b77d",under:"#9e876c",dark:"#756754"};
function P(r,a,y){return [r*1.27*Math.cos(a),y,r*Math.sin(a)];}
function wedge(r0,r1,a,b,y0,y1,tone,part){
 const p=[P(r0,a,y0),P(r1,a,y0),P(r1,b,y0),P(r0,b,y0)],q=[P(r0,a,y1),P(r1,a,y1),P(r1,b,y1),P(r0,b,y1)];
 return M.solid([{p,tone},{p:q,tone},...p.map((x,i)=>({p:[x,p[(i+1)%4],q[(i+1)%4],q[i]],tone}))],part);
}
function scene(st,o){
 const base=[M.box(-58,58,-2,0,-47,47,"ground")],inner=[],seats=[],outer=[],deck=[];
 const visible=a=>!st.cut||!(Math.sin(a)>.001&&Math.cos(a)>.001);
 for(let i=0;i<N;i++){
  const a=i*TAU/N,b=(i+1)*TAU/N,m=(a+b)/2;if(!visible(m))continue;
  base.push(wedge(25,43,a,b,0,1.2,"stone","arcade"));
  for(let level=0;level<3;level++){
   const y=1.2+level*7.1,r0=40.4,r1=43;
   // Enlarged arch-shaped openings: jambs, progressively narrower upper opening, and lintel.
   for(const [u,v] of [[0,.20],[.80,1]])outer.push(wedge(r0,r1,a+(b-a)*u,a+(b-a)*v,y,y+5.4,"stone","arcade"));
   for(const [u,v] of [[.20,.31],[.69,.80]])outer.push(wedge(r0,r1,a+(b-a)*u,a+(b-a)*v,y+3.8,y+5.4,"arch","arcade"));
   for(const [u,v] of [[.31,.40],[.60,.69]])outer.push(wedge(r0,r1,a+(b-a)*u,a+(b-a)*v,y+4.6,y+5.4,"arch","arcade"));
   outer.push(wedge(r0-.4,r1+.3,a,b,y+5.4,y+7.1,"stone","arcade"));
  }
  outer.push(wedge(40.4,43,a,a+(b-a)*.37,22.5,28.6,"attic","attic"),wedge(40.4,43,a+(b-a)*.63,b,22.5,28.6,"attic","attic"),wedge(40.4,43,a+(b-a)*.37,a+(b-a)*.63,22.5,24.1,"attic","attic"),wedge(40.4,43,a+(b-a)*.37,a+(b-a)*.63,25.7,28.6,"attic","attic"));
  if(i%4===0)outer.push(M.column(P(43,m,0)[0],P(43,m,0)[2],.35,28.6,31,"dark","attic"));
  for(let tier=0;tier<9;tier++){
   const r=24.5+tier*1.77,y=5.2+tier*2.08,id=tier<2?"elite":tier<6?"middle":"upper",tone=i%8===0?"passage":id;
   seats.push(wedge(r,r+1.77,a,b,Math.max(1.2,y-1.8),y,tone,i%8===0?"passage":id));
  }
 }
 // Underground corridor grid; the visible arena slab hides it when enabled.
 const rows=[-13,-6,0,6,13];
 for(const z of rows){const x=1.27*Math.sqrt(23*23-z*z);inner.push(M.box(-x,x,.2,3.1,z-.28,z+.28,"under","hypogeum"));}
 for(const x of [-20,-10,0,10,20]){
   const z=Math.sqrt(23*23-(x/1.27)**2);
   for(const [a,b] of [[-z,-2],[2,z]])inner.push(M.box(x-.25,x+.25,.2,3.1,a,b,"under","hypogeum"));
 }
 for(const x of [-14,0,14])inner.push(M.box(x-1.5,x+1.5,.1,.5,-1.6,1.6,"dark","hypogeum"));
 if(st.floor){for(let i=0;i<N;i++){const a=i*TAU/N,b=(i+1)*TAU/N;if(visible((a+b)/2))deck.push(wedge(.05,24.4,a,b,3.2,4.4,"sand","arena"));}}
 const view={W:o.W,H:o.H,top:15,bottom:15,s:10*o.k,sel:st.sel,tones};
 // Depth-sort the architectural solids together so the near façade can occlude seating correctly.
 return M.paint([base,inner,[...seats,...outer,...deck]],st,view).html;
}
function plan(){
 let s='<svg viewBox="0 0 700 420" role="img" aria-label="Simplified overhead seating hierarchy: central arena, privileged lower seats, middle seats, upper seats and radial corridors"><rect width="700" height="420" rx="8" fill="#f3ebda"/>';
 for(const [rx,ry,fill] of [[285,172,"#cbb795"],[255,151,"#a9b9ae"],[215,126,"#c7bd9e"],[173,101,"#d1a56f"],[140,78,"#d7b77d"]])s+='<ellipse cx="350" cy="205" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="#776c59" stroke-width="2"/>';
 for(let i=0;i<8;i++){const a=i*TAU/8;s+='<line x1="'+(350+143*Math.cos(a))+'" y1="'+(205+81*Math.sin(a))+'" x2="'+(350+280*Math.cos(a))+'" y2="'+(205+169*Math.sin(a))+'" stroke="#fff9ed" stroke-width="5"/>';}
 s+='<g font-family="system-ui" font-size="14" fill="#293d43" text-anchor="middle" font-weight="600"><text x="350" y="209">Arena</text><text x="350" y="119">Privileged lower seats</text><text x="350" y="92">Middle sections</text><text x="350" y="65">Upper sections</text><text x="350" y="396">Schematic seating bands · not an exact ticket map</text></g></svg>';return s;
}
g.ColosseumCore={scene,plan,parts};
if(!g.document)return;
M.mount(document.getElementById("model"),{state:{yaw:M.deg(35),pitch:M.deg(34),sel:null,cut:true,floor:true},parts,toggles:[{key:"cut",label:"Cutaway"},{key:"floor",label:"Arena floor visible"}],scene,yawMax:M.deg(180),pitchMax:M.deg(75),aria:"Rotatable schematic Colosseum with selectable façade, seating, arena and underground service rooms. Use arrow keys or turn buttons.",intro:"Toggle the cutaway and arena floor. Compare the public seating with the spaces that spectators did not see."});
document.getElementById("plan").innerHTML=plan();
const ids=["structure","rank","labour"],$=id=>document.getElementById(id),key="colosseum-observations-v1";
try{const d=JSON.parse(localStorage.getItem(key)||"{}");ids.forEach(id=>$(id).value=String(d[id]||"").slice(0,2000));}catch(e){}
function save(){try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(ids.map(id=>[id,$(id).value]))));}catch(e){}}
ids.forEach(id=>$(id).oninput=save);
$("download").onclick=()=>{if(ids.some(id=>$(id).value.trim().split(/\s+/).filter(Boolean).length<8)){$("status").textContent="Write at least eight words in each observation.";return;}const report=["Colosseum explorer — schematic reconstruction",...ids.map(id=>id.toUpperCase()+": "+$(id).value.trim())].join("\n\n");const u=URL.createObjectURL(new Blob([report],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download="colosseum-observations.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);$("status").textContent="Observations downloaded.";};
$("clear").onclick=()=>{if(confirm("Clear your local observations?")){ids.forEach(id=>$(id).value="");save();$("status").textContent="Draft cleared.";}};
})(window);
