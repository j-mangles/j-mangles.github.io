/* Save the same responses that go into each download. The atlas's draft helper
   stores text values, so keep the radio and checkbox selections in one field. */
window.egyptWorkbook = function({key, title, missing, report}) {
  const byId = id => document.getElementById(id);
  const tabs = [...document.querySelectorAll("[data-tab]")];
  const choices = [...document.querySelectorAll("input[type=checkbox],input[type=radio]")];
  const checked = byId("checked");
  const stage = byId("stage");
  const draft = window.labTabDraft(key, [...document.querySelectorAll("input:not([type=checkbox],[type=radio]),textarea,select")]);
  const restored = new Set(checked.value.split(" "));
  for (const input of choices) input.checked = restored.has(input.id);

  function save(input, value) {
    input.value = value;
    input.dispatchEvent(new Event("input"));
  }
  function show(id, move = true) {
    for (const tab of tabs) {
      const active = tab.dataset.tab === id;
      tab.setAttribute("aria-pressed",active);
      byId(tab.dataset.tab+"-panel").hidden = !active;
      if (active && move) tab.focus({preventScroll:true});
    }
    if (move) {
      save(stage,id);
      document.querySelector(".tabs").scrollIntoView({block:"start"});
    }
  }
  function update() {
    const todo = byId("todo");
    todo.replaceChildren();
    const gaps = missing();
    tabs.forEach((tab,i)=>{
      tab.dataset.done = gaps[i].length === 0;
      if (!gaps[i].length) return;
      const li = document.createElement("li");
      li.textContent = tab.textContent+" · "+gaps[i].join(", ");
      todo.append(li);
    });
    const left = todo.children.length;
    byId("status").textContent = left ? (tabs.length-left)+" of "+tabs.length+" sections filled in. Still to do" : "All sections filled in. Review your work before handing it in.";
    byId("download").textContent = left ? "Download draft" : "Download hand-in";
    byId("saved").textContent = "";
    return left;
  }
  for (const tab of tabs) tab.onclick = () => show(tab.dataset.tab);
  for (const next of document.querySelectorAll("[data-go]")) next.onclick = () => show(next.dataset.go);
  document.addEventListener("input", e=>{
    if (choices.includes(e.target)) save(checked, choices.filter(c=>c.checked).map(c=>c.id).join(" "));
    update();
  });
  byId("download").onclick = ()=>{
    const left = update();
    const lines = [title, left ? "Draft · unfinished sections" : "Student hand-in",
      ...Array.from(byId("todo").children,li=>li.textContent),"",...report()];
    window.downloadLabText(key+(left?"-draft":"")+".txt",lines);
    byId("saved").textContent = "Check your downloads for the text file. Hand it in as directed in class.";
  };
  byId("clear").onclick = ()=>{
    if (!confirm("Clear all your answers and start over? Download a copy first if you want to keep them.")) return;
    draft.clear();
    for (const input of choices) input.checked = false;
    window.scrollTo(0,0);
    location.reload();
  };
  show(tabs.some(tab=>tab.dataset.tab===stage.value) ? stage.value : tabs[0].dataset.tab,false);
  return {save, show, update};
};
