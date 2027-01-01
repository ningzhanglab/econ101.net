"""Turn Research Markdown into inputs for the hub reader and its search index."""
import json
import posixpath
import re
import shutil
import subprocess
from html import escape
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

import yaml

from .catalog import PATHS, load
from .starter import package

SOURCE = Path("research")
SECTIONS = ("overview", "handbook", "recipes", "templates", "skills")


def address(source):
    if source == "index.md":
        return ""
    return re.sub(r"(^|/)index$", r"\1", source[:-3]).rstrip("/") + "/"


def render(source, body, files):
    # Use the Pandoc that already ships with the site's pinned Quarto.
    command = ["quarto", "pandoc"] if shutil.which("quarto") else ["pandoc"]
    html = subprocess.check_output(command + [
        "--from=markdown+raw_html-markdown_in_html_blocks-smart", "--to=html5",
        "--mathml", "--no-highlight", "--wrap=none",
    ], input=body, text=True)
    html = re.sub(r"<annotation\b.*?</annotation>|</?semantics>", "", html, flags=re.S)
    html = re.sub(r"(<math\b.*?</math>)", r'<span data-econ-kit>\1</span>', html, flags=re.S)
    html = html.replace('<fieldset class="quiz">', '<fieldset class="x-quiz">')

    def link(match):
        href = match[1]
        if href.startswith(("https://", "http://", "#", "/")):
            return match[0]
        path, sep, fragment = href.partition("#")
        local = posixpath.normpath(posixpath.join(posixpath.dirname(source), path))
        if local.startswith("practice/"):
            if local not in files:
                raise ValueError(f"{source}: undeclared practice file {local}")
            return f'href="/course-files/research/{local}" download'
        if not local.endswith(".md"):
            raise ValueError(f"{source}: unsupported link {href}")
        return f'href="/research/{address(local)}{sep}{fragment}"'

    return re.sub(r'href="([^"]+)"', link, html)


def build(out):
    folder = out / "research"
    downloads = out / "course-files/research"
    downloads.mkdir(parents=True, exist_ok=True)
    items, practice, order = [], set(), set()
    for section in SECTIONS:
        pages = [SOURCE / "index.md"] if section == "overview" else sorted((SOURCE / section).glob("*.md"))
        for file in pages:
            source = file.relative_to(SOURCE).as_posix()
            _, header, text = file.read_text(encoding="utf-8").split("---\n", 2)
            meta = yaml.safe_load(header)
            title, body = text.strip().split("\n", 1)
            position = (section, meta["order"])
            if (section != meta["section"] or position in order or position[1] % 10
                    or title != "# " + meta["title"] or not 38 <= len(meta["description"]) <= 220):
                raise ValueError(f"{file}: check section, order, title and description")
            order.add(position)
            item = dict(meta, path=address(source) or "index.html", summary=meta["description"], legacy=[],
                        kind="overview" if file.stem == "index" else "lesson" if section == "handbook" else "example")
            items.append(item)
            for name in meta["downloads"]:
                if not name.startswith("practice/") or ".." in Path(name).parts:
                    raise ValueError(f"{file}: invalid download {name}")
                practice.add(name)
            content = render(source, body, meta["downloads"])
            if file.stem == "index":
                content += '<p><a href="/course-files/research/practice.zip" download>Download all practice files (ZIP)</a></p>'
            page = folder / address(source) / "index.html"
            page.parent.mkdir(parents=True, exist_ok=True)
            heading = escape(meta["title"])
            page.write_text(f'<!doctype html><html lang="en"><head><title>{heading} | Econ101</title></head>'
                            f'<body><main><h1>{heading}</h1><p data-lede>{escape(item["summary"])}</p>'
                            f'{content}</main></body></html>', encoding="utf-8")

    with ZipFile(downloads / "practice.zip", "w", ZIP_DEFLATED) as archive:
        for name in sorted(practice):
            target = downloads / name
            target.parent.mkdir(parents=True, exist_ok=True)
            if name == "practice/research-project.zip":
                package(target)
            else:
                shutil.copyfile(SOURCE / name, target)
            archive.write(target, name)

    items.sort(key=lambda i: (SECTIONS.index(i["section"]), i["order"]))
    paths = {key: [i["id"] for i in items if i["level"] == key or
                   (key == "quick" and i["kind"] == "overview")] for key in PATHS}
    catalog = dict(schema=1, tool="research", items=items, paths=paths)
    (folder / "econ101.catalog.json").write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n")
    return load("research", folder, folder)
