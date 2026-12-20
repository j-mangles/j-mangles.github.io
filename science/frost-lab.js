/* Four stations in the order of the Science 8 Matter, Density & Fluids sheet.
   All numeric trials are instructional models. No network or student accounts. */
(function(lab){
"use strict";
const {sites,samples,liquids,drops,hull,best,view:v}=lab;
const names=["Particle motion","Mystery solids","Density and boats","Pressure and ice","Launch dock"];
const recaps=[
 "Water particles move faster when heated. Collisions help spread the dye. In the sealed bottle and balloon, the same mass of air takes up more space as it warms. Its density falls.",
 "A fully submerged solid displaces its own volume of water. Subtract the starting reading from the end reading. Each mL displaced equals 1 cm³. Divide mass by volume and compare the result with water at 1.00 g/cm³.",
 "An object settles where the liquid below it can support it. Reshaping the clay changes how much water the hull can displace before it floods. The clay itself still has the same density.",
 "A gas has more empty space between its particles than a liquid does. Fresh water is densest near 4 °C. Ice forms an open structure, so the same mass occupies more space. Ice floats and slows heat loss from the water below."
];
const prompts=[
 "Which cup did you expect to change faster? Explain the result using energy, motion and collisions.",
 "Why did the air’s density change when the balloon expanded?",
 "Show one mystery solid calculation. Include the readings, formula, work and answer with units.",
 "Why did the clay ball sink? Compare two hulls using mass, volume and average density.",
 "Use the space between particles to explain why one syringe was easier to compress.",
 "Why can fish still have liquid water under the ice in winter?"
];
const add=(arr,i)=>{if(!arr.includes(i))arr.push(i)};
const fmt=x=>x.toFixed(2);
const count=(n,unit)=>n+" "+unit+(n===1?"":"s");
const action=(id,t,plain=false)=>'<button id="'+id+'"'+(plain?' class="plain"':'')+'>'+t+'</button>';
const row=(...b)=>'<div class="row">'+b.join("")+'</div>';
const info=t=>'<p class="small">'+t+'</p>';
const value=t=>'<p class="value">'+t+'</p>';
const grid=(titles,rows)=>'<table><thead><tr>'+titles.map(t=>'<th scope="col">'+t+'</th>').join("")+'</tr></thead><tbody>'+rows.map(a=>'<tr>'+a.map(t=>'<td>'+t+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
const options=(labels,key,selected=-1)=>labels.map((l,i)=>'<button class="plain" data-'+key+'="'+i+'" aria-pressed="'+(selected===i)+'">'+l+'</button>').join("");
const layerName=i=>i===0?"Bottom of the glass":"On top of "+liquids[i-1].name.toLowerCase();
const results=p=>p.views.includes(1)&&p.shots.length===4&&p.ball&&p.trials.length>=2;
const stages=["heat","solids","layers","ice","launch"];
lab.play=function({$,dialog,p,open,save,walkTo,toast,dist,redraw}){
 const body=$("body");
 v.poured=p.views.includes(1)?5:0;
 const done=i=>p.found.includes(i),ready=()=>p.found.length===4;
 let active=0,dropOrder=[],sailingFrame=0;
 const reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const set=(id,text)=>{if($(id).textContent!==text)$(id).textContent=text};
 const bind=(key,fn)=>{for(const b of body.querySelectorAll("[data-"+key+"]"))b.onclick=()=>fn(Number(b.getAttribute("data-"+key)))};
 const click=(id,fn)=>{if($(id))$(id).onclick=fn};
 const close=()=>dialog.close();
 const note=(i)=>'<label for="entry'+i+'">'+prompts[i]+'</label><textarea id="entry'+i+'" rows="2" maxlength="2000" data-note="'+i+'"></textarea>';
 function panel(name,html,style=""){
  v.sailing=style.includes("sailing");
  dialog.className=style;
  open(name,html);
  for(const area of body.querySelectorAll("[data-note]")){
   const i=+area.dataset.note;
   area.value=p.notes[i];area.oninput=()=>{p.notes[i]=area.value;save()};
  }
  redraw();
 }
 dialog.addEventListener("close",()=>{cancelAnimationFrame(sailingFrame);v.sailing=false;redraw()});
 function bench(mode,title,content){
  v.mode=mode;
  const tabs=active===2?'<div class="tools">'+options(["Liquid column","Clay boat"],"tab",mode==="boat"?1:0)+'</div>':"";
  panel(title,info("Station "+(active+1)+" of 4 · "+["Lessons 1 & 6","Lessons 2 & 3","Lessons 4 & 5","Topics 2–5"][active])+tabs+content+
   '<p id="feedback" role="status"></p><div class="foot">'+action("record","Lab book",true)+action("leave","Back to dock",true)+'</div>',"exhibit");
  click("leave",close);click("record",book);
  bind("tab",i=>i?boat():layers());
 }
 const status=text=>{set("feedback",text);$("feedback").scrollIntoView({block:"nearest"})};
 function focus(i){p.selected=i;save()}
 function next(){
  if(p.launched&&ready()&&p.selected===4)return -1;
  return p.selected;
 }
 function resume(i){
  const missing=sites.slice(0,4).findIndex((s,j)=>!done(j));
  focus(missing===-1?4:missing);
  const j=next();
  panel(names[i],'<p class="note">Station '+(i+1)+' complete · '+p.found.length+' of 4</p><p>'+recaps[i]+'</p>'+
   (i===1?sampleTable():i===2?trialTable():"")+
   row(action("next",j<0?"Finish report":"Walk to "+sites[j].name),action("again","Try again",true))+
   '<h3>My explanation</h3>'+([0,1].includes(i)?(i===0?note(0)+note(1):note(2)):i===2?note(3):note(4)+note(5))+
   row(action("toBook","Open lab book",true),action("resume","Explore",true)));
  click("next",()=>j<0?book():walkTo(j));click("again",()=>visit(i,true));click("toBook",book);click("resume",close);
 }
 function complete(i){add(p.found,i);save();resume(i)}
 function heat(){
  active=0;v.spread=p.views.includes(0)?3:0;
  const pred=["Cold","Hot","Same"];
  bench("dye","Race the dye",'<p>Two equal cups, one cold and one hot. Both get the same drop of dye. Where will it spread faster?</p>'+
   row(options(["Cold cup","Hot cup","Same speed"],"guess",pred.indexOf(p.pred)))+
   info("Blue cup on the left · Orange cup on the right")+
   '<p id="elapsed" class="value" aria-live="polite"></p>'+row(action("spread","Add dye"),action("resetDye","Reset",true))+
   '<div id="dyeEnd" hidden>'+info("The hot cup spreads the dye farther in the same time. The model isolates particle motion.")+action("balloon","Test the balloon →")+'</div>');
  function sample(){
   set("elapsed",v.spread?"Step "+v.spread+" of 3 · "+(v.spread===3?"Compare both cups":"Watch the purple dots"):"Choose a prediction to begin.");
   $("spread").disabled=!p.pred||v.spread===3;$("resetDye").disabled=!v.spread;
   set("spread",v.spread?"Advance one step":"Add dye");
   $("dyeEnd").hidden=v.spread<3;
   for(const b of body.querySelectorAll("[data-guess]")){
    b.disabled=!!v.spread;b.setAttribute("aria-pressed",String(pred[b.dataset.guess]===p.pred));
   }
   if(!v.spread&&p.pred)set("elapsed","Prediction · "+p.pred);
   save();redraw();
  }
  bind("guess",i=>{p.pred=pred[i];sample()});
  click("spread",()=>{v.spread++;if(v.spread===3)add(p.views,0);sample()});
  click("resetDye",()=>{v.spread=0;sample()});
  click("balloon",balloon);sample();
 }
 function balloon(){
  bench("balloon","Balloon on a bottle",'<p>The balloon seals the bottle. Try both water baths. Watch the air change the shape of the balloon.</p>'+
   row(options(["Ice bath","Hot bath"],"bath"))+'<div id="compare"></div><div id="heatQ" hidden><p>Why is the warm air less dense?</p>'+
   options(["Air escaped through the seal.","The same mass occupies more space.","The particles got heavier."],"heatanswer")+'</div>');
  function update(){
   $("compare").innerHTML=heatTable();
   $("heatQ").hidden=p.heat.length!==2;redraw();save();
  }
  bind("bath",i=>{v.hot=!!i;add(p.heat,i);for(const b of body.querySelectorAll("[data-bath]"))b.setAttribute("aria-pressed",String(+b.dataset.bath===i));update()});
  bind("heatanswer",i=>i===1?complete(0):status("The bottle is sealed. Did the mass or the volume change?"));
  update();
 }
 function heatTable(){
  return grid(["Bath","Count","Speed","Volume","Density"],["Cold","Hot"].map((n,i)=>[n,...(p.heat.includes(i)?["Same",i?"Faster":"Slower",i?"Larger":"Smaller",i?"Lower":"Higher"]:["–","–","–","–"])]));
 }
 function tube(ml){
  const at=m=>159-(m-25)*2.6;
  const y=at(ml);
  let ticks="";
  for(let i=25;i<=75;i++){
   const n=at(i);
   ticks+='<path stroke="#18344c" d="M80 '+n+'h'+(i%5===0?15:6)+'"/>';
   if(i%5===0)ticks+='<text x="99" y="'+(n+4)+'">'+i+'</text>';
  }
  return '<svg viewBox="0 0 130 174" role="img" aria-label="Water level at the bottom of the meniscus, '+ml+' millilitres"><text x="42" y="15">mL</text>'+
   '<path d="M29 23V164H87V23" stroke="#245579" fill="#fff" stroke-width="2"/>'+
   '<path d="M30 '+(y-7)+' Q58 '+(y+7)+' 86 '+(y-7)+'V163H30Z" fill="#83d9ec"/>'+ticks+
   '<path d="M13 '+y+'H95" stroke="#7e174a" stroke-width="1.7" stroke-dasharray="4 2"/></svg>';
 }
 function sampleTable(){
  return grid(["ID","g","mL","cm³","g/cm³","Result"],p.tested.map(i=>{
   const d=samples[i];return [d.id,fmt(d.mass),d.start+"→"+d.end,d.v,fmt(d.rho),d.name+" · "+(d.rho<1?"float":"sink")];
  }));
 }
 function solids(i=samples.findIndex((s,j)=>!p.tested.includes(j)),phase=0){
  active=1;if(i<0)i=0;
  const d=samples[i];v.part=i;v.phase=phase;
  const reference=samples.slice().sort((a,b)=>a.rho-b.rho);
  const list=reference.map(s=>'<option value="'+s.id+'">'+s.name+' · '+fmt(s.rho)+'</option>').join("");
  const input=(id,l)=>'<label>'+l+'<input type="text" inputmode="decimal" autocomplete="off" id="'+id+'"></label>';
  const fields=input("end","End (mL)")+input("vol","Volume (cm³)")+input("rho","Density (g/cm³)")+
   '<label>In water<select id="float"><option value="">Predict</option><option>Sink</option><option>Float</option></select></label>';
  bench("measure","Mystery solids",'<div class="sampleRow">'+samples.map((s,j)=>'<button data-piece="'+j+'" class="plain '+(p.tested.includes(j)?"done":"")+'" aria-pressed="'+(i===j)+'">'+s.id+'</button>').join("")+'</div>'+
   '<div id="reading">'+tube(phase===2?d.end:d.start)+'<div><strong>Solid '+d.id+' · '+p.tested.length+' of 6 tested</strong>'+
   info("Start · "+d.start+" mL")+'<output id="mass">'+(phase?fmt(d.mass)+' g':'Dry sample')+'</output>'+
   (phase===2?info("Read the dashed line at the bottom of the curve. Each tick is 1 mL."):action("measure",phase?"Submerge":"Weigh dry"))+'</div></div>'+
   (phase===2?'<div class="fields">'+fields+'</div><label>Material · g/cm³<select id="material"><option value="">Choose a match</option>'+list+'</select></label>'+
    info("Submerge the entire sample, even if it floats. Ignore the holder. Use 1 mL = 1 cm³. Round density to two decimals.")+action("verify","Test my results"):info("Weigh the solid before getting it wet. Measure at least four different solids."))+
   (p.tested.length>=4?row(action("finish","Finish solids lab")):""));
  bind("piece",j=>solids(j));click("measure",()=>solids(i,phase+1));click("finish",()=>complete(1));
  click("verify",()=>{
   const num=id=>Number($(id).value.trim().replace(",","."));
   if(num("end")!==d.end)return status("Read across from the dashed line. Count the small ticks from the nearest labelled mark.");
   if(num("vol")!==d.v)return status("Subtract the start reading from the new reading to find the volume displaced.");
   if(Math.abs(num("rho")-d.rho)>.005||!Number.isFinite(num("rho")))return status("Density is mass in grams divided by the displaced volume in cm³.");
   if($("float").value!==(d.rho<1?"Float":"Sink"))return status("Compare your density with water at 1.00 g/cm³. The less dense material floats.");
   if($("material").value!==d.id)return status("Choose the reference density that matches your result.");
   add(p.tested,i);save();
   panel("Solid "+d.id+" · "+d.name,'<p class="note">Measured correctly · '+p.tested.length+' of 6 logged</p>'+
    value(d.end+" − "+d.start+" = "+d.v+" cm³<br>"+fmt(d.mass)+" g ÷ "+d.v+" cm³ = "+fmt(d.rho)+" g/cm³")+
    '<p>'+d.name+(d.rho<1?" floats":" sinks")+" in water because its density is "+(d.rho<1?"below":"above")+" 1.00 g/cm³.</p>"+
    (p.tested.length<6?row(action("another","Next sample")):"")+
    (p.tested.length>=4?row(action("finish","Finish solids lab")):"")+sampleTable());
   click("another",()=>solids());click("finish",()=>complete(1));
  });
 }
 function layers(){
  active=2;
  const filled=p.views.includes(1);
  if(filled)dropOrder=[0,1,2,3,4];
  const sorted=[2,4,0,3,1];
  v.poured=dropOrder.length;
  bench("layers","Five layers",!filled?
   '<p>Build the column from the bottom up. Start with the densest liquid.</p>'+info("Densities in g/mL · The model keeps the liquids separate. Real liquids may mix.")+
   sorted.map(j=>'<button class="choice" data-pour="'+j+'" '+(dropOrder.includes(j)?"disabled":"")+'>'+liquids[j].name+" · "+fmt(liquids[j].rho)+'</button>').join("")+
   '<p class="note">'+dropOrder.length+' of 5 layers placed</p>':
   '<p>Drop all four objects. Compare each density with the liquids around it.</p>'+
   liquids.slice().reverse().map(l=>'<div class="layer"><i style="background:#'+l.colour.toString(16).padStart(6,"0")+'"></i>'+l.name+'<strong>'+fmt(l.rho)+'</strong></div>').join("")+
   info("Liquids in g/mL · Objects in g/cm³")+
   '<div class="buttons">'+options(drops.map((a,j)=>a.name+" · "+fmt(a.rho)+(p.shots.includes(j)?" ✓":"")),"drop",v.drop)+'</div>'+
   (v.drop>=0?value(drops[v.drop].name+" · "+layerName(drops[v.drop].level)):"")+
   (p.shots.length===4?row(action("shape","Try the clay boat")):""));
  bind("pour",i=>{
   if(i!==dropOrder.length)return status("Choose the highest density still available. Work upwards one layer at a time.");
   dropOrder.push(i);if(dropOrder.length===5)add(p.views,1);save();layers();
  });
  bind("drop",i=>{v.drop=i;add(p.shots,i);save();layers()});
  click("shape",boat);
 }
 function trialTable(){
  return grid(["Hull","Outer volume","Weights held"],[
   ...(p.ball?[["Ball","20 cm³","0"]]:[]),
   ...p.trials.map(a=>{const h=hull(...a);return ["6 × "+a.join(" × ")+" cm",h.v+" cm³",h.capacity]})
  ]);
 }
 function boat(){
  active=2;
  if(!p.ball){
   v.width=0;v.load=0;
   bench("boat","Clay boat challenge",'<p>Start with a solid ball of clay. Keep its mass the same throughout the experiment.</p>'+
    value("36 g ÷ 20 cm³ = 1.80 g/cm³")+'<p>What will the ball do in water?</p>'+row(options(["Float","Sink"],"ball")));
   bind("ball",i=>{
    if(!i)return status("The clay is denser than water. A solid ball has no hollow space.");
    p.ball=true;v.width=4;v.height=2;v.load=0;save();boat();
   });return;
  }
  if(!v.width){v.width=4;v.height=2;v.load=0}
  const choose=(id,label,values,val)=>'<label>'+label+'<select id="'+id+'">'+values.map(a=>'<option '+(a===val?'selected':'')+'>'+a+'</option>').join("")+'</select></label>';
  bench("boat","Clay boat challenge",
   info("The clay ball sank. Reshape the same 36 g into an open box 6 cm long. Find how many 5 g weights each hull holds before flooding.")+
   '<div class="fields">'+choose("width","Width (cm)",[3,4,5,6],v.width)+choose("height","Height (cm)",[2,2.5,3],v.height)+'</div>'+
   '<div class="value" id="floatState" role="status"></div>'+
   row(action("cargo","Add 5 g"),action("max","Load to failure"),action("clear","Unload",true))+
   '<div id="trial"></div>'+info("The calculation uses the whole boat’s volume, including the hollow space. Test two shapes until water reaches the rim. The model ignores waves and tipping.")+
   '<div id="boatEnd"></div>');
  function update(){
   const {width:w,height:h,load:n}=v,m=hull(w,h,n);
   if(m.sunk&&!p.trials.some(a=>a[0]===w&&a[1]===h)){p.trials.push([w,h]);save()}
   set("floatState",count(n,"weight")+" · "+m.mass+" g ÷ "+m.v+" cm³ = "+fmt(m.rho)+" g/cm³ · "+(m.sunk?"Flooded":"Floating"));
   $("cargo").disabled=$("max").disabled=m.sunk;
   const top=best(p);
   $("trial").innerHTML=(m.sunk?'<p class="note">This design held '+count(m.capacity,"weight")+' before sinking.</p>':"")+
    (top?info(count(p.trials.length,"design")+" logged · Best load "+count(hull(...top).capacity,"weight")):"");
   $("boatEnd").innerHTML=results(p)?action("boatDone","Finish boat lab"):p.trials.length>=2?action("needColumn","Complete liquid column"):"";
   click("boatDone",()=>complete(2));click("needColumn",layers);
   redraw();
  }
  $("width").onchange=$("height").onchange=()=>{v.width=+$("width").value;v.height=+$("height").value;v.load=0;update()};
  click("cargo",()=>{v.load++;update()});
  click("max",()=>{v.load=hull(v.width,v.height).capacity+1;update()});
  click("clear",()=>{v.load=0;update()});update();
 }
 function pressure(){
  active=3;v.press=0;
  bench("press","Seal the syringes",'<p>Air is on the left and water is on the right. Push both plungers equally hard.</p>'+
   row(action("push","Push both"),action("release","Release",true))+
   '<div id="pair" class="value" aria-live="polite">Air · 20 mL &nbsp; / &nbsp; Water · 20 mL</div>'+
   info("Illustrative readings. Both tips are sealed. Watch the distance between particles.")+
   '<div id="pressQ" hidden><p>What allows the air to compress more?</p>'+options(["Some air particles disappear.","There is more empty space between particles.","The particles themselves get smaller."],"gas")+'</div>');
  function press(go){
   v.press=go;
   set("pair",go?"Air · 10 mL / Water · about 20 mL":"Air · 20 mL / Water · 20 mL");
   if(go)add(p.syringe,0);$("pressQ").hidden=!p.syringe.includes(0);
   save();redraw();
  }
  click("push",()=>press(1));click("release",()=>press(0));
  bind("gas",i=>{
   if(i!==1)return status("Compare the gaps. The same number of particles stays inside both syringes.");
   add(p.syringe,1);save();freeze();
  });
 }
 function lattice(setting){
  const ice=setting===2,spacing=setting===1?.90:1;
  let marks="";
  for(let j=0;j<3;j++)for(let i=0;i<6;i++){
   const a=i*Math.PI/3,x=ice?61+j*97+Math.cos(a)*40:161+(i-2.5)*29*spacing+6*Math.cos(i*4+j),y=ice?51+Math.sin(a)*40:51+(j-1)*20*spacing+5*Math.sin(i*3+j);
   if(ice)marks+='<path stroke="#5c99be" stroke-width="2" d="M'+x+' '+y+'L'+(61+j*97+Math.cos(a+Math.PI/3)*40)+' '+(51+Math.sin(a+Math.PI/3)*40)+'"/>';
   marks+='<circle cx="'+x+'" cy="'+y+'" r="6"/>';
  }
  return '<svg viewBox="0 0 316 102" id="lattice" role="img" aria-label="18 water particles in '+(ice?"an open hexagonal pattern":"a close group")+'">'+marks+'</svg>';
 }
 function freeze(){
  v.temp=0;
  bench("freeze","Why does ice float?",'<p>Cool the same water sample from 20 °C to 4 °C, then freeze it. Watch the particle spacing.</p>'+
   row(options(["20 °C","4 °C","Ice · 0 °C"],"temp"))+
   '<div id="waterView">'+info("Try all three settings to record the observations.")+'</div><div id="freezeQ" hidden><p>When is fresh liquid water densest?</p>'+row(options(["20 °C","0 °C","4 °C"],"densest"))+'</div>');
  const lines=["Liquid water at room temperature. The particles can move past one another.","The same mass takes up its smallest volume here. This water can settle below colder water.","Ice has an open arrangement and a density of about 0.92 g/cm³. The sample floats."];
  bind("temp",i=>{
   v.temp=i;add(p.water,i);save();
   for(const b of body.querySelectorAll("[data-temp]"))b.setAttribute("aria-pressed",String(+b.dataset.temp===i));
   $("waterView").innerHTML=lattice(i)+info(lines[i]+" · "+p.water.length+" of 3 observed. Spacing exaggerated for clarity.");
   $("freezeQ").hidden=p.water.length<3;redraw();
  });
  bind("densest",i=>i===2?complete(3):status("Select the temperature where the same mass takes up the least space."));
 }
 function launch(){
  active=4;
  const shape=best(p);
  if(!ready()){
   const other=sites.findIndex((_,j)=>j<4&&!done(j));
   panel("Launch dock","<p>Complete the four lab stations to unlock the model boat course. The lab book shows your progress.</p>"+row(action("walk","Walk to "+sites[other].name),action("list","Lab book",true)));
   click("walk",()=>walkTo(other));click("list",book);return;
  }
  if(!shape||hull(...shape).capacity<4){
   panel("One more design","<p>Your boat needs room for four 5 g weights. Calculate the total mass with the clay. Try a hull with a larger outer volume so the rim stays above water.</p>"+action("walk","Go to the boat lab"));
   click("walk",()=>{focus(2);retryBoat=true;walkTo(2)});return;
  }
  v.ship=shape;v.step=v.lane=v.distance=v.steer=0;
  const m=hull(...shape);
  panel("Launch your model boat",'<p>Collect four yellow cargo weights on the way to the lighthouse. Each weighs 5 g. Choose the open lane between the ice floes.</p>'+
   value("Best design · 6 × "+shape.join(" × ")+" cm<br>Mass · 36 g &nbsp; / &nbsp; Outer volume · "+m.v+" cm³")+
   '<label>Predict the total mass with all four weights (g)<input id="estimate" inputmode="decimal" autocomplete="off"></label>'+row(action("go","Launch boat"),action("record","Lab book",true))+'<p id="feedback" role="status"></p>');
  click("record",book);
  click("go",()=>{if(+$("estimate").value!==hull(...shape,4).mass)return status("Add four lots of 5 g to the mass of the clay.");sail()});
 }
 function sail(){
  panel("Lighthouse run",'<p id="score" role="status"></p><div id="deck">'+options(["Left","Centre","Right"],"lane")+'</div><p id="warning" class="note" role="status"></p>',"exhibit sailing");
  function show(){
   const m=hull(...v.ship,v.step);
   set("score",v.step+" / 4 weights · "+m.mass+" g · "+fmt(m.rho)+" g/cm³");
   set("warning","Choose the lane with the nearest yellow flag.");redraw();
  }
  bind("lane",j=>{
   if(j-1!==lab.lanes[v.step]){set("warning","Ice ahead. Look for the yellow flag in the next row.");return}
   const from=v.lane,lane=j-1,start=performance.now();
   const buttons=Array.from(body.querySelectorAll("[data-lane]"));
   buttons.forEach(b=>b.disabled=true);
   function move(now){
    const u=reduced?1:Math.max(0,Math.min(1,(now-start)/360));
    const eased=u*u*(3-2*u);
    v.steer=from+(lane-from)*Math.min(1,eased*1.45);
    v.distance=v.step+eased;
    redraw();
    if(u<1){sailingFrame=requestAnimationFrame(move);return}
    v.lane=lane;v.step++;
    buttons.forEach(b=>b.disabled=false);
    show();landed();
   }
   move(start);
  });
  function landed(){
   if(v.step===4){
    p.launched=true;save();
    $("deck").innerHTML=action("finishTrip","View results");
    set("warning","Delivery complete. Your hull carried all four weights.");
    click("finishTrip",book);
   }
  }
  show();
 }
 function layout(){
  const x=n=>215+n*10,z=n=>147+n*7;
  const m=sites.map((s,i)=>'<circle cx="'+x(s.x)+'" cy="'+z(s.z)+'" r="17" fill="'+(done(i)||i===4&&p.launched?"#12694c":"#183955")+'"/><text x="'+x(s.x)+'" y="'+(z(s.z)+5)+'" fill="white">'+(i===4?"⚑":i+1)+'</text>').join("");
  return '<svg id="layout" viewBox="0 0 430 286" role="img" aria-label="Heat and solids are nearest the starting dock. Boats and ice are farther along. The flag marks the launch."><rect width="430" height="286" rx="9" fill="#afe0ea"/><path d="M215 29V270M88 99H342M88 199H342" stroke="#ba825a" stroke-width="42"/><path d="M215 29V270M88 99H342M88 199H342" stroke="#f2d4a6" stroke-width="36"/>'+m+'<path transform="translate('+x(p.x)+' '+z(p.z)+') rotate('+(p.yaw*180/Math.PI)+')" d="M0 -14L10 9L0 5L-10 9Z" fill="#df4326" stroke="#fff" stroke-width="2"/></svg>';
 }
 function journal(){
  panel("Station map",info("Choose a station to walk there. Move or drag to take over.")+layout()+
   sites.map((s,i)=>'<div class="line"><div><b>'+(i===4?"":i+1+" · ")+names[i]+'</b><small>'+(i===4?(p.launched?"Delivered":ready()?"Ready":"Finish all four stations"):done(i)?"Complete":s.name)+'</small></div>'+
    (done(i)?'<button class="plain" data-summary="'+i+'">Recap</button>':"")+'<button data-travel="'+i+'">'+(dist(s)<=2.26?"Open":"Walk")+'</button></div>').join("")+
    row(action("book","My lab book"),action("back","Back",true)),"map");
  bind("travel",i=>{retryBoat=false;walkTo(i)});bind("summary",resume);
  click("book",book);click("back",close);
 }
 function exportBook(){
  const lines=["Frost Lake Lab · Grade 8 Science","Matter, Density & Fluids · Virtual Lab Companion Sheet",p.found.length+" of 4 stations complete",
    "Completed stations · "+p.found.slice().sort().map(i=>names[i]).join(", "),"","1. Heat and expansion",
    "Prediction · "+(p.pred||"Not recorded"),p.views.includes(0)?"The hot cup spread the dye farther.":"Dye trial incomplete",
    ...p.heat.map(i=>i?"Hot · same particle count, faster, larger volume, lower density":"Cold · same particle count, slower, smaller volume, higher density"),
    "","2. Mystery solids","ID | Mass (g) | Start (mL) | End (mL) | Volume (cm³) | Density (g/cm³) | Result | Material",
    ...p.tested.map(i=>{const s=samples[i];return [s.id,fmt(s.mass),s.start,s.end,s.v,fmt(s.rho),s.rho<1?"Float":"Sink",s.name].join(" | ")}),
    "","3. Density column and clay boat",p.views.includes(1)?"Bottom to top · "+liquids.map(l=>l.name+" ("+fmt(l.rho)+" g/mL)").join(", "):"Column incomplete",
    ...p.shots.map(i=>drops[i].name+" · "+layerName(drops[i].level)),
    "36 g of clay per trial · 5 g per weight",...(p.ball?["Solid ball · Sank with 0 weights"]:[]),
    ...p.trials.map(a=>"Hull 6 × "+a.join(" × ")+" cm · "+hull(...a).v+" cm³ · held "+count(hull(...a).capacity,"weight")),
    "","4. Compression and ice",...(p.syringe.includes(0)?["Air · 20 to 10 mL. Water · about 20 mL throughout."]:[]),
    ...p.water.map(j=>["20 °C liquid","4 °C liquid","Ice at 0 °C"][j]+" observed"),
    "","Model boat delivery · "+(p.launched?"Delivered 4 weights":"Pending"),"",
    "My explanations",...prompts.flatMap((text,i)=>[text,p.notes[i].trim()||"(Blank)",""]),
    "Lesson recaps",...p.found.slice().sort().flatMap(i=>[names[i],recaps[i],""])];
  downloadLabText("frost-lake-lab.txt",lines);
 }
 function book(){
  const follow=next();
  panel("My lab book",'<p class="note">'+p.found.length+' of 4 stations complete · '+(p.launched?"Cargo delivered":ready()?"Launch unlocked":"Delivery pending")+'</p>'+
    row(action("download","Download report"),action("map","Station map",true),follow<0?"":action("continue","Go to "+sites[follow].name,true))+
    info("Your entries stay in this tab when storage is available. Download before closing. Nothing is submitted online.")+
    '<h3>1 · Heat and expansion</h3>'+info("Prediction · "+(p.pred||"Pending"))+(p.heat.length?heatTable():"")+note(0)+note(1)+
    '<h3>2 · Mystery solids</h3>'+info("Water readings show start → end. The last column gives the material and float test.")+(p.tested.length?sampleTable():info("No samples recorded."))+note(2)+
    '<h3>3 · Density and boats</h3>'+(p.views.includes(1)?info("Bottom to top · "+liquids.map(l=>l.name).join(" → ")):"")+
    (p.shots.length?grid(["Object","Resting place"],p.shots.map(i=>[drops[i].name,layerName(drops[i].level)])):"")+
    info("36 g clay · dimensions in cm · 5 g per weight")+(p.ball?trialTable():"")+note(3)+
    '<h3>4 · Compression and ice</h3>'+(p.syringe.length?info("Air · 20 to 10 mL. Water · about 20 mL throughout."):"")+note(4)+note(5)+
    '<h3>Collected recaps</h3>'+p.found.slice().sort().map(i=>'<details><summary>'+names[i]+'</summary><p>'+recaps[i]+'</p></details>').join("")+
    row(action("saveFile","Download report"),action("back","Explore",true)),"book");
  click("download",exportBook);click("saveFile",exportBook);click("map",journal);
  click("continue",()=>walkTo(follow));click("back",close);
 }
 function pause(){
  panel("Frost Lake Lab",'<p>Visit four research stations and build a model boat that can carry four weights through the ice.</p>'+
   '<p>Walk with WASD, run with Shift and drag to look. The arrows walk and turn. Use R and F to look up or down. E opens a station, C switches view and J opens the map. Use the pad on touchscreens.</p>'+
   info("A fictional lake station based on the Matter, Density & Fluids companion sheet. Sizes, temperatures, time and displacement are represented by simplified models.")+
   row(action("back","Resume"),action("book","My lab book",true))+row(action("reset","Start over",true))+'<p><a href="./">Back to Science</a> · <a href="oxygen-run.html">Oxygen Run</a></p>');
  click("back",close);click("book",book);click("reset",()=>{
   if(!confirm("Clear your station progress, trials and writing in this tab?"))return;
   Object.assign(p,lab.fresh());save();history.replaceState(null,"",location.pathname);location.reload();
  });
 }
 let retryBoat=false;
 function visit(i,repeat=false){
  if(i<0)return toast("Follow the diamond or use Guided walk.");
  active=i;focus(i);
  if(i===4)return launch();
  if(i===2&&retryBoat){retryBoat=false;boat();return}
  if(!repeat&&done(i))return resume(i);
  if(i===0)return p.views.includes(0)&&!repeat?balloon():heat();
  if(i===1)return solids();
  if(i===2)return p.shots.length===4&&!repeat?boat():layers();
  if(i===3)return p.syringe.includes(1)&&!repeat?freeze():pressure();
 }
 function hud(target,near,auto){
  const where=near>=0&&!auto?near:target;
  set("objective",(where===-1?"Delivery complete":sites[where].name)+" · "+p.found.length+"/4");
  set("question",near>=0&&!auto?"Open the station or check your lab book.":p.launched?"Your report is ready in the lab book.":auto?"Move or drag to take over.":ready()?"Deliver four weights to the lighthouse.":"Finish four stations to launch your boat.");
  $("meet").hidden=auto||near<0;
 }
 click("meet",book);
 const hash=location.hash.slice(1);
 const id=hash==="boat"?2:stages.indexOf(hash);
 if(id>=0&&performance.getEntriesByType("navigation")[0]?.type!=="reload"){
  p.x=sites[id].x;p.z=sites[id].z+1.86;p.yaw=0;
  requestAnimationFrame(()=>{retryBoat=hash==="boat";visit(id,true)});
 }
 return {active:()=>true,hud,focus,next,visit,journal,pause,speaker:()=>active,talk:book,
  verb:i=>i===4?"Launch dock":done(i)?"Station recap":"Start lab"};
};
})(window.FrostLake);
