/* Five-minute reviews for the board. Diagram keys refer to the Egypt atlas.
   Science images are from the Cells and Systems lessons and their class slides. */
(function (g) {
  "use strict";

  const egypt = {
    l1: {
      diagram: "flood", description: "The river starts rising in June, rises sharply over the summer, peaks in October and falls again.",
      recall: "What did floodwater leave on farmland when it receded?",
      interpret: "Point to a month when a farmer might have to wait to sow seed. What change in the river would the farmer watch for?",
      answer: "The flood left fertile silt. October is a good example. The graph shows the river at its peak. A farmer would wait for the water to retreat and expose the wet soil."
    },
    l2: {
      diagram: "kingdoms", description: "Unification is marked around 3100 BCE. Two Intermediate Periods separate the Old, Middle and New Kingdoms.",
      recall: "Which two regions did the king’s red and white crowns represent?",
      interpret: "A visitor says Egypt stayed united for 3,000 years. Which two breaks on the timeline would change their mind?",
      answer: "The red crown represented Lower Egypt and the white crown represented Upper Egypt. The First and Second Intermediate Periods mark times when rival regions held power."
    },
    l3: {
      diagram: "pyramids", description: "The first tomb has a flat roof, the second rises in six narrowing steps and the third has smooth sloping sides.",
      recall: "What purpose did a royal pyramid serve?",
      interpret: "Trace the outline of Djoser’s tomb. How did its builders adapt the earlier mastaba design?",
      answer: "A pyramid was a royal tomb. Djoser’s builders stacked smaller mastaba-like levels on top of wider ones, creating a stepped shape."
    },
    l4: {
      diagram: "mummy", description: "During mummification, several organs were removed. The heart remained in the body. The body was dried in natron and wrapped.",
      recall: "What did ancient Egyptians believe happened during the weighing of the heart?",
      interpret: "Which step in the diagram fits that belief? Explain why the heart was treated differently from the other organs shown.",
      answer: "Egyptians believed that a person’s heart was weighed against the feather of Ma’at in the afterlife. Embalmers left the heart in the body for this judgment."
    },
    l5: {
      diagram: "temple", description: "Moving from court to sanctuary, the floor rises, the ceiling drops and rooms grow darker. The god’s statue is in the sanctuary.",
      recall: "What did a temple house?",
      interpret: "Compare the open court and the sanctuary. Name one change in the building and one change in who could enter.",
      answer: "A temple housed a god’s statue. The open court admitted some visitors during festivals. The smaller, darker sanctuary restricted access to the priests who served the god."
    },
    l6: {
      diagram: "scripts", description: "The timeline shows hieroglyphic, hieratic and demotic scripts. All three bars overlap for part of their histories.",
      recall: "What did a cartouche around a name tell a reader?",
      interpret: "Did Egyptians have to stop using hieroglyphs before they could use demotic? Point to evidence on the timeline.",
      answer: "A cartouche marked a royal name. The bars overlap. People continued using hieroglyphs on monuments while using demotic for everyday writing."
    },
    l7: {
      diagram: "social", description: "The hierarchy places pharaoh at the top, scribes and officials in the middle, and farmers in its widest band.",
      recall: "How were many Egyptian workers paid?",
      interpret: "If farmers harvested much less grain, why might a tomb builder feel the effects? Connect two jobs in the diagram.",
      answer: "Many workers received grain or food made from it. A smaller harvest meant less grain could be collected and distributed to the builders."
    },
    l8: {
      diagram: "trade", description: "The Levant supplied cedar wood, Cyprus supplied copper, Nubia supplied gold and ivory, and Punt supplied incense.",
      recall: "Name one product Egypt could send to its trading partners.",
      interpret: "A shipbuilder needs long cedar timbers. Which partner would you send a boat to, and which label supports your choice?",
      answer: "Egypt could send grain, linen or papyrus. The Levant is the best match here because the trade diagram lists cedar wood beside Byblos."
    },
    l9: {
      diagram: "nubia", description: "The timeline marks Egyptian rule in Nubia from about 1500 to 1070 BCE and Kushite rule in Egypt from about 744 to 656 BCE.",
      recall: "Where did Nubia lie in relation to Egypt?",
      interpret: "Compare the two periods of rule. What changed about the direction of political control?",
      answer: "Nubia lay to Egypt’s south along the Nile. Egypt once ruled much of Nubia. Centuries later, Kushite kings from Nubia ruled Egypt as pharaohs."
    },
    l10: {
      diagram: "pharaohs", description: "The scale compares the building of the Great Pyramid around 2560 BCE, Cleopatra’s birth in 69 BCE and the present day.",
      recall: "Name one duty of a pharaoh.",
      interpret: "Which gap is longer, from the Great Pyramid to Cleopatra or from Cleopatra to today? Use the lower scale to explain.",
      answer: "Pharaohs had duties such as keeping order and defending Egypt. Almost 2,500 years separate the pyramid and Cleopatra. Her lifetime is closer to ours."
    },
    l11: {
      diagram: "conquerors", description: "The timeline marks Kushite, Assyrian, Persian, Greek and Ptolemaic rulers and the arrival of Roman rule in 30 BCE.",
      recall: "Why did tomb builders stop working near the end of the New Kingdom?",
      interpret: "Pick a ruling group from the timeline. Why would a change of ruler alone be poor evidence that Egyptian culture had disappeared?",
      answer: "The builders’ grain payments were late. Later, rulers such as those from Kush adopted the title of pharaoh and Egyptian religious practices. A change in power could happen while traditions continued."
    },
    l12: {
      diagram: "rosetta", description: "The stone carries one decree in hieroglyphs, demotic and Greek. The decoding diagram compares the royal names Ptolemy and Cleopatra.",
      recall: "Which script on the Rosetta Stone could scholars already read?",
      interpret: "Why would finding two royal names be a better test of a sound sign than finding just one?",
      answer: "Scholars could read Greek. If a sign in Ptolemy had the same sound in Cleopatra, the second name provided another check on the proposed reading."
    },
    l13: {
      diagram: "kemet", description: "A cross-section places the Nile beside low, silt-rich farmland, with higher desert on either side.",
      recall: "What did Kemet and Deshret mean?",
      interpret: "Someone says the Nile made all of Egypt fertile. Use the cross-section to revise that claim.",
      answer: "Kemet was the Black Land of the cultivated valley and Deshret the Red Land of the desert. Floodwater enriched the low strip beside the river while the higher desert stayed dry."
    }
  };

  const cells = {
    theory: {
      image: "scale.jpg", description: "A size scale places proteins to the left of a mitochondrion and a whole animal cell to its right. Each step grows tenfold.",
      recall: "Where do new cells come from?",
      interpret: "Find the mitochondrion and the animal cell. Which could fit inside the other? Explain how their positions on the scale support that.",
      answer: "New cells arise from existing cells. The mitochondrion is smaller on the scale and is an organelle inside the cell."
    },
    plant: {
      image: "scale.jpg", description: "A green plant cell on the size chart has a firm outer outline. An animal cell is pictured immediately above it.",
      recall: "Which plant organelle uses light energy to make sugar?",
      interpret: "Find the plant cell. Which structure around its outside helps it keep its shape? How does its job differ from the membrane’s?",
      answer: "The chloroplast captures light for photosynthesis. The cellulose cell wall supports the cell. The cell membrane controls which substances can enter and leave."
    },
    animal: {
      image: "scale.jpg", description: "The size chart pictures a mitochondrion, a small oval with folded inner membranes, to the left of a whole animal cell.",
      recall: "Which organelle holds an animal cell’s DNA?",
      interpret: "Find the folded oval labelled mitochondria. What would a working muscle cell have trouble doing if its mitochondria stopped working?",
      answer: "The nucleus holds the cell’s genetic instructions. Mitochondria release usable energy from nutrients. A muscle cell would struggle to power its contractions."
    },
    transport: {
      image: "osmosis.jpg", description: "Two sides of a beaker begin at the same water level. The right side has more solute dots. Later its water level is higher.",
      recall: "Which substance moves across the membrane in osmosis?",
      interpret: "Compare the two water levels before and after. Which way did water move overall? Use the dots as evidence.",
      answer: "Water moved across the membrane. More solute was on the right. Water moved there overall, raising the level on that side."
    },
    metabolism: {
      image: "ph.jpg", description: "On the pH graph, pepsin activity peaks near 2, amylase near 7 and trypsin near 8. The curves fall on either side of each peak.",
      recall: "What job does an enzyme do?",
      interpret: "Saliva containing amylase enters a stomach at about pH 2. Use the graph to predict what happens to this enzyme’s activity.",
      answer: "Enzymes speed up chemical reactions. Amylase works best around pH 7. Its curve is close to zero at pH 2, so its activity falls sharply."
    },
    reproduction: {
      image: "onion-dividing.jpg", description: "Neighbouring onion root cells have different patterns of dark material. In some the dark threads have gathered into distinct groups.",
      recall: "Why does a cell copy its DNA before it divides?",
      interpret: "Look at two cells in different stages. What visible difference suggests that the whole root is not dividing all at once?",
      answer: "Each new cell needs a copy of the genetic instructions. Some cells have a single region of dark material while others have distinct condensed threads or groups."
    },
    specialized: {
      image: "specialized.jpg", description: "Four images from left to right show cheek cells, blood cells, elongated muscle cells and nerve cells with slender extensions.",
      recall: "What makes a cell specialized?",
      interpret: "Which image shows cells with long extensions? How could that shape help them do their job?",
      answer: "A specialized cell has structures suited to a particular job. The nerve cells on the right have long extensions that carry signals and connect with other cells."
    },
    levels: {
      image: "levels.jpg", description: "Five steps show a cell, tissue, organ, organ system and organism in order of increasing organization.",
      recall: "What forms when similar cells work together?",
      interpret: "Place heart muscle tissue and the whole heart on different steps. Explain why they belong at different levels.",
      answer: "A group of similar working cells forms a tissue. Heart muscle is a tissue. The heart is an organ because several different tissues work together to pump blood."
    },
    systems: {
      image: "digestive.jpg", description: "A diagram from the lesson traces the passage from mouth to stomach to coiled small intestine and then large intestine.",
      credit: "Mariana Ruiz (LadyofHats), public domain.",
      recall: "What happens to food in the digestive system?",
      interpret: "Trace the route to the small intestine. Once nutrients are absorbed there, which system takes them to a muscle cell?",
      answer: "Digestion breaks food into substances the body can absorb. In the small intestine nutrients enter the body’s transport pathways. The circulatory system carries them in blood to cells."
    },
    circulatory: {
      image: "heart-rate.jpg", description: "One student’s heart rate is near 70 beats per minute at rest, rises above 140 by the end of jogging and then falls gradually during recovery.",
      recall: "What does the heart deliver to working muscles through the blood?",
      interpret: "Compare the jogging and recovery parts of the graph. Did the heart rate return to its starting value the instant jogging stopped? Point to evidence.",
      answer: "Blood delivers oxygen and nutrients. The rate is still high when jogging stops, then drops over several minutes toward its resting level."
    }
  };

  const resources = new Map();
  for (const [key, item] of Object.entries(egypt)) resources.set("../social-studies/#egypt-" + key, item);
  for (const [key, item] of Object.entries(cells)) resources.set("../science/#cells/" + key, item);
  resources.set("../science/#cells", cells.plant);
  resources.set("../computer-class/#social-giza-field-report", egypt.l3);
  resources.set("../computer-class/#social-nile-advantage", egypt.l1);
  resources.set("../computer-class/#social-kush-power", egypt.l9);
  resources.set("../computer-class/#science-microscope-evidence", cells.theory);
  resources.set("../computer-class/#science-membranes", cells.transport);
  resources.set("../computer-class/#science-organelle-rescue", cells.animal);
  resources.set("../computer-class/#science-oxygen-systems", cells.circulatory);

  // Short retrieval tasks using explicitly labelled practice evidence, not primary-source quotations.
  for (const [href, item] of [
  [
    "../social-studies/#early-humans-l1",
    {
      "recall": "Define an artifact.",
      "caption": "Fictional Site 14 evidence",
      "evidence": [
        "Painted pottery near a hearth",
        "Flint blade and bone needle",
        "Burial with beads"
      ],
      "interpret": "Which clue supports pottery-making? Can you establish what the painted spiral meant?",
      "answer": "An artifact is an object people made or used. Pottery near a hearth supports pottery-making; its spiral does not establish a particular belief without more evidence."
    }
  ],
  [
    "../social-studies/#early-humans-l2",
    {
      "recall": "Name two features often associated with civilizations.",
      "caption": "Fictional settlement records",
      "evidence": [
        "Site A: seasonal camp, shared tools",
        "Site B: permanent town, specialized potters, food storage, leaders"
      ],
      "interpret": "Which site has stronger evidence of a civilization? Explain using two details without calling the other people less intelligent.",
      "answer": "Site B has more of the features we study, such as specialized work and organized leadership. Both groups can have complex knowledge and culture."
    }
  ],
  [
    "../social-studies/#early-humans-l3",
    {
      "recall": "Name two ways hunter-gatherers obtained food.",
      "caption": "Fictional camp options",
      "evidence": [
        "Riverbank: fish, water, flood risk",
        "Hillside: good view, exposed to wind",
        "Woodland: shelter, longer walk to water"
      ],
      "interpret": "Choose a camp for the rainy season. Explain a benefit and a tradeoff.",
      "answer": "Hunting, gathering or fishing. A hillside might reduce flood risk but expose people to wind. Other choices are valid with supporting reasoning."
    }
  ],
  [
    "../social-studies/#mesopotamia-l0",
    {
      "recall": "What does BCE stand for?",
      "caption": "Timeline in BCE",
      "evidence": [
        "3100: Uruk grows",
        "2334: Sargon's reign begins",
        "1792: Hammurabi's reign begins"
      ],
      "interpret": "Which event is earliest? How many years separate the beginning of Sargon's and Hammurabi's reigns?",
      "answer": "Before Common Era. 3100 BCE is earliest. 2334 − 1792 = 542 years."
    }
  ],
  [
    "../social-studies/#mesopotamia-l1",
    {
      "recall": "What is a city-state?",
      "caption": "Evidence from early cities",
      "evidence": [
        "Uruk: large population, wall, writing",
        "Eridu: successive temple layers",
        "Sumer: multiple independent cities"
      ],
      "interpret": "Which evidence suggests urban organization rather than merely a large village?",
      "answer": "A city-state is a city and its surrounding territory governed independently. Uruk's walls and writing suggest organized labour and administration; the temple layers show long-term construction."
    }
  ],
  [
    "../social-studies/#mesopotamia-l2",
    {
      "recall": "What material did Mesopotamian scribes usually write on?",
      "caption": "Fictional tablet records",
      "evidence": [
        "Tablet A: 12 baskets of barley received",
        "Tablet B: 7 baskets issued",
        "Tablet C: name of worker receiving grain"
      ],
      "interpret": "What problem could writing solve for the person responsible for the grain store?",
      "answer": "Clay tablets. Written records could track supplies, people and transactions; five baskets remain if those are the only transactions."
    }
  ],
  [
    "../social-studies/#mesopotamia-l3",
    {
      "recall": "What was a ziggurat?",
      "caption": "Fictional city evidence",
      "evidence": [
        "Raised temple platform",
        "Grain offerings recorded by scribes",
        "Workers assigned to temple maintenance"
      ],
      "interpret": "How does this evidence suggest religion was connected to the economy?",
      "answer": "A ziggurat was a stepped temple platform. Grain offerings and assigned labour show that temple institutions could organize resources and work as well as religious activity."
    }
  ],
  [
    "../social-studies/#mesopotamia-l4a",
    {
      "recall": "How does an empire differ from a city-state?",
      "caption": "Two accounts of Sargon",
      "evidence": [
        "King List: palace cupbearer who took power",
        "Later legend: rescued infant, chosen by a goddess"
      ],
      "interpret": "Which account includes a claim about divine approval? Why might a ruler value that story?",
      "answer": "An empire rules multiple peoples or territories. The later legend claims divine approval, which could help justify a ruler's authority. Neither account should be accepted uncritically."
    }
  ],
  [
    "../social-studies/#mesopotamia-l4b",
    {
      "recall": "What was Hammurabi's stele used to display?",
      "caption": "Simplified comparison of penalties",
      "evidence": [
        "Injury to someone of equal high status: bodily penalty",
        "Injury to someone of lower status: monetary penalty in some cases"
      ],
      "interpret": "Does the comparison support the claim that written laws treated everyone equally?",
      "answer": "The stele displayed a law collection. No: penalties could depend on social status. Written rules can create order without equal treatment."
    }
  ],
  [
    "../social-studies/#mesopotamia-l5",
    {
      "recall": "Why was long-distance trade important to Mesopotamia?",
      "caption": "Illustrative trade inventory",
      "evidence": [
        "Local: grain, clay, wool",
        "Imported: timber, metal ores, stone"
      ],
      "interpret": "Choose a material needed for a metal tool. Explain why trade mattered to the craftsperson.",
      "answer": "Southern Mesopotamia lacked many raw materials. Imported metal ores or metals supported crafts that local grain and clay could not supply."
    }
  ],
  [
    "../social-studies/#mesopotamia-l6",
    {
      "recall": "What does social hierarchy mean?",
      "caption": "Fictional household records",
      "evidence": [
        "Official: directs labour, receives goods",
        "Craftsperson: makes tools, receives rations",
        "Enslaved worker: limited personal freedom"
      ],
      "interpret": "Which evidence shows a difference in power rather than just a difference in occupation?",
      "answer": "A social hierarchy ranks groups by status and power. Directing others' labour and having limited freedom show unequal power."
    }
  ],
  [
    "../social-studies/#mesopotamia-l6b",
    {
      "recall": "Why can a myth be historical evidence even if its events cannot be verified?",
      "caption": "Adapted story clues",
      "evidence": [
        "Enkidu dies",
        "Gilgamesh searches for immortality",
        "Utnapishtim survives a flood"
      ],
      "interpret": "What concern links the three clues? Does the story prove a worldwide flood occurred?",
      "answer": "Myths can reveal values and beliefs. The clues concern death, survival and immortality. The story alone cannot establish that a worldwide flood occurred."
    }
  ],
  [
    "../social-studies/#mesopotamia-l7",
    {
      "recall": "Name one feature of Mesopotamian civilization.",
      "caption": "Mixed evidence challenge",
      "evidence": [
        "Clay ration tablet",
        "City wall",
        "Law stele"
      ],
      "interpret": "Match each clue to a different feature of civilization. Explain one connection.",
      "answer": "Tablet: writing or economy; wall: organized labour or defence; stele: law or government. The tablet documents transactions, helping manage supplies."
    }
  ],
  [
    "../science/#skills/obs",
    {
      "recall": "What is the difference between observation and inference?",
      "caption": "Fictional laboratory scene",
      "evidence": [
        "Bench is wet",
        "Empty beaker lies on its side",
        "No one saw it fall"
      ],
      "interpret": "Which statements are observations? Offer an inference and one alternative.",
      "answer": "The first two describe observable evidence; the third reports the absence of a witness. The beaker may have spilled, but water could have come from another source."
    }
  ],
  [
    "../science/#skills/what",
    {
      "recall": "Why should a scientific claim be testable?",
      "caption": "Two proposed claims",
      "evidence": [
        "A: seedlings grow taller with more light",
        "B: seedlings grow because an undetectable force likes them"
      ],
      "interpret": "Which claim can be tested using measurements? What data would you collect?",
      "answer": "A can be tested by varying light and measuring seedling growth while keeping other conditions alike. B is not testable as stated."
    }
  ],
  [
    "../science/#skills/fair",
    {
      "recall": "What is the independent variable?",
      "caption": "Fictional melting experiment",
      "evidence": [
        "Trial A: small ice cube, warm room",
        "Trial B: large ice cube, cool room"
      ],
      "interpret": "Why is this not a fair comparison of room temperature? How would you improve it?",
      "answer": "The independent variable is deliberately changed. Ice size also changes, so use equal-sized cubes at the same starting temperature and measure melting time."
    }
  ],
  [
    "../science/#skills/graph",
    {
      "recall": "Which variable usually goes on the horizontal axis?",
      "caption": "Simulated growth data",
      "evidence": [
        "Day 0: 2 cm",
        "Day 2: 4 cm",
        "Day 4: 7 cm",
        "Day 6: 7 cm"
      ],
      "interpret": "Between which two recorded days was growth greatest? What happened after day 4?",
      "answer": "The independent variable usually goes on the horizontal axis. Growth was greatest from day 2 to day 4 (3 cm). Height stayed at 7 cm from day 4 to day 6."
    }
  ],
  [
    "../science/#skills/si",
    {
      "recall": "Which instrument measures liquid volume accurately?",
      "caption": "Illustrative graduated cylinder readings",
      "evidence": [
        "Water alone: 35 mL",
        "Water plus submerged stone: 48 mL"
      ],
      "interpret": "Find the stone's volume. State the unit and explain the subtraction.",
      "answer": "A graduated cylinder. The displaced water is 48 − 35 = 13 mL, equal to 13 cm³ of stone volume."
    }
  ],
  [
    "../science/#skills/mini",
    {
      "recall": "What is the dependent variable in a sugar-dissolving investigation?",
      "caption": "Simulated trial results (equal sugar and water)",
      "evidence": [
        "10°C: 95 s",
        "25°C: 54 s",
        "50°C: 24 s"
      ],
      "interpret": "Describe the trend. Identify one condition that must stay the same and one reason to repeat each trial.",
      "answer": "Time to dissolve. Higher temperatures were associated with shorter times. Keep sugar amount, water volume or stirring constant. Repeats help identify variability and improve reliability."
    }
  ]
]) resources.set(href, item);

  // Prepared for upcoming units; the classroom catalogue still controls release.
  for (const [href, item] of [
  [
    "../science/#matter/states",
    {
      "recall": "Name two properties of matter.",
      "caption": "Illustrative particle models",
      "evidence": [
        "A: closely packed particles vibrating in place",
        "B: close particles sliding past one another",
        "C: widely spaced particles moving freely"
      ],
      "interpret": "Match the models to solid, liquid and gas. Which is easiest to compress and why?",
      "answer": "Matter has mass and occupies space. A is solid, B liquid, C gas. Gas has the most empty space between particles, so it compresses most readily."
    }
  ],
  [
    "../science/#matter/density",
    {
      "recall": "Write the equation for density.",
      "caption": "Simulated measurements",
      "evidence": [
        "Block A: 48 g, 60 cm³",
        "Block B: 75 g, 25 cm³",
        "Fresh water: 1.00 g/cm³"
      ],
      "interpret": "Calculate both densities. Predict which block floats in fresh water.",
      "answer": "Density = mass ÷ volume. A = 0.80 g/cm³ and floats; B = 3.00 g/cm³ and sinks, assuming ordinary solid blocks."
    }
  ],
  [
    "../science/#matter/lab",
    {
      "recall": "How do you measure the volume of an irregular solid?",
      "caption": "Simulated lab readings",
      "evidence": [
        "Dry rock mass: 42 g",
        "Cylinder before: 50 mL",
        "Cylinder after: 65 mL"
      ],
      "interpret": "Find the rock's volume and density. Why should the rock be weighed dry?",
      "answer": "Subtract water readings: 15 mL = 15 cm³. Density = 42 ÷ 15 = 2.80 g/cm³. Extra water would increase the measured mass."
    }
  ],
  [
    "../science/#matter/viscosity",
    {
      "recall": "What does viscosity measure?",
      "caption": "Simulated flow trial (same ramp and temperature)",
      "evidence": [
        "Water: 2 s",
        "Cooking oil: 5 s",
        "Syrup: 18 s"
      ],
      "interpret": "Which liquid has the greatest resistance to flow? What would you control when comparing warm and cool syrup?",
      "answer": "Viscosity is resistance to flow. Syrup took longest under these conditions. Control amount, ramp angle, surface and syrup type."
    }
  ],
  [
    "../science/#matter/temperature",
    {
      "recall": "What usually happens to particle motion when a substance warms?",
      "caption": "Simulated sealed flexible container",
      "evidence": [
        "Cool: 60 g, 50 mL",
        "Warm: 60 g, 55 mL"
      ],
      "interpret": "Calculate both densities. Explain why density changes even though mass does not.",
      "answer": "Particles generally move faster when warmed. Cool density = 1.20 g/mL; warm density ≈ 1.09 g/mL. The same mass occupies more volume."
    }
  ],
  [
    "../science/#matter/pressure",
    {
      "recall": "Why are gases more compressible than liquids?",
      "caption": "Illustrative capped syringe test",
      "evidence": [
        "Air: plunger moves inward noticeably",
        "Water: plunger barely moves"
      ],
      "interpret": "Which sample has more space between particles? What happens to the trapped air pressure as volume decreases at constant temperature?",
      "answer": "Gas has more space between particles. Squeezing the air into a smaller volume increases pressure because particles collide with the walls more frequently."
    }
  ],
  [
    "../science/#matter/phase",
    {
      "recall": "What is melting?",
      "caption": "Idealized heating curve for pure ice at normal pressure",
      "evidence": [
        "Start: −10°C",
        "After heating: 0°C",
        "During melting: 0°C",
        "After all ice melts: 12°C"
      ],
      "interpret": "Why does temperature remain at 0°C while energy is still entering the sample?",
      "answer": "Melting is a solid becoming liquid. Energy goes into overcoming attractions between particles during the phase change rather than increasing average kinetic energy."
    }
  ],
  [
    "../science/#matter/water",
    {
      "recall": "Why does ice float on liquid water?",
      "caption": "Illustrative density values near freezing",
      "evidence": [
        "Ice: 0.92 g/cm³",
        "Liquid water: about 1.00 g/cm³",
        "Lake in winter: ice above liquid water"
      ],
      "interpret": "Explain why the ice layer forms at the surface and how that can help aquatic organisms.",
      "answer": "Ice is less dense than liquid water, so it floats. Surface ice can insulate liquid water below, helping some aquatic organisms survive winter."
    }
  ],
  [
    "../social-studies/#greece-l1",
    {
      "recall": "What is a polis?",
      "caption": "Illustrative settlement options",
      "evidence": [
        "Mountain valley: farmland, difficult land travel",
        "Coastal harbour: trade routes, limited farmland"
      ],
      "interpret": "Explain how geography could encourage independent communities and also connect them.",
      "answer": "A polis is an independent city-state and surrounding land. Mountains hinder travel and encourage local government; harbours support trade and exchange."
    }
  ],
  [
    "../social-studies/#greece-l2",
    {
      "recall": "What can archaeology tell us about the past?",
      "caption": "Adapted evidence comparison",
      "evidence": [
        "Excavated ruins at Troy",
        "Later epic about a Trojan war",
        "No inscription naming the epic's heroes in this evidence"
      ],
      "interpret": "Which claim is better supported: Troy was a real place, or every event in the epic happened?",
      "answer": "Ruins support the existence of a settlement. Later literary accounts may preserve memories, but the evidence does not verify every event or character."
    }
  ],
  [
    "../social-studies/#greece-l3",
    {
      "recall": "Name one shared Greek religious or cultural tradition.",
      "caption": "Adapted festival evidence",
      "evidence": [
        "Athletes from multiple poleis",
        "Religious offerings to Zeus",
        "Competition for honour"
      ],
      "interpret": "How could a shared festival connect independent city-states without making them a single country?",
      "answer": "The Olympic festival is one example. Shared rituals and competitions created cultural links even when poleis retained separate governments."
    }
  ],
  [
    "../social-studies/#greece-l4",
    {
      "recall": "Who were the helots?",
      "caption": "Simplified Spartan society",
      "evidence": [
        "Full male citizens: military training and political rights",
        "Helots: compelled agricultural labour",
        "Other free residents: trade and crafts, limited rights"
      ],
      "interpret": "Explain how the labour system supported Spartan military life.",
      "answer": "Helots were an unfree population compelled to work. Their agricultural production supported the citizen class and its military training."
    }
  ],
  [
    "../social-studies/#greece-l5",
    {
      "recall": "What is direct democracy?",
      "caption": "Simplified Athenian participation rules",
      "evidence": [
        "Male citizens: eligible for Assembly",
        "Women, enslaved people and resident foreigners: excluded"
      ],
      "interpret": "Why is it misleading to say all Athenians could vote?",
      "answer": "Direct democracy means eligible citizens participate directly in decisions. Athenian eligibility excluded large groups of residents."
    }
  ],
  [
    "../social-studies/#greece-l6",
    {
      "recall": "Give one difference between Athens and Sparta.",
      "caption": "Illustrative comparison",
      "evidence": [
        "Athens: Assembly for male citizens, maritime trade",
        "Sparta: military training, helot labour"
      ],
      "interpret": "Why might your judgement about the better city change depending on your social position?",
      "answer": "A male citizen, a woman or an unfree worker had different rights, responsibilities and opportunities. The answer should consider a person's position, not only the city's reputation."
    }
  ],
  [
    "../social-studies/#greece-l7",
    {
      "recall": "Why might rival poleis cooperate?",
      "caption": "Simplified Persian Wars geography",
      "evidence": [
        "Persian Empire: extensive territory and resources",
        "Greek coalition: smaller forces, familiarity with local terrain",
        "Narrow sea passages: less room for fleets to manoeuvre"
      ],
      "interpret": "Explain one way geography could reduce the advantage of a larger force.",
      "answer": "A shared threat could encourage cooperation. Narrow passages could constrain manoeuvring, so numbers alone did not determine the outcome."
    }
  ],
  [
    "../social-studies/#greece-l8",
    {
      "recall": "Name one achievement of classical Athens.",
      "caption": "Adapted evidence set",
      "evidence": [
        "Parthenon: major building project",
        "Delian League: allied contributions",
        "Athens: increasing control over allies"
      ],
      "interpret": "What question about power or resources should accompany an exhibit celebrating Athenian architecture?",
      "answer": "The Parthenon is one achievement. Ask who funded the work and how Athens used its power over allies; cultural achievement and political domination can coexist."
    }
  ],
  [
    "../social-studies/#greece-l9",
    {
      "recall": "How can questioning help someone examine a claim?",
      "caption": "Fictional classroom dialogue",
      "evidence": [
        "Claim: a rule is fair because it is old",
        "Question: who benefits?",
        "Question: would the same rule be fair if roles were reversed?"
      ],
      "interpret": "Which question challenges the assumption behind the claim? Explain.",
      "answer": "Questions can expose assumptions and require reasons. Both questions challenge whether age alone establishes fairness and invite examination of effects."
    }
  ],
  [
    "../social-studies/#greece-l10",
    {
      "recall": "Name a group excluded from Athenian political citizenship.",
      "caption": "Illustrative museum source set",
      "evidence": [
        "Speech by male citizen",
        "Household objects used by women",
        "Record of an enslaved worker's sale"
      ],
      "interpret": "What perspective is missing if an exhibit uses only the speech?",
      "answer": "Women, enslaved people and resident foreigners were excluded. The speech alone cannot show how people outside political citizenship experienced the city."
    }
  ],
  [
    "../social-studies/#greece-l11",
    {
      "recall": "Which two poleis led the major opposing alliances in the Peloponnesian War?",
      "caption": "Simplified wartime evidence",
      "evidence": [
        "Athens: naval strength",
        "Sparta: land military strength",
        "Long conflict: loss of life, resources and stability"
      ],
      "interpret": "Why does winning a war not necessarily leave a society stronger than before it?",
      "answer": "Athens and Sparta. Even a victorious society may lose people, money and productive resources; prolonged war weakened many Greek cities."
    }
  ],
  [
    "../social-studies/#greece-l12",
    {
      "recall": "What does Hellenistic refer to?",
      "caption": "Adapted evidence of conquest and exchange",
      "evidence": [
        "Greek-speaking settlements across conquered regions",
        "Local artistic and religious traditions continue",
        "Communities experience violence and political change"
      ],
      "interpret": "Why is 'Alexander spread Greek culture' an incomplete summary?",
      "answer": "Hellenistic refers to the era of cultural exchange following Alexander's conquests. Local cultures continued and interacted with Greek traditions, while conquest also brought harm."
    }
  ],
  [
    "../social-studies/#greece-l13",
    {
      "recall": "Name two themes from the Greece unit.",
      "caption": "Review evidence set",
      "evidence": [
        "Mountainous terrain and harbours",
        "Assembly restricted to male citizens",
        "Monument financed through an empire"
      ],
      "interpret": "Choose two clues and explain how each complicates a simple claim about Greek civilization.",
      "answer": "Terrain connects geography to political independence and trade; Assembly rules reveal exclusions; monuments connect cultural achievement with economic and political power."
    }
  ]
]) resources.set(href, item);

  // A previous digital investigation should trigger the related lesson warm-up.
  for (const [activity, lesson] of Object.entries({"mass-volume":"density","buoyancy":"density","viscosity":"viscosity","pressure":"pressure","phase":"phase","winter-lake":"water"})) {
    const item = resources.get("../science/#matter/" + lesson);
    if (item) resources.set("../computer-class/#science-matter-" + activity, item);
  }

  resources.set("../computer-class/#science-matter-waterway", resources.get("../science/#matter/viscosity"));
  resources.set("../science/waterway-investigation.html", resources.get("../science/#matter/viscosity"));
  resources.set("../science/density-practice.html", resources.get("../science/#matter/density"));
  resources.set("../science/matter-diagnostic.html", resources.get("../science/#matter/states"));

  // Match digital investigations to related Greece lesson retrieval tasks.
  for (const [href, id] of Object.entries({"../computer-class/#social-greece-trade":"l1","../computer-class/#social-greece-assembly":"l5","../computer-class/#social-greece-perspectives":"l6","../computer-class/#social-greece-tribute":"l8","../social-studies/greece-trade.html":"l1","../social-studies/greece-assembly.html":"l5"})) {
    const warmup = resources.get("../social-studies/#greece-" + id);
    if (warmup) resources.set(href, warmup);
  }

  // Retrieval for the architecture investigations, including the upcoming Rome unit.
  const aqueductWarmup = {recall:"What force normally carried water through Roman open-channel aqueducts?",caption:"Schematic aqueduct route",evidence:["Spring: 100 m","Valley floor: 79 m","Channel over valley: 97 m","City reservoir: 92 m"],interpret:"Why might the channel need arches at the valley? Is knowing that the spring is higher than the city enough to prove the whole route works?",answer:"Gravity moves water along a descending channel. Arches can hold a channel above low ground; every open-channel segment must descend, not just the overall route."};
  resources.set("../social-studies/#rome-l9", aqueductWarmup);
  resources.set("../social-studies/rome-aqueduct-engineering.html", aqueductWarmup);
  resources.set("../computer-class/#social-rome-aqueduct", aqueductWarmup);
  for(const href of ["../social-studies/parthenon-studio.html","../computer-class/#social-greece-parthenon"]) resources.set(href, resources.get("../social-studies/#greece-l8"));

  const colosseumWarmup = {recall:"What does seating by status reveal about Roman society?",caption:"Evidence from the amphitheatre",evidence:["Privileged spectators sat closer to the arena.","Barriers and assigned routes directed people to seats.","Underground corridors supported the spectacle."],interpret:"How did the building organize both visible privilege and hidden work?",answer:"Seating and access reflected rank, while concealed service spaces made the public spectacle possible. The structure cannot by itself reveal workers’ individual experiences."};
  const romanCityWarmup = {recall:"Why might public fountains matter to residents without private water?",caption:"Invented model town, same layout in two conditions",evidence:["14 resident groups are near fountains.","Normal network capacity: 15 units.","Dry-period capacity: 10 units."],interpret:"Why can a neighbourhood be near a fountain yet still face water shortages?",answer:"Location and supply are different constraints. A short walk helps only if there is enough water. Public facilities do not automatically eliminate unequal access."};
  for (const href of ["../social-studies/colosseum-studio.html","../computer-class/#social-rome-colosseum"]) resources.set(href,colosseumWarmup);
  for (const href of ["../social-studies/rome-city-planner.html","../computer-class/#social-rome-city"]) resources.set(href,romanCityWarmup);

  for(const href of ["../social-studies/classical-architecture.html#pantheon","../computer-class/#social-rome-pantheon"]) resources.set(href, {"recall":"What is an oculus?","caption":"Architecture evidence","evidence":["Columned portico","Circular hall","Coffered dome with an open oculus"],"interpret":"How do these features combine engineering and architectural form?","answer":"A dome encloses a large hall, the opening admits light, and the portico provides an entrance. The model cannot establish exact structural loads."});
  for(const href of ["../social-studies/classical-architecture.html#baths","../computer-class/#social-rome-baths"]) resources.set(href, {"recall":"What were the pilae in a hypocaust?","caption":"Architecture evidence","evidence":["Furnace","Raised floor supported by masonry stacks","Heated air spaces"],"interpret":"Explain how heat reaches the bathing rooms.","answer":"The furnace heats gases that circulate beneath the raised floor and sometimes through wall flues; maintaining it requires fuel and labour."});
  for(const href of ["../social-studies/classical-architecture.html#housing","../computer-class/#social-rome-housing"]) resources.set(href, {"recall":"What was an impluvium?","caption":"Architecture evidence","evidence":["Domus: central atrium and water basin","Insula: shops and upper apartments"],"interpret":"What can the buildings suggest about access to space? What remains unknown?","answer":"Layouts can suggest different uses of domestic space and movement; evidence about household occupants and wealth is also needed."});
  for(const href of ["../social-studies/classical-architecture.html#theatre","../computer-class/#social-greece-theatre"]) resources.set(href, {"recall":"What were the orchestra and skene?","caption":"Architecture evidence","evidence":["Circular performing area","Tiered auditorium","Stage building"],"interpret":"How does this geometry support public performance?","answer":"The seating faces the performance area and uses a slope. Actual acoustics depend on more than distance."});
  { const item={"recall":"What does energy conservation mean?","caption":"Science model evidence","evidence":["100 J input","20 J useful output","80 J other output"],"interpret":"If useful output becomes 60 J at the same input, what changes?","answer":"Other output falls to 40 J. Energy is transferred or transformed, not destroyed."}; for(const href of ["../computer-class/#science-light-transfer","../science/#light/u3t1-energy","../science/#light/u3t1-stores"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"What is albedo?","caption":"Science model evidence","evidence":["Dark surface: 20% reflected","Bright surface: 70% reflected","Incoming sunlight: 100 units"],"interpret":"Compare absorbed energy and explain why these are not temperatures.","answer":"The dark surface absorbs 80 units and the bright surface 30 in this model. Temperature also depends on other heat transfers and material properties."}; for(const href of ["../computer-class/#science-light-albedo","../science/#light/u3t1-budget","../science/#light/u3t2-albedo"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"Why can light bend at a boundary?","caption":"Science model evidence","evidence":["Air → water","Incident angle: 60° from the normal","Refracted angle: about 41°"],"interpret":"Which way did the ray bend and what does the normal mean?","answer":"It bends toward the normal, the line perpendicular to the boundary, as it enters a higher refractive index."}; for(const href of ["../computer-class/#science-light-refraction","../science/#light/u3t2-refraction"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"Why does a red object look red in white light?","caption":"Science model evidence","evidence":["Same red object","White lamp: red appears","Green-only lamp: dark in the idealized model"],"interpret":"Why does the appearance change?","answer":"The green-only source supplies no red light to reflect in the simplified model. Real surfaces have more complex spectra."}; for(const href of ["../computer-class/#science-light-colour","../science/#light/u3t3-colour"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"How do wavelength and frequency relate?","caption":"Science model evidence","evidence":["Infrared","Visible","Ultraviolet"],"interpret":"Rank the bands by frequency and name one application or safety issue.","answer":"Infrared < visible < ultraviolet in frequency. Infrared can be used for thermal imaging; UV exposure warrants sun protection."}; for(const href of ["../computer-class/#science-light-spectrum","../science/#light/u3t3-em"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"How does light energy enter food chains?","caption":"Science model evidence","evidence":["Producers: 10,000 J","Primary consumer: 1,000 J","Secondary consumer: 100 J"],"interpret":"How much is available to the next level at the model rate? Was other energy destroyed?","answer":"10 J at 10%. Producers store chemical energy through photosynthesis; other energy is transferred or used, not destroyed."}; for(const href of ["../computer-class/#science-light-food-energy","../science/#light/u3t4-photosynthesis","../science/#light/u3t4-chains"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"What is the natural greenhouse effect?","caption":"Science model evidence","evidence":["Incoming sunlight","Surface emits infrared","Greenhouse gases absorb and re-emit infrared"],"interpret":"How is this different from albedo?","answer":"Albedo concerns reflected incoming sunlight; greenhouse gases interact with outgoing infrared. Both affect energy balance."}; for(const href of ["../computer-class/#science-light-greenhouse","../science/#light/u3t5-greenhouse","../science/#light/u3t5-balance"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"How does moving water generate electricity?","caption":"Science model evidence","evidence":["Criterion A: reliability","Criterion B: local land and water impact","Criterion C: operating emissions"],"interpret":"Why could two communities choose different energy sources?","answer":"Different conditions and priorities change trade-offs. Moving water turns turbines and generators; renewable sources still have impacts."}; for(const href of ["../computer-class/#science-light-resources","../science/#light/u3t1-resources"]) if(!resources.has(href)) resources.set(href,item); }

  const ledgerWarmup={recall:"What does it mean for Earth’s energy budget to balance?",caption:"Normalized energy ledger",evidence:["Absorbed solar: 70 units","Outgoing infrared: 75 units"],interpret:"Calculate the net energy gain. What would a zero result mean?",answer:"70 − 75 = −5 units, a net loss. At balance incoming absorbed solar equals outgoing infrared; this model does not predict the timing of climate adjustment."};
  for(const href of ["../science/earth-energy-ledger.html","../computer-class/#science-light-ledger","../science/#light/u3-review"]) if(!resources.has(href)) resources.set(href,ledgerWarmup);
  resources.set("../social-studies/architecture-challenge.html",{recall:"What is the difference between an observation and an interpretation?",caption:"Architectural evidence",evidence:["A circular opening in a dome","A raised floor on masonry stacks","Seats arranged by rank"],interpret:"Identify the three architectural examples and one conclusion their features support.",answer:"Pantheon oculus, bathhouse hypocaust, and Colosseum seating. Features provide evidence of design, technology and social organization, but do not prove every person’s experiences."});
  { const item={"recall":"How does relative dating differ from numerical dating?","caption":"Earth science evidence","evidence":["Layer D is below C.","Intrusion X cuts D, C and B.","Layer A covers X."],"interpret":"Order the events and explain which observation constrains X.","answer":"D, C, B, X, A from oldest to youngest. The intrusion cuts the older layers but not A."}; for(const href of ["../computer-class/#science-earth-dating","../science/#earth/e2-time"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"Name Earth's four main layers.","caption":"Earth science evidence","evidence":["Mantle: mostly solid","Outer core: liquid metal","Inner core: solid metal"],"interpret":"Why is the mantle not an ocean of magma?","answer":"Mantle rock can deform very slowly while mostly solid; pressure and temperature affect physical state."}; for(const href of ["../computer-class/#science-earth-interior","../science/#earth/e3-layers","../science/#earth/e4-heat"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"What evidence supported continental drift?","caption":"Earth science evidence","evidence":["Matching fossil types","Matching rock belts","Glacial traces"],"interpret":"Why are several independent lines of evidence stronger than one?","answer":"They reduce the plausibility of coincidences and support a former connection."}; for(const href of ["../computer-class/#science-earth-drift","../science/#earth/e5-drift"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"Where is new oceanic crust formed?","caption":"Earth science evidence","evidence":["Half-spreading rate: 3 cm/year","Distance: 120 km"],"interpret":"Calculate the model age and explain the pattern.","answer":"4 million years: 3 cm/year is 30 km per million years."}; for(const href of ["../computer-class/#science-earth-seafloor","../science/#earth/e6-seafloor"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"Name the three main plate boundary types.","caption":"Earth science evidence","evidence":["Himalayas: continental collision","Andes: subduction","Mid-ocean ridge: divergence"],"interpret":"Explain how the processes differ.","answer":"Continents collide and uplift, subduction can produce volcanic arcs, divergence forms new crust."}; for(const href of ["../computer-class/#science-earth-boundaries","../science/#earth/e7-plates","../science/#earth/e8-boundaries","../science/#earth/e9-mountains","../science/#earth/e10-volcano"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"Distinguish the focus and epicentre.","caption":"Earth science evidence","evidence":["Focus depth 20 km","Station directly above","Model speed 5 km/s"],"interpret":"Calculate the travel time.","answer":"4 seconds; actual seismic paths and speeds are more complex."}; for(const href of ["../computer-class/#science-earth-quakes","../science/#earth/e11-quakes"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"How does a geyser differ from a hot spring?","caption":"Earth science evidence","evidence":["Heated groundwater","Confined passages","Pressure buildup"],"interpret":"Which feature helps explain periodic eruption?","answer":"Confined underground plumbing allows pressure to build; heat alone is not enough."}; for(const href of ["../computer-class/#science-earth-geothermal","../science/#earth/e12-geothermal"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"Distinguish erosion and deposition.","caption":"Earth science evidence","evidence":["Outer bank: faster flow","Inner bank: slower flow"],"interpret":"Where is deposition more likely in a typical bend?","answer":"Inner bank; slower flow allows sediment to settle."}; for(const href of ["../computer-class/#science-earth-rivers","../science/#earth/e13-rivers"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"What is a watershed?","caption":"Earth science evidence","evidence":["Heavy rainfall","Rapid snowmelt","A diversion channel"],"interpret":"Which factors influence flood risk and why?","answer":"Rain and melt add water; diversion can reduce flow in a channel but cannot eliminate all risk."}; for(const href of ["../computer-class/#science-earth-flood","../science/#earth/e14-watersheds"]) if(!resources.has(href)) resources.set(href,item); }
  { const item={"recall":"How can a glacier shape land?","caption":"Earth science evidence","evidence":["Scratched bedrock","Mixed sediment","Meltwater lakes"],"interpret":"Explain how each is evidence of ice or meltwater.","answer":"Moving ice abrades and transports rock; melting releases sediment and water."}; for(const href of ["../computer-class/#science-earth-glaciers","../science/#earth/e15-glaciers"]) if(!resources.has(href)) resources.set(href,item); }

  let figureNumber = 0;
  function render(lastResource) {
    const item = resources.get(lastResource?.href);
    if (!item) return "";
    const diagram = item.diagram && g.EgyptDiagrams?.[item.diagram]?.();
    let figure;
    if (diagram) {
      // Arrow markers need distinct IDs if two periods share the same board.
      const svg = diagram.svg.replaceAll("eg-ar", "warmup-arrow-" + (++figureNumber));
      figure = '<div class="wu-figure-scroll" tabindex="0" role="group" aria-label="Lesson diagram">' + svg + '</div>' +
        '<details class="wu-description"><summary>Read the diagram in words</summary><p>' + item.description + '</p></details>';
    } else if (item.image) {
      figure = '<figure><img loading="lazy" src="../science/img/' + item.image + '" alt="' + item.description + '">' +
        '<figcaption>' + (item.credit || 'From the Cells and Systems lesson slides.') + '</figcaption></figure>';
    } else if (item.evidence) {
      const escape = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
      figure = '<figure><figcaption><strong>' + escape(item.caption) + '</strong></figcaption>' +
        '<ul class="wu-evidence-list">' + item.evidence.map(line => '<li>' + escape(line) + '</li>').join('') + '</ul></figure>';
    } else {
      figure = '<p>' + item.description + '</p>';
    }
    return '<details class="mb-warmup"><summary>Last class warm-up <small>5 min</small></summary>' +
      '<div class="wu-body"><h3>From memory</h3><p>' + item.recall + '</p>' +
      '<h3>Read the evidence</h3>' + figure + '<p>' + item.interpret + '</p>' +
      '<details class="wu-answer"><summary>Reveal a sample answer</summary><p>' + item.answer + '</p></details></div></details>';
  }
  g.ClassWarmups = { render };
})(window);
