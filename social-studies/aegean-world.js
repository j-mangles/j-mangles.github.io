/* A walkable review of the Greece unit. This is a teaching model, not a
   reconstruction of a particular city. Each stop has its own time and place. */
(function(g){
"use strict";
const sites=[
 [-11,12,"Market"],[-13,4,"Troy archive"],[-13,-5,"Harvest garden"],[-12,-14,"Farm"],
 [-5,-6,"Assembly"],[6,-2,"Loom"],[-6,3,"Silver desk"],[1,-6,"Treasury"],
 [13,-14,"Jury"],[14,-5,"Workshop"],[15,5,"Theatre"],[10,14,"Map table"],[1,9,"Mosaic"],
 [-17,9,"Quay"],[-4,-12,"Ballot well"],[1,-12,"Temple"]
].map(([x,z,name])=>({x,z,name}));
const deliveries={0:13,4:14,7:15};
const {sin,cos,PI}=Math;
const cream=0xf4e0ac,clay=0xc45431,blue=0x11617b,wood=0x965731,olive=0x778942,
 white=0xffedcd,shadeStone=0xb78e6e,gold=0xffbd49,teal=0x20857c;
let kit;
function build(tools){
 kit=tools;
 const {tri,quad,flat,block,ring,beam,disc,solid,banner,jar,tree,rand,shade}=tools;
 // Coast, islands and low bands of surf.
 flat(0,0,-.65,270,270,0x2098ab);
 for(let i=0;i<36;i++){
  const a=i*2*PI/36,r=59+34*rand(),x=sin(a)*r,z=cos(a)*r;
  ring(x,-1,z,16,7+rand()*21,2+rand()*4,0x466588,7,1,rand()*12);
  if(i%3===0)ring(x*.65,-1,z*.65,9,3+rand()*6,1.5,0x407c83,6);
  if(i%5===0)for(let j=0;j<4;j++)ring(x+j*5,11+i%13,z,3+rand()*5,1+rand()*3,2,0xfff6e7,5);
 }
 for(let i=0;i<225;i++){
  const x=-19-rand()*36,z=rand()*74-37;
  flat(x,z,-.625+i*.00001,rand()*3.2+.5,.08+rand()*.49,[0x80d9d4,0xffefd0,0x4fbfba][i%3]);
 }
 flat(3,0,0,44,47,0xdeba83);
 for(let j=0;j<48;j++)block(-18.9,-.76,j-23.5,.6,.86,.984,shade(0xd4b284,.88+rand()*.18));
 for(let i=0;i<198;i++)disc(rand()*39-18,rand()*44-22,rand()*1.5+.25,.3+rand()*.65,i%3?0xe2b376:0xeacc96,.004+i*.00003,6);
 // Paved sacred way and junctions.
 function pave(x,z,n,m){
  flat(x,z,.012,n*1.35,m*1.35,0xc89e75);
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   flat(x+(i-(n-1)*.5)*1.35,z+(j-(m-1)*.5)*1.35,.016+i*.00001+j*.0001,1.32,1.32,shade(0xecd39a,.93+rand()*.11));
  }
 }
 pave(1,1,4,26);pave(-6.4,9,7,3);pave(-6.4,-1.6,7,3);pave(8.4,4.4,7,3);
 function post(x,z,h,w,c=white){
  block(x,.03,z,w*1.38,.33,w*1.38,c);
  ring(x,.35,z,w*.56,h-.7,w*.44,c,10);
  ring(x,h-.35,z,w*.44,.2,w*.69,cream,10);
  block(x,h-.15,z,w*1.42,.22,w*1.42,c);
 }
 function facade(x,z,w,d,h,c){
  const r=w*.196;
  for(const side of [-1,1]){
   const y=h+.16;
   quad([x,y+r,z+.36],[x+side*(w*.5+.33),y,z+.36],[x+side*(w*.5+.33),y,z-d-.36],[x,y+r,z-d-.36],side<0?shade(c,.81):c);
   beam([x,y+r,z+.4],[x+side*(w*.5+.34),y,z+.4],.126,cream,5);
  }
  tri([x-w/2,h,z+.28],[x+w/2,h,z+.28],[x,h+r,z+.28],c);
 }
 function house(x,z,w,d,h,c){
  block(x,0,z-d/2,w,h,d,0xecd199);solid(x,z-d/2,w,d,h+.6);
  facade(x,z,w,d,h,clay);
  block(x,0,z+.02,1.34,2.25,.13,0x814628);
  block(x,0,z+.1,1,1.95,.05,c);
  for(const s of [-1,1]){
   block(x+s*w*.33,1.45,z+.05,.8,1,.08,0x49352e);
   block(x+s*w*.33,1.42,z+.07,.98,.09,.1,cream);
   block(x+s*w*.33,1.86,z+.116,.08,.87,.08,wood);
  }
  flat(x-.44,z+.64,.029,w+.4,1.63,shadeStone);
 }
 function shrine(){
  const x=1,z=-14.2;
  const marble=0xf5dda9;
  solid(x,z-4.84,13.92,11.3,9);
  for(let i=0;i<3;i++)block(x,.06+i*.21,z-4.75,14.22-.5*i,.22,11.53-.54*i,marble);
  for(let i=0;i<8;i++){
   post(x+(i-3.5)*1.75,z,6.6,.96,marble);
   if(i===0||i===7)for(let j=1;j<=5;j++)post(x+(i-3.5)*1.75,z-j*1.76,6.6,.96,marble);
  }
  block(x,.66,z-5.3,9.4,6,6.3,shadeStone);
  block(x,1,z-2.1,2.9,4.52,.18,0x72412a);
  block(x,1,z-1.99,2.29,4.1,.15,0x27485d);
  block(x,6.62,z-4.4,13.98,.7,10.34,marble);
  block(x,7.29,z-4.4,14.05,.61,10.46,blue);
  for(let i=0;i<23;i++)block(x+(i-11)*.6,7.3,z+.851,.27,.6,.14,i%2?clay:marble);
  block(x,7.9,z-4.4,14.44,.41,10.85,marble);
  facade(x,z+1,14.32,10.88,8.27,clay);
  tri([x-6.26,8.43,z+1.31],[x+6.26,8.43,z+1.31],[x,10.87,z+1.31],0x164d69);
  disc(0,-19,1,1,0x392518,.69);
  for(let i=0;i<12;i++){
   const a=2*PI*i/12,b=a+PI/6;
   tri([x,9.44,z+1.34],[x+.73*cos(a),9.44+.73*sin(a),z+1.34],[x+.73*cos(b),9.44+.73*sin(b),z+1.34],i%2?gold:cream);
  }
  for(const s of [-1,1]){
   banner(x+s*4.38,6.96,z+.69,clay);
   for(let i=1;i<=4;i++)block(x+s*(1.07+i*.7),8.48,z+1.37,.37,1.54-i*.28,.1,cream);
  }
  flat(x-.35,z+1.34,.048,14.8,2,shadeStone);
 }
 shrine();
 for(let j=0;j<3;j++)house(10.9+j*5.84,-19.48,5.74,4,3.24+j%2*1.91,j===1?clay:blue);
 house(-11.7,-18.6,7.6,4,3.91,teal);
 house(15.7,18.92,6.7,3.21,4.21,blue);house(3.6,23,6.3,3,3.61,clay);
 for(let j=0;j<5;j++)house(22,12-j*6.75,4.28,6.25,4.32+j%2*1.41,blue);
 function sail(x,z,k){
  for(let j=-4;j<=4;j++){
   const w=k*(2.9-.12*j*j),y=-.46+Math.abs(j)**2*.039*k;
   block(x,y,z+j*k,w,.73*k,k*1.02,wood,1.19);
   block(x,y+.66*k,z+j*k,w*1.21,.22*k,k*1.02,clay);
   block(x,y+.83*k,z+j*k,w*1.19,.08*k,k,cream);
  }
  const h=9.8*k;
  beam([x,0,z],[x,h,z],.145*k,wood);
  beam([x,h*.89,z-4.54*k],[x,h*.89,z+4.54*k],.105*k,wood);
  for(let j=0;j<9;j++){
   const a=z+(j-4.5)*.94*k,b=a+.94*k,c=j%2?cream:clay;
   quad([x,h*.882,a],[x,h*.882,b],[x+1.18*k,h*.61,b],[x+1.18*k,h*.61,a],c);
   quad([x+1.18*k,h*.61,a],[x+1.18*k,h*.61,b],[x,h*.32,b],[x,h*.32,a],shade(c,.91));
  }
  for(let s of [-1,1])beam([x,h*.93,z],[x+.19*k,.9*k,z+s*4.5*k],.033*k,wood);
  tri([x,h,z],[x,h-.85*k,z],[x,h-.51*k,z+2.5*k],blue);
 }
 sail(-21.43,6.3,1.1);sail(-29,-13,.78);
 // Quay and market stalls.
 for(let i=0;i<16;i++)flat(-17.1,6+i*.48,.055,3.9,.454,i%2?0xaf7041:0xca8e4c);
 for(let z of [2,5,8,11,14,17])ring(-18.69,0,z,.176,.76,.18,wood);
 function awning(x,z,c,w=5){
  for(const s of [-1,1])for(const j of [-1,1]){
   block(x+s*w*.46,0,z+j*1.23,.14,3.13,.14,wood);
   solid(x+s*w*.46,z+j*1.23,.18,.18,3.13);
  }
  for(let i=0;i<9;i++){
   const a=x-w/2+i*w/9,b=a+w/9+.002,t=i%2?cream:c;
   for(const s of [-1,1])quad([a,3.83,z],[b,3.83,z],[b,3.07,z+s*1.5],[a,3.07,z+s*1.5],t);
   tri([a,3.08,z+1.5],[b,3.08,z+1.5],[(a+b)/2,2.71,z+1.5],t);
  }
  flat(x-.26,z,.042,w+.27,3.16,shadeStone);
 }
 function table(x,z,w=3){
  solid(x,z,w,.99,1.09);
  block(x,.88,z,w,.16,1,wood);
  for(const s of [-1,1])block(x+s*w*.4,0,z,.17,1,.87,wood);
  flat(x,z,1.05,w*.81,.9,cream);
 }
 awning(-11,10.95,clay,5.52);table(-11,11.75,3.72);
 jar(-12.45,11.7,.99,1.05);jar(-11.66,11.74,.73,1.05);jar(-13.38,12.81,1.17);
 for(let i=0;i<15;i++)ring(-10.71+rand()*1.22,1.05,11.39+rand()*.68,.155,.21,.105,i%3?0x812e42:olive,6);
 awning(-13,3,blue);table(-13,3.58);
 block(-13,1.055,3.58,1.64,.82,.16,0x815e49);
 for(let j=0;j<4;j++)block(-13,1.09+j*.175,3.69,1.4,.164,.1,[0xba7451,0xe4ac69,0x63423c,0xe3c295][j]);
 for(let x of [-14.26,-11.82])jar(x,3.6,.45,1.05);
 // Plant beds and the field in the Sparta profile.
 for(let z of [-6.3,-15.22])for(let j=0;j<4;j++)flat(-12.59,z+.64*j,.05,5,.56,0x906039);
 for(let j=0;j<96;j++){
  const x=-14.94+rand()*4.67,z=-15.2+rand()*1.67;
  tri([x-.075,.065,z],[x+.072,.065,z],[x+.19,.65+rand()*.5,z],j%3?0xfed34d:0xb49623);
 }
 for(const x of [-14.85,-10.26])for(let i=0;i<2;i++)ring(x,.05,-12.74+i*.78,.38,.62,.48,0xe5a140,7);
 // Assembly, well and weaving frame.
 for(let j=0;j<3;j++)block(-6.7,.04,-7.9-j*.73,4.66,.46+j*.37,.74,0xd7b080);
 solid(-6.7,-8.63,4.65,2.15,1.18);
 for(let x of [-5.08,-3.12])block(x,0,-12.22,.139,2.6,.15,wood);
 block(-4.1,2.58,-12.22,2.46,.12,.2,wood);beam([-4.1,2.6,-12.22],[-4.1,.4,-12.22],.039,wood);
 ring(-4.1,.05,-12.22,1,.85,.96,0xd8ae76,12);
 disc(-4.1,-12.22,.73,.73,0x19383b,.907,12);solid(-4.1,-12.22,1.94,1.92,1);
 for(const x of [4.85,7.15])block(x,0,-2.4,.136,2.39,.2,wood);
 for(let n=0;n<14;n++){
  const y=.3+n*.14;
  block(6,y,-2.41,2.17,.134,.067,[clay,blue,cream,cream][n%4]);
 }
 block(6,2.33,-2.39,2.68,.16,.21,wood);solid(6,-2.39,2.58,.18,2.4);
 table(-6,2.56);table(1,-6.46,2.64);
 for(const [x,z] of [[-6,2.56],[1,-6.46]])for(let j=-1;j<=1;j++)ring(x+j*.56,1.05,z,.218,.24+.135*j,.2,j?0xaabfc2:gold,9);
 // Jury benches, Lysias' workshop and the two voices at the theatre.
 for(let j=0;j<3;j++){
  block(13,0,-16.13-j*.72,5.8,.42+j*.38,.77,cream);
  block(16.57+j*.66,0,5,.68,.6+j*.6,6.94,0xe5bf85);
 }
 solid(13,-16.88,5.82,2.23,1.2);solid(17.98,5,3.5,6.96,1.84);block(18.98,0,5,1.51,2.09,6.96,0xd4a775);
 block(12.98,0,-14,.79,1,.6,shadeStone);solid(12.98,-14,.8,.6,1);
 ring(12.98,1,-14,.22,.32,.36,0xa54e2e);
 house(14,-7.59,6.54,3.62,3.82,teal);table(14,-5.52);jar(13.12,-5.55,.79,1.05);
 for(let j=0;j<3;j++)block(14.42,1.05+j*.11,-5.55,1,.1,.58,j===1?blue:cream);
 for(let j of [-1,1]){post(13.58,5+j*3.15,3.55,.71);solid(13.58,5+j*3.15,.87,.87,3.6)}
 disc(14.81,5,2.14,2.64,0xfece92,.076);
 awning(10,12.93,teal,5.7);table(10,13.69,3.79);
 for(let j=0;j<4;j++)ring(8.92+j*.68,1.07,13.77,.18,.18+j*.085,.075,j%2?clay:blue,7);
 // Central pavement. Its twelve inlays fill in as the player returns.
 for(let j=0;j<3;j++)disc(1,9,2.88-.24*j,2.88-.24*j,[blue,gold,0xf9dfae][j],.082+j*.003,24);
 for(let j=0;j<12;j++){
  const a=PI*j/6;
  tri([1+1.9*cos(a),.095,9+1.9*sin(a)],[1+.55*cos(a-.29),.095,9+.55*sin(a-.29)],[1+.55*cos(a+.29),.095,9+.55*sin(a+.29)],j%2?clay:blue);
 }
 for(let x of [-3.1,5.1])for(let z of [6,12]){post(x,z,4.25,.83);solid(x,z,1.11,1.11,4.3)}
 for(let x of [-3.1,5.1])block(x,4.45,9,1.38,.35,7.24,cream);
 for(let [x,z,h,pine] of [[-16,17,6,false],[-16,-2,7,true],[-16.54,-11,7,true],[-7.83,16,7,true],[-8,-2,6.3,true],[5.1,18,6,false],[8.78,-11,7,false],[10.21,1,5,true],[15.4,10,7,false],[-8.21,-16,7,true],[7.75,-16,8,true],[17,-12,6,true],[-4.35,19,6,true],[-12,-8.78,5.2,false]]){
  tree(x,z,h,pine);
 }
 for(let i=0;i<82;i++){
  const x=rand()*33-16.6,z=rand()*39-19;
  if(Math.abs(x-1)<3.3||sites.some(s=>Math.hypot(s.x-x,s.z-z)<2.55))continue;
  disc(x,z,.83,.54,0xaba347,.037,7);
  for(let j=0;j<4;j++){
   const a=x+rand()-.5,b=z+rand()*.6-.3;
   tri([a-.18,0,b],[a+.1,.02,b],[a+.28,.56,b+.13],olive);
   tri([a-.18,0,b],[a+.1,.02,b],[a-.12,.47,b+.2],0x569055);
   if(!j)ring(a-.12,.44,b+.2,.071,.093,.089,i%2?clay:gold,5);
  }
 }
 people.forEach(([x,z])=>{solid(x,z,.48,.48,1.78);disc(x-.17,z+.07,.49,.34,0x987356,.102)});
}

const people=[
 [-10.49,10.86,blue],[-16.58,8.1,cream],[-14.9,-5.1,clay],[-11,-12.79,cream],
 [-5.92,-6.02,blue],[-4.08,-6,clay],[7.75,-1.65,teal],[-7.14,1.62,clay],
 [.35,-7.46,teal],[12,-14,cream],[14.5,-6.7,blue],[14.44,3.9,cream],
 [14.44,6.1,clay],[10,12.92,cream],[-1.05,-11.42,blue],[-12.04,2.74,teal],
 [-5.97,-11.58,cream],[2.97,-11.53,clay]
];
// Place the camera in front of the speaker without moving the player.
function portrait(i,aspect){
 const [x,z]=people[i],angle=[-.42,.6,-.49,.33,.18,-.19,-.48,.32,-.48,-.6,-.3,-.66,-.52,-.3,.22,2.96,.26,-.32][i];
 const scale=Math.max(.77,aspect*.42),d=scale*2.03;
 return {x:x+d*sin(angle),z:z+d*cos(angle),yaw:-angle,y:1.51,pitch:Math.atan(.25/scale),show:false,speaker:i};
}
function animate(t,found,p){
 const {disc,ring,tri,block,beam}=kit;
 people.forEach(([x,z,dye],i)=>{
  const skin=[0xc4804b,0x95502d,0xe5a865][i%3],hair=i%4===1?0x75533d:0x442920;
  const speaking=p.speaker===i,y=Math.sin(t*2+i)*.014;
  const angle=Math.atan2(p.x-x,p.z-z),sx=cos(angle),sz=-sin(angle);
  const point=(a,b,c)=>[x+a*sx-c*sz,b,z+a*sz+c*sx];
  ring(x,.08,z,.33,.89,.231,dye,7);
  ring(x,.94,z,.25,.43+y,.329,dye,7);
  ring(x,.91,z,.26,.084,.268,wood,7);
  ring(x,1.3+y,z,.192,.405,.189,skin,8);
  ring(x,1.595+y,z,.219,.164,.148,hair,8);
  ring(x,1.757+y,z,.148,.048+(i%3)*.025,.061,hair,8);
  if(speaking||Math.hypot(p.x-x,p.z-z)<5){
   const band=i%3===0?cream:i%3===1?clay:gold;
   ring(x,1.626+y,z,.224,.037,.215,band,10);
   ring(...point(.14,1.205+y,.252),.047,.086,.052,gold,7);
   if([2,6,10,12,15,17].includes(i))ring(...point(0,1.64+y,-.18),.142,.185,.086,hair,7);
   if([0,3,7,9,11,14].includes(i))ring(x,1.235+y,z,.088,.185,.211,hair,9);
   beam(point(-.062,1.438+y,.196),point(.062,1.438+y,.196),speaking?.011+.008*Math.abs(sin(t*6)):.01,0x762e24);
   ring(...point(0,1.47+y,.193),.036,.073,.018,kit.shade(skin,.94),5);
   for(const s of [-1,1]){
    beam(point(.055*s,1.57+y,.197),point(.123*s,1.57+y,.159),.012,hair);
    ring(...point(.184*s,1.465+y,0),.044,.085,.041,skin,6);
    for(let j=0;j<3;j++)ring(...point(.133*s,1.494+y+j*.069,-.116),.09,.103,.066,hair,5);
   }
  }
  for(let s of [-1,1]){
   block(...point(.087*s,1.501+y,.179),.036,speaking&&t%4>3.84?.012:.048,.035,0x352221);
   const elbow=point(.35*s,1.021+y,.07),hand=point(.289*s,1.011+y+.085*sin(t+i+s),.287);
   beam(point(.237*s,1.285+y,.01),elbow,.113,dye);
   if(speaking&&s===1)hand[1]+=.169+.056*sin(t*2);
   beam(elbow,hand,.077,skin);
   ring(...hand,.072,.105,.074,skin,5);
  }
  beam(point(.17,1.352+y,.15),point(-.178,1,.2),.058,dye===cream?blue:cream);
 });
 if(found.includes(2)){
  for(let i=0;i<36;i++){
   const x=-14.69+i%9*.53,z=-6.3+Math.floor(i/9)*.64;
   tri([x-.13,.056,z],[x+.13,.056,z],[x,.7,z+.1],olive);
   ring(x,.61,z+.08,.13,.162,.085,i%3?clay:gold,5);
  }
 }
 sites.forEach(({x,z},i)=>{
  const j=i<13?i:[0,4,7][i-13];
  if(p.speaker!=null||i===12||i>12&&!p.carry.includes(j))return;
  const y=2.14+sin(i+t*2)*.06;
  const colour=found.includes(j)?teal:gold;
  ring(x,y-.2,z,.005,.21,.139,colour,5);
  ring(x,y,z,.139,.21,.005,colour,5);
 });
 for(let j=0;j<12;j++){
  const a=PI*j/6,x=1+2.23*sin(a),z=9-2.23*cos(a);
  disc(x,z,.212,.212,found.includes(j)?teal:shadeStone,.11,7);
  if(found.includes(j))disc(x,z,.116,.116,gold,.12,7);
 }
 for(let i=0;i<5;i++){
  const a=t*.13+i*.24,x=-12+19*sin(a),z=-16+17*cos(a),y=9.7+i*.5;
  for(const s of [-1,1])tri([x,y,z],[x+.154,y,z+.21],[x+.21,y+.33+.24*sin(t*3+i),z+s*.74],0x65584a);
 }
}
g.AegeanTown={build,animate,portrait,sites,deliveries,outside:(x,z,r)=>x< -18.41+r||x>19.44-r||Math.abs(z)>21.25-r};
})(globalThis);
