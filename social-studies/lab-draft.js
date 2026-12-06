/* Keep unfinished lab work in this tab, without submitting or saving it online. */
window.labTabDraft = function labTabDraft(key, fields) {
  const storageKey = "social-studies:" + key;
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
    for (const field of fields) {
      if (typeof saved?.[field.id] === "string") field.value = saved[field.id];
    }
  } catch (_) { /* Work in memory if storage is unavailable. */ }

  function save() {
    try {
      const values = Object.fromEntries(fields.map(field => [field.id,field.value]));
      sessionStorage.setItem(storageKey, JSON.stringify(values));
    } catch (_) { /* Downloads work without browser storage. */ }
  }

  for (const field of fields) {
    field.addEventListener("input",save);
    field.addEventListener("change",save);
  }

  return {clear() {
    for (const field of fields) field.value = "";
    try { sessionStorage.removeItem(storageKey); } catch (_) {}
  }};
};
