/* Lesson 9 · measured ramp times stay separate from simulated flow indexes. */
(function rampNotebook(){
"use strict";
const H=window.HUB;if(!H)return;
const liquids=["Water","Canola oil","Maple syrup","Dish soap","Honey"];
function measure(a,b){
 if(![a,b].every(t=>Number.isFinite(t)&&t>0))return null;
 const mean=(a+b)/2,rate=20/mean;
 return Number.isFinite(rate)&&rate>0?{mean,rate}:null;
}
function rank(values,i,fastest){
 const current=values[i];
 return 1+values.filter(v=>v&&(fastest?v.rate>current.rate:v.rate<current.rate)).length;
}
function number(n){return Number(n.toPrecision(4)).toString();}
function graph(values){
 const max=Math.max(...values.map(v=>v?.rate||0));
 if(!max)return "";
 const base=Math.pow(10,Math.floor(Math.log10(max)));
 const step=[.2,.25,.4,.5,1,2].map(x=>x*base).find(x=>x*5>=max);
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 550 332" role="img" aria-label="Measured flow rate in centimetres per second. ${liquids.map((name,i)=>name+" "+(values[i]?number(values[i].rate):"pending")).join(", ")}" font-family="Arial, sans-serif" font-size="15" fill="#121A2B">
 <rect width="550" height="332" fill="#FBFBF8"/>
 <text x="18" y="24" font-size="18" font-weight="bold">Flow rate on a 20 cm ramp</text>
 <text x="18" y="47">Flow rate (cm/s)</text>`;
 for(let i=0;i<=5;i++){
  const y=280-40*i;
  svg+=`<line x1="74" y1="${y}" x2="540" y2="${y}" stroke="#B2BFCC"/><text x="66" y="${y+5}" text-anchor="end">${number(step*i)}</text>`;
 }
 liquids.forEach((name,i)=>{
  const x=120+93*i,data=values[i],h=data?200*data.rate/(step*5):0;
  svg+=`<rect x="${x-26}" y="${280-h}" width="52" height="${h}" fill="#1F5F92"/><text text-anchor="middle" x="${x}" y="${271-h}" font-weight="bold">${data?number(data.rate):"—"}</text>`;
  name.split(" ").forEach((word,j)=>svg+=`<text text-anchor="middle" x="${x}" y="${301+18*j}">${word}</text>`);
 });
 return svg+"</svg>";
}
H.flowRateCore={measure,rank,graph};
H.flowRateNotebook=function(el){
 const key="science:ramp-measurements:1";
 const $=s=>el.querySelector(s);
 el.innerHTML=`<style>
 .flow-data{border-top:2px solid var(--ink);margin:26px 0 18px;padding-top:14px}
 .flow-data summary{cursor:pointer;font:700 1.2rem var(--f-title);padding:8px 0}
 .flow-data .flow-entries{display:grid;grid-template-columns:minmax(108px,1fr) repeat(2,minmax(64px,1fr)) minmax(145px,1.6fr);gap:12px;align-items:center;padding:10px 0;border-top:1px solid var(--rule)}
 .flow-data .flow-entries label{margin:0;font:500 .9rem var(--f-label)}
 .flow-data .flow-entries b{font:700 1rem var(--f-label)}
 .flow-data .flow-entries input{display:block;width:100%;min-width:0;background:var(--paper);color:var(--ink);font:1rem var(--f-label);padding:8px;border:1px solid var(--muted);min-height:42px}
 .flow-data output{font:500 .94rem/1.45 var(--f-label);font-variant-numeric:tabular-nums}
 .flow-data output small{display:block}.flow-data .flow-chart svg{width:100%;height:auto;display:block}
 .flow-data summary:focus-visible{outline:3px solid var(--accent)}
 @media(max-width:680px){.flow-data .flow-entries{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.flow-entries b,.flow-entries output{grid-column:1/-1}}
 </style><summary>Our class measurements · 20 cm ramp</summary>
 <p>Use your group’s stopwatch readings here. Keep the angle, surface and amount (10 mL) the same for all five liquids. Leave missing times blank.</p>
 <label for="fr-predict">Predict the order from fastest to slowest. Why?</label>
 <textarea id="fr-predict" rows="2"></textarea>
 <p><b>Average time</b> = (trial 1 + trial 2) ÷ 2<br><b>Flow rate</b> = 20 cm ÷ average time in seconds</p>
 ${liquids.map((name,i)=>`<div class="flow-entries" role="group" aria-label="${name}"><b>${name}</b>${[1,2].map(j=>`<label>Trial ${j} (s)<input id="fr-${i}-${j}" type="number" inputmode="decimal" min="0" step="any" aria-label="${name}, trial ${j} in seconds"></label>`).join("")}<output id="fr-result-${i}" for="fr-${i}-1 fr-${i}-2"></output></div>`).join("")}
 <p id="fr-progress" role="status"></p>
 <div class="flow-chart" id="fr-plot"></div>
 <p class="note">Flow rank 1 is fastest. Viscosity rank 1 indicates the greatest resistance in this test. Equal rates share a rank. Compare before rounding.</p>
 <label for="fr-error">Which liquid was hardest to time? Name a source of error and how you would reduce it.</label><textarea id="fr-error"></textarea>
 <label for="fr-claim">Was your prediction right? Use two flow rates to explain the link to viscosity.</label><textarea id="fr-claim"></textarea>
 <div class="buttons"><button type="button" id="fr-graph">Download graph</button><button type="button" id="fr-report">Download measurements</button><button type="button" id="fr-clear">Clear measurements</button></div>
 <p id="fr-message" role="status" class="note"></p>
 <p class="note">Measurements and model trials have separate downloads. This tab can restore your measurements after a refresh if storage is available.</p>`;
 const fields=[...el.querySelectorAll("input,textarea")];
 let results=[];
 try{
  const saved=JSON.parse(window.sessionStorage.getItem(key)||"{}");
  fields.forEach(f=>{if(typeof saved[f.id]==="string")f.value=saved[f.id]});
  el.open=!!saved.open;
 }catch{}
 function save(){
  try{window.sessionStorage.setItem(key,JSON.stringify({open:el.open,...Object.fromEntries(fields.map(f=>[f.id,f.value]))}))}catch{}
 }
 const input=(i,n)=>$(`#fr-${i}-${n}`);
 function render(){
  results=liquids.map((name,i)=>measure(input(i,1).valueAsNumber,input(i,2).valueAsNumber));
  const count=results.filter(Boolean).length;
  results.forEach((v,i)=>{
   const output=$("#fr-result-"+i);
   if(!v){
    const bad=[input(i,1),input(i,2)].some(f=>f.validity.badInput||f.value!==""&&!(f.valueAsNumber>0));
    output.textContent=bad?"Use positive times in seconds.":"Enter both times.";
    return;
   }
   output.innerHTML=`${number(v.mean)} s · ${number(v.rate)} cm/s`+(count===5?`<small>Flow #${rank(results,i,true)} · Viscosity #${rank(results,i,false)}</small>`:"");
  });
  $("#fr-progress").textContent=count+" of 5 pairs recorded. "+(count===5?"Compare the ranks with your prediction.":"Fill in both times for each bar. Ranks appear once all five pairs are in.");
  $("#fr-plot").innerHTML=graph(results);
  $("#fr-graph").disabled=!count;
  $("#fr-report").textContent=count===5?"Download measurements":"Download draft measurements";
 }
 function download(content,name,type){
  const a=document.createElement("a"),url=URL.createObjectURL(new Blob([content],{type}));
  a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  $("#fr-message").textContent="Check your downloads for "+name+".";
 }
 el.addEventListener("input",ev=>{if(ev.target.type==="number")render();$("#fr-message").textContent="";save()});
 el.ontoggle=save;
 $("#fr-graph").onclick=()=>download(graph(results),"flow-rate-graph.svg","image/svg+xml");
 $("#fr-report").onclick=()=>{
  const complete=results.every(Boolean);
  const lines=["Flow rate · Student measurements"+(complete?"":" (draft)"),"20 cm ramp · 10 mL samples","Prediction",$("#fr-predict").value,""];
  results.forEach((v,i)=>{
   const pairs=[1,2].map(n=>input(i,n).value||"—");
   lines.push(liquids[i]+" · times (s) "+pairs.join(" / "),v?"Average "+number(v.mean)+" s · "+number(v.rate)+" cm/s":"Missing or invalid times");
   if(complete)lines.push("Flow rank "+rank(results,i,true)+" · Viscosity rank "+rank(results,i,false));
  });
  lines.push("","Sources of error",$("#fr-error").value,"Conclusion",$("#fr-claim").value);
  download(lines.join("\n"),"flow-rate-measurements.txt","text/plain;charset=utf-8");
 };
 $("#fr-clear").onclick=()=>{
  if(!confirm("Clear the measured times and writing? Your model trials will stay."))return;
  fields.forEach(f=>f.value="");render();save();$("#fr-message").textContent="Measurements cleared.";
 };
 render();
};
})();
