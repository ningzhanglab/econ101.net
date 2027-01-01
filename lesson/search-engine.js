// Ranking shared by the top bar and the search page. Records:
// {u url, t page title, h section, tool, kind, x text, a aliases[], l literals[], c curated}
function econSearch(index, raw, filter = {}) {
  const norm = (s) => String(s || "").toLowerCase().replace(/−/g, "-").replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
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
