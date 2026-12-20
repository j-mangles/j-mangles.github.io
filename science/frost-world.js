/* A fictional freshwater field station. All scenery and apparatus are built here. */
(function(lab){
"use strict";
const {sin,cos,PI,abs}=Math;
const snow=0xf4fcff,frost=0xb6d9eb,ice=0x91d2e5,water=0x237f9d,
 navy=0x18344c,metal=0x61859a,wood=0x985b3b,oak=0xbc7953,red=0xd74632,teal=0x06868c,
 gold=0xffb432,lamp=0xffe487,black=0x142331,green=0x30be87,sh=0x774c42;
let kit;
const view=lab.view={mode:"",hot:false,spread:0,load:0,width:0,height:2,part:0,phase:0,drop:-1,press:0,liquid:0,temp:0,lane:0,step:0,distance:0,steer:0};
const {sites}=lab;
lab.outside=(x,z,r)=>!(
 (abs(x)<=2.42-r&&z>=-15.9+r&&z<=18-r)||
 (abs(x)<=12.6-r&&(abs(z-7.7)<=3.65-r||abs(z+5.3)<=3.65-r))||
 (abs(x)<=3.75-r&&z>=-15.9+r&&z<=-11+r)
);
function cap(x,z,h,r){
 const {ring}=kit;
 ring(x,-.74,z,r,h+.74,r,wood,7);
 ring(x,h-.19,z,r+.015,.14,r+.015,metal,7);
 ring(x,h,z,r+.034,.084,r*.83,snow,7);
}
function crate(x,y,z,k=1){
 const {block}=kit;
 block(x,y,z,.73*k,.57*k,.55*k,gold);
 for(const s of [-1,1]){
  block(x+.237*k*s,y,z,.069*k,.588*k,.571*k,navy);
  block(x,y+.505*k,z,.742*k,.051*k,.559*k,wood);
 }
 block(x,y+.16*k,z+.281*k,.25*k,.204*k,.01,0xfaf3c9);
}
lab.build=function(tools){
 kit=tools;
 const {tri,quad,block,beam,disc,ring,solid,flat,shade,rand}=kit;
 const base=-.64;
 flat(0,0,base-2,258,255,water);
 // Leave an opening in the water mesh along the path of the model boat.
 for(const s of [-1,1])flat(s*66,0,base,120,245,water);
 flat(0,30,base,12,92,water);flat(0,-80,base,12,76,water);
 for(let j=0;j<560;j++){
  const x=rand()*88-44,z=rand()*92-62;
  if(abs(x)<5&&z< -16&&z> -42)continue;
  flat(x,z,base+.004+j*.000002,.41+rand()*3.41,.048+.33*rand(),[0x3eacc3,0x68c6d6,0x348aa5,0x90dce1,0x175f82][j%5]);
 }
 function pine(x,z,h){
  const r=h*.206;
  ring(x,0,z,.157,.3*h,.126,0x5b3b3d,5);
  for(let i=0;i<3;i++){
   const y=(.13+i*.223)*h,b=r*(1-i*.186),t=i===2?0:b*.24;
   ring(x,y,z,b,.426*h,t,i===0?0x145461:0x237164,6);
   ring(x,y+.075*h,z,b*.926,.369*h,t,snow,6);
  }
 }
 for(let i=0;i<34;i++){
  const a=2*PI*i/34,x=74*cos(a),z=73*sin(a),h=9+14*rand();
  ring(x,-1,z,24,h*.67,12,0x42769a,6,1,5);
  ring(x+5,h*.67-1,z,12,h*.4,2,0xcce6f6,6,1,2);
  if(i%4===0)for(let j=0;j<4;j++)ring(x+8*j,18+i%15,z,4+rand()*3,1+2*rand(),3.5,0xfdf7e7,6);
 }
 for(const s of [-1,1]){
  for(let j=0;j<16;j++){
   const z=j*5.6-54,x=s*(23.3+rand()*5);
   ring(x,-1.2,z,8.81,1.19,7.9,0x455777,8);
   ring(x,-.045,z,8.05,.58,7.35,snow,8);
   for(let k=0;k<3;k++)pine(x-4+rand()*8,z-2+rand()*4,3+rand()*7);
   if(j%2)ring(x-s*7.8,-.84,z,2.3,.65,2.12,ice,7);
  }
  for(let i=0;i<18;i++){
   const x=s*(7+rand()*10),z=-52+rand()*68;
   if(z> -10&&abs(x)<13)continue;
   ring(x,base-.11,z,.46+rand()*1.47,.206,.56+rand()*1.2,0xe1f6ff,6,.69);
  }
 }
 for(let i=0;i<20;i++)pine(i*2.01-19,26+rand()*4,4+rand()*6);
 ring(0,-1,30,22,1.1,21,snow,9,.5);
 // A painted lighthouse is visible from the arrival boardwalk and the launch.
 ring(0,-1,-48,9,1.34,7.41,0x496680,9);
 ring(0,.3,-48,7.66,.55,7.26,snow,9);
 for(const x of [-5,4,5.2])pine(x,-48+rand()*2,5+rand()*3);
 for(let i=0;i<5;i++)ring(0,.83+i*2.17,-48,2.56-i*.214,2.18,2.346-i*.214,i%2?red:snow,12);
 ring(0,11.62,-48,2.09,.38,2.32,navy,12);
 ring(0,12,-48,1.36,2,1.36,lamp,10);
 for(let i=0;i<10;i++){
  const a=i*PI/5;
  block(1.37*cos(a),12,-48+1.37*sin(a),.18,2,.18,navy);
  block(2.14*cos(a),12,-48+2.14*sin(a),.096,.85,.096,navy);
 }
 ring(0,14,-48,1.88,1.55,.1,red,10);
 block(0,15,-48,.13,2,.13,navy);block(0,.81,-45.48,1.12,2.39,.15,navy);
 // Planked docks with rope rails at their outer edges.
 function deck(x,z,w,d){
  block(x,-.39,z,w,.34,d,wood);
  const n=Math.ceil(d/.448);
  for(let j=0;j<n;j++){
   const v=z-d*.5+(j+.5)*d/n;
   block(x,-.076,v,w,.076,d/n-.015,shade(0xb07755,.88+rand()*.22));
   for(const s of [-1,1])flat(x+s*(w/2-.18),v,.009,.066,.062,navy);
  }
  for(const s of [-1,1]){
   flat(x+s*(w/2-.058),z,.013,.11,d,0xf5b133);
   for(let i=0;i<7;i++){
    const v=z+rand()*(d-.7)-d*.5;
    disc(x+s*(w/2-.12),v,.12+rand()*.29,.28+rand()*.47,0xf4f9fc,.022,8);
   }
  }
 }
 deck(0,14.675,4.84,6.65);deck(0,1.2,4.84,5.7);deck(0,-9.98,4.84,2.06);deck(0,-13.45,7.5,4.9);
 for(const z of [7.7,-5.3])for(const x of [-8.4,0,8.4])deck(x,z,8.4,7.30);
 function rail(x,z,x2,z2,n){
  let a;
  for(let i=0;i<=n;i++){
   const b=[x+(x2-x)*i/n,.76,z+(z2-z)*i/n];
   cap(b[0],b[2],.89,.126);
   if(a){
    const c=[(a[0]+b[0])/2,.54,(a[2]+b[2])/2];beam(a,c,.029,0xffdc97);beam(c,b,.029,0xffdc97);
   }
   a=b;
  }
 }
 for(const s of [-1,1]){
  rail(s*2.34,11.45,s*2.34,17.86,3);rail(s*2.34,-1.6,s*2.34,3.94,3);
  rail(s*3.63,-15.76,s*3.63,-11.14,2);
  for(const v of [-5.3,7.7]){
   rail(s*12.48,v-3.55,s*12.48,v+3.55,3);
   for(const a of [-1,1])rail(s*2.49,v+3.57*a,s*12.34,v+3.57*a,4);
  }
  for(const z of [-10.12,1.3,13]){
   const x=s*2.28;
   block(x,0,z,.105,2.4,.11,navy);
   block(x,2.33,z,.28,.46,.28,lamp);
   block(x,2.8,z,.45,.22,.45,navy,.3);
   block(x,3,z,.232,.096,.23,snow,.4);
  }
 }
 // Station roofs, windows, instruments and large physical numbers.
 const digits=["010110010010111","111001111100111","111001111001111","101101111001001"];
 sites.slice(0,4).forEach(({x,z},i)=>{
  const col=[red,teal,0xd27b18,0x315d97][i],s=x<0?-1:1;
  solid(x,z,4.2,1.38,1);solid(x,z-2.12,6.24,1.42,5);
  block(x,0,z-2.12,6.24,3.22,1.42,col);
  flat(x-.18,z+.3,.027,4.55,1.73,sh);
  for(let j=0;j<9;j++)block(x,.26+j*.329,z-1.398,6.23,.026,.043,shade(col,.6));
  for(const k of [-1,1]){
   block(x+k*1.84,1.05,z-1.37,1.68,1.62,.12,navy);
   for(let a of [-1,1])for(let b of [-1,1])block(x+k*1.84+a*.346,1.91+b*.334,z-1.299,.624,.59,.028,a===b?lamp:0xffbe4e);
   block(x+k*2.85,0,z+.67,.195,3.37,.2,wood);solid(x+k*2.85,z+.67,.19,.2,3.3);
   beam([x+k*2.85,2.42,z+.67],[x+k*2.04,3.29,z+.67],.08,wood);
   const top=[x,4.88,z+1.18],edge=[x+k*3.48,3.21,z+1.18];
   quad(top,edge,[edge[0],edge[1],z-3.4],[x,4.88,z-3.4],snow);
   beam(top,edge,.132,navy,6);
   tri([x,4.86,z-1.46],[x,3.13,z-1.46],[x+k*3.17,3.13,z-1.46],col);
   block(x+k*3.44,3.08,z-1.14,.138,.14,4.62,frost);
   block(x+k*1.7,0,z,.19,.92,.97,navy);
   block(x+k*1.45,.14,z,.56,.24,.49,oak);
  }
  block(x,3.06,z+.68,5.89,.24,.2,wood);
  block(x,3.01,z+1.09,1.37,1.38,.12,navy);
  for(let j=0;j<15;j++)if(digits[i][j]==="1")block(x+(j%3-1)*.196,4.085-Math.floor(j/3)*.232,z+1.169,.203,.237,.042,0xffeea9);
  block(x,.8,z,4.2,.134,1.38,oak);block(x,.92,z,4.2,.08,1.38,0xe3ebe3);
  block(x,.736,z+.673,4.22,.14,.046,col);
  block(x,0,z-1.34,1.22,2.65,.132,navy);
  block(x,1.07,z-1.247,.981,1.32,.04,0x3c5269);
  const a=x-s*3.56;
  block(a,0,z+.44,.082,4.43,.083,navy);solid(a,z+.44,.088,.09,4.42);
  tri([a,4.35,z+.44],[a,3.36,z+.44],[a-s*1.31,3.98,z+.49],col);
  ring(a,4.37,z+.44,.108,.16,.073,gold,7);
  if(i%2===0){
   block(x+s*2.04,3.86,z-2.02,.42,1.77,.42,0x415061);
   block(x+s*2.04,5.61,z-2.02,.56,.16,.56,snow);
  }
  crate(x+s*4.34,.04,z+2.63,1.24);solid(x+s*4.34,z+2.63,.93,.69,.8);
 });
 for(const s of [-1,1]){
  cap(1.91*s,-15.73,1.68,.18);
  block(s*1.91,1.73,-15.73,.38,.28,.38,gold);
 }
 block(0,0,-14.79,1.61,1.02,.62,navy);
 block(0,1,-14.79,1.67,.153,.72,teal);solid(0,-15.18,1.6,1.46,1.2);
 for(let j=-2;j<=2;j++)block(.26*j,1.12,-14.67,.13,.11,.13,j===2?red:snow);
};
function sphere(x,y,z,r,c,stretch=1){
 const {ring}=kit;
 for(let j=0;j<8;j++){
  const a=PI*(j/8-.5),b=a+PI/8;
  ring(x,y+sin(a)*r*stretch,z,r*cos(a),(sin(b)-sin(a))*r*stretch,r*cos(b),c,12);
 }
}
function cup(x,y,z,w,h,col){
 const {ring,block}=kit;
 ring(x,y,z,w,h,w,col,16);
 ring(x,y+h,z,w*1.052,.023,w*1.052,frost,16);
 ring(x,y+h+.02,z,w*.94,.009,w*.94,col,16);
 for(let j=1;j<5;j++)block(x+w*.34,y+j*.18*h,z+w*.956,.12,.018,.018,navy);
}
function heat(t){
 const {ring,block}=kit;
 for(let s of [-1,1]){
  const x=s===-1?-8.95:-8.04;
  cup(x,1,7,.37,.73,s===1?0xf9a575:0x79ccf0);
  block(x,1,7.373,.54,.57,.035,s===1?0xfce0a9:0xb6eef7);
  if(view.spread)for(let j=0;j<27;j++){
   const u=Math.min(1,view.spread*(s===1?.34:.113));
   const a=j*2.4+t*(s===1?1.42:.4),h=.505-.229*u+u*.208*cos(j*2.9+t*(s===1?2.1:.52));
   ring(x+sin(a)*.223*u,1+h,7.421,.024,.039,.024,0x44238a,5);
  }
 }
 const x=-6.41,r=view.hot?.55:.317;
 ring(x,1,7,.48,.29,.48,view.hot?red:0x3096c1,10);
 ring(x,1.26,7,.287,.58,.287,0xbbe6ef,10);ring(x,1.84,7,.28,.17,.119,frost);
 ring(x,2.01,7,.116,.17,.116,0x44729c);
 ring(x,2.11,7,.135,.19,.208,red);
 sphere(x,2.18+r*.95,7,r,0xf84837,1.08);
}
function solidLab(){
 const {block,ring,disc}=kit;
 const s=lab.samples[view.part];
 block(6.49,1,7,1.21,.234,.89,navy);ring(6.49,1.235,7,.5,.084,.49,metal,12);
 block(6.49,1.047,7.458,.72,.139,.035,0x5ee6c2);
 for(let i=0;i<3;i++)block(6.22+.15*i,1.071,7.481,.058,.083,.009,navy);
 const level=.45+(view.phase===2?s.end:s.start)*.012;
 block(8.45,1,7,.76,.081,.73,navy);
 block(8.45,1.081,7-.22,.536,1.62,.038,frost);
 for(let a of [-1,1])block(8.45+a*.252,1.081,7,.036,1.62,.44,metal);
 block(8.45,1.081,7,.47,level,.38,0x5dbbdd);
 for(let j=0;j<13;j++)block(8.62,1.13+j*.121,7.207,.14,.013,.046,navy);
 const x=view.phase===2?8.41:6.49,y=view.phase===2?1.23:1.32;
 const k=.22+s.v*.005;
 if(view.phase)block(x,y,view.phase===2?7.246:7,k,k,k,s.colour);
 for(let j=0;j<4;j++)disc(7.32,7-j*.14,.052,.061,gold,1.004);
}
// The same open hull appears in the test basin and on the lake.
function surface(x,z,y,w,d,left,right,far,near,col){
 const a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2;
 function patch(x1,x2,z1,z2){
  if(x2>x1&&z2>z1)kit.flat((x1+x2)/2,(z1+z2)/2,y,x2-x1,z2-z1,col);
 }
 patch(left,a,far,near);patch(b,right,far,near);patch(a,b,far,c);patch(a,b,e,near);
}
function boat(x,y,z,k,w,h,n){
 const {block}=kit,m=lab.hull(w,h,n);
 if(!w){sphere(x,y+.277*k,z,.24*k,0xc95332);return}
 const a=.99*k,b=w*.165*k,c=h*.165*k,f=.056*k;
 const bottom=y-c*Math.min(1.28,m.draft);
 if(z< -15)surface(x,z,y-.013,a-f,b-f,-6,6,-42,-16,water);
 else if(!m.sunk)surface(x,z,y,a-f,b-f,x-1.12,x+1.12,z-.58,z+.58,0x63cbd4);
 else kit.flat(x,z,y,2.23,1.16,0x63cbd4);
 block(x,bottom,z,a,f,b,red);
 for(const s of [-1,1]){
  block(x+s*(a-f)/2,bottom,z,f,c,b,0xd26442);
  block(x,bottom,z+s*(b-f)/2,a,c,f,0xe47549);
  block(x,bottom+c,z+s*(b-f)/2,a,.014*k,f,0xffb967);
 }
 for(let i=0;i<n;i++)crate(x+(i%4-1.5)*k*.209,bottom+f+k*.135*Math.floor(i/8),z+(((i>>2)%2)-.5)*k*.164,k*.231);
}
function boatLab(){
 const {block,ring,flat}=kit;
 const x=-8.93,z=-6;
 block(x,1,z,.69,.1,.54,navy);
 for(let j=0;j<(view.poured??0);j++){
  const s=lab.liquids[j];
  block(x,1.11+j*.33,z,.56,.323,.42,s.colour);
  block(x-.24,1.12+j*.33,z+.219,.044,.29,.012,0xffecb3);
 }
 for(let i of [-1,1])block(x+.3*i,1.1,z,.038,1.69,.489,0xc0edff);
 if(view.drop>=0){
  const {level,colour}=lab.drops[view.drop];
  const y=1.11+.33*level+(level===0?.103:0);
  if(view.drop===2)sphere(x,y,z+.25,.122,colour);
  else if(view.drop===3)ring(x,y-.09,z+.245,.16,.17,.16,colour,6);
  else block(x,y-.062,z+.25,.27,.127,.13,colour);
 }
 const b=-6.93;
 block(b,1,z,2.29,.112,1.23,navy);
 for(const s of [-1,1])block(b,1.11,z+.558*s,2.23,.56,.046,0x319da9);
 for(const s of [-1,1]){
  block(b+1.12*s,1.11,z,.044,.64,1.18,frost);
  block(b,1.641,z+s*.58,2.28,.047,.073,frost);
 }
 if(!view.width)flat(b,z,1.676,2.22,1.08,0x63cbd4);
 boat(b,1.678,z,1.18,view.width,view.height,view.load);
}
function iceLab(t){
 const {block,ring,beam}=kit;
 for(let i of [0,1]){
  const x=6.05+i*.777,len=1.07-(view.press?i?.023:.555:0);
  block(x,1,-6,.63,.13,.57,navy);ring(x,1.13,-6,.069,.21,.069,metal);
  block(x,1.31,-6,.454,len,.353,i?0x288ab4:0xb6e0ee);
  for(const s of [-1,1])block(x+s*.237,1.305,-6,.035,1.23,.38,metal);
  block(x,1.31+len,-6,.465,.091,.381,black);
  block(x,1.40+len,-6,.112,.583,.14,frost);block(x,1.94+len,-6,.61,.081,.398,red);
  for(let j=0;j<12;j++){
   const a=j*2.4+t;
   const y=1.32+len*(.06+.88*j/12);
   ring(x+.17*sin(a),y,-5.808,.027,.032,.027,i?snow:0xc04e37,5);
  }
 }
 const x=8.55;
 block(x,1,-6,1.62,.1,1.12,navy);
 for(let i=0;i<4;i++)block(x,1.1+.203*i,-6,1.53,.199,1,[0x12668c,0x1c83ae,0x2595bd,0x52c1d2][i]);
 if(view.temp===2){
  for(let i=-1;i<2;i++)block(x+i*.498,1.906,-6,.488,.134,.989,frost);
  block(x,2.034,-6,.536,.44,.539,0xb4edff);
 }else ring(x,1.914,-6,.72,.02,.706,0x83e5ee,12,.57);
 block(x-.56,1.12,-5.458,.048,.889,.07,snow);
 block(x-.56,1.12,-5.416,.036,[.76,.415,.184][view.temp],.022,red);
}
const route=[-1,1,0,-1];
lab.lanes=route;
lab.animate=function(t,found,p){
 const {ring,block,flat,beam,disc}=kit;
 heat(t);solidLab();boatLab();iceLab(t);
 for(let i=0;i<4;i++){
  const {x,z}=sites[i];
  ring(x,2.77,z+.772,.121,.208,.117,found.includes(i)?green:gold,7);
 }
 for(let i=0;i<66;i++){
  const x=sin(i*1.653)*14,z=(i*2.455)%33-14;
  if(abs(x)<3||Math.hypot(x-p.x,z-p.z)<3)continue;
  const v=5.8-(i*.723+t*.49)%5.8;
  block(x+.25*sin(t+i),v,z,.033,.027,.031,snow);
 }
 for(let j=0;j<49;j++)if(abs(sin(j*2.391))>.49)flat(12*sin(j*2.391),-43+j*.73,-.628,.37+.23*sin(t*1.8+j),.061,0x8feafa);
 const active=view.sailing;
 const step=active?view.distance:0,lane=active?view.steer:0;
 const k=active?1.75:1.49;
 boat(lane*3,-.627,-17.9-step*5.1,k,active?view.ship[0]:5,active?view.ship[1]:2.5,active?view.step:0);
 for(let i=active?view.step:0;i<4;i++){
  const z=-23-i*5.1;
  for(let j=-1;j<=1;j++){
   const x=j*3;
   if(j===route[i]){
    ring(x,-.67,z,.59,.205,.53,navy,10);crate(x,-.46,z,.84);
    beam([x-.373,-.46,z],[x-.373,.89,z],.027,navy);
    block(x-.17,.6,z,.47,.27,.04,gold);
    if(i===(active?view.step:0))ring(x,.978+.084*sin(t*1.78),z,.001,.27,.201,gold,6);
   }else{
    ring(x,-.9,z,1.32,.573,.971,ice,7,1.22);
    ring(x,-.33,z,.966,.15,.87,snow,7,1.21);
    ring(x+.22,-.21,z-.08,.599,.309,.29,frost,5);
   }
  }
 }
};
lab.portrait=(i,aspect)=>{
 const wide=aspect>1.12,centre=wide?.47:.204;
 if(i===4){
  // Widen the view at landfall so the cargo and lighthouse are both visible.
  if(view.step===4)return {x:-5,y:1.35,z:-33.9,yaw:.45,pitch:-.15,show:false,scale:Math.min(1.04,(wide?.44:.394)/aspect),center:wide?.39:.354};
  const z=-17.9-view.distance*5.1;
  return {x:view.steer*1.38,y:3.23,z:z+3.77,yaw:0,pitch:wide?.554:.473,show:false,scale:Math.min(.78,.756/aspect),center:wide?.318:.214};
 }
 const site=sites[i],mode=view.mode;
 let dx=0,dist=3.17,aim=1.66,y=2.07;
 if(i===0&&mode==="dye"){dx=-.83;dist=2.54;aim=1.37;y=1.56}
 if(i===0&&mode==="balloon"){dx=1.12;aim=2.14;dist=3.14}
 if(i===1){dx=-.16;dist=3.57}
 if(i===2&&mode==="boat"){dx=.55;dist=2.53;y=3.2;aim=1.592}
 if(i===2&&mode==="layers"){dx=-1.24;dist=2.28;aim=1.93}
 if(i===3&&mode==="freeze"){dx=.98;dist=2.3;aim=1.78;y=2.66}
 if(i===3&&mode==="press"){dx=-1;dist=2.54;aim=1.984}
 const scale=wide?Math.min(.545,.89/aspect):Math.min(.682,.426/aspect);
 return {x:site.x+dx+(wide?.196*dist/scale:0),y,z:site.z+dist,yaw:0,pitch:Math.atan2(y-aim,dist),center:centre,scale,show:false};
};
})(globalThis.FrostLake);
