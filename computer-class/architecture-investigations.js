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
})(window);
