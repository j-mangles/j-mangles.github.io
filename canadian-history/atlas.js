/* Canadian History atlas: three maps that share one set of lessons and places.
   Canada and Europe use a Lambert conformal conic projection. The world map is centred on Winnipeg. */
(function(){
"use strict";
const UNITS=window.CanadaUnits, IMAGES=window.CanadaImages||{};
const LESSONS=UNITS.flatMap(u=>u.lessons.map(l=>({u,l})));
UNITS.forEach(u=>u.places.forEach(p=>{p.unit=u;p.map=p.map||"canada";}));
const PLACES=UNITS.flatMap(u=>u.places);
const PLATES={
  canada:{name:"Canada",tol:250,box:[[-137,60],[-128,49],[-95,43],[-66,42.5],[-52,47],[-62,60],[-80,74],[-110,75],[-135,70]],
    make:()=>d3.geoConicConformal().parallels([49,77]).rotate([96,0])},
  europe:{name:"Europe",tol:170,box:[[-10,37],[-9,58],[14,62],[39,58],[36,40],[14,36]],
    make:()=>d3.geoConicConformal().parallels([42,60]).rotate([-12,0])},
  world:{name:"World",tol:900,box:null,make:()=>d3.geoAzimuthalEquidistant().rotate([97.1,-49.9]).clipAngle(150)}
};
const MAIN=new Set(["Winnipeg","Ottawa","Quebec","Montreal","Halifax","Vancouver"]);
const HOME=[-97.14,49.9];
const AREA={region:1,water:1,river:1};
const S={view:"all",plate:"canada",mode:"explore",sel:null,lesson:null,tab:"lessons",labels:true,borders:true,quiz:null,find:""};
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
Object.assign(S,store.get("canada-atlas-prefs",{}));

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const unit=()=>UNITS.find(u=>u.id===S.view);
const colour=u=>`var(--u${u.n})`;
const lessonBy=n=>LESSONS.find(x=>x.l.n===n);
const lessonPlaces=x=>x.l.places.map(id=>x.u.places.find(p=>p.id===id));
const done=()=>new Set(store.get("canada-atlas-done",[]));
const still=matchMedia("(prefers-reduced-motion:reduce)");

if(!window.d3||!window.topojson){
  $("#note").hidden=false; $("#note").textContent="The map didn't load. Check the internet connection and refresh. The lessons still work.";
}
const hasMap=!!(window.d3&&window.topojson);

/* ---------- map ---------- */
let svg,gGeo,gOver,projection,path,zoom,T,W=800,H=500,items=[];
const topo=hasMap&&Object.fromEntries(["land","lakes","states","countries","rivers"].map(k=>[k,topojson.feature(window.CANADA_MAP,window.CANADA_MAP.objects[k])]));

function drawPlate(){
  if(!hasMap) return;
  const r=$("#mapwrap").getBoundingClientRect(); W=Math.max(280,r.width); H=Math.max(240,r.height);
  svg.attr("viewBox",`0 0 ${W} ${H}`);
  const plate=PLATES[S.plate]; projection=plate.make();
  const pad=[[24,56],[W-24,H-24]];
  projection.fitExtent(pad,plate.box?{type:"MultiPoint",coordinates:plate.box}:{type:"Sphere"});
  const out=.8;
  projection.clipExtent([[-W*out,-H*out],[W*(1+out),H*(1+out)]]);
  path=d3.geoPath(projection);
  zoom.extent([[0,0],[W,H]]).translateExtent([[-W*out,-H*out],[W*(1+out),H*(1+out)]]);
  gGeo.selectAll("*").remove();
  const add=(cls,geo)=>gGeo.append("path").attr("class",cls).attr("d",path(geo));
  add("land",topo.land); add("coast",topo.land); add("rivers",topo.rivers); add("lake",topo.lakes);
  add("grat",d3.geoGraticule10()); add("borders",topo.states); add("borders",topo.countries);
  UNITS.forEach(u=>{
    (u.routes||[]).filter(x=>(x.map||"canada")===S.plate).forEach(x=>gGeo.append("path").datum({u,x}).attr("class","route").attr("d",path({type:"LineString",coordinates:x.line})));
    u.places.filter(p=>p.line&&p.map===S.plate).forEach(p=>gGeo.append("path").datum(p).attr("class","river").attr("d",path({type:"LineString",coordinates:p.line})));
  });
  drawPlaces();
}
const LAB={l:[-10,5,"end"],t:[0,-12,"middle"],b:[0,23,"middle"],r:[10,5,"start"]};
function glyph(p,r=6){
  if(AREA[p.kind]) return `<path d="M${-r},0C${-r/2},${-r} ${r/2},${r} ${r},0" fill="none" stroke="${p.kind==="region"?"currentColor":"var(--river)"}" stroke-width="2"/>`;
  return p.kind==="city"?`<circle class="mk" r="${r}" fill="${colour(p.unit)}"/>`:`<path class="mk" d="M0,${-r*1.25}L${r*1.25},0L0,${r*1.25}L${-r*1.25},0Z" fill="${colour(p.unit)}"/>`;
}
function drawPlaces(){
  gOver.selectAll("*").remove(); items=[];
  PLACES.filter(p=>p.map===S.plate).forEach(p=>{
    const area=AREA[p.kind], g=gOver.append("g").datum(p).attr("class","pl"+(area?" area":"")+(p.kind==="water"?" water":"")+(p.kind==="river"?" isriver":"")).attr("role","button").attr("aria-label",p.name);
    if(!area) g.html(`<circle class="hit-area" r="15"/>${glyph(p)}`);
    const [x,y,a]=area?[0,5,"middle"]:LAB[p.lab||"r"];
    const t=g.append("text").attr("x",x).attr("y",y).attr("text-anchor",a).text(p.name);
    if(p.rot) t.attr("transform",`rotate(${p.rot})`);
    g.on("click",e=>{ if(S.mode==="explore"){e.stopPropagation();select(p);} }).on("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&S.mode==="explore"){e.preventDefault();select(p);}});
    items.push({p,g,t,x,y,a,w:t.node().getComputedTextLength()});
  });
  UNITS.forEach(u=>(u.routes||[]).filter(r=>(r.map||"canada")===S.plate).forEach(r=>{
    const g=gOver.append("g").attr("class","rlab"), t=g.append("text").attr("text-anchor","middle").attr("y",-9).text(r.label);
    items.push({r,g,t,x:0,y:-9,a:"middle",w:t.node().getComputedTextLength(),ll:d3.geoInterpolate(r.line[Math.floor((r.line.length-1)/2)],r.line[Math.ceil((r.line.length-1)/2)])(.5)});
  }));
  if(S.plate==="world"){
    const g=gOver.append("g").attr("class","home"); g.append("circle").attr("r",5);
    const t=g.append("text").attr("x",9).attr("y",5).text("Winnipeg");
    items.push({home:true,ll:HOME,g,t,dot:true,x:9,y:5,a:"start",w:t.node().getComputedTextLength()});
  }
  gOver.append("g").attr("id","fx");
  refresh();
}
function xy(ll){const p=projection(ll); return p?T.apply(p):[-999,-999];}
/* Places that belong to what's being looked at get a full marker. In the overview, repeats of the same city show once. */
function shown(p){
  if(S.mode!=="explore") return false;
  if(S.view==="all") return PLACES.find(q=>q.map===p.map&&d3.geoDistance(q.ll,p.ll)<.002)===p;
  return p.unit.id===S.view;
}
function refresh(){
  document.documentElement.dataset.room=S.view;
  if(!hasMap) return;
  const focus=S.lesson&&S.lesson.l.places;
  items.forEach(it=>{
    if(it.home){ it.on=true; return; }
    if(it.r){ it.on=S.mode==="explore"&&!!S.lesson&&(it.r.lessons||[]).includes(S.lesson.l.n); it.g.attr("display",it.on?null:"none"); return; }
    const p=it.p; it.on=shown(p); it.focus=!focus||focus.includes(p.id);
    it.g.attr("display",it.on?null:"none").attr("tabindex",it.on?0:null).classed("dim",!it.focus);
    it.g.selectAll(".selring").remove();
    if(it.on&&S.sel===p&&!AREA[p.kind]) it.g.insert("circle",":first-child").attr("class","selring").attr("r",13);
  });
  gGeo.selectAll(".route").attr("display",d=>S.mode==="explore"&&d.u.id===S.view&&(!S.lesson||d.x.lessons.includes(S.lesson.l.n))?null:"none").classed("on",!!S.lesson);
  gGeo.selectAll(".river").attr("display",d=>S.sel===d?null:"none");
  gGeo.selectAll(".borders").attr("display",S.borders?null:"none");
  svg.classed("quiz",S.mode==="find");
  position();
}
/* Labels are placed one at a time, most important first, and any that would overlap is left off until you zoom in. */
function position(){
  const boxes=[[0,0,$("#plates").offsetWidth+20,56],[W-62,H-146,W,H]];
  const hit=b=>b[0]<0||b[2]>W||boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]);
  const live=items.filter(i=>i.on);
  live.forEach(it=>{it.at=xy(it.ll||it.p.ll); it.g.attr("transform",`translate(${it.at})`);
    if(it.home||it.p&&!AREA[it.p.kind]) it.dot=[it.at[0]-6,it.at[1]-6,it.at[0]+6,it.at[1]+6];});
  const rank=it=>it.r||it.home?1:it.p===S.sel?0:!it.focus?4:AREA[it.p.kind]?3:MAIN.has(it.p.name)?1:2;
  live.filter(i=>i.dot).forEach(i=>boxes.push(i.dot));
  live.sort((a,b)=>rank(a)-rank(b)).forEach(it=>{
    const want=S.labels&&(it.focus!==false||S.view==="all"), sel=it.p&&it.p===S.sel;
    const box=([dx,dy,a])=>{const x=it.at[0]+dx, y=it.at[1]+dy, x0=a==="end"?x-it.w:a==="middle"?x-it.w/2:x; return [x0-2,y-13,x0+it.w+2,y+4];};
    const spots=it.dot?[[it.x,it.y,it.a],...Object.values(LAB)]:[[it.x,it.y,it.a]];
    const spot=(want||sel)&&(spots.find(s=>!hit(box(s)))||(sel&&spots[0]));
    it.t.attr("display",spot?null:"none");
    if(spot){ boxes.push(box(spot)); it.t.attr("x",spot[0]).attr("y",spot[1]).attr("text-anchor",spot[2]); }
  });
  const fx=d3.select("#fx");
  fx.selectAll("[data-ll]").attr("transform",function(){return `translate(${xy(JSON.parse(this.dataset.ll))})`;});
  fx.selectAll("line").each(function(){const a=xy(JSON.parse(this.dataset.a)),b=xy(JSON.parse(this.dataset.b));d3.select(this).attr("x1",a[0]).attr("y1",a[1]).attr("x2",b[0]).attr("y2",b[1]);});
}
function go(t,ms=650){ svg.interrupt(); (ms&&!still.matches?svg.transition().duration(ms).ease(d3.easeCubicInOut):svg).call(zoom.transform,t); }
function fit(ms){
  if(!hasMap) return;
  const u=unit(); if(!u) return go(d3.zoomIdentity,ms);
  let ps=(S.lesson?lessonPlaces(S.lesson):u.places).filter(p=>p.map===S.plate);
  if(!ps.length||S.mode!=="explore") return go(d3.zoomIdentity,ms);
  const pts=ps.flatMap(p=>p.line||[p.ll]); if(S.plate==="world") pts.push(HOME);
  if(S.lesson) (u.routes||[]).forEach(r=>{if((r.map||"canada")===S.plate&&r.lessons.includes(S.lesson.l.n))pts.push(...r.line);});
  const q=pts.map(projection).filter(Boolean), x=d3.extent(q,d=>d[0]), y=d3.extent(q,d=>d[1]);
  const k=Math.max(1,Math.min(S.lesson?6:5,(W-190)/(x[1]-x[0]||1),(H-(S.plate==="world"?230:150))/(y[1]-y[0]||1)));
  go(d3.zoomIdentity.translate(W/2-k*(x[0]+x[1])/2,H/2+(S.plate==="world"?-26:14)-k*(y[0]+y[1])/2).scale(k),ms);
}
function setPlate(id,ms){
  if(S.plate!==id){ S.plate=id; if(hasMap){T=d3.zoomIdentity; svg.call(zoom.transform,T); drawPlate();} }
  renderPlates(); fit(ms);
}
/* The map with the most of what's being looked at on it. */
function bestPlate(ps){
  const n={}; ps.forEach(p=>n[p.map]=(n[p.map]||0)+1);
  return Object.keys(n).sort((a,b)=>n[b]-n[a])[0]||S.plate;
}

/* ---------- moving around ---------- */
function setView(id,tab){
  S.view=id; S.sel=null; S.lesson=null; S.mode="explore"; S.quiz=null; S.find=""; if(tab) S.tab=tab;
  clearFx(); renderAll(); setPlate("canada"); $("#panel").scrollTop=0;
}
function select(p){
  const move=S.view!==p.unit.id;
  if(S.lesson&&!S.lesson.l.places.includes(p.id)) S.lesson=null;
  S.view=p.unit.id; S.sel=p; S.mode="explore"; S.quiz=null; clearFx();
  if(S.plate!==p.map||move) setPlate(p.map,0);
  renderAll(); $("#panel").scrollTop=0;
  if(hasMap){const k=Math.max(T.k,p.map==="world"?1.6:3), c=projection(p.ll); go(d3.zoomIdentity.translate(W/2-k*c[0],H/2-k*c[1]).scale(k));}
}
function showLesson(x){
  S.view=x.u.id; S.lesson=x; S.sel=null; S.mode="explore"; S.quiz=null; clearFx();
  renderAll(); setPlate(bestPlate(lessonPlaces(x))); $("#panel").scrollTop=0;
  if(innerWidth<=860) $("#mapwrap").scrollIntoView({block:"start"});
}
function renderAll(){ renderTabs(); renderControls(); renderPlates(); refresh(); renderPanel(); renderTimeline(); renderBanner(); }

function renderTabs(){
  $("#tabs").innerHTML=[{id:"all",t:"All units"},...UNITS.map(u=>({id:u.id,t:u.n+". "+u.name}))].map(t=>`<button class="tab" data-id="${t.id}" aria-current="${S.view===t.id}">${esc(t.t)}</button>`).join("");
  $("#tabs").querySelectorAll("button").forEach(b=>b.onclick=()=>setView(b.dataset.id));
}
function renderControls(){
  document.querySelectorAll("#modes button").forEach(b=>b.setAttribute("aria-pressed",S.mode===b.dataset.mode));
  $("#t-labels").setAttribute("aria-pressed",S.labels); $("#t-borders").setAttribute("aria-pressed",S.borders);
}
function renderPlates(){
  const u=unit(), has=id=>!u||u.places.some(p=>p.map===id);
  $("#plates").innerHTML=Object.entries(PLATES).filter(([id])=>has(id)).map(([id,p])=>`<button data-id="${id}" aria-pressed="${S.plate===id}">${p.name}</button>`).join("");
  $("#plates").querySelectorAll("button").forEach(b=>b.onclick=()=>{setPlate(b.dataset.id); if(S.mode!=="explore") startQuiz();});
  const n=$("#note"); if(hasMap){ n.hidden=S.plate!=="world"; n.textContent="This map is centred on Winnipeg, so distance and direction from home are true. Places far away look stretched."; }
}

/* ---------- reading panel ---------- */
const icon=p=>`<svg class="g" width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true">${glyph(p,5)}</svg>`;
const placeRow=p=>`<li><button data-p="${p.unit.id}/${p.id}">${icon(p)}<span class="nm">${esc(p.name)}</span><span class="st">${p.map==="canada"?"":PLATES[p.map].name+" map"}</span></button></li>`;
const lessonRow=(x,ok)=>`<li><button data-l="${x.l.n}"><span class="n">${x.l.n}</span><span class="nm">${esc(x.l.title)}</span><span class="st ok">${ok.has(x.l.n)?"Done ✓":""}</span></button></li>`;
function wire(root){
  root.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{const [u,id]=b.dataset.p.split("/"); if(!$("#sheet").hidden) closeSheet(); select(PLACES.find(p=>p.unit.id===u&&p.id===id));});
  root.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>openLesson(b.dataset.l));
  root.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>setView(b.dataset.u));
}
function renderPanel(){
  const P=$("#panel"), u=unit(), ok=done();
  if(S.quiz) return renderQuizPanel();
  if(S.sel){
    const p=S.sel, used=p.unit.lessons.filter(l=>l.places.includes(p.id));
    P.innerHTML=`<button class="back" id="back">${S.lesson?`Back to lesson ${S.lesson.l.n} on the map`:`All of ${esc(p.unit.name)}`}</button>
      <h2>${esc(p.name)}</h2><p class="meta">${[p.date,p.where,p.map!=="canada"&&hasMap&&`About ${(Math.round(km(HOME,p.ll)/100)*100).toLocaleString("en-CA")} km from Winnipeg`].filter(Boolean).map(esc).join("<br>")}</p><p>${esc(p.text)}</p>
      <h3>Lessons</h3><ul class="rows">${used.map(l=>lessonRow({l},ok)).join("")}</ul>`;
    $("#back").onclick=()=>{S.sel=null; renderAll(); fit();};
  }else if(S.lesson){
    const x=S.lesson, rs=(x.u.routes||[]).filter(r=>r.lessons.includes(x.l.n)), ps=lessonPlaces(x);
    P.innerHTML=`<button class="back" id="back">All of ${esc(x.u.name)}</button><h2>${esc(x.l.title)}</h2><p class="meta">Lesson ${x.l.n} on the map</p>
      <p>${esc(x.l.big)}</p><div class="btnrow"><button class="btn" data-l="${x.l.n}">Open the lesson</button></div>
      <h3>Places</h3><ul class="rows">${ps.map(placeRow).join("")}</ul>
      ${rs.length?`<p class="fine">Dashed line: ${rs.map(r=>esc(r.label)+(r.map&&r.map!==S.plate?` (${PLATES[r.map].name} map)`:"")).join("; ")}.</p>`:""}`;
    $("#back").onclick=()=>{S.lesson=null; renderAll(); fit();};
  }else if(u){
    const by=k=>u.places.filter(p=>p.map===k);
    P.innerHTML=`<h2>${esc(u.name)}</h2><p class="meta">${esc(u.span)}</p><p>${esc(u.intro)}</p>
      <div class="ptabs" role="tablist"><button role="tab" data-t="lessons" aria-selected="${S.tab==="lessons"}">Lessons</button><button role="tab" data-t="places" aria-selected="${S.tab==="places"}">Places</button></div>
      ${S.tab==="lessons"?`<ul class="rows">${u.lessons.map(l=>lessonRow({l},ok)).join("")}</ul><div class="btnrow"><button class="btn ghost" id="review">Review this unit</button></div>`
      :Object.keys(PLATES).filter(k=>by(k).length).map(k=>`${k==="canada"?"":`<h3>On the ${PLATES[k].name} map</h3>`}<ul class="rows">${by(k).map(placeRow).join("").replace(/ map<\/span>/g,"</span>")}</ul>`).join("")}`;
    P.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{S.tab=b.dataset.t; renderPanel();});
    const r=$("#review"); if(r) r.onclick=()=>openReview(u);
  }else{
    P.innerHTML=`<h2>Canada, one place at a time</h2><p>Every lesson in the course is on this map. Pick a unit, search for something, or click a spot to see what happened there.</p>
      <label class="search">Find a lesson or place<input id="find" type="search" value="${esc(S.find)}" autocomplete="off"></label><div id="results"></div>`;
    const draw=()=>{
      const q=S.find.trim().toLowerCase(), R=$("#results");
      if(!q) R.innerHTML=`<ul class="rows units">${UNITS.map(x=>`<li><button data-u="${x.id}"><span class="n" style="background:${colour(x)}">${x.n}</span><span class="nm">${esc(x.name)}<span class="sub">${esc(x.span)}</span></span><span class="st">${x.lessons.length} lessons</span></button></li>`).join("")}</ul>`;
      else{
        const ls=LESSONS.filter(({l})=>[l.n,l.title,l.big,...l.notes,...l.terms.flat()].join(" ").toLowerCase().includes(q)), ps=PLACES.filter(p=>(p.name+" "+p.where+" "+p.text).toLowerCase().includes(q));
        R.innerHTML=(ls.length?`<h3>Lessons</h3><ul class="rows">${ls.map(x=>lessonRow(x,ok)).join("")}</ul>`:"")+(ps.length?`<h3>Places</h3><ul class="rows">${ps.map(placeRow).join("")}</ul>`:"")||`<p>Nothing matches "${esc(S.find)}". Try a shorter word.</p>`;
      }
      wire(R);
    };
    $("#find").oninput=e=>{S.find=e.target.value; draw();}; draw();
  }
  wire(P);
}
function renderTimeline(){
  const u=unit(), T=$("#timeline");
  T.innerHTML=`<div class="tl">${u?u.timeline.map((e,i)=>`<button class="stop${S.sel&&e.p===S.sel.id?" on":""}" data-i="${i}"><span class="d">${esc(e.d)}</span><span class="dot"></span><span class="t">${esc(e.t)}</span></button>`).join("")
    :UNITS.map(x=>`<button class="stop" style="width:210px" data-u="${x.id}"><span class="d">${esc(x.span)}</span><span class="dot"></span><span class="t">${esc(x.name)}</span></button>`).join("")}</div>`;
  T.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const e=u.timeline[+b.dataset.i]; e.p?select(u.places.find(p=>p.id===e.p)):openLesson(e.l);});
  wire(T);
  const on=T.querySelector(".on"); if(on) T.scrollLeft=on.offsetLeft-T.clientWidth/2+75;
}

