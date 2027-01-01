"""Integrate generated sites without changing their learning content."""

from collections import Counter
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlsplit, unquote
import hashlib, json, re, shutil, subprocess, sys
from html import unescape

out = Path("dist")
shutil.copy("logo.svg", out)
shutil.copytree("design-system/fonts", out / "design-fonts", dirs_exist_ok=True)
courses = json.loads(Path("courses.json").read_text())
from design import font_css, navigation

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
    # prepare.py decides which GitHub files are staged.
    shutil.copytree(src, root, dirs_exist_ok=name == "github")
    for f in root.rglob("*.html"):
        if "downloads" in f.parts and f != root / "downloads/index.html":
            continue
        html = f.read_text()
        for slug, item in courses.items():
            origin = "https://ningzhanglab.github.io/" + item["repo"] + "/"
            html = html.replace('href="' + origin, 'href="/' + slug + "/")
        html = re.sub(r'<link[^>]*rel="canonical"[^>]*>', "", html)
        if f.name == "404.html":
            # A nested 404 is served under the course prefix.
            # Upstream builds this page for its own base path, /Repo-Name/,
            # which also appears in its inline search configuration.
            html = re.sub(rf'(["\'])/{re.escape(courses[name]["repo"])}(?=[/"\'])', rf"\1/{name}", html)
            html = re.sub(r'(href|src)="/(assets|stylesheets|javascripts)/', rf'\1="/{name}/\2/', html)

        f.write_text(html)
    sitemap = root / "sitemap.xml"
    if sitemap.exists():
        import gzip

        origin = "https://ningzhanglab.github.io/" + courses[name]["repo"] + "/"
        sitemap.write_text(
            sitemap.read_text().replace(origin, "https://econ101.net/" + name + "/")
        )
        (root / "sitemap.xml.gz").write_bytes(gzip.compress(sitemap.read_bytes()))

from lesson.build import catalogue, bundle, local_index

# Regenerate the downloadable Python reader from the actual Quarto output.
# The source snapshot also supports checkout-only use before the first build.
native = Path(".courses/python")
(out / "python/textbook.js").write_text(
    bundle("python", {"python": catalogue("python", native)}, local_index("python", native)),
    encoding="utf-8",
)
from lesson.catalog import load
from lesson.research import build as build_research
from lesson.search_index import records

# Tool catalogs are optional. A broken one stops the release here.
catalogs = {name: load(name, Path(".courses") / name, out / name) for name in courses}

catalogs["research"] = build_research(out)

def public_url(rel):
    return "/" + re.sub(r"(^|/)index\.html$", r"\1", rel)


# One record per section, built before the shell is added to any page.
index = []
for page in sorted(out.rglob("*.html")):
    rel = page.relative_to(out).as_posix()
    parts = page.relative_to(out).parts
    tool = parts[0] if parts[0] in courses else "hub"
    local = "/".join(parts[1:]) if tool != "hub" else rel
    if (
        page.name == "404.html"
        or ("downloads" in parts and local != "downloads/index.html")
        or local.startswith("search/")
        or (tool == "github" and local == "workflows.html")
        or (tool != "hub" and 'http-equiv="refresh"' in page.read_text())
    ):
        continue
    index += records(tool, local, page.read_text(), public_url(rel))

overlay = json.loads(Path("course-map.json").read_text())
for entry in overlay["lookups"]:
    index.append(
        dict(u=entry["url"], t=entry["title"], h="", tool=entry["tool"], kind="reference",
             x=entry["summary"], s=entry["summary"], a=entry["terms"], l=entry["terms"], c=1)
    )
for block in re.finditer(r'<div id="([^"]+)">\s*<dt>(.*?)<small>(.*?)</small></dt>\s*<dd>(.*?)</dd>', (out / "glossary/index.html").read_text(), re.S):
    ident, term, where, meaning = (unescape(re.sub(r"<[^>]+>", "", g)).strip() for g in block.groups())
    index.append(
        dict(u="/glossary/#" + ident, t="Glossary", h=term, tool="hub", kind="reference",
             x=where + " " + meaning, s=meaning, a=[term], l=[], c=1)
    )
for name, data in catalogs.items():
    for item in data["items"] if data else []:
        index.append(
            dict(u=public_url(name + "/" + item["path"]), t=item["title"], h="", tool="hub" if name == "research" else name,
                 kind=item["kind"], x=item["summary"] + " " + " ".join(item["topics"]),
                 s=item["summary"], a=item["aliases"], l=item["literals"], c=1)
        )
(out / "search-index.json").write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")))
(out / "search.js").write_text(
    Path("lesson/search-engine.js").read_text() + Path("lesson/search-page.js").read_text()
)

# Install the shell only on reading pages, never inside student downloads.
books = {key: catalogue(key, out / key) for key in courses}
books["hub"] = catalogue("hub", out)
# The hub reads in teaching order, not alphabetically.
research = {}
groups = {"overview": "Overview", "handbook": "Workflow", "recipes": "Recipes",
          "templates": "Templates", "skills": "Skills"}
for item in catalogs["research"]["items"]:
    path = "research/" + item["path"]
    research[path + "index.html" if path.endswith("/") else path] = groups[item["section"]]
