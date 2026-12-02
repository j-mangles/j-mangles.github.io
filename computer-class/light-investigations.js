/* Grade 8 Solar Energy & Light investigations; aligned with the site’s existing 14-lesson sequence. */
(function(g){
"use strict";
const list=g.ComputerClassData.activities,base="../science/#light/";
const C=(id,prompt,options,correct,why)=>({id,type:"choice",prompt,options,correct,why});
const N=(id,prompt,answer,why,tolerance=.01)=>({id,type:"number",prompt,answer,why,tolerance});
const T=(id,prompt,minWords,placeholder)=>({id,type:"text",prompt,minWords,placeholder});
const E=(id,prompt,fileLabel,reflectionLabel,minWords)=>({id,type:"evidence",prompt,fileLabel,reflectionLabel,minWords,placeholder:"Use your recorded results..."});
const S=(title,intro,questions,lesson,linkTitle)=>({title,intro,questions,...(lesson?{source:{href:base+lesson,title:linkTitle}}:{})});
function add(id,title,time,summary,lesson,focus,reading,sections){list.push({id:"science-light-"+id,subject:"sci",subjectName:"Science",grade:"Grade 8",title,time,summary,lesson:base+lesson,lessonText:"Read related science lesson",focus:"Solar Energy and Light · "+focus,reading,sections});}
add("transfer","Light investigation 01 · Where did the energy go?","50 min","Investigate energy conservation, useful outputs and potential-to-kinetic transformations.","u3t1-energy","Energy transfer and conservation",[
 "Energy is transferred and transformed, rather than created or destroyed. A device may transfer some energy in a useful way while other energy spreads into its surroundings. Useful output depends on the intended task.",
 "The Energy Transfer Studio uses invented transfer percentages. The hill model assumes a frictionless descent from rest, so gravitational potential energy and kinetic energy add to the starting mechanical energy."
],[
 S("Prediction · 8 min","Consider a flashlight and a toaster.",[
 C("lt-useful","Which output is usually useful in a toaster?",["Sound","Thermal energy transferred to the bread","Energy disappearing"],1,"Heating the bread is the intended energy transfer."),
 T("lt-predict","Explain what happens to energy in a flashlight. Predict how increasing the useful output percentage affects other output if input stays constant.",22,"Chemical energy...")]),
 S("Investigate · 20 min","Open Energy Transfer Studio. In the transformations tab choose flashlight, set input to 100 J and useful output to 20%, record; change only useful output to 60%, record. Then open Potential → kinetic, hold mass at 2 kg and record two different heights. Download your report.",[
 E("lt-report","Import the Energy Transfer Studio report.","Choose energy-transfer-investigation.txt","Compare the two 100 J trials. Explain how total energy stayed constant while its distribution changed.",25),
 N("lt-other","At 100 J input and 60% useful output, how much energy is transferred in other ways (J)?",40,"100 − 60 = 40 J."),
 T("lt-hill","Compare the two hill trials. Explain the relationship between height, potential energy and kinetic energy, and why friction would change the idealized results.",30,"At the higher point...")],"u3t1-energy","Open Energy Transfer Studio"),
 S("Apply · 12 min","Compare transfer pathways for everyday devices.",[
 T("lt-toaster","Compare a toaster and flashlight: identify energy input, useful output and another output for each. Explain why 'wasted' energy is not destroyed.",30,"The toaster..."),
 C("lt-conserve","If useful output decreases while input remains 100 J, what must happen to the other output in the model?",["It increases.","It also decreases.","Energy is destroyed."],0,"The outputs must still sum to the input.")]),
 S("Conclusion · 10 min","Use the two investigations to explain conservation.",[
 T("lt-cer","Write a claim supported by at least two numerical results and explain energy conservation in a real device and an idealized hill. Identify one model limitation.",50,"My evidence...")])
 ]);
add("albedo","Light investigation 02 · Snow, grass and pavement","45 min","Use controlled albedo comparisons to explain differences in absorbed solar energy.","u3t2-albedo","Reflection, absorption and fair tests",[
 "Albedo is the fraction of incoming radiation reflected by a surface. A high-albedo surface reflects more; a low-albedo surface absorbs more if transmission is negligible.",
 "The Solar Spectrum & Albedo Explorer divides 100 incoming units into reflected and absorbed amounts. It does not calculate actual surface temperatures or atmospheric energy transfers."
],[
 S("Predict · 8 min","Compare an illustrative dark surface (20% albedo) and bright snow-like surface (70%).",[
 C("la-predict","With equal sunlight, which absorbs more in this model?",["20% albedo","70% albedo","Both absorb the same"],0,"Lower albedo means less reflected and more absorbed when transmission is omitted."),
 T("la-fair","Identify three conditions to keep the same if you test heating of two different coloured surfaces in a physical lab.",20,"Same lamp...")]),
 S("Collect evidence · 17 min","Open the light unit's Solar Spectrum & Albedo Explorer and select Sunlight and albedo. Test 20%, 40%, 70% and 90% with 100 incoming units. Record reflected and absorbed units for every trial in your written response.",[
 T("la-table","Record four rows using this format: albedo | incoming | reflected | absorbed. Identify the controlled variable.",20,"20% | 100 | ..."),
 N("la-diff","How many more units are absorbed at 20% than at 70% albedo?",50,"80 − 30 = 50 units."),
 T("la-pattern","Explain the pattern using the recorded results. Does the model provide actual temperature measurements?",24,"As albedo increases...")],"u3t1-budget","Open light lesson and use unit-level Albedo Explorer"),
 S("Apply to Manitoba · 10 min","Consider seasonal snow cover and darker ground.",[
 C("la-feedback","If snow melts and exposes darker ground, what can happen to absorbed sunlight, other things equal?",["It increases.","It must decrease.","It becomes zero."],0,"Lower albedo can increase absorption."),
 T("la-limit","Explain why surface temperature also depends on factors besides albedo. Name two such factors and describe one control for a fair heating experiment.",26,"Wind...")]),
 S("Conclusion · 10 min","Use numerical evidence to explain a seasonal surface change.",[
 T("la-cer","Explain how a change from snow cover to exposed ground could affect reflected and absorbed sunlight. Cite two measured model results, describe one possible feedback and explain why this is not a temperature forecast.",50,"When snow...")])
 ]);
add("refraction","Light investigation 03 · The bent ray case","50 min","Compare refraction between air, water and glass using controlled ray-tracing trials.","u3t2-refraction","Light interactions and evidence",[
 "Refraction occurs when light changes speed across a boundary and changes direction unless it enters along the normal. Angles are measured relative to the normal, not the surface.",
 "The ray model uses approximate refractive indexes for air, water and glass. It includes total internal reflection when light attempts to pass from a higher to lower refractive index at a sufficiently large angle."
],[
 S("Predict · 8 min","Light crosses from air into water at 45° from the normal.",[
 C("lr-pred","Which way is the refracted ray expected to bend?",["Toward the normal","Away from the normal","Along the boundary in every case"],0,"Light entering a higher-index material at an angle bends toward the normal."),
 T("lr-control","Explain how to compare different materials fairly while testing the effect of the receiving material.",18,"Keep the incident angle...")]),
 S("Run the ray lab · 20 min","Record air→water at 30° and 60°, air→glass at 60°, then water→air at 30° and 60°. Use the record button. Download the report.",[
 E("lr-report","Import your ray lab report.","Choose refraction-investigation.txt","Compare air→water and air→glass at 60°. Give both refracted angles and explain which bends more toward the normal.",28),
 T("lr-angle","Compare the two air→water trials. Describe how changing the incident angle affects the refracted angle.",22,"At 30°..."),
 T("lr-tir","Compare water→air at 30° and 60°. Explain the difference between a refracted ray and total internal reflection.",24,"At the larger angle...")],"u3t2-refraction","Open Refraction Ray Lab"),
 S("Explain real observations · 12 min","Think of a straw partly submerged in water.",[
 C("lr-normal","Which direction is the normal line?",["Perpendicular to the boundary","Parallel to the boundary","Always along the ray"],0,"The normal is perpendicular to the boundary."),
 T("lr-straw","Use refraction to explain why a submerged straw appears bent or a submerged object appears shallower. Include how light enters the observer's eye.",30,"Light travels...")]),
 S("Conclusion · 10 min","Distinguish prediction and observation.",[
 T("lr-cer","Use at least two recorded ray angles to explain how material and incident angle influence refraction. State one limitation of an idealized ray diagram.",45,"The ray...")])
 ]);
add("colour","Light investigation 04 · The missing colours","45 min","Investigate prism dispersion and why object colour depends on illumination.","u3t3-colour","Visible light, reflection and absorption",[
 "White light includes a range of visible wavelengths. A prism separates wavelengths because they refract differently. Objects appear coloured when some wavelengths reach the eye after reflecting from them.",
 "The colour model uses three idealized light channels (red, green and blue) and simplified surface reflection; actual spectra and surfaces are more complex."
],[
 S("Predict · 8 min","A red surface reflects red light strongly and absorbs much of the rest.",[
 C("lc-pred","What should a red surface look like under idealized green-only light?",["Bright red","Dark","Bright white"],1,"The idealized green light does not contain red to reflect."),
 T("lc-light","Explain why a colour observation depends on both the light source and surface.",18,"The source supplies...")]),
 S("Collect evidence · 17 min","Open Prism & Colour Lab. Record at least one prism observation comparing red and violet. In Objects under coloured light, test red surface under white, red and green lamps, then yellow surface under green and blue lamps. Record observations and download.",[
 E("lc-report","Import your colour lab report.","Choose prism-colour-investigation.txt","Compare two observations of the same surface under different lamps, including which channels reach the eye.",25),
 T("lc-prism","Explain why a prism separates white light. Does this mean that the prism creates the colours?",22,"Different wavelengths...")],"u3t3-colour","Open Prism & Colour Lab"),
 S("Interpret · 10 min","Apply the model to a theatre costume under changing lights.",[
 C("lc-yellow","Which channel is reflected in the simplified model by a yellow surface under green-only light?",["Blue","Green","Red and blue"],1,"The yellow surface reflects red and green when present, but only green is supplied."),
 T("lc-theatre","Explain why a costume designer must consider stage lighting and material together. Include one limitation of the three-channel model.",25,"A costume...")]),
 S("Conclusion · 10 min","Use evidence rather than colour labels alone.",[
 T("lc-cer","Explain an unexpected colour observation using at least two recorded trials and the concepts of selective reflection and absorption. Connect this to why a prism can separate white light.",45,"My observations...")])
 ]);
add("spectrum","Light investigation 05 · Beyond the visible","45 min","Compare electromagnetic bands and evaluate applications and safety.","u3t3-em","Electromagnetic radiation and sun safety",[
 "Radio, microwave, infrared, visible, ultraviolet, X-ray and gamma radiation belong to the electromagnetic spectrum. Higher frequency corresponds to shorter wavelength in vacuum and higher photon energy.",
 "Risk depends on radiation type, intensity and exposure. Invisible does not automatically mean dangerous; visible light can also be harmful at sufficiently high intensity."
],[
 S("Predict · 8 min","Consider infrared, visible and ultraviolet radiation.",[
 C("ls-frequency","Which of these has the highest frequency?",["Infrared","Visible light","Ultraviolet"],2,"Ultraviolet has a higher frequency than visible or infrared."),
 T("ls-predict","Explain why it is misleading to rank all radiation as equally hazardous simply because we cannot see it.",18,"Risk depends...")]),
 S("Explore the spectrum · 17 min","Open the Solar Spectrum & Albedo Explorer and select Electromagnetic spectrum. Compare radio with visible, infrared with ultraviolet, and ultraviolet with X-ray. Record wavelength, frequency and photon energy comparisons for all three pairs.",[
 T("ls-table","Record the three pairs with the direction of each comparison: wavelength, frequency and photon energy. Include one application for each pair.",35,"Radio vs visible..."),
 C("ls-wave","If a band has shorter wavelength than visible light in vacuum, its frequency is generally...",["Lower","Higher","Identical"],1,"For electromagnetic waves in vacuum, wavelength and frequency are inversely related."),
 T("ls-use","Explain how two applications depend on different radiation bands, using evidence from the explorer.",25,"Thermal cameras...")],"u3t3-em","Open spectrum lesson and use unit-level Spectrum Explorer"),
 S("Sun safety · 10 min","Apply the ideas to a bright winter day.",[
 C("ls-safe","Which is a sensible sun-safety practice outdoors?",["Look directly at the Sun to judge intensity.","Use shade, protective clothing and appropriate sunscreen.","Assume UV is absent when it is cold."],1,"UV exposure can occur even when temperatures are low."),
 T("ls-snow","Explain why snowy conditions do not automatically eliminate UV exposure. Describe two appropriate protective choices.",22,"Snow may reflect...")]),
 S("Conclusion · 10 min","Communicate a practical comparison.",[
 T("ls-cer","Write a short science explanation comparing infrared, visible and ultraviolet radiation. Include wavelength/frequency, an application and a safety consideration; distinguish model rankings from measured exposure.",45,"These bands...")])
 ]);
add("food-energy","Light investigation 06 · Energy through a wetland","50 min","Connect photosynthesis with transfer efficiency and energy pyramids.","u3t4-chains","Photosynthesis and ecosystems",[
 "Producers use light energy to form chemical energy in organic molecules during photosynthesis. Energy moves through feeding relationships, but only part becomes biomass available to the next trophic level.",
 "The Energy Pathway Studio applies the same illustrative transfer percentage at every level. Actual transfer efficiencies vary; energy not transferred to the next level is not destroyed."
],[
 S("Establish the pathway · 8 min","Consider algae, zooplankton, small fish and predatory fish.",[
 C("lf-producer","Which is the producer in this chain?",["Algae","Zooplankton","Predatory fish"],0,"Algae capture light energy through photosynthesis."),
 T("lf-photo","Write the photosynthesis word equation and explain what happens to light energy.",20,"Carbon dioxide...")],"u3t4-photosynthesis","Read photosynthesis lesson"),
 S("Run the model · 20 min","Use the wetland chain with 10,000 J at 10% transfer and then 20%. Record all four trophic energy amounts from each run in your written response. Download the final run's report.",[
 E("lf-report","Import the final energy pathway report.","Choose energy-pathway-investigation.txt","Compare your two trials using the four amounts from each. Keep starting producer energy constant.",30),
 N("lf-10","At 10% transfer from 10,000 J at producer level, how much energy is available at the tertiary consumer level (J)?",10,"10,000 × .1 × .1 × .1 = 10 J."),
 N("lf-20","At 20% transfer from the same producer level, how much reaches the tertiary consumer (J)?",80,"10,000 × .2 × .2 × .2 = 80 J."),
 T("lf-pattern","Explain why relatively small changes in transfer efficiency can affect energy available at higher trophic levels.",24,"Each step...")],"u3t4-chains","Open Energy Pathway Studio"),
 S("Account for energy · 12 min","Energy may be transferred to surroundings or remain in uneaten material.",[
 C("lf-loss","What does the model's 90% not transferred at a level mean?",["Energy was destroyed.","All energy became food for the next consumer.","Energy was used or transferred elsewhere, rather than all becoming biomass for the next level."],2,"Energy conservation still applies."),
 T("lf-limit","Why is a fixed percentage an approximation rather than a prediction for every Manitoba wetland?",22,"Actual organisms...")]),
 S("Conclusion · 10 min","Connect solar energy to the highest consumer.",[
 T("lf-cer","Use the two numerical model trials and photosynthesis to explain why producers support the food chain and why less energy is available at higher levels. Include one limitation.",50,"Solar energy...")])
 ]);
add("greenhouse","Light investigation 07 · Earth’s energy balance","50 min","Compare greenhouse gas and surface-albedo mechanisms, then explain a feedback loop.","u3t5-greenhouse","Radiation and climate feedback",[
 "Sunlight supplies energy; Earth emits infrared radiation. Greenhouse gases absorb and re-emit some infrared radiation in different directions. The natural greenhouse effect helps make Earth habitable.",
 "Increasing greenhouse gases changes outgoing energy at a given temperature; the climate adjusts over time. The classroom greenhouse model shows conceptual energy pathways, not a numerical climate projection. Albedo concerns incoming sunlight, a distinct mechanism."
],[
 S("Identify energy paths · 8 min","Distinguish incoming solar energy from emitted infrared.",[
 C("lg-ir","Which radiation does a warm surface mainly emit at Earth-like temperatures?",["Infrared","Gamma radiation","Only ultraviolet"],0,"Earth's thermal radiation is mainly infrared."),
 T("lg-natural","Explain the natural greenhouse effect without describing greenhouse gases as a solid roof or claiming they create energy.",22,"Some infrared...")]),
 S("Compare mechanisms · 20 min","Open the Greenhouse Effect Explorer. Test the relative gas slider near low, middle and high values. Describe incoming sunlight and outgoing/re-emitted infrared arrows at each setting. Then use the unit's Albedo Explorer at 20% and 70% albedo.",[
 T("lg-gas","Record the three relative slider settings and what the diagram shows for infrared pathways. Explain what stays unchanged in the illustration.",28,"Low... Middle... High..."),
 T("lg-albedo","Record reflected and absorbed units for both albedo trials. Explain the distinction between reflection of incoming sunlight and absorption/re-emission of outgoing infrared.",30,"20%... 70%..."),
 N("lg-absorbed","At 70% albedo and 100 incoming units, how many are absorbed in the surface model?",30,"100 − 70 = 30.")],"u3t5-greenhouse","Open Greenhouse Effect Explorer"),
 S("Connect a feedback · 12 min","Read Human-Accelerated Warming and Feedback.",[
 C("lg-loop","Which sequence describes a reinforcing ice-albedo feedback?",["Warming → ice loss → lower albedo → increased absorption","Warming → ice loss → higher albedo → no absorption","Warming → no change in ice → energy created"],0,"Less reflective ice can expose darker surfaces and increase absorption."),
 T("lg-limit","Identify two factors omitted by the simplified models. Explain why they cannot predict the temperature in your community.",25,"Clouds...")],"u3t5-balance","Read climate feedback lesson"),
 S("Conclusion · 10 min","Write a qualified causal explanation.",[
 T("lg-cer","Distinguish the natural greenhouse effect, human-added greenhouse gases and ice-albedo feedback. Use two recorded observations and explain a limitation. Do not claim the model predicts a specific temperature.",55,"The natural greenhouse effect...")])
 ]);
add("resources","Light investigation 08 · Powering a community","50 min","Compare energy sources, weighted criteria and competing priorities in a Manitoba-inspired decision.","u3t1-resources","Energy resources and trade-offs",[
 "Hydroelectric generation, wind, solar, fossil fuels and nuclear power transfer energy through different pathways. Every energy source has costs and impacts; renewable does not mean impact-free.",
 "The Energy Decision Lab allows you to set criteria weights and evidence-based ratings. Ratings are student judgements, not measured prices or emissions."
],[
 S("Set criteria · 8 min","Choose Manitoba hydropower and one other source.",[
 C("le-hydro","Which energy pathway best describes hydroelectric generation?",["Moving water → turbine rotation → electrical energy","Light → sound → food","Electrical energy → rainfall"],0,"Flowing water turns turbines connected to generators."),
 T("le-criteria","Explain why a community might prioritize reliability, affordability, local land/water impacts and operating emissions differently.",25,"A community...")]),
 S("Compare choices · 20 min","Open Energy Decision Lab. Choose your two sources. Enter 1–5 ratings for all four criteria, with reasons based on the lesson. Record the first weights, ratings and calculated result. Change one priority weight and recalculate; keep ratings unchanged if the tool allows. Otherwise record what changed.",[
 T("le-first","Record both sources, all four criteria weights, ratings for both sources, and the first weighted scores. Justify two of your ratings with lesson details.",35,"Reliability..."),
 T("le-second","Record the revised weights and scores. Explain why changing priorities may change the recommendation even if scientific facts do not change.",28,"When the priority...")],"u3t1-resources","Open Energy Decision Lab"),
 S("Evaluate consequences · 12 min","Consider benefits and impacts for different communities.",[
 C("le-renew","Which statement about renewable energy is accurate?",["It has no environmental effects.","It can be replenished but still has environmental and social impacts.","It never requires infrastructure."],1,"Renewable sources still require facilities and can affect people and ecosystems."),
 T("le-local","Compare two potential local impacts of your energy choices and identify one additional piece of real evidence you would need.",28,"One impact...")]),
 S("Recommendation · 10 min","Make a qualified decision rather than assuming one universal best source.",[
 T("le-cer","Recommend an energy source or a mix for the fictional community. Cite the comparison results, justify the priority weights, explain one trade-off and name a limitation of subjective ratings.",55,"I recommend...")])
 ]);
add("ledger","Light investigation 09 · Earth’s energy ledger","60 min","Quantitatively investigate incoming and outgoing energy, albedo, atmospheric infrared absorption and equilibrium.","u3-review","SCI.8.E.7, E.13, E.15, E.17 · Culminating energy-budget reasoning",[
 "The one-layer model tracks 100 incoming solar units. Albedo determines reflection; the remaining solar energy is absorbed at the surface. The model atmosphere absorbs a chosen fraction of surface infrared and emits half of that energy upward and half downward.",
 "Positive net gain means more energy enters the system than leaves at the current setting. Balance means absorbed solar equals outgoing infrared. This model omits time, convection, clouds, oceans and atmospheric absorption of sunlight. The IR absorptivity control is not a concentration of greenhouse gases."
],[
 S("Establish the ledger · 10 min","Start with 100 incoming solar units and 30% albedo.",[
 N("ll-solar","How many solar units are absorbed if 30% are reflected?",70,"100 − 30 = 70."),
 C("ll-net","Which expression gives the net energy gain of the entire model?",["Absorbed solar minus outgoing infrared","Downward infrared plus reflected sunlight","Reflected sunlight minus incoming sunlight"],0,"The net gain compares energy entering and leaving the whole system."),
 T("ll-predict","Predict what happens to net energy gain if albedo decreases but all other settings are held constant. Predict what happens if infrared absorptivity increases at fixed emission.",25,"I predict...")]),
 {title:"Run the quantitative lab · 25 min",intro:"Open Earth’s Energy Ledger. Record baseline (30% albedo, 50% IR absorptivity, 100 surface emission). Change only albedo to 20%, record. Restore baseline, change only IR absorptivity to 70%, record. Then use Set emission to equilibrium and record. Write your explanation and download the report.",source:{href:"../science/earth-energy-ledger.html",title:"Open Earth’s Energy Ledger"},questions:[
 E("ll-report","Import the complete report with matched comparisons and a balanced trial.","Choose earth-energy-budget.txt","Compare the baseline with the lower-albedo trial and with the higher-absorptivity trial. Include net gain and outgoing IR or absorbed solar values.",32),
 N("ll-out","At 100 surface-emission units and 50% atmospheric infrared absorptivity, how many IR units leave to space? Half the absorbed IR is emitted upward.",75,"50 direct + 25 upward = 75."),
 T("ll-equilibrium","Describe the equilibrium trial and compare its surface emission, outgoing infrared and net gain with the trial immediately before it. Explain why the change is a model adjustment, not an elapsed-time prediction.",32,"Before... At balance...") ]},
 S("Interpret and apply · 12 min","Connect the ledger to the unit’s surface and atmosphere explorations.",[
 C("ll-feedback","Which statement describes the ice-albedo feedback?",["Lower albedo can increase absorbed sunlight, reinforcing warming.","Ice loss creates new energy.","Albedo and infrared absorptivity are identical."],0,"Lower reflection increases absorption, all else equal."),
 T("ll-limits","Name two omitted physical processes and explain why the model cannot predict Manitoba's future temperature. Distinguish albedo from greenhouse-gas effects.",30,"This model...")]),
 S("Culminating explanation · 13 min","Explain the energy budget with model evidence.",[
 T("ll-cer","Write a coherent explanation linking sunlight, reflection, surface heating, infrared radiation, atmospheric absorption/re-emission and energy balance. Cite two controlled comparisons, explain one feedback, and identify two limitations.",60,"Energy enters...")])
 ]);
})(window);
