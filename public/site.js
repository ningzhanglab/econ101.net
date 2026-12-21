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
for (const input of document.querySelectorAll("[data-filter]")) {
  input.closest("[hidden]").hidden = false;
  input.oninput = () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    for (const li of document.querySelectorAll("main .x-list li")) {
      const text = (li.textContent + " " + (li.dataset.terms || "")).toLowerCase();
      li.hidden = !text.includes(q);
      shown += !li.hidden;
    }
    document.querySelector("[data-filter-status]").textContent = q
      ? shown
        ? shown + " matches"
        : "No match on this page. Try the search box at the top."
      : "";
  };
}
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
    /^\/(conversation|ai|github|markdown|python|latex|start|read|course|examples|workflows)\//.test(last.path)
  ) {
    a.href = last.path;
    a.textContent = "Continue reading · " + last.title;
    a.hidden = false;
  }
  if (
    /^\/(conversation|ai|github|markdown|python|latex|start|read|course|examples|workflows)\//.test(location.pathname)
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

// Key terms: pointing at a phrase or its margin note lights up both.
for (const type of ["mouseover", "mouseout", "focusin", "focusout"])
  document.addEventListener(type, (e) => {
    const from = e.target.closest?.("[data-link]");
    if (!from) return;
    for (const el of document.querySelectorAll(`[data-link="${from.dataset.link}"]`))
      el.classList.toggle("lit", type === "mouseover" || type === "focusin");
  });

// The squares: one precomputed average per slider position.
for (const figure of document.querySelectorAll(".x-people")) {
  const values = JSON.parse(figure.dataset.slips);
  const slider = figure.querySelector("input");
  const codes = figure.querySelectorAll(".x-grid .code");
  slider.disabled = false;
  slider.addEventListener("input", () => {
    const k = Number(slider.value);
    codes.forEach((square, i) => square.classList.toggle("slipped", i < k));
    figure.querySelector("output").textContent = `${k} of ${codes.length}`;
    figure.querySelector("[data-n]").textContent = Number(figure.dataset.reported) + k;
    figure.querySelector("[data-mean]").textContent = "$" + values[k].toFixed(2);
  });
}
