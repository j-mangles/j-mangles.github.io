(function epicentre(){
"use strict";
const H=window.HUB;if(!H)return;
const cases=[
 {stations:[[1,4],[9,4],[5,8]],target:[5,1]},
 {stations:[[4,0],[4,8],[0,4]],target:[7,4]},
 {stations:[[2,4],[8,4],[9,8]],target:[5,8]}
];
const code=([x,y])=>"ABCDEFGHIJK"[x]+(y+1);
const km=([x,y],[a,b])=>10*Math.hypot(x-a,y-b);
const label=i=>"ABC"[i];
const reading=(c,i)=>km(c.stations[i],c.target);
const valid=p=>Array.isArray(p)&&p.length===2&&p.every((k,i)=>Number.isInteger(k)&&k>=0&&k<=[10,8][i]);
function evaluate(c,p){return c.stations.map((s,i)=>Math.round((km(s,p)-reading(c,i))*10)/10)}
H.stationCore={cases,km,reading,evaluate};
H.epicentre=function(host,saved){
 const $=id=>host.querySelector("#eq-"+id);
 const blank=()=>({rings:[true,false,false],point:null,first:"",checked:false});
 let active=cases[saved.active]?Number(saved.active):0;
 const work=cases.map((c,i)=>{
  const s=saved.work?.[i];
  if(!s||!Array.isArray(s.rings)||s.rings.length!==3)return blank();
  return {rings:s.rings.map(Boolean),point:valid(s.point)?s.point:null,first:/^[A-K][1-9]$/.test(s.first)?s.first:"",checked:!!s.checked};
 });
 const solved=i=>work[i].checked&&work[i].point&&evaluate(cases[i],work[i].point).every(n=>!n);
 const X=i=>52+40*i,Y=i=>44+40*i;
 const options=(n,fn)=>Array.from({length:n},(_,i)=>`<option value="${i}">${fn(i)}</option>`).join("");
 host.innerHTML=`<h3>Where was the epicentre?</h3>
 <p>Three fictional stations give their distance to the same point on the surface. Each grid step is 10 km. Select a station to draw its circle. Start with A and B, then use C to rule out one crossing.</p>
 <div class="field-row" id="eq-events" role="group" aria-label="Earthquake case">${cases.map((_,i)=>`<button type="button" data-event="${i}">Quake ${i+1}</button>`).join("")}</div>
 <div class="field-row" role="group" aria-label="Station distance circles">${cases[0].stations.map((_,i)=>`<button type="button" id="eq-ring${i}"></button>`).join("")}</div>
 <div class="plot" id="eq-map"></div>
 <p class="field-caption">Tap a grid crossing or choose a column and row. Distances are horizontal estimates supplied for this model. The wave paths below also include depth.</p>
 <div class="field-line"><label for="eq-x">Column</label><select id="eq-x"><option value="">–</option>${options(11,i=>"ABCDEFGHIJK"[i])}</select>
 <label for="eq-y">Row</label><select id="eq-y"><option value="">–</option>${options(9,i=>i+1)}</select>
 <button type="button" class="go" id="eq-test">Check location</button><button type="button" id="eq-retry">Retry quake</button></div>
 <div class="guide" id="eq-guide" role="status"></div>
 <div class="score" id="eq-result"></div>
 <label for="eq-proof">Why can two circles leave you with two possible locations? Use a station reading to explain how you chose.</label><textarea id="eq-proof" rows="2"></textarea>`;
 function draw(){
  const c=cases[active],s=work[active];
  const colours=["var(--accent)","var(--navy)","var(--u-ink)"];
  const pattern=["","12 6","3 6"];
  const line=["Solid","Dashed","Dotted"];
  host.querySelectorAll("[data-event]").forEach((b,i)=>{
   b.textContent=(solved(i)?"✓ ":"")+"Quake "+(i+1);b.setAttribute("aria-pressed",i===active);
  });
  let grid="",rings="",pins="";
  for(let x=0;x<11;x++)grid+=`<path class="grid" d="M${X(x)} 44V364"/><text x="${X(x)}" y="24" text-anchor="middle">${"ABCDEFGHIJK"[x]}</text>`;
  for(let y=0;y<9;y++)grid+=`<path class="grid" d="M52 ${Y(y)}H452"/><text x="19" y="${Y(y)+7}" text-anchor="middle">${y+1}</text>`;
  c.stations.forEach((pos,i)=>{
   const b=$("ring"+i),radius=reading(c,i);
   b.setAttribute("aria-pressed",s.rings[i]);
   b.innerHTML=`${label(i)} · ${radius} km<span>${code(pos)} · ${line[i]}</span>`;
   if(s.rings[i])rings+=`<circle cx="${X(pos[0])}" cy="${Y(pos[1])}" r="${radius*4}" stroke="${colours[i]}" class="rings" stroke-dasharray="${pattern[i]}"/>`;
   pins+=`<g transform="translate(${X(pos[0])} ${Y(pos[1])})"><circle class="pin" r="15"/><text y="7" text-anchor="middle">${label(i)}</text></g>`;
  });
  const pin=s.point?`<g transform="translate(${X(s.point[0])} ${Y(s.point[1])})"><circle class="chosen ${solved(active)?"correct":""}" r="12"/><path d="M-19 0H19M0-19V19" stroke="var(--navy)" stroke-width="2"/></g>`:"";
  $("map").innerHTML=`<svg viewBox="0 0 492 396" role="img" aria-label="Station map. ${c.stations.map((p,i)=>label(i)+" at "+code(p)+", "+reading(c,i)+" km").join(". ")}. ${s.point?"Marked "+code(s.point):"No location marked"}">
  <defs><clipPath id="eq-bounds"><rect x="32" y="28" width="440" height="356"/></clipPath></defs>
  <rect x="32" y="28" width="440" height="356" fill="var(--accent-soft)"/>
  <path d="M32 28H359L334 61L347 92L310 130L354 170L288 209L299 236L221 276L216 314L163 337L155 384H32Z" stroke="var(--rule)" fill="var(--soft)"/>
  ${grid}<g clip-path="url(#eq-bounds)">${rings}</g>${pins}${pin}</svg>`;
  $("x").value=s.point?.[0]??"";$("y").value=s.point?.[1]??"";
  $("result").textContent=cases.filter((_,i)=>solved(i)).length+" of 3 epicentres located";
  let feedback=s.point?"Your pin is at "+code(s.point)+".":"Mark a possible epicentre.";
  if(s.checked&&s.point){
   const diffs=evaluate(c,s.point);
   feedback=solved(active)?code(s.point)+" fits all three distances. The focus is directly below this point.":code(s.point)+" · "+diffs.map((d,i)=>label(i)+(d===0?" fits":d>0?" is too far away":" is too close")).join(". ")+". Move the pin and check again.";
  }
  $("guide").textContent=feedback+(s.first&&s.point&&s.first!==code(s.point)?" First check: "+s.first+".":"");
 }
 function pick(p){if(!valid(p))return;work[active].point=p;work[active].checked=false;draw()}
 $("map").onclick=ev=>{
  const svg=$("map").querySelector("svg");
  const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
  pick([Math.round((p.x-52)/40),Math.round((p.y-44)/40)]);
 };
 for(const id of ["x","y"])$(id).onchange=()=>{
  if($("x").value!==""&&$("y").value!=="")pick([+$("x").value,+$("y").value]);
  else{work[active].point=null;work[active].checked=false;const x=$("x").value,y=$("y").value;draw();$("x").value=x;$("y").value=y;}
 };
 host.querySelectorAll("[data-event]").forEach((b,i)=>b.onclick=()=>{active=i;draw()});
 cases[0].stations.forEach((_,i)=>$("ring"+i).onclick=()=>{const s=work[active];s.rings[i]=!s.rings[i];draw()});
 $("test").onclick=()=>{
  const s=work[active];
  if(!s.point){$("guide").textContent="Select a column and row first.";return;}
  if(!s.rings.every(Boolean)){$("guide").textContent="Show all three station circles to check your location.";return;}
  if(!s.first)s.first=code(s.point);
  s.checked=true;draw();
 };
 $("retry").onclick=()=>{work[active]=blank();draw()};
 draw();
 return {read:()=>({active,work}),reset(){active=0;cases.forEach((_,i)=>work[i]=blank());draw()},report(){
  return ["Epicentre investigation · model surface distances",...work.map((s,i)=>{
   const c=cases[i];
   return "Quake "+(i+1)+" · "+c.stations.map((p,j)=>label(j)+" at "+code(p)+" = "+reading(c,j)+" km").join(", ")+"\nFirst check: "+(s.first||"—")+" · Current pin: "+(s.point?code(s.point):"—")+" · "+(solved(i)?"All three match":s.checked?"Revise":"Unchecked");
  }),"My explanation", $("proof").value.trim()];
 }};
};
})();
