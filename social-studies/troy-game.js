(function(){
"use strict";
const $=id=>document.getElementById(id),{build,blocked,camera,animate,route}=Troy;
const town=window.FrostLake||window.Thebes||window.AegeanTown,sites=town?town.sites:Troy.sites,seals=town?[]:Troy.seals;
const land=build(town),canvas=$("scene"),ctx=canvas.getContext("2d",{alpha:false}),dialog=$("panel"),body=$("body");
const reduced=matchMedia("(prefers-reduced-motion:reduce)").matches;
const key=town?town.key||"aegean-walk-1":"troy-dig-1",fresh=()=>town?town.fresh():({x:0,z:15,yaw:0,first:false,found:[],tokens:[],ordered:false,solved:false,notes:""});
let p=fresh();
try{
 const s=JSON.parse(sessionStorage.getItem(key));
 if(s&&[s.x,s.z,s.yaw].every(Number.isFinite)&&!blocked(s.x,s.z)&&(town?town.valid(s):[s.found,s.tokens].every(a=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(i=>[0,1,2].includes(i)))))p=s;
}catch{}
function save(){try{sessionStorage.setItem(key,JSON.stringify(p))}catch{}}
const viewPitch=()=>p.first?(town?-.064:.084):.16;
let pitch=viewPitch(),render,frame,last=0,phase=0,time=0,notice=0,near=-1,path=[],goal=-1,auto=false;
const keys=new Set(),stick=$("stick");
let look=null,thumb=null,side=0,forward=0,dirty=true;
const dist=s=>Math.hypot(s.x-p.x,s.z-p.z);
const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
const review=town?.play({$,p,dialog,open,save,walkTo,dist,toast,land,stopWalk,redraw:()=>{dirty=true}});
function resize(){
 const scale=Math.min(devicePixelRatio||1,1.65,Math.sqrt(860000/(innerWidth*innerHeight)));
 const w=canvas.width=Math.max(1,Math.round(innerWidth*scale)),h=canvas.height=Math.max(1,Math.round(innerHeight*scale));
 frame=ctx.createImageData(w,h);render=TroyRender(w,h,frame.data);dirty=true;
}
window.addEventListener("resize",resize);resize();
function toast(text){
 $("toast").textContent=text;clearTimeout(notice);
 notice=setTimeout(()=>$("toast").textContent="",2550);
}
function nameView(){
 const label=p.first?"Third person":"First person";
 $("camera").querySelector("span").textContent=label;
 $("camera").setAttribute("aria-label","Switch to "+label.toLowerCase());
}
function toggle(){
 p.first=!p.first;pitch=viewPitch();nameView();save();dirty=true;toast(p.first?"First person":"Third person");
}
function next(){
 if(goal>=0)return goal;
 if(review)return review.next();
 if(p.solved)return -1;
 if(p.found.length===3)return 3;
 return [0,1,2].filter(i=>!p.found.includes(i)).sort((a,b)=>dist(sites[a])-dist(sites[b]))[0];
}
function stopWalk(){
 path=[];auto=false;goal=-1;
}
function release(){
 keys.clear();look=thumb=null;forward=side=0;stick.firstElementChild.style.transform="";dirty=true;
}
function walkTo(i){
 if(review)review.focus(i);
 if(review?.destination)i=review.destination(i);
 if(dialog.open)dialog.close();
 release();stopWalk();
 if(dist(sites[i])<=2.26){interact(i);return}
 path=route(p,sites[i]);goal=i;auto=!!path.length;dirty=true;
 $("action").hidden=true;
 if(town)$("meet").hidden=true;
 if(!auto){stopWalk();toast("Step away from the wall and try again.")}
}
function open(title,html){
 stopWalk();release();save();toast("");$("title").textContent=title;body.innerHTML=html;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$("close").focus({preventScroll:true});
}
dialog.addEventListener("close",()=>{release();canvas.focus({preventScroll:true});last=0;save()});
window.addEventListener("pagehide",save);
window.addEventListener("blur",()=>{release();save()});
document.addEventListener("visibilitychange",()=>{release();save();last=0});
$("camera").onclick=toggle;
$("guide").onclick=()=>auto?stopWalk():next()<0?journal():walkTo(next());
$("pin").onclick=()=>{if(next()>=0)walkTo(next())};
$("action").onclick=()=>interact(near);
$("pause").onclick=pause;
$("journal").onclick=journal;
canvas.addEventListener("pointerdown",e=>{
 canvas.setPointerCapture(e.pointerId);look={id:e.pointerId,x:e.clientX,y:e.clientY};
});
canvas.addEventListener("pointermove",e=>{
 if(look?.id!==e.pointerId)return;
 const dx=e.clientX-look.x,dy=e.clientY-look.y;
 if(dx||dy)stopWalk();
 p.yaw-=dx*.006;pitch=clamp(pitch-dy*.004,-.48,.97);
 look.x=e.clientX;look.y=e.clientY;dirty=true;
});
canvas.onlostpointercapture=()=>{look=null;save()};
function movePad(e){
 if(e.pointerId!==thumb)return;
 const rect=stick.getBoundingClientRect(),r=rect.width*.32;
 let x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2;
 const k=Math.max(r,Math.hypot(x,y));
 side=x/k;forward=-y/k;
 stick.firstElementChild.style.transform="translate("+side*r+"px,"+(-forward*r)+"px)";
}
stick.onpointerdown=e=>{stopWalk();thumb=e.pointerId;stick.setPointerCapture(thumb);movePad(e)};
stick.onpointermove=movePad;
stick.onlostpointercapture=()=>{thumb=null;side=forward=0;stick.firstElementChild.style.transform="";dirty=true;save()};
const movement=["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","q","r","f"];
window.addEventListener("keydown",e=>{
 if(dialog.open||e.altKey||e.metaKey||e.ctrlKey)return;
 const k=e.key.toLowerCase();
 if(movement.includes(k)||k==="shift"){
  if(k!=="shift")stopWalk();
  keys.add(k);e.preventDefault();return;
 }
 if(e.repeat)return;
 if(k==="e"&&auto)return;
 if(k==="c")toggle();
 if(k==="t"&&review&&!auto&&near>=0)review.talk(near);
 if(k==="e")interact(near);
 if(k==="j"||k==="m")journal();
 if(k==="escape"||k==="p")pause();
});
window.addEventListener("keyup",e=>{keys.delete(e.key.toLowerCase());dirty=true;save()});
function update(dt){
 let dx=0,dz=0;
 if(auto){
  while(path.length&&Math.hypot(path[0][0]-p.x,path[0][1]-p.z)<.045)path.shift();
  if(path.length){
   const x=path[0][0]-p.x,z=path[0][1]-p.z,k=Math.min(1,6*dt/Math.hypot(x,z));
   dx=x*k;dz=z*k;
   const a=Math.atan2(x,-z)-p.yaw;
   p.yaw+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*10);
  }else{
   const site=sites[goal];p.yaw=Math.atan2(site.x-p.x,p.z-site.z);pitch=p.first?(town?town.pitch?.(goal)??(goal===12?.66:.13):.45):.26;
   stopWalk();save();
  }
 }else{
  const y=forward+Number(keys.has("w")||keys.has("arrowup"))-Number(keys.has("s")||keys.has("arrowdown"));
  const x=side+Number(keys.has("d"))-Number(keys.has("a"));
  const speed=(keys.has("shift")?7:4.25)*dt/Math.max(1,Math.hypot(x,y));
  p.yaw+=dt*2.15*(Number(keys.has("arrowright"))-Number(keys.has("arrowleft")||keys.has("q")));
  pitch=clamp(pitch+dt*(Number(keys.has("f"))-Number(keys.has("r"))),-.48,.97);
  dx=(Math.sin(p.yaw)*y+Math.cos(p.yaw)*x)*speed;
  dz=(-Math.cos(p.yaw)*y+Math.sin(p.yaw)*x)*speed;
 }
 const beforeX=p.x,beforeZ=p.z;
 if(!blocked(p.x+dx,p.z))p.x+=dx;
 if(!blocked(p.x,p.z+dz))p.z+=dz;
 const moved=Math.hypot(beforeX-p.x,beforeZ-p.z);phase+=moved*3.35;
 if(auto&&dt>0&&!moved){stopWalk();toast("Step away from the wall and try again.")}
 seals.forEach(([x,z],i)=>{
  if(!p.tokens.includes(i)&&Math.hypot(x-p.x,z-p.z)<1.22){
   p.tokens.push(i);save();toast(p.tokens.length===3?"All crystals found · Blue jacket unlocked":"Blue crystal · "+p.tokens.length+" of 3");
  }
 });
 return moved>.0001;
}
function text(node,s){if(node.textContent!==s)node.textContent=s}
function hud(){
 const target=next(),pin=$("pin"),act=$("action");
 near=sites.findIndex((s,i)=>dist(s)<=2.26&&(!review||review.active(i)));
 if(review)review.hud(target,near,auto);
 else{
 $("question").hidden=p.found.length>0||near!==-1||auto||dist({x:0,z:15})>3;
 text($("objective"),p.solved?"Case solved · "+p.tokens.length+"/3 crystals":p.found.length===3?"Return to the field tent":"Excavate clues · "+p.found.length+"/3");
 }
 text($("guide").firstChild,auto?"Stop walk ":target<0?"Field notes ":"Guided walk ");
 pin.hidden=target<0||target===near;
 if(!pin.hidden){
  const s=sites[target],[x,y,d]=render.project(s.x,1.7+(town?.height?.(s.z)||0),s.z);
  const relative=Math.sin(Math.atan2(s.x-p.x,p.z-s.z)-p.yaw);
  let pos=d>0?x/canvas.width*innerWidth:relative<0?-1:innerWidth+1;
  const arrow=pos<75?"← ":pos>innerWidth-75?"→ ":"";
  text($("bearing"),arrow+s.name+" · "+Math.ceil(dist(s))+" m");
  const half=pin.offsetWidth/2+10;
  pin.style.left=clamp(pos,half,innerWidth-half)+"px";
  pin.style.top=clamp(d>0?y/canvas.height*innerHeight:innerHeight*.43,Math.min(154,innerHeight*.45),innerHeight*.61)+"px";
 }
 act.hidden=near===-1||auto;
 if(!act.hidden)text(act,(innerWidth>800?"E · ":"")+(review?review.verb(near):near===3?"Field tent":p.found.includes(near)?"Review clue":"Excavate"));
}
let lastPaint=0,portrait=null;
function tick(now){
 requestAnimationFrame(tick);
 if(document.hidden)return;
 if(review&&dialog.open&&(dialog.classList.contains("conversation")||dialog.classList.contains("exhibit"))){
  const actor=review.speaker();
  if(portrait===actor&&!dirty&&(reduced||now-lastPaint<65))return;
  lastPaint=now;portrait=actor;dirty=false;
  const cam=town.portrait(actor,canvas.width/canvas.height);
  render.paint(cam,land.mesh,animate(p,cam,phase,0,reduced?0:now/1000,p.found,p.tokens));
  ctx.putImageData(frame,0,0);
  return;
 }
 if(portrait!==null){
  portrait=null;last=0;dirty=true;
  const cam=camera(p,p.first,pitch);
  render.paint(cam,land.mesh,animate(p,cam,phase,0,time,p.found,p.tokens));ctx.putImageData(frame,0,0);
 }
 if(dialog.open)return;
 const active=auto||keys.size||thumb!==null||look!==null;
 if(!active&&!dirty&&(reduced||now-lastPaint<85)){last=now;return}
 const dt=last?Math.min(.065,(now-last)/1000):.016;
 last=lastPaint=now;
 const moving=update(dt);if(!reduced)time=now/1000;
 const cam=camera(p,p.first,pitch);
 render.paint(cam,land.mesh,animate(p,cam,phase,moving?1:0,time,p.found,p.tokens));
 ctx.putImageData(frame,0,0);hud();dirty=!!moving;
}
function interact(i){
 if(review)return review.visit(i);
 if(i<0){toast("Follow the gold diamond or choose Guided walk.");return}
 if(i===3){
  if(p.solved)return finish();
  if(p.found.length<3)return journal();
  return p.ordered?verdict():sort();
 }
 if(p.found.includes(i))return clue(i);
 dig(i);
}
function pause(){
 if(review)return review.pause();
 open("The King’s Gold",`<p>Could the gold found at Troy have belonged to King Priam? Visit three red flags, uncover the clues and take them to the tent.</p>
 <p class="small">Use WASD to move, Shift to run and drag to look. The arrow keys walk and turn. R and F look up and down. Press E to inspect, C to switch camera and J for your journal. On touchscreens use the pad and drag the scene.</p>
 <p class="small">Guided walk follows a route for you. Move to take over. Find three blue crystals to unlock a jacket.</p>
 <div class="row"><button id="resume">Resume</button><button class="plain" id="restart">Start over</button></div>
 <p class="small">A fictional dig based on your Troy case file. The site layout, scale and crystals are part of the game. Progress stays in this tab when storage is available.</p>
 <p><a href="greece-walk.html#l2">Walk through Ancient Greece →</a></p>
 <a href="index.html#greece-l2">Back to the atlas</a>`);
 $("resume").onclick=()=>dialog.close();
 $("restart").onclick=()=>{
  if(!confirm("Clear this expedition, including your notes, and start again?"))return;
  p=fresh();pitch=.16;phase=0;nameView();save();dialog.close();
 };
}
function journal(){
 if(review)return review.journal();
 open("Field journal",`<p>Was the gold really King Priam’s? Find all three clues and test their dates at the tent.</p>
 <canvas id="map" width="750" height="350" aria-label="Site map. A red arrow shows your position and direction."></canvas>
 `+sites.map((s,i)=>`<div class="line"><div><b>${i+1} · ${s.name}</b><small>${p.found.includes(i)?s.object+" · "+s.date:i===3?p.solved?"Solved":p.found.length<3?"Needs three clues":"Ready":"Unexplored"}</small>
 ${p.found.includes(i)?'<details><summary>Review clue</summary>'+s.fact+'</details>':""}</div>
 <button data-go="${i}">${dist(s)<=2.26?"Inspect":"Walk here"}</button></div>`).join("")+
 `<p class="small">Blue crystals · ${p.tokens.length} of 3 · ${p.tokens.length===3?"Jacket unlocked":"Look behind the ruins for a new jacket."}</p>
 <div class="row">${p.solved?'<button id="show">Case report</button>':""}<button id="resume" class="plain">Keep exploring</button></div>`);
 for(const b of body.querySelectorAll("[data-go]"))b.onclick=()=>walkTo(+b.dataset.go);
 $("resume").onclick=()=>dialog.close();
 if(p.solved)$("show").onclick=finish;
 const c=$("map").getContext("2d");
 c.fillStyle="#e6cc92";c.fillRect(0,0,750,350);c.translate(375,175);
 c.fillStyle="#b18c57";
 for(const [x,z,r,b] of land.walls)c.fillRect(x*18,z*8,(r-x)*18,(b-z)*8);
 c.font="bold 29px sans-serif";c.textAlign="center";c.fillStyle="#152f35";c.fillText("N ↑",329,-121);
 sites.forEach((s,i)=>{
  c.fillStyle=p.found.includes(i)?"#157571":"#142f36";
  c.beginPath();c.arc(s.x*18,s.z*8,24,0,7);c.fill();c.fillStyle="white";c.fillText(i+1,s.x*18,s.z*8+10);
 });
 c.translate(p.x*18,p.z*8);c.rotate(Math.atan2(18*Math.sin(p.yaw),8*Math.cos(p.yaw)));c.beginPath();c.moveTo(0,-23);c.lineTo(15,15);c.lineTo(0,9);c.lineTo(-15,15);c.closePath();
 c.fillStyle="#c63f22";c.strokeStyle="white";c.lineWidth=3;c.fill();c.stroke();
}
// Each field sketch is revealed by removing a layer of dust.
function sketch(c,i){
 c.fillStyle="#483024";c.fillRect(0,0,640,320);
 for(let n=0;n<4500;n++){
  c.fillStyle=n%2?"#624333":"#35251e";
  c.fillRect(Math.random()*640,Math.random()*320,Math.random()*6,Math.random()*4);
 }
 if(i===0){
  for(let j=0;j<5;j++){
   for(let k=0;k<4;k++){
    const x=56+j*24+k*110,y=250-j*51;
    c.fillStyle=["#b67d51","#cd9061","#d09f75","#d6a477"][(k+j)%4];
    c.fillRect(x,y,106,47);c.fillStyle="#efd5a3";c.fillRect(x,y,106,6);
    c.fillStyle="#805537";c.fillRect(x,y+6,7,41);
   }
  }
 }else if(i===1){
  for(const [x,y,r] of [[184,124,75],[342,187,88],[474,93,56]]){
   for(const [k,col] of [[1.12,"#2c1b16"],[1,"#ac512c"],[.85,"#ec9562"],[.8,"#a04b25"],[.67,"#ffbb7b"],[.59,"#6e321e"],[.51,"#251e1b"]]){
    c.fillStyle=col;c.beginPath();c.arc(x,y,k*r,0,7);c.fill();
   }
  }
 }else{
  for(let j=0;j<33;j++){
   const a=Math.PI*j/32,px=320+224*Math.cos(a),py=44+113*Math.sin(a);
   if(j%2===0){
    const end=py+30+88*Math.sin(a)**2;
    c.fillStyle="#d9921c";c.fillRect(px-3,py,6,end-py);
    c.beginPath();c.moveTo(px,end+19);c.lineTo(px+12,end-4);c.lineTo(px,end-14);c.lineTo(px-12,end-4);c.fillStyle="#ffcf53";c.fill();
   }
   c.beginPath();c.arc(px,py,11,0,7);c.fillStyle="#f1af26";c.fill();
   c.beginPath();c.arc(px-3,py-4,4,0,7);c.fillStyle="#ffec99";c.fill();
  }
 }
}
function dig(i){
 const s=sites[i];
 open(s.name,`<p>Drag over the soil to uncover the sketch, or brush one strip at a time.</p>
  <canvas id="dirt" width="640" height="320" aria-label="Soil covering a field sketch"></canvas>
  <progress value="0" max="100" aria-label="Brush progress" id="amount"></progress>
  <div class="row"><button id="brush" class="plain">Brush a strip</button><button id="collect" disabled>Record clue</button></div>
  <p id="result" role="status"></p>`);
 const dirt=$("dirt"),c=dirt.getContext("2d",{willReadFrequently:true});
 sketch(c,i);
 const art=c.getImageData(0,0,640,320),soil=c.createImageData(640,320),covered=new Uint8Array(640*320);
 for(let n=0;n<covered.length;n++){
  const light=Math.random()*46+Math.sin(n%640*.07+Math.floor(n/640)*.1)*7;
  soil.data[n*4]=159+light;soil.data[n*4+1]=104+light;soil.data[n*4+2]=61+light;soil.data[n*4+3]=255;
 }
 c.putImageData(soil,0,0);
 let count=0,last=null,done=false,strip=0;
 function brush(x,y,r){
  for(let b=Math.max(0,Math.floor(y-r));b<=Math.min(319,y+r);b++){
   const span=Math.sqrt(r*r-(b-y)**2);
   for(let a=Math.max(0,Math.floor(x-span));a<=Math.min(639,x+span);a++){
    const n=b*640+a;
    if(covered[n])continue;
    covered[n]=1;count++;
    for(let j=0;j<3;j++)soil.data[n*4+j]=art.data[n*4+j];
   }
  }
 }
 function reveal(){
  const progress=Math.min(100,Math.floor(count*100/(covered.length*.61)));
  done=progress===100;
  c.putImageData(done?art:soil,0,0);$("amount").value=progress;
  if(done){
   $("brush").disabled=true;$("collect").disabled=false;
   $("result").textContent=s.object+" · Troy "+s.layer+" · "+s.date;
   if(!last)$("collect").focus();
  }
 }
 function rub(e){
  if(done)return;
  const b=dirt.getBoundingClientRect(),x=(e.clientX-b.left)*640/b.width,y=(e.clientY-b.top)*320/b.height;
  if(!last)last=[x,y];
  const steps=Math.max(1,Math.ceil(Math.hypot(x-last[0],y-last[1])/24));
  for(let k=1;k<=steps;k++)brush(last[0]+(x-last[0])*k/steps,last[1]+(y-last[1])*k/steps,48);
  last=[x,y];reveal();
 }
 dirt.onpointerdown=e=>{dirt.setPointerCapture(e.pointerId);rub(e)};
 dirt.onpointermove=e=>{if(dirt.hasPointerCapture(e.pointerId))rub(e)};
 dirt.onlostpointercapture=()=>last=null;
 $("brush").onclick=()=>{
  for(let x=0;x<=640;x+=16)brush(x,45+strip*82,44);
  strip++;reveal();
 };
 $("collect").onclick=()=>{
  if(!done)return;
  if(!p.found.includes(i))p.found.push(i);
  clue(i);
 };
}
function clue(i){
 const s=sites[i],n=p.found.length;
 open(s.object,`<p><strong>Troy ${s.layer} · ${s.date}</strong></p><p>${s.fact}</p>
  <p class="small">${n} of 3 clues recorded. ${n===3?"Compare the dates at the field tent.":"Look for another red flag."}</p>
  <div class="row"><button id="continue">Keep exploring</button><button class="plain" id="next">Walk to ${n===3?"tent":"next dig"}</button></div>`);
 $("continue").onclick=()=>dialog.close();$("next").onclick=()=>walkTo(p.solved?3:next());
}
function sort(){
 open("Rebuild the hill",`<p>Choose the three layers from <strong>oldest to newest</strong>. The oldest goes at the bottom of the trench.</p>
  <div id="order"></div><p id="result" role="status"></p>
  <div class="row"><button id="redo" class="plain">Undo</button><button id="check" disabled>Check order</button></div>`);
 const order=[];
 function draw(){
  $("order").innerHTML=[0,2,1].map(i=>`<button data-layer="${i}" class="choice" aria-pressed="${order.includes(i)}"><strong>${order.includes(i)?(order.indexOf(i)+1)+" · ":""}Troy ${sites[i].layer}</strong> ${sites[i].object}<br>${sites[i].date}</button>`).join("");
  $("check").disabled=order.length!==3;$("redo").disabled=!order.length;
  $("result").textContent=order.map(i=>"Troy "+sites[i].layer).join(" → ");
 }
 $("order").onclick=e=>{
  const b=e.target.closest("button");if(!b)return;
  const i=+b.dataset.layer;
  if(order.includes(i))order.splice(order.indexOf(i),1);else order.push(i);
  draw();$("order").querySelector('[data-layer="'+i+'"]').focus();
 };
 $("redo").onclick=()=>{order.pop();draw()};
 $("check").onclick=()=>{
  if(order.join("")!=="201"){$("result").textContent="Try again. With BCE dates, larger numbers are earlier. Choose the oldest first.";return}
  p.ordered=true;verdict();
 };
 draw();
}
function verdict(){
 open("Whose gold?",`<p>The Greeks placed the war around <strong>1200 BCE</strong>. Schliemann called his find “Priam’s Treasure”. Which museum label can you defend?</p>
  ${[2,0,1].map(i=>`<div class="line"><b>${sites[i].object}</b><span>${sites[i].date}</span></div>`).join("")}
  <button class="choice" data-label="0">The burned city proves the wooden horse was real.</button>
  <button class="choice" data-label="1">The gold predates the proposed war. Its owner is unknown.</button>
  <button class="choice" data-label="2">The gold must be Priam’s because it came from the same hill.</button>
  <p id="result" role="status"></p>`);
 for(const b of body.querySelectorAll("[data-label]"))b.onclick=()=>{
  if(b.dataset.label==="1"){p.solved=true;finish();return}
  $("result").textContent=b.dataset.label==="0"?"The fire tells us the city burned. What evidence shows how anyone entered it?":"Several cities stood on this hill. Compare the gold’s date with 1200 BCE.";
 };
}
function finish(){
 open("Case solved",`<p><strong>Three clues · Three layers · One hill</strong></p>
  <p>Even the latest date for the gold is about 1,100 years before the proposed war. Troy VIIa fits 1200 BCE, but the fire cannot prove the story of the wooden horse.</p>
  <label for="notes">How would you explain your verdict using two clues?</label>
  <textarea id="notes" rows="3" maxlength="3000"></textarea>
  <div class="row"><button id="download">Download report</button><button class="plain" id="more">Explore more</button></div>
  <p class="small">Download before closing this tab. Your work stays on this device.</p>
  <p><a href="greece-walk.html#l2">Visit the Troy archive in the Greece world →</a></p>
  <a href="greece-troy-casefile.html">Investigate the photograph and witness account →</a>`);
 $("notes").value=p.notes;
 $("notes").oninput=()=>{p.notes=$("notes").value;save()};
 $("more").onclick=()=>dialog.close();
 $("download").onclick=()=>downloadLabText("troy-field-report.txt",["Troy · The King’s Gold","Grade 8 Social Studies · Ancient Greece","",
  "From oldest to newest",...[2,0,1].map(i=>"Troy "+sites[i].layer+" · "+sites[i].date+" · "+sites[i].object),"",
  "Selected label","The gold predates the proposed war. Its owner is unknown.","","My explanation",p.notes.trim()||"(No explanation entered.)"]);
}
nameView();requestAnimationFrame(tick);
})();
