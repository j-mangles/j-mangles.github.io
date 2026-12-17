/* Checkpoints follow the class review's oxygen-to-muscle problem.
   The return trip follows a separate carbon dioxide tracer. */
(function(g){
"use strict";
const unit=g.HUB.units.find(u=>u.id==="cells");
const lesson=id=>unit.lessons.find(l=>l.id===id);
const points=lesson("circulatory").charts[0].series[0].points;
const rate=i=>points[i][1];
const peak=points.reduce((a,b)=>b[1]>a[1]?b:a)[0];
const near=points.find(([i,b])=>i>peak&&Math.abs(b-rate(0))<=5)[0];
const stops=[
 {zone:"Lung capillary",title:"Find the oxygen carrier.",line:"Oxygen has crossed into the blood. Which component can carry it to a working muscle?",
 items:["White blood cell","Red blood cell","Platelets"],models:["white","red","platelets"],answer:1,
 hints:["This cell fights infection. Look for a flexible disc with a dip in the centre.","","Platelets help blood clot. Look for the cell that contains hemoglobin."],
 result:"Oxygen loaded",note:"Hemoglobin in red blood cells binds oxygen. A mature red cell has no nucleus and can bend through a narrow capillary. Its two shallow dents give it a biconcave shape.",
 image:"blood.jpg",alt:"A microscope image with indented red blood cells, a rough white blood cell and smaller platelets.",caption:"Find the discs in this electron micrograph. Compare them with the rough white blood cell.",lesson:"specialized",flight:"o2"},
 {zone:"Leaving the lungs",title:"Take oxygen back to the heart.",line:"Which vessel carries oxygen-rich blood from the lungs to the heart?",
 items:["Pulmonary artery","Vena cava","Pulmonary vein"],answer:2,
 hints:["This artery takes blood away from the heart to the lungs. You’re travelling the other way.","The vena cava returns blood from the body. This trip starts in the lungs.",""],
 result:"Pulmonary vein",note:"A vein carries blood toward the heart. The pulmonary veins bring oxygen-rich blood from the lungs into the left atrium. Oxygen content alone cannot tell you whether a vessel is a vein.",
 image:"heart-flow.jpg",alt:"Heart diagram with the pulmonary veins entering the left atrium.",caption:"Follow the arrows entering the left atrium. The two colours are a diagram key.",lesson:"circulatory"},
 {zone:"Left atrium",title:"Find the pump for the body.",line:"You’ve reached the left atrium. Which chamber receives this blood next?",
 items:["Left ventricle","Right atrium","Right ventricle"],answer:0,kind:"heart",
 hints:["","The right atrium receives blood from the body. Stay on the left side.","The right ventricle pumps toward the lungs. This blood just came from there."],
 result:"Left ventricle",note:"The atria receive blood. The ventricles pump it out. Blood from the lungs moves from the left atrium to the left ventricle before travelling to the rest of the body.",
 image:"heart-flow.jpg",alt:"Left atrium above left ventricle, with arrows leading to the aorta.",caption:"In this front view the person’s left side appears on your right.",lesson:"circulatory"},
 {zone:"Left ventricle",title:"Head for a working muscle.",line:"The student is jogging. Choose the large artery that carries blood from the heart to the body.",
 items:["Vena cava","Aorta","Pulmonary artery"],answer:1,kind:"heart",
 hints:["The vena cava brings blood in from the body. Look for the artery going out.","","The pulmonary artery carries blood from the other ventricle to the lungs."],
 result:"Aorta",note:"The left ventricle pumps blood into the aorta. Its branches lead to smaller arteries and then capillaries. Active muscles need more oxygen for cellular respiration.",
 image:"heart-flow.jpg",alt:"The aorta arches out of the heart with arrows leading toward the body.",caption:"Trace the large arch at the top of the heart.",lesson:"circulatory",flight:"o2"},
 {zone:"Muscle capillary",title:"Send oxygen across the wall.",line:"There is more oxygen in the blood than in this working muscle. Predict its net movement by diffusion.",
 items:["Muscle to blood","No net movement","Blood to muscle"],answer:2,
 hints:["That would move oxygen toward the higher concentration. Check the starting amounts.","The concentrations are different. Which side has less oxygen?",""],
 result:"Oxygen delivered",note:"Oxygen leaves hemoglobin and diffuses from a higher concentration in the blood to a lower concentration in nearby tissue. The red blood cell stays inside the capillary. Now follow just the oxygen into a muscle cell.",
 image:"capillary.jpg",alt:"A network of fine capillaries joining a small artery to a small vein.",caption:"A capillary bed is where exchange takes place. The vessel colours are a diagram key.",lesson:"transport"},
 {zone:"Muscle cell",title:"Find the other input.",line:"Oxygen has arrived. Which nutrient from digested food also goes into cellular respiration?",
 items:["Glucose","Water","Carbon dioxide"],models:["sugar","water","co2"],answer:0,kind:"cell",
 hints:["","Water is one of the products in our class equation. Find a sugar.","The cell produces carbon dioxide during respiration. Find a sugar instead."],
 result:"Glucose found",note:"Digestion breaks down food. Most nutrient absorption happens in the small intestine. Blood brings glucose to the muscle, where glucose and oxygen are inputs for cellular respiration.",
 image:"digestive.jpg",alt:"Digestive system showing the small intestine below the stomach.",caption:"Find the small intestine. This is where glucose can enter the blood.",lesson:"systems"},
 {zone:"Inside the muscle",title:"Power the next stride.",line:"Find the organelle where the cell uses glucose and oxygen to release usable energy.",
 items:["Nucleus","Cell membrane","Mitochondrion"],models:["nucleus","wall","mito"],answer:2,kind:"cell",
 hints:["The nucleus holds DNA. Look for an organelle with a folded inner membrane.","The membrane controls what crosses the cell boundary. Look inside the cell.",""],
 result:"Energy for movement",note:"The muscle cell uses energy transferred to ATP. Carbon dioxide and water are also produced. The return trip follows a new carbon dioxide marker. The oxygen molecule you followed did not simply turn into carbon dioxide.",
 lesson:"metabolism",equation:true},
 {zone:"Leaving the muscle",title:"Carry waste back to the heart.",line:"Carbon dioxide has entered the blood. Follow the body’s veins to the vessel that empties into the right atrium.",
 items:["Aorta","Vena cava","Pulmonary vein"],answer:1,kind:"return",
 hints:["The aorta takes blood away from the heart.","","Pulmonary veins come from the lungs. Your route starts in the body."],
 result:"Vena cava",note:"Blood picks up carbon dioxide at body capillaries and returns through veins. The venae cavae carry this oxygen-poor blood into the right atrium. It is still red, even where a diagram shows blue.",
 image:"heart-flow.jpg",alt:"The upper and lower vena cava enter the right atrium.",caption:"Find the two large veins entering the right atrium.",lesson:"circulatory",flight:"co2"},
 {zone:"Right atrium",title:"Find the pump for the lungs.",line:"Which chamber receives blood from the right atrium before it travels to the lungs?",
 items:["Right ventricle","Left ventricle","Left atrium"],answer:0,kind:"heart",
 hints:["","The left ventricle pumps blood to the body. Which pump is on the right?","The left atrium receives blood that has already passed through the lungs."],
 result:"Right ventricle",note:"The right atrium receives returning blood. The right ventricle pumps it to the lungs, where carbon dioxide can leave the blood and oxygen can enter.",
 image:"heart-flow.jpg",alt:"Blood passes from the right atrium into the right ventricle.",caption:"Trace the arrows between the two right chambers.",lesson:"circulatory"},
 {zone:"Right ventricle",title:"Reach the lungs.",line:"Choose the vessel carrying oxygen-poor blood away from the heart toward the lungs.",
 items:["Pulmonary vein","Aorta","Pulmonary artery"],answer:2,kind:"return",
 hints:["The pulmonary veins carry blood in the opposite direction.","The aorta carries blood to the body from the left side of the heart.",""],
 result:"Pulmonary artery",note:"Arteries lead away from the heart. The pulmonary artery carries oxygen-poor blood to the lungs. Compare that with the oxygen-rich blood that travelled through the pulmonary vein.",
 image:"heart-flow.jpg",alt:"Pulmonary artery carrying blood out of the right ventricle.",caption:"Follow the arrow leaving the right ventricle toward the lungs.",lesson:"circulatory"},
 {zone:"Back at the lungs",title:"Breathe out the waste gas.",line:"Which gas moves from the blood into the air spaces of the lungs to be exhaled?",
 items:["Oxygen","Carbon dioxide","Glucose"],models:["o2","co2","sugar"],answer:1,
 hints:["Oxygen moves into the blood here. Choose the waste gas made by muscle cells.","","Glucose is a sugar carried in the blood. It is not a gas."],
 result:"Circuit complete",note:"The respiratory and circulatory systems meet at the lungs. Carbon dioxide diffuses out of the blood and is exhaled. Oxygen enters the blood for another trip. Now use the jogging graph to find evidence of recovery.",
 image:"respiratory.jpg",alt:"Respiratory system showing airways leading to the lungs.",caption:"Trace the path of exhaled air from the lungs.",lesson:"systems"}
];
const course={unit,stops,lesson,points,rate,peak,near};
course.recovery=minutes=>minutes.length===3&&minutes[0]===0&&minutes[1]===peak&&minutes[2]===near;
course.position=(i,portrait)=>portrait?[[-1.96,1.12],[0,-1.52],[1.96,1.12]][i]:[[-2.91,-.24],[0,.65],[2.91,-.24]][i];
course.gates=(i,replay=0)=>{
 const mirrored=(i+replay)%2?-1:1;
 return [[-1.51,.81],[1.46,.73],[.57,-1.28],[-1.42,-.51]].map(([x,y],j)=>({x:x*mirrored,y,d:12.6+j*11.4,r:.96,tag:stops[i].flight}));
};
g.OxygenRoute=course;
})(globalThis);
