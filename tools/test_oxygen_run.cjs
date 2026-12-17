"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
global.window=global;
for(const file of ["science/data","science/oxygen-route","science/oxygen-world","social-studies/troy-render"])require("../"+file+".js");
const {stops,position,lesson,rate,peak,near,gates,recovery}=OxygenRoute;
assert.equal(stops.length,11);
assert.deepEqual([rate(0),peak,rate(peak),near,rate(near)],[72,8,142,13,76]);
assert.ok(recovery([0,8,13])&&!recovery([0,8,14]));
assert.deepEqual(stops.map(s=>s.items[s.answer]),["Red blood cell","Pulmonary vein","Left ventricle","Aorta","Blood to muscle","Glucose","Mitochondrion","Vena cava","Right ventricle","Pulmonary artery","Carbon dioxide"]);
assert.equal(stops.filter(s=>s.flight).length,3);
const scene=OxygenWorld.makeWorld();
for(const [i,s] of stops.entries()){
 assert.ok(lesson(s.lesson));
 assert.equal(s.items.length,3);
 for(const [k,h] of s.hints.entries())assert.equal(!h,k===s.answer);
 if(s.image){
  assert.ok(fs.existsSync(path.join(__dirname,"..","science","img",s.image)));
  assert.ok(lesson(["digestive.jpg","respiratory.jpg"].includes(s.image)?"systems":"circulatory").imgs.some(t=>t.src==="img/"+s.image));
 }
 if(s.flight){
  const rings=gates(i);
  for(const [j,r] of rings.entries()){
   const prev=rings[j-1]||{x:0,y:0,d:0},seconds=(r.d-prev.d)/7;
   assert.ok(Math.abs(r.x-prev.x)<seconds*3.2&&Math.abs(r.y-prev.y)<seconds*3.2);
  }
 }
 for(const [w,h] of [[480,320],[238,515]]){
  const tall=w<h,scale=Math.min(.865,.855*h/w),buf=new Uint8ClampedArray(w*h*4),engine=TroyRender(w,h,buf);
  const aims=s.items.map((label,k)=>{const [x,y]=position(k,tall);return {type:s.models?.[k]||"ring",x,y,r:tall?.9:1,d:(tall?7.46:10.9)*scale}});
  const geometry=scene({time:.2,beat:.6,kind:s.kind,travel:4.3,aims,flight:null});
  assert.ok(geometry.every(Number.isFinite));
  engine.paint({x:0,y:0,z:0,pitch:0,yaw:0,center:.43,scale,mist:0x491328},geometry,[]);
  assert.ok(new Set(new Uint32Array(buf.buffer)).size>300);
  for(const a of aims){
   const [x,y]=engine.project(a.x,a.y,-a.d);
   assert.ok(x>w*.11&&x<w*.89&&y>h*.16&&y<h*.67);
  }
 }
}
console.log("Oxygen Run · route, class evidence, graph, ring timing and 22 checkpoint views passed.");
