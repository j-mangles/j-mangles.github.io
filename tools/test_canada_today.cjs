/* Canada Today atlas (Grade 9): every lesson is complete, every place is real, and nothing meant for teachers is published. */
"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const dir=path.resolve(__dirname,"..","canada-today"),read=f=>fs.readFileSync(path.join(dir,f),"utf8");
const ctx={window:{}};vm.createContext(ctx);
for(const f of ["../canadian-history/map-data.js","unit-1.js","unit-2.js","unit-3.js","unit-4.js","images.js"]) vm.runInContext(read(f),ctx,{filename:f});
const {TodayUnits:units,TodayImages:images,CANADA_MAP:map}=ctx.window;
assert.deepEqual(Object.keys(map.objects).sort(),["countries","lakes","land","rivers","states"]);
assert.equal(units.map(u=>u.lessons.length).join(),"14,10,9,9","A lesson is missing");
const text=o=>JSON.stringify(o),slots=[0,0,0];let checks=0,longest=0;
for(const u of units){
  const ids=new Set(u.places.map(p=>p.id)),used=new Set();
  assert.equal(ids.size,u.places.length,u.id+" repeats a place id");
  for(const p of u.places){
    assert.ok(p.name&&p.text&&p.where,p.id+" is missing its text");
    assert.ok(["canada","europe","world",undefined].includes(p.map),p.id+" is on an unknown map");
    assert.ok(Math.abs(p.ll[0])<=180&&Math.abs(p.ll[1])<=90,p.id+" has bad coordinates");
  }
  u.lessons.forEach((l,i)=>{
    assert.ok(new RegExp("^"+u.n+"\\.\\d[a-z]?$").test(l.n)&&(!i||u.lessons[i-1].n<l.n),l.n+" is out of order");
    assert.ok(l.big&&l.notes.length>=4&&l.terms.length>=2&&l.work&&l.check.length>=2,l.n+" is incomplete");
    for(const id of l.places){assert.ok(ids.has(id),l.n+" points to a missing place: "+id);used.add(id);}
    for(const q of l.check){
      assert.ok(q.a[q.c]&&q.why&&new Set(q.a).size===q.a.length,l.n+" has a broken question");
      slots[q.c]++;checks++;if(q.a[q.c].length===Math.max(...q.a.map(a=>a.length)))longest++;
    }
    for(const [,url] of l.links||[]) assert.ok(/^https:\/\//.test(url)&&!/drive\.google|docs\.google/.test(url),l.n+" links somewhere it shouldn't");
  });
  for(const id of ids) assert.ok(used.has(id),id+" isn't used by any lesson");
  for(const t of u.timeline) assert.ok(t.p?ids.has(t.p):u.lessons.some(l=>l.n===t.l),"Timeline stop goes nowhere: "+t.t);
  for(const r of u.routes) for(const n of r.lessons) assert.ok(u.lessons.some(l=>l.n===n),r.label+" names a missing lesson");
  assert.ok(!/answer key|teacher note|modified test/i.test(text(u)),u.id+" has teacher material in it");
}
assert.ok(Math.min(...slots)>checks/4,"The right answer sits in the same spot too often: "+slots);
assert.ok(longest<checks/2,"The right answer is the longest one too often: "+longest+" of "+checks);
const pics=Object.entries(images).flatMap(([n,a])=>a.map(im=>[n,im]));
for(const [n,im] of pics){
  assert.ok(units.some(u=>u.lessons.some(l=>l.n===n)),"Picture for a missing lesson: "+n);
  assert.ok(fs.existsSync(path.join(dir,"img",im.file)),im.file+" is missing");
  assert.ok(im.alt&&im.cap&&im.credit&&/^https:\/\//.test(im.url),n+" picture needs alt text, a caption and a credit");
}
const html=read("index.html");
for(const [,src] of html.matchAll(/(?:src|href)="([^":]+?)(?:\?[^"]*)?"/g)) assert.ok(fs.existsSync(path.join(dir,src)),"Missing file: "+src);
for(const u of units)for(const l of u.lessons) assert.ok(images[l.n],l.n+" has no picture");
assert.ok(fs.readFileSync(path.join(dir,"..","index.html"),"utf8").includes('href="canada-today/"'),"The home page doesn't link to the atlas");
console.log(`PASS Canada Today: ${units.flatMap(u=>u.lessons).length} lessons, ${units.flatMap(u=>u.places).length} places, ${checks} questions, ${pics.length} pictures`);
