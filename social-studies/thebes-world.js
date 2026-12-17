/* A compact interpretation of the route in the Field Historian’s Journal.
   Distances, pigments, furniture and surviving masonry are illustrative. */
(function(g){
"use strict";
const {sin,cos,PI,abs}=Math;
const sites=[
 [-13.6,19.5,"Nile quay"],[-9,11.5,"Kemet fields"],[-13.6,3,"Cargo barge"],
 [5,16,"Barter market"],[10,9,"Scribe’s court"],[7,1,"Workshop"],
 [0,-16.2,"Column hall"],[0,-25,"Sanctuary"],[0,-11.7,"Hall gate"],[0,-21,"Inner gate"]
].map(([x,z,name])=>({x,z,name}));
const height=z=>Math.max(0,Math.min(1.54,(-z-5)*.07));
const level=g.Thebes={sites,height,key:"thebes-field-1",build,animate,portrait,role:2,ruins:false,
 pitch:i=>[.22,-.04,-.08,.1,.23,-.08,-.17,-.06,-.12,-.04][i],
 outside(x,z,r){
  return z>25-r||x< -14.9+r||abs(x)>16-r||z< -27+r||
   (z< -4.4+r&&abs(x)>10.6-r)||(z< -21+r&&abs(x)>4.8-r)||
   (this.role===0&&z< -12+r)||(this.role===1&&z< -21.3+r);
 }};
const blue=0x174971,red=0xc44528,teal=0x119792,gold=0xf9b538,sand=0xe2ad65,
 ivory=0xffe8b2,wood=0x874929,brick=0xc58851,ink=0x242639,skin=0x994d2e;
let kit;
function build(tools){
 kit=tools;
 const {tri,quad,flat,block,ring,beam,disc,solid,jar,rand,shade}=tools;
 const ruins=level.ruins;
 const paint=(c,k=1)=>shade(ruins?0xba9367:c,k);
 function wall(x,z,w,h,d,c,lift=0,taper=1){
  block(x,lift,z,w,h,d,c,taper);solid(x,z,w,d,lift+h);
 }
 function cast(x,z,w,d,h,c=0xb37848,y=.036){
  const a=x-w/2,b=x+w/2,u=z-d/2,v=z+d/2,dx=-h*.56,dz=h*.32;
  quad([a,y,u],[a,y,v],[a+dx,y,v+dz],[a+dx,y,u+dz],c);
  quad([a,y,v],[b,y,v],[b+dx,y,v+dz],[a+dx,y,v+dz],c);
 }
 // Mudbrick streets, sandstone cliffs, floodplain and river.
 flat(0,0,-.65,310,300,0x168f9f);
 flat(47,0,0,124,152,0xdb9551);
 flat(-72,0,-.03,80,170,0xcc8244);
 flat(0,6,.008,30,47,0xecba76);
 for(let i=0;i<42;i++){
  const a=i*PI/21,x=sin(a)*68,z=cos(a)*67;
  if(x< -8&&x> -43)continue;
  const h=5+rand()*16;
  ring(x,-1,z,16,h,9,0xc16c3f,7,1,4);
  ring(x+4,h-1,z,9,h*.25,7,0xd98948,7);
 }
 for(let i=0;i<155;i++){
  const x=rand()*30-15,z=rand()*31-4;
  disc(x,z,.22+rand(),.21+rand()*.6,i%2?0xe5ae68:0xf2c47d,.012+.00006*i,6);
 }
 for(let j=0;j<46;j++)block(-14.99,-.8,j-18,.36,.84,.986,shade(0xbd804f,.9+rand()*.25));
 for(let i=0;i<215;i++)flat(-15.3-rand()*16,rand()*88-44,-.634+1e-5*i,.13+rand()*.61,.3+rand()*3,[0x6ececb,0x309ea8,0xffeaba][i%3]);
 flat(0,10,.024,5.19,30,0xc99259);
 for(let i=-1;i<=1;i++)for(let j=0;j<22;j++){
  flat(i*1.7,24.5-j*1.36,.027,1.675,1.335,shade(0xf2ce90,.92+rand()*.09));
 }
 function palm(x,z,h){
  const a=h*.075,r=h*.037;
  if(abs(x)<16&&z<25&&z> -5){solid(x,z,.52,.52,h);cast(x,z,.42,.42,h);disc(x-h*.55,z+h*.33,h*.34,h*.22,0xae7a46,.039)}
  ring(x,0,z,r,h,r*.66,0x93512c,7,1,a);
  for(let j=0;j<9;j++)ring(x+a*j/9,h*j/9,z,r*(1.13-j*.035),.19,r*.65,0xaf6638,7);
  for(let j=0;j<11;j++){
   const b=2*PI*j/11,k=h*(.39+.15*rand()),t=sin(b)*k,s=cos(b)*k;
   const base=[x+a,h,z],tip=[x+a+t,h+(j%3===0?.07:-.25)*k,z+s],
    m=[x+a+t*.56,h+.32*k,z+s*.56],col=[0x519138,0x257354,0x377343,0x719535][j%4];
   for(const side of [-1,1]){
    const p=[m[0]+side*s*.128,m[1]-.45,m[2]-side*t*.128];
    tri(base,m,p,shade(col,1.14));tri(tip,m,p,shade(col,side===1?.94:.81));
   }
  }
  for(const s of [-1,1])ring(x+a+s*.24,h-.67,z,.11,.66,.18,0xaa471e,6);
 }
 for(const v of [[-4.1,18,5.8],[9,20.6,5.9],[-12.1,15.1,5],[-14.62,10.9,6],[-6.3,1.95,6.3],[4.6,7,5.8],[14.1,12,5.4],[11.9,23,5.8],[-10,-3,5.3],[12.5,-2.4,6]])palm(...v);
 for(let i=0;i<11;i++)palm(-33-rand()*3,6*i-28,4+rand()*4);
 for(let i=0;i<12;i++){
  const x=i%2?17.9:-9.8,z=i%2?i*2.92-10:28;
  block(x+(i%2?0:i*2),0,z,4,2.5+rand()*3,5,shade(brick,1+rand()*.17),.94);
 }
 function house(x,z,w,h,d){
  wall(x,z,w,h,d,brick,0,.96);cast(x,z,w,d,h);
  block(x,h,z,w+.04,.21,d+.06,0xebb075);
  block(x,h-.24,z+d/2,w,.13,.1,ivory);
  block(x,0,z+d/2,1.22,2.17,.12,0x532e22);
  for(const s of [-1,1]){
   block(x+s*.708,0,z+d/2,.17,2.32,.18,sand);
   block(x+s*w*.32,1.66,z+d/2,.52,.63,.1,0x503225);
   for(let j=-1;j<=1;j++)block(x+s*w*.32+j*.14,1.66,z+d/2+.07,.05,.64,.052,wood);
  }
  for(let j=0;j<6;j++)block(x+w*(j-2.5)/7,h-.12,z+d*.51,.12,.13,.49,wood);
 }
 house(12,16.9,4.7,3.3,4.2);house(13.6,4.7,4,3.8,4);house(6,12,4,3.3,2.3);
 house(6.6,-1.95,5.4,4.1,3.3);house(-8, -2,5.6,3.3,3.1);
 // Stepped flood gauge and limestone barge with raised ends and a square sail.
 for(let j=0;j<5;j++)block(-14.95-j*.46,-.72,19.5,.47,.84-j*.148,3.3,sand);
 wall(-14.72,19.5,.45,2.13,.43,ivory);
 for(let i=1;i<11;i++)block(-14.72,i*.19,19.5,.47,.047,i%2?.25:.45,i>7?red:i<4?blue:teal);
 function boat(x,z,k){
  for(const s of [-1,1]){
   const a=[x+s*1.22*k,-.69,z-3.5*k],b=[x+s*1.22*k,-.69,z+3.5*k];
   const c=[x+s*1.76*k,.28,z+3.5*k],d=[x+s*1.76*k,.28,z-3.5*k];
   quad(a,b,c,d,s===1?wood:brick);beam(c,d,.11,gold);
   for(const t of [-1,1]){
    const e=[x,1.17,z+t*5.62*k],f=t===1?c:d;
    tri(t===1?b:a,f,e,wood);tri(e,f,[x,.28,z+t*3.5*k],brick);beam(f,e,.1,gold);
   }
  }
  block(x,.15,z,3.5*k,.13,7*k,0xc97836);
  beam([x,.25,z],[x,7.7*k,z],.12,wood);
  const pos=(u,v)=>[x+(u*1.61+sin(v*PI)*.62)*k,(7.25-4.35*v)*k,z+u*2.81*k];
  for(let i=0;i<6;i++){
   const u=i/3-1;
   for(let j=0;j<6;j++)quad(pos(u,j/6),pos(u+1/3,j/6),pos(u+1/3,(j+1)/6),pos(u,(j+1)/6),j===1||j===5?red:shade(ivory,1-j*.03));
  }
  for(const v of [0,1])beam(pos(-1.14,v),pos(1.14,v),.095,wood);
  for(const s of [-1,1]){
   beam([x,7.5*k,z],[x,1.17,z+s*5.6*k],.029,wood);
   for(let i=0;i<2;i++)block(x+s*.76*k,.29,z+(1.03+1.49*i)*k,1.45*k,.72*k,1.4*k,ivory);
  }
 }
 boat(-17.73,3,1);boat(-25,22,.79);boat(-27,-17,.86);
 // A field with a dark silt bed and a channel connected to the shaduf.
 flat(-9,10.4,.043,7.15,5.25,0x654630);solid(-8.7,10.1,6.8,3.3,.6);
 flat(-12.84,11.54,.047,4.32,.64,0x28899c);
 for(let i=0;i<10;i++){
  flat(-11.55+i*.63,9.96,.054,.49,3.6,0x7e9c32);
  for(let j=0;j<13;j++){
   const x=-11.55+i*.63,z=j*.26+8.3,h=.37+rand()*.43;
   for(let s of [-1,1])tri([x-.12,.054,z],[x+.12,.054,z],[x+s*.18,h,z+.05],s===1?0x579039:0xa3bf38);
   ring(x,h*.7,z,.068,.24,.022,0xe5ba37,4);
  }
 }
 for(let s of [-1,1])beam([-9+s*.57,.04,11.35],[-9,2.32,11.35],.092,wood);
 // Traders, writing palettes and pigment pots.
 function person(x,z,k,c,hair,seat=false){
  const y=seat?.32:0,b=seat?.37:.78;
  disc(x-.25,z+.19,.56,.31,0x945939,.056);
  solid(x,z,.58,.53,1.7);
  for(const s of [-1,1]){
   if(seat)beam([x+s*.12,b,z],[x+s*.3,.21,z+.46],.135,ivory);
   beam([x+s*.13,b,z],[x+s*.12,.08,z+y],.111,k);
   block(x+s*.12,.048,z+y+.05,.19,.12,.3,k);
  }
  ring(x,b-.23,z,seat?.47:.36,.38,.25,ivory,8,.74);
  ring(x,b+.1,z,.256,.467,.35,c,8,.69);
  ring(x,b+.49,z,.365,.103,.243,teal,9,.75);
  ring(x,b+.56,z,.299,.05,.24,gold,9,.78);
  ring(x,b+.6,z,.212,.38,.238,k,9);
  ring(x,b+.87,z,.265,.21,.19,hair,9);
  for(const s of [-1,1]){
   block(x+s*.207,b+.69,z-.03,.109,.29,.345,hair);
   block(x+s*.086,b+.782,z+.212,.049,.054,.034,ink);
   beam([x+s*.277,b+.491,z],[x+s*.374,b+.17,z+.065],.096,k);
   beam([x+s*.374,b+.17,z+.065],[x+s*.169,b+.213,z+.336],.078,k);
   ring(x+s*.19,b+.149,z+.316,.091,.065,.09,gold,6);
  }
  block(x,b+.687,z+.21,.086,.023,.031,0x522a1b);
 }
 person(-10.4,24.2,skin,ivory,ink);person(-5.35,11.4,0x75361f,red,ink);
 person(-12.22,1.7,0x703b21,ivory,ivory);person(5.51,14.93,skin,teal,ink);
 person(10,8.46,0x783920,ivory,ink,true);person(9.05,.44,skin,ivory,ink);
 person(2.19,-1.32,0x793a24,ivory,ivory);
 for(const [x,z] of [[-10.4,21.9],[-11.15,21.9],[6.9,16.6],[7.67,16.55],[12.5,10.7],[-11,1.6],[-6.45,5.05]])jar(x,z,.75);
 for(const s of [-1,1])for(const j of [-1,1])beam([5+s*2,.01,15.43+j*1.57],[5+s*2,3.04,15.43+j*1.57],.073,wood);
 for(let i=0;i<10;i++){
  const a=2.76+i*.448,c=i%2?ivory:red;
  quad([a,3.04,13.72],[a+.448,3.04,13.72],[a+.448,2.9,17.2],[a,2.9,17.2],c);
  tri([a,2.9,17.2],[a+.448,2.9,17.2],[a+.224,2.59,17.2],c);
 }
 flat(4.16,15.93,.048,4.51,3.45,0xb37a43);
 wall(5,16,3.22,.74,.82,wood);
 for(const s of [-1,1])jar(5+s*1.16,16,.46,.75);
 flat(10,8.84,.059,2.6,2.15,red);
 wall(10,9.22,2.43,.437,.71,wood);
 flat(10,9.22,.449,1.1,.63,ivory);
 for(let i=0;i<5;i++)flat(10,9.03+i*.087,.453,.6+rand()*.33,.025,ink);
 for(const j of [0,1])ring(10.73,.44,9.07+.27*j,.103,.08,.103,j?ink:red);
 beam([10.39,.46,9.25],[10.12,1.07,8.71],.02,0xeac475);
 for(const j of [-1,1])block(9.1+j*.066,.44,9.22+j*.105,.43,.052,.16,ivory,.72);
 // An 18-square wall study. The figure faces sideways with shoulders facing us.
 const gx=7,gz=.146;
 wall(7,0,3.48,3.83,.25,0xffe3a2);
 for(let j=0;j<=18;j++)block(gx,.18+j*.18,gz,3.24,.013,.01,0xc27654);
 for(let j=-9;j<=9;j++)block(gx+j*.18,.18,gz,.014,3.24,.01,0xc27654);
 function mural(x,y,z,k,col){
  function polygon(c,...pts){
   const p=pts.map(([u,v])=>[x+u*k,y+v*k,z]);
   for(let j=2;j<p.length;j++)tri(p[0],p[j-1],p[j],c);
  }
  polygon(col,[-.29,0],[-.11,0],[.05,.86],[-.1,.86]);
  polygon(col,[.3,0],[.42,0],[.12,.92],[-.04,.92]);
  for(let s of [-.2,.36])polygon(col,[s-.23,0],[s+.06,0],[s+.06,.091],[s-.062,.091]);
  polygon(col,[-.13,.72],[.16,.72],[.27,1.34],[-.26,1.34]);
  polygon(col,[-.25,1.34],[-.43,.99],[-.34,.93],[-.14,1.21]);
  polygon(col,[-.34,.93],[-.61,1.24],[-.67,1.19],[-.42,.93]);
  polygon(col,[.16,1.33],[.26,1.34],[.42,.78],[.33,.78]);
  polygon(col,[-.06,1.32],[.077,1.32],[.068,1.58],[-.087,1.58]);
  polygon(col,[-.13,1.44],[.103,1.48],[.097,1.79],[-.149,1.79],[-.207,1.57],[-.138,1.57]);
  z+=.009;
  polygon(paint(ivory),[-.31,.57],[.18,.57],[.155,.912],[-.13,.912]);
  polygon(paint(blue),[-.164,1.716],[.024,1.71],[.05,1.41],[.174,1.41],[.13,1.775],[.039,1.86],[-.109,1.834]);
  polygon(ink,[-.141,1.627],[-.054,1.605],[.004,1.646],[-.086,1.664]);
  polygon(paint(teal),[-.19,1.357],[0,1.213],[.19,1.357]);
 }
 mural(7,.18,.17,1.8,0xa64224);mural(5.81,.18,.17,.66,0xb64d30);
 for(let j=0;j<4;j++)ring(6.59+.32*j,.022,.57,.14,.21,.157,[teal,red,gold,blue][j]);

 // Temple axis. A ramp, lowered roofs and successively darker surfaces
 // make the change from courtyard to shrine visible from either camera.
 function path(z,u,col){
  const y=height(z)+.04,h=height(u)+.04;
  for(let i=-4;i<=4;i++){
   const x=i*2.6;
   quad([x-1.3,y,z],[x+1.3,y,z],[x+1.3,h,u],[x-1.3,h,u],shade(col,i===0?1.1:i%2?.98:1));
  }
  for(const s of [-1,1]){
   const x=s*1.22;
   quad([x-.052,y+.008,z],[x+.052,y+.008,z],[x+.052,h+.008,u],[x-.052,h+.008,u],paint(gold,Math.min(1,1.2+y*-.59)));
  }
 }
 path(-4,-5,0xf4ce91);path(-5,-12,0xedc183);path(-12,-21,ruins?0xd3aa75:0x926544);path(-21,-27.5,ruins?0xb69066:0x604033);
 function column(x,z,base,h,k,light,broken){
  const w=.58*k,c=(a,b=1)=>paint(a,light*b),L=ruins&&broken?h*.46:h;
  solid(x,z,w*1.93,w*1.93,L+base);
  ring(x,base,z,w*1.39,.31,w*1.22,c(sand),10);
  ring(x,base+.31,z,w,L-.31,w*.88,c(0xf3c67f),10);
  if(!ruins){
   for(const [dy,col] of [[.34,blue],[.48,teal],[.62,gold],[1.98,red],[2.14,blue],[2.28,teal],[2.42,gold]]){
    ring(x,base+dy,z,w*1.016,.14,w*1.016,c(col),10);
   }
   for(let j=0;j<10;j++){
    const a=j*PI/5,b=a+PI/5,at=(t,y,r=1)=>[x+w*cos(t)*r,base+y,z+w*sin(t)*r];
    tri(at(a,.73),at(b,.73),at((a+b)*.5,1.79),c(j%2?red:teal));
   }
  }
  if(ruins&&broken)return;
  ring(x,base+h-.62,z,w*.91,.64,w*1.41,c(teal),10);
  ring(x,base+h-.77,z,w*.93,.19,w*.94,c(red),10);
  ring(x,base+h-.09,z,w*1.42,.16,w*1.42,c(gold),10);
  block(x,base+h,z,w*2,.29,w*2,c(blue));
 }
 for(const s of [-1,1]){
  const x=s*6.9;
  wall(x,-5.22,10.2,10.15,3.2,paint(0xe8b46e),0,.82);
  cast(x,-5.22,10.2,3.2,10);
  for(const [y,c,h] of [[9.37,red,.18],[9.56,teal,.19],[9.76,blue,.35],[10.11,gold,.22]])block(x,y,-5.22,8.71,h,2.99,paint(c));
  if(!ruins){
   for(const j of [-1,1]){
    const f=x+j*3.06;
    beam([f,0,-3.28],[f,12.98,-3.28],.102,wood);
    ring(f,12.91,-3.28,.18,.56,0,gold);
    const c=j===1?red:blue;
    quad([f,12.58,-3.27],[f+2.19,12.3,-2.92],[f+2.19,9.74,-2.92],[f,10.13,-3.27],c);
    tri([f+2.19,9.74,-2.92],[f+1.32,9.93,-3.1],[f+2.54,8.84,-2.78],c);

   }
   // Recessed painted panels with processional figures.
   block(x,1.18,-3.69,5.51,7.6,.35,0xefd193);
   for(const k of [-1,1])block(x+k*2.65,1.18,-3.48,.16,7.6,.08,teal);
   for(const j of [1.24,6.56,8.71])block(x,j,-3.47,5.52,.117,.08,red);
   mural(x+.47,1.368,-3.4,2.71,0x9a4025);mural(x-1.64,1.368,-3.4,1.22,0xb8542d);
   for(let j=-3;j<=3;j++){
    block(x+j*.67,6.92,-3.428,.16,1.38,.052,blue);
    block(x+j*.67,7.86,-3.422,.49,.172,.059,blue);
   }
  }
  // Keep collision boundaries stable when switching era beside a flagpole.
  for(const j of [-1,1])solid(x+j*3.06,-3.28,.18,.18,13);
  // Paired tapered obelisks and avenue.
  const a=s*3.57;
  wall(a,2,1.51,.57,1.51,paint(red));cast(a,2,1.41,1.41,7.33);
  block(a,.57,2,1.054,6.46,1.054,paint(0xf7c377),.65);
  block(a,7.03,2,.71,.86,.71,paint(gold),.008);
  for(let j=0;j<7;j++){
   const z=2.528-.024*j,y=1.1+j*.79;
   block(a,y,z,.085,.47,.04,paint(blue));block(a,y+.34,z,.33,.085,.04,paint(blue));
  }
  wall(s*10.92,-14.2,.74,ruins?3.22:6.6,16.54,paint(0xce9156));
  for(const z of [-7.65,-10.32])column(s*8.3,z,height(z),5.6,1,1,z< -9);
  for(let j=0;j<2;j++){
   const z=j?-21.4:-12.37,l=height(z),b=j?.51:.78;
   wall(s*6.152,z,9.31,j?4.25:6.4,.73,paint(0xc38546,b),l);
   block(s*1.61,l,z+.43,.23,j?3.16:4.92,.17,paint(teal,b));
   if(!ruins)for(let i=0;i<5;i++){
    const x=s*(2.4+i*1.54);
    mural(x,l+.45,z+.395,1.3,shade(0x8d4125,b));
   }
  }
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const z=-14-3*i;
   column(s*(3+j*3),z,height(z),6.06-height(z),1.46,ruins?1:.83-j*.11,(i+j+(s>0?0:1))%3===0);
  }
  wall(s*5,-24.83,.48,4.1,7.27,paint(0xab663e,.64),1.31);
  for(const v of [-24,-26.34]){
   ring(s*1.72,height(v),v,.24,1.45,.133,paint(0xb25b26,.78),7);
   ring(s*1.72,height(v)+1.41,v,.14,.26,.344,paint(gold,.79));
   solid(s*1.72,v,.46,.46,3.2);
  }
 }
 block(0,5.59,-5.18,5.89,1.28,2.99,paint(sand));
 block(0,6.81,-5.18,6.46,.39,3.22,paint(blue));
 block(0,4.97,-12.37,3.2,2.07,.86,paint(0xb77436));
 block(0,4.42,-21.4,3.15,1.24,.86,paint(0x865434));
 // Winged sun over the gate.
 if(!ruins){
  for(const s of [-1,1])for(let i=0;i<8;i++){
   const x=s*(.43+i*.28);
   block(x,5.83+i*.069,-3.5,.246,.684-.06*i,.07,i%2?blue:teal);
  }
  for(let i=0;i<20;i++){
   const at=a=>[cos(a*PI/10)*.52,6.23+sin(a*PI/10)*.52,-3.42];
   tri([0,6.23,-3.42],at(i),at(i+1),red);
  }
  for(const [z,y,w,d] of [[-16.91,6.31,22,9.55],[-24.58,5.03,10,7.17]]){
   flat(0,z,y,w,d,0x182343);
   for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    const x=i*1.05,a=z+j*.72;
    flat(x,a,y-.016,.135,.023,gold);flat(x,a,y-.018,.023,.135,gold);
   }
  }
  for(const z of [-14,-17,-20])block(0,5.86,z,21,.44,.64,0x603c32);
 }else{
  for(const x of [-6,3])block(x,6.25,-15.2,1.45,.5,4,0xbc9268);
 }
 wall(0,-27.53,10,.1+4.03,.6,paint(0x865535,.69),1.5);
 wall(0,-26.56,2.1,.75,1.13,paint(0x864029),1.51);
 for(const s of [-1,1])block(s*.79,2.25,-26.56,.19,1.94,.98,paint(0xba7825));
 block(0,4.1,-26.56,2.16,.29,1.12,paint(blue));
 if(!ruins){
  block(0,2.23,-26.99,1.49,1.91,.17,0x29182a);
  ring(0,2.26,-26.43,.334,.25,.326,gold);
  ring(0,2.5,-26.43,.26,.79,.225,gold,8,.77);
  ring(0,3.19,-26.43,.261,.109,.23,teal,8);
  ring(0,3.29,-26.43,.17,.28,.186,gold,8);
  for(const s of [-1,1]){
   block(s*.074,3.57,-26.43,.13,.439,.128,blue);
   block(s*.069,3.421,-26.26,.032,.039,.022,ink);
  }
 }
}
function animate(time,found,p){
 const {beam,ring,block,flat}=kit;
 if(level.gauge!=null){
  const y=[.41,1.12,1.79][level.gauge];
  block(-14.72,y,19.5,.54,.095,.52,0x075779);
  block(-14.38,y,19.5,.29,.095,.113,gold);
 }
 // A cord marks the boundary for the role currently being tried.
 if(level.role<2){
  const z=level.role===0?-12:-21.3,y=height(z);
  for(const a of [-1,1]){
   ring(1.32*a,y,z,.082,1.24,.073,gold,6);
   beam([1.32*a,y+1.1,z],[0,y+.81,z],.052,red);
  }
 }
 // Working counterweight and the channel it feeds.
 const t=level.lift||0;
 const angle=[-.4,.33,.09][t];
 const arm=(a)=>[-9-a*cos(angle),2.32+a*sin(angle),11.35];
 beam(arm(-1.43),arm(2.43),.081,wood);
 const [x,y,z]=arm(-1.32),[u,v,w]=arm(2.37);
 ring(x,y-.389,z,.26,.43,.26,0x604131);
 beam([u,v,w],[u,v-1.04,w],.022,wood);ring(u,v-1.31,w,.206,.33,.277,0xb56630);
 if(t===2)beam([u,v-1.3,w],[u,.1,w],.05,0x47b3be);
 if(t===1)flat(u,w,v-.972,.34,.32,0x3bd1d7);
 if(t===2||found.includes(1)){
  flat(-8.66,11.57,.082,6.73,.53,0x26a0b1);
  for(let i=0;i<9;i++)flat(-11.24+i*.63,9.95,.074,.121,3.36,0x389ba1);
 }
 // Scale pans move according to the value of the barter offer.
 const tilt=Math.max(-.24,Math.min(.24,((level.offer||0)-7)*.052));
 beam([5,.74,16],[5,1.76,16],.042,wood);
 beam([4.15,1.67+tilt,16],[5.85,1.67-tilt,16],.048,gold);
 for(const s of [-1,1]){
  const x=5+s*.77,y=1.67-s*tilt;
  for(const a of [-1,1])beam([x,y,16],[x+.27*a,y-.49,16],.016,wood);
  ring(x,y-.575,16,.17,.086,.3,0xe19527);
  if(s<0||level.offer)ring(x,y-.49,16,.146,.138,.088,s<0?brick:ivory);
 }
 if(!level.ruins)for(const s of [-1,1])for(const z of [-24,-26.34]){
  ring(s*1.72,height(z)+1.64,z,.14,.36+.07*sin(time*5+z),.001,0xff7926,6);
  ring(s*1.72,height(z)+1.66,z,.098,.238,.01,0xffe852,6);
 }
 for(let i=0;i<32;i++)flat(-16-i%12,23-i*1.12-(time*.74%1.12),-.597,.23,.51,0xd5f6df);
 for(let i=0;i<8;i++){
  const {x,z}=sites[i];
  if(!found.includes(i)||Math.hypot(p.x-x,p.z-z)<2.26)continue;
  ring(x,height(z)+.1,z,.29,.052,.29,gold,10);
 }
}
// Study cameras keep the object visible above the field notes.
function portrait(i,ratio){
 const wide=ratio>=1.14;
 const [x,y,z,tx,ty,tz]=[
  [-11.44,1.86,22.57,-14.73,1.1,19.5],[-9.3,2.81,17.48,-9,1.48,11.35],
  [-10.12,2.4,5.07,-17.7,3.35,3],[5,2.86,19.29,5,1.32,16],
  [10,1.64,11.39,10,.87,8.85],[7,1.87,5.42,7,1.81,.12],
  [0,2.25,-12.96,0,3.76,-19],[0,2.99,-21.99,0,3.16,-26.4]
 ][i];
 const scale=[.99,.8,.73,.83,.99,1.23,.54,.74][i];
 return {x,y,z,yaw:Math.atan2(tx-x,z-tz)+(wide?.254:0),pitch:Math.atan2(y-ty,Math.hypot(x-tx,z-tz)),scale:wide?0:Math.min(scale,.39/ratio),center:wide?.5:.216,show:false};
}
})(globalThis);
