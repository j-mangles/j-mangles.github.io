/* Keep strokes in grid coordinates so rotating a tablet never resizes the work. */
window.portraitCanvas = function portraitCanvas(strokes, save) {
  "use strict";
  const byId = id => document.getElementById(id);
  const canvas = byId("drawing");
  const ctx = canvas.getContext("2d", {willReadFrequently:true});
  ctx.lineCap = ctx.lineJoin = "round";
  const palette = [
    ["Black", "#26201b", "Rich soil and rebirth"],
    ["Blue", "#205694", "New life"],
    ["Green", "#25735c", "New life"],
    ["Red", "#ae4228", "Desert and danger"],
    ["Gold", "#ce8b16", "The skin of the gods"]
  ];
  const colours = byId("colours");
  let paint = palette[0][1];
  let tool = "brush";
  let active = null;
  let pointer = null;
  const redo = [];

  function setTool(value) {
    tool = value;
    for (const button of document.querySelectorAll("[data-tool]")) {
      button.setAttribute("aria-pressed", String(button.dataset.tool === value));
    }
  }
  for (const button of document.querySelectorAll("[data-tool]")) {
    button.onclick = () => setTool(button.dataset.tool);
  }
  for (const [name, colour, meaning] of palette) {
    const swatch = document.createElement("button");
    const sample = document.createElement("i");
    swatch.className = "secondary";
    sample.style.background = colour;
    swatch.append(sample, name);
    colours.append(swatch);
    swatch.onclick = () => {
      if (tool === "erase") setTool("brush");
      paint = colour;
      for (const option of colours.children) {
        option.setAttribute("aria-pressed", String(option === swatch));
      }
      byId("meaning").textContent = name + " · " + meaning;
    };
  }
  colours.firstElementChild.click();

  function draw(stroke, start = 0) {
    const {points, colour, size} = stroke;
    ctx.globalCompositeOperation = colour ? "source-over" : "destination-out";
    ctx.strokeStyle = colour || "black";
    ctx.lineWidth = size;
    ctx.beginPath();
    ctx.moveTo(points[start], points[start+1]);
    // A single tap makes a dot.
    if (points.length === 2) ctx.lineTo(points[0] + 0.01, points[1]);
    for (let i = start+2; i < points.length; i += 2) ctx.lineTo(points[i], points[i+1]);
    ctx.stroke();
  }
  function redraw() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for (const stroke of strokes) draw(stroke);
    byId("undo").disabled = !strokes.length;
    byId("redo").disabled = !redo.length;
    byId("clear").disabled = !strokes.length;
  }
  function begin(x,y) {
    active = {
      points:[x,y], colour:tool === "erase" ? null : paint,
      size:Number(byId("size").value) * (tool === "erase" ? 3 : 1)
    };
    draw(active);
  }
  function extend(x,y) {
    const points = active.points;
    if (x === points.at(-2) && y === points.at(-1)) return;
    if (tool === "line") {
      points.length = 2;
      redraw();
    }
    points.push(x,y);
    draw(active, points.length-4);
  }
  function finish() {
    if (!active) return;
    strokes.push(active);
    active = null;
    pointer = null;
    redo.length = 0;
    byId("pencil").classList.remove("active");
    redraw();
    save();
  }

  function point(event) {
    const box = canvas.getBoundingClientRect();
    return [Math.round((event.clientX-box.left)*canvas.width/box.width),
            Math.round((event.clientY-box.top)*canvas.height/box.height)];
  }
  canvas.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary || pointer !== null) return;
    finish();
    byId("pencil").hidden = true;
    pointer = event.pointerId;
    canvas.setPointerCapture(pointer);
    begin(...point(event));
  };
  canvas.onpointermove = event => {
    if (event.pointerId === pointer) extend(...point(event));
  };
  canvas.onpointerup = event => {
    if (event.pointerId !== pointer) return;
    extend(...point(event));
    finish();
  };
  canvas.onlostpointercapture = canvas.onpointercancel = event => {
    if (event.pointerId === pointer) finish();
  };
  window.addEventListener("pagehide",finish);

  let x = canvas.width/2, y = 60;
  const directions = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowRight:[1,0], ArrowLeft:[-1,0]};
  canvas.onkeydown = event => {
    if (pointer !== null) return;
    const direction = directions[event.key];
    if (!direction && event.key !== " ") return;
    event.preventDefault();
    const cursor = byId("pencil");
    cursor.hidden = false;
    if (direction) {
      const step = event.shiftKey ? 30 : 6;
      x = Math.max(0, Math.min(canvas.width, x + direction[0]*step));
      y = Math.max(0, Math.min(canvas.height, y + direction[1]*step));
      if (active) extend(x,y);
    } else if (!event.repeat) {
      if (active) finish();
      else begin(x,y);
    }
    cursor.style.left = x/canvas.width*100 + "%";
    cursor.style.top = y/canvas.height*100 + "%";
    cursor.classList.toggle("active", Boolean(active));
  };
  canvas.onblur = () => {
    byId("pencil").hidden = true;
    if (pointer === null) finish();
  };
  byId("grid").onclick = event => {
    const hidden = canvas.parentElement.classList.toggle("plain");
    event.currentTarget.setAttribute("aria-pressed",String(!hidden));
    event.currentTarget.textContent = hidden ? "Show grid" : "Hide grid";
  };
  byId("undo").onclick = () => {
    redo.push(strokes.pop());
    redraw();
    save();
  };
  byId("redo").onclick = () => {
    strokes.push(redo.pop());
    redraw();
    save();
  };
  byId("clear").onclick = () => {
    if (!confirm("Clear this drawing and its undo history? Your writing will stay.")) return;
    strokes.length = redo.length = 0;
    redraw();
    save();
  };
  redraw();
  return {
    hasInk() {
      const pixels = ctx.getImageData(0,0,canvas.width,canvas.height).data;
      for (let i=3; i<pixels.length; i+=4) if (pixels[i]) return true;
      return false;
    },
    clear() {
      strokes.length = redo.length = 0;
      redraw();
      setTool("brush");
      colours.firstElementChild.click();
      byId("size").selectedIndex = 0;
      if (canvas.parentElement.classList.contains("plain")) byId("grid").click();
    }
  };
};
