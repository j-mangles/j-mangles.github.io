(function(g){"use strict";
const science=g.HUB.units.flatMap(u=>u.lessons.flatMap(l=>(l.check||[]).map((q,i)=>({id:"sci-"+u.id+"-"+l.id+"-"+(i+1),subject:"sci",unit:u.id,unitName:u.name,lesson:l.id,lessonName:l.title,href:"../science/#"+u.id+"/"+l.id,q:q.q,a:q.a,c:q.c,why:q.why}))));
const bank=[...science,...g.SocialAssessmentBank].filter(q=>typeof q.q==="string"&&Array.isArray(q.a)&&q.a.length>=2&&Number.isInteger(q.c)&&q.c>=0&&q.c<q.a.length&&q.a.every(a=>typeof a==="string"));
const unitKey=q=>q.subject+"/"+q.unit,lessonKey=q=>unitKey(q)+"/"+q.lesson,uniqueKey=q=>q.q.trim().toLowerCase().replace(/\s+/g," ");
function rng(seed){let h=2166136261;for(const c of String(seed)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return ()=>{h=(h+0x6D2B79F5)|0;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296;};}
function shuffled(a,r){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function unique(pool){const seen=new Set();return pool.filter(q=>{const k=uniqueKey(q);if(seen.has(k))return false;seen.add(k);return true;});}
function arrange(q,randomize,r){const order=randomize?shuffled(q.a.map((_,i)=>i),r):q.a.map((_,i)=>i);return {...q,a:order.map(i=>q.a[i]),c:order.indexOf(q.c)};}
function build(pool,config){const r=rng(config.seed),all=unique(shuffled(pool,r)),n=Math.min(all.length,Math.max(0,Math.floor(config.count))),selected=[];
if(config.mode==="balanced"){const groups=new Map();for(const q of all){const key=lessonKey(q);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q);}const lists=shuffled([...groups.values()],r);let round=0;while(selected.length<n){for(const l of lists){if(l[round]&&selected.length<n)selected.push(l[round]);}round++;}}
else selected.push(...all.slice(0,n));
if(config.group)selected.sort((a,b)=>a.subject.localeCompare(b.subject)||a.unitName.localeCompare(b.unitName));return selected.map(q=>arrange(q,config.shuffle,r));}
const letter=i=>String.fromCharCode(65+i);
function plain(title,seed,items){return [title,"Version: "+seed,"Name: ________________________   Date: __________________","Circle one answer for each question. "+items.length+" marks.","",...items.flatMap((q,i)=>[(i+1)+". "+q.q,...q.a.map((a,j)=>"   "+letter(j)+". "+a),""]),"--- TEACHER ANSWER KEY ---",...items.map((q,i)=>(i+1)+". "+letter(q.c)+" — "+q.a[q.c]+" | "+q.why+" ["+q.unitName+" / "+q.lessonName+"]")].join("\n");}
g.AssessmentBuilderCore={bank,build,arrange,rng,unique,unitKey,lessonKey,plain};
if(!g.document)return;
const $=id=>document.getElementById(id),esc=v=>String(v??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let units=new Set([unitKey(bank.find(q=>q.subject==="sci"&&q.unit==="cells"))]),excluded=new Set(),items=[],activePool=[],activeConfig=null,activeTitle="",replacementCounter=0;
const visible=()=>bank.filter(q=>$("subject").value==="all"||q.subject===$("subject").value);
const pool=()=>visible().filter(q=>units.has(unitKey(q))&&!excluded.has(lessonKey(q)));
function unitGroups(){const map=new Map();for(const q of visible()){const k=unitKey(q);if(!map.has(k))map.set(k,{key:k,name:q.unitName,subject:q.subject,count:0});map.get(k).count++;}return [...map.values()];}
function renderSelect(){const us=unitGroups();$("units").innerHTML=us.map(u=>'<label class="check"><input type="checkbox" data-unit="'+esc(u.key)+'" '+(units.has(u.key)?"checked":"")+'><span>'+esc(u.name)+' <small>('+u.count+')</small></span></label>').join("");
const ls=new Map();for(const q of visible().filter(q=>units.has(unitKey(q)))){const k=lessonKey(q);if(!ls.has(k))ls.set(k,{key:k,name:q.lessonName,unit:q.unitName,count:0});ls.get(k).count++;}
$("lessons").innerHTML=[...ls.values()].map(l=>'<label class="check"><input type="checkbox" data-lesson="'+esc(l.key)+'" '+(!excluded.has(l.key)?"checked":"")+'><span>'+esc(l.name)+' <small>('+l.count+')</small><br><small>'+esc(l.unit)+'</small></span></label>').join("")||"<p>Select at least one unit.</p>";availability();}
function availability(){const n=unique(pool()).length;$("available").textContent=n+" distinct questions available from "+new Set(pool().map(lessonKey)).size+" lessons.";$("generate").disabled=!n;$("new-version").disabled=!n;}
$("subject").onchange=()=>{units=new Set();excluded.clear();const us=unitGroups();if(us.length)units.add(us[0].key);$("title").value=$("subject").value==="ss"?"Social Studies 8 · Review":$("subject").value==="sci"?"Science 8 · Unit review":"Grade 8 · Mixed review";renderSelect();};
$("units").onchange=e=>{const k=e.target.dataset.unit;if(!k)return;if(e.target.checked)units.add(k);else units.delete(k);renderSelect();};
$("lessons").onchange=e=>{const k=e.target.dataset.lesson;if(!k)return;if(e.target.checked)excluded.delete(k);else excluded.add(k);availability();};
$("all-units").onclick=()=>{units=new Set(unitGroups().map(u=>u.key));excluded.clear();renderSelect();};$("clear-units").onclick=()=>{units.clear();excluded.clear();renderSelect();};
function renderSheet(){
 $("screen-actions").hidden=$("preview").hidden=$("answer").hidden=false;
 $("num").textContent=items.length;$("version").textContent=activeConfig.seed;$("sheet-title").textContent=activeTitle;$("student-version").textContent="Version: "+activeConfig.seed;$("key-title").textContent=activeTitle+" · Teacher answer key";$("key-version").textContent="Version: "+activeConfig.seed+" · "+items.length+" marks";$("marks").textContent=items.length+" marks.";
 $("questions").innerHTML=items.map((q,i)=>'<article class="question"><h3>'+(i+1)+'. '+esc(q.q)+'</h3><ol class="options">'+q.a.map((a,j)=>'<li>'+letter(j)+'. '+esc(a)+'</li>').join("")+'</ol><div class="source">'+esc(q.unitName)+' · <a href="'+esc(q.href)+'">'+esc(q.lessonName)+'</a></div><div class="controls"><button class="secondary" data-act="up" data-i="'+i+'" '+(i===0?"disabled":"")+'>Move up</button><button class="secondary" data-act="down" data-i="'+i+'" '+(i===items.length-1?"disabled":"")+'>Move down</button><button class="secondary" data-act="replace" data-i="'+i+'">Replace</button><button class="secondary" data-act="remove" data-i="'+i+'" '+(items.length===1?"disabled":"")+'>Remove</button></div></article>').join("");
 $("key").innerHTML=items.map((q,i)=>'<div class="key"><strong>'+(i+1)+'. '+letter(q.c)+' — '+esc(q.a[q.c])+'</strong><div>'+esc(q.why)+'</div><div class="source">'+esc(q.unitName)+' / '+esc(q.lessonName)+'</div></div>').join("");
}
function generate(newSeed){const current=pool(),count=Math.min(60,Math.max(1,Math.floor(Number($("count").value)||1))),seed=newSeed||$("seed").value.trim()||Date.now().toString(36);$("count").value=count;$("seed").value=seed;activeConfig={count,seed,mode:$("mode").value,shuffle:$("shuffle").checked,group:$("group").checked};activeTitle=$("title").value.trim()||"Grade 8 · Review";activePool=current.slice();replacementCounter=0;items=build(activePool,activeConfig);if(!items.length)return;$("notice").textContent=items.length<count?"Only "+items.length+" distinct questions match the selected lessons.":"Generated "+items.length+" questions. Review before printing.";renderSheet();}
$("generate").onclick=()=>generate();$("new-version").onclick=()=>generate(Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,6));
$("questions").onclick=e=>{const b=e.target.closest("[data-act]");if(!b)return;const i=Number(b.dataset.i),action=b.dataset.act;if(!items[i])return;
if(action==="up"&&i>0)[items[i-1],items[i]]=[items[i],items[i-1]];
else if(action==="down"&&i<items.length-1)[items[i+1],items[i]]=[items[i],items[i+1]];
else if(action==="remove"&&items.length>1)items.splice(i,1);
else if(action==="replace"){const used=new Set(items.map(uniqueKey)),candidate=activePool.filter(q=>!used.has(uniqueKey(q))),same=candidate.filter(q=>lessonKey(q)===lessonKey(items[i])),options=same.length?same:candidate;if(!options.length){$("notice").textContent="No unused questions remain in the selected lessons.";return;}const r=rng(activeConfig.seed+"-replacement-"+(++replacementCounter));items[i]=arrange(shuffled(options,r)[0],activeConfig.shuffle,r);}
renderSheet();const next=$("questions").querySelector('[data-i="'+Math.min(i,items.length-1)+'"][data-act="'+action+'"]');if(next&&!next.disabled)next.focus();};
function print(kind){document.body.dataset.print=kind;window.print();}
$("print-student").onclick=()=>print("student");$("print-key").onclick=()=>print("key");window.addEventListener("afterprint",()=>delete document.body.dataset.print);
$("download").onclick=()=>{const url=URL.createObjectURL(new Blob([plain(activeTitle,activeConfig.seed,items)],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=url;a.download="grade8-review-"+activeConfig.seed.replace(/[^a-zA-Z0-9_-]/g,"-")+".txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);};
renderSelect();
})(window);
