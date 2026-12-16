/* Check the data behind the five Grade 8 investigations without a browser. */
"use strict";
const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path"),assert=require("node:assert/strict");
const read=file=>fs.readFileSync(path.join(__dirname,"..",file),"utf8");
const H={lessonTools:{}},ctx={window:{HUB:H}};
const index=read("science/index.html");
for(const file of ["field-notes","epicentre","pangaea","ray-challenges","earthquake-lab","refraction-ray-lab","continental-drift-evidence"]){
 assert.ok(index.includes('src="'+file+'.js'));
 vm.runInNewContext(read("science/"+file+".js"),ctx,{filename:file});
}
const {cases,reading,evaluate}=H.stationCore;
for(const c of cases){
 const exact=[],partial=[];
 c.stations.forEach((_,n)=>assert.ok(Number.isInteger(reading(c,n))));
 for(let x=0;x<=10;x++)for(let y=0;y<=8;y++){
  const delta=evaluate(c,[x,y]);
  if(!delta[0]&&!delta[1])partial.push([x,y]);
  if(delta.every(n=>n===0))exact.push([x,y]);
 }
 assert.equal(partial.length,2);
 assert.deepEqual(exact,[Array.from(c.target)]);
}
const p=H.pangaeaCore;
let slots=Array(6).fill(-1);
for(let i=0;i<6;i++)slots=p.place(slots,i,i);
assert.equal(p.score(slots),6);
assert.deepEqual(p.place(slots,0,3),[3,1,2,0,4,5]);
assert.equal(p.score(slots),6,"Undo must retain the previous arrangement");
const ray=H.refractionCore.trace;
assert.ok(ray("air","glass",60).refracted<ray("air","water",60).refracted);
assert.equal(ray("water","air",60).totalInternalReflection,true);
assert.equal(ray("water","air",30).totalInternalReflection,false);
assert.ok(Math.abs(ray("air","glass",55).refracted-33.1)<.1);
for(const id of ["greece-assembly","rome-republic-power-map"]){
 const html=read("social-studies/"+id+".html");
 const js=html.split("<script>")[1].split("</script>")[0];
 new vm.Script(js,{filename:id});
 if(id==="greece-assembly"){
  const model={};
  vm.runInNewContext(js.slice(0,js.indexOf("(function assembly()"))+";this.cases=cases",model);
  for(const c of model.cases){
   const raw=c.groups.map(g=>g.v);
   const a=model.voteCore(c,raw,"historical"),b=model.voteCore(c,raw,"expanded");
   assert.equal(a.cast,9);assert.ok(b.cast>a.cast);assert.equal(b.cast,b.total);
  }
 }
}
console.log("Field activities passed: triangulation geometry, reconstruction swaps, optical targets, Assembly and Republic.");
