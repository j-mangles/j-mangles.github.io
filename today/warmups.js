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

  for(const href of ["../computer-class/#social-middle-ages-l1-inquiry","../social-studies/#middle-ages-l1"]) if(!resources.has(href)) resources.set(href, {"recall":"What happened to the eastern Roman Empire after 476? Options: It continued from Constantinople / It ended with the western empire / It became Charlemagne's kingdom","caption":"From After Rome","evidence":["Western Europe reorganized after imperial rule; the eastern Roman Empire and many Roman institutions continued.","After 476 CE, western territories were governed by several kingdoms rather than one western emperor."],"interpret":"Why is 'everything collapsed in 476' misleading? Options: Political authority changed, but many institutions and communities continued / No rulers existed afterward / The Roman Empire never changed","answer":"Recall: It continued from Constantinople. The eastern empire continued for centuries after the western imperial office ended. Evidence check: Political authority changed, but many institutions and communities continued. 476 is a marker for one office, not the disappearance of all Roman life."});
  for(const href of ["../computer-class/#social-middle-ages-l2-inquiry","../social-studies/#middle-ages-l2"]) if(!resources.has(href)) resources.set(href, {"recall":"Why compare Procopius's different works? Options: Their different purposes can shape what they say about Justinian / One text must be completely false / The works were written in different languages","caption":"From Byzantium","evidence":["The eastern Roman Empire combined Roman government, Greek language and Christian traditions, while its sources preserve competing views.","Constantinople linked Europe and Asia and was protected by large walls and strategic waterways."],"interpret":"What was Constantinople's importance? Options: It was the eastern empire's capital and a major crossroads / It was the capital of the Franks / It was a Viking settlement","answer":"Recall: Their different purposes can shape what they say about Justinian. Genre, audience and purpose influence an author's account. Evidence check: It was the eastern empire's capital and a major crossroads. Its location connected trade and imperial government."});
  for(const href of ["../computer-class/#social-middle-ages-l3-inquiry","../social-studies/#middle-ages-l3"]) if(!resources.has(href)) resources.set(href, {"recall":"What does the Hijra refer to? Options: Muhammad's migration from Mecca to Medina / The founding of Baghdad / The end of the Byzantine Empire","caption":"From The Rise of Islam","evidence":["Islam emerged in seventh-century Arabia and spread through belief, community, trade and political expansion across diverse regions.","Mecca was a trading centre in Arabia. Muhammad began preaching Islam in the early seventh century."],"interpret":"Did every conquered population convert to Islam immediately? Options: No; conversion took place over time and varied by region / Yes, in the same year / There were no non-Muslims in the region","answer":"Recall: Muhammad's migration from Mecca to Medina. The Hijra took place in 622 CE and marks the start of the Islamic calendar. Evidence check: No; conversion took place over time and varied by region. Religious change unfolded across generations and communities."});
  for(const href of ["../computer-class/#social-middle-ages-l4-inquiry","../social-studies/#middle-ages-l4"]) if(!resources.has(href)) resources.set(href, {"recall":"What happened to knowledge at Baghdad's scholarly centres? Options: Scholars translated, discussed and extended earlier work / They only copied books without studying them / They banned all non-Arabic knowledge","caption":"From The House of Wisdom","evidence":["Scholars across the Islamic world translated, tested and extended knowledge through networks that connected many languages and regions.","The Abbasid caliphs founded Baghdad in 762 CE; it became a centre of government, trade and scholarship."],"interpret":"Where did the numerals used in Europe travel through? Options: Indian mathematical traditions and the Islamic world / Only ancient Rome / The Viking settlements alone","answer":"Recall: Scholars translated, discussed and extended earlier work. Translation supported new study and contributions. Evidence check: Indian mathematical traditions and the Islamic world. The numeral system has Indian origins and travelled through Arabic scholarship into Europe."});
  for(const href of ["../computer-class/#social-middle-ages-l5-inquiry","../social-studies/#middle-ages-l5"]) if(!resources.has(href)) resources.set(href, {"recall":"What can L'Anse aux Meadows establish? Options: Norse people reached Newfoundland around 1000 CE / Norse people permanently occupied all of North America / The site was empty before Norse arrival","caption":"From The Vikings","evidence":["Norse communities were raiders, traders, settlers and explorers; evidence differs between written accounts and archaeology.","Viking-age communities came from Scandinavia, including present-day Norway, Sweden and Denmark."],"interpret":"Why compare sagas with archaeology? Options: They are different kinds of evidence with different limits / One source type always proves every detail / Written stories never contain historical evidence","answer":"Recall: Norse people reached Newfoundland around 1000 CE. The site confirms a Norse presence; it does not support continent-wide settlement. Evidence check: They are different kinds of evidence with different limits. Independent evidence can strengthen or complicate a claim."});
  for(const href of ["../computer-class/#social-middle-ages-l6-inquiry","../social-studies/#middle-ages-l6"]) if(!resources.has(href)) resources.set(href, {"recall":"Why do historians qualify the term feudalism? Options: Local systems varied, and the label is a later model / No land or lords existed / Every medieval society followed one identical contract","caption":"From Feudalism and the Manor","evidence":["Land, protection and labour shaped many medieval relationships, but no single feudal system worked the same way everywhere.","After repeated conflict, some people sought protection from local lords; landholding and political authority became closely linked in many regions."],"interpret":"A manor was primarily… Options: A landed estate and local economic unit / A Roman legion / A Viking ship","answer":"Recall: Local systems varied, and the label is a later model. The model is useful but cannot describe every region and relationship. Evidence check: A landed estate and local economic unit. Manors linked land, work and obligations."});
  for(const href of ["../computer-class/#social-middle-ages-l7-inquiry","../social-studies/#middle-ages-l7"]) if(!resources.has(href)) resources.set(href, {"recall":"What could a castle do besides defend people? Options: Display and organize a lord's authority / Guarantee equal rights / End all warfare","caption":"From Castle, Knight, Peasant","evidence":["Castles, military service and agricultural labour reflected social hierarchy, but everyday lives varied by region and status.","Castles could defend a settlement, display a lord's authority and serve as administrative centres."],"interpret":"What should you remember about the Bayeux Tapestry? Options: It is a visual source made after the events and has a perspective / It is a photograph taken in 1066 / It shows every person's experience","answer":"Recall: Display and organize a lord's authority. Castles were also residences and centres of administration. Evidence check: It is a visual source made after the events and has a perspective. It was created later and tells a particular narrative."});
  for(const href of ["../computer-class/#social-middle-ages-l8-inquiry","../social-studies/#middle-ages-l8"]) if(!resources.has(href)) resources.set(href, {"recall":"Why were monasteries important to some communities? Options: They supported religious life and could preserve texts and provide services / They were the only homes in Europe / They replaced all local governments","caption":"From The Church","evidence":["The medieval Church shaped worship, education, community support and politics across Europe, while experiences differed by place and person.","Christian institutions connected communities across political boundaries, though local practice varied."],"interpret":"Did the Church and rulers always agree? Options: No; their relationship included cooperation and conflict / Yes, they had identical powers / Neither influenced politics","answer":"Recall: They supported religious life and could preserve texts and provide services. Their roles included worship, manuscript work and community support. Evidence check: No; their relationship included cooperation and conflict. Religious and political authorities sometimes competed."});
  for(const href of ["../computer-class/#social-middle-ages-l9-inquiry","../social-studies/#middle-ages-l9"]) if(!resources.has(href)) resources.set(href, {"recall":"Why is 'the Crusades' not one single event? Options: There were multiple campaigns with different places, leaders and outcomes / They lasted only one day / Only one group participated","caption":"From The Crusades","evidence":["The Crusades were a series of religiously framed wars with changing participants, motives and consequences across several centuries.","In 1095 Pope Urban II called western Christians to a campaign toward Jerusalem. People joined for varied religious, political and personal reasons."],"interpret":"What helps avoid a one-sided account? Options: Comparing sources and perspectives from different communities / Using only a later film / Assuming every person shared one motive","answer":"Recall: There were multiple campaigns with different places, leaders and outcomes. The term covers many campaigns over several centuries. Evidence check: Comparing sources and perspectives from different communities. Multiple perspectives show differences within communities and expose missing voices."});
  for(const href of ["../computer-class/#social-middle-ages-l10-inquiry","../social-studies/#middle-ages-l10"]) if(!resources.has(href)) resources.set(href, {"recall":"What was one purpose of a guild? Options: Organize a craft and set standards or training / Control every kingdom's army / Replace all trade routes","caption":"From Towns, Trade and Guilds","evidence":["Growing trade and towns created new forms of work and community, while access to wealth and status remained unequal.","Markets, fairs and long-distance routes linked producers, merchants and consumers across regions."],"interpret":"Did guilds include everyone equally? Options: No, rules could limit who could join / Yes, every resident automatically joined / Guilds had no rules","answer":"Recall: Organize a craft and set standards or training. Guilds regulated aspects of work and training in some towns. Evidence check: No, rules could limit who could join. Access could be restricted by gender, status or origin."});
  for(const href of ["../computer-class/#social-middle-ages-l11-inquiry","../social-studies/#middle-ages-l11"]) if(!resources.has(href)) resources.set(href, {"recall":"Did Magna Carta give equal rights to everyone in England in 1215? Options: No; its original clauses protected a limited group / Yes, all people could vote / It ended the monarchy","caption":"From Magna Carta","evidence":["Magna Carta constrained King John's authority for a narrow group in 1215, then gained wider significance through later reinterpretation.","English barons rebelled against King John over taxes, military failures and royal authority."],"interpret":"Why did Magna Carta gain broader significance later? Options: Later people reused it in debates about limits on government / The text never changed / It created modern elections immediately","answer":"Recall: No; its original clauses protected a limited group. Its immediate scope was narrow, though later interpretations became influential. Evidence check: Later people reused it in debates about limits on government. Its meaning expanded through later political use."});
  for(const href of ["../computer-class/#social-middle-ages-l12-inquiry","../social-studies/#middle-ages-l12"]) if(!resources.has(href)) resources.set(href, {"recall":"Was the Silk Road a single road? Options: No, it was a network of routes / Yes, one paved road crossed all Asia / It connected only Rome and Britain","caption":"From China, the Mongols and the Silk Road","evidence":["Medieval Asia had powerful states and knowledge networks; Mongol rule reshaped routes connecting communities across Eurasia.","Song China developed large cities, printing, advanced manufacturing and state institutions before and during the Mongol era."],"interpret":"What is a balanced description of Mongol rule? Options: It changed trade and political connections, and conquest also caused destruction / It brought only peace / It affected no one outside Mongolia","answer":"Recall: No, it was a network of routes. The name describes interconnected trade routes, including land and sea paths. Evidence check: It changed trade and political connections, and conquest also caused destruction. Consequences differed across regions and included both connection and violence."});
  for(const href of ["../computer-class/#social-middle-ages-l13-inquiry","../social-studies/#middle-ages-l13"]) if(!resources.has(href)) resources.set(href, {"recall":"Why should a single death-rate estimate be treated cautiously? Options: Survival and recordkeeping varied by place and source / No one died / Every region kept perfect records","caption":"From The Black Death","evidence":["The Black Death spread through connected trade routes and caused severe population loss, with effects that varied across communities.","The plague pandemic reached parts of Europe in the late 1340s after spreading across Afro-Eurasian networks."],"interpret":"What was one longer-term effect of the plague? Options: Labour shortages altered wages and social relationships / It ended all trade permanently / It created the Roman Republic","answer":"Recall: Survival and recordkeeping varied by place and source. Historical estimates depend on incomplete records and varied local experiences. Evidence check: Labour shortages altered wages and social relationships. Population loss changed labour markets and social conditions."});
  for(const href of ["../computer-class/#social-rome-l1-inquiry","../social-studies/#rome-l1"]) if(!resources.has(href)) resources.set(href, {"recall":"What can a traditional founding story show most directly? Options: Exactly what happened in 753 BCE / What later Romans valued and remembered / That Romulus was archaeologically proven","caption":"From Seven Hills and a She-Wolf","evidence":["Rome's founding story matters as evidence of Roman identity, even where archaeology cannot confirm the legend.","Rome grew beside the Tiber in central Italy, where hills offered defensible ground and a river crossing supported trade."],"interpret":"Which is archaeological evidence? Options: A later author's retelling / A surviving settlement layer on the Palatine / A modern film","answer":"Recall: What later Romans valued and remembered. A story is evidence of the people who told and preserved it; it does not prove every event it describes. Evidence check: A surviving settlement layer on the Palatine. A settlement layer is physical evidence from the past."});
  for(const href of ["../computer-class/#social-rome-l2-inquiry","../social-studies/#rome-l2"]) if(!resources.has(href)) resources.set(href, {"recall":"What was one purpose of the tribunes? Options: Protect plebeians and block some harmful actions / Choose the emperor / Command every legion permanently","caption":"From The Republic","evidence":["Rome's Republic divided public power among offices and assemblies, while excluding many people from political rights.","After the last king was expelled, Romans created a republic: public affairs were managed by elected offices and assemblies."],"interpret":"Was the Roman Republic fully democratic by modern standards? Options: Yes, every resident could vote / No, voting and citizenship excluded many people / Yes, women held equal office","answer":"Recall: Protect plebeians and block some harmful actions. Tribunes represented plebeians and could use a veto. Evidence check: No, voting and citizenship excluded many people. Women, enslaved people and non-citizens lacked political equality."});
  for(const href of ["../computer-class/#social-rome-l3-inquiry","../social-studies/#rome-l3"]) if(!resources.has(href)) resources.set(href, {"recall":"What does a tomb inscription most directly provide? Options: A first-hand window into every Roman's life / Evidence about the person named and the people who commemorated them / A complete census","caption":"From Patricians, Plebeians and the Family","evidence":["Roman society organized people through legal status, wealth, citizenship and family authority; these categories shaped daily life.","Patricians were a small group of powerful families; plebeians included most other citizens, while freed people and enslaved people had different legal positions."],"interpret":"A patron-client relationship exchanged… Options: Support and protection for loyalty and service / Citizenship for an emperor's title / Land for a guaranteed vote by every resident","answer":"Recall: Evidence about the person named and the people who commemorated them. An inscription is useful evidence, but it reflects a particular person and commemorator. Evidence check: Support and protection for loyalty and service. The relationship linked aid and influence with reciprocal loyalty."});
  for(const href of ["../computer-class/#social-rome-l4-inquiry","../social-studies/#rome-l4"]) if(!resources.has(href)) resources.set(href, {"recall":"Why were camps, roads and supplies important to a legion? Options: They supported movement, safety and continued operation / They replaced training / They made geography irrelevant","caption":"From The Legions","evidence":["Roman military organization helped Rome expand, but its armies also depended on logistics, allies and the loyalty of soldiers.","Rome's army used legions divided into smaller units that could move and fight together across varied terrain."],"interpret":"What could change when soldiers depended on generals for rewards? Options: Their loyalty might shift toward a commander / Rome no longer needed an army / All citizens gained equal office","answer":"Recall: They supported movement, safety and continued operation. Armies need logistics to move and operate over time. Evidence check: Their loyalty might shift toward a commander. Personal loyalty to powerful generals could weaken republican institutions."});
  for(const href of ["../computer-class/#social-rome-l5-inquiry","../social-studies/#rome-l5"]) if(!resources.has(href)) resources.set(href, {"recall":"Why is it important that surviving accounts are mostly Roman? Options: They may emphasize Rome's perspective and omit Carthaginian voices / It proves every Roman claim is false / It means the wars did not happen","caption":"From The Punic Wars","evidence":["Rome defeated Carthage in three major wars, but the surviving accounts mostly present the conflict from a Roman perspective.","Carthage was a powerful North African trading city and Rome's rival across the western Mediterranean."],"interpret":"What was one major outcome of the Punic Wars? Options: Rome gained power and territory in the western Mediterranean / Carthage ruled Rome / The Republic ended immediately","answer":"Recall: They may emphasize Rome's perspective and omit Carthaginian voices. A source perspective shapes what is included and how events are interpreted. Evidence check: Rome gained power and territory in the western Mediterranean. Rome emerged as the dominant western Mediterranean power, though consequences continued."});
  for(const href of ["../computer-class/#social-rome-l6-inquiry","../social-studies/#rome-l6"]) if(!resources.has(href)) resources.set(href, {"recall":"What does Greco-Roman culture describe? Options: Greek and Roman traditions blending through exchange and conquest / A single unchanged Greek empire / A Roman ban on Greek learning","caption":"From Rome Swallows the Greek World","evidence":["Roman conquest and Greek cultural influence produced a blended Greco-Roman world, while conquest deepened inequality at home.","Rome conquered the Hellenistic kingdoms that followed Alexander, including the destruction of Corinth in 146 BCE and the annexation of Egypt in 30 BCE."],"interpret":"Who bore costs of Roman expansion? Options: Only emperors / Enslaved people and small farmers among others / No one outside Rome","answer":"Recall: Greek and Roman traditions blending through exchange and conquest. Roman society adopted and adapted Greek traditions. Evidence check: Enslaved people and small farmers among others. Expansion created wealth for some and hardship for many."});
  for(const href of ["../computer-class/#social-rome-l7-inquiry","../social-studies/#rome-l7"]) if(!resources.has(href)) resources.set(href, {"recall":"What happened after Caesar was assassinated? Options: The Republic immediately returned unchanged / Further civil wars led to Octavian's rise / Rome stopped expanding","caption":"From Caesar and the End of the Republic","evidence":["Civil conflict and concentration of power weakened republican norms; Caesar's assassination did not restore the old Republic.","Inequality, political violence and military commanders' personal followings strained Roman institutions."],"interpret":"Why are later accounts of Caesar's final words uncertain? Options: They were written by later authors, not recorded by a confirmed witness / Romans had no written language / The event was not recorded at all","answer":"Recall: Further civil wars led to Octavian's rise. The assassination intensified conflict rather than restoring the old system. Evidence check: They were written by later authors, not recorded by a confirmed witness. The exact dialogue comes through later accounts and cannot be verified as verbatim."});
  for(const href of ["../computer-class/#social-rome-l8-inquiry","../social-studies/#rome-l8"]) if(!resources.has(href)) resources.set(href, {"recall":"How did Augustus present his rule? Options: As a return to public order while retaining extensive personal power / As a monarchy with no Senate / As a withdrawal from military affairs","caption":"From Augustus and the Empire","evidence":["Augustus kept republican offices while concentrating real power; Roman peace and prosperity coexisted with conquest and inequality.","After defeating rivals, Octavian took the name Augustus in 27 BCE and became Rome's first emperor in practice."],"interpret":"What should historians ask about the Res Gestae? Options: What Augustus wanted readers to think about his reign / Whether it was written in modern English / Whether it lists every person's opinion","answer":"Recall: As a return to public order while retaining extensive personal power. He kept republican forms while holding the empire's most important powers. Evidence check: What Augustus wanted readers to think about his reign. It is Augustus's own account and must be read as a shaped source."});
  for(const href of ["../computer-class/#social-rome-l10-inquiry","../social-studies/#rome-l10"]) if(!resources.has(href)) resources.set(href, {"recall":"Why should we be careful when using Roman elite writing about enslaved people? Options: It was often written by people with power over them / It is always a first-person account / It proves all enslaved people had identical lives","caption":"From Slavery in Rome","evidence":["Enslavement was built into Roman law and economy; experiences varied, and the surviving evidence often comes from enslavers.","Roman slavery was not organized by one racial category. People could be enslaved through warfare, birth, kidnapping or other circumstances."],"interpret":"What is manumission? Options: The freeing of an enslaved person / A military formation / A Roman road tax","answer":"Recall: It was often written by people with power over them. The writers' position shapes the evidence; many enslaved voices did not survive in writing. Evidence check: The freeing of an enslaved person. Manumission is the legal process of freeing an enslaved person."});
  for(const href of ["../computer-class/#social-rome-l11-inquiry","../social-studies/#rome-l11"]) if(!resources.has(href)) resources.set(href, {"recall":"What changed in 313 CE under Constantine? Options: Christianity became legal in the empire / All Roman religions disappeared / Rome was divided into two states","caption":"From Christianity and the Empire","evidence":["Christianity began within the Roman Empire, spread through communities and networks, and moved from persecution to imperial support.","Jesus lived in Roman-ruled Judaea. His followers spread their beliefs through communities and travel across the empire."],"interpret":"What can one governor's letter tell us? Options: How officials handled a case in a particular context / Exactly what every Roman believed / That all provinces acted the same","answer":"Recall: Christianity became legal in the empire. The Edict of Milan ended official penalties for Christian worship. Evidence check: How officials handled a case in a particular context. A letter is evidence for its author and situation, not every region."});
  for(const href of ["../computer-class/#social-rome-l12-inquiry","../social-studies/#rome-l12"]) if(!resources.has(href)) resources.set(href, {"recall":"What happened in 476 CE? Options: The last western emperor was removed / The eastern Roman Empire ended / All Roman traditions vanished","caption":"From The Fall of the West","evidence":["The western empire changed through overlapping political, economic, military and environmental pressures; the eastern empire continued.","Between 235 and 284 CE rapid changes of emperors, civil wars and military pressures exposed political instability."],"interpret":"Why do historians avoid a one-cause explanation for the West's end? Options: Several pressures interacted and affected regions differently / There are no sources from the period / The East ended at the same time","answer":"Recall: The last western emperor was removed. 476 is a conventional marker for the end of the western imperial office. Evidence check: Several pressures interacted and affected regions differently. The change involved multiple causes and different regional experiences."});
  for(const href of ["../computer-class/#social-rome-l13-inquiry","../social-studies/#rome-l13"]) if(!resources.has(href)) resources.set(href, {"recall":"Why compare a modern building with Roman architecture? Options: To examine how later societies borrowed and changed older forms / To prove the building is Roman / To show Roman buildings were all democratic","caption":"From What Rome Left Us","evidence":["Roman legacies shaped languages, law, buildings and government, while conquest and slavery helped pay for them.","Latin developed into French, Spanish, Portuguese, Italian and Romanian; Latin words also entered English through several routes."],"interpret":"What makes a balanced legacy claim? Options: It describes both influences and the costs behind them / It lists only achievements / It treats every Roman as having equal power","answer":"Recall: To examine how later societies borrowed and changed older forms. Historical influence can be traced without treating later buildings as unchanged copies. Evidence check: It describes both influences and the costs behind them. Legacies include benefits, power relationships and human costs."});
  for(const href of ["../computer-class/#science-cells-plant-conditions","../science/#cells/plant"]) if(!resources.has(href)) resources.set(href, {"recall":"Which two organelles are in plant cells but not animal cells? Options: Nucleus and vacuole / Cell wall and chloroplast / Mitochondria and Golgi","caption":"From Plant Cells and Their Organelles","evidence":["A cell is like a factory with specialized parts. Plant cells have nine major organelles, including two animal cells don't have.","Organelles are the specialized parts inside a cell, and each has a job."],"interpret":"What are plant cell walls made of? Options: Chitin / Cellulose / Protein","answer":"Recall: Cell wall and chloroplast. Those are the plant-only pair. Evidence check: Cellulose. Fungi walls are chitin; plant walls are cellulose."});
  for(const href of ["../computer-class/#science-cells-animal-structure","../science/#cells/animal"]) if(!resources.has(href)) resources.set(href, {"recall":"Which organelle is the cell's \"powerhouse\"? Options: Nucleus / Mitochondria / Vacuole","caption":"From Animal Cells and Their Organelles","evidence":["Animal cells have seven major organelles, each with a job that keeps the cell alive.","Cell membrane: thin, flexible layer that controls what moves in and out."],"interpret":"How can you tell the ER from the Golgi in a diagram? Options: The ER is connected to the nucleus / The Golgi is always green / They're the same thing","answer":"Recall: Mitochondria. Mitochondria turn sugar into usable energy. Evidence check: The ER is connected to the nucleus. The Golgi sits on its own."});
  for(const href of ["../computer-class/#science-cells-metabolism","../science/#cells/metabolism"]) if(!resources.has(href)) resources.set(href, {"recall":"Use the graph. Which enzyme works best in a very acidic place like the stomach (pH 2)? Options: Pepsin / Amylase / Trypsin","caption":"From Cellular Metabolism","evidence":["Cells change energy from one form to another. Photosynthesis and cellular respiration are mirror images of each other.","Metabolism is all the chemical reactions inside an organism."],"interpret":"Where does cellular respiration happen? Options: Chloroplast / Mitochondria / Nucleus","answer":"Recall: Pepsin. Pepsin peaks at pH 2. The other two barely work there. Evidence check: Mitochondria. The powerhouse of the cell."});
  for(const href of ["../computer-class/#science-cells-division","../science/#cells/reproduction"]) if(!resources.has(href)) resources.set(href, {"recall":"Which is NOT a reason cells divide? Options: Heal wounds / Help an organism grow / Make the cell bigger forever","caption":"From Cell Division and Cancer","evidence":["Cells make new cells by copying their DNA and splitting in two. When division gets out of control, that's cancer.","Cells divide to replace cells that die, heal wounds and help an organism grow."],"interpret":"What is a carcinogen? Options: A cancer medicine / Something that raises the risk of cancer / A type of cell","answer":"Recall: Make the cell bigger forever. Division makes new cells; it doesn't make one cell huge. Evidence check: Something that raises the risk of cancer. It damages DNA."});
  for(const href of ["../computer-class/#science-cells-specialization","../science/#cells/specialized"]) if(!resources.has(href)) resources.set(href, {"recall":"What does differentiation mean? Options: Cells dying / Cells becoming specialized / Cells dividing","caption":"From Specialized Cells and Stem Cells","evidence":["In a multicellular body, cells specialize for different jobs. Stem cells are the ones that haven't specialized yet.","Cell differentiation is how cells become specialized. Muscle cells move the body; skin cells protect it; nerve cells send electrical signals; red blood cells carry oxygen; white blood cells fight infection."],"interpret":"Which kind of stem cell can become ANY type of cell? Options: Embryonic / Tissue-specific","answer":"Recall: Cells becoming specialized. Cells take on specific jobs. Evidence check: Embryonic. Tissue-specific stem cells are limited."});
  for(const href of ["../computer-class/#science-cells-organization","../science/#cells/levels"]) if(!resources.has(href)) resources.set(href, {"recall":"Put these in order, smallest first: Options: Organ, tissue, cell / Cell, tissue, organ / Tissue, cell, organ","caption":"From Levels of Organization","evidence":["Living things are organized in levels, from cells to tissues to organs to organ systems to a whole organism.","Cell: the smallest unit that can perform the functions of life."],"interpret":"What is homeostasis? Options: Keeping conditions inside the body stable / Growing taller / Fighting infection","answer":"Recall: Cell, tissue, organ. Cells make tissues; tissues make organs. Evidence check: Keeping conditions inside the body stable. Like holding your temperature steady."});
  for(const href of ["../computer-class/#science-cells-exercise","../science/#cells/circulatory"]) if(!resources.has(href)) resources.set(href, {"recall":"Use the graph. About how long after stopping does the heart rate get back near resting? Options: 1 minute / About 5–6 minutes / It never does","caption":"From The Circulatory System","evidence":["The heart pumps blood through arteries, capillaries and veins to deliver oxygen and nutrients and carry away wastes.","The heart has four muscular chambers. The sinoatrial node (pacemaker) sends the electrical signal for each beat."],"interpret":"Which vessel carries blood from the heart to the body? Options: Aorta / Vena cava / Pulmonary vein","answer":"Recall: About 5–6 minutes. It stops at minute 8 and is back near 73 by about minute 13–14. Evidence check: Aorta. It's the main artery."});
  for(const href of ["../computer-class/#science-cells-homeostasis","../science/#cells/systems"]) if(!resources.has(href)) resources.set(href, {"recall":"Where does most absorption of food happen? Options: Stomach / Small intestine / Large intestine","caption":"From Systems of the Human Body","evidence":["Each body system has a job, and the major organs in it carry that job out.","Digestive system breaks food into nutrients to absorb. Mouth, esophagus, stomach (breaks food down with acid and muscle), liver (bile), small intestine (most absorption), large intestine (some absorption, passes solid waste)."],"interpret":"What's the largest organ in the body? Options: Liver / Skin / Brain","answer":"Recall: Small intestine. The small intestine is long and thin for absorbing. Evidence check: Skin. Skin, part of the integumentary system."});
  for(const href of ["../computer-class/#science-cells-digestion","../science/#cells/systems"]) if(!resources.has(href)) resources.set(href, {"recall":"Where does most absorption of food happen? Options: Stomach / Small intestine / Large intestine","caption":"From Systems of the Human Body","evidence":["Each body system has a job, and the major organs in it carry that job out.","Digestive system breaks food into nutrients to absorb. Mouth, esophagus, stomach (breaks food down with acid and muscle), liver (bile), small intestine (most absorption), large intestine (some absorption, passes solid waste)."],"interpret":"What's the largest organ in the body? Options: Liver / Skin / Brain","answer":"Recall: Small intestine. The small intestine is long and thin for absorbing. Evidence check: Skin. Skin, part of the integumentary system."});

  for(const href of ["../computer-class/#social-modern-l1-inquiry","../social-studies/#modern-world-l1"]) resources.set(href, {"recall":"Which claim is supported? Options: Global trade began in 1492. / Many societies had their own trade and knowledge networks before European expansion. / Only European societies had complex governments.","caption":"A Connected World, c. 1400–1850","evidence":["The world was already connected before European overseas expansion; different societies changed in overlapping ways.","Ming China sponsored seven major voyages led by Zheng He between 1405 and 1433, linking ports across the Indian Ocean."],"interpret":"Why compare events across regions? Options: To rank cultures from best to worst. / To assume everyone changed together. / To recognize overlapping histories and different experiences.","answer":"Recall: Many societies had their own trade and knowledge networks before European expansion.. Existing networks linked African and Asian societies, and complex societies also existed in the Americas and Australasia. Evidence: To recognize overlapping histories and different experiences.. A comparative chronology avoids treating a single region's timeline as universal."});
  for(const href of ["../computer-class/#social-modern-l2-inquiry","../social-studies/#modern-world-l2"]) resources.set(href, {"recall":"What characterized Renaissance humanism? Options: Study of classical texts and human affairs / Rejection of every religious belief / An end to all educational inequality","caption":"Renaissance Ideas and Humanism","evidence":["Renaissance thinkers studied classical texts, human experience and the natural world while working within existing religious and political traditions.","Between the fourteenth and sixteenth centuries, Italian cities such as Florence supported artists, scholars and merchants through patronage."],"interpret":"Why did patronage matter? Options: It made every person wealthy. / It provided resources for some scholars and artists. / It eliminated political influence.","answer":"Recall: Study of classical texts and human affairs. Humanists studied texts, language, history and ethics, often alongside religious commitments. Evidence: It provided resources for some scholars and artists.. Patrons supplied resources but could also influence commissioned work."});
  for(const href of ["../computer-class/#social-modern-l3-inquiry","../social-studies/#modern-world-l3"]) resources.set(href, {"recall":"What does linear perspective create? Options: An illusion of depth on a flat surface / A historical date / A new language","caption":"Art, Architecture and Observation","evidence":["Renaissance artists and architects used techniques such as linear perspective, classical forms and close observation to produce new representations.","Linear perspective uses converging lines to create an illusion of depth on a flat surface."],"interpret":"What can a commissioned artwork suggest? Options: Every viewer's private thoughts / The interests of its patron and the artist's choices / The exact income of every worker","answer":"Recall: An illusion of depth on a flat surface. Converging lines can represent depth. Evidence: The interests of its patron and the artist's choices. Art provides evidence of choices and contexts but cannot establish every experience."});
  for(const href of ["../computer-class/#social-modern-l4-inquiry","../social-studies/#modern-world-l4","../social-studies/modern-world-lab.html#print"]) resources.set(href, {"recall":"Why did reusable type matter? Options: Pages could be reproduced without rewriting each copy. / Every book became free. / Printing began nowhere else before Gutenberg.","caption":"Printing and the Movement of Ideas","evidence":["Printing reduced the effort of reproducing texts and changed who could circulate ideas, although access remained unequal.","Woodblock printing and movable type developed in East Asia centuries before Gutenberg's fifteenth-century European press."],"interpret":"What did printing not guarantee? Options: More opportunities for circulation / Accurate information or universal literacy / Multiple copies of a text","answer":"Recall: Pages could be reproduced without rewriting each copy.. Type could be rearranged and reused for multiple copies. Evidence: Accurate information or universal literacy. Access and reliability remained dependent on many factors."});
  for(const href of ["../computer-class/#social-modern-l5-inquiry","../social-studies/#modern-world-l5"]) resources.set(href, {"recall":"Which factor helped reform ideas circulate? Options: Printing / The disappearance of all rulers / Universal agreement","caption":"The Protestant Reformation","evidence":["Religious debate, printing and political interests changed Christian institutions and relations between religious and state authority.","In 1517 Martin Luther circulated objections to indulgence practices, developing arguments about faith, scripture and church authority."],"interpret":"Why did authority shift differently across regions? Options: Every ruler followed identical beliefs. / Local rulers, institutions and religious movements made different choices. / Religious disputes never affected government.","answer":"Recall: Printing. Printed texts spread arguments to wider audiences. Evidence: Local rulers, institutions and religious movements made different choices.. Political and religious circumstances varied."});
  for(const href of ["../computer-class/#social-modern-l6-inquiry","../social-studies/#modern-world-l6","../social-studies/modern-world-lab.html#voyages"]) resources.set(href, {"recall":"Who completed the first circumnavigation expedition? Options: Columbus / Elcano and surviving members of Magellan's expedition / Cook","caption":"Ocean Voyages and Their Motives","evidence":["European overseas voyages sought trade, power and religious goals using navigational knowledge developed across societies.","Portuguese sailors explored Atlantic and African routes; Vasco da Gama reached Calicut in India in 1498 by sailing around southern Africa."],"interpret":"Why is 'discovered an empty world' inaccurate? Options: European sailors never travelled. / No maps were made. / Indigenous peoples already inhabited the lands reached.","answer":"Recall: Elcano and surviving members of Magellan's expedition. Magellan died before the expedition returned; Elcano led the return. Evidence: Indigenous peoples already inhabited the lands reached.. Voyages connected existing societies and often led to colonization."});
  for(const href of ["../computer-class/#social-modern-l7-inquiry","../social-studies/#modern-world-l7"]) resources.set(href, {"recall":"What does the term Columbian Exchange describe? Options: Only trade in gold / Movement of organisms and goods between hemispheres / An agreement granting equal rights to everyone","caption":"Encounters, Colonization and Exchange","evidence":["Overseas connections moved crops, ideas and people, but colonization created unequal and often coercive relationships.","After 1492, plants, animals and pathogens moved between the Americas and Afro-Eurasia. Maize and potatoes spread widely; horses and other animals reached the Americas."],"interpret":"Why is a two-way map not proof of equal benefit? Options: All exchange is necessarily equal. / No people made choices. / Power, disease and coercion shaped consequences differently.","answer":"Recall: Movement of organisms and goods between hemispheres. The exchange included crops, animals and pathogens. Evidence: Power, disease and coercion shaped consequences differently.. The movement of goods does not show who benefited or bore costs."});
  for(const href of ["../computer-class/#social-modern-l8-inquiry","../social-studies/#modern-world-l8"]) resources.set(href, {"recall":"What distinguishes forced transport from migration by choice? Options: The distance travelled alone / Absence of consent and freedom / The type of ship","caption":"Atlantic Slavery and Resistance","evidence":["The Atlantic slave trade and plantation systems enriched some institutions through the coerced labour and displacement of enslaved people, who resisted in many ways.","European demand for plantation products contributed to a vast forced movement of African people across the Atlantic. African societies were affected in varied ways; some rulers and traders participated while other communities resisted."],"interpret":"What does Haiti's independence illustrate? Options: Enslaved people had no agency. / Slavery ended everywhere in 1804. / Resistance and revolution could overturn colonial rule.","answer":"Recall: Absence of consent and freedom. Enslaved people were transported under coercion. Evidence: Resistance and revolution could overturn colonial rule.. The Haitian Revolution was a major challenge to slavery and colonial power."});
  for(const href of ["../computer-class/#social-modern-l9-inquiry","../social-studies/#modern-world-l9"]) resources.set(href, {"recall":"What did Galileo's observations of Jupiter's moons show? Options: All objects must orbit Earth. / Some objects orbit a planet other than Earth. / Telescopes prove every scientific claim.","caption":"Science, Evidence and Technology","evidence":["New instruments, mathematics and methods changed explanations of nature and practical technology; ideas developed through debate rather than a single sudden revolution.","Copernicus published a Sun-centred planetary model in 1543. Later observations and calculations helped challenge older models."],"interpret":"Why did printed scientific work matter? Options: It made evidence unnecessary. / It prevented disagreement. / It allowed others to compare claims and observations.","answer":"Recall: Some objects orbit a planet other than Earth.. The moons orbit Jupiter, challenging the idea that all celestial objects orbit Earth. Evidence: It allowed others to compare claims and observations.. Circulation helped scholars evaluate and extend ideas."});
  for(const href of ["../computer-class/#social-modern-l10-inquiry","../social-studies/#modern-world-l10","../social-studies/modern-world-lab.html#law"]) resources.set(href, {"recall":"What is rule of law? Options: A ruler can ignore any law. / Public authorities and individuals are subject to law. / Every law must be approved by a monarch alone.","caption":"Rule of Law and Representative Government","evidence":["Rule of law limits arbitrary power; representative institutions developed unevenly and did not initially grant equal political rights.","Absolute monarchy describes a system in which a monarch claims extensive governing authority; actual power still depended on institutions, resources and cooperation."],"interpret":"What did the English Bill of Rights of 1689 not establish? Options: Limits on some royal actions / A stronger parliamentary role / Equal voting rights for everyone","answer":"Recall: Public authorities and individuals are subject to law.. Law constrains public authority rather than placing rulers above it. Evidence: Equal voting rights for everyone. The settlement left major political exclusions in place."});
  for(const href of ["../computer-class/#social-modern-l11-inquiry","../social-studies/#modern-world-l11"]) resources.set(href, {"recall":"Which comparison is most useful? Options: Rights statements prove equality existed for everyone. / Compare stated rights with who could actually exercise them. / All revolutions produced identical governments.","caption":"Revolution and Rights","evidence":["Revolutions challenged established authority and articulated rights, yet the gap between proclaimed principles and lived equality remained.","Enlightenment writers debated reason, religious toleration, political consent and the division of power. Ideas differed and were often applied selectively."],"interpret":"Which revolution led to Haitian independence? Options: The English Civil War / The Protestant Reformation / The Haitian Revolution","answer":"Recall: Compare stated rights with who could actually exercise them.. The gap between principles and practice reveals historical tensions. Evidence: The Haitian Revolution. Haiti declared independence in 1804 after a struggle against colonial rule and slavery."});
  for(const href of ["../computer-class/#social-modern-l12-inquiry","../social-studies/#modern-world-l12","../social-studies/modern-world-lab.html#industry"]) resources.set(href, {"recall":"What was one effect of industrialization? Options: Work increasingly moved into mechanized factories. / All working hours immediately became shorter. / Cities stopped growing.","caption":"The Industrial Revolution","evidence":["Mechanized production and new energy systems transformed work, settlement and the environment, producing benefits and serious costs.","Industrialization began in Britain in the eighteenth century and spread unevenly. Access to coal, capital, markets, labour and technological innovations contributed."],"interpret":"Why should output not be the only measure of progress? Options: Output tells us every worker's experience. / Living conditions, safety, wages and environmental costs also matter. / Technology has no benefits.","answer":"Recall: Work increasingly moved into mechanized factories.. Factory production and urban growth were major changes. Evidence: Living conditions, safety, wages and environmental costs also matter.. Social and environmental outcomes can differ from productivity."});
  for(const href of ["../computer-class/#social-modern-l13-inquiry","../social-studies/#modern-world-l13"]) resources.set(href, {"recall":"Which is the strongest legacy claim? Options: All modern institutions are unchanged from 1500. / The period mattered only in Europe. / Later societies adapted ideas and technologies in different ways.","caption":"Legacies: How the Modern World Was Shaped","evidence":["The period's legacies include knowledge, institutions and technologies as well as continuing inequalities and contested histories.","Modern publishing, scientific inquiry and industry have connections to older technologies and institutions, but have continued to change."],"interpret":"What should an evidence-based exhibition include? Options: Only achievements of powerful rulers / Benefits, costs, multiple perspectives and specific evidence / Claims without sources","answer":"Recall: Later societies adapted ideas and technologies in different ways.. Legacies involve continuity and change. Evidence: Benefits, costs, multiple perspectives and specific evidence. Balanced interpretation uses evidence and recognizes different experiences."});

  for(const href of ["../computer-class/#social-early-humans-l1-inquiry","../social-studies/#early-humans-l1"]) if(!resources.has(href)) resources.set(href, {"recall":"What can painted bowls found near a hearth directly establish? Options: Pottery was present / The spiral means the sun / A king made the bowls","caption":"The archaeological evidence desk","evidence":["Historians separate observations from inferences and explain how strongly the evidence supports a claim.","An artifact is an object people made or used in the past. It can provide evidence, but rarely tells a complete story on its own."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Pottery was present. The objects show pottery, not a precise meaning or ruler. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-early-humans-l2-inquiry","../social-studies/#early-humans-l2"]) if(!resources.has(href)) resources.set(href, {"recall":"Canals, officials, market trade and specialized workers suggest what? Options: Organized social complexity / Everyone has identical jobs / No government exists","caption":"What makes a civilization?","evidence":["Use G.R.A.P.E.S. and specific evidence to compare a society with a more complex civilization.","G.R.A.P.E.S. stands for Geography, Religion, Achievements, Politics, Economy and Social Structure."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Organized social complexity. These indicate developed geography, politics and economy. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-early-humans-l3-inquiry","../social-studies/#early-humans-l3"]) if(!resources.has(href)) resources.set(href, {"recall":"Why is a single 'best' campsite difficult to identify? Options: Each location has advantages and risks / Hunter-gatherers had no knowledge of land / Water access never matters","caption":"Seasonal survival decisions","evidence":["Hunter-gatherer life required skilled decisions about land, food, movement, cooperation and risk.","Hunter-gatherer communities obtained food through gathering, fishing and hunting. Skills and knowledge varied with environment and culture."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Each location has advantages and risks. Every site offers different resources, protection and risks. A good decision weighs the context. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-mesopotamia-l0-inquiry","../social-studies/#mesopotamia-l0"]) if(!resources.has(href)) resources.set(href, {"recall":"Which happened first? Options: 1750 BCE / 3300 BCE","caption":"Build a BCE chronology","evidence":["Historians count years from a starting point. BCE years count down toward year 1, so the bigger the BCE number, the longer ago it was.","BCE means Before Common Era (the same years as BC). CE means Common Era (the same years as AD)."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: 3300 BCE. Bigger BCE number means further back in time. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-mesopotamia-l3-inquiry","../social-studies/#mesopotamia-l3"]) if(!resources.has(href)) resources.set(href, {"recall":"Which god did the city of Ur belong to? Options: Enlil / Nanna, the moon god / Shamash","caption":"Temple, palace and the record","evidence":["In Sumer, religious power and political power were tied together. The temple could rival the palace.","Enheduanna, daughter of Sargon, was high priestess of the moon god Nanna at Ur around 2300 BCE. She is often called the world's first named author."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Nanna, the moon god. Enheduanna was Nanna's high priestess at Ur. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-mesopotamia-l4a-inquiry","../social-studies/#mesopotamia-l4a"]) if(!resources.has(href)) resources.set(href, {"recall":"What was Sargon's job before he became king, according to the King List? Options: Gardener for Ishtar / Cupbearer to the king of Kish / Scribe at Ur","caption":"Sargon: legend versus record","evidence":["Sargon built the first empire by conquering the Sumerian city-states. The legend about him and the plainer record tell different stories.","The legend: Sargon's mother set him adrift in a reed basket on the river. A man named Akki found him and raised him as a gardener, and the goddess Ishtar made him king. Assyrian scribes copied this in the 600s BCE, over 1,500 years after Sargon."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Cupbearer to the king of Kish. He served King Ur-Zababa of Kish. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-mesopotamia-l6-inquiry","../social-studies/#mesopotamia-l6"]) if(!resources.has(href)) resources.set(href, {"recall":"How long could debt slavery last under Hammurabi's Law 117? Options: Forever / 3 years / 10 years","caption":"A city of unequal opportunities","evidence":["Civilization created enormous wealth, but it did not share it equally.","Kubaba ran a tavern and, according to the King List, became lugal of Kish. She is the only woman on the list who ruled in her own right."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: 3 years. After three years, freedom was required. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-mesopotamia-l6b-inquiry","../social-studies/#mesopotamia-l6b"]) if(!resources.has(href)) resources.set(href, {"recall":"Why did the fire at Nineveh help the tablets survive? Options: It baked the clay hard / It melted them together / It hid them in ash","caption":"Reading Gilgamesh as evidence","evidence":["The Epic of Gilgamesh isn't a true record of events, but it is good evidence of what Mesopotamians believed, feared and valued.","In 1872, George Smith, a former banknote engraver who taught himself cuneiform, read a broken flood tablet at the British Museum. It came from King Ashurbanipal's library at Nineveh."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: It baked the clay hard. Fired clay lasts much longer than dried clay. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-mesopotamia-l7-inquiry","../social-studies/#mesopotamia-l7"]) if(!resources.has(href)) resources.set(href, {"recall":"Which came first? Options: Sargon's empire / Hammurabi's Code","caption":"Mesopotamia evidence review","evidence":["Mesopotamia's biggest idea that runs through every lesson: always ask who wrote a source, when, and why.","Order of big events: clay tokens (c. 8500 BCE), Eridu shrine (c. 5400), writing at Uruk (c. 3300), Uruk's peak (c. 3100), Kubaba in Kish (c. 2500–2400), Sargon's empire (c. 2334), Enheduanna at Ur (c. 2300), Akkad collapses (c. 2154), Hammurabi's Code and the Ea-nasir complaint (c. 1750)."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Sargon's empire. Sargon c. 2334 BCE, Hammurabi c. 1750 BCE. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l2-inquiry","../social-studies/#egypt-l2"]) if(!resources.has(href)) resources.set(href, {"recall":"What does the Narmer Palette show on its two sides? Options: Narmer wearing the crowns of Upper and Lower Egypt / Narmer building the first pyramid / A treaty between Egypt and Nubia","caption":"Two crowns, one kingdom?","evidence":["Around 3100 BCE, Upper and Lower Egypt became one kingdom, and the idea of a god-king helped it hold together, fall apart and come back together for 3,000 years.","The Narmer Palette (c. 3100 BCE) shows a king wearing the White Crown of Upper Egypt on one side and the Red Crown of Lower Egypt on the other."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Narmer wearing the crowns of Upper and Lower Egypt. One side shows the White Crown of Upper Egypt, the other the Red Crown of Lower Egypt. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l4-inquiry","../social-studies/#egypt-l4"]) if(!resources.has(href)) resources.set(href, {"recall":"Why did Egyptians preserve the body? Options: So the ka and ba had a body to return to / To keep it for science / Because the law required it","caption":"Beliefs and burial evidence","evidence":["For Egyptians, the afterlife was something you prepared for, paid for and had to pass, and over time more people could try.","Egyptians named over 1,400 gods. Animal heads were symbols of a god's qualities, not literal half-animal bodies."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: So the ka and ba had a body to return to. Without the body there was nowhere for the ka and ba to return, which meant a second, permanent death. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l5-inquiry","../social-studies/#egypt-l5"]) if(!resources.has(href)) resources.set(href, {"recall":"What was an Egyptian temple mainly for? Options: Housing and caring for a god / Large crowds praying together / Training scribes","caption":"Walk through a temple","evidence":["Egyptian temples and art had jobs to do: keep the gods fed, keep the dead alive and keep the world in order.","A temple was the house of a god who lived in a statue, not a place for crowds to worship. Priests were the god's household staff."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Housing and caring for a god. The word for temple meant 'mansion of the god.' Ordinary people were kept out of the inner rooms. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l6-inquiry","../social-studies/#egypt-l6"]) if(!resources.has(href)) resources.set(href, {"recall":"What did a cartouche tell a reader? Options: The word is a royal name / Read this line backwards / This is a prayer","caption":"The scribe's evidence","evidence":["In Egypt, writing was power. The few who could read and write kept the records, collected the taxes and told the official story.","Egyptians used three scripts: hieroglyphic (careful signs for temples and tombs), hieratic (fast, for everyday business) and later demotic."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: The word is a royal name. An oval around signs marked a king's or queen's name. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l7-inquiry","../social-studies/#egypt-l7"]) if(!resources.has(href)) resources.set(href, {"recall":"Who made up the largest group in Egyptian society? Options: Farmers / Scribes / Priests","caption":"Whose Egypt is recorded?","evidence":["Egypt's wealth was built on farmers' work, but most of the benefits went to the people at the top.","Egypt's social pyramid: pharaoh; vizier, nobles and high priests; scribes and officials; craftspeople; farmers (the great majority); servants and enslaved people."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Farmers. Farmers were the great majority, and their harvests fed everyone above them. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l8-inquiry","../social-studies/#egypt-l8"]) if(!resources.has(href)) resources.set(href, {"recall":"Why did Hatshepsut bring back live incense trees from Punt? Options: To grow incense in Egypt instead of buying it / As gifts for Nubia / To build ships","caption":"The royal trade network","evidence":["Egypt was protected by its geography but never cut off. It traded for what it lacked, borrowed what worked and passed its own ideas on.","Egypt had grain, linen, papyrus, gold and stone. It needed timber (cedar), tin, silver, incense and lapis lazuli."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: To grow incense in Egypt instead of buying it. Egypt wanted its own supply of incense, which temples used constantly. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l10-inquiry","../social-studies/#egypt-l10"]) if(!resources.has(href)) resources.set(href, {"recall":"Why did Hatshepsut wear a false beard in her statues? Options: To show she held the full office of pharaoh / To disguise herself / Because of a law","caption":"Pharaoh report: evidence before judgement","evidence":["One ruler could change a lot, but not everything, and what we know about each depends on who controlled the record afterward.","A pharaoh's job: keep order (ma'at), defend Egypt, build temples and see that people were fed."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: To show she held the full office of pharaoh. Everyone knew who she was. The beard was part of the traditional image of a king. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l11-inquiry","../social-studies/#egypt-l11"]) if(!resources.has(href)) resources.set(href, {"recall":"Why do historians call the win over the Sea Peoples 'the beginning of the end'? Options: The cost drained Egypt and its trade partners collapsed / Egypt lost the war / The pharaoh died in battle","caption":"Decline, adaptation and continuity","evidence":["Egypt lost its wealth, then its unity, then its independence over a thousand years, but its culture outlasted every conqueror.","Ramesses III beat the Sea Peoples around 1177 BCE, but war drained the treasury and trade partners collapsed."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: The cost drained Egypt and its trade partners collapsed. Winning was expensive. Empty granaries and late wages followed. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l12-inquiry","../social-studies/#egypt-l12"]) if(!resources.has(href)) resources.set(href, {"recall":"Why was the Rosetta Stone the key to reading hieroglyphs? Options: It had the same text in Greek, which scholars could read / It had a dictionary / It was carved by Champollion","caption":"The Rosetta Stone evidence problem","evidence":["What we know about the past depends on what we can read and what survives, and that changes.","For 1,400 years nobody could read hieroglyphs. Scholars wrongly thought each sign was a mystical symbol."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: It had the same text in Greek, which scholars could read. Knowing the Greek let scholars match names like Ptolemy to the hieroglyphs. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-egypt-l13-inquiry","../social-studies/#egypt-l13"]) if(!resources.has(href)) resources.set(href, {"recall":"Where did the stories that slaves built the pyramids come from? Options: Herodotus, writing 2,000 years later / Egyptian workers' records / The Rosetta Stone","caption":"Egypt myth versus evidence","evidence":["Egypt's story is about one river, a god-king, an afterlife you had to earn, writing as power, and neighbours who shaped it, and about asking whose record you are reading.","Myth: slaves built the pyramids. Fact: organized, fed and housed Egyptian crews did."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Herodotus, writing 2,000 years later. He visited long after the fact and described huge gangs forced to work. Later retellings turned them into slaves. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-greece-l2-inquiry","../social-studies/#greece-l2"]) if(!resources.has(href)) resources.set(href, {"recall":"What does finding several city layers at Troy show? Options: A real settlement stood there at different periods / A wooden horse certainly existed / All of Homer's stories are literal records","caption":"The Troy case file","evidence":["Archaeology can show that places existed without proving every event in a later legend happened.","Minoan palace cultures flourished on Crete. Knossos had complex buildings and an undeciphered script called Linear A."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: A real settlement stood there at different periods. Archaeological evidence proves occupation, not each legendary detail. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-greece-l3-inquiry","../social-studies/#greece-l3"]) if(!resources.has(href)) resources.set(href, {"recall":"The ancient Olympic Games were originally held in honour of… Options: Zeus / Julius Caesar / Alexander","caption":"Myth, sanctuary and shared culture","evidence":["Greek religious stories helped people interpret nature, reflect on behaviour and form shared communities.","Many Greeks honoured multiple gods through offerings, festivals, sanctuaries and local traditions."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Zeus. They were part of a religious festival for Zeus at Olympia. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-greece-l4-inquiry","../social-studies/#greece-l4"]) if(!resources.has(href)) resources.set(href, {"recall":"Who farmed much of the land supporting Spartan citizen soldiers? Options: Helots / Only Athenian citizens / The kings personally","caption":"Sparta's unequal society","evidence":["Sparta's military society relied on training, a minority of full citizens and the compelled work of conquered helots.","Sparta held lands in Laconia and conquered Messenia, whose inhabitants supplied much of the agricultural labour."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Helots. Helots were compelled to provide much of the farm labour. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-greece-l7-inquiry","../social-studies/#greece-l7"]) if(!resources.has(href)) resources.set(href, {"recall":"What was an important Athenian naval resource in 480 BCE? Options: Triremes rowed by citizens / Steam-powered battleships / A large elephant corps","caption":"Persian Wars: geography and evidence","evidence":["Cooperation, tactics, geography and decisions helped some Greek poleis resist the much larger Persian Empire.","Greek cities in Ionia lived under Persian rule; revolt and Athenian intervention increased conflict with the empire."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Triremes rowed by citizens. Athens invested in a trireme fleet. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-greece-l9-inquiry","../social-studies/#greece-l9"]) if(!resources.has(href)) resources.set(href, {"recall":"How did Socrates commonly teach? Options: By questioning and challenging definitions / By writing the Iliad / By refusing to talk to anyone","caption":"Questioning a claim","evidence":["Some Greek thinkers used observation, argument and questions to examine nature, civic life and established beliefs.","Thinkers including Hippocrates and Democritus sought natural explanations, while historians compared claims about human events."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: By questioning and challenging definitions. He used probing questions rather than lecturing from a textbook. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-greece-l10-inquiry","../social-studies/#greece-l10"]) if(!resources.has(href)) resources.set(href, {"recall":"Which source can reveal something about women who did not write political speeches? Options: A gravestone or decorated vessel / Only an Assembly speech / Nothing can ever help","caption":"Recovering missing perspectives","evidence":["Athens' achievements were not shared equally; examining sources from excluded groups produces a fuller history.","Most political speeches and surviving histories came from literate male citizens, which limits whose perspectives are directly heard."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: A gravestone or decorated vessel. Material remains can offer evidence of social roles, while still requiring care. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-greece-l11-inquiry","../social-studies/#greece-l11"]) if(!resources.has(href)) resources.set(href, {"recall":"Which strength was associated with Athens? Options: Its naval fleet / An unbeatable inland cavalry army / No need for food imports","caption":"A war with multiple causes","evidence":["Competition between Athens and Sparta led to a prolonged war that harmed both alliances and weakened many Greek cities.","Thucydides argued that Athens' growing power and Sparta's fear helped cause the war; his explanation remains open to interpretation."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Its naval fleet. Athens depended heavily on naval power and trade routes. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-greece-l12-inquiry","../social-studies/#greece-l12"]) if(!resources.has(href)) resources.set(href, {"recall":"Where did Alexander die in 323 BCE? Options: Babylon / Sparta / Rome","caption":"Alexander: contested legacy","evidence":["Alexander's conquests connected earlier civilizations, but his achievements and destruction invite competing judgements.","Philip II of Macedon defeated a Greek alliance at Chaeronea in 338 BCE and strengthened control over many poleis."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Babylon. Alexander died in Babylon. Interpretive responses should use a specific detail and distinguish evidence from inference."});
  for(const href of ["../computer-class/#social-greece-l13-inquiry","../social-studies/#greece-l13"]) if(!resources.has(href)) resources.set(href, {"recall":"Which is an example of using history responsibly? Options: Comparing evidence and acknowledging uncertainty / Repeating a legend as a proven fact / Ignoring people who could not vote","caption":"Greek history evidence circuit","evidence":["Greek history involves geography, civic difference, debate, inequality, war and cultural exchange—each with evidence and limits.","Geography helped shape independent city-states, maritime trade and Mediterranean colonies."],"interpret":"Explain how this evidence supports a historical claim. Identify one limitation.","answer":"Recall: Comparing evidence and acknowledging uncertainty. Historical inquiry distinguishes facts, interpretations and missing voices. Interpretive responses should use a specific detail and distinguish evidence from inference."});

  for(const href of ["../computer-class/#social-civilization-council","../social-studies/civilization-council.html#mesopotamia","../social-studies/civilization-council.html#egypt","../social-studies/civilization-council.html#greece"]) resources.set(href,{"recall":"What is an opportunity cost?","caption":"Civilization Council · fictional model","evidence":["Eight labour points available","Water works can improve future food production","Trade can bring food and materials","Shared needs support the access index"],"interpret":"If two points are moved from farming to water works, what trade-off should be considered?","answer":"The council may sacrifice current farm production to improve water infrastructure and future output. The result depends on the region and event. Model points are invented, not historical measurements."});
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
