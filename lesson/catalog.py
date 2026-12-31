"""Read and validate one course catalog (schema 1) against its built pages.

A course without econ101.catalog.json keeps the old behaviour. A catalog that is
present but wrong stops the build.
"""

import json, re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote

TOOLS = ["ai", "github", "markdown", "python", "latex", "research"]
KINDS = ["overview", "lesson", "topic", "reference", "error", "example", "glossary"]
LEVELS = ["beginner", "intermediate", "advanced", "all"]
PATHS = ["quick", "beginner", "intermediate", "advanced"]


class CatalogError(ValueError):
    pass


def check(ok, message):
    if not ok:
        raise CatalogError(message)


class Ids(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []

    def handle_starttag(self, tag, attrs):
        d = dict(attrs)
        if "id" in d:
            self.ids.append(d["id"])
        if tag == "a" and d.get("name") and d.get("name") != d.get("id"):
            self.ids.append(d["name"])


def strings(value):
    return (
        isinstance(value, list)
        and all(isinstance(s, str) and s.strip() for s in value)
        and len(value) == len(set(value))
    )


def route(raw, old=False):
    check(isinstance(raw, str) and raw.strip(), "blank route")
    u = urlsplit(raw)
    p = unquote(u.path)
    check(not (u.scheme or u.netloc or p.startswith("/") or "\\" in p or ".." in p.split("/")) and p, "unsafe route " + raw)
    if not old:
        check(not u.query and p.endswith(("/", ".html")), "path must be a built page: " + raw)
    return (p + "index.html" if p.endswith("/") else p, u.query, unquote(u.fragment))


def load(tool, source, site=None):
    """Return the catalog dict, or None when the course ships none.

    Without a built site, everything except the pages and anchors themselves is checked."""
    file = Path(source) / "econ101.catalog.json"
    if not file.is_file():
        return None
    try:
        data = json.loads(file.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        raise CatalogError(f"{tool}: catalog is not valid JSON: {error}")
    check(data.get("schema") == 1 and data.get("tool") == tool and tool in TOOLS, f"{tool}: unknown schema or tool")
    check(isinstance(data.get("items"), list) and data["items"], f"{tool}: catalog has no items")
    items, routes, pages = {}, set(), {}
    for item in data["items"]:
        ident = item.get("id", "")
        prefix = r"research\.(?:overview|recipe|handbook|template|skill)" if tool == "research" else tool
        check(re.fullmatch(prefix + r"\.[a-z0-9]+(?:-[a-z0-9]+)*", ident) and ident not in items, f"{tool}: invalid or duplicate ID {ident}")
        items[ident] = item
        for key in ["title", "path", "summary"]:
            check(isinstance(item.get(key), str) and item[key].strip(), f"{ident}: missing {key}")
        check(item.get("kind") in KINDS and item.get("level") in LEVELS, f"{ident}: bad kind or level")
        for key in ["aliases", "literals", "topics", "requires", "related", "legacy"]:
            check(strings(item.get(key)), f"{ident}: {key} must be unique strings")
        for i, raw in enumerate([item["path"]] + item["legacy"]):
            location = route(raw, i > 0)
            check(location not in routes, f"{ident}: duplicate route {raw}")
            routes.add(location)
            if i or site is None:
                continue
            rel, _, fragment = location
            target = (Path(site) / rel).resolve()
            check(target.is_relative_to(Path(site).resolve()) and target.is_file(), f"{ident}: missing page {raw}")
            if fragment:
                if target not in pages:
                    parser = Ids()
                    parser.feed(target.read_text(encoding="utf-8"))
                    pages[target] = parser.ids
                check(pages[target].count(fragment) == 1, f"{ident}: missing or duplicate anchor {raw}")
    for key, item in items.items():
        for ref in item["requires"] + item["related"]:
            check(ref in items and ref != key, f"{key}: unknown reference {ref}")
    done = set()

    def visit(key, stack):
        check(key not in stack, f"circular prerequisite at {key}")
        if key not in done:
            for other in items[key]["requires"]:
                visit(other, stack | {key})
            done.add(key)

    for key in items:
        visit(key, set())
    for name in PATHS + [n for n in data.get("paths", {}) if n not in PATHS]:  # the rest are optional chapters
        path = data.get("paths", {}).get(name)
        check(strings(path) and all(x in items for x in path), f"{tool}: invalid learning path {name}")
    # Pages of an older version: still published, but not in the contents list.
    old = data.get("archive", [])
    listed = {x for path in data.get("paths", {}).values() for x in path}
    check(strings(old) and all(x in items for x in old) and not listed & set(old), f"{tool}: archive must name pages outside the learning paths")
    return data