/* ---------- lesson pages ---------- */
let answers={}, lastFocus=null;
function openSheet(){ const s=$("#sheet"); if(s.hidden) lastFocus=document.activeElement; s.hidden=false; s.scrollTop=0; $(".app>.top").inert=$(".app>.main").inert=true; $("#sheet-x").onclick=closeSheet; $("#sheet-x").focus({preventScroll:true}); }
function closeSheet(){ $("#sheet").hidden=true; $(".app>.top").inert=$(".app>.main").inert=false; history.replaceState(null,"",S.view==="all"?location.pathname:"#"+S.view); renderPanel(); if(lastFocus&&lastFocus.isConnected) lastFocus.focus(); else $("#panel").querySelector("button,input")?.focus({preventScroll:true}); }
function openLesson(n){
  const x=lessonBy(n); if(!x) return;
  answers={}; if(S.view!==x.u.id){ setView(x.u.id,"lessons"); }
  renderLesson(x); openSheet(); history.replaceState(null,"","#"+n);
}
function renderLesson(x){
  const {u,l}=x, i=LESSONS.findIndex(y=>y.l===l), prev=LESSONS[i-1], next=LESSONS[i+1], pics=IMAGES[l.n]||[], ps=lessonPlaces(x);
  $("#sheetcard").innerHTML=`<button class="sheet-close" id="sheet-x" aria-label="Close lesson">&times;</button>
    <h2 id="sheet-title">${esc(l.title)}</h2><p class="meta" style="margin:0">Lesson ${l.n} · ${esc(u.name)}</p>
    <p class="big">${esc(l.big)}</p>
    ${pics.map(im=>`<figure class="pic"><img src="img/${im.file}" alt="${esc(im.alt)}" width="${im.w}" height="${im.h}"><figcaption>${esc(im.cap)} <a href="${im.url}">${esc(im.credit)}</a></figcaption></figure>`).join("")}
    <h3>${l.n==="3.6"?"What to do":"What we covered"}</h3><ul class="notes">${l.notes.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>
    ${ps.length?`<h3>On the map</h3><div class="chips">${ps.map(p=>`<button class="chip" data-p="${u.id}/${p.id}">${icon(p)}${esc(p.name)}</button>`).join("")}</div><div class="btnrow"><button class="btn" id="tomap">See this lesson on the map</button></div>`:""}
    <h3>Key terms</h3><dl class="terms">${l.terms.map(t=>`<dt>${esc(t[0])}</dt><dd>${esc(t[1])}</dd>`).join("")}</dl>
    <h3>Your work</h3><p style="margin:0">${esc(l.work)}</p>
    ${l.links?`<h3>Watch and read</h3><ul class="links">${l.links.map(k=>`<li><a href="${k[1]}" target="_blank" rel="noopener">${esc(k[0])}</a></li>`).join("")}</ul>`:""}
    <h3>Check yourself</h3><div id="checks"></div>
    <div class="sheet-nav">${prev?`<button class="btn ghost" data-l="${prev.l.n}">Back to ${prev.l.n}</button>`:"<span></span>"}${next?`<button class="btn" data-l="${next.l.n}">Next: ${next.l.n} ${esc(next.l.title)}</button>`:""}</div>`;
  const m=$("#tomap"); if(m) m.onclick=()=>{closeSheet(); showLesson(x);};
  wire($("#sheetcard")); renderChecks(l);
}
function renderChecks(l){
  const n=Object.keys(answers).length, right=l.check.filter((q,i)=>answers[i]===q.c).length, C=$("#checks");
  C.innerHTML=l.check.map((q,i)=>{const a=answers[i]; return `<div class="q"><div class="qt">${esc(q.q)}</div><div class="opts">${q.a.map((o,k)=>`<button class="opt${a===undefined?"":k===q.c?" right":k===a?" wrong":""}" data-q="${i}" data-o="${k}" ${a===undefined?"":"disabled"}>${esc(o)}</button>`).join("")}</div>${a===undefined?"":`<p class="why" role="status">${a===q.c?"Right.":"Not quite."} ${esc(q.why)}</p>`}</div>`;}).join("")
    +(n===l.check.length?`<div class="qscore">${right} out of ${n}. ${right===n?"You've got this one.":"Look at the notes again, then have another go."} <button class="btn ghost" id="retry">Try again</button></div>`:"");
  C.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    answers[b.dataset.q]=+b.dataset.o;
    if(l.check.every((q,i)=>answers[i]===q.c)) store.set("canada-atlas-done",[...done().add(l.n)]);
    renderChecks(l);
    const nx=C.querySelector(`.opt[data-q="${+b.dataset.q+1}"]:not(:disabled)`)||$("#retry"); if(nx) nx.focus({preventScroll:true});
  });
  const r=$("#retry"); if(r) r.onclick=()=>{answers={}; renderChecks(l); C.querySelector(".opt").focus();};
}
function openReview(u){
  $("#sheetcard").innerHTML=`<button class="sheet-close" id="sheet-x" aria-label="Close review">&times;</button><h2 id="sheet-title">Review: ${esc(u.name)}</h2><p class="meta">Big ideas, flashcards and practice questions from the whole unit</p><div id="rv"></div>`;
  UnitReview.render($("#rv"),{name:u.name,lessons:u.lessons,onLesson:l=>openLesson(l.n)});
  openSheet();
}
$("#sheet").addEventListener("click",e=>{if(e.target.id==="sheet") closeSheet();});

