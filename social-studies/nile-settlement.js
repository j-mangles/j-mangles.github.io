/* Model sites for Gift of the Nile. The map and notebook share the same readings. */
(() => {
  "use strict";
  const sites = {
    A: {
      name: "Low Bank", walk: 15, fields: {low:3, usual:4, high:4},
      low: "Even in a low year, water brings fresh silt to most of the fields here. Compare that with the fields at Boat Landing.",
      usual: "As the water recedes, it leaves silt, a fine, fertile soil, on all four fields. The houses stand just above the water. Try a higher flood.",
      high: "All four fields get water, but the flood also reaches the houses. What could happen to grain stored inside?"
    },
    B: {
      name: "High Ridge", walk: 35, fields: {low:1, usual:4, high:4},
      low: "Only the field nearest the river gets fresh silt. The other three need another way to get water before planting.",
      usual: "Every field gets water. Now picture carrying sacks of grain from the ridge to trade at the river. How would the walk affect your day?",
      high: "The ridge keeps the houses dry while the fields flood below. The path to a boat is still the longest of the three."
    },
    C: {
      name: "Boat Landing", walk: 5, fields: {low:0, usual:2, high:4},
      low: "The river is close to the houses, but these fields sit too high for a low flood. How much grain would you have left to trade?",
      usual: "The boat is a short walk away. Only half the fields get water and silt, though. Compare this with High Ridge.",
      high: "The water reaches all four fields while the homes on the raised bank stay dry. Would you count on a flood this high every year?"
    }
  };
  const levels = {low:"Low", usual:"Usual", high:"High"};
  const byId = id => document.getElementById(id);
  const choice = byId("choice"), reason = byId("reason"), saved = byId("survey-draft");
  const draft = window.labTabDraft("nile-settlement-v1", [choice, reason, saved]);
  let site = "A", level = "usual";
  const notes = new Set();
  const valid = (id, height) => Object.hasOwn(sites, id) && Object.hasOwn(levels, height);
  try {
    const data = JSON.parse(saved.value || "{}");
    if (valid(data.site, data.level)) {
      site = data.site;
      level = data.level;
      for (const key of data.notes) {
        if (typeof key !== "string") continue;
        const pair = key.split("/");
        if (pair.length === 2 && valid(...pair)) notes.add(key);
      }
    }
  } catch { /* The map also works without a saved survey. */ }

  function reading(id, height) {
    const place = sites[id];
    return {
      title: id + " · " + place.name + " · " + levels[height] + " flood",
      fields: place.fields[height],
      wet: id === "A" && height === "high",
      walk: place.walk,
      impact: place[height]
    };
  }

  function renderMap() {
    const reports = {};
    for (const id of Object.keys(sites)) reports[id] = reading(id, level);
    window.drawNileMap(reports, site);
    for (const button of document.querySelectorAll("[data-site]")) {
      button.setAttribute("aria-pressed", String(button.dataset.site === site));
    }
    for (const button of document.querySelectorAll("[data-level]")) {
      button.setAttribute("aria-pressed", String(button.dataset.level === level));
    }
    const r = reports[site];
    byId("site-title").textContent = r.title;
    byId("fields").textContent = r.fields + " of 4";
    byId("homes").textContent = r.wet ? "Flooded" : "Dry";
    byId("walk").textContent = r.walk + " min";
    byId("impact").textContent = r.impact;
    refresh();
  }

  function describe(r) {
    return r.fields + " of 4 fields get water. Homes " + (r.wet ? "flood" : "stay dry") +
      ". The walk to a boat takes " + r.walk + " minutes.";
  }

  function ready() {
    return new Set(Array.from(notes, key => key.split("/")[1])).size >= 2;
  }

  function refresh() {
    saved.value = JSON.stringify({site, level, notes:[...notes]});
    saved.dispatchEvent(new Event("input"));
    const kept = notes.has(site + "/" + level);
    byId("keep").disabled = kept;
    byId("keep").textContent = kept ? "Observation kept" : "Keep observation";
    byId("jump").textContent = "Notebook (" + notes.size + ")";
    byId("status").textContent = ready() ? "Compare your observations and make your case below." :
      notes.size ? "Keep a reading at a different flood height." : "Keep observations from two different flood heights.";
    byId("result").textContent = "";
  }

  function showNotes() {
    const list = byId("observations");
    list.replaceChildren();
    for (const key of notes) {
      const r = reading(...key.split("/"));
      const item = document.createElement("li");
      const text = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = r.title;
      text.append(title, describe(r));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "secondary";
      remove.textContent = "Remove";
      remove.setAttribute("aria-label", "Remove " + r.title);
      remove.onclick = () => {
        notes.delete(key);
        item.remove();
        refresh();
        (list.querySelector("button") || byId("notes").querySelector("a")).focus();
      };
      item.append(text, remove);
      list.append(item);
    }
  }

  for (const button of document.querySelectorAll("[data-site]")) {
    button.onclick = () => { site = button.dataset.site; renderMap(); };
  }
  for (const button of document.querySelectorAll("[data-level]")) {
    button.onclick = () => { level = button.dataset.level; renderMap(); };
  }
  byId("keep").onclick = () => {
    notes.add(site + "/" + level);
    showNotes();
    refresh();
  };
  byId("decision").oninput = () => { byId("result").textContent = ""; };
  byId("decision").onsubmit = event => {
    event.preventDefault();
    const result = byId("result");
    if (!ready()) {
      result.textContent = "Return to the map and keep observations from two different flood heights.";
      return;
    }
    if (!reason.value.trim()) {
      result.textContent = "Explain your choice using your observations.";
      reason.focus();
      return;
    }
    const lines = ["Where would you settle along the Nile?", "", "My site", choice.selectedOptions[0].text, "", "Field notebook"];
    for (const key of notes) {
      const r = reading(...key.split("/"));
      lines.push(r.title, describe(r), "");
    }
    lines.push("My argument", reason.value.trim());
    window.downloadLabText("nile-settlement.txt", lines);
    result.textContent = "Hand in nile-settlement.txt. You can revise your response and download it again.";
  };
  byId("clear").onclick = () => {
    if ((notes.size || choice.value || reason.value) && !confirm("Clear your observations and written response?")) return;
    draft.clear();
    notes.clear();
    site = "A";
    level = "usual";
    showNotes();
    renderMap();
    document.querySelector('[data-level="usual"]').focus();
  };
  showNotes();
  renderMap();
})();
