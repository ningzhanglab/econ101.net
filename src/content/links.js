// Deep links by stable ID. A tool catalog wins over the hub fallback.
// assemble.py verifies every resulting page and fragment in the built site.
import fs from "node:fs";
import map from "../../course-map.json";

const catalog = {};
for (const tool of ["ai", "github", "markdown", "python", "latex"]) {
  const file = `.courses/${tool}/econ101.catalog.json`;
  if (!fs.existsSync(file)) continue;
  for (const item of JSON.parse(fs.readFileSync(file, "utf8")).items)
    catalog[item.id] = `/${tool}/` + item.path.replace(/(^|\/)index\.html(?=$|#)/, "$1");
}

export function link(id) {
  const url = catalog[id] || map.links[id];
  if (!url) throw new Error("Unknown link ID " + id);
  return url;
}
