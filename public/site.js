for (const s of document.querySelectorAll(".chart select"))
  s.onchange = () => {
    for (const g of s.closest("figure").querySelectorAll("[data-year]"))
      g.style.display = g.dataset.year === s.value ? "" : "none";
    for (const n of document.querySelectorAll("[data-current]"))
      n.textContent = s.value;
  };
for (const b of document.querySelectorAll("[data-file]"))
  b.onclick = () => {
    for (const a of document.querySelectorAll("[data-file]"))
      a.setAttribute("aria-pressed", a === b);
    for (const p of document.querySelectorAll("[data-panel]"))
      p.hidden = p.dataset.panel !== b.dataset.file;
  };
for (const b of document.querySelectorAll("[data-copy]"))
  b.onclick = async () => {
    try {
      await navigator.clipboard.writeText(b.previousElementSibling.textContent);
      b.textContent = "Copied ✓";
    } catch {
      b.textContent = "Select the text above to copy";
    }
  };
try {
  const key = "econ101-reading",
    last = JSON.parse(localStorage.getItem(key) || "null");
  const a = document.querySelector("#resume");
  if (
    a &&
    last &&
    /^\/(conversation|ai|github|markdown|python|latex|start|read)\//.test(last.path)
  ) {
    a.href = last.path;
    a.textContent = "Continue reading · " + last.title;
    a.hidden = false;
  }
  if (
    /^\/(conversation|ai|github|markdown|python|latex|start|read)\//.test(location.pathname)
  ) {
    const save = () =>
      localStorage.setItem(
        key,
        JSON.stringify({
          title: document.title.split(" | ")[0],
          path: location.pathname + location.hash,
        }),
      );
    save();
    window.addEventListener("hashchange", save);
  }
} catch {}
if (document.querySelector("#search"))
  new PagefindUI({
    element: "#search",
    showImages: false,
    showSubResults: true,
  });
