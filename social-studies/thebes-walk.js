/* Eight stops from the Ancient Egypt companion sheet and Unit 2 booklet.
   The tasks here are practice. Keep children's own observations separate. */
(function(town){
"use strict";
const stops=[
 {name:"Nile Quay & Nilometer",lesson:1,action:"Read the gauge",
 clue:"The steps lead down to the river. Use the coloured marks to try three possible flood levels.",
 prompt:"This year the water stops at the lowest band. Which warning would you send?",
 options:["Homes on high ground are flooding.","Little land will get fresh silt.","The flood will reach every field."],right:[1],
 hint:"Look at the height of the river. Which land can that water reach?",
 recap:"Rains in the Ethiopian Highlands fed the yearly flood. The water left fertile silt on the Black Land, or Kemet. Beyond its reach lay the Red Land, or Deshret. A flood gauge helped officials estimate the harvest and taxes."},
 {name:"Shaduf & Kemet Fields",lesson:7,action:"Lift water",
 clue:"Lift a bucket from the channel, then tip it into the field. Watch what happens to the weight at the other end.",
 prompt:"How does the heavy lump at the short end help?",
 options:["It makes the river rise.","It adds silt to the bucket.","Its weight helps lift the full bucket."],right:[2],
 hint:"When the bucket goes up, which end goes down?",
 recap:"The shaduf is a lever. Its counterweight helps lift water into an irrigation channel. Farmers could water crops after the flood had passed. Growing extra grain helped feed people doing other jobs."},
 {name:"Limestone Cargo Barge",lesson:3,action:"Trace the cargo",
 clue:"Look at the pale blocks on deck. For a link to much earlier Giza, examine Merer’s records and the builders’ village.",
 prompt:"Pick two finds that help explain how crews were supplied or moved stone.",
 options:["Merer’s log of limestone boat trips","A story told many centuries later","Bakeries and cattle bones near the workers’ homes"],right:[0,2],
 hint:"Look for a transport record from the project and physical evidence of meals.",
 recap:"The Nile carried heavy cargo. Merer recorded boat trips to Giza. The village, food remains and burials support an organized workforce of skilled crews and farmers who owed labour. This challenges the story that enslaved people built the pyramids."},
 {name:"Barter Market",lesson:8,action:"Make a trade",
 clue:"The trader asks 7 deben for a goat. Choose goods worth that much. The pans compare value. The prices are made up for practice.",
 prompt:"The merchant accepts your goods. What did the two of you use the deben for?",
 options:["To compare value using a standard weight","To count the coins you handed over","To tell how much the goat weighed"],right:[0],
 hint:"Different goods could have equal value, even if they weighed different amounts.",
 recap:"The deben was a weight used to express value. In the New Kingdom a copper deben was about 91 grams. A goat could be traded for a mix of grain, oil and linen. No coins or copper had to change hands."},
 {name:"Scribe’s Courtyard",lesson:6,action:"Read the satire",
 clue:"In The Satire of the Trades, Khety takes his son to scribe school. He describes muddy potters and washermen working near crocodiles. This is a retelling.",
 prompt:"Which question would help you test Khety’s point of view?",
 options:["How many lines fit on the papyrus?","What might a potter say that Khety left out?","What colour is the ink?"],right:[1],
 hint:"Think about whose job Khety wants his son to choose.",
 recap:"Perhaps 1 person in 100 could read and write. Scribes kept harvest, tax and temple records. Khety had a reason to exaggerate the dangers of other jobs. His advice tells us what he valued, but we need other voices too."},
 {name:"Artisan’s Workshop",lesson:5,action:"Study the wall",
 clue:"Follow the red squares from the tall figure’s feet to the hairline. Compare the shoulders with the direction of the feet.",
 prompt:"Choose two rules you can see on this model wall.",
 options:["Every figure is the same size.","The standing figure uses an 18-square grid.","Feet turn sideways while shoulders face us."],right:[1,2],
 hint:"Look for a way to plan proportions and a way to show more than one view of a person.",
 recap:"Artists used 18 squares from sole to hairline. A profile head and legs could be combined with a front view of the eye and shoulders. Size could show rank. This workshop wall is a modern teaching sketch."},
 {name:"Great Hypostyle Hall",lesson:5,action:"Compare eras",
 clue:"Look up at the roof and along the columns. Switch eras here to see what survives in this imagined comparison.",
 prompt:"What would be easy to miss if you saw only the ruins?",
 options:["The colour of the painted columns and ceiling","The fact that stone could support weight","The presence of stone columns"],right:[0],
 hint:"Toggle the temple era. Which surfaces look different even where the stone still stands?",
 recap:"Beyond the open courtyard, rows of columns supported a roof. The floor rises, the ceiling drops and light fades toward the shrine. A roofless ruin can give a misleading impression of the original light and colour."},
 {name:"Inner Sanctuary of Amun-Ra",lesson:4,action:"Open the shrine",
 clue:"Return to 1250 BCE to see the shrine. Compare this space with the open court and recall who could pass each gate.",
 prompt:"Which explanation fits both the design and the entry rules?",
 options:["The building was a meeting hall for the whole town.","Anyone who traded at the market could enter.","The inner room was the god’s home, cared for by authorized priests."],right:[2],
 hint:"A smaller, darker room with tightly limited entry served a different purpose from a public gathering place.",
 recap:"Priests washed and dressed the god’s image and presented food. These rituals helped maintain ma’at, the Egyptian idea of order. During festivals, people outside could sometimes see a procession with the shrine."}
];
const roles=["Peasant farmer","Royal scribe","High priest"];
const questions=[
 "How did the yearly flood create the boundary between Kemet and Deshret?",
 "What evidence from the Giza workers’ village challenges the old story about who built the pyramids?",
 "Why might the author of The Satire of the Trades describe other jobs so harshly?",
 "Which two rules of Egyptian art did you see on the workshop wall?",
 "How did the floor, ceiling and light change as you walked in? Why might builders have planned it this way?",
 "What does restricted access tell you about the purpose of this temple compared with a community hall?",
 "Which two details were missing in the ruins? How would that change your picture of ancient Egypt?"
];
const positions=["Market street","Open court","Column hall","Sanctuary"];
const areas=["Street","Court","Hall","Shrine"];
const modes=["1250 BCE","Modern ruins"];
const listOf=(x,n)=>Array.isArray(x)&&new Set(x).size===x.length&&x.every(v=>Number.isInteger(v)&&v>=0&&v<n);
const textList=(x,n)=>Array.isArray(x)&&x.length===n&&x.every(v=>typeof v==="string"&&v.length<=2000);
const answers=(s,a)=>s.right.length===a.length&&s.right.every(v=>a.includes(v));
const goods=[["Linen",4],["Oil",2],["Grain",3],["Pottery",6]];
const worth=a=>a.reduce((sum,v)=>sum+goods[v][1],0);
const destination=(i,role)=>(i===6||i===7)&&role===0?8:i===7&&role===1?9:i;
town.fresh=()=>({x:0,z:23,yaw:0,first:true,tokens:[],found:[],role:0,ruins:false,
 notes:Array(12).fill(""),writing:Array(7).fill(""),seen:[],visits:[0,0,0],miss:[],selected:0});
town.valid=s=>listOf(s.tokens,0)&&listOf(s.found,8)&&listOf(s.miss,8)&&listOf(s.seen,2)&&
 listOf([s.role],3)&&listOf([s.selected],8)&&typeof s.ruins==="boolean"&&typeof s.first==="boolean"&&
 textList(s.notes,12)&&textList(s.writing,7)&&Array.isArray(s.visits)&&s.visits.length===3&&s.visits.every(v=>Number.isInteger(v)&&v>=0&&v<=15);
Object.assign(town,{stops,answers,worth,destination});
town.play=function({$,p,dialog,open,save,walkTo,dist,toast,land,stopWalk,redraw}){
 const {sites}=town;
 const arrived=/^#stop([1-8])$/.exec(location.hash);
 // Honour a lesson link on entry. A reload should resume the active route.
 const followLink=arrived&&(!p.found.length||performance.getEntriesByType("navigation")[0]?.type!=="reload");
 if(followLink)p.selected=+arrived[1]-1;
 let studying=-1,choices=[],offer=[],level=1,repeat=!!followLink;
 const body=$("body"),found=i=>p.found.includes(i);
 const set=(el,v)=>{if(el.textContent!==v)el.textContent=v};
 const label=i=>i<8?stops[i].name:sites[i].name;
 const btn=(id,text,plain=false)=>'<button id="'+id+'"'+(plain?' class="plain"':'')+'>'+text+'</button>';
 const row=(...s)=>'<div class="row">'+s.join("")+'</div>';
 const modal=(name,html,cl="")=>{dialog.className=cl;open(name,html);redraw()};
 const close=()=>dialog.close();
 function focus(i){if(i<8){p.selected=i;save()}}
 function next(){return p.found.length===8&&!repeat?-1:destination(p.selected,p.role)}
 function changeRole(r){
  p.role=town.role=r;
  if((r===0&&p.z< -11.66)||(r===1&&p.z< -20.96)){
   p.x=0;p.z=r===0?-10.48:-19.86;p.yaw=0;
   toast("You’re back outside the restricted room.");
  }
  set($("role").querySelector("b"),["Farmer","Scribe","High priest"][r]);
  $("role").setAttribute("aria-label","Social lens · "+roles[r]+". Change role");
  save();redraw();
 }
 function mode(announce){
  if(town.ruins!==p.ruins){
   town.ruins=p.ruins;
   land.mesh=Troy.build(town).mesh;
  }
  set($("era").querySelector("b"),modes[+p.ruins]);
  $("era").setAttribute("aria-pressed",String(p.ruins));
  $("era").setAttribute("aria-label","Temple era · "+modes[+p.ruins]+". Switch to "+modes[+!p.ruins]);
  if(announce)toast(p.ruins?"Modern ruins · Only the temple changes":"Temple restored · Around 1250 BCE");
  save();redraw();
 }
 function record(){
  const place=p.z> -6?0:p.z> -12.42?1:p.z> -21.44?2:3;
  const marker=1<<place;
  if(!(p.visits[p.role]&marker)){p.visits[p.role]|=marker;save()}
  if(place>=2&&!p.seen.includes(+p.ruins)){p.seen.push(+p.ruins);save()}
 }
 function hud(target,near,auto){
  record();
  set($("objective"),(near<0||auto?target>=0?sites[target].name:"Journal":sites[near].name)+" · "+p.found.length+"/8");
  if(near>=8&&!p["gate"+(near-8)]&&dist(sites[near])<.65){p["gate"+(near-8)]=true;save()}
  const line=near>=8?"Try another role to go farther.":target<0?"All eight stamps collected. Open your journal.":near>=0?"Inspect the scene to collect evidence.":target===8?"Festival day · Test the farmer’s access.":target===9?"How far can the royal scribe go?":auto?"Following the route · Move to take over.":"Follow the diamond or use Guided walk.";
  set($("question"),line);
  $("question").hidden=auto&&innerWidth<=680;
  $("meet").hidden=auto||near<0||near>7||!found(near);
  set($("meet"),"My notes");
 }
 function walk(i){
  repeat=true;walkTo(i);
 }
 function gates(i){
  stopWalk();
  const gate=i===8,role=gate?1:2;
  const reason=gate?"On this festival day a farmer can enter the open courtyard. The column hall is restricted. Who might have records to keep inside?":"A royal scribe on temple duty can work in the hall. Only an authorized priest among these three roles can enter the shrine.";
  modal(gate?"Stopped at the hall":"Stopped at the shrine",'<p class="stamp">'+roles[p.role]+' · Access restricted</p><p>'+reason+'</p>'+row(btn("pass","Try "+roles[role].toLowerCase()),btn("stay","Stay here",true))+'<p class="small">These rules model one festival visit. Access varied by place, occasion and duties.</p>');
  $("stay").onclick=close;
  $("pass").onclick=()=>{changeRole(role);walk(p.selected>=6?p.selected:role+5)};
 }
 function table(){
  return '<table><caption>Social lens · Festival day</caption><thead><tr><th scope="col">Role</th>'+areas.map(a=>'<th scope="col">'+a+'</th>').join("")+'</tr></thead><tbody>'+
   roles.map((r,i)=>'<tr><th scope="row">'+r+'</th>'+positions.map((a,j)=>'<td>'+access(i,j)+'</td>').join("")+'</tr>').join("")+'</tbody></table><p class="small">Yes = visited. No = blocked at the gate. A dash means you haven’t tried that area yet.</p>';
 }
 function access(i,j){
  if(p.visits[i]&(1<<j))return "Yes";
  if(i<2&&j>=i+2&&p.visits[i]&(1<<(i+1))&&p["gate"+i])return "No";
  return "–";
 }
 function lens(){
  modal("Social lens",'<p>Walk the same route as three people. Try the temple doors on a festival day.</p>'+
   roles.map((r,i)=>'<button class="choice" data-role="'+i+'" aria-pressed="'+(i===p.role)+'">'+r+'</button>').join("")+table()+
   '<p class="small">Changing to a role with less access moves you back to the last permitted doorway.</p>'+row(btn("test","Walk to the inner gate"),btn("back","Back",true)));
  for(const b of body.querySelectorAll("[data-role]"))b.onclick=()=>{changeRole(+b.dataset.role);close()};
  $("back").onclick=close;$("test").onclick=()=>walk(7);
 }
 $("role").onclick=lens;
 $("era").onclick=()=>{p.ruins=!p.ruins;mode(true)};
 changeRole(p.role);mode(false);
 function noteBoxes(i){
  return ["What did you observe?","What does it tell you about life in Egypt?"].map((s,j)=>'<label for="e'+(2*i+j)+'">'+s+'</label><textarea rows="2" maxlength="2000" id="e'+(2*i+j)+'" data-e="'+(2*i+j)+'"></textarea>').join("");
 }
 function bindNotes(){
  for(const b of body.querySelectorAll("textarea")){
   const a=b.hasAttribute("data-e")?p.notes:p.writing,i=+(b.dataset.e??b.dataset.w);
   b.value=a[i];b.oninput=()=>{a[i]=b.value;save()};
  }
 }
 function recap(i){
  const s=stops[i],target=p.found.length<8?stops.findIndex((_,j)=>!found(j)):-1;
  studying=-1;repeat=false;
  if(target>=0)focus(target);
  modal(s.name,'<div class="stamp"><span class="seal">'+(i+1)+'</span> '+p.found.length+' of 8 cartouche stamps</div><p>'+s.recap+'</p>'+
   (i<6?noteBoxes(i):table())+row(btn("onward",target<0?"Finish journal":"Walk to "+sites[target].name),btn("free","Explore",true))+
   '<p class="links"><a href="index.html#egypt-l'+s.lesson+'" target="_blank" rel="noopener">Lesson '+s.lesson+' notes ↗</a> · <button id="again" class="link">Try again</button></p>',"lesson");
  bindNotes();
  $("again").onclick=()=>study(i);
  $("free").onclick=close;
  $("onward").onclick=()=>target<0?report():walk(target);
 }
 function correct(i){
  if(!found(i))p.found.push(i);
  else p.miss=p.miss.filter(j=>j!==i);
  save();recap(i);
 }
 const sources={
  2:["Merer’s logbook",
     '<p class="source">Giza · Old Kingdom · Lesson 3</p><p>Merer, an official, kept a record of limestone deliveries by boat. Archaeologists found his logbook in 2013.</p><p>Compare that record with this model cargo barge. Which part of the scene does the log support? Could it tell you what sort of ramp the crew used once they reached land?</p><p class="small">Class booklet summary. Giza’s pyramids were already ancient by the time of this walk.</p>'],
  4:["Was a scribe’s life easy?",
     '<p class="source">Lesson 6 · Two sources from different periods</p><blockquote>“There is no profession free of directors, except the scribe – he IS the director.”</blockquote><p class="small">The Satire of the Trades · Middle Kingdom. Translation by Digital Egypt for Universities, UCL.</p><p>Now look at physical evidence from earlier Egypt. In a study of 69 men buried at Abusir, 30 were identified as scribes. Researchers found jaw damage more often among the scribes.</p><div class="comparison">Scribes · about 64%<div><i style="width:64%"></i></div>Other men · about 30%<div><i style="width:30%"></i></div></div><p class="small">Abusir study, 2024 · Figures from your class booklet. This small sample cannot speak for every scribe.</p><p>What might Khety have left out of his sales pitch to Pepi?</p>'],
  5:["Nebamun in the marshes",
     '<p class="source">Thebes · Around 1350 BCE · Lesson 5</p><figure><img id="nebamun" src="img/nebamun-marshes.jpg" alt="Nebamun faces left with both shoulders visible. His wife stands behind him and his smaller daughter sits at his feet."><figcaption>Nebamun hunting in the marshes · British Museum · Public domain</figcaption></figure><p>Look at Nebamun’s eye, shoulders and feet. Which details match the artist’s practice wall? Who stands out because of their size?</p>'],
  6:["How big was Karnak?",
     '<p class="source">Thebes · Lesson 5</p><p>Count the columns on one side of the central aisle in the game. There are nine on each side. The Great Hypostyle Hall at Karnak had <strong>134 columns</strong>. The tallest rose about 21 metres.</p><p>Imagine walking between those columns. How would the hall change what you could see of the sanctuary?</p><p class="small">The game compresses the space so you can walk the route in class. The figures for Karnak come from the unit booklet.</p>']
 };
 function compare(i){
  const [title,material]=sources[i];
  modal(title,material+row(btn("model","Back to the scene"),btn("fromSource","Check the evidence",true)),"sourceView");
  $("model").onclick=()=>study(i);$("fromSource").onclick=()=>challenge(i);
  if(i===6&&p.seen.length!==2)$("fromSource").hidden=true;
 }
 function study(i){
  studying=i;choices=[];offer=[];level=1;town.offer=town.lift=0;town.gauge=1;
  const s=stops[i];
  let action="",ready=true;
  if(i===0)action='<div class="bands">'+["Low","Middle","High"].map((v,j)=>'<button data-band="'+j+'" class="choice" aria-pressed="'+(j===1)+'">'+v+'</button>').join("")+'</div><p id="readout">Middle band · Water spreads over the fields.</p>';
  if(i===1){action=btn("lift","Lift bucket");ready=false}
  if(i===3){
   action='<div class="goods">'+goods.map(([v,n],j)=>'<button class="choice" data-goods="'+j+'" aria-pressed="false">'+v+' · '+n+'</button>').join("")+'</div><p id="readout" role="status">0 of 7 deben offered</p>';ready=false;
  }
  if(i>=6){action=btn("swap","Show "+modes[+!p.ruins]);ready=i===6?p.seen.length===2:!p.ruins}
  if(sources[i])action=action+btn("source",["","","About Merer’s record","","Compare two sources","See the real painting","Compare with Karnak"][i],true);
  modal(s.name,'<p class="source">Stop '+(i+1)+' · Lesson '+s.lesson+'</p><p>'+s.clue+'</p>'+action+row(btn("inspect","Check the evidence")),"exhibit");
  if(sources[i])$("source").onclick=()=>compare(i);
  const inspect=$("inspect");inspect.disabled=!ready;
  if(i===0)for(const b of body.querySelectorAll("[data-band]"))b.onclick=()=>{
   level=town.gauge=+b.dataset.band;
   for(const el of body.querySelectorAll("[data-band]"))el.setAttribute("aria-pressed",String(el===b));
   set($("readout"),["Low band · Some soil stays dry.","Middle band · Water spreads over the fields.","High band · Water threatens homes."][level]);redraw();
  };
  if(i===1)$("lift").onclick=()=>{
   town.lift=(town.lift+1)%3;
   set($("lift"),["Lift bucket","Tip into the field","Water delivered · Reset"][town.lift]);
   inspect.disabled=town.lift!==2;redraw();
  };
  if(i===3)for(const b of body.querySelectorAll("[data-goods]"))b.onclick=()=>{
   const v=+b.dataset.goods;
   offer=offer.includes(v)?offer.filter(n=>n!==v):offer.concat(v);
   b.setAttribute("aria-pressed",String(offer.includes(v)));
   const n=town.offer=worth(offer);
   set($("readout"),n+" of 7 deben · "+(n===7?"A fair exchange":n>7?"Remove an item":"Offer more"));
   inspect.disabled=n!==7;redraw();
  };
  if(i>=6)$("swap").onclick=()=>{
   p.ruins=!p.ruins;mode(false);record();
   set($("swap"),"Show "+modes[+!p.ruins]);
   inspect.disabled=i===6?p.seen.length!==2:p.ruins;
  };
  inspect.onclick=()=>challenge(i);
 }
 function challenge(i){
  const s=stops[i],multi=s.right.length>1;
  modal(s.name,'<p class="source">Stop '+(i+1)+' · Lesson '+s.lesson+'</p><p>'+s.prompt+'</p>'+
   s.options.map((name,j)=>'<button class="choice" data-pick="'+j+'" aria-pressed="false">'+name+'</button>').join("")+
   '<p id="response" role="status"></p>'+row(btn("check","Check answer"),btn("look","Look again",true)),"exhibit");
  const check=$("check");check.disabled=true;
  for(const b of body.querySelectorAll("[data-pick]"))b.onclick=()=>{
   const v=+b.dataset.pick;
   choices=choices.includes(v)?choices.filter(n=>n!==v):multi?choices.concat(v):[v];
   for(const el of body.querySelectorAll("[data-pick]"))el.setAttribute("aria-pressed",String(choices.includes(+el.dataset.pick)));
   check.disabled=choices.length!==s.right.length;set($("response"),choices.length>s.right.length?"Choose only two.":"");
  };
  $("look").onclick=()=>study(i);
  check.onclick=()=>{
   if(answers(s,choices))return correct(i);
   if(!p.miss.includes(i))p.miss.push(i);
   set($("response"),s.hint);save();
  };
 }

 function visit(i){
  if(i<0)return toast("Follow the diamond or use Guided walk.");
  record();
  if(i>=8){p["gate"+(i-8)]=true;save();return gates(i)}
  if(destination(i,p.role)!==i)return walk(i);
  if(found(i))return p.miss.includes(i)?study(i):recap(i);
  focus(i);study(i);
 }
 function journal(){
  modal("Field journal",'<p class="source">'+p.found.length+' of 8 stamps · Choose any field stop.</p><div class="columns"><div>'+
   '<canvas id="townMap" width="590" height="648" aria-label="Thebes. River on the left, market on the right, temple at the top. The red arrow shows your position."></canvas>'+
   row(btn("book","My report"),btn("back","Back",true))+'</div><div class="stops">'+
   stops.map((s,i)=>'<div class="line"><div><b>'+(i+1)+' · '+s.name+'</b><small>Lesson '+s.lesson+(found(i)?" · Stamped":"")+'</small></div><button data-go="'+i+'">Walk</button></div>').join("")+
   '</div></div><p class="small">The temple is open for a festival. Change your role to test the gates. Switch eras inside to compare paint, roofs and light.</p>',"atlas");
  const c=$("townMap").getContext("2d");
  const x=a=>280+15*a,z=b=>336+11*b;
  const rect=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(x(a),z(b),w*15,h*11)};
  rect(-19,-31,41,61,"#ecd09a");rect(-19,-31,4,61,"#217e88");rect(-12.4,7,7.1,5.5,"#85a14d");
  rect(-10.6,-21.5,21.2,17,"#bf955d");rect(-5,-27.7,10,6.2,"#775c44");rect(-10,-21,20,8.8,"#a2784d");
  rect(-1.6,-26,3.2,51,"#f6e4bc");
  for(const s of [-1,1])for(const i of [3,6,9])for(const j of [-14,-17,-20])rect(i*s-.54,j-.69,1.08,1.38,"#493f38");
  for(const [a,b] of [[10,15],[4,11],[5,-3],[11,3],[-11,-3]])rect(a,b,4.7,3,"#c98854");
  c.textAlign="center";c.font="bold 22px sans-serif";
  sites.slice(0,8).forEach((s,i)=>{
   c.beginPath();c.arc(x(s.x),z(s.z),20,0,2*Math.PI);c.fillStyle=found(i)?"#166254":"#163440";c.fill();
   c.fillStyle=found(i)?"#ffd879":"white";c.fillText(i+1,x(s.x),z(s.z)+8);
  });
  c.translate(x(p.x),z(p.z));c.rotate(p.yaw);c.beginPath();c.moveTo(0,-21);c.lineTo(14,14);c.lineTo(0,7);c.lineTo(-14,14);c.closePath();c.fillStyle="#b82b13";c.fill();c.lineWidth=3;c.strokeStyle="white";c.stroke();
  for(const b of body.querySelectorAll("[data-go]"))b.onclick=()=>walk(+b.dataset.go);
  $("book").onclick=report;$("back").onclick=close;
 }
 function download(){
  const line=s=>s.trim()||"(blank)";
  downloadLabText("thebes-field-journal.txt",["Ancient Egypt · Field Historian’s Journal","Thebes · A classroom model of a festival visit, c. 1250 BCE",
   p.found.length+" of 8 cartouche stamps","",
   "My field evidence",...stops.slice(0,6).flatMap((s,i)=>[s.name,"Observation — "+line(p.notes[i*2]),"Connection — "+line(p.notes[i*2+1]),""]),
   "Social lens · Recorded visits and gate tests",...roles.map((r,i)=>r+" — "+positions.map((name,j)=>name+" "+access(i,j)).join(" · ")),
   "– means untested. No means the doorway blocked this route.",
   "Temple eras viewed inside — "+(p.seen.map(j=>modes[j]).join(", ")||"None"),"",
   "My reflections",...questions.flatMap((q,i)=>[q,line(p.writing[i]),""]),
   "Class recaps collected",...stops.flatMap((s,i)=>found(i)?[s.name+" · Lesson "+s.lesson,s.recap,""]:[])]);
 }
 function report(){
  const fields=stops.slice(0,6).map((s,i)=>'<details><summary>'+(i+1)+' · '+s.name+'</summary>'+noteBoxes(i)+'</details>').join("");
  const prompts=questions.map((q,i)=>'<label for="w'+i+'">'+q+'</label><textarea rows="2" maxlength="2000" id="w'+i+'" data-w="'+i+'"></textarea>');
  modal("Field Historian’s Journal",'<p class="stamp">'+p.found.length+' of 8 cartouche stamps</p>'+row(btn("export","Download report"),btn("list","Field stops",true))+
   '<p class="small">Your work stays in this tab when storage is available. Download before closing. Nothing is submitted online.</p>'+
   '<h3>My field evidence</h3>'+fields+'<h3>Quick checks</h3>'+prompts.slice(0,4).join("")+'<h3>The temple</h3>'+table()+
   '<p class="source">Eras viewed inside · '+(p.seen.map(j=>modes[j]).join(" and ")||"None yet")+'</p>'+prompts.slice(4).join("")+
   '<h3>My collected recaps</h3>'+(p.found.length?stops.map((s,i)=>!found(i)?"":'<details><summary>'+s.name+'</summary><p>'+s.recap+'</p><a href="index.html#egypt-l'+s.lesson+'" target="_blank" rel="noopener">Lesson '+s.lesson+' ↗</a></details>').join(""):'<p>Inspect a field stop to collect a recap.</p>')+
   (p.miss.length?'<h3>Another try</h3>'+p.miss.map(i=>'<button class="choice" data-replay="'+i+'">'+label(i)+'</button>').join(""):"")+
   row(btn("saveFile","Download report"),btn("return","Explore",true)),"book");
  bindNotes();$("export").onclick=$("saveFile").onclick=download;$("list").onclick=journal;$("return").onclick=close;
  for(const b of body.querySelectorAll("[data-replay]"))b.onclick=()=>walk(+b.dataset.replay);
 }
 function pause(){
  modal("A walk through Thebes",'<p>Visit eight stops on your Ancient Egypt companion sheet. Use the social lens at the gates and compare temple eras from the same spot.</p>'+
   '<p class="small">WASD to walk, Shift to run, drag to look. Use the arrows to walk and turn. R and F look up and down, E inspects, C changes view and J opens the journal. On touchscreens, move with the pad and drag the scene.</p>'+
   '<p class="small">This is a classroom model. The layout, scale and ruins are imagined. The social lens keeps the rules of one festival day in both views. Only the temple changes era.</p>'+
   row(btn("resume","Resume"),btn("report","My report",true))+row(btn("restart","Start over",true))+
   '<p class="links"><a href="index.html#egypt">Egypt atlas</a> · <a href="greece-walk.html">The Aegean Walk</a></p>');
  $("resume").onclick=close;$("report").onclick=report;
  $("restart").onclick=()=>{
   if(!confirm("Start over and clear your stamps and writing in this tab?"))return;
   Object.assign(p,town.fresh());p.gate0=p.gate1=false;save();location.reload();
  };
 }
 return {next,focus,hud,journal,visit,pause,speaker:()=>studying,destination:i=>destination(i,p.role),
  active:i=>i<8?destination(i,p.role)===i:i===8?p.role===0:p.role===1,
  talk:i=>{if(i>=0&&i<8&&found(i))recap(i);else if(i>=0)visit(i)},
  verb:i=>i>=8?"Test the gate":found(i)?p.miss.includes(i)?"Try again":"Review stop":stops[i].action};
};
})(window.Thebes);
