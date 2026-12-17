(function(){
"use strict";
const $=id=>document.getElementById(id);
const {stops,lesson,rate,peak,near,points,position,gates}=OxygenRoute;
const panel=$("panel"),body=$("body"),canvas=$("scene"),ctx=canvas.getContext("2d",{alpha:false});
const world=OxygenWorld.makeWorld(),quiet=matchMedia("(prefers-reduced-motion:reduce)").matches;
const key="sci-oxygen-run-1",legs=stops.map((s,i)=>s.flight?i:-1).filter(i=>i>=0);
const tasks=[
 "Trace oxygen from the lungs to a muscle cell. Name the vessels, chambers and organelle along the way.",
 "Someone says all veins carry oxygen-poor blood. Which two vessels from your trip help you explain the difference?",
 "Use at least two readings to explain how the student’s heart rate changed after jogging. How does this show homeostasis?"
];
const fresh=()=>({index:0,done:[],missed:[],exchange:false,notes:["","",""],readings:[],best:[null,null,null],minute:0});
const indices=(v,n)=>Array.isArray(v)&&v.length<=n&&v.every(x=>Number.isInteger(x)&&x>=0&&x<n)&&v.length===new Set(v).size;
let p=fresh();
try{
 const v=JSON.parse(sessionStorage.getItem(key));
 if(v&&indices([v.index],stops.length)&&indices(v.done,stops.length)&&indices(v.missed,stops.length)&&
  indices(v.readings,points.length)&&v.readings.length<=3&&v.readings.every((a,i)=>a===[0,peak,near][i])&&
  indices([v.minute],points.length)&&Array.isArray(v.notes)&&v.notes.length===3&&v.notes.every(s=>typeof s==="string"&&s.length<=2500)&&
  Array.isArray(v.best)&&v.best.length===3&&v.best.every(a=>a===null||Number.isInteger(a)&&a>=0&&a<=4))p=v;
}catch{}
function save(){try{sessionStorage.setItem(key,JSON.stringify(p))}catch{}}
const entry=performance.getEntriesByType("navigation")[0]?.type!=="reload"?location.hash.slice(1):"";
const links={lungs:0,heart:1,muscle:4,energy:5,return:7};
if(Object.hasOwn(links,entry))p.index=links[entry];
const here=()=>stops[p.index];
const btn=(id,label,light=false)=>'<button id="'+id+'"'+(light?' class="light"':'')+'>'+label+'</button>';
const row=(...a)=>'<div class="row">'+a.join("")+'</div>';
const num=n=>String(n).padStart(2,"0");
const set=(node,text)=>{if(node.textContent!==text)node.textContent=text};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
let width,height,tall,focus,mid,frame,render,dirty=true,last=0,t=0,beat=0,travel=0;
let objects=[],chosen=-1,marked=-1,wrong=new Set(),cameraX=0,cameraY=0,flight=null,grab=null;
let closing=()=>{},inReplay=false;
const keys=new Set();
function resize(){
 const ratio=Math.min(1.7,devicePixelRatio||1,Math.sqrt(805000/(innerWidth*innerHeight)));
 width=canvas.width=Math.max(1,Math.round(innerWidth*ratio));
 height=canvas.height=Math.max(1,Math.round(innerHeight*ratio));
 frame=ctx.createImageData(width,height);render=TroyRender(width,height,frame.data);
 tall=innerWidth/innerHeight<=1.04;
 focus=Math.min(.865,.855*height/width);
 mid=tall?(innerHeight<700?.383:.413):innerHeight<=530?.41:.434;
 const spread=tall?7.46:10.9;
 objects=here().items.map((label,i)=>{
  const [x,y]=position(i,tall),r=tall?.904:Math.min(1.08,2.08*height/width);
  return {type:here().models?.[i]||"ring",x,y,d:spread*focus,r};
 });
 dirty=true;
}
function arrange(){
 for(const [i,item] of objects.entries()){
  const b=$("picks").children[i];if(!b)continue;
  const [x,y,z]=render.project(item.x,item.y,-item.d);
  const size=clamp(focus*width*item.r*2.24/z,40,Math.min(.255*width,.272*height));
  b.style.left=x/width*100+"%";b.style.top=y/height*100+"%";
  b.style.width=(size/width)*innerWidth+"px";b.style.height=(size/height)*innerHeight+"px";
 }
}
function pulse(v){
 p.minute=v;set($("bpm"),String(rate(v)));
 $("pulse").setAttribute("aria-label","Heart rate graph · Minute "+v+" · "+rate(v)+" beats per minute");
 dirty=true;
}
function renderView(){
 const kind=here().kind;
 const zoom=chosen>=0&&!flight&&panel.open,look=objects[chosen];
 const frameKind=flight&&flight.i===3?"artery":kind;
 const cam={x:cameraX,y:cameraY,z:0,yaw:0,pitch:0,scale:focus,center:mid,mist:kind==="cell"?0x123855:kind==="return"?0x46152c:0x5e1632};
 if(zoom&&innerWidth>=940){
  cam.x=look.x+1.37;cam.y=look.y;cam.z=-look.d+5.52*focus;cam.center=.5;
 }else if(flight){cam.center=.45;cam.scale=Math.min(.88,.84*height/width)}
 const geometry=world({time:t,beat,kind:frameKind,travel,aims:zoom?[{...look,type:look.type}]:objects,
  flight:flight?flight.rings.slice(flight.n):null});
 render.paint(cam,geometry,[]);ctx.putImageData(frame,0,0);
 if(!panel.open&&!flight)arrange();
 dirty=false;
}
function tick(now){
 requestAnimationFrame(tick);
 if(document.hidden)return;
 if(panel.open){if(dirty)renderView();last=now;return}
 if(!dirty&&!flight&&(quiet||now-last<58))return;
 const dt=last?Math.min(.07,(now-last)/1000):0;
 last=now;
 if(!quiet){t+=dt;beat+=dt*Math.PI*rate(p.minute)/30}
 if(flight)fly(dt);
 renderView();
}
function release(){
 keys.clear();grab=null;last=0;dirty=true;
}
function open(kind,title,html,onClose=()=>{}){
 release();save();closing=onClose;
 panel.className=kind;$("title").textContent=title;body.innerHTML=html;
 if(!panel.open)panel.showModal();
 panel.scrollTop=0;$("close").focus({preventScroll:true});
}
function back(){
 const resume=closing;closing=()=>{};
 if(panel.open)panel.close();
 release();chosen=-1;$("run").classList.remove("zoom");
 canvas.focus({preventScroll:true});resume();
}
$("close").onclick=back;panel.oncancel=e=>{e.preventDefault();back()};
addEventListener("pagehide",save);
addEventListener("blur",release);
document.addEventListener("visibilitychange",()=>{release();save()});
addEventListener("resize",resize);
function progress(){
 const s=here(),i=p.index;
 set($("zone"),s.zone);set($("count"),num(i+1)+" / "+stops.length);
 $("track").innerHTML=stops.map((_,n)=>'<i class="'+(n===i?"now":p.done.includes(n)?"past":"")+'"></i>').join("");
 $("cargo").classList.toggle("waste",i>6);
 set($("cargo").querySelector("span"),i===0&&!flight?"Find a carrier":i>6?"CO₂ tracer":i===6?"O₂ + glucose":"O₂ tracer");
}
function start(i,replay=false){
 if(panel.open)back();
 flight=null;marked=chosen=-1;wrong.clear();cameraX=cameraY=0;p.index=i;inReplay=replay;
 release();progress();resize();save();
 $("picks").hidden=false;$("aim").hidden=$("hud").hidden=$("auto").hidden=$("skip").hidden=true;
 $("help").hidden=false;
 set($("question"),here().title);set($("detail"),here().line);set($("feedback"),"");
 set($("keys"),"Tap a target or press 1, 2 or 3");
 $("picks").innerHTML=here().items.map((v,j)=>'<button class="pick" data-pick="'+j+'" aria-label="'+(j+1)+'. '+v+'"><span><b>'+(j+1)+'</b>'+v+'</span></button>').join("");
 renderView();
}
function mark(i){
 marked=i;
 for(const b of $("picks").children)b.classList.toggle("current",+b.dataset.pick===i);
}
function choose(i){
 if(panel.open||flight||i<0||i>2)return;
 const s=here();
 if(i!==s.answer){
  if(!p.missed.includes(p.index))p.missed.push(p.index);
  wrong.add(i);mark(-1);save();
  const b=$("picks").children[i];b.classList.add("tried");b.querySelector("b").textContent="×";
  set($("feedback"),s.hints[i]);return;
 }
 if(!p.done.includes(p.index))p.done.push(p.index);
 if(wrong.size===0)p.missed=p.missed.filter(v=>v!==p.index);
 save();recap(p.index,true);
}
$("picks").onclick=e=>{
 const b=e.target.closest("button");if(b)choose(+b.dataset.pick);
};
const clues=[
 "Find a flexible, dimpled disc containing hemoglobin.",
 "Pulmonary means lungs. A vein carries blood toward the heart.",
 "Stay on the left side. Atria receive blood and ventricles pump it out.",
 "It is the large artery arching above the heart.",
 "Diffusion moves more oxygen from where there is more of it to where there is less.",
 "Find the sugar absorbed through the small intestine.",
 "Look for the folded inner membrane in the orange organelle.",
 "Think of the large vein that enters the heart on the right.",
 "Follow the right side from receiving chamber to pumping chamber.",
 "Pulmonary means lungs. Arteries lead away from the heart.",
 "This waste gas is one of the products of cellular respiration."
];
$("help").onclick=()=>set($("feedback"),clues[p.index]);
function picture(s){
 if(!s.image)return '<p class="eq">Glucose + oxygen<br>↓<br>Carbon dioxide + water<br>+ energy transferred to ATP</p>';
 const image=lesson(s.image==="digestive.jpg"||s.image==="respiratory.jpg"?"systems":"circulatory").imgs.find(it=>it.src==="img/"+s.image);
 return '<figure><img src="'+image.src+'" alt="'+s.alt+'"><figcaption>'+s.caption+'<span>'+image.cap+'</span></figcaption></figure>';
}
function recap(i,play){
 const s=stops[i],l=lesson(s.lesson);
 if(play){chosen=s.answer;$("run").classList.add("zoom")}
 const isFlight=s.flight&&play&&!inReplay;
 const main=inReplay?"Back to report":i===stops.length-1?"Check recovery":isFlight?"Pilot the flight":"Continue";
 open("recap",s.result,
   '<p class="mark">'+(play?"Checkpoint "+(i+1)+" complete":"Collected recap")+' · Lesson '+l.n+'</p><p>'+s.note+'</p>'+picture(s)+
   (isFlight?'<p class="small">Steer through four tracer rings. Missed rings only affect your flight score.</p>':"")+
   row(btn("next",play?main:"Back to route"),i===4?btn("compare","Try diffusion",true):"",isFlight?btn("direct","Skip flight",true):"")+
   '<div class="links"><a href="./#cells/'+s.lesson+'" target="_blank" rel="noopener">Lesson '+l.n+' notes ↗</a>'+(s.image?'<a href="img/'+s.image+'" target="_blank" rel="noopener">Enlarge image ↗</a>':"")+'</div>');
 $("next").onclick=()=>{
  if(!play)return route();
  if(inReplay){back();inReplay=false;return report()}
  if(isFlight)return launch(i);
  advance(i);
 };
 if(i===4)$("compare").onclick=()=>exchange(play);
 if(isFlight)$("direct").onclick=()=>advance(i);
}
// Two equal spaces. The dots retain their identities as they cross.
function exchange(play){
 const path=[[0,1,2,3,4,5,6,7],[0,1,2,3,4,8],[0,1,2,3,9],[0,1,2,3,4]];
 const captions=[
  "Eight oxygen dots are on the blood side and two are in the tissue. Predict which side will gain oxygen.",
  "Three crossed into the tissue and one crossed back. The tissue gained two overall.",
  "Two crossed into the tissue and one crossed back. The two spaces now have equal concentrations. Will the dots stop moving?",
  "One crossed each way. Both sides still have five. Molecules can keep moving with no net transfer."
 ];
 let step=0;
 open("diffusion","Cross the capillary wall",
  '<p class="small">Lesson 4 · Follow ten oxygen markers between two equal spaces. We’ve paused blood flow and oxygen use to isolate diffusion.</p>'+
  '<div class="flask" role="img" id="flask"><span id="inside"></span><span id="outside"></span>'+
  Array.from({length:10},(_,i)=>'<i class="molecule" id="gas'+i+'"></i>').join("")+'</div>'+
  '<p id="change" role="status"></p>'+row(btn("step","Run one step"),btn("backTo","Back to recap",true))+
  '<p class="small">These counts illustrate one possible sequence. In an active muscle, cells keep using oxygen and blood keeps bringing more.</p>',()=>recap(4,play));
 function draw(){
  const before=path[Math.max(0,step-1)],ids=path[step];
  let left=0,right=0;
  for(let i=0;i<10;i++){
   const onLeft=ids.includes(i),slot=onLeft?left++:right++;
   const dot=$("gas"+i);
   dot.style.left=(onLeft?10+14*(slot%3):61+16*(slot%2))+"%";
   dot.style.top=(onLeft?32+24*Math.floor(slot/3):35+23*Math.floor(slot/2))+"%";
   dot.classList.toggle("moved",before.includes(i)!==onLeft);
  }
  set($("inside"),"Blood · "+left);set($("outside"),"Tissue · "+right);
  $("flask").setAttribute("aria-label",left+" oxygen markers in blood and "+right+" in tissue. Rings mark the dots that crossed.");
  set($("change"),captions[step]);
  set($("step"),step===3?"Run again":step===2?"Test equal amounts":"Run one step");
  if(step===3){p.exchange=true;save()}
 }
 $("step").onclick=()=>{step=(step+1)%4;draw()};
 $("backTo").onclick=back;draw();
}

function advance(i){
 if(i===stops.length-1){back();graph(true);return}
 if(i===3)pulse(peak);
 if(i===7)pulse(peak+2);
 start(i+1);
}
function launch(i){
 back();p.index=i;
 const best=p.best[legs.indexOf(i)];
 flight={i,rings:gates(i,best||0),n:0,hits:0,auto:false,elapsed:0,x:0,y:0,assisted:false};
 if(i===3)pulse(peak);
 if(i===7)pulse(peak+2);
 cameraX=cameraY=0;
 $("picks").hidden=$("help").hidden=true;
 $("aim").hidden=$("hud").hidden=$("skip").hidden=$("auto").hidden=false;
 $("auto").setAttribute("aria-pressed","false");
 set($("keys"),"WASD or drag");set($("question"),i===7?"Follow the CO₂ tracer.":"Follow the O₂ tracer.");
 set($("detail"),"Steer the dot inside the ring. Use the small guide at the right.");
 set($("feedback"),"");progress();release();save();updateRadar();
}
function updateRadar(){
 const f=flight;if(!f)return;
 const next=f.rings[f.n];
 const place=(id,x,y)=>{$(id).style.left=(50+x*16.6)+"%";$(id).style.top=(50-y*22)+"%"};
 if(next)place("goal",next.x,next.y);
 place("ship",cameraX,cameraY);
 set($("ringCount"),f.hits+" of 4 rings");
}
function auto(v){
 if(!flight)return;
 flight.auto=v;if(v)flight.assisted=true;
 $("auto").setAttribute("aria-pressed",String(v));
 set($("feedback"),v?"Autopilot on. Steer to take over.":"");
}
$("auto").onclick=()=>auto(!flight.auto);
$("skip").onclick=()=>{if(flight)advance(flight.i)};
function fly(dt){
 const f=flight,r=f.rings[f.n];
 if(!r)return;
 f.elapsed+=dt;
 if(f.auto){f.x=r.x;f.y=r.y}
 else{
  const held=(a,b)=>keys.has(a)||keys.has(b)?1:0;
  f.x=clamp(f.x+dt*3.2*(held("d","arrowright")-held("a","arrowleft")),-2.65,2.65);
  f.y=clamp(f.y+dt*3.2*(held("w","arrowup")-held("s","arrowdown")),-1.94,1.94);
 }
 const soft=Math.min(1,dt*12);
 cameraX+=(f.x-cameraX)*soft;cameraY+=(f.y-cameraY)*soft;
 const delta=dt*(quiet?4.65:5.1+rate(p.minute)*.013);
 travel+=delta;for(const v of f.rings)v.d-=delta;
 if(r.d<=0){
  const caught=Math.hypot(cameraX-r.x,cameraY-r.y)<=r.r;
  if(caught)f.hits++;
  f.n++;
  set($("feedback"),caught?"Ring collected.":"Missed one. Line up the next ring.");
  if(f.n===4){
   const j=legs.indexOf(f.i);
   if(!f.assisted)p.best[j]=Math.max(p.best[j]||0,f.hits);
   const desc=f.assisted?"Guided flight · This run stays separate from your personal best.":"Personal best · "+p.best[j]+" of 4 rings";
   const i=f.i;
   open("score",f.hits+" of 4 rings",'<p>'+desc+'</p><p>'+["Oxygen is bound to hemoglobin. Now follow the blood back to the heart.","Blood is heading to the working muscle. Where will the oxygen leave the blood?","The carbon dioxide tracer is heading back to the heart. Which chamber receives it?"][j]+'</p>'+row(btn("continue","Continue"),btn("again","Fly again",true)),()=>advance(i));
   $("continue").onclick=back;$("again").onclick=()=>{closing=()=>{};launch(i)};return;
  }
 }
 updateRadar();
}
function steer(e){
 if(!flight||!grab)return;
 flight.x=clamp(grab.x+(e.clientX-grab.px)*6/Math.min(innerWidth,innerHeight),-2.65,2.65);
 flight.y=clamp(grab.y-(e.clientY-grab.py)*6/Math.min(innerWidth,innerHeight),-1.94,1.94);
}
canvas.onpointerdown=e=>{
 if(!flight)return;
 auto(false);grab={px:e.clientX,py:e.clientY,x:flight.x,y:flight.y};canvas.setPointerCapture(e.pointerId);
};
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))steer(e)};
canvas.onlostpointercapture=()=>grab=null;
addEventListener("keydown",e=>{
 if(panel.open||e.altKey||e.ctrlKey||e.metaKey)return;
 const k=e.key.toLowerCase();
 if(k==="escape"||k==="p"){pause();return}
 if(k==="m"||k==="j"){route();return}
 if(flight){
  if(["a","s","d","w","arrowleft","arrowright","arrowup","arrowdown"].includes(k)){
   e.preventDefault();if(flight.auto)auto(false);keys.add(k);
  }
  return;
 }
 if(["1","2","3"].includes(k))choose(+k-1);
 if(k==="arrowleft"||k==="arrowright"){
  e.preventDefault();mark(marked<0?0:(marked+(k==="arrowright"?1:2))%3);canvas.focus();
 }
 if((k==="enter"||k===" ")&&marked>=0&&e.target===canvas){e.preventDefault();choose(marked)}
});
addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
function route(){
 const rows=stops.map((s,i)=>{
  const done=p.done.includes(i);
  return '<div class="rowline '+(done?'done':'')+'"><span>'+num(i+1)+'</span><b>'+s.zone+
    '<small>'+(done?'✓ '+s.result:i===p.index?'Current checkpoint':'Lesson '+lesson(s.lesson).n)+'</small></b>'+
    (done?'<button class="light" data-read="'+i+'">Recap</button>':"")+
    '<button data-jump="'+i+'">'+(done?'Replay':'Go')+'</button></div>';
 });
 open("map","Your route",'<p class="mark">'+p.done.length+' of 11 checkpoints · '+p.readings.length+' of 3 pulse readings</p>'+
  '<p>Follow oxygen from the lungs to a muscle. Then follow a different marker carrying carbon dioxide back to the lungs.</p>'+
  row(btn("report","Flight log"),btn("graphOpen","Heart rate",true),btn("resume","Resume",true))+
  '<section id="delivery"><h3>Oxygen delivery</h3>'+rows.slice(0,7).join("")+'</section>'+
  '<section id="returnTrip"><h3>Carbon dioxide return</h3>'+rows.slice(7).join("")+'</section>'+
  '<p class="small">Jump to any checkpoint. Gates are choices in a learning model. Objects, distances, speed and colours are simplified.</p>');
 $("report").onclick=report;$("graphOpen").onclick=()=>graph(false);$("resume").onclick=back;
 for(const b of body.querySelectorAll("[data-read]"))b.onclick=()=>recap(+b.dataset.read,false);
 for(const b of body.querySelectorAll("[data-jump]"))b.onclick=()=>start(+b.dataset.jump);
}
function graph(finish){
 const x=i=>45+i*34,y=b=>188-(b-60)*1.62;
 const path=points.map(([i,b])=>x(i)+","+y(b)).join(" ");
 const labels=[60,80,100,120,140,160].map(b=>'<path d="M45 '+y(b)+'h476" stroke="#d7daea"/><text x="34" y="'+(y(b)+5)+'" text-anchor="end">'+b+'</text>').join("");
 const ticks=points.map(([i])=>'<text x="'+x(i)+'" y="210" text-anchor="middle">'+i+'</text>').join("");
 const prompts=["Set the slider to minute 0 to record the starting heart rate.","Find the highest heart rate during the jog.","After minute 8, find the first reading within 5 bpm of the start."];
 open("graph","How fast did the heart recover?",
  '<p class="small">Lesson 10 · Class sample data. The student jogged from minute 3 through minute 8, then rested.</p>'+
  '<svg id="graph" viewBox="0 0 550 238" role="img" aria-label="Heart rate in beats per minute by time in minutes. The shaded section shows jogging. Use the slider to read every value.">'+
  '<rect x="'+x(3)+'" y="26" width="'+(x(8)-x(3))+'" height="162" fill="#e5e9ff"/><g fill="#373b50" font-size="15"><text x="45" y="16">Beats/min</text><text x="188" y="16">Jogging</text>'+labels+ticks+
  '<text x="281" y="233" text-anchor="middle">Time (minutes)</text></g><polyline points="'+path+'" fill="none" stroke="#4352ca" stroke-width="3.6"/>'+
  '<line id="cursor" y1="26" y2="188" stroke="#151735" stroke-dasharray="5 4"/><circle id="dot" r="7" fill="#d94826" stroke="white" stroke-width="2"/></svg>'+
  '<output id="reading" for="time"></output><input type="range" id="time" aria-label="Time in minutes" min="0" max="14" step="1" value="'+p.minute+'">'+
  '<div id="samples" class="readings"></div><p id="answer"></p><p id="tip" role="status"></p>'+
  row(btn("record","Record reading"),btn("log","Flight log",true),btn("exitGraph","Back to game",true))+
  '<p class="small">The pulse display follows these sample readings. Flight speed is a game effect. It does not measure blood flow.</p>');
 function update(){
  const i=+$("time").value,b=rate(i);pulse(i);save();
  $("dot").setAttribute("cx",x(i));$("dot").setAttribute("cy",y(b));
  for(const a of ["x1","x2"])$("cursor").setAttribute(a,x(i));
  set($("reading"),"Minute "+i+" · "+b+" bpm · "+(i<3?"Resting":i<=8?"Jogging":"Recovery"));
  $("time").setAttribute("aria-valuetext",$("reading").textContent);
  $("samples").innerHTML=sampleTags();
  set($("answer"),prompts[p.readings.length]||"The heart rate rose by "+(rate(peak)-rate(0))+" bpm. It returned to within 5 bpm of the starting rate "+(near-peak)+" minutes after the jog. This return towards a stable range is an example of homeostasis.");
  set($("tip"),"");$("record").hidden=p.readings.length===3;
  if(p.readings.length===3){$("log").className="";set($("log"),finish?"Finish flight log":"View flight log")}
 }
 $("time").oninput=update;
 $("graph").onclick=e=>{
  const box=$("graph").getBoundingClientRect();
  $("time").value=clamp(Math.round(((e.clientX-box.left)*550/box.width-45)/34),0,14);update();
 };
 $("record").onclick=()=>{
  const n=p.readings.length;
  if(p.minute!==[0,peak,near][n]){
   set($("tip"),["Move to the left end of the graph.","Look for the highest dot before the line starts to fall.","Find the earliest minute after the jog with a reading between "+(rate(0)-5)+" and "+(rate(0)+5)+" bpm."][n]);return;
  }
  p.readings.push(p.minute);update();if(p.readings.length<3)$("time").focus();else $("log").focus();
 };
 $("log").onclick=report;$("exitGraph").onclick=back;update();
}
function sampleTags(){
 return p.readings.map(i=>'<span>Min '+i+' · '+rate(i)+' bpm</span>').join("");
}
function legScore(j){return p.best[j]==null?"No manual score":p.best[j]+" of 4 rings"}
function output(){
 const lines=["Oxygen Run · Grade 8 Science","Cells and Systems",p.done.length+" of 11 checkpoints","",
  "My explanations",...tasks.flatMap((s,i)=>[s,p.notes[i].trim()||"(blank)",""]),
  "Jogging graph · Lesson 10 sample readings",...p.readings.map(i=>"Minute "+i+" · "+rate(i)+" bpm"),
  "Recovery check · "+(p.readings.length===3?"Complete":"Unfinished"),"",
  ...(p.exchange?["Diffusion model · Two spaces of 8 and 2 reached 5 and 5. Equal exchanges kept these totals steady.",""]:[]),
  "Checkpoint recaps from class",...stops.flatMap((s,i)=>!p.done.includes(i)?[]:[num(i+1)+" "+s.result+" · Lesson "+lesson(s.lesson).n,s.note,""]),
  "Try again",...(p.missed.length?p.missed.map(i=>stops[i].zone):["No missed checkpoints to retry."]),"",
  "Optional manual flights · separate from lesson results",...legs.map((i,j)=>stops[i].zone+" · "+legScore(j))];
 downloadLabText("oxygen-run-flight-log.txt",lines);
}
function report(){
 const next=stops.findIndex((s,i)=>!p.done.includes(i)),complete=next<0&&p.readings.length===3;
 open("book",complete?"Mission complete":"Flight log",
  '<p class="mark">'+p.done.length+' of 11 checkpoints · '+p.readings.length+' of 3 pulse readings</p>'+
  row(btn("download","Download log"),complete?"":btn("missing",next<0?"Check recovery":"Next checkpoint",true),btn("route","Route",true))+
  '<p class="small">Your writing stays in this tab when storage is available. Download before closing. Nothing is submitted online.</p>'+
  '<h3>Jogging graph</h3><div class="readings">'+sampleTags()+'</div>'+btn("recheck","Open graph",true)+
  (p.exchange?'<p class="mark">Diffusion model completed · 8 and 2 → 5 and 5</p>':"")+
  tasks.map((text,i)=>'<label for="note'+i+'">'+text+'</label><textarea rows="3" maxlength="2500" id="note'+i+'"></textarea>').join("")+
  (p.missed.length?'<h3>Try these again</h3><p class="small">Choose correctly on a fresh attempt to clear a checkpoint.</p>'+p.missed.map(i=>'<div class="rowline"><b>'+stops[i].zone+'</b><button data-fix="'+i+'">Retry</button></div>').join(""):"")+
  (p.done.length?'<h3>Collected recaps</h3>'+stops.map((s,i)=>p.done.includes(i)?'<details><summary>'+s.result+'</summary><p>'+s.note+'</p><a href="./#cells/'+s.lesson+'" target="_blank" rel="noopener">Lesson '+lesson(s.lesson).n+' ↗</a></details>':"").join(""):"")+
  '<h3>Optional flights</h3><p class="small">Manual best scores are separate from the science questions.</p>'+
  legs.map((i,j)=>'<div class="rowline"><b>'+stops[i].zone+'<small>'+legScore(j)+'</small></b><button class="light" data-fly="'+i+'">Fly</button></div>').join("")+
  row(btn("export","Download log"),btn("back","Back to game",true)));
 tasks.forEach((_,i)=>{
  const box=$("note"+i);box.value=p.notes[i];box.oninput=()=>{p.notes[i]=box.value;save()};
 });
 $("export").onclick=$("download").onclick=output;
 $("route").onclick=route;$("recheck").onclick=()=>graph(false);$("back").onclick=back;
 if(!complete)$("missing").onclick=()=>next<0?graph(true):start(next);
 for(const b of body.querySelectorAll("[data-fix]"))b.onclick=()=>start(+b.dataset.fix,true);
 for(const b of body.querySelectorAll("[data-fly]"))b.onclick=()=>{start(+b.dataset.fly);launch(+b.dataset.fly)};
}
function pause(){
 open("pause","Oxygen Run",
  '<p>Pilot a tiny probe. Follow oxygen from the lungs to a working muscle, then follow carbon dioxide back.</p>'+
  '<p>Tap an object or press 1, 2 or 3. You can also choose with the arrow keys and Enter. During a flight, drag anywhere in the scene or use WASD to steer through rings.</p>'+
  '<p class="small">The radar shows your position as a white dot. Move the dot inside the next ring. Autopilot and Skip flight let you focus on the science. Press J for your route and Esc to pause.</p>'+
  '<p class="small">This is a simplified model. Sizes and distances change as you travel. The three targets are possible answers, not actual branches of a blood vessel.</p>'+
  row(btn("resume","Resume"),btn("book","Flight log",true),btn("reset","Start over",true))+
  '<div class="links"><a href="./#cells/circulatory">Back to Science</a><a href="labs.html">Interactive Labs</a></div>');
 $("resume").onclick=back;$("book").onclick=report;
 $("reset").onclick=()=>{
  if(!confirm("Clear your writing, readings and progress in this tab?"))return;
  p=fresh();pulse(0);start(0);
 };
}
$("pause").onclick=pause;$("map").onclick=route;$("pulse").onclick=()=>graph(false);
pulse(p.minute);start(p.index);requestAnimationFrame(tick);
if(entry==="recovery")graph(true);
if(entry==="flight")launch(0);
})();
