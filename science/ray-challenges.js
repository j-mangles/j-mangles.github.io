(function rayChallenges(){
"use strict";
const H=window.HUB;if(!H)return;
H.rayChallenges=function(host,saved){
 const {trace,media}=H.refractionCore;
 const $=id=>host.querySelector("#rr-"+id);
 const items=[
  ["air","water",30,"toward"],["air","water",60,"toward"],["air","glass",60,"toward"],
  ["water","air",30,"away"],["water","air",60,"reflect"]
 ];
 const choices=[["toward","Toward the normal"],["away","Away from the normal"],["reflect","No transmitted ray"]];
 const blank=()=>({first:"",final:""});
 let active=items[saved.active]?Number(saved.active):0;
 let trials=items.map((_,i)=>saved.trials?.[i]||blank());
 const name=i=>{const [a,b,t]=items[i];return media[a].name+" → "+media[b].name+" · "+t+"°"};
 const success=i=>trials[i].final===items[i][3];
 let angle=Number.isInteger(saved.angle)&&saved.angle>=0&&saved.angle<=85?saved.angle:20;
 let attempts=Array.isArray(saved.attempts)?saved.attempts.filter(x=>Number.isInteger(x)&&x>=0&&x<=85):[];
 host.innerHTML=`<h3>Predict the missing ray</h3>
 <p>Compare five paths through air, water and glass. The dashed line is the normal. Each angle is measured from that line.</p>
 <div id="rr-examples" class="field-line" role="group" aria-label="Ray challenges">${items.map((_,i)=>`<button type="button" class="trial-chip" data-ray="${i}"></button>`).join("")}</div>
 <div id="rr-puzzle" class="plot"></div>
 <p id="rr-question"></p>
 <div class="field-row" role="group" aria-label="Predict the path">${choices.map(([key,label])=>`<button type="button" data-direction="${key}">${label}</button>`).join("")}</div>
 <p id="rr-result" class="guide" role="status"></p>
 <div class="field-line"><button type="button" id="rr-next" class="go">Next prediction</button><span id="rr-progress" class="score"></span></div>
 <label for="rr-compare">At 60°, which bends the ray closer to the normal, glass or water? Cite the two angles.</label><textarea id="rr-compare" rows="2"></textarea>
 <h3>Hit the receiver</h3>
 <p>A ray enters glass from air. Adjust the incoming angle until the transmitted ray reaches the ring. Use the shortest route to the target by paying attention to the normal.</p>
 <div class="plot" id="rr-aim"></div>
 <label for="rr-dial">Incoming angle · <output id="rr-in"></output></label>
 <input type="range" min="0" max="85" value="20" step="5" id="rr-dial">
 <div class="field-line"><button class="go" type="button" id="rr-test">Test aim</button><button id="rr-restart" type="button">Restart aim</button></div>
 <div id="rr-hint" class="guide" role="status"></div>
 <p class="field-caption">Your predictions and target attempts travel with your report. Use the free ray model below to record the five trials for your investigation.</p>`;
 const rad=a=>a*Math.PI/180;
 function scene(a,b,t,show,target=false){
  const r=trace(a,b,t),angle=r.refracted,reflect=r.totalInternalReflection;
  const x=250,y=159,l=126;
  function point(deg,signX,signY){
   return [x+signX*l*Math.sin(rad(deg)),y+signY*l*Math.cos(rad(deg))];
  }
  const incident=point(t,-1,-1);
  const outgoing=point(reflect?t:angle,1,reflect?-1:1);
  const dest=point(trace("air","glass",55).refracted,1,1);
  const description=show?(reflect?"Total internal reflection":angle.toFixed(1)+"° from the normal"):"Outgoing path hidden";
  const marker=target?"aim-tip":"test-tip";
  return `<svg viewBox="0 0 500 324" role="img" aria-label="${media[a].name} into ${media[b].name} at ${t} degrees. ${description}">
   <defs><marker id="${marker}" viewBox="0 0 10 10" orient="auto" refX="9" refY="5" markerWidth="4" markerHeight="4"><path d="M0 0L10 5L0 10Z" fill="var(--accent)"/></marker></defs>
   <rect width="500" height="324" fill="var(--paper)" stroke="var(--rule)"/><rect y="159" width="500" height="165" fill="var(--accent-soft)"/>
   <path d="M0 159H500" stroke="var(--ink)" stroke-width="2"/><path d="M250 12V312" stroke="var(--muted)" stroke-width="2" stroke-dasharray="6 5"/>
   <text x="15" y="28">${media[a].name}</text><text x="15" y="306">${media[b].name}</text><text x="264" y="25">Normal</text>
   <path d="M${incident.join(" ")}L250 159" stroke="var(--accent)" stroke-width="5" marker-end="url(#${marker})"/>
   <text x="15" y="65">${t}° in</text>
   ${show?`<path d="M250 159L${outgoing.join(" ")}" stroke="var(--accent)" stroke-width="5" marker-end="url(#${marker})"/>
   <text x="483" y="305" text-anchor="end">${reflect?"Reflected":angle.toFixed(1)+"° out"}</text>`:`<text x="340" y="247">?</text>`}
   ${target?`<circle cx="${dest[0]}" cy="${dest[1]}" r="5" fill="none" stroke="var(--navy)" stroke-width="3"/><path d="M${dest[0]+10} ${dest[1]}h23" stroke="var(--navy)"/><text x="${dest[0]+36}" y="${dest[1]+6}">Target</text>`:""}
  </svg>`;
 }
 function draw(){
  const [a,b,t,key]=items[active],v=trials[active],r=trace(a,b,t);
  host.querySelectorAll("[data-ray]").forEach((btn,i)=>{
   btn.textContent=(success(i)?"✓ ":"")+name(i);
   btn.setAttribute("aria-pressed",i===active);
  });
  host.querySelectorAll("[data-direction]").forEach(btn=>btn.setAttribute("aria-pressed",btn.dataset.direction===v.final));
  $("puzzle").innerHTML=scene(a,b,t,!!v.final);
  $("question").textContent=name(active)+". What happens to the transmitted ray?";
  $("result").textContent=v.final?(success(active)?"Correct. ":"Revise your prediction. ")+(key==="reflect"?"60° exceeds the critical angle of "+r.critical.toFixed(1)+"°. The ray reflects inside the water.":t+"° becomes "+r.refracted.toFixed(1)+"°. The ray "+(key==="toward"?"slows down and bends toward the normal.":"speeds up and bends away from the normal.")):"Choose a path, then compare it with the model.";
  $("progress").textContent=items.filter((_,i)=>success(i)).length+" of 5 predictions matched";
 }
 function aim(){
  const r=trace("air","glass",angle),goal=trace("air","glass",55);
  $("dial").value=angle;$("in").textContent=angle+"°";
  $("aim").innerHTML=scene("air","glass",angle,true,true);
  const tested=attempts.at(-1)===angle;
  $("hint").textContent=!tested?"The receiver is "+goal.refracted.toFixed(1)+"° from the normal in the glass.":angle===55?"On target. A 55° incident ray bends to "+r.refracted.toFixed(1)+"° in glass.":angle<55?"Too close to the normal. Increase the incoming angle.":"Too far from the normal. Reduce the incoming angle.";
 }
 host.querySelectorAll("[data-ray]").forEach((b,i)=>b.onclick=()=>{active=i;draw()});
 host.querySelectorAll("[data-direction]").forEach(b=>b.onclick=()=>{const v=trials[active];v.first||=b.dataset.direction;v.final=b.dataset.direction;draw()});
 $("next").onclick=()=>{active=(active+1)%items.length;draw();$("examples").scrollIntoView({block:"start"})};
 $("dial").oninput=()=>{angle=+$("dial").value;aim()};
 $("test").onclick=()=>{if(attempts.at(-1)!==angle)attempts.push(angle);aim()};
 $("restart").onclick=()=>{angle=20;attempts=[];aim()};
 draw();aim();
 const label=key=>choices.find(c=>c[0]===key)?.[1]||"—";
 return {read:()=>({active,trials,angle,attempts}),reset(){active=0;trials=items.map(blank);angle=20;attempts=[];draw();aim()},report(){
  return ["Predictions",...trials.map((x,i)=>name(i)+" · first "+label(x.first)+" · now "+label(x.final)+(success(i)?" (matched)":"")),"Comparison at 60°", $("compare").value.trim(),"Receiver attempts (degrees): "+(attempts.join(", ")||"none")+(attempts.includes(55)?" · target reached":"")];
 }};
};
})();
