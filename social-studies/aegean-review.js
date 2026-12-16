/* The walk and the Troy dig share their controls and renderer. The walk has
   its own session, so a visit to the dig leaves this notebook intact. */
(function(town,lessons,unit){
"use strict";
const {sites,deliveries}=town;
const people=window.AegeanPeople,speakers=window.AegeanSpeakers;
const start={x:1,z:15.3,yaw:0};
const deliveryIds=Object.keys(deliveries).map(Number);
const parent=i=>i>12?deliveryIds.find(j=>deliveries[j]===i):i;
const inRange=i=>Number.isInteger(i)&&i>=0&&i<12;
const timeline={
 prompt:"Put these events on the mosaic in order, earliest first. Use the dates and stories from your walk.",
 options:["Socrates goes on trial","The League treasury moves to Athens","Alexander visits Egypt","The first traditionally recorded Olympics"],
 order:[3,1,0,2],hint:"The traditional Games date is 776 BCE. Think about the treasury in 454 BCE, the trial in 399 BCE and Egypt in 332 BCE."
};
const notes=[
 ["Athens and Sparta","Choose one identity. What changes between the two poleis? What stays the same?"],
 ["A historical verdict","Could the gold be Priam’s, or did Alexander deserve the title “Great”? Use two clues and consider an objection."]
];
town.fresh=()=>({...start,first:true,found:[],tokens:[],carry:[],missed:[],practised:[],pins:[],vote:-1,solved:false,notes:["",""]});
town.valid=p=>[p.found,p.tokens,p.carry,p.missed,p.practised].every(a=>Array.isArray(a)&&a.every(inRange)&&new Set(a).size===a.length)&&
 p.carry.every(i=>deliveryIds.includes(i)&&!p.found.includes(i))&&
 Array.isArray(p.notes)&&p.notes.length===2&&p.notes.every(s=>typeof s==="string")&&[-1,0,1].includes(p.vote)&&
 (!p.pins||Array.isArray(p.pins)&&p.pins.every(n=>Number.isInteger(n)&&people[n]));
town.correct=(step,values)=>{
 if(step.poll)return values.length===1;
 if(step.number!=null)return values.length===1&&values[0]===step.number;
 if(step.order)return step.order.length===values.length&&step.order.every((v,i)=>v===values[i]);
 return step.pick.length===values.length&&step.pick.every(v=>values.includes(v));
};
town.play=function({$,p,dialog,open,save,walkTo,dist,toast,land}){
 p.pins=p.pins||[];
 let actor=null,nearby=-1;
 $("meet").onclick=()=>talk(nearby);
 const fromLink=/^#l([1-9]|1[0-3])$/.exec(location.hash);
 let selected=fromLink?+fromLink[1]-1:null;
 const complete=i=>p.found.includes(i);
 const locationFor=i=>p.carry.includes(i)?deliveries[i]:i;
 function next(){
  if(selected!==null)return locationFor(selected);
  if(p.carry.length)return locationFor(p.carry[0]);
  if(p.solved)return -1;
  const i=lessons.findIndex((_,i)=>!complete(i));return i<0?12:i;
 }
 const active=i=>i<=12||p.carry.includes(parent(i));
 function verb(i){
  if(i===12)return p.solved?"My review":"Read the mosaic";
  if(i>12)return ["Unload cargo","Inspect ballots","Hear the debate"][i-13];
  return complete(i)?"Review lesson":p.carry.includes(i)?"Check delivery":lessons[i].verb;
 }
 function set(el,s){if(el.textContent!==s)el.textContent=s}
 function hud(target,near,auto){
  const i=parent(target);
  nearby=near;
  $("meet").hidden=auto||near<0||!speakers[near].length;
  set($("meet"),innerWidth>800?"T · Talk":"Talk");
  set($("objective"),(target<0?"Walk complete":(i+1)+" · "+sites[target].name)+"  ·  "+p.found.length+"/12");
  $("question").hidden=near!==-1||auto||dist(start)>3||p.found.length>0;
  if(!$("question").hidden)set($("question"),selected==null?"Visit the market or choose a lesson on the map.":"Follow the diamond to "+sites[target].name+".");
  $("satchel").hidden=!p.carry.length;
  if(p.carry.length){
   const a=p.carry.includes(i)?i:p.carry[0];
   set($("satchel"),lessons[a].item+" → "+sites[deliveries[a]].name+(p.carry.length>1?"  +"+(p.carry.length-1):""));
  }
 }
 function panel(title,markup,style="lesson"){
  dialog.className=style;open(title,markup);
 }
 const title=i=>i===12?"Greece in Review":lessons[i].source;
 const credit=i=>'<p class="source">Lesson '+(i+1)+' · '+unit[i].title+'</p>';
 const button=(id,label,cls="")=>'<button id="'+id+'" class="'+cls+'">'+label+'</button>';
 const row=s=>'<div class="row">'+s+'</div>';
 const close=()=>dialog.close();
 function talk(index,person=0){
  const ids=speakers[index];
  if(!ids?.length)return;
  actor=ids[person];
  const info=people[actor],lesson=parent(index);
  panel(info[0],'<p class="source">Imagined dialogue · '+title(lesson)+'</p>'+
   '<p id="reply" aria-live="polite">'+info[1]+'</p>'+
   '<div class="questions"><button id="ask1" class="choice">'+info[2]+'</button><button id="ask2" class="choice">'+info[4]+'</button></div>'+
   '<div id="evidence" hidden><p><b>Class evidence</b> · '+info[6]+'</p>'+button("pinFact","Save fact","plain")+'</div>'+
   row((ids.length>1?button("other","Ask "+people[ids[1-person]][0].split(" · ")[0],"plain"):"")+button("begin",verb(index))),"conversation");
  const redraw=()=>set($("pinFact"),p.pins.includes(actor)?"Saved · Remove":"Save fact");
  for(const k of [1,2])$("ask"+k).onclick=()=>{
   $("reply").textContent=info[k*2+1];$("evidence").hidden=false;redraw();
   for(const id of [1,2])$("ask"+id).setAttribute("aria-pressed",k===id);
  };
  $("pinFact").onclick=()=>{
   if(p.pins.includes(actor))p.pins=p.pins.filter(n=>n!==actor);else p.pins.push(actor);
   save();redraw();
  };
  if(ids.length>1)$("other").onclick=()=>talk(index,1-person);
  $("begin").onclick=()=>visit(index);
 }
 function fact(n){
  const id=parent(speakers.findIndex(group=>group.includes(n)));
  return "Lesson "+(id+1)+" · "+title(id)+" — "+people[n][6];
 }
 function link(i){
  const lesson=lessons[i];
  return '<p class="links"><a href="index.html#greece-l'+(i+1)+'">Class notes</a> · <a href="'+lesson.link+'">'+(lesson.linkLabel||"Lesson activity")+' →</a></p>';
 }
 function recap(i,practice=false){
  const lesson=lessons[i],target=next();
  const follow=target===12?"Walk to the mosaic":target<0?"My report":"Walk to "+sites[target].name;
  panel(title(i),credit(i)+
   '<div class="stamp">'+(practice?"Recalled again":"Lesson recap")+' · '+p.found.length+' of 12 tiles</div>'+
   '<p>'+lesson.recap+'</p>'+
   (i===8&&p.vote>=0?'<p class="small">Your jury vote was “'+lesson.steps[0].options[p.vote]+'”. Both choices were allowed.</p>':"")+
   (i===2?'<p class="small">Look outside. The flowers have returned to the garden.</p>':"")+
   row(button("onward",follow)+button("explore","Explore","plain"))+
   row(button("replay","Try this lesson again","plain")+button("list","Map","plain"))+link(i));
  $("onward").onclick=()=>target<0?report():walkTo(target);
  $("explore").onclick=close;$("list").onclick=journal;
  $("replay").onclick=()=>task(i,0,true);
 }
 function deliver(i){
  const l=lessons[i];
  panel(l.source,credit(i)+'<div class="stamp">Picked up · '+l.item+'</div><p>'+
   ({0:"Take the goods to the ship at the quay. The harbour crew needs the name of the city in the scouts’ report.",
    4:"You checked the Assembly roll. Take your copy to the well to investigate a different vote called ostracism.",
    7:"Carry the ledger to the temple. Whose money paid for the building work? Listen for the argument on each side."})[i]+
   '</p>'+row(button("walk","Walk to "+l.destination)+button("manual","I’ll find it","plain")));
  $("walk").onclick=()=>walkTo(deliveries[i]);$("manual").onclick=close;
 }
 function photograph(name){
  if(!name)return "";
  const sophia=name==="sophia";
  return '<figure><img src="img/'+(sophia?"sophia-schliemann":"troy-trench")+'.webp" alt="'+
   (sophia?"Sophia Schliemann wearing jewellery":"Trench exposing layers of settlement at Hisarlik")+'"><figcaption>'+
   (sophia?"Sophia Schliemann, about 1874 · Public domain":'Troy excavation · <a href="https://commons.wikimedia.org/wiki/User:Dosseman">Dosseman</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>')+'</figcaption></figure>';
 }
 function task(i,k,practice=false){
  const final=i===12,step=final?timeline:lessons[i].steps[k];
  const sequence=!!step.order,amount=step.number!=null;
  const need=sequence?step.order.length:step.pick?.length||1;
  let values=[];
  const buttons=amount?'<label for="quantity">Your estimate in '+step.unit+'</label><input type="number" id="quantity" inputmode="numeric" min="0" max="1000000" step="1" autocomplete="off">':
   step.options.map((s,j)=>'<button data-option="'+j+'" class="choice" aria-pressed="false"><b></b>'+s+'</button>').join("");
  panel(title(i),credit(i)+'<div class="stamp">'+(final?"Final timeline":(practice?"Practice":"Evidence")+" · "+(k+1)+" of 2")+'</div>'+
    photograph(step.photo)+'<p>'+step.prompt+'</p><div id="picks">'+buttons+'</div>'+
    '<p id="response" role="status"></p>'+
    row(button("check",step.poll?"Cast vote":sequence?"Check order":amount?"Check estimate":"Check choice")+(sequence?button("undo","Undo","plain"):""))+
    '<p class="small" id="helper"></p>');
  const choices=Array.from($("picks").querySelectorAll("button"));
  function refresh(){
   choices.forEach((b,j)=>{
    const index=values.indexOf(j);
    b.setAttribute("aria-pressed",index!==-1);
    b.firstElementChild.textContent=index<0?"":sequence?(index+1)+" · ":"✓ ";
   });
   $("check").disabled=values.length!==need;
   if(sequence)$("undo").disabled=!values.length;
   $("response").textContent="";
   $("helper").textContent=sequence?"Choose in order. Tap again to remove an event.":need>1?values.length+" of "+need+" chosen":"";
  }
  choices.forEach((b,j)=>b.onclick=()=>{
   if(values.includes(j))values=values.filter(n=>n!==j);
   else if(need===1)values=[j];
   else if(values.length<need)values.push(j);
   else{$("response").textContent="Deselect one choice before adding another.";return}
   refresh();
  });
  if(sequence)$("undo").onclick=()=>{values.pop();refresh()};
  if(amount){
   $("quantity").oninput=()=>{const n=$("quantity").valueAsNumber;values=Number.isFinite(n)&&n>=0?[n]:[];refresh()};
   $("quantity").onkeydown=e=>{if(e.key==="Enter")$("check").click()};
  }
  refresh();
  $("check").onclick=()=>{
   if(!town.correct(step,values)){
    if(!final&&!p.missed.includes(i))p.missed.push(i);
    if(sequence){values=[];refresh()}
    $("response").textContent=step.hint;save();return;
   }
   if(final){p.solved=true;selected=null;save();report();return}
   if(step.poll)p.vote=values[0];
   if(k===0){
    if(!practice&&deliveries[i]!=null){
     if(!p.carry.includes(i))p.carry.push(i);
     selected=i;save();deliver(i);return;
    }
    task(i,1,practice);return;
   }
   if(practice&&!p.practised.includes(i))p.practised.push(i);
   p.carry=p.carry.filter(n=>n!==i);
   if(!complete(i))p.found.push(i);
   if(i===selected)selected=null;
   save();recap(i,practice);
  };
 }
 function visit(index){
  if(index<0){toast("Follow the diamond, or open the lesson map.");return}
  if(index===12){
   if(p.solved)return report();
   if(p.found.length===12)return task(12,0);
   return journal();
  }
  const i=parent(index);
  if(complete(i)){if(selected===i)selected=null;return recap(i)}
  if(index>12&&p.carry.includes(i))return task(i,1);
  if(p.carry.includes(i)){selected=i;return deliver(i)}
  task(i,0);
 }
 function report(){
  const records=p.found.slice().sort((a,b)=>a-b);
  const missed=p.missed.filter(i=>complete(i)&&!p.practised.includes(i));
  panel("My Greece review",'<div class="stamp">'+p.found.length+' of 12 tiles · '+(p.solved?"Timeline solved":"Field notes")+'</div>'+
   (p.solved?'<p class="small">Games at Olympia · 776 BCE → treasury moved · 454 BCE → trial · 399 BCE → Egypt · 332 BCE</p>':"")+
   (missed.length?'<p>Revisit a clue you found tricky.</p>'+missed.map(i=>'<button class="choice" data-practice="'+i+'">'+(i+1)+' · '+title(i)+' →</button>').join(""):"")+
   (p.pins.length?'<details id="facts"><summary>My saved class facts ('+p.pins.length+')</summary>'+p.pins.map(n=>'<p>'+fact(n)+'</p>').join("")+'</details>':"")+
   '<details><summary>Read the recaps collected so far</summary>'+records.map(i=>'<p><b>'+title(i)+'</b><br>'+lessons[i].recap+'</p>').join("")+'</details>'+
   notes.map(([label,desc],i)=>'<label for="note'+i+'">'+label+'<small>'+desc+'</small></label><textarea rows="3" id="note'+i+'" maxlength="3500"></textarea>').join("")+
   row(button("export","Download report")+button("mapList","Lesson map","plain"))+
   '<p class="small">Progress is saved in this tab when storage is available. Download before closing. Nothing is submitted online.</p>'+
   '<a href="greece-review-circuit.html">Continue to Greece in Review →</a>',"book");
  for(const b of dialog.querySelectorAll("[data-practice]"))b.onclick=()=>task(+b.dataset.practice,0,true);
  notes.forEach((_,i)=>{
   const box=$("note"+i);box.value=p.notes[i];box.oninput=()=>{p.notes[i]=box.value;save()};
  });
  $("mapList").onclick=journal;
  $("export").onclick=()=>downloadLabText("aegean-walk.txt",[
   "The Aegean Walk · Ancient Greece",p.found.length+" of 12 lesson stops completed",
   p.solved?"Timeline complete: Olympia (776 BCE), treasury (454 BCE), trial (399 BCE), Egypt (332 BCE)":"Timeline still open",
   "",...notes.flatMap(([name],i)=>[name,p.notes[i].trim()||"(Not written yet)",""]),
   ...(p.vote>=0?["My vote at the trial: "+lessons[8].steps[0].options[p.vote],""]:[]),
   ...(p.pins.length?["Saved class evidence",...p.pins.map(fact),""]:[]),
   "Completed lessons and class recaps",...records.flatMap(i=>[(i+1)+" · "+title(i)+(p.practised.includes(i)?" · practised again":p.missed.includes(i)?" · reviewed with a hint":""),lessons[i].recap,""])
  ]);
 }
 function journal(){
  const dest=next();
  panel("Lesson map",'<div class="stamp">'+p.found.length+' of 12 lessons · '+(p.solved?"Review complete":"Choose any stop")+'</div>'+
   '<div class="columns"><div><canvas id="townMap" width="440" height="470" aria-label="Town map. Lesson numbers correspond to the list. Red marks your location."></canvas>'+
   '<p class="small">This imagined town brings places and centuries together. Choose Talk near a stop to ask a question and save a class fact for your report.</p>'+
   row(button("notebook","My report")+button("resume","Back","plain"))+'</div><div class="stops">'+
   Array.from({length:13},(_,i)=>{
    const j=locationFor(i),done=i===12?p.solved:complete(i);
    return '<div class="line"><div><b>'+(i+1)+' · '+title(i)+'</b><small>'+sites[j].name+(j>12?" · delivery":done?" · complete":i===12?" · final timeline":"")+'</small></div>'+
     (done?'<button data-read="'+i+'" class="plain">Recap</button>':i===12&&p.found.length<12?'<small>'+p.found.length+'/12</small>':'<button data-travel="'+j+'">'+(dist(sites[j])<=2.26?"Start":"Walk")+'</button>')+'</div>';
   }).join("")+'</div></div>',"atlas");
  $("resume").onclick=close;$("notebook").onclick=report;
  for(const b of dialog.querySelectorAll("[data-travel]"))b.onclick=()=>walkTo(+b.dataset.travel);
  for(const b of dialog.querySelectorAll("[data-read]"))b.onclick=()=>+b.dataset.read===12?report():recap(+b.dataset.read);
  const c=$("townMap").getContext("2d");
  c.fillStyle="#e8cd95";c.fillRect(0,0,440,470);c.fillStyle="#328a9b";c.fillRect(0,0,34,470);
  c.translate(221,235);c.fillStyle="#f8e4b0";c.fillRect(-14,-142,49,320);c.fillRect(-113,77,128,30);
  c.fillStyle="#b28a51";for(const [a,b,x,z] of land.walls)c.fillRect(a*10,b*10,(x-a)*10,(z-b)*10);
  c.font="bold 20px sans-serif";c.textAlign="center";
  for(let i=0;i<13;i++){
   const j=locationFor(i),{x,z}=sites[j];
   c.fillStyle=dest===j?"#a23618":complete(i)||i===12&&p.solved?"#117264":"#122f39";
   c.beginPath();c.arc(x*10,z*10,18,0,7);c.fill();c.fillStyle="#fff";c.fillText(i+1,x*10,z*10+7);
  }
  c.translate(p.x*10,p.z*10);c.rotate(p.yaw);
  c.beginPath();c.moveTo(0,-14);c.lineTo(10,10);c.lineTo(0,7);c.lineTo(-10,10);c.closePath();
  c.fillStyle="#c6321d";c.strokeStyle="white";c.lineWidth=3;c.fill();c.stroke();
 }
 function pause(){
  panel("The Aegean Walk",'<p>Each lesson adds a tile to the mosaic. Visit the plaza with all twelve to rebuild the timeline. Your map lets you choose a single lesson and review past stops. Press T or choose Talk to interview a character and save class evidence.</p>'+
   '<p class="small">Move with WASD, run with Shift, drag to look, or use the arrows to walk and turn. R and F look up and down. E interacts, C switches views and J opens the map. On touchscreens, use the pad and drag the scene. Guided walk follows the next diamond.</p>'+
   '<p class="small">This is an imagined town using your class examples. Locations and characters represent different times and places. Handout profiles are fictional.</p>'+
   row(button("resume","Resume")+button("notebook","My report","plain"))+
   row(button("restart","Start over","plain"))+
   '<p class="links"><a href="troy.html">Troy dig</a> · <a href="index.html#greece">Social Studies atlas</a></p>');
  $("resume").onclick=close;$("notebook").onclick=report;
  $("restart").onclick=()=>{
   if(!confirm("Clear your tiles, activities and reflection notes for this walk?"))return;
   Object.assign(p,town.fresh());save();history.replaceState(null,"",location.pathname);location.reload();
  };
 }
 return {next,active,hud,visit,verb,journal,pause,talk,speaker:()=>actor,focus:i=>selected=parent(i)};
};
})(window.AegeanTown,window.AegeanLessons,window.GreeceLessons);
