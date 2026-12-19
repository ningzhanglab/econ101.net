"""Integrate generated sites without changing their learning content."""

from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote
import json, re, shutil

out = Path("dist")
shutil.copy("logo.svg", out)
courses = json.loads(Path("courses.json").read_text())
from design import font_css, navigation, integrate

(out / "reader.css").write_text(font_css(out) + Path("src/reader.css").read_text())
for page in out.rglob("*.html"):
    html = page.read_text().replace(
        "</head>", '<link rel="stylesheet" href="/reader.css"></head>'
    )
    html = re.sub(
        r"<header data-pagefind-ignore>.*?</header>",
        lambda _: navigation(None, page.parent.name),
        html,
        count=1,
        flags=re.S,
    )
    page.write_text(html)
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
        html = integrate(html, name, f == root / "index.html")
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
from lesson.build import catalogue, bundle

# Install the shell only on reading pages, never inside student downloads.
books = {key: catalogue(key, out / key) for key in courses}
books["hub"] = catalogue("hub", out)
(out / "textbook.js").write_text(bundle("hub", books))
for page in out.rglob("*.html"):
    if "downloads" in page.parts and "python" in page.parts:
        continue
    if page.name == "404.html":
        continue
    doc = page.read_text().replace(
        "</head>", '<script defer data-textbook src="/textbook.js"></script></head>', 1
    )
    page.write_text(doc)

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