/* ---------- Find it / Name it ---------- */
const shuffle=a=>d3.shuffle(a.slice());
function clearFx(){ if(hasMap) d3.select("#fx").selectAll("*").remove(); }
function startQuiz(){
  const u=unit(), seen=new Set();
  const pool=(u?u.places:PLACES).filter(p=>p.map===S.plate&&!seen.has(p.name)&&seen.add(p.name));
  if(pool.length<4&&S.plate!=="canada") return setPlate("canada"),startQuiz();
  S.quiz={list:shuffle(pool).slice(0,10),i:0,score:0}; S.sel=S.lesson=null; clearFx(); renderAll(); fit(); pulse();
}
function km(a,b){return d3.geoDistance(a,b)*6371;}
function dist(p,ll){
  if(!p.line) return km(p.ll,ll);
  return d3.min(d3.pairs(p.line).flatMap(([a,b])=>d3.range(0,1.01,.1).map(t=>km(d3.geoInterpolate(a,b)(t),ll))));
}
function pulse(){ if(S.mode==="name"&&S.quiz&&!S.quiz.end&&!S.quiz.shown){ clearFx(); d3.select("#fx").append("g").attr("data-ll",JSON.stringify(S.quiz.list[S.quiz.i].ll)).append("circle").attr("class","pulse").attr("r",8); position(); } }
function truth(p){
  const g=d3.select("#fx").append("g").attr("class","fb-true").attr("data-ll",JSON.stringify(p.ll));
  if(!AREA[p.kind]) g.append("circle").attr("r",7);
  g.append("text").attr("text-anchor","middle").attr("y",-14).text(p.name); position();
}
function next(){ const q=S.quiz; clearFx(); q.last=null; q.shown=false; if(++q.i>=q.list.length) q.end=true; renderBanner(); renderPanel(); pulse(); }
function renderBanner(){
  const B=$("#banner"), q=S.quiz; B.hidden=!q; if(!q) return;
  const n=q.list.length, t=q.list[q.i], more=q.i+1<n?"Next":"See score", count=`<span>${q.i+1} of ${n}</span>`;
  B.innerHTML=q.end?`<span class="target">${q.score} out of ${n}</span><button class="btn" data-b="again">Play again</button><button class="btn ghost" data-b="stop">Done</button>`
    :S.mode==="find"?(q.last?`<span class="target">${q.last.ok?"Got it":"Not quite"}</span><span>${Math.round(q.last.d)} km away from ${esc(t.name)}</span><button class="btn" data-b="next">${more}</button>`:`<span>Click where it is:</span><span class="target">${esc(t.name)}</span>${count}`)
    :q.shown?`<span class="target">${esc(t.name)}</span><button class="btn" data-b="yes">Got it</button><button class="btn ghost" data-b="next">Missed it</button>`:`<span class="target">What's here?</span>${count}<button class="btn" data-b="show">Show me</button>`;
  B.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>({again:startQuiz,stop:()=>setView(S.view),next,yes:()=>{q.score++;next();},show:()=>{q.shown=true;clearFx();truth(t);renderBanner();}})[b.dataset.b]());
}
function renderQuizPanel(){
  const q=S.quiz, find=S.mode==="find", P=$("#panel");
  P.innerHTML=`<h2>${q.end?"Round over":find?"Find it on the map":"Name that place"}</h2><p class="meta">${esc(unit()?unit().name:"All units")}</p>${q.end?`<div class="score">${q.score} / ${q.list.length}</div>`:""}
    <p>${find?`A place name comes up and you click where you think it is. Anything within about ${PLATES[S.plate].tol} km counts. Labels are off.`:"A spot lights up on the map. Say what's there, then check. It works well with teams or whiteboards."}</p>
    <p>You can zoom and drag the map the whole time.</p><div class="btnrow"><button class="btn ghost" id="quit">Back to exploring</button></div>`;
  $("#quit").onclick=()=>setView(S.view);
}
function mapClick(e){
  const q=S.quiz; if(S.mode!=="find"||!q||q.last||q.end) return;
  const ll=projection.invert(T.invert(d3.pointer(e,svg.node()))); if(!ll||isNaN(ll[0])) return;
  const t=q.list[q.i], d=dist(t,ll), ok=d<=PLATES[S.plate].tol*(AREA[t.kind]?2.4:1);
  q.last={d,ok}; if(ok) q.score++;
  const fx=d3.select("#fx");
  if(!ok) fx.append("line").attr("class","fb-line").attr("data-a",JSON.stringify(ll)).attr("data-b",JSON.stringify(t.ll));
  fx.append("g").attr("data-ll",JSON.stringify(ll)).append("path").attr("class","fb-x"+(ok?" ok":"")).attr("d","M-7,-7L7,7M7,-7L-7,7");
  truth(t); renderBanner();
}

