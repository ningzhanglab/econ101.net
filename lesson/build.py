"""Bundle the supplied course template without runtime dependencies."""

from pathlib import Path
import re, json, html

D = Path(__file__).resolve().parent
template = (D / "template.html").read_text()
css = (
    template.split("<style>")[1]
    .split("</style>")[0]
    .replace(":root {", ":host {")
    .replace("body {", ":host {")
)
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
    for f in sorted(folder.rglob("*.html")):
        rel = f.relative_to(folder).as_posix()
        if (
            f.name == "404.html"
            or rel.startswith("downloads/")
            or (
                key == "github"
                and rel not in ["index.html", "course.html", "help.html"]
            )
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
        title = html.unescape(re.search("<title>(.*?)</title>", doc, re.S)[1]).strip()
        title = re.split(
            " [–—|] | - Markdown for Research Notes| - LaTeX for Academic Writing",
            title,
        )[0]
        pages.append([rel, title])
    return sorted(pages, key=lambda p: (p[0] != "index.html", p[0]))


def bundle(key, items):
    return (
        (D / "reader.js")
        .read_text()
        .replace("CONFIG_TOKEN", json.dumps(items, ensure_ascii=False))
        .replace("KEY_TOKEN", json.dumps(key))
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
        bundle(args.course, {args.course: entries}), encoding="utf-8"
    )
