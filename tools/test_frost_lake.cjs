"use strict";
const fs=require("node:fs"),assert=require("node:assert/strict"),path=require("node:path");
global.window=global;
for(const f of ["social-studies/troy-world","social-studies/troy-render","science/frost-model","science/frost-world","science/data"])require("../"+f+".js");
const lake=FrostLake,{fresh,valid,hull,samples,liquids,drops}=lake,level=Troy.build(lake),p=fresh();
assert.ok(valid(p)&&p.first&&!valid({...p,found:[4]})&&!valid({...p,trials:[[7,1]]}));
assert.equal(HUB.units.find(u=>u.id==="matter").status,"soon");
for(const s of samples){
 assert.equal(s.end-s.start,s.v);
 assert.ok(Math.abs(s.mass/s.v-s.rho)<.001);
 assert.ok(s.end<=75&&s.start>=25);
}
assert.ok(liquids.every((l,i)=>i===0||l.rho<liquids[i-1].rho));
assert.deepEqual(drops.map(d=>d.level),[5,4,1,0]);
assert.equal(hull(0,0).rho,1.8);
assert.ok(hull(0,0).sunk);
for(const w of [3,4,5,6])for(const h of [2,2.5,3]){
 const s=hull(w,h);
 assert.equal(s.mass,36);
 assert.equal(s.v,6*w*h);
 assert.ok(hull(w,h,s.capacity+1).sunk);
 if(s.v>36)assert.ok(!hull(w,h,s.capacity).sunk);
}
assert.equal(hull(5,2).capacity,4);
assert.equal(hull(4,2).capacity,2);
assert.equal(hull(6,3).capacity,14);
assert.deepEqual(lake.best({...p,trials:[[4,2],[6,3],[5,2.5]]}),[6,3]);
for(let i of [0,1,2,3,4,0,3,1,4]){
 const dest=lake.sites[i];
 for(const src of [fresh(),p]){
  const way=Troy.route(src,dest);
  assert.ok(way.length,dest.name);
  for(const [x,z] of way)assert.ok(!Troy.blocked(x,z));
  if(src===p)[p.x,p.z]=way.at(-1);
 }
}
// The guide must be able to leave both ends of the piers and the console.
for(const [x,z] of [[-12,6],[12,6],[-12,-6],[12,-6],[0,-13.5]]){
 assert.ok(!Troy.blocked(x,z)&&Troy.route({x,z},lake.sites[4]).length);
}
assert.ok(Troy.blocked(6,-11)&&Troy.blocked(0,-16));
let k=0;
for(const [i,mode] of [[0,"dye"],[0,"balloon"],[1,"measure"],[2,"layers"],[2,"boat"],[3,"press"],[3,"freeze"],[4,"sail"]]){
 for(const [w,h] of [[384,270],[193,414]]){
  const pixels=new Uint8ClampedArray(w*h*4),cam=lake.portrait(i,w/h);
  Object.assign(lake.view,{mode,hot:true,spread:3,part:2,phase:2,drop:2,poured:5,width:5,load:4,height:2,press:1,temp:2,sailing:i===4,ship:[5,2]});
  const scene=Troy.animate(p,cam,1,0,2,[],[]);
  assert.ok(scene.every(Number.isFinite));
  TroyRender(w,h,pixels).paint(lake.portrait(i,w/h),level.mesh,scene);
  assert.ok(new Set(new Uint32Array(pixels.buffer)).size>40);
  k++;
 }
}
for(const f of ["zoom.js","labs.html"])assert.ok(fs.readFileSync(path.join(__dirname,"../science",f),"utf8").includes("matter-density-fluids-lab.html"));
console.log("Frost Lake routes, samples, liquid layers, twelve hulls and "+k+" close-up views passed.");
