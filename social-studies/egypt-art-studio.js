/* Lesson 5, slides 10–12 and the Draw Like an Egyptian handout. */
(() => {
  "use strict";
  const details = [
    {
      name:"Face and shoulders", marker:[68,17], centre:[59,24],
      prompt:"Which parts of Nebamun face you even though his nose points left?",
      choices:["His nose and both feet", "His eye and both shoulders", "His feet and his eye"],
      answer:1,
      hint:"Look for the full shape of the eye. Then trace across his collar.",
      finding:"The artist combined several viewpoints to make each part easy to recognize. This is called composite view."
    },
    {
      name:"Family", marker:[90,43], centre:[70,52],
      prompt:"His wife stands behind him and his daughter sits by his legs. What does their size suggest?",
      choices:["Nebamun has the highest rank in this scene.", "The artist recorded the family’s exact heights.", "The smallest person is always farthest away."],
      answer:0,
      hint:"They share a boat. Think about whose tomb this scene belonged to.",
      finding:"Size signals rank. Even with three people in the boat, the artist makes it clear whose story this is."
    },
    {
      name:"Boat and water", marker:[21,73], centre:[42,80],
      prompt:"What separates the figures above from the band of fish below?",
      choices:["The tops of the reeds", "The curved line of the birds’ wings", "The long edge of the boat under the figures"],
      answer:2,
      hint:"Follow the line directly under Nebamun’s feet.",
      finding:"The boat gives the figures a shared ground line. Lines like this helped artists arrange scenes in orderly rows."
    },
    {
      name:"Colour and life", marker:[40,95], centre:[38,82],
      prompt:"The blue water is full of fish. What other idea could blue suggest in a tomb painting?",
      choices:["The danger of the desert", "New life after death", "The gold skin of a god"],
      answer:1,
      hint:"Think of what the Nile brought back to the land each year.",
      finding:"Blue and green could suggest new life. A busy marsh full of fish and birds gives us a clue to the life Nebamun hoped would continue."
    }
  ];
  const byId = id => document.getElementById(id);
  const fields = ["subject","choices","purpose"].map(byId);
  const steps = Array.from(document.querySelectorAll("[data-step]"));
  const storageKey = "social-studies:egypt-art-studio-v1";
  const state = {step:"study", detail:0, answers:[], strokes:[]};

  try {
    const data = JSON.parse(sessionStorage.getItem(storageKey));
    if (data) {
      if (steps.some(button => button.dataset.step === data.step)) state.step = data.step;
      if (Number.isInteger(data.detail) && details[data.detail]) state.detail = data.detail;
      if (Array.isArray(data.answers)) state.answers = data.answers;
      if (Array.isArray(data.strokes)) state.strokes = data.strokes;
      for (const field of fields) field.value = data[field.id] || "";
    }
  } catch { /* The activity also works in memory. */ }

  function save() {
    byId("result").textContent = "";
    try {
      for (const field of fields) state[field.id] = field.value;
      sessionStorage.setItem(storageKey, JSON.stringify(state));
      byId("storage").textContent = "Your draft stays in this tab.";
    } catch {
      byId("storage").textContent = "This browser couldn’t save the draft. Keep the page open until you download.";
    }
  }
  const drawing = window.portraitCanvas(state.strokes,save);
  for (const field of fields) field.oninput = save;

  function showStep(step, moveFocus = true) {
    state.step = step;
    for (const button of steps) {
      const current = button.dataset.step === step;
      byId(button.dataset.step).hidden = !current;
      if (current) {
        button.setAttribute("aria-current","step");
        if (moveFocus) button.focus({preventScroll:true});
      } else button.removeAttribute("aria-current");
    }
    if (step === "label") {
      const preview = byId("preview");
      const ctx = preview.getContext("2d");
      ctx.clearRect(0,0,preview.width,preview.height);
      ctx.drawImage(byId("drawing"),0,0);
    }
    if (moveFocus) document.querySelector(".steps").scrollIntoView({block:"start"});
    save();
  }
  for (const button of steps) button.onclick = () => showStep(button.dataset.step);
  for (const button of document.querySelectorAll("[data-go]")) button.onclick = () => showStep(button.dataset.go);

  const markers = byId("markers");
  const picture = document.querySelector(".painting img");
  function zoom(close) {
    picture.parentElement.classList.toggle("close-up",close);
    markers.hidden = close;
    byId("zoom").textContent = close ? "Full painting" : "Zoom in";
    byId("zoom").setAttribute("aria-pressed",String(close));
  }
  byId("zoom").onclick = () => zoom(!markers.hidden);
  details.forEach((detail,i) => {
    const button = document.createElement("button");
    const number = document.createElement("span");
    number.textContent = i+1;
    button.append(number);
    button.setAttribute("aria-label","Detail " + (i+1) + " · " + detail.name);
    button.style.left = detail.marker[0]+"%";
    button.style.top = detail.marker[1]+"%";
    button.onclick = () => {
      state.detail = i;
      showDetail();
      save();
    };
    markers.append(button);
  });

  const solved = i => state.answers[i] === details[i].answer;
  const complete = () => details.every((_,i) => solved(i));
  function feedback() {
    const i = state.detail, detail = details[i];
    const selected = state.answers[i];
    const correct = solved(i);
    Array.from(byId("options").children).forEach((button,index) => {
      button.setAttribute("aria-pressed",String(index === selected));
      button.classList.toggle("right",correct && index === selected);
    });
    const count = details.filter((_,index) => solved(index)).length;
    byId("progress").textContent = "Detail " + (i+1) + " · " + count + " of 4 solved";
    const response = byId("feedback");
    response.textContent = "";
    if (selected != null) response.textContent = correct ? "Yes. " + detail.finding : "Look again. " + detail.hint;
    byId("next").hidden = !correct;
    byId("next").textContent = complete() ? "Draw my portrait" : "Next detail";
  }
  function showDetail() {
    const detail = details[state.detail];
    zoom(false);
    picture.style.transformOrigin = detail.centre[0] + "% " + detail.centre[1] + "%";
    Array.from(markers.children).forEach((button,i) => {
      button.setAttribute("aria-pressed",String(i === state.detail));
    });
    byId("prompt").textContent = detail.prompt;
    byId("options").replaceChildren(...detail.choices.map((choice,index) => {
      const button = document.createElement("button");
      button.className = "secondary";
      button.textContent = choice;
      button.onclick = () => {
        state.answers[state.detail] = index;
        feedback();
        save();
      };
      return button;
    }));
    feedback();
  }
  byId("next").onclick = () => {
    if (complete()) return showStep("draw");
    do { state.detail = (state.detail+1) % details.length; } while (solved(state.detail));
    showDetail();
    markers.children[state.detail].focus({preventScroll:true});
    picture.parentElement.scrollIntoView({block:"nearest"});
    save();
  };

  // Lay out the portrait and the student's own words on one image. Measure before
  // sizing the canvas so long responses and unbroken words stay inside the page.
  function galleryImage() {
    const sheet = document.createElement("canvas");
    const ctx = sheet.getContext("2d");
    const lines = [];
    let y = 153;
    function paragraph(text, font, lineHeight, fill) {
      ctx.font = font;
      let line = "";
      function flush() {
        lines.push({line,font,fill,y});
        y += lineHeight;
        line = "";
      }
      for (const word of text.trim().split(/\s+/)) {
        if (line && ctx.measureText(line + " " + word).width > 750) flush();
        if (line) line += " ";
        for (const char of word) {
          if (ctx.measureText(line+char).width > 750) flush();
          line += char;
        }
      }
      flush();
      y += 28;
    }
    const small = '600 31px "Space Grotesk", sans-serif';
    const body = '36px "Newsreader", serif';
    paragraph(byId("subject").value,'700 62px "Cormorant Garamond", serif',68,"#101B33");
    paragraph("Size and colour",small,35,"#7A4E12");
    paragraph(byId("choices").value,body,46,"#22180C");
    paragraph("Nebamun and the afterlife",small,35,"#7A4E12");
    paragraph(byId("purpose").value,body,46,"#22180C");
    sheet.width = 1870;
    sheet.height = Math.max(1360,y+40);
    ctx.fillStyle = "#F1E6C8";
    ctx.fillRect(0,0,sheet.width,sheet.height);
    ctx.fillStyle = "#101B33";
    ctx.fillRect(0,0,sheet.width,68);
    ctx.font = small;
    ctx.fillStyle = "#F1E6C8";
    ctx.fillText("Draw like an Egyptian   ·   Grade 8 Social Studies",42,46);
    ctx.fillStyle = "#fffaf0";
    ctx.fillRect(44,112,960,1200);
    ctx.drawImage(byId("drawing"),44,112);
    for (const row of lines) {
      ctx.font = row.font;
      ctx.fillStyle = row.fill;
      ctx.fillText(row.line,1060,row.y);
    }
    return sheet;
  }
  byId("gallery").onsubmit = event => {
    event.preventDefault();
    const result = byId("result");
    if (!complete()) {
      result.textContent = "Return to Study and solve the four painting details before handing in.";
      return;
    }
    if (!drawing.hasInk()) {
      result.textContent = "Your grid is empty. Return to Draw and add your portrait.";
      return;
    }
    const blank = fields.find(field => !field.value.trim());
    if (blank) {
      blank.focus();
      result.textContent = "Complete each part of your label.";
      return;
    }
    galleryImage().toBlob(blob => {
      if (!blob) {
        result.textContent = "The image could not be saved. Keep the tab open and try again.";
        return;
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "egyptian-portrait.png";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href),5000);
      result.textContent = "Hand in egyptian-portrait.png. It includes your drawing and your gallery label.";
    });
  };
  byId("reset").onclick = () => {
    if (!confirm("Clear the painting questions, portrait and gallery label for a new artist?")) return;
    state.answers = [];
    state.detail = 0;
    drawing.clear();
    for (const field of fields) field.value = "";
    showDetail();
    showStep("study");
  };
  showDetail();
  showStep(state.step,false);
})();
