/* Geometry for Oxygen Run. A symbolic probe view, with changes of scale
   between a whole vessel, a capillary and a muscle cell. */
(function(g){
"use strict";
const {sin,cos,sqrt,PI,max,min,abs}=Math,T=2*PI;
const clamp=(x,a,b)=>max(a,min(b,x));
const rgb=(r,b,c)=>clamp(r,0,255)<<16|clamp(b,0,255)<<8|clamp(c,0,255);
const mix=(a,b,t)=>rgb((a>>16)*(1-t)+(b>>16)*t,(a>>8&255)*(1-t)+(b>>8&255)*t,(a&255)*(1-t)+(b&255)*t);
const light=(a,k)=>rgb((a>>16)*k,(a>>8&255)*k,(a&255)*k);
const mint=0x64ffe3,honey=0xffcc5a;
function makeWorld(){
 let seed=2171,mesh=[],size=0;
 const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const dust=Array.from({length:125},()=>[rand()*T,rand()**.62,rand()*34,.012+rand()*.036]);
 const cells=Array.from({length:27},(_,i)=>[T*rand(),.42+.33*rand(),(i+rand()*.63)*1.17,.4+rand()*.52,rand()*T]);
 function tri(a,b,c,col){
  mesh[size++]=a[0];mesh[size++]=a[1];mesh[size++]=a[2];
  mesh[size++]=b[0];mesh[size++]=b[1];mesh[size++]=b[2];
  mesh[size++]=c[0];mesh[size++]=c[1];mesh[size++]=c[2];mesh[size++]=col;
 }
 function quad(a,b,c,d,col,col2=col){tri(a,b,c,col);tri(a,c,d,col2)}
 function grid(m,n,point,colour){
  let prev=[];
  for(let j=0;j<=n;j++){
   const line=[];
   for(let i=0;i<=m;i++){
    line.push(point(T*i/m,j/n,i,j));
    if(i&&j){
     const c=colour(T*(i-.5)/m,(j-.5)/n,i,j);
     quad(prev[i-1],prev[i],line[i],line[i-1],c);
    }
   }
   prev=line;
  }
 }
 // A long lumen with irregular folds, diffused light, and a moving pulse.
 function vessel(type,travel,beat){
  const cell=type==="cell",heart=type==="heart",returning=type==="return";
  const low=cell?0x101a38:returning?0x280f36:0x330b26,hi=cell?0x317b91:returning?0xac364a:heart?0xfd6447:0xf25953;
  const step=.84,shift=travel%step;
  const start=Math.floor(travel/step);
  let prev=[];
  for(let j=0;j<=44;j++){
   const d=j*step-shift-1.3,u=(start+j)*step;
   const band=sin(1.44*u+.3*sin(u)),pulse=.5+.5*cos(d*.43-beat);
   const radius=5.22+.2*band+.18*sin(.7*u)+.19*pulse+(heart?1.55*cos(.18*d):0);
   const line=[];
   for(let i=0;i<=58;i++){
    const a=i*T/58,raw=a+.045*sin(u*.73+a*3);
    const ridges=.09*sin(12*raw+u)+.11*sin(7*raw+u*.67);
    let r=radius+.18*cos(3*raw)+ridges+.18*sin(4*raw+.42*u);
    if(heart)r+=.32*sin(13*a+.75*u);
    line.push([r*cos(raw)+.8*sin(d*.25),r*sin(raw)+.51*cos(.26*d),-d]);
    if(!i||!j)continue;
    const angle=raw-.06,lamp=.5+.5*sin(2.5*angle-.18*u);
    const gleam=(.5+.5*sin(7*angle+cos(u*.81)+.4*u))**9;
    const shade=clamp(.21+.22*lamp+.13*sin(angle+.47*u)+.095*band+.072*pulse+.093*gleam+.04*cos(a*16)+ridges*.19,0,1);
    const c=mix(low,hi,shade);
    quad(prev[i-1],prev[i],line[i],line[i-1],c,light(c,.963));
   }
   prev=line;
  }
 }
 function orb(x,y,d,r,col,n=10,rough=0,stretch=1){
  grid(n,Math.ceil(n*.63),(a,f)=>{
   const b=(f-.5)*PI,k=r*(1+rough*(sin(8*a+3*b)*cos(9*b)+.51*sin(7*b+13*a))*cos(b));
   return [x+cos(a)*cos(b)*k*stretch,y+sin(b)*k,-d+sin(a)*cos(b)*k];
  },(a,f)=>{
   const b=(f-.5)*PI,nx=cos(a)*cos(b),ny=sin(b),nz=sin(a)*cos(b);
   const l=max(0,-nx*.38+ny*.78+nz*.48),rim=(1-abs(nz))**3;
   return mix(light(col,.52+.62*l),0xfff9d9,min(.94,l**12*.53+.32*rim));
  });
 }
 // Biconcave disc made from one closed radial section. Rotate the surface
 // normals with the cell so its central indentation catches the light.
 function disc(x,y,d,r,tilt,spin,near,rich=true){
  const profile=[[0,.082],[.23,.102],[.44,.183],[.64,.281],[.8,.313],[.91,.253],[.98,.143],[1,0]];
  const shape=profile.concat(profile.slice(0,-1).reverse().map(([v,z])=>[v,-z]));
  const ca=cos(tilt),sa=sin(tilt),cb=cos(spin),sb=sin(spin);
  const col=rich?0xe22233:0xb81937;
  grid(near?38:14,14,(a,f,i,j)=>{
   const [w,v]=shape[j],u=w*cos(a),b=w*sin(a)*ca-v*sa;
   return [x+r*(u*cb-b*sb),y+r*(b*cb+u*sb),-d+r*(w*sin(a)*sa+v*ca)];
  },(a,f,i,j)=>{
   const [u,v]=shape[j-1],[w,t]=shape[j],len=Math.hypot(v-t,w-u);
   const dx=cos(a)*(v-t)/len,dy=sin(a)*(v-t)/len,dz=(w-u)/len;
   const b=dy*ca-dz*sa,nx=cb*dx-sb*b,ny=sb*dx+cb*b,nz=dy*sa+dz*ca;
   const sun=max(0,ny*.79-nx*.41+nz*.43),edge=(1-abs(nz))**3;
   const source=max(0,ny*.46-nx*.25+nz*.85);
   let c=mix(0x610521,col,.26+.74*sun);
   c=mix(c,0xff8351,min(1,edge*.65+sun**2*.32));
   return mix(c,0xffcf9c,min(.85,.42*source**16+.12*sun**9));
  });
 }
 function hoop(x,y,d,r,col,thick=.065,n=56){
  grid(n,7,(a,f)=>{
   const q=r+thick*cos(T*f);
   return [x+cos(a)*q,y+sin(a)*q,-d+thick*sin(T*f)];
  },(a,f)=>light(col,.84+.16*sin(f*T)+.09*cos(a)));
 }
 function mitochondrion(x,y,d,r){
  // Front cutaway with a folded inner membrane.
  const at=(a,f,z)=>[x+r*(a-.17*f),y+r*(f+.27*a),-d+r*z];
  grid(36,10,(a,f)=>at(cos(a)*f*1.23,sin(a)*f*.66,.18*f),(a,f)=>f>.88?light(0xfe893e,1+.16*sin(a)):0x963338);
  let last;
  for(let j=0;j<=88;j++){
   const a=-1+j/44,v=.445*sqrt(max(0,1-a*a))*Math.tanh(3*sin(a*5*PI));
   const pair=[at(a,v+.043,.225),at(a,v-.043,.225)];
   if(last)quad(last[0],last[1],pair[1],pair[0],0xffcc56);
   last=pair;
  }
 }
 function model(type,x,y,d,r,t,i){
  if(type==="red")disc(x,y,d,r*1.06,.69+.12*sin(t),-.31,true);
  else if(type==="white")orb(x,y,d,.82*r,0xd4cce6,32,.075);
  else if(type==="platelets")for(let j=0;j<5;j++)orb(x+.53*r*cos(j*2.51),y+.4*r*sin(j*2.51),d-.15*r*j,r*.26,0xef9f48,9,.15,1.1);
  else if(type==="mito")mitochondrion(x,y,d,r);
  else if(type==="nucleus"){
   orb(x,y,d,r*.85,0x9573d2,26,.021);orb(x+r*.18,y+.1*r,d-.74*r,r*.32,0x562d99,15);
  }else if(type==="wall"){
   for(let j=-3;j<=3;j++)for(const s of [-1,1]){
    const u=x+.275*r*j;orb(u,y+s*r*.39,d,r*.143,0x61babc,9);
    quad([u-.038*r,y,d*-1],[u+.038*r,y,-d],[u+.038*r,y+s*r*.36,-d],[u-.038*r,y+s*r*.36,-d],0xffc466);
   }
  }else if(type==="sugar"){
   for(let j=0;j<6;j++)orb(x+cos(j*PI/3)*.62*r,y+sin(j*PI/3)*.62*r,d-.08*cos(j*PI),.36*r,0xfab646,13);
  }else if(type==="water"||type==="co2"||type==="o2"){
   const n=type==="o2"?2:3;
   for(let j=0;j<n;j++){
    const h=j-(n-1)*.5,small=type==="water"&&h;
    orb(x+h*r*(n===2?.78:.625),y+(small?-.34:h*.16)*r,d,r*(small?.26:n===2?.49:.399),
      small?0xfdf2ef:n===3&&!h&&type==="co2"?0x506084:type==="co2"?honey:0x33e4e3,15);
   }
  }else{
   const c=[0x8edcff,0xc5adff,0xffc783][i];
   hoop(x,y,d,r*.86,c,.075*r);hoop(x,y,d+.23,r*.92,light(c,.65),.027*r);
   // White chevrons show a route choice, independent of vessel colour.
   for(const s of [-1,1])quad([x-s*r*.37,y-.18*r,-d],[x-s*r*.37,y+.035*r,-d],[x,y+.32*r,-d],[x,y+.105*r,-d],c);
  }
 }
 function draw(view){
  size=0;
  const {time:t,beat,kind,travel,aims,flight}=view;
  vessel(kind,travel,beat);
  const inside=kind==="cell",colour=kind==="return"?honey:mint;
  for(const [a,u,z,s] of dust){
   const d=(z+72-(travel*.65+t*.47)%34)%34+.7;
   const x=4.9*u*cos(a+t*.055),y=4.9*u*sin(a+t*.055);
   if(d<3&&u<.79)continue;
   const k=s*(1+.2*sin(a+t)),c=a<2.5?0xffcc9b:0xf28387;
   tri([x-k,y,-d],[x,y+k,-d],[x+k,y,-d],c);tri([x-k,y,-d],[x,y-k,-d],[x+k,y,-d],light(c,.84));
  }
  for(let j=0;j<cells.length;j++){
   const [a,b,v,r,spin]=cells[j];
   const d=(v+62-(travel*.77+t*.73)%31)%31;
   const offset=flight?.72:b;
   const distance=d<11?3.98:4.55*offset;
   const x=distance*cos(a+.04*t),y=distance*sin(a+.04*t);
   if(d<1.1||(!flight&&d<11&&abs(y)<2.56&&d>4))continue;
   if(inside){
    if(j%3===0)mitochondrion(x,y,d,r*.85);else orb(x,y,d,r*.23,0x37bbb3,6);
   }else if(j%12===5)orb(x,y,d,r*.74,0xc5a4cb,12,.14);
   else disc(x,y,d,r,spin+.33*t,a+t*.17,d<7,kind!=="return");
  }
  if(flight){
   for(const v of flight){
    if(v.d<=.22||v.d>=31)continue;
    hoop(v.x,v.y,v.d,v.r,colour,.092);
    hoop(v.x,v.y,v.d+.24,v.r+.12,0xffffff,.025);
    model(v.tag,v.x,v.y,v.d,.34*min(1,v.d/2.3),t,0);
   }
  }else aims.forEach((v,i)=>model(v.type,v.x,v.y,v.d,v.r,t,i));
  mesh.length=size;
  return mesh;
 }
 return draw;
}
g.OxygenWorld={makeWorld,mint,honey};
})(globalThis);
