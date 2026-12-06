/* Production assignments use the same response, export and review paths as the investigation workbooks. */
(function (g) {
  "use strict";
  const activities = g.ComputerClassData.activities;
  const writing = (id, prompt, minWords, placeholder) => ({ id, type: "text", prompt, minWords, placeholder });
  const selection = (id, prompt, options, correct, why) => ({ id, type: "choice", prompt, options, correct, why });
  const amount = (id, prompt, answer, why) => ({ id, type: "number", prompt, answer, tolerance: 0.005, unit: "$", why });
  const story = activities.find(activity => activity.id === "ela-slides");
  const caseFile = activities.find(activity => activity.id === "thinking-case");

  activities.push({
    id: "science-recovery-broadcast", subject: "sci", subjectName: "Science", grade: "Grade 8",
    title: "Call the recovery replay", time: "25–35 min", focus: "Cells & Systems · Science communication",
    summary: "Write a two-voice sports replay that explains what a graph can show and what happens inside a recovering player.",
    lesson: "../science/#cells/systems", lessonText: "Review systems of the human body",
    reading: [
      "The replay begins when the volleyball rally ends. The model player has a resting heart rate of 76 beats/min and breathing rate of 15 breaths/min. At the whistle the rates are 150 and 36. Two minutes later they are 110 and 25.",
      "One announcer can see the measurements. The other can pause the replay to explain an invisible process. Blood carries oxygen from the lungs to working muscle cells. Carbon dioxide from the cells travels in blood to the lungs and leaves in exhaled air."
    ],
    sections: [
      { title: "Choose the replay evidence", intro: "Use the two-minute reading. Keep each rate with its own unit.",
        source: { href: "../science/rally-investigation.html", title: "Inspect the recovery graphs and gas pathways" },
        questions: [selection("broadcast-reading", "Which line could the announcer support at minute two?", ["Both rates have returned to rest.", "Both rates have fallen since the whistle and remain above rest.", "Breathing has recovered because 25 is smaller than 76."], 1, "Compare each measurement with its own resting and whistle values.")] },
      { title: "Write for two voices", intro: "Use speaker names and line breaks. Read the finished script aloud to check the timing.",
        questions: [
          writing("broadcast-script", "Write a 45–60 second replay. Give the commentator a comparison with units and the analyst a gas journey that names the crossing at a lung and at a muscle.", 55, "COMMENTATOR — …\nANALYST — …"),
          writing("broadcast-cut", "A producer suggests the line “The heart makes extra oxygen.” Write the replacement line you would actually air.", 10, "The heart…")
        ] }
    ]
  }, {
    id: "social-ballot-exhibit", subject: "ss", subjectName: "Social Studies", grade: "Grade 8",
    title: "Curate the ballots from the well", time: "30–40 min", focus: "Ancient Greece · Museum interpretation",
    summary: "Turn pottery evidence into a museum label, then answer a visitor who thinks the case is solved.",
    lesson: "../social-studies/greek-inquiry-lab.html#ostracism", lessonText: "Open Mystery in the Well",
    reading: [
      "The class excavation account describes 190 pottery ballots naming Themistocles, found together in a well. Researchers identified about 14 different hands in the writing. The pieces appeared unused.",
      "Your display case has space for a short title and one label. A visitor should leave knowing what was found, why the handwriting matters and which historical question is still open."
    ],
    sections: [
      { title: "Inspect the catalogue entry", intro: "Decide which wording you would allow on a museum label.",
        questions: [selection("ballots-claim", "Which caption stays closest to what the handwriting can establish?", ["Fourteen organizers bought the election.", "Only fourteen people supported exile.", "A small number of writers prepared many pieces."], 2, "Handwriting groups indicate writers. A count of hands cannot identify voters, motives or organizers.")] },
      { title: "Write for the display case", intro: "Pitch the label to a twelve-year-old seeing these objects for the first time.",
        questions: [
          writing("ballots-label", "Give your exhibit a title and a 45–65 word label. Work both numbers into an explanation of why the find is puzzling. Mark one interpretation as a possibility.", 45, "Exhibit title\nDisplay label"),
          writing("ballots-visitor", "A visitor asks, “Does this prove the vote was rigged?” Answer them directly, offer a second possible explanation and identify evidence that could help distinguish the two.", 25, "Visitor response…")
        ] }
    ]
  }, {
    id: "math-store-sheet", subject: "math", subjectName: "Math 7", grade: "Grade 7",
    title: "Repair the school-store spreadsheet", time: "25–35 min", focus: "Percent · Spreadsheet formulas",
    summary: "Debug a receipt formula, test it with a changed discount and send the store a short repair note.",
    lesson: "../math/#fdp/l16", lessonText: "Review discounts and percents",
    reading: [
      "Open the starter CSV in a spreadsheet or copy these cells into a blank sheet. Row 1 headings: Item | Price | Discount | Practice tax | Total. Row 2: Binder | 40 | 25% | 10% | =B2*(1-C2)+B2*D2. The 10% tax is a practice rate. Apply it after the discount.",
      "The sheet currently returns $34.00. The customer is charged the sale price plus tax on the sale price. Test a repair in E2. If you are working only in this workbook, record the formula and calculate each test result here."
    ],
    sections: [
      { title: "Trace the faulty receipt", intro: "Compare the base used for the discount with the base used for tax.",
        source: { href: "store-repair.csv", title: "Open the starter spreadsheet (CSV)" },
        questions: [amount("sheet-overcharge", "How many dollars too much does the faulty sheet charge for this binder?", 1, "The sale price is $30. Tax on $30 is $3. The faulty total is $34.")] },
      { title: "Repair and test", intro: "Make one repair that also works when the price, discount or practice tax changes.",
        questions: [
          writing("sheet-formula", "Enter your corrected E2 formula using cell references. Explain which part finds the sale price and how your formula uses it.", 12, "=…\nThe formula works because…"),
          amount("sheet-retest", "Change only C2 to 50%. What total does the repaired sheet give?", 22, "Half of $40 is $20. Ten percent of $20 adds $2."),
          writing("sheet-ticket", "Write a repair note for the store. Report the old and corrected totals for the original binder, then give one more test of your own with its expected total.", 20, "Problem…\nRepair…\nExtra test…")
        ] }
    ]
  }, {
    id: "ela-projector-scene", subject: "ela", subjectName: "English Language Arts", grade: "Grade 8",
    title: "Storyboard the silent moment", time: "30–40 min", focus: "Short stories · Visual storytelling",
    summary: "Adapt the turning point of After the Bell into a four-panel shooting plan with no narrator.",
    lesson: story.lesson, lessonText: story.lessonText, reading: story.reading,
    sections: [
      { title: "Find the moment worth filming", intro: "Your scene begins as Sam blames Nia and ends when the group begins repairing the slide.",
        questions: [selection("scene-turn", "Which action changes what the group can do about the missing credits?", ["Eva admits she deleted the slide.", "The projector hums.", "Sam opens the slideshow."], 0, "Once Eva speaks, the group knows what happened and can start the repair.")] },
      { title: "Plan four shots", intro: "Each panel needs a shot size, a visible action, and sound or deliberate silence. A written shooting plan is enough.",
        questions: [
          writing("scene-panels", "Write four numbered panels. Build pressure in the first two, show Eva making her choice in the third and show its consequence in the fourth. Use at most one spoken line.", 40, "1. Wide shot | action | sound\n2. …\n3. …\n4. …"),
          writing("scene-director", "Give a director’s note. Quote a short detail from the story and explain how one camera or sound choice helps the audience understand what Eva risks.", 20, "I used … because the story says …")
        ] }
    ]
  }, {
    id: "thinking-case-hearing", subject: "ct", subjectName: "Critical Thinking", grade: "Grade 7/8",
    title: "Chair the trophy-case hearing", time: "20–30 min", focus: "Evidence · Interview questions and verdicts",
    summary: "Prepare a witness question, challenge a leading question and deliver a verdict with a clear limit.",
    lesson: caseFile.lesson, lessonText: caseFile.lessonText, reading: caseFile.reading,
    sections: [
      { title: "Question the witness", intro: "You chair a review of the cracked trophy case. The witness heard the bang and did not see the glass break.",
        questions: [
          selection("hearing-neutral", "Which opening question lets the witness give an independent account?", ["Why did the basketball hit the case?", "How hard was the ball thrown?", "What did you hear, and where were you when you heard it?"], 2, "The first two questions assume an impact. The third asks about the witness’s own experience."),
          writing("hearing-cross", "Rewrite “Who threw the ball at 3:22?” as a neutral follow-up. Name the assumption you removed and describe what an answer could actually establish.", 18, "My follow-up…\nIts purpose…")
        ] },
      { title: "Deliver the chair’s ruling", intro: "The photograph is now part of the record. A ruling can leave part of the case unresolved.",
        questions: [
          writing("hearing-verdict", "Write a three-sentence ruling: one finding with its time, one explanation the evidence rules out, and one question that remains open.", 25, "I find…\nI rule out…\nI still need to know…"),
          writing("hearing-request", "Request one specific additional record or witness. Explain which possible finding would change your conclusion about when the damage occurred.", 15, "I would request… If it showed…")
        ] }
    ]
  });
})(window);
