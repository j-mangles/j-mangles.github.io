/* House 12 is an imagined case based on Egypt lessons 6 (scribes) and 7 (work and pay). */
(() => {
  "use strict";
  const finds = [
    {
      code:"A1", name:"Storage jar", place:"Back room", peek:[.53,.58],
      observation:"Grains spill from a broken clay jar.",
      inference:"The people who lived here grew their own grain.",
      hint:"Can you see where the grain grew, or just where it was stored?",
      context:"Farmers grew grain. Skilled workers could also receive grain as wages. What else would help you tell how this family got its food?"
    },
    {
      code:"B1", name:"Wooden palette", place:"By the doorway", peek:[.71,.31],
      observation:"A wooden strip has two wells with black and red traces. Two thin brushes lie beside it.",
      inference:"The house belonged to a government scribe.",
      hint:"The brushes survived. Look for something that identifies the owner’s job.",
      context:"Scribes used red and black ink with reed brushes. Painters also used brushes and colour. Look at the find in B2 before deciding."
    },
    {
      code:"C1", name:"Loose beads", place:"Beside the east wall", peek:[.47,.55],
      observation:"Blue, red and gold-coloured beads lie in loose strands.",
      inference:"The owner could afford expensive gold jewellery.",
      hint:"You can see colour. How would you test what the beads are made of?",
      context:"Jewellery appears in accounts of wealthy homes. Can you tell who wore these beads or when they got here?"
    },
    {
      code:"A2", name:"Fish bones", place:"Back room", peek:[.41,.46],
      observation:"A fish skull, spine and small bones lie close together.",
      inference:"This family earned its living by catching fish.",
      hint:"A meal and a job are two different things. Which parts of the fish can you see?",
      context:"Fish was part of an ordinary Egyptian diet. Compare this find with the jar in A1. How much can a meal tell us about a person’s work?"
    },
    {
      code:"B2", name:"Limestone flake", place:"By the doorway", peek:[.44,.38],
      observation:"Similar bird shapes appear in several rows on a pale stone flake.",
      inference:"A child was practising to become a scribe.",
      hint:"Can the marks tell you the writer’s age or future job?",
      context:"Learners copied signs on stone flakes and broken pottery to save papyrus. Some skilled workers at Deir el-Medina could write, too."
    },
    {
      code:"C2", name:"Pottery fragment", place:"Beside the east wall", peek:[.32,.41],
      observation:"Short black strokes form three groups on a piece of red pottery.",
      inference:"An official counted this family’s taxes on the pottery.",
      hint:"Look at the marks. Does this side say what someone counted?",
      context:"A count could relate to taxes, supplies or wages. Set the fragment aside for cleaning so the team can check the other side."
    }
  ];
  const byId = id => document.getElementById(id);
  const grid = byId("grid"), record = byId("record");
  const households = ["A farming family", "A scribe’s household", "A family of skilled workers"];
  for (const select of [byId("first"),byId("final")]) {
    select.add(new Option("Choose a household",""));
    for (const name of households) select.add(new Option(name,name));
  }
  const clue = byId("clue");
  clue.add(new Option("Choose a find",""));
  const notes = finds.map(find => {
    clue.add(new Option(find.code + " · " + find.name,find.code));
    const note = document.createElement("textarea");
    note.id = "note-" + find.code;
    note.rows = 2;
    note.hidden = true;
    byId("notes").append(note);
    return note;
  });
  const draft = window.labTabDraft("house-12-v1",[
    record, ...notes, byId("first"), clue, byId("final"), byId("reason"), byId("alternative")
  ]);
  const opened = new Set(), filed = new Set();
  let active = null, prediction = false;
  try {
    const previous = JSON.parse(record.value || "{}");
    for (const index of previous.opened || []) if (finds[index]) opened.add(index);
    for (const index of previous.filed || []) if (opened.has(index)) filed.add(index);
    if (opened.has(previous.active)) active = previous.active;
    prediction = Boolean(previous.prediction && byId("first").value && clue.value);
  } catch { /* A fresh dig also works without tab storage. */ }

  function save() {
    record.value = JSON.stringify({opened:[...opened],filed:[...filed],active,prediction});
    record.dispatchEvent(new Event("input"));
    byId("result").textContent = "";
  }

  // The soil is a removable layer above the illustration. Small windows give
  // students a glimpse of each find before they decide where to brush.
  const ground = new Image();
  ground.src = "img/house-12.webp";
  function uncover(ctx,x,y,radius) {
    const edge = ctx.createRadialGradient(x,y,radius*.68,x,y,radius);
    edge.addColorStop(0,"black");
    edge.addColorStop(1,"transparent");
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = edge;
    ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
  }
  function cover(canvas,index) {
    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#c5975b";
    ctx.fillRect(0,0,512,512);
    if (!ground.naturalWidth) return;
    // Overlap soft-edged samples from the bare strip between the jar and palette.
    const stamp = document.createElement("canvas");
    stamp.width = stamp.height = 116;
    const sand = stamp.getContext("2d");
    const mask = sand.createRadialGradient(58,58,34,58,58,58);
    mask.addColorStop(0,"black");
    mask.addColorStop(1,"transparent");
    let seed = 77 + index;
    function random() {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    }
    for (let row=0;row<=512;row+=46) {
      for (let col=0;col<=512;col+=46) {
        sand.globalCompositeOperation = "source-over";
        sand.drawImage(ground,420+random()*94,18+random()*114,116,116,0,0,116,116);
        sand.globalCompositeOperation = "destination-in";
        sand.fillStyle = mask;
        sand.fillRect(0,0,116,116);
        ctx.save();
        ctx.translate(col+random()*12-6,row+random()*12-6);
        ctx.rotate(random()*Math.PI*2);
        ctx.drawImage(stamp,-58,-58);
        ctx.restore();
      }
    }
    const [x,y] = finds[index].peek;
    for (let i=0;i<8;i++) {
      uncover(ctx,512*x+Math.sin(i*5)*48,512*y+Math.cos(i*3)*35,index===0 ? 115 : 78);
    }
  }

  function focusDesk() {
    if (matchMedia("(max-width:850px)").matches) {
      byId("desk").scrollIntoView({block:"nearest"});
    }
  }
  function needsPrediction() {
    return filed.size >= 3 && !prediction;
  }
  function showPanel(id) {
    for (const name of ["start","find","predict"]) byId(name).hidden = name !== id;
    byId("message").textContent = "";
  }
  function predict() {
    showPanel("predict");
    for (const [i,option] of Array.from(clue.options).entries()) {
      option.hidden = i > 0 && !filed.has(i-1);
      option.disabled = option.hidden;
    }
    byId("first").focus({preventScroll:true});
    focusDesk();
  }
  function choose(index) {
    if (needsPrediction() && !filed.has(index)) return predict();
    active = index;
    opened.add(index);
    showFind();
    save();
    focusDesk();
  }

  function makeSquare(find,index) {
    const button = document.createElement("button");
    const canvas = document.createElement("canvas");
    const tag = document.createElement("span");
    tag.textContent = find.code;
    button.type = "button";
    button.style.setProperty("--position", (index%3)*50 + "% " + Math.floor(index/3)*100 + "%");
    canvas.width = canvas.height = 512;
    button.append(canvas,tag);
    grid.append(button);
    cover(canvas,index);
    let pointer = null, last, distance = 0, brushed = 0;
    const point = event => {
      const rect = button.getBoundingClientRect();
      return [(event.clientX-rect.left)*512/rect.width,(event.clientY-rect.top)*512/rect.height];
    };
    button.addEventListener("refill", () => { brushed = 0; cover(canvas,index); });
    button.onpointerdown = event => {
      distance = 0;
      if (opened.has(index) || needsPrediction() || !event.isPrimary || event.button !== 0) return;
      pointer = event.pointerId;
      button.setPointerCapture(pointer);
      last = point(event);
      uncover(canvas.getContext("2d"),...last,95);
    };
    button.onpointermove = event => {
      if (event.pointerId !== pointer) return;
      const [x,y] = point(event);
      const dx = x-last[0], dy = y-last[1], length = Math.hypot(dx,dy);
      const count = Math.ceil(length/25);
      for (let step=1;step<=count;step++) {
        uncover(canvas.getContext("2d"),last[0]+dx*step/count,last[1]+dy*step/count,95);
      }
      distance += length;
      brushed += length;
      last = [x,y];
    };
    button.onpointerup = button.onpointercancel = () => { pointer = null; };
    button.onclick = event => {
      if (event.detail && distance > 25 && brushed < 420 && !opened.has(index)) {
        byId("message").textContent = "Keep brushing across " + find.code + " or tap it to finish.";
        return;
      }
      brushed = 0;
      choose(index);
    };
    return button;
  }
  const squares = finds.map(makeSquare);
  ground.onload = () => squares.forEach((button,i) => cover(button.querySelector("canvas"),i));

  function updateBook() {
    byId("count").textContent = "Field book · " + filed.size + " of 6";
    byId("empty").hidden = filed.size > 0;
    byId("early").hidden = !prediction;
    if (prediction) byId("early").textContent = "First theory · " + byId("first").value + " based on " + clue.selectedOptions[0].text + ".";
    byId("report").hidden = filed.size < finds.length || !prediction;
    byId("entries").replaceChildren();
    squares.forEach((button,i) => {
      const find = finds[i];
      button.querySelector("canvas").hidden = opened.has(i);
      button.classList.toggle("open",opened.has(i));
      button.classList.toggle("filed",filed.has(i));
      button.setAttribute("aria-pressed",String(active === i));
      button.setAttribute("aria-label",opened.has(i) ?
        find.code + " · " + find.name + (filed.has(i) ? " · Recorded" : "") : "Excavate " + find.code);
    });
    for (const i of filed) {
      const find = finds[i];
      const entry = document.createElement("li");
      const revisit = document.createElement("button");
      revisit.textContent = find.code + " · " + find.name + " · " + find.place;
      revisit.onclick = () => {
        choose(i);
        byId("object").focus();
      };
      const note = document.createElement("p");
      note.textContent = notes[i].value;
      notes[i].oninput = () => { note.textContent = notes[i].value; };
      entry.append(revisit,document.createElement("br"),find.observation,note);
      byId("entries").append(entry);
    }
  }

  function showFind() {
    showPanel("find");
    const find = finds[active];
    const done = filed.has(active);
    byId("object").textContent = find.name;
    byId("location").textContent = find.code + " · " + find.place;
    byId("sample").style.setProperty("--position", squares[active].style.getPropertyValue("--position"));
    byId("sample").setAttribute("aria-label",find.observation);
    byId("identify").hidden = done;
    byId("logged").hidden = !done;
    byId("feedback").textContent = "";
    if (done) {
      byId("fact").textContent = find.observation;
      byId("context").textContent = find.context;
      notes.forEach((note,i) => { note.hidden = active !== i; });
      byId("note-label").htmlFor = notes[active].id;
      byId("next").textContent = needsPrediction() ? "Make my first call" :
        filed.size === finds.length ? "Read the new evidence" : "Explore another square";
    } else {
      const options = [find.observation,find.inference];
      if ([0,2,5].includes(active)) options.reverse();
      byId("options").replaceChildren(...options.map(text => {
        const button = document.createElement("button");
        button.className = "secondary";
        button.textContent = text;
        button.onclick = () => {
          if (text !== find.observation) {
            byId("feedback").textContent = "That’s an interpretation. " + find.hint;
            return;
          }
          filed.add(active);
          showFind();
          save();
          byId("object").focus({preventScroll:true});
          byId("message").textContent = find.code + " recorded in your field book.";
          focusDesk();
        };
        return button;
      }));
    }
    updateBook();
  }
  byId("next").onclick = () => {
    if (needsPrediction()) return predict();
    if (filed.size === finds.length) {
      byId("update-title").focus({preventScroll:true});
      byId("report").scrollIntoView();
      return;
    }
    const next = squares.find((_,i) => !filed.has(i));
    next.focus({preventScroll:true});
    byId("instructions").scrollIntoView({block:"nearest"});
  };
  byId("prediction").onsubmit = event => {
    event.preventDefault();
    prediction = true;
    showFind();
    save();
    byId("message").textContent = "First theory recorded. Investigate the three remaining finds.";
    byId("next").click();
  };

  byId("case").oninput = () => { byId("result").textContent = ""; };
  byId("case").onsubmit = event => {
    event.preventDefault();
    const reason = byId("reason").value.trim();
    const alternative = byId("alternative").value.trim();
    const codes = new Set(reason.toUpperCase().match(/\b[ABC][12]\b/g));
    const result = byId("result");
    if (codes.size < 2) {
      result.textContent = "Use two different square codes in your explanation, such as A1 and B2.";
      byId("reason").focus();
      return;
    }
    if (!alternative) {
      result.textContent = "Explain a second possibility and how you would test it.";
      byId("alternative").focus();
      return;
    }
    const lines = ["Who lived in House 12?", "Grade 8 · Ancient Egypt · Lesson 7", "",
      byId("early").textContent, "", "Field book"];
    for (const i of filed) {
      const find = finds[i];
      lines.push("",find.code+" · "+find.place+" · "+find.name,find.observation);
      if (notes[i].value.trim()) lines.push("My note — "+notes[i].value.trim());
    }
    lines.push("", "Final theory", byId("final").value, reason, "", "Another possibility and a way to test it", alternative);
    window.downloadLabText("house-12-report.txt",lines);
    result.textContent = "Hand in house-12-report.txt. You can revise your report and download it again.";
  };
  byId("reset").onclick = () => {
    if (!confirm("Clear the excavation, field notes and report for a new investigation?")) return;
    draft.clear();
    opened.clear();
    filed.clear();
    active = null;
    prediction = false;
    for (const button of squares) button.dispatchEvent(new Event("refill"));
    showPanel("start");
    updateBook();
    save();
    squares[0].focus();
    byId("instructions").scrollIntoView({block:"nearest"});
  };
  if (active !== null) showFind();
  else updateBook();
})();
