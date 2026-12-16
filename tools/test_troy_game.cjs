/* Exercise each route, the camera, collision boundaries and the 3D rasterizer. */
const assert=require("node:assert/strict");
require("../social-studies/troy-world.js");
require("../social-studies/troy-render.js");
const {sites,seals,route,build,blocked,camera,animate}=Troy;
const level=build();
const spawn={x:0,z:15,yaw:0};
assert.equal(blocked(0,3),false);
assert.equal(blocked(4,3),true);
assert.equal(blocked(20,0),true);
assert.equal(camera(spawn,true,.1).show,false);
assert.equal(camera(spawn,false,.16).show,true);
// Walking close to the two eastern trees must leave a usable route back.
const edgeStarts=[{x:18.02,z:15.81},{x:18.06,z:-9.92},{x:-6.25,z:12}];
for(const start of [spawn,...sites,...edgeStarts])for(const site of [...sites,...seals.map(([x,z])=>({x,z}))]){
 const path=route(start,site);
 assert.ok(path.length,"Route needed to "+site.name);
 const [a,b]=path.at(-1);
 assert.ok(Math.hypot(a-site.x,b-site.z)<1.7);
 for(const [x,z] of path)assert.ok(!blocked(x,z));
}
for(const [w,h] of [[320,190],[150,300]]){
 const pixels=new Uint8ClampedArray(w*h*4);
 const render=TroyRender(w,h,pixels);
 const pictures=[];
 for(const first of [false,true]){
  const cam=camera(spawn,first,.16);
  render.paint(cam,level.mesh,animate(spawn,cam,1,1,0,[],[]));
  const rgb=new Uint32Array(pixels.buffer);
  assert.ok(new Set(rgb).size>100);
  pictures.push(rgb.slice());
  const [x,,d]=render.project(0,1,3);
  assert.equal(x,w/2);assert.ok(d>0);
 }
 assert.notDeepEqual(pictures[0],pictures[1]);
}
console.log("Troy routes, views and collisions passed.");
