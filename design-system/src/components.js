// Each block runs only when its component is on the page.
// Slider
if (one("#slips")) {
  const S = [21.09,20.6,20.12,19.64,19.17,18.7,18.23,17.76,17.31,16.85,16.4,15.95,15.5,15.06,14.62,14.19,13.75,13.33,12.9,12.48,12.06,11.64];
  const r = one("#slips"), slide = () => {
    const n = +r.value;
    one("#slipn").textContent = n + " of 21";
    one("#slipm").textContent = "$" + S[n].toFixed(2);
    one("#slipt").textContent = "average of " + (246 + n) + " numbers, " + (n ? n + " of them code" + (n > 1 ? "s" : "") : "all of them wages");
    r.style.setProperty("--p", (n / 21) * 100 + "%");
    one("#slide").classList.toggle("bad", n > 0);
  };
  r.oninput = slide; slide();
}
// Three places
if (one("[name=pl]")) {
  const P = [["New line is here", "Shown as a change", "Still the old version"], ["New line is here", "In the history", "Still the old version"], ["New line is here", "In the history", "New line is here"]];
  const on = [[1, 0, 0], [1, 1, 0], [1, 1, 1]];
  const place = () => { const k = +one("[name=pl]:checked").value; all(".three .st").forEach((e, i) => { e.textContent = P[k][i]; e.classList.toggle("on", !!on[k][i]); e.parentElement.classList.toggle("has", !!on[k][i]); }); };
  all("[name=pl]").forEach((e) => (e.onchange = place)); place();
}
// Write and preview
if (one("#md")) {
  // Headings, lists and bold only. Text goes in as text, never as HTML.
  const draw = () => {
    const out = one("#mdout"); out.replaceChildren(); let ul = null;
    for (const line of one("#md").value.split("\n")) {
      const m = /^(#{1,2}|[-*])\s+(.*)$/.exec(line);
      if (!line.trim()) { ul = null; continue; }
      const li = m && !m[1].startsWith("#");
      const el = document.createElement(!m ? "p" : li ? "li" : m[1].length === 1 ? "h4" : "h5");
      (m ? m[2] : line).split(/(\*\*[^*]+\*\*)/).forEach((t) => {
        if (/^\*\*.+\*\*$/.test(t)) { const b = document.createElement("strong"); b.textContent = t.slice(2, -2); el.append(b); } else el.append(t);
      });
      if (li) { if (!ul) out.append((ul = document.createElement("ul"))); ul.append(el); } else { ul = null; out.append(el); }
    }
  };
  one("#md").oninput = draw; draw();
}
// Slider with a chart and text
if (one("#w6")) {
  const r = one("#w6"), x = (v) => 20 + (v / 60) * 560;
  const f = () => {
    const v = +r.value, m = (100 + v) / 6;
    r.style.setProperty("--p", (v / 60) * 100 + "%");
    one("#w6o").textContent = one("#w6a").textContent = "$" + v;
    one("#w6b").textContent = "$" + m.toFixed(2);
    one("#w6t").textContent = "average $" + m.toFixed(2);
    one("#w6d").setAttribute("cx", x(v));
    one("#w6m").setAttribute("transform", `translate(${x(m)} 0)`);
  };
  r.oninput = f; f();
}
// Word cards
{
  all(".gloss").forEach((g) => {
    const t = g.querySelector(".tip"), show = () => {
      g.classList.remove("off");
g.style.setProperty("--dx", "0px");
      requestAnimationFrame(() => {
        const over = t.getBoundingClientRect().right + 16 - document.documentElement.clientWidth;
        if (over > 0) g.style.setProperty("--dx", -over + "px");
      });
    };
    addEventListener("resize", show);
    g.addEventListener("mouseenter", show);
    g.addEventListener("focusin", show);
    g.onkeydown = (e) => { if (e.key === "Escape") g.classList.add("off"); };
  });
}
