"""Integrate generated sites without changing their learning content."""

from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote
import json, re, shutil

out = Path("dist")
shutil.copy("logo.svg", out)
courses = json.loads(Path("courses.json").read_text())
bar = """<div class="econ-nav" role="navigation" aria-label="Econ101" data-pagefind-ignore>
<a href="/">Econ101</a><a href="/start/">Project</a><a href="/guides/">Guides</a>
<a href="/reference/">Reference</a><a href="/search/">Search</a></div>"""
head = """<script defer src="/site.js"></script>
<style>.econ-nav{background:#fafaf7;color:#21645a;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 2vw;padding:8px 2%;border-bottom:1px solid #d9dfd8}
.econ-nav a{color:inherit!important;font:600 clamp(12px,2vw,15px)/1.5 system-ui;text-decoration:none}
.econ-nav a:first-child{font:600 clamp(16px,2vw,21px) Georgia,serif}
.econ-nav a:hover{text-decoration:underline}</style>"""
for name in courses:
    root = out / name
    src = Path(".courses") / name
    if name == "github":
        shutil.copytree(src / "assets", root / "assets")
        for f in [
            "index.html",
            "course.html",
            "workflows.html",
            "help.html",
            "LICENSE",
        ]:
            shutil.copy(src / f, root)
    else:
        shutil.copytree(src, root)
    for f in root.rglob("*.html"):
        if "downloads" in f.parts:
            continue
        html = f.read_text()
        for slug, item in courses.items():
            origin = "https://ningzhanglab.github.io/" + item["repo"] + "/"
            html = html.replace('href="' + origin, 'href="/' + slug + "/")
        html = re.sub(r'<link[^>]*rel="canonical"[^>]*>', "", html)
        html = html.replace("</head>", head + "</head>", 1)
        where = (
            r'<header id="quarto-header"[^>]*>'
            if 'id="quarto-header"' in html
            else r"<body\b[^>]*>"
        )
        html = re.sub(where, lambda m: m[0] + bar, html, count=1)
        f.write_text(html)
    sitemap = root / "sitemap.xml"
    if sitemap.exists():
        import gzip

        origin = "https://ningzhanglab.github.io/" + courses[name]["repo"] + "/"
        sitemap.write_text(
            sitemap.read_text().replace(origin, "https://econ101.net/" + name + "/")
        )
        (root / "sitemap.xml.gz").write_bytes(gzip.compress(sitemap.read_bytes()))

import subprocess

subprocess.run(["node_modules/.bin/pagefind", "--site", "dist"], check=True)


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
        self.ids = set()

    def handle_starttag(self, tag, items):
        a = dict(items)
        if "id" in a:
            self.ids.add(a["id"])
        for key in ("href", "src"):
            if a.get(key) and tag != "base":
                self.refs.append(a[key])


pages = {}
for f in out.rglob("*.html"):
    p = Links()
    p.feed(f.read_text())
    pages[f] = p
errors = set()
for f, p in pages.items():
    if f.name == "404.html":
        continue
    for ref in p.refs:
        url = urlsplit(urljoin("/" + f.relative_to(out).as_posix(), ref))
        if url.netloc or url.scheme:
            continue
        target = out / unquote(url.path).lstrip("/")
        if target.is_dir():
            target /= "index.html"
        if not target.is_file():
            errors.add(f"{f}: missing {target}")
        elif (
            url.fragment
            and target in pages
            and unquote(url.fragment) not in pages[target].ids
        ):
            if f.relative_to(out).parts[0] not in courses:
                errors.add(f"{f}: missing {ref}")
if errors:
    raise SystemExit("\n".join(sorted(errors)))
print("Checked", len(pages), "pages")
