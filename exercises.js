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

// Keep the example readable without JavaScript. User input only becomes text.
(() => {
  for (const box of document.querySelectorAll("[data-draft]")) {
    const find = (selector) => box.querySelector(selector);
    const fields = [...box.querySelectorAll('input[type="text"]')];
    const output = find("[data-document]");
    const status = find('[role="status"]');
    const save = find("[data-save]");
    const copy = find("[data-clipboard]");
    function update() {
      const missing = fields.find((field) => !field.value.trim());
      fields.forEach((field, index) => {
        find('[data-field="' + index + '"]').textContent = field.value.trim() || "[missing]";
        field.setAttribute("aria-invalid", String(!field.value.trim()));
      });
      find("[data-mode]").textContent = find("input:checked").value;
      save.disabled = copy.disabled = Boolean(missing);
      status.textContent = missing ? "Complete this field: " + missing.labels[0].textContent : "";
    }
    box.addEventListener("input", update);
    // Browsers can restore form controls after the page scripts have run.
    window.addEventListener("pageshow", () => requestAnimationFrame(update));
    find("[data-defaults]").onclick = () => {
      for (const field of fields) field.value = field.defaultValue;
      find("input[checked]").checked = true;
      update();
      status.textContent = "Example restored.";
    };
    const draft = () => output.innerText + "\n";
    save.onclick = () => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(new Blob([draft()], { type: "text/markdown;charset=utf-8" }));
      link.download = box.dataset.draft;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    };
    copy.onclick = async () => {
      const text = draft();
      try {
        await navigator.clipboard.writeText(text);
        if (text === draft()) status.textContent = "Draft copied.";
      } catch {
        if (text !== draft()) return;
        const range = document.createRange();
        range.selectNodeContents(output);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Use your device’s Copy command on the selected draft or download it.";
      }
    };
    update();
    find("[data-editor]").hidden = find("[data-actions]").hidden = false;
  }

  // The lesson's excess demand is strictly decreasing across the bracket.
  for (const box of document.querySelectorAll("[data-solver]")) {
    const slider = box.querySelector("input");
    const starts = JSON.parse(box.querySelector("script").textContent).show.count;
    const trace = box.querySelector("[data-trace]");
    const rows = trace.querySelector("tbody");
    const demand = (price) => 100 * Math.exp(-0.1 * price);
    const gap = (price) => demand(price) - 20 - 2 * price;
    function solve() {
      let low = 0, high = 40, price = starts[slider.valueAsNumber];
      rows.replaceChildren();
      function record(step) {
        const row = rows.insertRow();
        for (const value of [step, price.toFixed(5), gap(price).toFixed(5)])
          row.insertCell().textContent = value;
      }
      record("Start");
      for (let step = 1; step <= 20 && Math.abs(gap(price)) >= 0.001; step++) {
        if (gap(price) > 0) low = price;
        else high = price;
        const proposal = price - gap(price) / (-0.1 * demand(price) - 2);
        const safe = proposal > low && proposal < high;
        price = safe ? proposal : (low + high) / 2;
        record(safe ? "Newton" : "Bisect");
      }
      trace.querySelector("[aria-live]").textContent = Math.abs(gap(price)) < 0.001
        ? "Gap target met in " + (rows.rows.length - 1) + " steps. Check the last row before rounding."
        : "Step limit reached. The gap is still too large.";
    }
    slider.addEventListener("input", solve);
    window.addEventListener("pageshow", () => requestAnimationFrame(() => {
      slider.dispatchEvent(new Event("input"));
    }));
    solve();
    trace.hidden = false;
  }
})();
