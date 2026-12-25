// A query from the homepage supplies content only. The kit owns its page finder.
(async () => {
  const query = new URLSearchParams(location.search).get("q")?.trim();
  const target = document.querySelector("[data-search-results]");
  if (!query || !target) return;
  const status = document.createElement("p");
  target.append(status);
  try {
    const response = await fetch("/search-index.json");
    if (!response.ok) throw new Error("Index unavailable");
    const matches = econSearch(await response.json(), query).slice(0, 30);
    status.textContent = matches.length
      ? "Results for “" + query + "”"
      : "No results for “" + query + "”. Browse the index below.";
    const ul = document.createElement("ul");
    for (const r of matches) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = r.u;
      a.textContent = [r.t, r.h].filter(Boolean).join(" · ");
      // Name the guide, then say what the page answers.
      const guide = { ai: "AI", github: "GitHub", markdown: "Markdown", python: "Python", latex: "LaTeX" }[r.tool] || "Econ101";
      const about = (r.s || "").trim();
      li.append(a, " " + guide + (about ? ". " + (about.length > 140 ? about.slice(0, 140).replace(/\s+\S*$/, "") + "…" : about) : ""));
      ul.append(li);
    }
    target.append(ul);
  } catch {
    status.textContent = "Search is unavailable. Browse the index below.";
  }
})();
