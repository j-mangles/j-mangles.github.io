/* Grade 8 Ancient Greece investigations. Based on the existing U3 lessons and inquiry lab.
   All role-play cases and model quantities are invented, not ancient source quotations. */
(function(g){
"use strict";
const list=g.ComputerClassData.activities, base="../social-studies/";
const C=(id,prompt,options,correct,why)=>({id,type:"choice",prompt,options,correct,why});
const T=(id,prompt,minWords,placeholder)=>({id,type:"text",prompt,minWords,placeholder});
const E=(id,prompt,fileLabel,reflectionLabel,minWords)=>({id,type:"evidence",prompt,fileLabel,reflectionLabel,minWords,placeholder:"Use specific details from your recorded comparisons..."});
const S=(title,intro,questions,source)=>({title,intro,questions,...(source?{source:{href:base+source[0],title:source[1]}}:{})});
function add(id,title,time,summary,lesson,focus,reading,sections){list.push({id:"social-greece-"+id,subject:"ss",subjectName:"Social Studies",grade:"Grade 8",title,time,summary,lesson:base+"#greece-"+lesson,lessonText:"Open the related Greece lesson",focus:"Ancient Greece · "+focus,reading,sections});}
add("trade","Greek investigation 01 · Mediterranean trade desk","45 min","Plan trade voyages, test weather disruptions and explain the role of geography.","l1","Geography, economy and historical reasoning",
["Greek poleis developed around mountains, valleys, coasts and islands. The sea connected communities through exchange, while mountainous land often made overland travel difficult. Grain, timber and metals were important imports for many Greek communities.","In the fictional trade model, quantities and costs are invented. Your goal is to compare decisions, not reconstruct an actual ancient voyage."],[
 S("Understand the geography · 8 min","Use Mountains and Sea to identify the geographic problem.",[
 C("gt-polis","What is a polis?",["An independent city-state and surrounding land","A single empire ruling all Greeks","A type of cargo ship"],0,"A polis was an independent political community."),
 T("gt-geography","Explain how mountains could separate poleis while the sea connected them. Include one resource that could be traded.",18,"Mountains... The sea...")]),
 S("Plan and test · 18 min","Open the trade desk. Record three different plans, including one identical voyage allocation in calm and rough weather. Aim for both supply targets without exceeding 10 credits. Download the report.",[
 E("gt-report","Import your completed trade report.","Choose greece-trade-report.txt","Compare the same voyage allocation under both weather settings. Give the grain and timber results and explain what changed.",25),
 T("gt-alt","Compare a different allocation with your first one. Identify one advantage and one disadvantage using specific results.",22,"My alternative...")],["greece-trade.html","Open Mediterranean Trade Desk"]),
 S("Explain a decision · 19 min","Connect your evidence with the historical lesson.",[
 C("gt-limit","Which is a limitation of the trade model?",["It is a complete record of actual ancient trade.","Its costs, cargo and weather effects are invented.","It proves geography was unimportant."],1,"The model simplifies historic exchange to support decision-making."),
 T("gt-people","Name two groups whose lives could be affected by delayed grain or timber. Explain the possible consequences.",24,"A farmer... A shipbuilder..."),
 T("gt-conclude","Recommend a trade plan using two recorded results. Explain why geography mattered, identify a trade-off and distinguish the model from actual historical evidence.",45,"I recommend...")])
 ]);
add("assembly","Greek investigation 02 · Who gets a voice?","50 min","Compare an Athenian electorate with a hypothetical expanded electorate and contemporary Canadian participation.","l5","8-KC-002, 8-KC-003 · Democracy and citizenship",
["Athens developed direct political participation through reforms over time. Adult male citizens could take part in the Assembly; women, enslaved people, resident foreigners and children lacked Assembly voting rights. Councils and juries also played roles.","The simulator uses invented preferences, group sizes and civic proposals. Its expanded electorate is a counterfactual for reasoning, not a historical event."],[
 S("Before the vote · 8 min","Read the citizenship rules.",[
 C("ga-direct","What makes a democracy direct?",["Eligible participants vote on decisions themselves.","Only a monarch makes decisions.","People vote only for representatives."],0,"Direct democracy involves eligible citizens deciding issues directly."),
 C("ga-eligible","Which resident could ordinarily vote in the classical Athenian Assembly?",["A wealthy metic trader","An adult male Athenian citizen","A woman from a citizen family"],1,"Citizenship status and sex mattered; wealth alone did not establish voting rights."),
 T("ga-rise","Describe how the Athenian system developed over time. Name one reformer from the lesson and one institution.",18,"Reforms associated with...")]),
 S("Compare two electorates · 20 min","Open the Assembly Lab. Record two different civic cases. For each case, compare historical eligibility with the hypothetical expanded vote without changing preferences between the two outcomes. You may then change preferences to investigate another comparison.",[
 E("ga-report","Import your Assembly Lab report containing two different cases.","Choose assembly-investigation.txt","Use the actual vote counts in one case to explain how eligibility affected the result or representation.",28),
 T("ga-second","Explain whether the other case shows the same pattern. Even if the winning option is unchanged, how has representation changed?",24,"In the second case...")],["greece-assembly.html","Open Assembly Lab"]),
 S("Athens and Canada · 12 min","Compare political participation, not whether the ancient and modern systems are identical. In Canadian federal elections, eligible Canadian citizens aged 18 and older vote for representatives. This is a general classroom comparison, not a complete description of all Canadian elections.",[
 C("ga-canada","Which statement best distinguishes the systems?",["Athens and Canada both require male citizens only.","Athenian Assembly decisions were direct; Canadian federal elections choose representatives.","All Athenian residents voted."],1,"Modern federal representative democracy differs from the historical Assembly."),
 T("ga-compare","Compare one similarity and two differences between participation in classical Athens and Canadian federal elections. Explain why inclusion matters.",35,"Both... Unlike...")]),
 S("Historical judgement · 10 min","Evaluate both the innovation and its limitations.",[
 T("ga-cer","Was Athens democratic? Write a nuanced answer using the lesson and two simulator results. Distinguish direct decision-making from eligibility and explain why the model cannot establish actual historical voter preferences.",50,"Athens was democratic in the sense that...")])
 ]);
add("perspectives","Greek investigation 03 · Athens or Sparta: better for whom?","45 min","Compare daily life and political rights from multiple social positions.","l6","8-KC-001, 8-KI-015, 8-KI-016 · Social organization and perspectives",
["Athens emphasized maritime trade and citizen debate; Sparta emphasized military obligations and a narrower citizen system. Both limited participation and relied on coerced labour, although their labour systems differed.","A historical comparison changes when we consider status. The role cards are invented summaries based on the lesson; do not treat them as eyewitness testimony."],[
 S("Compare the systems · 8 min","Read Sparta and Athens vs Sparta.",[
 C("gp-labour","Which statement about helots is supported by the lesson?",["They were full Spartan citizens.","They were an unfree population compelled to work.","They were elected Athenian officials."],1,"Helot labour supported Spartan citizen military obligations."),
 T("gp-systems","Identify one difference between the political systems and one similarity in who was excluded.",20,"Athens... Sparta... Both...")]),
 S("Compare roles · 18 min","Open Draw Your Lot. Choose the same identity in both cities. Record evidence about each city, then choose a second identity and repeat. You can use the role summaries without pretending to speak for historical people.",[
 T("gp-first","Name your first role. Compare its work, responsibilities and political rights in both poleis using specific role-card details.",30,"Role 1... In Athens... In Sparta..."),
 T("gp-second","Name your second role. Compare its experience in both poleis, including at least one difference from your first role.",30,"Role 2...")],["greek-inquiry-lab.html#lot","Open Draw Your Lot"]),
 S("Question the evidence · 9 min","Much evidence about Sparta was written by outsiders; political accounts often emphasize elite male perspectives.",[
 C("gp-source","Which approach gives a fuller picture?",["Use only descriptions of rulers.","Assume every resident experienced the city in the same way.","Compare different types of evidence and consider missing perspectives."],2,"Sources and social positions affect what we can know."),
 T("gp-missing","Identify a perspective missing from a description written only by a full male citizen. What evidence would you seek to learn more?",22,"The missing perspective...")]),
 S("Make a judgement · 10 min","A strong judgement is conditional, not a universal ranking.",[
 T("gp-cer","Which polis might be preferable for your first role, and could your second role reach a different conclusion? Use at least three concrete details. Explain why the answer cannot represent everyone.",50,"For role 1... For role 2...")])
 ]);
add("tribute","Greek investigation 04 · Follow the tribute","45 min","Evaluate the Delian League, Athenian building and competing perspectives.","l8","Power, economy and historical significance",
["The Delian League began as an alliance against Persia. Athens increasingly controlled members and their contributions; the treasury moved from Delos to Athens in 454 BCE. The Parthenon was constructed in 447–432 BCE.","The model's allied-contributions case is invented. It illustrates interests and decision-making rather than reproducing an ancient debate."],[
 S("Put events in context · 8 min","Read The Golden Age of Athens.",[
 C("gd-time","Which event occurred earlier?",["The treasury moved in 454 BCE.","Parthenon construction began in 447 BCE.","Both occurred in the same year."],0,"The larger BCE number is earlier."),
 C("gd-power","What suggests the alliance was becoming an empire?",["Members had no shared concerns.","Athens increasingly controlled members' choices and contributions.","All members gained equal power."],1,"Control over other poleis indicates unequal power."),
 T("gd-work","Explain how construction could provide work while also depending on unequal political or labour arrangements.",20,"Construction...")]),
 S("Investigate competing voices · 16 min","Open Assembly Lab and select Allied contributions. Record the historical-eligibility and expanded-voice results with the same preferences. Then change one group's preference and record how the outcome changes. Record your findings below; no file export is required for this single-case activity.",[
 T("gd-votes","Record the first two outcomes, including vote counts and the number of residents counted. Identify an excluded group with a different preference.",28,"Historical eligibility... Expanded..."),
 T("gd-change","Identify the one group whose preference you changed. Compare the new results with the first results. Explain why this is a sensitivity test, not historical proof.",25,"I changed...")],["greece-assembly.html","Open Allied contributions case"]),
 S("Interpret the monument · 9 min","An important building may have aesthetic, religious, economic and political significance at the same time.",[
 T("gd-perspectives","Compare two different perspectives on an Athenian monument: an allied resident and a worker in Athens. Explain one possible concern or benefit for each without assuming every person agreed.",30,"An allied resident might... A worker might...")]),
 S("Write a museum label · 12 min","Write for a visitor who sees only the achievement.",[
 T("gd-label","Write a balanced museum label for the Parthenon. Include its purpose, the League treasury context, the role of labour and one limitation of your evidence. Explain how achievement and unequal power can coexist.",55,"The Parthenon...")])
 ]);
})(window);
