(function(g){
"use strict";
const M=g.Model3D,meta={"pantheon":{"title":"Inside the Pantheon","subtitle":"Dome, light and Roman construction","lesson":"rome-l9","assignment":"social-rome-pantheon","intro":"Compare the portico with the circular rotunda. Rotate the building, open a section through the dome and inspect the coffers and oculus.","note":"The reconstruction simplifies proportions, materials and internal supports. The dome has five schematic rings of 28 coffers, matching the historic count. It is not a structural simulation.","source":[["Italia.it: Pantheon","https://www.italia.it/en/lazio/rome/pantheon"]],"prompts":["Describe the relationship between the portico and rotunda.","Explain how the dome, coffers and oculus relate to the interior.","Identify a limitation of this reconstruction and evidence needed to test it."]},"baths":{"title":"Inside a Roman bathhouse","subtitle":"Public life and the hypocaust","lesson":"rome-l9","assignment":"social-rome-baths","intro":"Explore three rooms and remove their floors to reveal the hypocaust. Change the fictional furnace setting and compare heating across the rooms.","note":"Room layout and heating indexes are invented. Roman baths varied considerably; the model is not a thermal or construction design.","source":[["English Heritage: Baths and bathing in Roman Britain","https://www.english-heritage.org.uk/learn/story-of-england/romans/roman-bathing/"]],"prompts":["Compare the cold, warm and hot rooms.","Explain how the furnace, raised floor and air spaces worked together; cite two recorded settings.","Explain one benefit of bathing facilities and one limitation of the model."]},"housing":{"title":"Two homes, two lives","subtitle":"Roman domus and insula","lesson":"rome-l9","assignment":"social-rome-housing","intro":"Compare a relatively wealthy courtyard town house with a multi-storey apartment building. Remove roofs and peel away upper floors to see different uses of space.","note":"The two buildings are schematic examples, not exact excavated houses. Roman housing varied by place, time and wealth; a domus is an urban house, not necessarily a rural villa.","source":[["Pompeii archaeological park: Roman housing","https://pompeiisites.org/en/pompeii-map/analysis/roman-housing/"],["Smarthistory: Roman domestic architecture — insula","https://smarthistory.org/roman-domestic-architecture-insula/"]],"prompts":["Compare the layouts and explain what the atrium and impluvium do.","Compare access to shops, stairs and shared space in the insula with the domus.","Explain how wealth could shape daily life without assuming all residents had the same experience."]},"theatre":{"title":"Inside a Greek theatre","subtitle":"Performance, sightlines and geometry","lesson":"greece-l8","assignment":"social-greece-theatre","intro":"Explore the seating, circular orchestra and stage building. Choose a seat and compare an idealized straight-line distance and sound-level change.","note":"Inspired by Epidaurus, not an exact reconstruction. The sound model uses distance-only spreading in an unobstructed space, not actual theatre acoustics; reflections, wind, crowds and frequency are omitted.","source":[["Argolis culture: Ancient Theatre of Epidaurus","https://www.argolisculture.gr/en/list-of-monuments/ancient-theatre-of-epidavros/"],["UNESCO: Ancient Greek theatres","https://whc.unesco.org/en/tentativelists/5869/"]],"prompts":["Name the orchestra, seating and skene and explain their functions.","Compare two recorded seat distances and sound-level differences.","Explain why geometry and a simple distance calculation cannot fully explain actual theatre acoustics."]}},TAU=2*Math.PI;
const tones={ground:"#d8cbb3",stone:"#d4c2a5",dark:"#9b8467",roof:"#a66e4a",water:"#5c9fb6",warm:"#dc9b55",hot:"#b86543",green:"#859b72",floor:"#e1d2b7",coffer:"#a99172",gold:"#b69656",brick:"#b27e60"};
const part=(id,btn,say)=>({id,btn,name:btn,say});
const B=(...args)=>M.box(...args);
function ring(r0,r1,a,b,y0,y1,tone,id){
 const p=(r,t,y)=>[r*Math.cos(t),y,r*Math.sin(t)],a0=[p(r0,a,y0),p(r1,a,y0),p(r1,b,y0),p(r0,b,y0)],a1=[p(r0,a,y1),p(r1,a,y1),p(r1,b,y1),p(r0,b,y1)];
 return M.solid([{p:a0,tone},{p:a1,tone},...a0.map((v,i)=>({p:[v,a0[(i+1)%4],a1[(i+1)%4],a1[i]],tone}))],id);
}
function paint(groups,st,o){return M.paint(groups,st,{W:o.W,H:o.H,top:12,bottom:12,s:13*o.k,sel:st.sel,tones}).html;}
const pantheonParts=[part("portico","Portico","The columned entrance and triangular pediment contrast with the circular rotunda behind."),part("rotunda","Rotunda","Massive circular masonry walls support the dome. Niches and relieving structures are simplified here."),part("dome","Concrete dome","The ancient dome spans a huge circular hall. Its materials and thickness vary; this is not a load calculation."),part("coffer","Coffers","Five rings of 28 recessed panels articulate the inner dome and reduce material compared with a solid surface of the same depth. The darker panels in this model mark the coffers symbolically, rather than carving their full recesses."),part("oculus","Oculus","The open circular aperture admits daylight and rain. No glass covers it.")];
function pantheon(st,o){
 const base=[B(-37,37,-1.5,0,-32,50,"ground"),B(-24,24,0,.8,-24,48,"floor")],objs=[],n=28,vis=a=>!st.cut||Math.sin(a)<0||Math.cos(a)<0;
 for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n,m=(a+b)/2;if(!vis(m))continue;if(Math.sin(m)>.90)continue;objs.push(ring(20,23,a,b,.8,22,"stone","rotunda"));}
 // door lies at the south (+z) end, opening to the columned porch.
 for(const z of [28,37])for(const x of [-15,-5,5,15])objs.push(M.column(x,z,.8,.8,14,"stone","portico"));
 for(const x of [-17.5,-12.5,-7.5,-2.5,2.5,7.5,12.5,17.5])objs.push(M.column(x,44,.85,.8,14,"stone","portico"),B(x-1,x+1,14,14.65,43,45,"stone","portico"));
 if(!st.cut){objs.push(B(-19,19,14.65,16.3,25,46,"stone","portico"));const a=[-19,16.3,46],b=[19,16.3,46],c=[0,21,46],d=[-19,16.3,25],e=[19,16.3,25],f=[0,21,25];objs.push(M.solid([{p:[a,b,c],tone:"stone"},{p:[d,f,e],tone:"stone"},{p:[a,d,e,b],tone:"dark"},{p:[a,c,f,d],tone:"roof"},{p:[b,e,f,c],tone:"roof"}],"portico"));}
 // spherical shell around an open circular oculus, five coffer rings on interior.
 const bands=5,thetaMax=Math.acos(4.2/20),point=(r,a,t)=>[r*Math.cos(t)*Math.cos(a),22+r*Math.sin(t),r*Math.cos(t)*Math.sin(a)];
 function shell(a,b,t,u){
 const p=[point(20,a,t),point(20,b,t),point(20,b,u),point(20,a,u)],q=[point(21.6,a,t),point(21.6,b,t),point(21.6,b,u),point(21.6,a,u)];
 return M.solid([{p,tone:"floor"},{p:q,tone:"roof"},...p.map((v,i)=>({p:[v,p[(i+1)%4],q[(i+1)%4],q[i]],tone:"stone"}))],"dome");
 }
 if(st.dome)for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n;if(!vis((a+b)/2))continue;for(let j=0;j<bands;j++){const t=j*thetaMax/bands,u=(j+1)*thetaMax/bands;objs.push(shell(a,b,t,u));const ap=a+(b-a)*.15,bp=b-(b-a)*.15,tp=t+(u-t)*.16,up=u-(u-t)*.16;const p=[point(19.92,ap,tp),point(19.92,bp,tp),point(19.92,bp,up),point(19.92,ap,up)],q=p.map(v=>[v[0]*.99,22+(v[1]-22)*.99,v[2]*.99]);objs.push(M.solid([{p,tone:"coffer"},{p:q,tone:"coffer"},...p.map((v,k)=>({p:[v,p[(k+1)%4],q[(k+1)%4],q[k]],tone:"coffer"}))],"coffer"));}}
 if(st.dome)for(let i=0;i<n;i++){const a=i*TAU/n,b=(i+1)*TAU/n;if(vis((a+b)/2))objs.push(ring(4.2,4.7,a,b,41.55,42.2,"gold","oculus"));}
 return paint([base,objs],st,o);
}
const bathParts=[part("cold","Frigidarium","Unheated bathing room, commonly with a cold plunge pool."),part("warm","Tepidarium","Warm room in the bathing sequence; some baths used heated floors."),part("hot","Caldarium","Hot room and bathing area, often nearer the furnace."),part("pilae","Pilae","Small masonry stacks hold up a suspended floor and leave space for heated gases."),part("furnace","Furnace","Fuel heated gases that circulated below floors and sometimes through wall flues; workers maintained the fire."),part("flue","Wall flues","Channels in some heated walls helped transfer heat and vent gases.")];
function baths(st,o){
 const base=[B(-42,42,-1,0,-19,19,"ground")],objs=[];
 for(const [x,id] of [[-26,"cold"],[0,"warm"],[26,"hot"]]){
 const heated=id!=="cold",bottom=heated?4.2:.6,h=st.cut?4:10;
 if(heated){for(let xx=x-9;xx<=x+9;xx+=6)for(let z=-9;z<=9;z+=6)objs.push(B(xx-.7,xx+.7,.1,4,-.7+z,.7+z,"brick","pilae"));}
 if(!heated||st.floor){objs.push(B(x-12,x+12,bottom,bottom+.7,-13,13,"floor",id),B(x-8,x+8,bottom+.7,bottom+1.7,4,10,id==="cold"?"water":id==="warm"?"warm":"hot",id));}
 if(!st.cut){objs.push(B(x-12,x+12,bottom,bottom+h,-13,-12,"stone",id));for(const side of [-1,1])objs.push(B(x+side*12-.45,x+side*12+.45,bottom,bottom+h,-12,-3,"stone",id));}
 if(heated)for(let z=-9;z<=9;z+=6)objs.push(B(x+11.1,x+11.65,4.2,9,z-.5,z+.5,"brick","flue"));
 }
 objs.push(B(38,42,.3,3,-3,3,"brick","furnace"),B(38.5,41.5,.4,1.9,-2.2,2.2,"hot","furnace"));
 return paint([base,objs],st,o);
}
const houseParts=[part("atrium","Atrium","Central reception area in many Roman town houses; its roof opening admitted light and rain."),part("pool","Impluvium","Shallow basin collected rain falling through the compluvium roof opening."),part("garden","Peristyle garden","A courtyard with surrounding columns in some wealthier homes; room sizes and layouts varied."),part("rooms","Domestic rooms","Sleeping, dining and service rooms surrounded interior spaces. Such houses also depended on household labour."),part("shops","Street shops","Ground-floor shops and workshops could occupy apartment blocks; some had rear rooms or mezzanines."),part("apartments","Apartments","Upper floors contained dwellings of varying sizes and quality. Many upper storeys are poorly preserved."),part("stairs","Stairs","Upper-floor residents reached homes by stairways; access and amenities varied by building and wealth.")];
function housing(st,o){
 const base=[B(-53,53,-1.5,0,-29,29,"ground")],objs=[];
 // domus on left: open atrium and garden, partitions cut for comparison.
 const H=st.cut?2.4:6.5;
 objs.push(B(-49,-3,0,.5,-23,23,"floor","rooms"),B(-49,-48,.5,H,-23,23,"stone","rooms"),B(-4,-3,.5,H,-23,23,"stone","rooms"),B(-48,-4,.5,H,-23,-22,"stone","rooms"));
 for(const x of [-43,-35,-15,-7])objs.push(B(x,x+.45,.5,H,-22,-10,"stone","rooms"),B(x,x+.45,.5,H,10,22,"stone","rooms"));
 objs.push(B(-48,-34,.5,.8,-9,9,"floor","atrium"),B(-45,-37,.8,1.2,-4,4,"water","pool"),B(-29,-9,.5,.8,-10,10,"green","garden"));
 for(const x of [-30,-23,-16,-9])for(const z of [-11,11])objs.push(M.column(x,z,.4,.8,5.5,"stone","garden"));
 if(st.roof){for(const [x0,x1,z0,z1] of [[-49,-3,-23,-11],[-49,-3,11,23],[-49,-46,-11,11],[-36,-31,-11,11]])objs.push(B(x0,x1,6.5,7,z0,z1,"roof","rooms"));}
 // insula: separate storeys, cutaway exposes rooms and stairs.
 const count=st.upper?3:1;
 for(let k=0;k<count;k++){const y=k*7.1,id=k===0?"shops":"apartments";objs.push(B(4,46,y,y+.6,-20,20,"floor",id));objs.push(B(4,46,y+.6,y+6.7,-20,-19,"brick",id));if(!st.cut){objs.push(B(4,5,y+.6,y+6.7,-19,20,"brick",id),B(45,46,y+.6,y+6.7,-19,20,"brick",id));}
 for(const x of [15,26,37])objs.push(B(x,x+.5,y+.6,y+(st.cut?2.6:6.7),-19,20,"stone",id));
 for(let j=0;j<10;j++)objs.push(B(38,43,y+.6+j*.6,y+1.2+j*.6,-17+j*1.6,-15.4+j*1.6,"dark","stairs"));}
 if(st.roof)objs.push(B(4,46,count*7.1-.4,count*7.1+.3,-20,20,"roof","apartments"));
 return paint([base,objs],st,o);
}
const theatreParts=[part("orchestra","Orchestra","Circular performance area associated with the chorus, music and dance."),part("seats","Theatron","Tiered auditorium on a slope; geometry helps provide sightlines to the performing area."),part("passages","Access passages","Passages and radial aisles help people move between seating and performance spaces."),part("skene","Skene","Stage building behind the performance area; its form changed over time.")];
function theatre(st,o){
 const base=[B(-43,43,-1,0,-43,20,"ground")],objs=[];
 for(let i=0;i<28;i++)objs.push(ring(.05,10,i*TAU/28,(i+1)*TAU/28,0,.5,"floor","orchestra"));
 for(let tier=0;tier<12;tier++){const r=12+tier*2.25,y=.8+tier*(st.steep?1.4:.85);for(let i=0;i<20;i++){const a=Math.PI+i*Math.PI/20,b=Math.PI+(i+1)*Math.PI/20;objs.push(ring(r,r+2.25,a,b,.2,y,i%5===0?"dark":"stone",i%5===0?"passages":"seats"));}}
 objs.push(B(-17,17,.2,1.2,12,18,"floor","skene"),B(-17,17,1.2,7,17,18,"stone","skene"));for(const x of [-12,0,12])objs.push(M.column(x,15,.6,1.2,7,"stone","skene"));
 return paint([base,objs],st,o);
}
function bathCalc(level){if(![1,2,3].includes(level))throw Error("invalid heat");return {cold:0,warm:level*12,hot:level*22,fuel:level*3};}
function theatreCalc(row,steep){if(![1,6,12].includes(row))throw Error("invalid row");const distance=Math.hypot(12+(row-.5)*2.25,.8+(row-1)*(steep?1.4:.85));return {distance:+distance.toFixed(1),loss:+(20*Math.log10(distance/10)).toFixed(1)};}
const models={pantheon:{parts:pantheonParts,scene:pantheon,toggles:[{key:"cut",label:"Cutaway"},{key:"dome",label:"Dome visible"}],state:{cut:true,dome:true}},baths:{parts:bathParts,scene:baths,toggles:[{key:"cut",label:"Low walls"},{key:"floor",label:"Floors visible"}],state:{cut:true,floor:false}},housing:{parts:houseParts,scene:housing,toggles:[{key:"cut",label:"Cutaway"},{key:"roof",label:"Roofs visible"},{key:"upper",label:"Upper floors visible"}],state:{cut:true,roof:false,upper:true}},theatre:{parts:theatreParts,scene:theatre,toggles:[],state:{steep:false}}};
g.ClassicalArchitecture={models,bathCalc,theatreCalc,meta};
if(!g.document||!document.getElementById("model"))return;
const $=id=>document.getElementById(id),esc=M.esc,key=Object.hasOwn(models,location.hash.slice(1))?location.hash.slice(1):"pantheon",d=meta[key],model=models[key];
$("title").textContent=d.title;$("subtitle").textContent=d.subtitle;$("intro").textContent=d.intro;$("note").textContent=d.note;document.title=d.title+" · Social Studies 8";$("back").href="./#"+d.lesson;$("assignment").href="../computer-class/#"+d.assignment;
$("tabs").innerHTML=Object.entries(meta).map(([k,v])=>'<a href="#'+k+'" '+(key===k?'aria-current="page"':'')+'>'+esc(v.title)+'</a>').join("");
$("sources").innerHTML=d.source.map(([t,u])=>'<p><a href="'+u+'">'+esc(t)+'</a></p>').join("");
$("questions").innerHTML=d.prompts.map((p,i)=>'<label>'+esc(p)+'<textarea id="answer'+i+'" maxlength="2500"></textarea></label>').join("");
let records=[],storage="classical-architecture-"+key+"-v1";
try{const old=JSON.parse(localStorage.getItem(storage)||"{}");d.prompts.forEach((p,i)=>$("answer"+i).value=String(old.answers?.[i]||"").slice(0,2500));records=(old.records||[]).filter(x=>typeof x==="string").slice(0,12);}catch(e){}
function save(){try{localStorage.setItem(storage,JSON.stringify({answers:d.prompts.map((_,i)=>$("answer"+i).value),records}));}catch(e){}}
function mount(){M.mount($("model"),{...model,state:{...model.state,yaw:M.deg(-27),pitch:M.deg(32),sel:null},yawMax:M.deg(180),pitchMax:M.deg(75),aria:"Rotatable architectural model with selectable features",intro:"Select a feature or rotate the model."});}
mount();
if(key==="baths"||key==="theatre"){
 $("experiment").hidden=false;$("experiment").innerHTML=key==="baths"?'<h2>02 / Heating comparison</h2><p>Invented heat indexes, not temperatures. Compare at least two furnace settings.</p><label>Furnace setting <select id="setting"><option value="1">Low</option><option value="2">Medium</option><option value="3">High</option></select></label><div id="metrics"></div><button id="record">Record setting</button><ol id="records"></ol>':'<h2>02 / Seat distance and sound</h2><p>Distance-only estimate relative to 10 m. A higher loss means a lower sound level in this idealized model, not a measured value at Epidaurus.</p><label>Seat row <select id="setting"><option value="1">Front</option><option value="6">Middle</option><option value="12">Back</option></select></label><label>Slope <select id="slope"><option value="flat">Gentler</option><option value="steep">Steeper</option></select></label><div id="metrics"></div><button id="record">Record comparison</button><ol id="records"></ol>';
 function trial(){const n=+$("setting").value;if(key==="baths"){const r=bathCalc(n);return "Setting "+n+" | cold "+r.cold+" | warm "+r.warm+" | hot "+r.hot+" | fuel index "+r.fuel;}const steep=$("slope").value==="steep",r=theatreCalc(n,steep);return "Row "+n+" | "+(steep?"steeper":"gentler")+" | distance "+r.distance+" m | level reduction "+r.loss+" dB";}
 function show(){ $("metrics").textContent=trial();$("records").innerHTML=records.map((r,i)=>'<li>'+esc(r)+' <button class="secondary" data-i="'+i+'">Remove</button></li>').join("");}
 $("setting").onchange=show;if(key==="theatre")$("slope").onchange=()=>{model.state.steep=$("slope").value==="steep";mount();show();};
 $("record").onclick=()=>{const r=trial();if(!records.includes(r)&&records.length<12){records.push(r);save();show();}};
 $("records").onclick=e=>{if(e.target.dataset.i!=null){records.splice(+e.target.dataset.i,1);save();show();}};show();
}
d.prompts.forEach((_,i)=>$("answer"+i).oninput=save);
$("download").onclick=()=>{if(d.prompts.some((_,i)=>$("answer"+i).value.trim().split(/\s+/).filter(Boolean).length<8)||((key==="baths"||key==="theatre")&&records.length<2)){$("status").textContent="Write at least eight words per observation and record two different trials where applicable.";return;}const report=[d.title+" — schematic classroom model",d.note,...records,...d.prompts.map((p,i)=>p+"\n"+$("answer"+i).value.trim())].join("\n\n"),u=URL.createObjectURL(new Blob([report],{type:"text/plain;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download=key+"-observations.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);$("status").textContent="Report downloaded.";};
$("clear").onclick=()=>{if(!confirm("Clear observations and trials for this studio?"))return;d.prompts.forEach((_,i)=>$("answer"+i).value="");records=[];save();location.reload();};window.addEventListener("hashchange",()=>location.reload());
})(window);