for row in books["hub"]:
    if row[0] in research:
        row.append(research[row[0]])

taught = ["index.html", "start/index.html", "guides/index.html"]
taught += [p for p, group in research.items() if group in ("Overview", "Workflow")]
taught.append("course/index.html")
for round_ in ("check", "analyze", "own"):
    taught.append("course/" + round_ + "/index.html")
    taught += [
        "course/units/" + slug + "/index.html"
        for slug in re.findall(r'<h2 id="([^"]+)"', (out / "course" / round_ / "index.html").read_text())
    ]
taught.append("course/teach/index.html")
taught += [p for p, group in research.items() if group in ("Recipes", "Templates", "Skills")]
taught += [p + "/index.html" for p in ("examples", "examples/income-life", "conversation", "read", "reference", "workflows", "glossary", "search", "about")]
unplaced = [p[0] for p in books["hub"] if p[0] not in taught]
if unplaced:
    raise SystemExit("Give these hub pages a place in the reading order: " + ", ".join(unplaced))
books["hub"].sort(key=lambda p: taught.index(p[0]))
# Keep the stable URL for cached HTML. Fresh documents must always load
# the matching reader, even when a browser still has an older script.
reader = bundle("hub", books).encode("utf-8")
script = "textbook-" + hashlib.sha256(reader).hexdigest()[:16] + ".js"
(out / script).write_bytes(reader)
(out / "textbook.js").write_bytes(reader)
# Every page is a compiled kit page. The homepage supplies the kit's <main>, the importer fills the rest.
subprocess.run([sys.executable, "design-system/build.py"], check=True)
home = out / "index.html"
content = home.read_text()
main = r"<main id=\"lesson\">.*?</main>"
page = Path("design-system/Econ101-Home.html").read_text()
for part in (r"<title>.*?</title>", main):
    page, count = re.subn(part, lambda _: re.search(part, content, re.S)[0], page, count=1, flags=re.S)
    assert count == 1, part
page = page.replace('href="https://econ101.net/', 'href="/')
summary = re.sub(r"<[^>]+>", "", re.search(r'<p class="lede">(.*?)</p>', page, re.S)[1])
home.write_text(page.replace("</title>", f'</title>\n<meta name="description" content="{summary}">\n<link rel="canonical" href="https://econ101.net/">', 1))
subprocess.run(["node", "lesson/fill.mjs"], input=json.dumps(books), text=True, check=True)

# Research activities belong to the hub. Keep the standalone kit unchanged.
(out / "exercises.js").write_text(
    Path("public/exercises.js").read_text() + "\n" + Path("lesson/research-tools.js").read_text()
)

# Every page a reader can open, at its final address. Forwarding pages are not in books.
urls = [
    "https://econ101.net" + re.sub(r"\.html$", "", public_url(rel if key == "hub" else key + "/" + rel))
    for key, rows in books.items() for rel, *_ in rows
]
(out / "sitemap.xml").write_text(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "".join(f"<url><loc>{u}</loc></url>\n" for u in sorted(urls)) + "</urlset>\n"
)

# Nothing that the template does not have may reach a reader.
from lesson.strict import Kit

kit = Kit()
foreign = []
for f in sorted(out.rglob("*.html")):
    rel = f.relative_to(out)
    if ("downloads" in rel.parts and f.name != "index.html") or rel.as_posix() == "github/workflows.html":
        continue
    foreign += [f"{rel}: {problem}" for problem in kit.problems(f.read_text())]
if foreign:
    raise SystemExit("Not in the template:\n" + "\n".join(foreign))


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
        self.ids = Counter()

    def handle_starttag(self, tag, items):
        a = dict(items)
        if "id" in a:
            self.ids[a["id"]] += 1
        if tag == "a" and a.get("name") and a["name"] != a.get("id"):
            self.ids[a["name"]] += 1
        for key in ("href", "src"):
            if a.get(key) and tag != "base":
                self.refs.append(a[key])


# Hand-written links into course pages must resolve too, including fragments.
wanted = [e["url"] for e in overlay["lookups"]] + list(overlay["links"].values())
pages = {}
for f in out.rglob("*.html"):
    p = Links()
    p.feed(f.read_text())
    pages[f] = p
errors = set()
for ref in wanted:
    url = urlsplit(ref)
    target = out / unquote(url.path).lstrip("/")
    if target.is_dir():
        target /= "index.html"
    if target not in pages or (url.fragment and pages[target].ids[unquote(url.fragment)] != 1):
        errors.add(f"course-map.json: missing {ref}")
for record in index:
    url = urlsplit(record["u"])
    target = out / unquote(url.path).lstrip("/")
    if target.is_dir():
        target /= "index.html"
    if not target.is_file():
        errors.add(f"search index: missing {record['u']}")
    elif url.fragment and (target not in pages or pages[target].ids[unquote(url.fragment)] != 1):
        errors.add(f"search index: missing or ambiguous anchor {record['u']}")
for f, p in pages.items():
    if f.name in ("404.html",) or ("downloads" in f.relative_to(out).parts and f.name != "index.html"):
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
