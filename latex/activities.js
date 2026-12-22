/* "Try it" controls. Every picture shown was compiled from the edited example.
 * Without scripts the controls stay hidden and the default picture remains. */
(() => {
  function setUp(box) {
    const controls = box.querySelector(".try-controls");
    if (!controls || box.dataset.ready) return;
    box.dataset.ready = "1";
    const range = controls.querySelector("input[type=range]");
    const blank = controls.querySelector("input[type=checkbox]");
    const image = box.querySelector("img");
    const steps = range.dataset.steps.split(",");
    const update = () => {
      const width = steps[range.value];
      const stacked = blank.checked || Number(width) >= 50;
      const why = blank.checked ? "The empty line starts a new paragraph, so" : `At 0.${width}`;
      controls.querySelector("output").textContent = `0.${width}\\textwidth`;
      range.setAttribute("aria-valuetext", `0.${width} of the text width`);
      range.disabled = blank.checked;
      image.src = box.dataset.slider + (blank.checked ? "blank" : "w" + width) + ".png";
      image.alt = "Compiled result: " + (stacked ? "the second panel is below the first" : "two panels in one row");
      box.querySelector(".try-verdict").textContent =
        `${why} the two panels ${stacked ? "stack on two rows." : "share one row."}`;
    };
    range.addEventListener("input", update);
    blank.addEventListener("change", update);
    controls.hidden = false;
  }
  document.querySelectorAll(".try[data-slider]").forEach(setUp);})();