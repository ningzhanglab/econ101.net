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
