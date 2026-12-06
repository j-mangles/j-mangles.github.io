(() => {
  const form = document.querySelector("#investigation");
  const controls = Array.from(form.elements).filter(field => field.name);
  const key = "investigation-draft:" + location.pathname;
  try {
    const draft = JSON.parse(sessionStorage.getItem(key) || "{}");
    controls.forEach(field => { if (typeof draft?.[field.name] === "string") field.value = draft[field.name]; });
  } catch {}
  const status = document.querySelector("#export-status");
  form.addEventListener("input", event => {
    if (event.target.matches("textarea")) event.target.setCustomValidity("");
    status.textContent = "";
    try { sessionStorage.setItem(key, JSON.stringify(Object.fromEntries(new FormData(form)))); } catch {}
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const blank = controls.find(field => field.required && !field.value.trim());
    if (blank) {
      blank.setCustomValidity("Write your response before downloading.");
      blank.reportValidity();
      return;
    }
    const responses = controls.map(field => {
      const prompt = field.labels[0].textContent.trim();
      const answer = field.tagName === "SELECT" ? field.selectedOptions[0]?.textContent : field.value.trim();
      return prompt + "\n" + (answer || "Unanswered");
    });
    const file = new Blob([[document.title, ...responses].join("\n\n")], {type:"text/plain;charset=utf-8"});
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = form.dataset.filename + ".txt";
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
    status.textContent = "Download requested. Hand in your text file using your teacher’s instructions.";
  });
})();