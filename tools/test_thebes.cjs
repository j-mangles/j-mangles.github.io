/* Exercise the same access rules, routes, state and geometry as the game. */
"use strict";
const assert=require("node:assert/strict");
global.window=global;
for(const name of ["troy-world","troy-render","thebes-world","thebes-walk","egypt-lessons"])require("../social-studies/"+name+".js");
const t=Thebes,p=t.fresh(),land=Troy.build(t);
assert.ok(t.valid(p)&&p.first&&!t.valid({...p,found:[2,2]})&&!t.valid({...p,role:3}));
assert.equal(t.stops.length,8);
assert.equal(t.worth([0,2]),7);
assert.notEqual(t.worth([0,1]),7);
for(const [i,s] of t.stops.entries()){
 assert.ok(EgyptLessons.some(l=>l.n===String(s.lesson)));
 assert.ok(t.answers(s,s.right.slice().reverse()));
 assert.ok(!t.answers(s,[])&&!t.answers(s,[0,1,2]));
 assert.ok(s.right.every(j=>s.options[j]));
 for(const a of [.46,1.42]){
  const cam=t.portrait(i,a);
  assert.ok([cam.x,cam.y,cam.z,cam.pitch,cam.yaw].every(Number.isFinite));
 }
}
const makeView=()=>{
 const {mesh}=Troy.build(t),pixels=new Uint8ClampedArray(344*220*4),cam=t.portrait(6,1.5);
 TroyRender(344,220,pixels).paint(cam,mesh,Troy.animate(p,cam,0,0,0,[],[]));
 assert.ok(new Set(new Uint32Array(pixels.buffer)).size>50);
 return pixels;
};
for(const x of [-7.5,-4.5,4.5,7.5]){
 for(const z of [-18.5,-15.5])assert.ok(Troy.route({x,z},t.sites[0]).length,"route out of column hall");
}
const painted=makeView();
t.ruins=true;assert.notDeepEqual(makeView(),painted);
assert.ok(t.height(-8)<t.height(-16)&&t.height(-16)<t.height(-24));
for(let r=0;r<3;r++){
 t.role=r;
 assert.equal(Troy.blocked(0,-15),r===0);
 assert.equal(Troy.blocked(0,-25),r!==2);
 assert.equal(t.destination(7,r),[8,9,7][r]);
 for(const i of [0,1,2,3,4,5,6,7]){
  const site=t.sites[t.destination(i,r)];
  assert.ok(Troy.route(t.fresh(),site).length,"Missing direct route to "+site.name);
 }
}
for(const i of [0,1,2,3,4,5,8,6,9,7,0]){
 t.role=i===7||i===0&&p.z<0?2:i===6||i===9?1:0;
 const way=Troy.route(p,t.sites[i]);
 assert.ok(way.length,"No route to "+i);
 for(const [x,z] of way){
  assert.ok(!Troy.blocked(x,z));
  [p.x,p.z]=[x,z];
 }
}
console.log("Eight Thebes stops, three roles, two eras and field routes passed.");
