/* Grade 8 architecture investigations: Greece L8 and Rome L9.
   Schematic reconstructions and invented route measurements are not archaeological surveys. */
(function(g){
"use strict";
const list=g.ComputerClassData.activities,base="../social-studies/";
const C=(id,prompt,options,correct,why)=>({id,type:"choice",prompt,options,correct,why});
const N=(id,prompt,answer,why,tolerance=.01)=>({id,type:"number",prompt,answer,why,tolerance});
const T=(id,prompt,minWords,placeholder)=>({id,type:"text",prompt,minWords,placeholder});
const E=(id,prompt,fileLabel,reflectionLabel,minWords)=>({id,type:"evidence",prompt,fileLabel,reflectionLabel,minWords,placeholder:"Use details from your observations..."});
const S=(title,intro,questions,source)=>({title,intro,questions,...(source?{source:{href:base+source[0],title:source[1]}}:{})});
list.push({
 id:"social-greece-parthenon",subject:"ss",subjectName:"Social Studies",grade:"Grade 8",
 title:"Architecture investigation · Inside the Parthenon",time:"50 min",
 summary:"Rotate the temple, examine its plan and connect architecture with religion, art and political power.",
 lesson:base+"#greece-l8",lessonText:"Read The Golden Age of Athens",focus:"Ancient Greece · Cluster 3 · Historical significance and evidence",
 reading:[
 "The Parthenon was built on the Athenian Acropolis during the fifth century BCE. It was a sanctuary of Athena, with an exterior Doric colonnade, sculpted metopes and pediments, and an Ionic frieze around the central building.",
 "The Delian League began as an alliance; Athens increasingly controlled its contributions, and some tribute supported its building programme. The reconstruction helps us investigate architectural arrangements but cannot independently establish how every worker or allied community experienced the project."
 ],
 sections:[
 S("Read the monument · 8 min","Before opening the model, identify the building's historical context.",[
 C("pa-purpose","Which deity was honoured by the Parthenon?",["Athena","Zeus","Apollo"],0,"The temple honoured Athena, the city's patron deity."),
 C("pa-date","Which event happened earlier?",["Parthenon construction began in 447 BCE.","The League treasury moved to Athens in 454 BCE.","They occurred in the same year."],1,"454 BCE comes before 447 BCE."),
 T("pa-predict","Predict how a temple's structure and decoration could communicate both religious beliefs and civic power.",15,"The design might...")]),
 S("Explore the reconstruction · 20 min","Rotate the model. Select the Doric columns, pediments, metopes, Ionic frieze and central rooms. Remove the roof and enable cutaway. Compare with the floor plan. Write three observations in the studio and download them.",[
 E("pa-report","Import the three architectural observations.","Choose parthenon-observations.txt","Compare two features from different parts of the temple. Name each feature and explain how it supports a structural, religious or artistic purpose.",28),
 N("pa-count","There are 8 columns at each narrow end and 17 along each long side. Each corner is counted twice. How many unique perimeter columns are there?",46,"2 × 8 + 2 × 17 − 4 = 46."),
 T("pa-layout","Use the floor plan to compare the eastern and western rooms. Identify the location and significance of the Athena statue.",25,"Eastern room... Western room...")],["parthenon-studio.html","Open the Parthenon Architecture Studio"]),
 S("Architecture as evidence · 12 min","The Acropolis Museum and Acropolis Restoration Service links in the studio support its architectural arrangement. Read the lesson about the Delian League.",[
 C("pa-frieze","Which feature was unusual in a predominantly Doric temple?",["An Ionic continuous frieze around the central building","The existence of a roof","The presence of a stepped platform"],0,"The Parthenon combined Doric exterior architecture with an Ionic frieze."),
 T("pa-limits","Why would the columns and sculptural decoration alone be insufficient evidence to determine whether allied communities agreed with the building programme? What additional evidence would you seek?",28,"The model shows... It does not show...")]),
 S("Curator's interpretation · 10 min","Write a museum label for visitors who see the building only as a beautiful monument.",[
 T("pa-label","Write a balanced label explaining the temple's religious purpose, two specific architectural details, the historical context of Athenian power, and one limitation of the reconstruction. Distinguish a design feature from a historical claim.",55,"The Parthenon...")])
 ]});
list.push({
 id:"social-rome-aqueduct",subject:"ss",subjectName:"Social Studies",grade:"Grade 8",
 title:"Architecture investigation · Build a Roman aqueduct",time:"55 min",
 summary:"Inspect an arcade, design a continuous downhill route and evaluate the consequences of Roman public works.",
 lesson:base+"#rome-l9",lessonText:"Read Built to Last: Engineering and City Life",focus:"Ancient Rome · Cluster 3 · Technology, geography and society",
 reading:[
 "Roman engineers carried water from higher sources to cities using gravity. Much of an aqueduct's length could run at or below ground; arches helped maintain a channel across low terrain, and tunnels could pass through high ground.",
 "Your route has six sites, spaced two kilometres apart. Its elevations, costs and acceptable gradients are fictional classroom rules, not Roman engineering standards. A successful route must meet every segment's gradient target and the construction budget."
 ],
 sections:[
 S("Inspect the structure · 10 min","Open the studio and select the channel, keystone and voussoirs, piers, cover and foundations.",[
 C("aq-gravity","What normally moved water through Roman open-channel aqueducts?",["Steam pumps","Gravity","The keystone"],1,"Gravity moved water along a descending channel."),
 T("aq-arch","Explain how the arch stones, piers and foundations work together to support the channel above a valley. Use at least two named features.",24,"The arch... The piers..."),
 T("aq-ground","Why would it be misleading to picture every Roman aqueduct as a tall row of arches?",18,"Many channels...")],["rome-aqueduct-engineering.html","Open Roman Aqueduct Engineering Studio"]),
 S("Calculate and test routes · 20 min","The source elevation is 100 m and the reservoir elevation is 92 m. Intermediate sites are 2 km apart. Try three routes, including at least one that meets both the gradient target and the 23-credit budget. Record all three and download the report.",[
 N("aq-gradient","A channel drops from 98 m to 95 m over a 2 km segment. Calculate its gradient in metres of drop per kilometre.",1.5,"(98 − 95) ÷ 2 = 1.5 m/km."),
 E("aq-report","Import the route report.","Choose aqueduct-engineering-report.txt","Compare a successful and unsuccessful trial. Include one segment gradient and each route's cost, and identify the constraint that was not met.",30),
 T("aq-terrain","Use the actual site table in your successful route to explain why the valley requires an arcade and the ridge a tunnel. Compare ground and channel heights.",28,"Valley: ... Ridge: ...")],["rome-aqueduct-engineering.html","Return to the route model"]),
 S("Engineering and society · 12 min","Consider who paid for, built, maintained and used city infrastructure. Rome's water system served public and private uses, but access was unequal.",[
 C("aq-access","Which interpretation is best supported?",["Every household had identical private water access.","Public water infrastructure could broaden access, but benefits still varied.","Aqueducts had no connection to city life."],1,"Public fountains and other facilities could improve access without eliminating inequality."),
 T("aq-benefits","Explain two potential benefits of city water and one reason benefits could differ across social groups.",25,"Water could... However...")]),
 S("Present your design · 13 min","Write a recommendation to a fictional Roman city council. Evaluate model results, rather than claiming your route is an actual ancient aqueduct.",[
 T("aq-cer","Recommend your route with at least two recorded measurements, explain how gravity and terrain shape the design, identify a benefit for the city and discuss two model limitations. What extra information would engineers need for a real project?",55,"I recommend...")])
 ]});
list.push({
 id:"social-rome-colosseum",subject:"ss",subjectName:"Social Studies",grade:"Grade 8",
 title:"Architecture investigation · Inside the Colosseum",time:"50 min",
 summary:"Investigate the amphitheatre's structure, unequal seating and hidden labour using an architectural cutaway and surviving evidence.",
 lesson:base+"#rome-l9",lessonText:"Read Built to Last: Engineering and City Life",focus:"Ancient Rome · Cluster 3 · Technology, social organization and evidence",
 reading:[
 "The Flavian amphitheatre opened in 80 CE and was later modified with an underground service complex. Its arches, corridors and tiered seating made large public gatherings possible. Spectators were assigned places according to status.",
 "The rotatable model is a teaching reconstruction. Its bay counts, dimensions and underground layout are symbolic. The archaeological evidence about barriers and balustrades helps us examine how the building organized spectators."
 ],
 sections:[
 S("Read the building · 8 min","Predict what the building can reveal about Roman society.",[
 C("co-structure","Which architectural feature helped support repeated openings in the façade?",["Masonry arches and piers","A single wooden pole","The arena sand"],0,"Arches and piers helped support the outer structure."),
 T("co-predict","Predict how a building designed for thousands of spectators might reflect unequal social status. Name one feature you would inspect.",15,"I would inspect...")]),
 S("Explore the cutaway · 20 min","Open the Colosseum studio. Rotate the building, examine the façade, compare the seating bands and remove the arena floor. Complete and download the three notebook observations.",[
 E("co-report","Import your three architectural observations.","Choose colosseum-observations.txt","Compare two selected features and explain how they served different groups or functions.",28),
 T("co-hidden","What changes when you remove the arena floor? Describe two observed features and explain why the underground spaces matter for understanding the spectacle.",24,"Under the floor..."),
 C("co-rank","Which inference is supported by assigned seating and routes?",["Every spectator had the same view.","Architecture could reinforce social hierarchy.","The amphitheatre contained no public spaces."],1,"Different access routes and seating areas reflected social rank.")],["colosseum-studio.html","Open Inside the Colosseum"]),
 S("Examine surviving evidence · 12 min","Follow the Archaeological Park's barriers and balustrades reference in the studio. Use its description of seat numbers, parapets or access passages.",[
 T("co-source","Identify one actual archaeological detail from the reference. Explain what it suggests about seating or access and distinguish it from the schematic model.",28,"The surviving evidence..."),
 T("co-labour","Why can an impressive building tell us little about the feelings and experiences of the people compelled to work in its spectacles? What other evidence would you seek?",26,"The building shows...")]),
 S("Curator's interpretation · 10 min","Write for someone who considers the Colosseum only an entertainment venue.",[
 T("co-label","Write a balanced museum label using at least two architectural details and one piece of surviving evidence. Explain a connection to social hierarchy or imperial power, recognize the work behind the spectacle, and identify a model limitation.",55,"The Colosseum...")])
 ]});
list.push({
 id:"social-rome-city",subject:"ss",subjectName:"Social Studies",grade:"Grade 8",
 title:"Architecture investigation · Plan a Roman town",time:"55 min",
 summary:"Place public facilities, compare neighbourhood access and test a town's response to a water shortage.",
 lesson:base+"#rome-l9",lessonText:"Read Built to Last: Engineering and City Life",focus:"Ancient Rome · Cluster 3 · Geography, technology and social organization",
 reading:[
 "Roman towns contained public spaces, streets, shops, houses and facilities such as baths and fountains. Access to private amenities varied with wealth and location. Pompeii preserves important but incomplete evidence of everyday life.",
 "The planner uses fictional plots, resident groups, budgets, distances and water units. It distinguishes proximity to a fountain from total network capacity. It does not model the actual distribution of water to individual homes."
 ],
 sections:[
 S("Consider city needs · 8 min","Before planning, think about differences between households.",[
 C("ci-forum","What was a forum?",["A public civic and commercial centre","A private water pipe","A residential upper floor"],0,"Forums were public gathering places with civic, religious and commercial functions."),
 T("ci-needs","Identify two public facilities that could benefit residents of a crowded apartment district. Explain why private wealth could affect access to amenities.",22,"Public...")]),
 S("Design and test · 22 min","Open the city planner. Build a layout that meets all four goals under normal supply and record it. Keep its layout unchanged, switch to a dry period and record the second trial. Then revise the layout or compare a third plan. Download your report.",[
 E("ci-report","Import your city report containing three trials and a matched-layout weather comparison.","Choose roman-city-report.txt","Use the normal and dry results to compare water proximity, capacity and cost. Explain why proximity alone does not guarantee access.",28),
 N("ci-budget","A model town builds three fountains (3 credits each), two markets (3 each) and one drainage project (4). How many credits does it spend?",19,"3 × 3 + 2 × 3 + 4 = 19 credits."),
 T("ci-neighbour","Compare two districts using actual entries in your recorded district table. Explain how facility placement affects the two districts differently.",28,"District 1... District 2...")],["rome-city-planner.html","Open Roman City Planner"]),
 S("Compare with archaeological evidence · 12 min","Use the Pompeii reading linked in the planner. Distinguish the fictional grid from surviving city evidence.",[
 C("ci-limits","What does meeting every model goal establish?",["All Roman towns had equal access to water.","Your layout meets the invented model rules, not necessarily real Roman needs.","The model predicts historical disease rates."],1,"The simplified goals are tools for comparing plans, not historical proof."),
 T("ci-source","Identify one real urban feature described in the Pompeii reading. Explain a similarity or difference between that evidence and your model.",25,"The Pompeii reading...")]),
 S("Advise the town council · 13 min","Make a recommendation that addresses a dry-period trade-off. The normal-water goal cannot be fully met during the modeled shortage.",[
 T("ci-cer","Recommend a layout and one response to the shortage. Cite two recorded results, explain who might benefit or lose out, identify one trade-off, and state two limitations of the model. Avoid claiming your proposed town is actual ancient Rome.",55,"I recommend...")])
 ]});
// Second architecture sequence: evidence, comparative reasoning, and cross-curricular models.
const studios=[
 {id:"social-rome-pantheon",title:"Inside the Pantheon",key:"pantheon",lesson:"rome-l9",time:"45 min",focus:"Roman architecture and historical significance",reading:["The Pantheon combines a columned entrance with a circular hall covered by a concrete dome. The dome has an open oculus and five rings of 28 coffers. The building’s form illustrates Roman engineering and architectural choices.","The model is schematic; it represents the coffers symbolically, not as a measured structural reconstruction."],choice:C("pn-oculus","Which feature admits light through the dome?",["The oculus","The entrance steps","The portico columns"],0,"The oculus is the open circular aperture."),observe:"Compare the portico, rotunda and dome. Describe two structural features and their relationship.",source:"Use the Italia.it reference to verify one feature. Explain what that evidence establishes and what your model simplifies.",final:"Write a museum label explaining how the portico and dome combine different architectural forms. Include the oculus, coffers, two observations and one limitation."},
 {id:"social-rome-baths",title:"Inside a Roman bathhouse",key:"baths",lesson:"rome-l9",time:"50 min",focus:"Public life, technology and energy",reading:["Roman bathhouses often included cold, warm and hot rooms. A hypocaust allowed hot gases from a furnace to circulate below a raised floor, and some systems used wall flues. Bathhouse plans and access arrangements varied.","The heating model gives invented relative indexes, not measured room temperatures."],choice:C("bt-pilae","What was the purpose of pilae in a hypocaust?",["To support a raised floor","To store drinking water","To provide seating in a theatre"],0,"The masonry stacks supported the floor above the heated space."),observe:"Compare two furnace settings using recorded warm-room and hot-room indexes and fuel indexes. Why is this not an actual temperature prediction?",source:"Use the English Heritage reference to identify one historical feature of bathing or heating. Compare it with the reconstruction.",final:"Explain how heating technology supported bathing and public life. Use two model results, acknowledge the labour and fuel needed, and distinguish the model from historical evidence."},
 {id:"social-rome-housing",title:"Two homes, two lives",key:"housing",lesson:"rome-l9",time:"45 min",focus:"Social organization, housing and evidence",reading:["Some relatively wealthy households occupied courtyard town houses (domus). An atrium could admit light and collect rainwater in an impluvium. Multi-storey insulae in cities such as Ostia could contain shops and apartments of varied quality.","These are schematic comparative buildings, not a reconstruction of two specific households. Upper floors are often poorly preserved, and neither housing type had a single universal layout."],choice:C("hs-pool","Which feature collected rainwater falling into the atrium?",["The impluvium","The skene","The hypocaust furnace"],0,"The impluvium was a basin beneath the roof opening."),observe:"Compare the two buildings with roofs removed. Explain one difference in use of space, one difference in movement and one possible implication for everyday life.",source:"Use the Pompeii housing and insula references to identify one actual feature from each building type. Explain how surviving evidence differs from the model.",final:"Compare daily life for residents of two contrasting Roman homes without assuming all apartments were poor or all houses identical. Use three architectural details, discuss inequality and identify missing evidence."},
 {id:"social-greece-theatre",title:"Inside a Greek theatre",key:"theatre",lesson:"greece-l8",time:"50 min",focus:"Greek culture, architecture and geometry",reading:["Greek theatres commonly combined a performance area called the orchestra, tiered seating and a stage building called the skene. Epidaurus illustrates the use of a hillside and a carefully organized auditorium.","The sound comparison uses idealized distance spreading relative to ten metres. It does not reproduce measured acoustics, reflected sound or frequency-dependent effects."],choice:C("th-skene","Which feature was the stage building behind the performance area?",["The skene","The impluvium","The oculus"],0,"The skene formed the stage building."),observe:"Compare two seats at the same slope using their recorded distance and sound-level reduction. Explain why the result changes with distance.",source:"Use the Epidaurus or UNESCO reference to identify one feature of an actual theatre. Explain why the distance-only model cannot establish how clearly people heard in antiquity.",final:"Explain how Greek theatre architecture supported public performance and cultural life. Include the orchestra, skene, seating, two numerical results and at least one limitation."}
];
for(const d of studios)list.push({id:d.id,subject:"ss",subjectName:"Social Studies",grade:"Grade 8",title:"Architecture investigation · "+d.title,time:d.time,summary:d.focus+" through interactive architectural evidence.",lesson:base+"#"+d.lesson,lessonText:"Open related atlas lesson",focus:"Cluster 3 · "+d.focus,reading:d.reading,sections:[
 S("Establish context · 8 min","Read the introduction and identify one question the building might help answer.",[d.choice,T(d.key+"-predict","What can a building reveal about a society? Name one feature you will investigate.",15,"I predict...")]),
 S("Explore and record · 20 min","Open the studio. Turn the model, select features and complete the evidence notebook. Where available, record at least two comparison trials. Download the observation file.",[
 E(d.key+"-report","Import the studio observation report.","Choose "+d.key+"-observations.txt","Summarize one specific architectural observation and explain its significance.",24),T(d.key+"-compare",d.observe,30,"The first observation...")],["classical-architecture.html#"+d.key,"Open "+d.title]),
 S("Evaluate historical evidence · 9 min","Open the linked historical reading from the studio. Separate evidence from invented geometry or numerical data.",[T(d.key+"-source",d.source,30,"The historical source...")]),
 S("Interpretation · "+(d.time==="50 min"?13:8)+" min","Support a conclusion with specific evidence rather than treating the model as a historical record.",[T(d.key+"-final",d.final,55,"My interpretation...")])
 ]});
})(window);
