/* Matter Unit Topic 5 · Freshwater lake density.
   Quantities illustrate a relationship, not measured lake water. */
(function(){
"use strict";
const H=window.HUB;if(!H)return;
function relativeDensity(temperature,phase){
 if(!Number.isFinite(temperature)||temperature<0||temperature>30||!["liquid","ice"].includes(phase))throw Error("Invalid lake model input");
 if(phase==="ice")return 0.92;
 return Math.round((1-0.000007*(temperature-4)*(temperature-4))*100000)/100000;
}
const css=[
".wl{color:var(--ink);line-height:1.5;padding:12px 0;margin-bottom:28px;min-width:0}.wl *{box-sizing:border-box}",
".wl h2{font:700 clamp(24px,3vw,31px) var(--f-title,Georgia,serif);margin:0 0 6px}.wl h3{font-size:1.05rem;margin:0 0 8px}",
".wl p{margin:6px 0 12px}.wl .note{color:var(--muted);font-size:.86rem}",
".wl .layout{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:20px;align-items:start}",
".wl .layout{margin:18px 0}.wl .actions,.wl table,.wl textarea,.wl #wl-diagram{margin-bottom:16px}.wl .actions{margin-top:14px}.wl #wl-record,.wl #wl-download{background:var(--navy);color:var(--paper)}.wl button{font-family:var(--f-label);min-height:44px}.wl #wl-samples{margin-bottom:12px}.wl h3{text-transform:none;letter-spacing:0}",
".wl svg{display:block;width:100%;height:auto}.wl svg text{fill:var(--ink);font:600 18px var(--f-body,system-ui)}",
".wl .controls{display:grid;gap:12px}.wl input[type=range]{width:100%;margin:10px 0;accent-color:var(--accent)}",
".wl label{display:block;font-size:.9rem;font-weight:650}.wl button{font:500 .96rem/1.25 var(--f-label);background:var(--paper);color:var(--ink);border:1px solid var(--rule);border-radius:var(--btn-radius,8px);padding:9px 12px;min-height:44px;cursor:pointer}",
".wl button[aria-pressed=true]{background:var(--accent);color:var(--paper);border-color:var(--accent)}",
".wl button:focus-visible,.wl textarea:focus-visible,.wl input:focus-visible{outline:3px solid var(--accent);outline-offset:2px}",
".wl .choices,.wl .actions{display:flex;flex-wrap:wrap;gap:8px}.wl .read{font-size:1.6rem;font-weight:800;font-variant-numeric:tabular-nums}",
".wl .tablewrap{overflow-x:auto}.wl table{border-collapse:collapse;width:100%;font-size:.86rem}.wl th,.wl td{padding:8px;border-bottom:1px solid var(--rule);text-align:left}",
".wl textarea{box-sizing:border-box;width:100%;min-height:88px;font:inherit;background:var(--paper);color:var(--ink);border:1px solid var(--rule);padding:10px;border-radius:8px;resize:vertical}",
".wl .controls,.wl .layout>div{min-width:0}.wl .choices button{flex:1 0 auto}.wl .controls .note{font-family:var(--f-label)}.wl th,.wl td{padding:7px 4px;font-variant-numeric:tabular-nums}.wl #wl-density{font-family:var(--f-label)}",
"@media(max-width:740px){.wl .layout{grid-template-columns:1fr}}"
].join("\n");
const seasons=[
 ["Autumn","Cooler water sinks","As the surface cools towards 4°C, it becomes denser and sinks. Warmer water rises and can cool in turn."],
 ["Freeze-up","Colder water stays on top","Once the surface cools below 4°C, it becomes less dense. The top reaches freezing first."],
 ["Winter","Ice slows heat loss","Ice floats and slows heat loss to the air. In a deep freshwater lake, water near 4°C can stay liquid at the bottom."],
 ["What if ice sank?","An imaginary winter","If ice sank, the surface would stay exposed. More ice could form and accumulate below, leaving less liquid water for fish."]
];
function lakeSvg(stage){
 const autumn=stage===0, winter=stage===2, reversed=stage===3;
 const shore="M0 60L29 70L53 125Q74 192 115 194L266 194Q307 184 324 117L349 69L380 55V220H0Z";
 const trees=[12,34,318,351,366].map((x,i)=>`<g transform="translate(${x} 64) scale(${i%2 ? .68 : .94})"><path d="M-2 0V-12H2V0M0-54L-11-29H-6L-16-9H16L6-29H11Z" fill="var(--navy)"/></g>`).join("");
 const movement=autumn?'<path d="M103 96Q90 140 143 164M132 151L143 164L125 165M249 165Q284 128 245 96M246 111L245 96L260 97" stroke="var(--paper)" stroke-width="3" fill="none"/>':"";
 const icePath=reversed?"M70 143L105 130L145 143L208 128L251 144L292 130L318 151V201H70Z":winter?"M20 68H353V95L262 93L156 98L50 94Z":stage===1?"M20 68H130L125 74H20M163 68H355V75L197 74Z":"";
 const labels=autumn?["Cooling surface","Mixing"]:reversed?["Exposed water","Sunken ice"]:winter?["Ice · 0°C","Near 4°C"]:["Near 0°C","Near 4°C"];
 const centre=(!autumn&&!reversed)?'<path d="M224 146q21-17 41 0l14-12v24l-14-12q-20 16-41 0Z" fill="var(--paper)"/><circle cx="234" cy="145" r="2" fill="var(--navy)"/>':"";
 return `<svg viewBox="0 0 380 220" role="img" aria-label="${seasons[stage][0]}. ${seasons[stage][2]}">
 <rect width="380" height="220" fill="var(--accent-soft)"/>
 <path d="M0 49L91 14L191 51L254 35L339 57H380V80H0Z" fill="color-mix(in srgb,var(--u) 24%,var(--paper))"/>
 ${trees}<rect y="68" width="380" height="142" fill="var(--accent)"/>
 <path d="M0 120Q100 110 195 123T380 115V220H0Z" fill="color-mix(in srgb,var(--navy) 42%,var(--accent))"/>
 <path d="${icePath}" fill="var(--paper)" stroke="var(--u)"/>
 <path d="${shore}" fill="var(--navy)"/>${movement}${centre}
 <text x="190" y="${winter?87:101}" text-anchor="middle" style="fill:var(--${winter?'ink':'paper'})">${labels[0]}</text>
 <text x="181" y="176" text-anchor="middle" style="fill:var(--${reversed?'ink':'paper'})">${labels[1]}</text>
 </svg>`;
}
const targets=[[0,"liquid"],[4,"liquid"],[10,"liquid"],[20,"liquid"],[0,"ice"]];
function indexText(density){return density.toFixed(density===1||density===0.92?4:5);}
function render(el){
 const key="science:winter-lake:2";
 let temperature=10,phase="liquid",stage=2,trials=[];
 el.innerHTML=`<section class="wl" id="lake-lab" tabindex="-1"><style>${css}</style>
 <h2>Why Ice Floats: Lake Layers</h2>
 <p>How can fish still have liquid water below the ice in a Manitoba winter?</p>
 <div class="choices" role="group" aria-label="Lake conditions">${seasons.map(([label],i)=>`<button type="button" data-season="${i}">${label}</button>`).join("")}</div>
 <div class="layout">
  <div><div id="wl-diagram"></div><div id="wl-season" aria-live="polite"></div></div>
  <div class="controls"><div><h3>Compare equal masses</h3>
  <div class="choices" role="group" aria-label="Sample state"><button type="button" data-phase="liquid">Liquid water</button><button type="button" data-phase="ice">Ice</button></div></div>
  <div><label for="wl-temp">Sample temperature · <output id="wl-temp-value"></output></label><input type="range" id="wl-temp" min="0" max="30" step="2" value="10"></div>
  <div><div class="note">Density index · 4°C water = 1</div><output class="read" id="wl-density"></output><p id="wl-explain" role="status"></p></div>
  </div></div>
 <p class="note">The picture shows a deep lake in stages. The sample is a separate comparison. Its density index does not predict an exact depth.</p>
 <h3>Collect five samples</h3>
 <p>Select a sample to load it. Check its density, then record it. Try other temperatures with the slider.</p>
 <div id="wl-samples" class="choices">${targets.map(([t,p],i)=>`<button type="button" data-sample="${i}">${p==="ice"?"Ice":t+"°C"}</button>`).join("")}</div>
 <div class="actions"><button id="wl-record" type="button">Record sample</button><button id="wl-reset" type="button">Reset controls</button></div>
 <p id="wl-progress" class="note" role="status"></p>
 <div class="tablewrap"><table><thead><tr><th>Trial</th><th>Sample</th><th>Temp.</th><th>Index</th></tr></thead><tbody id="wl-trials"></tbody></table></div>
 <label for="wl-answer">Use two liquid readings and your ice reading to explain why the top freezes first. What does that mean for fish?</label>
 <textarea id="wl-answer" placeholder="The densest sample was…"></textarea>
 <label for="wl-what">What would change if ice sank?</label>
 <textarea id="wl-what" placeholder="Without an insulating layer…"></textarea>
 <div class="actions"><button type="button" id="wl-download">Download investigation</button><button type="button" id="wl-clear">Clear my work</button></div>
 <p id="wl-message" class="note" role="status"></p>
 <p class="note">These are model values for fresh water. The diagram is schematic. Drafts stay in this tab when storage is available. Download your work before closing it.</p></section>`;
 const $=s=>el.querySelector(s);
 function save(){
  try{window.sessionStorage.setItem(key,JSON.stringify({temperature,phase,stage,trials,answer:$("#wl-answer").value,what:$("#wl-what").value}));}catch{}
 }
 function valid(t,p){return ["ice","liquid"].includes(p)&&Number.isInteger(t)&&t>=0&&t<=30&&t%2===0;}
 const item=(t,p)=>({temperature:p==="ice"?0:t,phase:p,density:relativeDensity(t,p)});
 try{
  const data=JSON.parse(window.sessionStorage.getItem(key));
  if(data&&valid(data.temperature,data.phase)){
   temperature=data.temperature;phase=data.phase;
   if(Number.isInteger(data.stage)&&seasons[data.stage])stage=data.stage;
   trials=data.trials.filter(r=>valid(r.temperature,r.phase)).map(r=>item(r.temperature,r.phase));
   $("#wl-answer").value=data.answer||"";$("#wl-what").value=data.what||"";
  }
 }catch{}
 function picture(){
  $("#wl-diagram").innerHTML=lakeSvg(stage);
  $("#wl-season").innerHTML=`<h3>${seasons[stage][1]}</h3><p>${seasons[stage][2]}</p>`;
  el.querySelectorAll("[data-season]").forEach(b=>b.setAttribute("aria-pressed",Number(b.dataset.season)===stage));
 }
 function paint(){
  const sample=item(temperature,phase),ice=phase==="ice";
  $("#wl-temp").disabled=ice;
  $("#wl-temp").value=sample.temperature;
  $("#wl-temp-value").textContent=sample.temperature+"°C";
  $("#wl-density").textContent=indexText(sample.density);
  el.querySelectorAll("[data-phase]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.phase===phase));
  el.querySelectorAll("[data-sample]").forEach((b,i)=>b.setAttribute("aria-pressed",targets[i][1]===phase&&targets[i][0]===sample.temperature));
  $("#wl-explain").textContent=ice?"As water freezes, its particles form an open pattern. The same mass takes up about 9% more space, so ice floats on water.":temperature===4?"This is the densest liquid sample in the model. It can settle below colder water.":temperature<4?"Below 4°C, cooling spreads the particles farther apart. This water is less dense than 4°C water.":"Cool this sample towards 4°C. Its mass stays the same as its volume shrinks and its density rises.";
  $("#wl-message").textContent="";
 }
 function history(){
  let count=0;
  targets.forEach(([t,p],i)=>{
   const done=trials.some(r=>r.temperature===t&&r.phase===p);
   if(done)count++;
   $(`[data-sample="${i}"]`).textContent=(done?"✓ ":"")+(p==="ice"?"Ice":t+"°C");
  });
  $("#wl-progress").textContent=count+" of 5 target samples recorded.";
  $("#wl-trials").innerHTML=trials.map((r,i)=>`<tr><td>${i+1}</td><td>${r.phase}</td><td>${r.temperature}°C</td><td>${indexText(r.density)}</td></tr>`).join("")||'<tr><td colspan="4">No samples recorded yet.</td></tr>';
 }
 function select(t,p){if(!valid(t,p))return;temperature=t;phase=p;paint();save();}
 el.querySelectorAll("[data-season]").forEach(b=>b.onclick=()=>{stage=Number(b.dataset.season);picture();save()});
 el.querySelectorAll("[data-phase]").forEach(b=>b.onclick=()=>select(temperature,b.dataset.phase));
 el.querySelectorAll("[data-sample]").forEach((b,i)=>b.onclick=()=>select(...targets[i]));
 $("#wl-temp").oninput=ev=>select(Number(ev.target.value),"liquid");
 $("#wl-record").onclick=()=>{
  const r=item(temperature,phase);
  if(trials.some(a=>a.phase===phase&&a.temperature===r.temperature)){
   $("#wl-progress").textContent="Already recorded. Choose another sample.";return;
  }
  trials.push(r);history();save();
 };
 $("#wl-reset").onclick=()=>{stage=2;picture();select(10,"liquid");history()};
 $("#wl-answer").oninput=$("#wl-what").oninput=save;
 $("#wl-clear").onclick=()=>{
  if(!confirm("Clear all lake samples and writing from this tab?"))return;
  trials=[];$("#wl-answer").value=$("#wl-what").value="";$("#wl-reset").onclick();
  try{window.sessionStorage.removeItem(key)}catch{}
 };
 $("#wl-download").onclick=()=>{
  const report=["Why Ice Floats — Freshwater Lake Lab","Illustrative model trials:",...trials.map((r,i)=>(i+1)+". "+r.phase+" "+r.temperature+"°C, density index "+indexText(r.density)),"Why can living things remain below lake ice?",$("#wl-answer").value.trim(),"If ice sank",$("#wl-what").value.trim(),"Relative density indexes are simplified, not measured values."].join("\n\n");
  const url=URL.createObjectURL(new Blob([report],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="lake-density-investigation.txt";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);$("#wl-message").textContent="Investigation downloaded.";
 };
 paint();picture();history();
 el.lakeLab={get temperature(){return temperature},get phase(){return phase},get records(){return trials.slice()},set:select};
}
H.lakeDensityCore={relativeDensity,lakeSvg};
H.lessonTools=H.lessonTools||{};const old=H.lessonTools["matter/water"];
H.lessonTools["matter/water"]=function(root){const first=document.createElement("div");root.appendChild(first);render(first);if(old){const below=document.createElement("div");root.appendChild(below);old(below);}};
})();
