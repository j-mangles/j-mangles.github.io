(function pangaea(){
"use strict";
const H=window.HUB;if(!H)return;
// Schematic silhouettes follow the class booklet's Pangaea figure. Seams
// and clue symbols are simplified so students can test several kinds of fit.
const pieces=[
 ["Eurasia",355,118,350,211,"M180 62L212 28L248 35L267 19L304 28L336 19L345 46L402 47L445 80L483 88L500 122L535 149L521 154L487 132L477 164L451 125L421 126L401 152L383 193L337 197L319 182L300 213L279 188L290 146L267 147L283 111L240 94L224 66Z"],
 ["North America",162,218,185,218,"M83 147L111 115L164 108L182 134L213 139L202 166L186 184L205 198L228 184L249 215L221 246L197 259L169 288L182 307L158 305L141 322L119 299L93 290L79 251L96 222L116 192L118 151Z"],
 ["South America",159,423,172,203,"M78 329L139 323L177 332L201 346L229 351L244 378L232 404L219 422L220 451L204 483L211 521L186 510L163 472L160 435L137 414L100 402L97 369L112 348Z"],
 ["India",420,419,105,90,"M366 445L390 405L417 376L436 383L429 400L466 428L452 449L421 452L402 437Z"],
 ["Antarctica",338,509,205,118,"M226 499L267 490L287 472L340 458L363 449L403 446L422 463L397 490L386 533L348 564L326 547L309 524L272 523L263 508Z"],
 ["Australia",463,505,145,132,"M402 537L410 510L430 490L428 458L455 465L480 446L501 461L515 445L531 477L522 513L499 526L463 550L423 562L395 559Z"],
 ["Africa",314,354,207,225,"M216 278L259 243L301 247L335 273L374 282L392 327L409 352L427 350L412 370L383 399L358 436L324 449L281 463L249 480L229 477L232 432L252 396L252 373L238 345L210 335L197 307Z"]
];
const names=pieces.map(p=>p[0]);
// Leave room for the evidence symbols on South America, India and Australia.
const labelPositions={2:[154,387],3:[488,356],5:[469,487]};
const order=[5,2,0,4,3,1];
const hints=[
 "Follow the rock belt east from North America.",
 "The other end of the northern rock belt belongs west of Eurasia.",
 "Match the fossil track across the Atlantic to Africa’s western edge.",
 "This smaller piece fits between Africa, Antarctica and Australia.",
 "This long landmass lies across the southern edge below Africa.",
 "Look for a glacial clue east of Antarctica."
];
function score(places){return places.reduce((n,p,i)=>n+(p===i?1:0),0)}
function place(places,p,slot){
 const next=places.slice(),old=next.indexOf(p);
 if(old>=0)next[old]=next[slot];
 next[slot]=p;
 return next;
}
H.pangaeaCore={score,place,names};
H.pangaea=function(host,saved){
 const $=id=>host.querySelector("#wed-"+id);
 const empty=()=>Array(6).fill(-1);
 let places=empty(),selected=-1,checked=false;
 if(Array.isArray(saved.places)&&saved.places.length===6&&saved.places.every(p=>Number.isInteger(p)&&p>=-1&&p<6)&&saved.places.every((p,i)=>p===-1||saved.places.indexOf(p)===i))places=saved.places;
 let overlays=[true,true,true];
 if(Array.isArray(saved.overlays)&&saved.overlays.length===3)overlays=saved.overlays.map(Boolean);
 checked=!!saved.checked;
 const clues=[
  ["Fossils","Mesosaurus fossils link Africa and South America. Match the dotted fossil bands."],
  ["Rocks","A mountain belt continues between North America and Eurasia. Follow the triangles."],
  ["Ice","Look for glacial traces on Africa, India and Australia. In the reconstruction they sit closer to the southern ice."]
 ];
 const features=[
  ["","",`<path d="M183 451Q197 432 227 426"/>`,"","","",`<path d="M232 426Q276 414 294 379"/>`],
  [`<path d="M240 94l10-16 10 16 9-15 12 15 12-14 12 14"/>`,`<path d="M146 161l11-17 8 8 11-20 10 10 11-16 11 13"/>`,"","","","", ""],
  ["","","",`<path d="M395 427l17-21m-7 23 16-19m-6 21 14-17"/>`,"",`<path d="M442 539l12-27m2 25 10-26m3 22 10-24"/>`,`<path d="M299 441l3-31m11 26 2-31m10 25 1-25"/>`]
 ];
 host.innerHTML=`<h3>Rebuild Pangaea</h3><p>Africa is fixed in place. Choose a landmass and tap a numbered outline, or drag it from the list. To swap pieces, select a placed landmass and choose another slot.</p>
 <div class="field-row" id="wed-pieces" role="group" aria-label="Landmasses">${order.map(i=>`<button type="button" draggable="true" data-piece="${i}">${names[i]}</button>`).join("")}</div>
 <div class="score" id="wed-selection" role="status"></div>
 <div id="wed-board" class="plot"></div>
 <div class="field-row" role="group" aria-label="Evidence layers">${clues.map(([name],i)=>`<button type="button" data-overlay="${i}">${name}</button>`).join("")}</div>
 <ul id="wed-clues"></ul>
 <div class="field-line"><button type="button" class="go" id="wed-test">Check the fit</button><button type="button" id="wed-undo">Undo</button><button type="button" id="wed-new">Start map over</button></div>
 <p class="guide" id="wed-fit" role="status"></p>
 <p class="field-caption">Schematic reconstruction about 250 million years ago. Symbols show evidence patterns, not exact dig sites. Compare the result with the booklet map.</p>
 <label for="wed-note">Which two clues helped you most? What could the shape alone leave uncertain?</label>
 <textarea id="wed-note" rows="2"></textarea>`;
 const history=[];
 function shape(p,i){
  const [name,x,y,w,h,d]=pieces[p],slot=pieces[i];
  const scale=i===p?1:Math.min(.8,slot[3]/w*.78,slot[4]/h*.78);
  const marks=features.map((a,j)=>overlays[j]&&a[p]?`<g class="feature" fill="none" stroke="${["var(--navy)","var(--ink)","var(--accent)"][j]}" stroke-width="${[9,5,5][j]}" stroke-linecap="round" ${j===0?'stroke-dasharray="1 14"':""}>${a[p]}</g>`:"").join("");
  return `<g pointer-events="none" transform="translate(${slot[1]} ${slot[2]}) scale(${scale}) translate(${-x} ${-y})"><path class="${p===6?"fit":"placed"}" d="${d}" stroke="var(--accent)" stroke-width="2"/>${marks}</g>`;
 }
 function draw(){
  const filled=places.filter(p=>p>=0).length;
  host.querySelectorAll("[data-piece]").forEach(b=>{
   const i=+b.dataset.piece,pos=places.indexOf(i);
   b.setAttribute("aria-pressed",i===selected);
   b.textContent=names[i]+(pos>=0?" · "+(pos+1):"");
  });
  host.querySelectorAll("[data-overlay]").forEach((b,i)=>b.setAttribute("aria-pressed",overlays[i]));
  $("clues").innerHTML=clues.map(([,fact],i)=>overlays[i]?`<li>${fact}</li>`:"").join("");
  $("selection").textContent=selected<0?filled+" of 6 pieces placed. Choose a landmass.":names[selected]+" selected. Choose a slot.";
  let html=`<svg viewBox="46 0 510 583" role="group" aria-label="Pangaea puzzle with six placement slots around Africa"><rect x="46" width="510" height="583" fill="var(--accent-soft)"/>`;
  html+=shape(6,6)+`<text x="311" y="337" text-anchor="middle">Africa</text><text x="311" y="360" class="small" text-anchor="middle">Fixed</text>`;
  places.forEach((p,i)=>{
   const [,cx,cy,,,d]=pieces[i];
   const text=p<0?"":names[p];
   const label=text.split(" "),wide=text.length>8;
   const [x,y]=p>=0&&labelPositions[i]||[cx,cy];
   html+=`<g role="button" tabindex="0" data-slot="${i}" aria-label="Slot ${i+1}, ${text||"empty"}">
    <path class="${p<0?"vacant":"fit"} ${selected>=0&&selected===p?"selected":""}" d="${d}" stroke="var(--muted)" stroke-width="2"/>
    ${p>=0?shape(p,i):""}
    ${i===3&&p>=0?'<line x1="469" y1="388" x2="432" y2="408" stroke="var(--ink)" stroke-width="2"/>':""}
    <text x="${x}" y="${y+(p<0?6:wide?-12:-5)}" text-anchor="middle">${i+1}${checked&&p===i?" ✓":""}</text>
    ${p<0?"":label.map((word,j)=>`<text class="small" text-anchor="middle" x="${x}" y="${y+(wide?7:15)+j*18}">${word}</text>`).join("")}</g>`;
  });
  $("board").innerHTML=html+"</svg>";
  $("undo").disabled=!history.length;
  const n=score(places),wrong=places.findIndex((p,i)=>p!==i&&p>=0);
  $("fit").textContent=!checked?"":n===6?"All six pieces fit. Turn each evidence layer off and back on. Which match is most convincing?":n+" of 6 fit. "+(wrong<0?"Place the remaining pieces.":names[places[wrong]]+" needs another look. "+hints[places[wrong]]);
 }
 function setPiece(p){selected=selected===p?-1:p;draw()}
 function use(slot){
  if(selected<0){if(places[slot]>=0)setPiece(places[slot]);else $("selection").textContent="Choose a landmass above before placing it.";return;}
  history.push(places);places=place(places,selected,slot);selected=-1;checked=false;draw();
 }
 host.querySelectorAll("[data-piece]").forEach(b=>{
  b.onclick=()=>setPiece(+b.dataset.piece);
  b.ondragstart=ev=>{ev.dataTransfer.setData("text/plain",b.dataset.piece);selected=+b.dataset.piece};
 });
 const board=$("board");
 board.onclick=e=>{const s=e.target.closest("[data-slot]");if(s)use(+s.dataset.slot)};
 board.onkeydown=e=>{
  const s=e.target.closest("[data-slot]");
  if(s&&["Enter"," "].includes(e.key)){e.preventDefault();const i=+s.dataset.slot;use(i);board.querySelector('[data-slot="'+i+'"]').focus({preventScroll:true})}
 };
 board.ondragover=e=>{if(e.target.closest("[data-slot]"))e.preventDefault()};
 board.ondrop=e=>{e.preventDefault();const s=e.target.closest("[data-slot]");if(s&&selected>=0)use(+s.dataset.slot)};
 host.querySelectorAll("[data-overlay]").forEach((b,i)=>b.onclick=()=>{overlays[i]=!overlays[i];draw()});
 $("test").onclick=()=>{checked=true;draw()};
 $("undo").onclick=()=>{if(history.length)places=history.pop();checked=false;selected=-1;draw()};
 $("new").onclick=()=>{history.push(places);places=empty();checked=false;selected=-1;draw()};
 draw();
 return {read:()=>({places,checked,overlays}),reset(){places=empty();selected=-1;checked=false;overlays.fill(true);history.length=0;draw()},report(){
  return ["Pangaea reconstruction",places.map((p,i)=>(i+1)+" · "+(names[p]||"Empty")).join("\n"),"Pieces matched: "+score(places)+" of 6","Clues used", $("note").value.trim()];
 }};
};
})();
