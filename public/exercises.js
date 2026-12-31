// Only the plotted year and the associated examples change.
for (const select of document.querySelectorAll("figure select")) {
  select.onchange = () => {
    for (const g of select.closest("figure").querySelectorAll("[data-year]"))
      g.style.display = g.dataset.year === select.value ? "" : "none";
    for (const n of document.querySelectorAll("[data-current]"))
      n.textContent = select.value;
  };
}
for (const input of document.querySelectorAll("input[name=file]")) {
  input.onchange = () => {
    for (const p of document.querySelectorAll("[data-panel]"))
      p.hidden = p.dataset.panel !== input.value;
  };
}
const examples = document.querySelectorAll("input[name=example]");
for (const input of examples) {
  input.onchange = () => {
    for (const panel of document.querySelectorAll("[data-example]"))
      panel.hidden = panel.dataset.example !== input.value;
  };
  if (input.checked) input.onchange();
}
