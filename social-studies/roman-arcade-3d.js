/* Rotatable schematic Roman arcade. Structural relationships, not an engineering design. */
(function(g){
"use strict";
const M=g.Model3D;
const parts=[
{id:"foundation",btn:"Foundations",name:"Foundations",say:"Foundations transfer loads to the ground. This model omits the actual foundations beneath individual Roman monuments."},
{id:"pier",btn:"Piers",name:"Piers",say:"The upright masonry supports receive forces from the arches above and beside them. Real piers require careful stability and foundation design."},
{id:"arch",btn:"Voussoirs",name:"Arch ring",say:"Wedge-shaped stones act together in compression. The central wedge is the keystone. Arches also transmit outward thrust."},
{id:"spandrel",btn:"Spandrel masonry",name:"Spandrels",say:"Masonry between the arch ring and deck fills the space and supports the channel above."},
{id:"channel",btn:"Water channel",name:"Water channel",say:"The masonry trough carries water along a gentle descending route. The blue surface is symbolic; the grade is exaggerated elsewhere in the route model."},
{id:"cover",btn:"Channel cover",name:"Cover",say:"A covered channel protected water from debris. Remove the cover to inspect its cross-section. Actual aqueduct coverings varied."}];
const tones={ground:"#d3c8ad",base:"#9c8b73",stone:"#c9b69a",wedge:"#d8c6a8",key:"#b88d52",spandrel:"#baa588",water:"#4f9bb4",lining:"#a58365",cover:"#8f795f"};
function prism(points,z0,z1,tone,part){
 const a=points.map(p=>[p[0],p[1],z0]),b=points.map(p=>[p[0],p[1],z1]);
 return M.solid([{p:a,tone},{p:b,tone},...a.map((p,i)=>{const j=(i+1)%a.length;return {p:[p,a[j],b[j],b[i]],tone};})],part);
}
function scene(st,o){
 const {box,paint}=M,base=[],masonry=[],deck=[],water=[],cover=[];
 base.push(box(-40,40,-1,0,-10,10,"ground"),box(-37,37,0,1.2,-5.5,5.5,"base","foundation"));
 for(const x of [-32,0,32]){
  base.push(box(x-4.6,x+4.6,1.2,2.4,-4.7,4.7,"base","foundation"));
  for(let j=0;j<4;j++)masonry.push(box(x-3.6,x+3.6,2.4+j*2.4,4.75+j*2.4,-3.8,3.8,"stone","pier"));
 }
 const spring=12,R=16,r=12.4;
 for(const cx of [-16,16]){
  for(let j=0;j<13;j++){
   const a=Math.PI-j*Math.PI/13,b=Math.PI-(j+1)*Math.PI/13;
   const P=(rr,t)=>[cx+rr*Math.cos(t),spring+rr*Math.sin(t)];
   masonry.push(prism([P(R,a),P(R,b),P(r,b),P(r,a)],-3.8,3.8,j===6?"key":"wedge","arch"));
  }
  // Narrow trapezoidal strips between outer ring and deck.
  for(let j=0;j<16;j++){
   const x0=cx-16+j*2,x1=x0+2, y=x=>spring+Math.sqrt(Math.max(0,R*R-(x-cx)*(x-cx)));
   const top=28.5;
   if(top-Math.max(y(x0),y(x1))>.05)masonry.push(prism([[x0,y(x0)],[x1,y(x1)],[x1,top],[x0,top]],-3.8,3.8,"spandrel","spandrel"));
  }
 }
 deck.push(box(-36,36,28.5,29.6,-4.5,4.5,"stone","channel"),
  box(-36,36,29.6,32.8,-4.5,-2.65,"lining","channel"),box(-36,36,29.6,32.8,2.65,4.5,"lining","channel"));
 water.push(box(-35.9,35.9,29.65,30.65,-2.6,2.6,"water","channel"));
 if(st.cover){
  for(let i=0;i<12;i++)cover.push(box(-36+i*6,-30.08+i*6,32.8,34.1,-4.7,4.7,"cover","cover"));
 }
 return paint([base,masonry,deck,water,cover],st,{W:o.W,H:o.H,top:18,bottom:14,s:11*o.k,sel:st.sel,tones}).html;
}
g.RomanArcadeCore={scene,parts};
if(!g.document)return;
M.mount(document.getElementById("arcade-3d"),{state:{yaw:M.deg(-27),pitch:M.deg(23),sel:null,cover:true},parts,toggles:[{key:"cover",label:"Cover visible"}],scene,yawMax:M.deg(180),pitchMax:M.deg(70),aria:"Rotatable model of a Roman arcade with stone arch rings, piers, foundations and a covered water channel. Use arrow keys or turn buttons, then select structural parts.",intro:"Turn the model and select a part. Turn off the cover to reveal the water channel."});
})(window);
