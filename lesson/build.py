"""Bundle the supplied course template without runtime dependencies."""

from pathlib import Path
import os, re, json, html, sys

if __package__:
    from .search_index import records
    from .catalog import load
else:
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from search_index import records
    from catalog import load

D = Path(__file__).resolve().parent
template = (D / "template.html").read_text()
css = (
    template.split("<style>")[1]
    .split("</style>")[0]
    .replace(":root {", ":host {")
)
# Only the element selector. A plain replace also rewrote ".m-branch .body {".
css = re.sub(r"(?m)^(\s*)body \{", r"\1:host {", css)
header = template[
    template.index('<header class="topbar">') : template.index('    <div class="prog">')
]
header = re.sub(
    r'<nav class="topnav".*?</nav>',
    '<nav class="topnav" aria-label="Site"></nav>',
    header,
    flags=re.S,
)
header = header.replace('href="/"', 'href="./"').replace(
    "Search lessons and terms", "Search"
)
header = header.replace(
    'type="button" aria-pressed', 'aria-label="Focus mode" type="button" aria-pressed'
).replace('id="printBtn"', 'id="printBtn" aria-label="Print"')
header += '<div id="library"></div></aside><div class="backdrop" data-close-outline></div><div class="reader"><div class="content"><header class="span" id="opening"></header></div><div class="workspace"><div class="text"><slot></slot></div><aside id="notes" aria-label="Reading notes"></aside></div><div class="pager" id="next"></div></div></div>'


def catalogue(key, folder):
    pages = []
    skip = {"workflows.html"} if key == "github" else set()
    for f in sorted(folder.rglob("*.html")):
        rel = f.relative_to(folder).as_posix()
        if (
            f.name == "404.html"
            or (rel.startswith("downloads/") and rel != "downloads/index.html")
            or rel in skip
        ):
            continue
        if key == "hub" and rel.split("/")[0] in [
            "ai",
            "github",
            "markdown",
            "latex",
            "python",
        ]:
            continue
        doc = f.read_text()
        # Old addresses stay as pages that only send readers on. Don't list them.
        if key != "hub" and re.search(r'<meta[^>]+http-equiv=["\']refresh', doc, re.I):
            continue
        title = html.unescape(re.search("<title>(.*?)</title>", doc, re.S)[1]).strip()
        title = re.split(
            " [–—|] | · GitHub for Research| - Markdown for Research Notes| - LaTeX for Academic Writing",
            title,
        )[0]
        if key == "github" and rel == "course.html":
            title = "Practice simulator"
        pages.append([rel, title])
    pages.sort(key=lambda p: (p[0] != "index.html", p[0]))
    return course_order(key, folder, pages)


def course_order(key, folder, pages):
    """Put every page in one chapter, in the order set by the course's own catalog."""
    if key == "hub":
        return pages
    file = folder / "econ101.catalog.json"
    data = json.loads(file.read_text(encoding="utf-8")) if file.is_file() else {}
    paths = data.get("paths", {})
    # Every course opens with these five chapters, in this order. The rest are optional:
    # the course's catalog names them in "paths", in the order in which they appear.
    chapters = {"quick": "Quick Start", "beginner": "Beginner", "intermediate": "Intermediate", "advanced": "Advanced"}
    chapters |= {n: n.replace("-", " ").capitalize().replace(" ai", " AI") for n in paths if n not in chapters}
    groups = list(dict.fromkeys(["Overview", *chapters.values(), "Reference"]))

    def page(path):
        path = path.split("#")[0]
        return path + "index.html" if path.endswith("/") else path

    known = {item["id"]: page(item["path"]) for item in data.get("items", [])}
    homes = {"index.html": ("Overview", 0)}
    # A page listed in two chapters stays in the first one.
    for name, group in chapters.items():
        for item in paths.get(name, []):
            homes.setdefault(known[item], (group, len(homes)))
    # Pages the catalog does not list are still reachable, at the end of Reference.
    for path, _ in pages:
        homes.setdefault(path, ("Reference", len(homes)))
    ordered = sorted(pages, key=lambda row: (groups.index(homes[row[0]][0]), homes[row[0]][1]))
    return [[p, title, homes[p][0]] for p, title in ordered]


def local_index(key, folder):
    """Titles and headings for a standalone edition, which has no server index."""
    out = []
    for rel, *_ in catalogue(key, folder):
        for r in records(key, rel, (folder / rel).read_text(), rel):
            if r["h"]:
                out.append({**r, "x": ""})
    data = load(key, folder, folder) if (folder / "econ101.catalog.json").is_file() else None
    for item in data["items"] if data else []:
        out.append(dict(u=item["path"], t=item["title"], tool=key, kind=item["kind"], x=item["summary"], a=item["aliases"], l=item["literals"], c=1))
    return out


def bundle(key, items, local=()):
    return (
        (D / "reader.js")
        .read_text()
        .replace("CONFIG_TOKEN", json.dumps(items, ensure_ascii=False))
        .replace("KEY_TOKEN", json.dumps(key))
        .replace("LOCAL_TOKEN", json.dumps(list(local), ensure_ascii=False))
        .replace("ENGINE_TOKEN", (D / "search-engine.js").read_text())
        .replace("STYLE_TOKEN", json.dumps(css + (D / "shell.css").read_text()))
        .replace("BAR_TOKEN", json.dumps(header))
        .replace("NATIVE_TOKEN", json.dumps((D / "native.css").read_text()))
    ).replace("</script", "<\\/script")


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(
        description="Export one self-contained course reader"
    )
    parser.add_argument(
        "course", choices=["ai", "github", "python", "markdown", "latex"]
    )
    parser.add_argument(
        "site", type=Path, help="Path to the standalone rendered course"
    )
    parser.add_argument("output", type=Path, help="New JavaScript file")
    args = parser.parse_args()
    if not (args.site / "index.html").is_file():
        parser.error("Expected a built course containing index.html")
    entries = catalogue(args.course, args.site)
    args.output.write_text(
        bundle(args.course, {args.course: entries}, local_index(args.course, args.site)),
        encoding="utf-8",
    )
