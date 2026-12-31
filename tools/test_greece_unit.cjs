"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const root=path.resolve(__dirname,".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");
const c={window:{}};vm.runInNewContext(read("social-studies/greece-lessons.js"),c);
vm.runInNewContext(read("social-studies/greece-atlas.js"),c);
const l=c.window.GreeceLessons,g=c.window.GreeceAtlas;
assert.equal(l.length,13,"Greece should follow U3L01–U3L13");
assert.equal(g.places.length,29,"Expected a geographic unit map");
assert.ok(g.timeline.length>=20);
assert.deepEqual(Array.from(l,x=>x.id),Array.from({length:13},(_,i)=>"l"+(i+1)));
const ids=new Set(Array.from(g.places,x=>x.id)),total=l.reduce((s,x)=>s+x.check.length,0);
assert.ok(total>=30);
for(const lesson of l){
 assert.equal(lesson.released,true,lesson.id);
 assert.ok(lesson.big&&lesson.notes.length>=5&&lesson.terms.length>=3&&lesson.work&&lesson.places.length>0,lesson.id);
 for(const pid of lesson.places)assert.ok(ids.has(pid),lesson.id+" references missing place "+pid);
 for(const q of lesson.check)assert.ok(q.q&&q.why&&q.a.length>=3&&Number.isInteger(q.c)&&q.c>=0&&q.c<q.a.length,lesson.id);
}
for(const p of g.places)assert.ok(p.name&&p.text&&Number.isFinite(p.ll[0])&&Number.isFinite(p.ll[1])&&p.ll[0]>=-180&&p.ll[0]<=180&&p.ll[1]>=-90&&p.ll[1]<=90,p.id);
for(const event of g.timeline)assert.ok(!event.p||ids.has(event.p),"Missing mapped timeline place "+event.p);
const act=l.filter(x=>x.activity);assert.deepEqual(Array.from(act,x=>x.id),["l1","l2","l3","l4","l5","l6","l7","l8","l9","l10","l11","l12","l13"]);
const expectedLinks={"l1":"greek-inquiry-lab.html#","l2":"greece-troy-casefile.html","l3":"greece-myth-olympia.html","l4":"greece-sparta-lives.html","l5":"greek-inquiry-lab.html#","l6":"greek-inquiry-lab.html#","l7":"greece-persian-wars.html","l8":"greece-league-hearing.html","l9":"greece-socratic-method.html","l10":"greece-missing-voices.html","l11":"greece-peloponnesian-war.html","l12":"greece-alexander-perspectives.html","l13":"greece-review-circuit.html"};
for(const x of act)assert.ok(x.activity.href.startsWith(expectedLinks[x.id]));
const html=read("social-studies/index.html");
const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split("?")[0]);
assert.ok(scripts.indexOf("greece-lessons.js")>scripts.indexOf("egypt-lessons.js"));
assert.ok(html.indexOf('src="greece-atlas.js"')<html.indexOf('<script src="https://cdnjs.cloudflare'));
// Later units are available for independent study even before the class reaches them.
const start = html.indexOf("const UNITS = [");
const end = html.indexOf("\n];", start);
assert.ok(start >= 0 && end > start);
const atlasUnits = require("node:vm").runInNewContext(html.slice(start,end+3)+";UNITS",
  {window:{GreeceAtlas:g,GreeceLessons:l}}, {timeout:2000});
for (const id of ["greece","rome","middle-ages","modern-world"]) {
  const unit = atlasUnits.find(u=>u.id===id);
  assert.ok(unit && ["available","done","now","next"].includes(unit.status), id+" must open in the Atlas");
  assert.ok(unit.places.length>0 && unit.timeline.length>0, id+" needs places and timeline events");
}
assert.match(html,/places:window\.GreeceAtlas\.places, timeline:window\.GreeceAtlas\.timeline, lessons:window\.GreeceLessons/);
assert.ok(/src="greek-inquiry\.js(?:\?[^"]*)?"/.test(read("social-studies/greek-inquiry-lab.html")));
const source=read("social-studies/greek-inquiry.js");
new Function(source);
assert.ok(/scores/.test(source)&&/voters/.test(source)&&/lives/.test(source));
assert.ok(!/localStorage|sessionStorage|fetch\(/.test(source),"Classwork must not be transmitted or persisted");
assert.ok(!/UnitTest|ANSWERKEY|TeacherGuide|AnswerKey/.test(JSON.stringify(l)),"Do not publish restricted assessment content");
for(const file of ["greece-troy-casefile.html","greece-league-hearing.html","greece-alexander-perspectives.html","greece-persian-wars.html","greece-missing-voices.html","greece-peloponnesian-war.html","greece-myth-olympia.html","greece-sparta-lives.html","greece-socratic-method.html","greece-review-circuit.html"]){const page=read("social-studies/"+file);assert.match(page,/aria-live/);assert.match(page,/Clear my work/);assert.ok(!/localStorage|sessionStorage|fetch\(/.test(page),file+" must remain page-only");const inlineStart=page.indexOf("<script>")+8,inlineEnd=page.indexOf("</script>",inlineStart);assert.ok(inlineStart>=8&&inlineEnd>inlineStart,file+" needs inline interaction code");new Function(page.slice(inlineStart,inlineEnd));}
console.log("Ancient Greece PASS: "+l.length+" lessons, "+total+" self-checks, "+g.places.length+" places, "+g.timeline.length+" timeline events and 13 lesson investigations.");
