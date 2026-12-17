/* A fictional field camp at Hisarlik. Locations and distances are game scenery.
   Historical clues come from Ancient Greece, Lesson 2, Troy Evidence Case File. */
(function(g){
"use strict";
const sites=[
 {x:-3,z:8,name:"South wall",object:"Sloping walls",layer:"VI",date:"1750–1300 BCE",fact:"This city had strong walls and towers. An earthquake may have brought it down."},
 {x:10,z:-3,name:"East courtyard",object:"Buried jars",layer:"VIIa",date:"1300–1180 BCE",fact:"People sank storage jars into their floors. The city burned around 1180 BCE. The fire alone cannot tell us what caused it."},
 {x:-10,z:-9,name:"Deep trench",object:"Gold jewellery",layer:"II",date:"2550–2300 BCE",fact:"Schliemann named this hoard after King Priam. The layer dates the find. The name was his interpretation."},
 {x:0,z:-14,name:"Field tent"}
];
const seals=[[-13,10],[13,11],[9,-14]];
const {sin,cos,PI,abs,hypot}=Math;
const shade=(c,s)=>Math.min(255,(c>>16)*s)<<16|Math.min(255,(c>>8&255)*s)<<8|Math.min(255,(c&255)*s);
let seed=2468;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
let mesh=[],walls=[],town=null;
function tri(a,b,c,t){mesh.push(...a,...b,...c,t)}
function quad(a,b,c,d,t){tri(a,b,c,t);tri(a,c,d,t)}
function flat(x,z,y,w,d,c){quad([x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2],c)}
function block(x,y,z,w,h,d,c,top=1){
 const a=w/2,b=d/2,u=y+h;
 const A=[x-a,y,z-b],B=[x+a,y,z-b],C=[x+a,y,z+b],D=[x-a,y,z+b];
 const E=[x-a*top,u,z-b*top],F=[x+a*top,u,z-b*top],G=[x+a*top,u,z+b*top],H=[x-a*top,u,z+b*top];
 quad(A,B,F,E,shade(c,1.04));quad(B,C,G,F,shade(c,1.09));quad(C,D,H,G,shade(c,.87));quad(D,A,E,H,shade(c,.67));quad(E,F,G,H,shade(c,1.23));
}
function ring(x,y,z,r,h,rt,c,n=8,stretch=1,skew=0){
 const at=(i,u)=>[x+cos(i*2*PI/n)*(u?rt:r)+skew*u,y+h*u,z+sin(i*2*PI/n)*(u?rt:r)*stretch];
 for(let i=0;i<n;i++){
  const a=at(i,0),b=at(i+1,0),d=at(i,1),e=at(i+1,1);
  const light=.85+.24*cos((i+.5)*2*PI/n+.62);
  tri(a,b,d,shade(c,light));
  if(rt){tri(d,e,b,shade(c,light));tri(d,e,[x+skew,y+h,z],shade(c,1.16))}
 }
}
function beam(a,b,r,c,n=5){
 const x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],v=hypot(x,z),l=hypot(x,y,z);
 const ux=v?z/v:1,uz=v?-x/v:0;
 const at=(p,i)=>{
  const m=r*cos(2*PI*i/n),q=r*sin(2*PI*i/n)/l;
  return [p[0]+m*ux+q*y*uz,p[1]+q*v,p[2]+m*uz-q*y*ux];
 };
 for(let i=0;i<n;i++)quad(at(a,i),at(a,i+1),at(b,i+1),at(b,i),shade(c,.86+.23*sin(i*2*PI/n)));
}
function disc(x,z,rx,rz,c,y=.038,n=10){
 for(let i=0;i<n;i++){
  const a=2*PI*i/n,b=2*PI*(i+1)/n;
  tri([x,y,z],[x+rx*cos(a),y,z+rz*sin(a)],[x+rx*cos(b),y,z+rz*sin(b)],c);
 }
}
const wood=0x985b36,cream=0xffdf9a,red=0xc64529,blue=0x167883,rock=0xc69062,shadow=0xb98360;
function solid(x,z,w,d,h){walls.push([x-w/2,z-d/2,x+w/2,z+d/2,h])}
function wall(x,z,w,d,rows,cap=false){
 const h=rows*.53;
 solid(x,z,w,d,h);
 flat(x,z,.025,w+.5,d+.42,0xc48552);
 const a=x-w/2,b=z+d/2;
 quad([a,.047,z-d/2],[a-h*.76,.047,z-d/2+h*.54],[a-h*.76,.047,b+h*.54],[a,.047,b],shadow);
 quad([a,.047,b],[a-h*.76,.047,b+h*.54],[a+w-h*.76,.047,b+h*.54],[a+w,.047,b],shadow);
 for(let j=0;j<rows;j++){
  const step=w/(Math.ceil(w/1.35)+j%2),edge=.14*j/rows;
  for(let i=0;i<Math.round(w/step);i++){
   block(a+step*(i+.5),j*.53,z,step+.005,.539,d+rand()*.085-edge,shade(rock,.93+rand()*.16),1);
  }
 }
 if(cap)block(x,h,z,w+.18,.23,d+.17,0xeaba77);
}
function banner(x,y,z,c){
 const w=.61;
 quad([x-w,y,z],[x+w,y,z],[x+w,y-2,z],[x-w,y-2,z],c);
 tri([x-w,y-2,z],[x+w,y-2,z],[x,y-2.5,z],c);
 for(let s of [-1,1]){
  block(x+s*.5,y-2,z+.01,.04,1.97,.018,cream);
  beam([x+s*.5,y-2,z+.018],[x,y-2.38,z+.018],.018,cream);
 }
 for(let t of [-1,1])for(let s of [-1,1])beam([x+s*.35,y-1.1,z+.022],[x,y-1.1+.57*t,z+.022],.032,cream);
 block(x-.065,y-1.24,z+.03,.13,.26,.03,cream);
 beam([x-.86,y+.03,z],[x+.86,y+.03,z],.06,wood);
}
function tree(x,z,h,pine){
 const k=h/6;
 if(abs(x)<18&&abs(z)<19)solid(x,z,.55*k,.55*k,h);
 quad([x-.25,.05,z-.18],[x+.25,.05,z+.18],[x-h*.53,.05,z+h*.47],[x-h*.6,.05,z+h*.4],shadow);
 disc(x-.64*h,z+.43*h,k*(pine?.92:2.1),k*(pine?.7:1.27),shadow,.055);
 ring(x,0,z,.27*k,h*.76,.13*k,0x734331,6);
 if(pine){
  const green=rand()<.5?0x286158:0x326858;
  ring(x,.22*h,z,.5*k,.32*h,.93*k,green,7);
  ring(x,.54*h,z,.93*k,.46*h,0,shade(green,1.19),7);
 }else{
  for(let i=0;i<6;i++){
   const a=2*PI*i/6,px=x+cos(a)*1.43*k,pz=z+sin(a)*1.43*k,y=(.68+rand()*.14)*h;
   beam([x,.48*h,z],[px,y,pz],k*.11,0x6e4936);
   ring(px,y-.74*k,pz,.43*k,1.02*k,1.43*k,0x3e7351,6);
   ring(px,y+.26*k,pz,1.43*k,1.12*k,.63*k,i%2?0x7c9e4b:0x619448,6);
  }
  ring(x,.81*h,z,1.67*k,h*.24,.72*k,0x92ae53,7);
 }
}
function jar(x,z,k,y=0){
 if(!y){solid(x,z,.8*k,.8*k,1.23*k);disc(x-.27*k,z+.22*k,.79*k,.45*k,shadow,.052)}
 const c=0xd36c38;
 for(const [a,b,r,t,col] of [[0,.7,.24,.46,c],[.7,.11,.46,.46,cream],[.81,.12,.46,.41,c],[.93,.24,.41,.22,c],[1.17,.12,.22,.29,0xa94829],[1.29,.04,.3,.3,0xde8d4b]]){
  ring(x,y+a*k,z,r*k,b*k,t*k,col,9);
 }
 disc(x,z,.217*k,.217*k,0x563023,y+1.334*k);
}
function excavation({x,z},i){
 flat(x,z,.063,2.8,2.5,0x825038);
 flat(x,z,.066,2.46,2.13,0xad6f48);
 for(const s of [-1,1]){
  block(x+s*1.39,.04,z,.105,.11,2.55,wood);
  block(x,.04,z+s*1.2,2.8,.1,.12,wood);
  for(const j of [-1,1])block(x+s*1.35,0,z+j*1.19,.1,.46,.1,wood);
 }
 const px=x+1.35,pz=z-1.19;
 block(px,0,pz,.086,2.45,.086,wood);
 quad([px,2.4,pz],[px+.86,2.33,pz],[px+.86,1.83,pz],[px,1.9,pz],red);
 for(let n=0;n<9;n++)ring(x+rand()*2-1,.07,z+rand()*1.65-.82,.27,.08+rand()*.19,.16,0xc38555,5);
 if(i===1)for(let a of [-.5,.5])jar(x+a,z,.43,.069);
 if(i===0)for(let a of [-.68,0,.68])block(x+a,.069,z,.64,.31,.69,0xd6aa7b);
 if(i===2)ring(x,.08,z,.47,.21,.32,0xe5af4d,6);
}
function tent(){
 flat(0,-16.6,.052,7.4,5.3,shadow);
 for(const s of [-1,1]){
  const x=s*3.6;
  for(const z of [-14.8,-18.6]){
   block(x,0,z,.17,2.55,.17,wood);solid(x,z,.24,.24,2.55);
   beam([x,2.38,z],[0,3.95,z],.094,wood);
  }
  for(let i=0;i<6;i++){
   const z=-14.35-i*.81;
   quad([0,3.96,z],[x,2.41,z],[x,2.41,z-.812],[0,3.96,z-.812],i%2?0xfce5aa:0xf1c779);
  }
  quad([0,3.95,-14.35],[x,2.41,-14.35],[x,2.05,-14.35],[0,3.59,-14.35],blue);
  tri([0,3.59,-14.35],[s*1.37,3,-14.35],[0,2.85,-14.35],blue);
 }
 block(0,0,-18.65,7.25,2.42,.2,0xe6b973);solid(0,-18.65,7.4,.22,2.42);
 block(0,.92,-15.8,3.4,.15,1.24,wood);
 for(let s of [-1,1])block(s*1.4,0,-15.8,.21,.94,.8,wood);
 solid(0,-15.8,3.4,1.24,1.1);
 flat(0,-15.8,1.08,1.82,1,cream);jar(1.32,-15.85,.49,1.08);
 for(let i=0;i<3;i++)block(-2.61,.62*i,-17,1,.6,.94,wood);
 banner(0,3.46,-14.29,blue);
}
function build(level=null){
 mesh=[];walls=[];seed=2468;
 town=level;
 if(town){
  town.build({tri,quad,flat,block,ring,beam,disc,solid,wall,banner,tree,jar,rand,shade});
  return {mesh:new Float32Array(mesh),walls};
 }
 // Clifftop and distant Aegean coast.
 flat(0,0,-2,240,240,0x369ca9);
 flat(0,0,0,44,45,0xe4b471);
 for(let i=0;i<42;i++){
  const a=2*PI*i/42,r=60+rand()*38,h=7+rand()*22;
  ring(sin(a)*r,-2,cos(a)*r,18,h,1+rand()*6,0x587190,6,1,rand()*12-6);
  if(i%4===0)ring(sin(a)*46,-2,cos(a)*46,12,5+rand()*9,3,0x568285,7);
  if(i%5===1){
   const x=sin(a)*84,z=cos(a)*84,y=13+rand()*26;
   for(let j=0;j<5;j++)ring(x+j*6,y,z,4+rand()*4,rand()*3,2.5,0xfff5df,5);
  }
 }
 for(let i=0;i<225;i++){
  const x=rand()*42-21,z=rand()*42-21;
  disc(x,z,rand()*1.6+.4,rand()+.2,i%2?0xeaba76:0xe2ac6c,.006+i*.00004,6);
 }
 flat(0,0,.018,5,39,0xefc681);
 for(let i=0;i<150;i++){
  const x=rand()*5.5-2.75,z=rand()*37-18;
  disc(x,z,.18+rand()*.6,.11+rand()*.26,i%3===0?0xf8d99b:0xe6b576,.028+i*.00003,5);
 }
 for(let s of [-1,1]){
  // Twin towers frame the route into the hill.
  wall(s*4.75,3,4.9,4.25,11,true);
  wall(s*10.2,3,6,2.6,6,true);wall(s*14.5,3,2.6,3.2,8);
  block(s*2.62,0,5.18,.62,5.45,.52,0xe0b481);
  block(s*2.62,5.26,5.18,.93,.29,.76,0xf9ce91);
  banner(s*4.38,5.74,5.24,s===1?blue:red);
  for(let j=-1;j<=1;j++)block(s*4.75+j*1.6,6.05,3,1.04,.8,4,0xc89567,.88);
  for(let z of [1.5,4.76]){
   block(0,4.75,z,5.25,.37,.63,wood);
   block(0,5.12,z,5.2,.29,.67,0xf0bf85);
  }
  for(let z of [-17,-10,-3,11,16])tree(s*(15.4+rand()*1.68),z,5.5+rand()*4.3,rand()>.3);
  for(let i=0;i<14;i++){
   const x=s*(18+rand()*2.9),z=rand()*39-19;
   ring(x,0,z,1.35,1+rand()*2,.88,0x979652,6);
  }
  for(let j=0;j<5;j++)tree(s*(4+j*3.26),-20,4+rand()*6,j%3!==0);
  for(let i=0;i<4;i++)wall(s*(4.9+i*3),-19,2.8,1.1,2+i%3);
  wall(s*5,14,2,3,2);wall(s*7.9,15,3.9,1.7,3);
  tree(s*7.52,12,8.1,false);tree(s*9.3,8,7.1,true);
  tree(s*12,7,5.9,true);tree(s*4.5,-5,7,true);
  wall(s*7.4,-5.82,5.8,1.3,s===1?3:2);
  wall(s*13.2,-8,1.68,6.5,4);
  wall(s*5.7,-11,1.26,4.5,3);
  for(let i=0;i<4;i++)wall(s*(6+i*2.2),-17.04,2.13,1.68,3+i%2);
  tree(s*11.5,-12.3,6.6,false);
  jar(s*3.5,5.91,1.13);jar(s*4.24,6.06,.74);
  jar(s*5.1,12,.87);jar(s*8.28,-4.55,1);
  for(const x of [6.6,7.61,10.51,11.56])jar(s*x,-15.57,.56+rand()*.55);
 }
 for(let i=-3;i<=3;i++)block(i*.65,5.38,3,.59,.21,4.6,wood);
 flat(0,3,5.38,4.6,4,0x79442c);
 flat(0,4,.048,5.05,4.14,shadow);
 for(let s of [-1,1])for(let j=0;j<23;j++){
  const x=s*(2.75+rand()*1.01),z=11.9+rand()*5.45;
  const h=.18+rand()*.47;
  for(let a of [-1,1])tri([x-.067,0,z],[x+.066,0,z-.02],[x+.18*a,h,z+.13*a],a===1?0x688339:0x98a342);
  if(j%2===0)ring(x+.19,h-.06,z+.13,.075,.09,.078,j%4===0?0xe84929:0xffd74d,5);
 }
 for(let i=0;i<75;i++){
  let x=rand()*36-18,z=rand()*36-18;
  if(abs(x)<3.4||sites.some(p=>hypot(p.x-x,p.z-z)<2.5))continue;
  const r=.44+rand()*.89;
  disc(x,z,r*1.3,r,0xb5a64f,.039,7);
  for(let j=0;j<6;j++){
   const u=x+rand()*r*2-r,v=z+rand()*r*1.3-.65*r,h=.16+rand()*.4;
   for(let k of [-1,0,1])tri([u-.13,.035,v],[u+.12,.035,v+.06],[u+.23*k,h,v+.18*k],k===1?0x739343:0x909a39);
   if(j%2===0)ring(u,h-.04,v,.064,.092,.069,j?0xffce28:0xed4728,4);
  }
 }
 for(let i=0;i<160;i++){
  const x=rand()*37-18.5,z=rand()*37-18.5,s=.055+rand()*.15;
  ring(x,.034,z,s,s*.69,s*.51,0xbf9065,5);
 }
 sites.slice(0,3).forEach(excavation);tent();
 return {mesh:new Float32Array(mesh),walls};
}
function blocked(x,z,r=.34,y=.1){
 const outside=town?town.outside(x,z,r):abs(x)>18.7-r||abs(z)>19-r;
 return outside||walls.some(([a,b,c,d,h])=>h>y&&x>a-r&&x<c+r&&z>b-r&&z<d+r);
}
function camera(p,first,pitch){
 const {x,z,yaw}=p;
 let distance=0;
 if(!first)for(let i=.12;i<=4.05;i+=.12){
  if(blocked(x-sin(yaw)*i,z+cos(yaw)*i,.18,1.24+.29*i))break;
  distance=i;
 }
 return {x:x-sin(yaw)*distance,y:(first?1.53:1.49+.29*distance)+(town?.height?.(z)||0),z:z+cos(yaw)*distance,yaw,pitch,show:distance>1.2};
}
function explorer(step,walk,bonus){
 const swing=sin(step)*walk,bob=.042*abs(swing),coat=bonus?0x155c93:0x197e7e;
 for(let s of [-1,1]){
  const x=s*.145,knee=[x,.37+bob,-s*swing*.18],foot=[x,.116+Math.max(0,-s*cos(step)*walk*.16),-s*swing*.36];
  beam([x,.77+bob,0],knee,.127,0x364357,6);beam(knee,foot,.111,0x554535,7);
  block(x,foot[1]-.1,foot[2]-.052,.235,.19,.33,0x543529,.87);
  const elbow=[s*.357,1+bob,s*swing*.185],hand=[s*.36,.79+bob,s*swing*.29-.075];
  beam([s*.245,1.26+bob,0],elbow,.132,coat,6);beam(elbow,hand,.098,0xd98e60);
  ring(hand[0],hand[1]-.07,hand[2],.096,.16,.098,0x70412c,6);
 }
 const y=bob;
 ring(0,y+.63,0,.337,.65,.314,coat,8,.71);
 ring(0,y+.758,0,.35,.1,.35,0x603928,8,.73);
 ring(0,y+1.215,0,.326,.139,.245,red,8);
 ring(0,y+1.34,0,.229,.344,.276,0xce8756,9);
 ring(0,y+1.41,.067,.245,.257,.265,0x573227,8,.92);
 for(let s of [-1,1])block(s*.092,y+1.46,-.23,.043,.065,.031,0x231822);
 // Field pack, brass clasp and a rolled survey chart.
 block(0,y+.813,.198,.474,.424,.25,0x96522d,.98);
 block(0,y+1.087,.218,.492,.114,.27,0xca8042);
 block(0,y+.996,.36,.09,.115,.018,0xf2c65e);
 for(let s of [-1,1])block(.158*s,y+.82,.329,.041,.284,.024,0x704027);
 beam([-.29,1.236+y,.259],[.29,1.236+y,.259],.075,cream,8);
 for(let s of [-1,1])block(.18*s,1.17+y,.26,.038,.145,.16,0x644130);
 ring(0,1.644+y,0,.46,.057,.46,0xf3c678,12);
 ring(0,1.7+y,0,.29,.21,.196,0xebb766,10);
 ring(0,1.704+y,0,.303,.072,.274,0x743b29,10);
}
function animate(p,cam,phase,walk,time,found,tokens){
 mesh=[];
 if(cam.show){
  explorer(phase,walk,tokens.length===3);
  const a=cos(p.yaw),b=sin(p.yaw),lift=town?.height?.(p.z)||0;
  for(let i=0;i<mesh.length;i+=10)for(let j=i;j<i+9;j+=3){
   const x=mesh[j],z=mesh[j+2];
   mesh[j]=p.x+x*a-z*b;mesh[j+1]+=lift;mesh[j+2]=p.z+x*b+z*a;
  }
  disc(p.x-.17,p.z+.09,.6,.401,0x966144,lift+.095);
 }
 if(town){town.animate(time,found,cam.speaker==null?p:{...cam,carry:p.carry});return mesh}
 seals.forEach(([x,z],i)=>{
  if(tokens.includes(i))return;
  disc(x,z,.37,.28,shadow,.063);
  const y=.88+.09*sin(time*2.45+i);
  ring(x,y-.45,z,.012,.46,.3,blue,6);
  ring(x,y,z,.3,.46,.012,0x2cdacc,6);
  ring(x,y-.038,z,.322,.083,.322,0xffcb55,6);
 });
 sites.slice(0,3).forEach(({x,z},i)=>{
  if(found.includes(i)){
   block(x+1.35,1.87,z-1.19,.914,.56,.09,blue);return;
  }
  for(let j=0;j<6;j++){
   const a=time*.83+j*2.399,k=(time*.46+j/6)%1;
   ring(x+.92*sin(a),.36+k*.9,z+.83*cos(a),.034,.08,0,0xffffb8,4);
  }
 });
 return mesh;
}
// Short grid routes around masonry for the optional guided walk.
function route(p,target){
 const queue=[],seen=new Set();
 for(let x=Math.floor(p.x*2);x<=Math.ceil(p.x*2);x++)for(let z=Math.floor(p.z*2);z<=Math.ceil(p.z*2);z++){
  if(!blocked(x*.5,z*.5)&&!blocked((x*.5+p.x)/2,(z*.5+p.z)/2)){
   queue.push([x,z,-1]);seen.add(x*128+z);
  }
 }
 for(let i=0;i<queue.length;i++){
  const [x,z]=queue[i];
  if(hypot(x*.5-target.x,z*.5-target.z)<1.7){
   const path=[];
   for(let k=i;k>=0;k=queue[k][2])path.push([queue[k][0]*.5,queue[k][1]*.5]);
   return path.reverse();
  }
  for(const [dx,dz] of [[0,-1],[1,0],[0,1],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]]){
   const a=x+dx,b=z+dz,id=a*128+b;
   if(seen.has(id)||blocked(a*.5,b*.5,.45)||blocked((x+a)*.25,(z+b)*.25,.38))continue;
   seen.add(id);queue.push([a,b,i]);
  }
 }
 return [];
}
g.Troy={sites,seals,build,blocked,camera,animate,route};
})(globalThis);
