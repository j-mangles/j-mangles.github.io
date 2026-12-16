/* Run all stops independently of browser rendering and atlas release settings. */
"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
global.window=global;
for(const file of ["troy-world","aegean-world","greece-lessons","aegean-lessons","aegean-people","aegean-review","troy-render"])require("../social-studies/"+file+".js");
const town=AegeanTown,level=Troy.build(town),p=town.fresh();
assert.equal(AegeanLessons.length,12);assert.equal(GreeceLessons.length,13);assert.ok(p.first);
assert.ok(town.valid(p)&&!town.valid({...p,carry:[2]}));
assert.equal(AegeanSpeakers.length,town.sites.length);
assert.equal(new Set(AegeanSpeakers.flat()).size,AegeanPeople.length);
assert.equal(AegeanPeople.length,18);
for(const [i,group] of AegeanSpeakers.entries()){
 if(i!==12)assert.ok(group.length);
 for(const id of group){
  const cam=town.portrait(id,.46);
  assert.ok(Number.isFinite(cam.x)&&Number.isFinite(cam.z));
  assert.ok(Math.hypot(cam.x-town.sites[i].x,cam.z-town.sites[i].z)<5);
  assert.equal(AegeanPeople[id].length,7);
 }
}
for(const lesson of AegeanLessons){
 assert.equal(lesson.steps.length,2);
 assert.ok(lesson.recap.length>80);
 assert.ok(fs.existsSync(path.join(__dirname,"..","social-studies",lesson.link.split("#")[0])));
 for(const s of lesson.steps){
  const right=s.pick||s.order||(s.poll?[0]:[s.number]);
  assert.ok(town.correct(s,right)&&!town.correct(s,[]));
  if(s.order)assert.ok(!town.correct(s,right.slice().reverse()));
  if(s.poll)assert.ok(town.correct(s,[1]));
  if(s.options)assert.ok(right.every(v=>s.options[v]));
 }
}
const start={...p};
for(const i of [0,13,1,2,3,4,14,5,6,7,15,8,9,10,11,12]){
 const dest=town.sites[i];
 for(const from of [p,start]){
  const way=Troy.route(from,dest);
  assert.ok(way.length,"route to "+dest.name);
  for(const [x,z] of way)assert.ok(!Troy.blocked(x,z),"blocked towards "+dest.name);
  if(from===p)[p.x,p.z]=way.at(-1);
 }
}
const data=new Uint8ClampedArray(340*200*4),render=TroyRender(340,200,data);
const cam=Troy.camera(start,true,-.064);
render.paint(cam,level.mesh,Troy.animate(start,cam,0,0,0,[],[]));
assert.ok(new Set(new Uint32Array(data.buffer)).size>150);
const original=data.slice();start.found=AegeanLessons.map((_,i)=>i);
render.paint(cam,level.mesh,Troy.animate(start,cam,0,0,0,start.found,[]));
assert.notDeepEqual(original,data);
console.log("Aegean lesson tasks, local resources, routes, and mosaic checked.");
