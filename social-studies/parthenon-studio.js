/* Schematic Parthenon geometry; 8 x 17 external columns (46 unique). */
(function(g){
"use strict";
const M=g.Model3D;
const parts=[
{id:"steps",btn:"Stepped platform",name:"Stepped platform",say:"The raised platform provided a level base for the temple. The upper step is the stylobate; the original has subtle curvature not drawn here."},
{id:"columns",btn:"Doric columns",name:"Doric colonnade",say:"Eight columns stood at each narrow end and seventeen along each long side, sharing corner columns (46 total). Their capitals carry the horizontal entablature."},
{id:"metopes",btn:"Metopes & triglyphs",name:"Doric entablature",say:"The outer frieze alternated triglyphs with carved metopes. The model uses coloured blocks rather than reproducing the 92 reliefs."},
{id:"pediment",btn:"Pediments",name:"Pediments",say:"Triangular spaces at the east and west ends held sculptures: the birth of Athena in the east and her contest with Poseidon in the west."},
{id:"roof",btn:"Roof",name:"Pitched roof",say:"The original roof included marble tiles. Remove the roof to inspect the interior; this reconstruction does not model the original timber structure."},
{id:"cella",btn:"Cella & rooms",name:"Central building",say:"The larger eastern room housed Athena Parthenos; the smaller western room was separately entered. The roof-off model uses low walls so the layout can be seen."},
{id:"frieze",btn:"Ionic frieze",name:"Ionic frieze",say:"A continuous sculpted band ran around the upper exterior of the inner building, depicting a procession. It was distinct from the outer Doric metopes."},
{id:"statue",btn:"Athena statue",name:"Athena Parthenos",say:"The monumental gold-and-ivory cult image stood in the large eastern chamber. The gold marker is symbolic, not a reconstruction of the sculpture."}];
const tones={stone:"#d7c4a5",step:"#baa686",roof:"#a7794c",dark:"#a99172",frieze:"#69858a",gold:"#c89a39",metope:"#b58153",ground:"#d8d5bd"};
function columnPositions(){const p=[];for(let i=0;i<17;i++){const x=-32+i*4;p.push([x,-13],[x,13]);}for(let j=1;j<7;j++){const z=-13+j*26/7;p.push([-32,z],[32,z]);}return p;}
function scene(st,o){
 const {box,column,solid,paint}=M;const B=box,objs=[],base=[];
 base.push(B(-39,39,-1.8,0,-19,19,"ground"),B(-36,36,0,.8,-17,17,"step","steps"),B(-35,35,.8,1.6,-16,16,"step","steps"),B(-34,34,1.6,2.4,-15,15,"stone","steps"));
 for(const [x,z] of columnPositions()){objs.push(column(x,z,.95,2.4,12.4,"stone","columns"),column(x,z,1.18,12.4,13.2,"stone","columns"),B(x-1.15,x+1.15,13.2,13.65,z-1.15,z+1.15,"stone","columns"));}
 const h=st.cut?4.4:12.2;
 // central walls, separate doorways at east (+x) and west (-x)
 for(const z of [-8.6,8.6])objs.push(B(-25,25,2.4,h,z-.45,z+.45,"stone","cella"));
 for(const x of [-25,25])for(const [a,b] of [[-8.6,-2.2],[2.2,8.6]])objs.push(B(x-.45,x+.45,2.4,h,a,b,"stone","cella"));
 objs.push(B(-9.5,-8.6,2.4,h,-8.6,8.6,"dark","cella"));
 // interior colonnade of the eastern chamber, simplified U
 for(const x of [-4,2,8,14,20])for(const z of [-5.5,5.5])objs.push(column(x,z,.46,2.4,st.cut?5.4:10.8,"stone","cella"));
 for(const z of [-2.8,0,2.8])objs.push(column(-4,z,.46,2.4,st.cut?5.4:10.8,"stone","cella"));
 objs.push(B(-1.5,2,2.4,3.1,-1.8,1.8,"dark","statue"),column(.25,0,.85,3.1,8.2,"gold","statue"));
 if(st.cut||!st.roof){for(const z of [-9,8.65])objs.push(B(-25.3,25.3,h,h+.65,z,z+.35,"frieze","frieze"));for(const x of [-25.65,25.3])objs.push(B(x,x+.35,h,h+.65,-8.65,8.65,"frieze","frieze"));}
 const upper=[];
 if(!st.cut){
 for(const z of [-14.3,12.8]){upper.push(B(-34,34,13.65,15.3,z,z+1.5,"stone","metopes"));for(let i=0;i<32;i++)upper.push(B(-33+i*2.05,-32.3+i*2.05,14.1,15.15,z-.12,z+1.62,"metope","metopes"));}
 for(const x of [-34,32.5]){upper.push(B(x,x+1.5,13.65,15.3,-14.3,14.3,"stone","metopes"));for(let i=0;i<14;i++)upper.push(B(x-.12,x+1.62,14.1,15.15,-13.6+i*2,-12.9+i*2,"metope","metopes"));}
 for(const x of [-34,34]){const a=[x,15.3,-14.3],b=[x,15.3,14.3],c=[x,20.6,0],d=[x+(x<0?1:-1),15.3,-14.3],e=[d[0],15.3,14.3],f=[d[0],20.6,0];upper.push(solid([{p:[a,b,c],tone:"stone"},{p:[d,f,e],tone:"stone"},{p:[a,d,e,b],tone:"dark"},{p:[a,c,f,d],tone:"roof"},{p:[b,e,f,c],tone:"roof"}],"pediment"));}
 }
 if(st.roof&&!st.cut){const a=[-34.6,15.3,-15],b=[34.6,15.3,-15],c=[34.6,20.8,0],d=[-34.6,20.8,0],e=[-34.6,15.3,15],f=[34.6,15.3,15];upper.push(solid([{p:[a,b,c,d],tone:"roof"},{p:[d,c,f,e],tone:"roof"},{p:[a,e,f,b],tone:"dark"},{p:[a,d,e],tone:"stone"},{p:[b,f,c],tone:"stone"}],"roof"));}
 const v=paint([base,objs,upper],st,{W:o.W,H:o.H,top:20,bottom:20,s:12*o.k,sel:st.sel,tones});return v.html;
}
function floorPlan(){
 let s='<svg viewBox="0 0 760 390" role="img" aria-label="Schematic floor plan, east at right, eight columns at each narrow end and seventeen along the sides, two central chambers"><rect x="35" y="55" width="690" height="280" rx="3" fill="#e8dcc4" stroke="#a18b6d" stroke-width="3"/><rect x="48" y="67" width="664" height="256" fill="#fbf6eb" stroke="#b3a38b"/>';
 const X=x=>380+x*9.4,Z=z=>195+z*8.2;
 for(const [x,z] of columnPositions())s+='<circle cx="'+X(x)+'" cy="'+Z(z)+'" r="7.5" fill="#c5af8d" stroke="#806b50"/>';
 s+='<g fill="#c8b392" stroke="#8b7658"><rect x="145" y="124" width="470" height="10"/><rect x="145" y="256" width="470" height="10"/><rect x="145" y="134" width="10" height="43"/><rect x="145" y="213" width="10" height="43"/><rect x="605" y="134" width="10" height="43"/><rect x="605" y="213" width="10" height="43"/><rect x="288" y="134" width="10" height="122"/></g>';
 for(const x of [-4,2,8,14,20])for(const z of [-5.5,5.5])s+='<circle cx="'+X(x)+'" cy="'+Z(z)+'" r="4.5" fill="#b69b72"/>';
 for(const z of [-2.8,0,2.8])s+='<circle cx="'+X(-4)+'" cy="'+Z(z)+'" r="4.5" fill="#b69b72"/>';
 s+='<rect x="374" y="182" width="18" height="26" rx="4" fill="#c89a39"/><g font-family="system-ui" font-size="14" fill="#293d43" text-anchor="middle"><text x="220" y="190">Western</text><text x="220" y="208">room</text><text x="495" y="190">Eastern cella</text><text x="495" y="208">Athena statue at left</text><text x="380" y="28" font-weight="bold">17 columns along each long side</text><text x="380" y="362">West entrance ←   |   → East entrance</text></g></svg>';return s;
}
g.ParthenonCore={columnPositions,scene,floorPlan,parts};
if(!g.document)return;
M.mount(document.getElementById("model"),{state:{yaw:M.deg(-28),pitch:M.deg(26),sel:null,roof:true,cut:false},parts,toggles:[{key:"roof",label:"Roof visible"},{key:"cut",label:"Cutaway (low walls)"}],scene,yawMax:M.deg(180),pitchMax:M.deg(75),aria:"Rotatable schematic Parthenon. Use arrow keys or turn buttons and select named parts below.",intro:"Choose a feature to inspect. Turn off the roof or enable cutaway to reveal the interior."});
document.getElementById("plan").innerHTML=floorPlan();
const fields=["structure","religion","power"],key="parthenon-notes-v1",$=id=>document.getElementById(id);
try{const old=JSON.parse(localStorage.getItem(key)||"{}");fields.forEach(id=>$(id).value=String(old[id]||"").slice(0,2000));}catch(e){}
function save(){try{localStorage.setItem(key,JSON.stringify(Object.fromEntries(fields.map(id=>[id,$(id).value]))));}catch(e){}}
fields.forEach(id=>$(id).oninput=save);
$("download").onclick=()=>{if(fields.some(id=>$(id).value.trim().split(/\s+/).filter(Boolean).length<8)){$("status").textContent="Write at least eight words in each observation.";return;}const report=["Parthenon architecture observations — schematic model",...fields.map(id=>id.toUpperCase()+": "+$(id).value.trim())].join("\n\n");const u=URL.createObjectURL(new Blob([report],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download="parthenon-observations.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);$("status").textContent="Observations downloaded.";};
$("clear").onclick=()=>{if(confirm("Clear your local observations?")){fields.forEach(id=>$(id).value="");save();$("status").textContent="Draft cleared.";}};
})(window);
