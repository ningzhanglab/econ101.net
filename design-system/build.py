"""Build the four pages. Edit files in src, then run: python3 build.py"""
import base64
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
PAGES = {  # source: output. Add a line here for each new page.
    "starter.html": "Econ101-Starter.html",
    "library.html": "Econ101-Library.html",
    "lesson.html": "Econ101-Lesson.html",
    "numbered.html": "Econ101-Lesson-Numbered.html",
    "home.html": "Econ101-Home.html",
}


def read(name):
    return (SRC / name).read_text(encoding="utf-8")


def fonts():
    css = ""
    for path in sorted((ROOT / "fonts").glob("*.woff2")):
        family = {"source": "Source Serif 4", "jetbrains": "JetBrains Mono", "inter": "Inter"}[path.name.split("-")[0]]
        style = "italic" if "italic" in path.name else "normal"
        data = base64.b64encode(path.read_bytes()).decode()
        css += f'@font-face{{font-family:"{family}";font-style:{style};font-weight:200 800;font-display:swap;src:url(data:font/woff2;base64,{data}) format("woff2")}}\n'
    return css


logo = (ROOT / "logo/econ101-logo.svg").read_text(encoding="utf-8").strip()
logo = logo.replace('role="img" aria-label="Econ101"', 'aria-hidden="true"')  # the link has the name
icon = (ROOT / "logo/favicon.svg").read_bytes()
favicon = "data:image/svg+xml;base64," + base64.b64encode(icon).decode()

css = fonts() + read("tokens.css") + read("base.css") + read("components.css")
shared = read("reader.js") + "\n" + read("components.js")
before, after = read("library.js").split("//SPLIT\n")
for source, output in PAGES.items():
    script = before + shared + after if source == "library.html" else shared
    page = read(source)
    links = re.findall(r'<section id="([^"]+)"[^>]*>\s*<h2>(.*?)</h2>', page, re.S)
    page = page.replace("{{contents}}", "".join(f'<a href="#{i}">{t}</a>' for i, t in links))
    # In numbered lessons {{no:id}} becomes the number of that section, such as 4.1.2.
    prefix = re.search(r"--no:'([^']*)'", page)
    for position, (i, _) in enumerate(links, 1):
        page = page.replace("{{no:" + i + "}}", (prefix[1] if prefix else "") + str(position))
    for key, value in {**json.loads(read("icons.json")), "logo": logo, "favicon": favicon, "css": css, "home": read("home.css"), "js": script}.items():
        page = page.replace("{{" + key + "}}", value)
    assert "{{" not in page, source
    (ROOT / output).write_text(page, encoding="utf-8")
    print(output)
