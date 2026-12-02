/* Classroom Mission Control · intentionally short, released-resource directory.
   Assignment entries are read from Computer Class data, not duplicated here.
   Add future-unit entries only when the teacher has released the unit. */
(function(g){
"use strict";
g.MissionResources={
 subjects:{
  math:"Math 7",
  sci:"Science 8",
  ss:"Social Studies 8",
  ela:"ELA 8",
  ct:"Critical Thinking"
 },
 periods:[
  {number:1,start:"8:55",end:"10:00"},
  {number:2,start:"10:00",end:"11:05"},
  {number:3,start:"11:15",end:"12:20"},
  {number:4,start:"1:15",end:"2:20"},
  {number:5,start:"2:20",end:"3:30"}
 ],
 lessons:[
  {id:"math-home",subject:"math",kind:"Lesson hub",title:"Grade 7 Mathematics",href:"../math/",description:"Open the current Math 7 unit and lessons."},
  {id:"math-percent",subject:"math",kind:"Interactive lesson",title:"Percent Strategy Studio",href:"../math/#fdp/l05",description:"Explore the connection between fractions, decimals and percents."},
  {id:"sci-energy-ledger",subject:"sci",kind:"Simulation",title:"Earth’s energy ledger",href:"../science/earth-energy-ledger.html",description:"Quantitatively compare albedo, infrared absorption and the Earth energy balance in a normalized model."},
  {id:"sci-matter-diagnostic",subject:"sci",kind:"Practice",title:"Matter diagnostic",href:"../science/matter-diagnostic.html",description:"18 formative questions with six topic scores and lesson-review recommendations."},
  {id:"sci-density-practice",subject:"sci",kind:"Practice",title:"Density Practice Studio",href:"../science/density-practice.html",description:"Randomized calculations with three difficulty levels and worked feedback."},
  {id:"sci-waterway",subject:"sci",kind:"Simulation",title:"Waterway Incident",href:"../science/waterway-investigation.html",description:"Compare fictional spill samples and response plans using model evidence."},
  {id:"sci-microscope-sim",subject:"sci",kind:"Simulation",title:"Virtual Microscope",href:"../science/#cells/theory/virtual-microscope",description:"Focus a specimen and measure how the field of view changes."},
  {id:"sci-systems-rally",subject:"sci",kind:"Review game",title:"Body Systems Rally",href:"../science/systems-rally.html",description:"Trace fuel and oxygen through a player’s body in four partner rounds."},
  {id:"sci-cells-systems-review",subject:"sci",kind:"Unit review",title:"Cells and Systems Unit Review",href:"../science/cells-systems-review.html",description:"Write an answer for every lesson in the unit, then compare it with the answer and mark yourself."},
  {id:"sci-label-practice",subject:"sci",kind:"Practice",title:"Label It: Cells and Blood Flow",href:"../science/label-practice.html",description:"Label an animal cell, a plant cell and the path of blood through the heart, then check your work."},
  {id:"sci-mystery-cell",subject:"sci",kind:"Review game",title:"Mystery Cell",href:"../science/mystery-cell.html",description:"Use the microscope and model evidence to identify cells and explain their functions."},
  {id:"sci-cell-quiz",subject:"sci",kind:"Practice quiz",title:"Cells and Systems practice quiz",href:"../science/mystery-cell.html#quiz",description:"Practise eight questions on cells, membranes and specialization."},
  {id:"sci-cell-test",subject:"sci",kind:"Test",title:"Evidence from Cells",href:"../science/cells-test.html",description:"Use unfamiliar evidence to connect cells, tissues and organs."},
  {id:"sci-body-test",subject:"sci",kind:"Test",title:"Body Systems in Action",href:"../science/body-systems-test.html",description:"Explain how body systems work together using new evidence."},
  {id:"ss-tablet-room",subject:"ss",kind:"Review game",title:"The Tablet Room",href:"../social-studies/mesopotamia-review.html",description:"Make and defend decisions about Mesopotamian evidence in four rounds."},
  {id:"ss-mesopotamia-quiz",subject:"ss",kind:"Practice quiz",title:"Mesopotamia practice quiz",href:"../social-studies/mesopotamia-review.html#quiz",description:"Check eight ideas and revisit the lessons you missed."},
  {id:"ss-mesopotamia-test",subject:"ss",kind:"Test",title:"Reading a Mesopotamian City",href:"../social-studies/mesopotamia-test.html",description:"Use five evidence files in a 20-mark individual test."},
  {id:"ss-exhibit-test",subject:"ss",kind:"Test",title:"Egypt on Exhibit",href:"../social-studies/egypt-exhibit-test.html",description:"Use exhibit evidence to support an individual assessment."},
  {id:"sci-home",subject:"sci",kind:"Lesson hub",title:"Science 8",href:"../science/",description:"Open the current Science lesson and unit resources."},
  {id:"sci-cells",subject:"sci",kind:"Interactive lesson",title:"Inside Plant & Animal Cells",href:"../science/#cells",description:"Study organelles, functions and the parts of cells."},
  {id:"sci-transport",subject:"sci",kind:"Interactive lesson",title:"Membrane Transport & Osmosis",href:"../science/#cells/transport",description:"Test how materials and water move through membranes."},
  {id:"sci-systems",subject:"sci",kind:"Interactive lesson",title:"Human Body Systems Explorer",href:"../science/#cells/systems",description:"Explore the relationships between body systems."},
  {id:"sci-circulation",subject:"sci",kind:"Interactive lesson",title:"Oxygen Delivery Lab",href:"../science/#cells/circulatory",description:"Investigate oxygen supply and demand."},
  {id:"sci-graph",subject:"sci",kind:"Interactive lesson",title:"Data & Graphing Studio",href:"../science/#skills/graph",description:"Create and interpret scientific graphs."},
  {id:"sci-measure",subject:"sci",kind:"Interactive lesson",title:"Measurement Challenge",href:"../science/#skills/si",description:"Practise SI measurements and reading instruments."},
  {id:"ss-parthenon-studio",subject:"ss",kind:"Simulation",title:"Inside the Parthenon",href:"../social-studies/parthenon-studio.html",description:"Rotate a reconstructed temple, reveal its rooms and inspect architectural details."},
  {"id":"ss-pantheon-studio","subject":"ss","kind":"Simulation","title":"Inside the Pantheon","href":"../social-studies/classical-architecture.html#pantheon","description":"Explore the dome, oculus and portico."},
  {"id":"ss-baths-studio","subject":"ss","kind":"Simulation","title":"Inside a Roman bathhouse","href":"../social-studies/classical-architecture.html#baths","description":"Reveal the hypocaust and compare heat indexes."},
  {"id":"ss-housing-studio","subject":"ss","kind":"Simulation","title":"Two homes, two lives","href":"../social-studies/classical-architecture.html#housing","description":"Compare a domus and an insula."},
  {"id":"ss-theatre-studio","subject":"ss","kind":"Simulation","title":"Inside a Greek theatre","href":"../social-studies/classical-architecture.html#theatre","description":"Explore theatre geometry and idealized sound-distance comparisons."},
  {"id":"ss-architecture-challenge","subject":"ss","kind":"Practice","title":"Architecture evidence challenge","href":"../social-studies/architecture-challenge.html","description":"Eight identification and interpretation cases."},
  {"id":"ss-modern-print","subject":"ss","kind":"Simulation","title":"Printing Workshop","href":"../social-studies/modern-world-lab.html#print","description":"Compare the labour and fixed setup costs of copying and printing."},
  {"id":"ss-modern-voyages","subject":"ss","kind":"Simulation","title":"Voyage Atlas","href":"../social-studies/modern-world-lab.html#voyages","description":"Trace five approximate ocean voyages and compare their motives."},
  {"id":"ss-modern-law","subject":"ss","kind":"Simulation","title":"Rule of Law Case Desk","href":"../social-studies/modern-world-lab.html#law","description":"Evaluate four fictional constitutional decisions."},
  {"id":"ss-modern-industry","subject":"ss","kind":"Simulation","title":"Industrial Change Lab","href":"../social-studies/modern-world-lab.html#industry","description":"Compare production, wages and fuel in a fictional workshop and factory."},
  {"id":"ss-civilization-mesopotamia","subject":"ss","kind":"Simulation","title":"Civilization Council · Between the Rivers","href":"../social-studies/civilization-council.html#mesopotamia","description":"Eight-season planning game: allocate labour, manage food and trade, meet community goals and export evidence."},
  {"id":"ss-civilization-egypt","subject":"ss","kind":"Simulation","title":"Civilization Council · Along the Nile","href":"../social-studies/civilization-council.html#egypt","description":"Eight-season planning game: allocate labour, manage food and trade, meet community goals and export evidence."},
  {"id":"ss-civilization-greece","subject":"ss","kind":"Simulation","title":"Civilization Council · Between Hills and Sea","href":"../social-studies/civilization-council.html#greece","description":"Eight-season planning game: allocate labour, manage food and trade, meet community goals and export evidence."},
  {id:"ss-colosseum-studio",subject:"ss",kind:"Simulation",title:"Inside the Colosseum",href:"../social-studies/colosseum-studio.html",description:"Rotate the amphitheatre, inspect seating hierarchy and reveal hidden service spaces."},
  {id:"ss-roman-city",subject:"ss",kind:"Simulation",title:"Plan a Roman town",href:"../social-studies/rome-city-planner.html",description:"Place public facilities, compare districts and test water shortages."},
  {id:"ss-aqueduct-engineering",subject:"ss",kind:"Simulation",title:"Build a Roman aqueduct",href:"../social-studies/rome-aqueduct-engineering.html",description:"Explore an arcade and engineer a downhill channel through fictional terrain."},
  {id:"ss-greece-trade",subject:"ss",kind:"Simulation",title:"Mediterranean Trade Desk",href:"../social-studies/greece-trade.html",description:"Plan voyages, compare weather effects and explain geographic trade-offs."},
  {id:"ss-greece-assembly",subject:"ss",kind:"Simulation",title:"Who gets a voice? Assembly Lab",href:"../social-studies/greece-assembly.html",description:"Compare historical eligibility and hypothetical expanded participation using fictional votes."},
  {id:"ss-home",subject:"ss",kind:"Lesson hub",title:"Social Studies 8 Atlas",href:"../social-studies/",description:"Visit the current Ancient Societies lessons and maps."},
  {id:"ss-river",subject:"ss",kind:"Interactive tool",title:"River Valley Decision Lab",href:"../social-studies/river-valley-lab.html",description:"Investigate how river geography shapes a society."},
  {id:"ss-evidence",subject:"ss",kind:"Interactive tool",title:"Artifact Evidence Desk",href:"../social-studies/evidence.html",description:"Examine historical evidence and test an interpretation."},
  {id:"ela-story-sim",subject:"ela",kind:"Story simulation",title:"The Last Envelope",href:"../ela/story-lab.html#simulation",description:"Change when the reader learns a secret and compare two endings."},
  {id:"ela-story-review",subject:"ela",kind:"Team review",title:"Short-story Showdown",href:"../ela/story-lab.html#review",description:"Play a two-team review of plot, character and evidence."},
  {id:"ela-story-test",subject:"ela",kind:"Individual test",title:"The Blue Line",href:"../ela/story-lab.html#test",description:"Read a new scene and complete a 20-mark short-story test."},
  {id:"ela-opening",subject:"ela",kind:"Opening routine",title:"ELA bell ringer, Wordle & Connections",href:"../ela/opening.html",description:"Choose your week’s bell-ringer slides and response handout, then open the daily word puzzles."},
  {id:"ela-home",subject:"ela",kind:"Lesson hub",title:"English Language Arts 8",href:"../ela/",description:"Open the current ELA lessons and activities."},
  {id:"ela-plot",subject:"ela",kind:"Interactive lesson",title:"Plot Evidence Board",href:"../ela/#stories/plot",description:"Identify events, plot structure and evidence."},
  {id:"ela-writing",subject:"ela",kind:"Interactive lesson",title:"Writer's Studio",href:"../ela/#answering/day2",description:"Develop answers supported by details and explanation."},
  {id:"ct-home",subject:"ct",kind:"Lesson hub",title:"Think Lab",href:"../critical-thinking/",description:"Explore logic, evidence and independent reasoning."},
  {id:"ct-evidence",subject:"ct",kind:"Interactive lesson",title:"Evidence Inspector",href:"../critical-thinking/#lab/l4",description:"Investigate clues, arguments and conclusions."}
 ]
};
})(window);