/* ---------- start ---------- */
document.querySelectorAll("#modes button").forEach(b=>b.onclick=()=>{ if(b.dataset.mode==="explore") return setView(S.view); if(!hasMap) return; S.mode=b.dataset.mode; startQuiz(); });
const pref=k=>()=>{S[k]=!S[k]; store.set("canada-atlas-prefs",{labels:S.labels,borders:S.borders}); renderControls(); refresh();};
$("#t-labels").onclick=pref("labels"); $("#t-borders").onclick=pref("borders");
document.addEventListener("keydown",e=>{ if(e.key!=="Escape") return; if(!$("#sheet").hidden) closeSheet(); else if(S.sel||S.lesson){S.sel=S.lesson=null; renderAll(); fit();} });
if(hasMap){
  svg=d3.select("#map"); gGeo=svg.append("g"); gOver=svg.append("g"); T=d3.zoomIdentity;
  zoom=d3.zoom().scaleExtent([1,40]).clickDistance(5).on("zoom",e=>{T=e.transform; gGeo.attr("transform",T); position();});
  svg.call(zoom).on("click",mapClick);
  $("#z-in").onclick=()=>svg.transition().duration(250).call(zoom.scaleBy,1.7);
  $("#z-out").onclick=()=>svg.transition().duration(250).call(zoom.scaleBy,1/1.7);
  $("#z-fit").onclick=()=>fit();
  drawPlate();
  let t; addEventListener("resize",()=>{clearTimeout(t); t=setTimeout(()=>{const r=$("#mapwrap").getBoundingClientRect(); if(Math.abs(r.width-W)<2&&Math.abs(r.height-H)<90) return; drawPlate(); fit(0);},150);});
  if(document.fonts) document.fonts.ready.then(()=>{items.forEach(i=>i.w=i.t.attr("display",null).node().getComputedTextLength()||i.w); position();});
}
function route(){ const h=decodeURIComponent(location.hash.slice(1)); if(lessonBy(h)) openLesson(h); else if(UNITS.some(u=>u.id===h)) setView(h); }
renderAll(); route(); addEventListener("hashchange",route);
})();
