const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
function read(name){return fs.readFileSync(name,'utf8')}
function page(name){
 const html=read('science/'+name+'.html');
 const js=html.match(/<script>([\s\S]+?)<\/script>/)[1];
 new vm.Script(js);
 for(const [,id] of js.matchAll(/getElementById\("([^"]+)"\)/g))assert(html.includes('id="'+id+'"'),id);
 return js;
}
const run=s=>vm.runInNewContext(s,{}, {timeout:1000});
const sub=page('submarine-ballast'),heat=page('heating-curve'),hyd=page('hydraulic-excavator'),diagram=page('matter-diagrams');
function fn(js,name){return js.match(new RegExp('function '+name+'\\([^]*?\\n  }'))[0]}
function constants(js){return js.match(/const (?:DRY_MASS|HULL_VOL|MAX_BALLAST_VOL|G|P_MAX_PA) = [^;]+;/g).join('\n')}
const neutral=sub.match(/const targetV[^]*?state.fillPct = [^;]+;/)[0];
for(const waterD of [1000,1012,1025]){
 const [up,zero,down]=run(constants(sub)+fn(sub,'compute')+';const state={waterD:'+waterD+'};'+neutral+'const f=state.fillPct;[-0.01,0,0.01].map(x=>{state.fillPct=f+x;return compute().net})');
 assert(up>0&&Math.abs(zero)<1e-7&&down<0);
}
const point=run(heat.match(/const SUBSTANCES = [^]*?};/)[0]+fn(heat,'evalPoint')+';evalPoint');
for(const [key,mp,bp] of [['water',0,100],['alcohol',-89,82]]){
 for(let p=1;p<=100;p++)assert(point(key,p).temp>=point(key,p-1).temp);
 for(let p of [17,25])assert.equal(point(key,p).temp,mp);
 for(let p of [65,80])assert.equal(point(key,p).temp,bp);
}
const physics=run(constants(hyd)+fn(hyd,'computePhysics')+';computePhysics');
for(const fluid of ['oil','air'])for(const f1 of [50,500,2000])for(const a1 of [.001,.005,.02])for(const load of [50,500,2000]){
 const r=physics({fluid,f1,a1,a2:.05,d1:.2,load});
 assert(r.effP<=500000&&r.workOut<=r.workIn+1e-7);
 if(!r.lifts)assert.equal(r.d2,0);
 if(f1===500&&a1===.005&&fluid==='oil'&&load===50){assert.equal(r.f2,5000);assert(Math.abs(r.d2-.02)<1e-8)}
}
const sheets=JSON.parse(diagram.match(/const sheets=(.*);/)[1]);
assert.equal(new Set(sheets.map(s=>s.id)).size,20);
for(const s of sheets){assert(s.prompt&&s.labels.length&&s.svg&&!('key' in s));assert(!/script|onload|foreignObject/i.test(s.svg))}
const labs=read('science/labs.html'),idx=run('const window={};'+read('today/lesson-index.js')+';window.lessonIndex');
const units=run(labs.slice(labs.indexOf('const units=['),labs.indexOf('let filter='))+';units');
for(const u of units.filter(u=>u.status==='Available'))for(const [title,desc,path] of u.items)assert(idx.some(r=>r[3]===title&&r[4].endsWith(path)),title);
console.log('Passed models, diagram checks and directory coverage',idx.length,idx.filter(r=>r[5]==='Lab').length);
