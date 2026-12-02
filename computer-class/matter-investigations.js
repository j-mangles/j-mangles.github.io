/* Matter, Density and Fluids — Grade 8 digital investigations.
   Curriculum: Manitoba renewed Science 8, SCI.8.E.1–E.6.
   Existing Science models are reused; simulated evidence is not physical lab data. */
(function(g){
"use strict";
const list=g.ComputerClassData.activities;
const base="../science/#matter/";
const C=(id,prompt,options,correct,why)=>({id,type:"choice",prompt,options,correct,why});
const N=(id,prompt,answer,why,tolerance=.01)=>({id,type:"number",prompt,answer,why,tolerance});
const T=(id,prompt,minWords,placeholder)=>({id,type:"text",prompt,minWords,placeholder});
const E=(id,prompt,fileLabel,reflectionLabel,minWords,placeholder)=>({id,type:"evidence",prompt,fileLabel,reflectionLabel,minWords,placeholder});
const S=(title,intro,questions,lesson,linkTitle)=>({title,intro,questions,...(lesson?{source:{href:base+lesson,title:linkTitle}}:{})});
function add(id,title,time,summary,lesson,focus,reading,sections){
 list.push({id:"science-matter-"+id,subject:"sci",subjectName:"Science",grade:"Grade 8",title,time,summary,lesson:base+lesson,lessonText:"Open the related Science lesson",focus:"Matter, Density & Fluids · "+focus,reading,sections});
}
add("mass-volume","Lab 01 · The mass–volume mystery","50 min","Measure three materials, interpret a graph and defend a density claim using your own model data.","density","SCI.8.E.1 · Measurement and evidence",
 ["A large piece of wood can float while a small piece of metal sinks. Mass alone is not enough to explain the difference. Density compares mass with volume: d = m ÷ v.",
 "Your task is to test whether a uniform material has a consistent density when the sample size changes. The model uses idealized measurements, so real measurements would show more variation. You will submit the model report inside this assignment."],
 [
 S("Predict and calculate · 8 min","Answer before opening the model. Include units in written explanations.",[
 C("mv-predict","A uniform solid is cut in half. What happens to its density?",["It halves","It stays the same","It doubles"],1,"Mass and volume both halve, so their ratio is unchanged."),
 N("mv-calc","A sample has mass 84 g and volume 30 cm³. Enter its density in g/cm³.",2.8,"84 ÷ 30 = 2.8 g/cm³."),
 T("mv-hypothesis","Predict how mass changes as volume increases for the same material. Explain what you expect the mass–volume graph to look like.",12,"If volume increases...")]),
 S("Collect model evidence · 20 min","Open the density lesson in a new tab. Find Mass versus Volume Investigation (scroll past the other models). Measure each of the three materials at 40 and 80 cm³. Add a third volume for any one material. Complete the claim, evidence and reasoning fields, then download the investigation (.txt). Return here without closing the original assignment.",[
 E("mv-report","Import your model report. It should contain at least seven measurements, including two distinct volumes for each material.","Choose the mass–volume investigation report (.txt)","Compare the mass of two materials at the same volume. Use the actual material names, masses and volume from your report.",22,"At ___ cm³, ...")],"density","Open Mass–Volume Investigation"),
 S("Read the graph · 12 min","The slope of a mass-versus-volume line is mass divided by volume.",[
 C("mv-axis","Which quantity belongs on the horizontal axis of this graph?",["Mass","Volume","Density"],1,"Volume is the variable selected in the model."),
 C("mv-slope","Which line represents the highest density?",["The steepest line","The flattest line","The longest line regardless of slope"],0,"The steepest line has the greatest mass per unit volume."),
 T("mv-same","Choose one material. Use two of your recorded trials to calculate its density twice. Show both divisions and units. Explain whether the density changed.",18,"Trial 1: ... g ÷ ... cm³ = ...")]),
 S("Lab conclusion · 10 min","Write a claim supported by evidence, then consider how a real experiment might differ.",[
 T("mv-cer","Does increasing the size of a uniform material change its density? State a claim, cite two actual measurements, explain the relationship and identify one source of error in a physical lab.",45,"Claim: ... Evidence: ... Reasoning: ... Limitation: ...")])
 ]);
add("buoyancy","Lab 02 · Float, sink or suspend?","45 min","Predict and test how the same object behaves in liquids of different densities.","density","SCI.8.E.1 · Density and fair tests",
 ["A floating object displaces liquid until the upward buoyant force balances its weight. For ordinary solid blocks, comparing average object density with liquid density predicts the result: less dense floats, more dense sinks, equal density is neutral in the ideal model.",
 "Keep object mass and volume fixed when changing the liquid. The model does not represent waves, surface tension or irregular shapes."],
 [
 S("Before the test · 8 min","Use the density rule and make a prediction.",[
 N("bu-calc","A block has mass 100 g and volume 100 cm³. Enter its density in g/cm³.",1,"100 ÷ 100 = 1.00."),
 C("bu-predict","In which liquid is that block less dense than the liquid?",["Vegetable oil (0.92 g/mL)","Freshwater (1.00 g/mL)","Glycerin (1.26 g/mL)"],2,"1.00 is less than 1.26."),
 T("bu-plan","Identify the variable you will change, the result you will observe and two things to keep constant.",15,"Change... Measure... Keep...")]),
 S("Test and record · 18 min","Open Mass, Volume and Density and locate the buoyancy investigation. Set the same block to 100 g and 100 cm³; check the controls after each liquid change. Predict, test and record in oil, freshwater and glycerin. If your block controls differ, use any available fixed mass/volume pair and record its density. Complete the model's claim, evidence and reasoning fields and download its investigation report.",[
 E("bu-report","Import the buoyancy report with three trials in different liquids and the same object density.","Choose buoyancy-investigation.txt","Compare at least two actual trials, giving the block density, liquid densities and results.",24,"In ___, the block...")],"density","Open buoyancy investigation"),
 S("Apply the result · 11 min","Use the same reasoning in a new scenario.",[
 C("bu-neutral","In the ideal model, what happens when object and liquid densities are equal?",["The block sinks rapidly","The block is neutrally buoyant","The block rises completely out of the liquid"],1,"When fully submerged, the buoyant force balances weight."),
 N("bu-new","A 54 g object takes up 20 cm³. Enter its density in g/cm³.",2.7,"54 ÷ 20 = 2.70."),
 T("bu-ship","Explain why a hollow metal ship can float even though a solid piece of the same metal sinks. Include average density and displaced water.",25,"A hollow ship...")]),
 S("Conclusion · 8 min","Connect your results to a controlled comparison.",[
 T("bu-cer","Explain why 'heavy objects always sink' is an unreliable rule. Use two of your trials and identify a factor that might make real-world floating more complicated than the model.",40,"The rule fails because...")])
 ]);
add("viscosity","Lab 03 · The winter fluid challenge","50 min","Run controlled viscosity comparisons and recommend a way to test cold-weather fluid performance.","viscosity","SCI.8.E.3 · Viscosity and experimental variables",
 ["Imagine a Manitoba workshop choosing a fluid that needs to move through equipment on a cold morning. Viscosity is resistance to flow. Most liquids flow more easily when warmed, but the model uses illustrative indexes, not measured seconds.",
 "A fair comparison changes one factor at a time. You will compare different fluids at the same temperature, then compare the same fluid at different temperatures."],
 [
 S("Plan a fair test · 8 min","Decide what counts as a valid comparison.",[
 C("vi-def","Which has the highest viscosity at the same temperature in a typical kitchen?",["Water","Air","Thick syrup"],2,"Thick syrup resists flow more than water or air."),
 C("vi-fair","Which comparison isolates temperature?",["Water at 20°C and syrup at 40°C","Syrup at 20°C and syrup at 40°C","Water at 20°C and oil at 20°C"],1,"The material stays the same; only temperature changes."),
 T("vi-hyp","Predict how a syrup sample's flow will change when warmed. Explain your reasoning and name one controlled variable.",15,"I predict...")]),
 S("Run the ramp · 20 min","Open the Viscosity Ramp Lab. Record water versus oil at 20°C, water versus syrup at 20°C, syrup at 10°C versus syrup at 40°C, and oil at 10°C versus oil at 40°C (or the nearest selectable values). Keep each comparison's temperatures or materials matched as instructed. Write the evidence and fair-test fields, then download the investigation.",[
 E("vi-report","Import the report with four recorded comparisons.","Choose viscosity-investigation.txt","Use two recorded flow indexes from the same-fluid temperature test. Identify which fluid flowed faster and what the numbers mean.",24,"The ___ model index...")],"viscosity","Open the Viscosity Ramp Lab"),
 S("Evaluate evidence · 12 min","Model indexes are only for comparison.",[
 C("vi-index","What does a smaller flow index indicate in this model?",["Slower flow","Faster flow","Higher density automatically"],1,"A lower index represents easier or faster movement in this model."),
 T("vi-difference","Compare the same-temperature water, oil and syrup trials. Rank the fluids from lowest to highest resistance and cite recorded values.",20,"Lowest... middle... highest..."),
 T("vi-control","Design a real ramp test. Name the independent and dependent variables and at least three controlled variables.",25,"Independent... dependent... controlled...")]),
 S("Workshop recommendation · 10 min","A model helps make a prediction but is not a product test.",[
 T("vi-cer","Recommend how the workshop should compare two actual candidate fluids for cold-weather flow. Use model evidence, propose safe repeatable measurements, and explain why viscosity alone cannot determine the safest or best product.",42,"I recommend...")])
 ]);
add("pressure","Lab 04 · Inside the sealed syringe","50 min","Change gas volume and temperature independently, then explain pressure and density using particles.","pressure","SCI.8.E.2, SCI.8.E.4 · Particle models",
 ["Gas particles move randomly and collide with container walls. Pressure comes from these collisions. In a sealed container the amount of gas stays constant. At constant temperature, smaller volume generally means higher pressure; at fixed volume, heating generally increases pressure.",
 "The Particle Lab is a moving model, not a calibrated pressure instrument. Its percentages fluctuate. Allow the display to settle, write approximate readings or a range and note variation."],
 [
 S("Predict · 8 min","Keep the same number of particles in your mental model.",[
 C("pr-squeeze","When sealed gas is compressed at constant temperature, what happens to its density?",["Decreases","Increases","Stays the same"],1,"The same mass occupies less volume."),
 C("pr-heat","At fixed volume, why does heating gas increase pressure?",["Particles become larger","More gas enters","Particles move faster and collide more forcefully and often"],2,"Higher average kinetic energy increases the wall collision effect."),
 T("pr-hyp","Predict how relative pressure will respond to squeezing the syringe. Identify what you must keep unchanged.",12,"As volume...")]),
 S("Investigate pressure · 16 min","Open Particle Lab · Pressure. At the same temperature setting, record three distinct volume settings and the approximate displayed pressure after settling. Then choose one fixed volume and compare two temperature settings. Do not change volume during that second comparison. Record what you actually see, including fluctuating or unexpected readings.",[
 T("pr-data","Make a five-row trial log. For each row, record volume %, temperature setting/readout, approximate pressure % or range, and one observation. Label the two groups of trials.",25,"Volume test 1: ...\nTemperature test 1: ..."),
 T("pr-pattern","Describe one pattern from each group using actual displayed values. If a reading did not match your prediction, explain what you would repeat or check.",23,"When I changed only volume...")],"pressure","Open Particle Lab · Pressure"),
 S("Investigate expansion · 12 min","Open Particle Lab in Temperature, Volume and Density. Heat and cool the gas under the movable lid. Compare a cooler and warmer condition with the same number of particles; allow the lid to settle.",[
 T("pr-expand","Record two approximate readings or observations from the expansion model. Describe how volume and density changed when the gas warmed, and explain why the sealed mass did not change.",25,"Cool: ... Warm: ..."),
 N("pr-density","In a separate ideal example, 12 g of material occupies 20 cm³ before warming and 24 cm³ afterward. Enter its final density in g/cm³.",0.5,"12 ÷ 24 = 0.50 g/cm³.")],"temperature","Open Particle Lab · Expansion"),
 S("Explain the mechanism · 14 min","Distinguish fixed-volume heating from heating under a movable lid.",[
 T("pr-cer","Explain the difference between heating gas in a rigid sealed container and under a movable lid. Use evidence from both models and the terms particle motion, pressure, volume and density. State one model limitation.",45,"In a rigid container... Under a movable lid...")])
 ]);
add("phase","Lab 05 · Energy without warming?","45 min","Compare particle arrangements and interpret a heating curve through melting and boiling.","states","SCI.8.E.4, SCI.8.E.5 · Particle attractions and phase changes",
 ["A solid's particles vibrate near fixed positions. Liquid particles move past one another. Gas particles are much farther apart. These are models of matter, not directly visible particles.",
 "For a pure substance at constant pressure, adding energy during melting or boiling changes the arrangement and attractions of particles without increasing its temperature until the phase change is complete. The moving Particle Lab is qualitative; the sample curve below is an idealized water example."],
 [
 S("Predict · 7 min","Think about both motion and arrangement.",[
 C("ph-motion","Which statement best describes particles in a solid?",["They are motionless","They vibrate around positions","They move freely like a gas"],1,"Solid particles are moving, even when the object appears still."),
 C("ph-matter","Which state has the greatest space between particles in typical conditions?",["Solid","Liquid","Gas"],2,"Gas particles are widely separated."),
 T("ph-predict","Predict what will happen to the motion and arrangement of particles as a solid is warmed into a liquid.",12,"As energy is added...")]),
 S("Observe the particle model · 13 min","Open Particle Lab · States of matter. Choose a low, middle and high temperature setting. Allow the particles to settle at each setting. If the model shows a mixture, describe that rather than forcing a label.",[
 T("ph-observe","For each of three settings, record the setting/readout, motion, spacing and observed arrangement. Identify which state or mixture you think the model represents.",24,"Low: ...\nMiddle: ...\nHigh: ..."),
 T("ph-compare","Compare two settings and describe one feature the model helps you understand and one feature it cannot measure accurately.",20,"At ___ compared with ___...")],"states","Open Particle Lab · States"),
 S("Interpret a heating curve · 15 min","Idealized water at normal pressure, heated at a constant rate: minute 0 = −10°C; 2 = 0°C; 6 = 0°C; 10 = 50°C; 14 = 100°C; 20 = 100°C; 22 = 110°C (steam). Draw a line graph on paper if your teacher requests one. These are invented example data.",[
 N("ph-melt","How many minutes does the first temperature plateau last?",4,"Minute 6 − minute 2 = 4."),
 C("ph-boil","What is happening during the plateau from minute 14 to 20?",["Ice is melting","Water is boiling","No energy is entering"],1,"At 100°C and normal pressure, liquid water is changing into steam."),
 T("ph-plateau","Why can the heater keep supplying energy between minutes 2 and 6 while the temperature stays constant?",22,"Energy is used to...")]),
 S("Compare substances · 10 min","Suppose two equal masses of different substances begin melting at their own melting points. Substance X needs more energy to finish melting than Y.",[
 T("ph-cer","Explain what stronger particle attractions can mean for the energy needed to change phase. Refer to the heating curve, the particle model, and why two substances may behave differently. Avoid claiming that all phase changes occur at the same temperature.",40,"The curve shows...")])
 ]);
add("winter-lake","Lab 06 · Why Manitoba lakes survive winter","50 min","Use a freshwater density model to explain ice cover, heat capacity and the importance of water to life.","water","SCI.8.E.2, SCI.8.E.6 · Water properties",
 ["Freshwater reaches its greatest density near 4°C. Ice is less dense than liquid water, so it floats. Ice cover can reduce heat loss from the water below. This does not guarantee every lake stays liquid or oxygen-rich all winter.",
 "Water also has a high heat capacity and dissolves many substances. These properties help regulate temperature and move dissolved nutrients, but water does not dissolve everything."],
 [
 S("Predict · 8 min","Think about the density of freshwater near freezing.",[
 C("wa-ice","Why does ice usually float on freshwater?",["It has no mass","It is less dense than the liquid","It has a higher temperature"],1,"Ice's open structure produces lower density."),
 C("wa-dense","At approximately which temperature is freshwater densest?",["0°C","4°C","20°C"],1,"Freshwater density reaches a maximum near 4°C."),
 T("wa-predict","Predict where ice, near-freezing water and roughly 4°C water might be found in a deep freshwater lake during a typical winter.",15,"Near the surface...")]),
 S("Run the winter lake model · 18 min","Open Why Ice Floats / Winter Lake Density Lab. Record liquid water at 0°C, 4°C, 10°C and 20°C, then record ice. Use the nearest selectable temperature if necessary and note the actual value. Write your explanation and download the investigation.",[
 E("wa-report","Import the lake-density report with five samples, including ice.","Choose lake-density-investigation.txt","Use the density indexes for ice and at least two liquid samples to explain the pattern.",24,"The density index at ___ ...")],"water","Open Winter Lake Density Lab"),
 S("Apply water's other properties · 14 min","Illustrative equal-energy comparison: 100 g of water warms by 5°C while 100 g of another liquid warms by 15°C. In a separate example, dissolved salt travels through water but clean sand mostly settles.",[
 C("wa-heat","Which liquid has the higher heat capacity in this example?",["Water","The other liquid","They must be equal"],0,"For the same mass and energy input, water has a smaller temperature change."),
 T("wa-climate","Explain how water's high heat capacity can moderate temperature changes near a large body of water.",20,"Water absorbs..."),
 T("wa-solvent","Explain why dissolving substances is useful for living organisms, and use the sand example to explain why 'universal solvent' does not mean water dissolves everything.",24,"Dissolved nutrients...")]),
 S("Scientific explanation · 10 min","Bring together density, heat capacity and life.",[
 T("wa-cer","Write a short explanation for a visitor to a Manitoba lake. Use model evidence to explain why ice forms above liquid water, how water's thermal properties help moderate temperatures, and one reason winter survival is not guaranteed.",45,"The lake freezes at the surface because...")])
 ]);
add("waterway","Lab 07 · Waterway incident","60 min","Identify a fictional spill, compare controlled model trials and defend a response plan.","water","Culminating application · Density, viscosity, temperature and environmental decision-making",
 ["A fictional spill threatens a Manitoba wetland. Your job is to act as a scientific adviser, not as a cleanup worker. You will calculate liquid density, compare flow indexes at different temperatures and evaluate response plans within a seven-credit model budget.",
 "The samples and plan results are invented teaching data, not actual spill forecasts. Real responders require professional training, site-specific evidence and authorization."],
 [
 S("Establish the evidence · 10 min","Freshwater has a density of approximately 1.00 g/mL. Sample A has mass 88 g and volume 100 mL; sample B has mass 104 g and volume 100 mL.",[
 N("sp-density","Calculate sample A's density in g/mL.",.88,"88 ÷ 100 = 0.88 g/mL."),
 C("sp-position","If the liquids do not mix, which sample is expected to float on freshwater?",["A","B","Both"],0,"Sample A has a lower density than freshwater; sample B has a higher density."),
 T("sp-predict","Predict what will happen to the flow index of the same liquid when it warms. Explain how you will make a controlled comparison.",15,"I predict... I will keep...")]),
 {title:"Run the investigation · 25 min",intro:"Open the Waterway Incident model. Record samples A and B at 15°C, then A at 5°C or 25°C. Compare at least three response plans, including two under identical temperature and wind. Write your model recommendation, download the report and return here.",source:{href:"../science/waterway-investigation.html",title:"Open Waterway Incident model"},questions:[
 E("sp-report","Import your completed investigation report.","Choose waterway-investigation.txt","Use two same-sample measurements to explain the relationship between temperature and flow index.",24,"At ___°C, ..."),
 T("sp-plans","Compare two plans at identical weather settings. Give the plan names, costs, recovered units and shoreline exposure. Explain why this is a fairer comparison than changing weather as well.",30,"Plan 1... Plan 2...") ]},
 S("Evaluate the trade-offs · 12 min","All 100 model units are assigned to recovered, shoreline exposure or remaining away from shore. Remaining liquid can still cause harm.",[
 C("sp-limit","Why is the plan with the least shoreline exposure not necessarily the best in reality?",["The model includes every ecosystem impact","Unrecovered liquid and safety, cost and site conditions also matter","Temperature has no effect"],1,"A single simplified outcome cannot establish the overall best real-world response."),
 T("sp-particles","Explain why most liquids flow more easily when warmed using particle motion and attractions. Distinguish viscosity from density.",24,"When temperature increases..."),
 T("sp-ecosystem","Explain two ways floating pollution could affect a wetland and identify one piece of real environmental evidence missing from the model.",25,"One possible effect...")]),
 S("Briefing for the response team · 13 min","Write an evidence-based recommendation for the fictional model scenario only.",[
 T("sp-cer","Recommend one model response plan within budget. Cite specific results from at least two matched-weather trials, explain the trade-off, and identify two limits of the simulation. Include what additional information professionals would need before acting.",60,"Recommendation... Evidence... Reasoning... Limitations...")])
 ]);
})(window);
