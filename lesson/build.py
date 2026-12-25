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
    if key == "ai":
        order = native_order(folder)
        pages.sort(key=lambda p: order.get(p[0], len(order)))
    return course_order(key, folder, pages)


def course_order(key, folder, pages):
    """A page has one sidebar home even if several learning paths use it."""
    if key == "hub":
        return pages
    file = folder / "econ101.catalog.json"
    data = json.loads(file.read_text(encoding="utf-8")) if file.is_file() else {}
    # Every course opens with these five chapters, in this order. The rest are optional:
    # the course's catalog names them in "paths", in the order in which they appear.
    core = ("Overview", "Quick Start", "Beginner", "Intermediate", "Advanced")
    extra = {n: n.replace("-", " ").capitalize().replace(" ai", " AI")
             for n in data.get("paths", {}) if n not in ("quick", "beginner", "intermediate", "advanced")}
    groups = core + tuple(extra.values())
    groups += tuple(n for n in ("Examples", "Reference") if n not in groups)
    homes = {}

    def assign(group, paths):
        for path in paths:
            homes.setdefault(path, (group, len(homes)))

    def page(path):
        path = path.split("#")[0]
        return path + "index.html" if path.endswith("/") else path

    # Explicit landing pages and exceptions take precedence over reused exercises.
    assign("Overview", ["index.html"])
    known = {item["id"]: page(item["path"]) for item in data.get("items", [])}
    for name, group in extra.items():
        if name not in ("examples", "reference"):
            assign(group, (known[i] for i in data["paths"][name]))
    if key != "hub" and "reference" in data.get("paths", {}):
        # The course's catalog lists every page in reading order.
        for name, group in [*zip(("quick", "beginner", "intermediate", "advanced"), core[1:]), *extra.items()]:
            assign(group, (known[i] for i in data["paths"].get(name, [])))
    elif key == "python":
        assign("Quick Start", ["lessons/index.html"])
        # Keep numbered chapters together, including lessons used in multiple paths.
        for part, group in enumerate(("Quick Start", "Beginner", "Intermediate",
                                      "Intermediate", "Advanced", "Advanced")):
            assign(group, sorted(p for p, _ in pages if p.startswith(f"lessons/{part:02}-")))
        assign("Examples", ["projects/index.html"])
        assign("Reference", ["reference/index.html", "reference/cheat-sheet.html",
                             "reference/errors.html", "topics/index.html"])
    elif key == "github":
        # A catalog without those lists keeps the earlier order.
        assign("Quick Start", ["course.html"])
        assign("Beginner", ["learn.html"])
        assign("Examples", ["examples.html", "lessons/practice.html"])
        assign("Reference", ["help.html", "topics.html", "lessons/ai-prompts.html"])
    elif key == "ai":
        assign("Quick Start", ["00_Start_Here/index.html", "00_Start_Here/Quick_Start.html",
                               "00_Start_Here/First_Task_In_15_Minutes.html"])
        assign("Beginner", ["00_Start_Here/Learn.html"])
        assign("Intermediate", ["01_Setup_Guides/index.html", "01_Setup_Guides/Choose_Your_Tools.html",
                                "01_Setup_Guides/Privacy_And_Data.html", "02_RA_Workflows/index.html"])
        assign("Examples", ["03_Templates/Examples.html", "walkthroughs/worked-example.html"])
        assign("Reference", ["03_Templates/Reference.html", "03_Templates/Cheat_Sheet.html",
                             "00_Start_Here/Troubleshooting.html", "03_Templates/Prompt_Library.html",
                             "00_Start_Here/Glossary.html", "00_Start_Here/Topics.html"])
    elif key == "markdown":
        assign("Beginner", ["learn/index.html"])
        assign("Advanced", ["deep/index.html"])
        assign("Examples", ["examples/index.html", "start-here/exercises/index.html"])
        assign("Reference", ["reference/index.html", "cheat-sheets/simple/index.html",
                             "cheat-sheets/advanced/index.html", "start-here/troubleshooting/index.html",
                             "start-here/glossary/index.html", "topics/index.html"])
    elif key == "latex":
        assign("Quick Start", ["first-document/index.html", "setup/index.html"])
        assign("Beginner", ["learn/index.html", "learn/path/index.html"])
        assign("Advanced", ["go-deeper/index.html"])
        assign("Examples", ["examples/index.html"])
        assign("Reference", ["cheatsheet/index.html", "learn/troubleshooting/index.html",
                             "reference/commands/index.html", "reference/glossary/index.html"])

    items = data.get("items", [])
    assign("Examples", sorted(p for p, _ in pages if p.startswith(
        ("examples/", "projects/", "03_Templates/Example_"))))
    for group, name in zip(groups[1:5], ("quick", "beginner", "intermediate", "advanced")):
        assign(group, (known[i] for i in data.get("paths", {}).get(name, [])))
    if key == "ai":
        for group, slugs in [
            ("Beginner", "start first-hour asking-well checking ground-rules mistakes"),
            ("Intermediate", "choose-tools privacy chat-project sources literature-review writing"),
            ("Advanced", "coding-agent data-and-code replication"),
        ]:
            assign(group, (f"walkthroughs/{slug}.html" for slug in slugs.split()))
    for item in items:
        level = item.get("level", "").title()
        kind = item["kind"]
        if kind == "example":
            assign("Examples", [known[item["id"]]])
        elif level in groups[2:5] and (kind in ("lesson", "topic") or item["path"].startswith(("learn/part-", "handbooks/"))):
            assign(level, [known[item["id"]]])
    # Unlisted supporting pages still remain reachable.
    assign("Reference", (p for p, _ in pages))
    ordered = sorted(pages, key=lambda row: (groups.index(homes[row[0]][0]), homes[row[0]][1]))
    return [[p, title, homes[p][0]] for p, title in ordered]


def native_order(folder):
    """Reading order from the longest sidebar the course itself renders."""
    best = []
    for f in sorted(folder.rglob("*.html")):
        block = re.search(r'<aside class="sidebar">(.*?)</aside>', f.read_text(), re.S)
        if not block:
            continue
        links = []
        for href in re.findall(r'href="([^"#?:]+\.html)"', block[1]):
            target = os.path.normpath(os.path.join(f.parent.relative_to(folder).as_posix(), href))
            if target not in links:
                links.append(target)
        if len(links) > len(best):
            best = links
    return {path: i for i, path in enumerate(best)}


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
