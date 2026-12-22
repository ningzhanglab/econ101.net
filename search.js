// Ranking shared by the top bar and the search page. Records:
// {u url, t page title, h section, tool, kind, x text, a aliases[], l literals[], c curated}
function econSearch(index, raw, filter = {}) {
  const norm = (s) => String(s || "").toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
  const q = norm(raw);
  if (!q) return [];
  const stop = new Set(["a", "an", "the", "my", "is", "i", "to", "in", "of"]);
  const all = q.split(" ");
  const words = all.filter((w) => !stop.has(w));
  const tokens = words.length ? words : all;
  const scored = [];
  for (const r of index) {
    if (filter.tool && r.tool !== filter.tool) continue;
    if (filter.kind && r.kind !== filter.kind) continue;
    const head = norm(r.t + " " + (r.h || ""));
    const aliases = (r.a || []).map(norm);
    const literals = (r.l || []).map(norm);
    const names = head + " " + aliases.join(" ") + " " + literals.join(" ");
    const body = norm(r.x);
    let score = 0;
    if (literals.includes(q) || aliases.includes(q)) score = 1000;
    else if (q.length > 2 && (aliases.some((x) => x.includes(q)) || literals.some((x) => x.includes(q)))) score = 700;
    else if (q.length > 1 && head.includes(q)) score = 500;
    else if (tokens.every((w) => w.length > 1 && names.includes(w))) score = 300;
    else if (q.length > 1 && body.includes(q)) score = 200;
    else if (tokens.every((w) => w.length > 1 && (body.includes(w) || names.includes(w)))) score = 80;
    if (!score) continue;
    if (r.c) score += 50;
    if (r.kind === "error") score += 20;
    if (r.h && norm(r.h).includes(q)) score += 40;
    scored.push([score, r]);
  }
  scored.sort((a, b) => b[0] - a[0] || a[1].u.length - b[1].u.length);
  const seen = new Map();
  const out = [];
  for (const [, r] of scored) {
    const page = r.u.split("#")[0];
    if (out.some((x) => x.u === r.u) || (seen.get(page) || 0) >= 2) continue;
    seen.set(page, (seen.get(page) || 0) + 1);
    out.push(r);
  }
  return out;
}
// /search/ page. The query stays in the browser.
(() => {
  function start() {
    const form = document.querySelector("#search");
    if (!form) return;
    const list = document.querySelector("[data-search-results]");
    const status = document.querySelector("[data-search-status]");
    const names = { hub: "Econ101", ai: "AI", github: "GitHub", markdown: "Markdown", python: "Python", latex: "LaTeX" };
    const params = new URLSearchParams(location.search);
    for (const key of ["q", "tool", "kind"]) form.elements[key].value = params.get(key) || "";
    let index;
    function show() {
      const q = form.elements.q.value.trim();
      const filter = { tool: form.elements.tool.value, kind: form.elements.kind.value };
      history.replaceState(null, "", q ? "?" + new URLSearchParams(Object.entries({ q, ...filter }).filter((e) => e[1])) : location.pathname);
      list.textContent = "";
      if (!index) return;
      if (!q) return void (status.textContent = "");
      const found = econSearch(index, q, filter).slice(0, 30);
      for (const r of found) {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = r.u;
        a.textContent = r.h ? r.t + " › " + r.h : r.t;
        const meta = document.createElement("small");
        meta.textContent = names[r.tool] + " · " + r.kind;
        const text = document.createElement("span");
        const at = r.x.toLowerCase().indexOf(q.toLowerCase());
        text.textContent = r.s || (at > 60 ? "…" : "") + r.x.slice(Math.max(0, at - 60), Math.max(0, at - 60) + 180);
        li.append(a, meta, text);
        list.append(li);
      }
      status.textContent = found.length ? found.length + " results" : "No results for “" + q + "”. Check the spelling, clear the filters or browse Reference.";
      if (!found.length) {
        const li = document.createElement("li");
        const clear = document.createElement("button");
        clear.type = "button";
        clear.textContent = "Clear filters";
        clear.onclick = () => { form.elements.tool.value = form.elements.kind.value = ""; show(); };
        const browse = document.createElement("a");
        browse.href = "/reference/";
        browse.textContent = "Browse Reference";
        li.append(clear, " ", browse);
        list.append(li);
      }
    }
    form.addEventListener("input", show);
    form.addEventListener("submit", (e) => { e.preventDefault(); show(); });
    status.textContent = "Loading the index…";
    fetch("/search-index.json")
      .then((r) => { if (!r.ok) throw Error(r.status); return r.json(); })
      .then((data) => { index = data; status.textContent = ""; show(); })
      .catch(() => { status.textContent = "The search index did not load. Reload the page, or use Reference."; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
