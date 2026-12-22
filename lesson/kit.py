"""Adapt the approved kit to a shadow root. Keep the hub homepage separate."""
import base64
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
KIT = HERE.parent / "design-system"
SRC = KIT / "src"


def read(name):
    return (SRC / name).read_text(encoding="utf-8")


def shell():
    page = read("starter.html")
    bar = page[page.index('<header class="bar">'):page.index('<div class="page">')]
    for key, svg in json.loads(read("icons.json")).items():
        bar = bar.replace("{{" + key + "}}", svg)
    bar = bar.replace('class="bar"', 'class="bar topbar"').replace('class="site"', 'class="site topnav"')
    bar = bar.replace('id="menu"', 'id="menu" data-open-outline').replace("Search this page", "Search")
    # Keep the adapter's long-standing public selectors.
    bar = bar.replace('id="focus"', 'id="focusBtn"').replace('id="print"', 'id="printBtn"')
    dialogs = page[page.index('<dialog id="drawer"'):page.index('<script>{{js}}')]
    dialogs = (dialogs.replace('id="drawer"', 'id="drawer" class="outline"')
               .replace('"query"', '"q"').replace('id="results"', 'id="results" class="results"')
               .replace('Search this page', 'Search').replace('Page search', 'Search'))
    return bar + """
<div class="page">
<aside id="rail"><nav aria-label="Contents" id="library"></nav></aside>
<main id="lesson"><header class="intro" id="opening"></header>
<div class="workspace"><slot></slot></div>
<nav class="pager" id="next" aria-label="Chapters"></nav></main></div>
""" + dialogs


def styles():
    css = (read("tokens.css").replace(":root", ":host") +
           read("base.css").replace("body{", ":host{").replace("#query", "#q")
           .replace("#focus span", "#focusBtn span").replace("#print span", "#printBtn span"))
    return css + (HERE / "kit.css").read_text()


def native(integrated):
    fonts = ""
    for path in sorted((KIT / "fonts").glob("*.woff2")):
        name = {"source": "Source Serif 4", "jetbrains": "JetBrains Mono", "inter": "Inter"}[path.name.split("-")[0]]
        face = "italic" if "italic" in path.name else "normal"
        src = "/design-fonts/" + path.name if integrated else "data:font/woff2;base64," + base64.b64encode(path.read_bytes()).decode()
        fonts += f'@font-face{{font-family:"{name}";font-style:{face};font-weight:200 800;font-display:swap;src:url({src}) format("woff2")}}\n'
    widgets = read("base.css") + read("components.css")
    return (fonts + read("tokens.css").replace(":root", "body.reading-edition")
            + (HERE / "kit-content.css").read_text()
            + "\n@scope ([data-econ-kit]) {\n" + widgets + "\n}\n")


def components():
    """Reuse kit behavior only inside explicitly marked course content."""
    reader = read("reader.js")
    notes = reader[reader.index("const pairs ="):reader.index('one("#focus").onclick')]
    controls = reader[reader.index('all("[data-copy]")'):]
    return """
    const scope = '[data-econ-kit] ';
    const all = selector => Array.from(host.querySelectorAll(scope + selector));
    const one = selector => host.querySelector(scope + selector);
    const compact = matchMedia("(max-width:1099px)");
    """ + notes + """
    $("#focusBtn").addEventListener("click", () => {
      pairs.forEach(p => p.anchor.disabled = host.hasAttribute("focused"));
      pinned = null;
      show();
    });
    """ + controls + read("components.js")
