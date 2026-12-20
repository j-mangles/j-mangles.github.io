/* Companion sheet values and simplified, repeatable classroom models. */
(function(g){
"use strict";
const samples=[
 ["A","Aluminum",2.70,12,42,0xb2cad6],["B","Cork",.24,25,35,0xc37c43],
 ["C","Copper",8.96,7,52,0xdd7441],["D","Acrylic",1.18,15,46,0x854dbe],
 ["E","Steel",7.9,9,41,0x62758e],["F","Pine",.50,22,43,0xcf9d60]
].map(([id,name,rho,v,start,colour])=>({id,name,rho,v,start,end:start+v,mass:+(v*rho).toFixed(2),colour}));
// The model keeps these layers separate. Some real liquids would mix.
const liquids=[
 ["Honey",1.42,0xc37613],["Dish soap",1.05,0x48b085],["Water",1,0x298dd9],
 ["Vegetable oil",.92,0xeba934],["Rubbing alcohol",.88,0xde4055]
].map(([name,rho,colour])=>({name,rho,colour}));
const drops=[["Cork",.24,0xffc580],["Cap piece",.90,0x233969],["Grape",1.10,0x482258],["Steel nut",7.90,0x566075]]
 .map(([name,rho,colour])=>({name,rho,colour,level:liquids.filter(l=>l.rho>rho).length}));
// Ideal rectangular open box. It floods when the rim reaches the waterline.
// All hulls use 36 g of the same clay (20 cubic centimetres of material).
function hull(width,height,cargo=0){
 const v=width?width*height*6:20,mass=36+5*cargo;
 return {v,mass,rho:mass/v,sunk:mass>=v,capacity:Math.max(0,Math.ceil((v-36)/5)-1),draft:mass/v};
}
const sites=[[-7.5,7,"Heat lab"],[7.5,7,"Solids lab"],[-7.5,-6,"Boat lab"],[7.5,-6,"Ice lab"],[0,-14,"Launch dock"]].map(([x,z,name])=>({x,z,name}));
const fresh=()=>({x:0,z:15.6,yaw:0,first:true,found:[],tokens:[],selected:0,
 pred:"",heat:[],tested:[],shots:[],views:[],syringe:[],water:[],trials:[],ball:false,launched:false,notes:Array(6).fill("")});
function valid(s){
 const ids=(a,n)=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<n);
 return typeof s.first==="boolean"&&ids(s.found,4)&&ids(s.tokens,0)&&ids([s.selected],5)&&ids(s.heat,2)&&ids(s.tested,6)&&ids(s.shots,4)&&ids(s.views,2)&&ids(s.syringe,2)&&ids(s.water,3)&&
  ["","Cold","Hot","Same"].includes(s.pred)&&typeof s.launched==="boolean"&&typeof s.ball==="boolean"&&Array.isArray(s.notes)&&s.notes.length===6&&s.notes.every(t=>typeof t==="string"&&t.length<=2000)&&
  Array.isArray(s.trials)&&s.trials.length<=12&&s.trials.every(t=>Array.isArray(t)&&t.length===2&&[3,4,5,6].includes(t[0])&&[2,2.5,3].includes(t[1]));
}
const lake=g.FrostLake={key:"frost-lake-lab-1",sites,samples,liquids,drops,hull,valid,fresh,pitch:i=>i===4?.27:.055};
lake.best=p=>p.trials.slice().sort((a,b)=>hull(...b).capacity-hull(...a).capacity)[0];
})(globalThis);
