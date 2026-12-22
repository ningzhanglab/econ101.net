"""Section-level search records from built pages. Symbols and case survive."""

import re
from html.parser import HTMLParser

SKIP = {"script", "style", "svg", "nav", "footer", "header", "template", "noscript", "button", "select"}
BLOCK = {"p", "li", "pre", "div", "section", "tr", "td", "th", "h1", "h2", "h3", "h4", "dt", "dd", "br", "summary", "table"}
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}
CHROME = ("md-sidebar", "md-header", "md-tabs", "md-footer", "sidebar", "econ-nav", "headerlink", "quarto-title-breadcrumbs")


class Sections(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []  # (tag, id, skipped)
        self.sections = [["", "", []]]  # anchor, heading, text
        self.title = []
        self.in_title = False
        self.heading = None
        self.named = ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title":
            self.in_title = True
        if tag == "a" and a.get("name"):
            self.named = a["name"]
        if tag in BLOCK:
            self.sections[-1][2].append(" ")
        if tag in VOID:
            return
        classes = (a.get("class") or "").split()
        skipped = (
            (self.stack[-1][2] if self.stack else False)
            or (tag in SKIP and a.get("id") != "title-block-header")
            or "data-noindex" in a
            or any(c in CHROME for c in classes)
        )
        self.stack.append((tag, a.get("id"), skipped))
        if tag in ("h1", "h2", "h3") and not skipped:
            anchor = a.get("id") or ""
            if not anchor:
                for name, ident, _ in reversed(self.stack[:-1]):
                    if ident and name in ("section", "article", "li", "details", "div") and ident != "content":
                        anchor = ident
                        break
            anchor = anchor or self.named
            self.named = ""
            self.heading = []
            self.sections.append(["" if tag == "h1" else anchor, "", []])

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag in ("h1", "h2", "h3") and self.heading is not None:
            self.sections[-1][1] = squash("".join(self.heading)).strip("¶# ")
            self.heading = None
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if self.in_title:
            self.title.append(data)
            return
        if not self.stack or self.stack[-1][2]:
            return
        if self.heading is not None:
            self.heading.append(data)
        else:
            self.sections[-1][2].append(data)


def squash(text):
    return re.sub(r"\s+", " ", text).strip()


def kind(path):
    if re.search(r"error|troubleshoot|help\.html|404", path):
        return "error"
    if re.search(r"reference|cheat|glossary|Glossary|workflows|resources", path):
        return "reference"
    if re.search(r"example|template|Template|project", path):
        return "example"
    return "lesson"


def records(tool, rel, document, url):
    """One record per heading section of one built page."""
    if re.search(r'http-equiv=["\']refresh', document) and len(document) < 4000:
        return []
    parser = Sections()
    parser.feed(document)
    title = squash("".join(parser.title))
    title = re.split(r" [–—|] | - Markdown for Research Notes| - LaTeX for Academic Writing", title)[0]
    out, seen = [], set()
    for anchor, heading, parts in parser.sections:
        text = squash("".join(parts))
        if not (text or heading) or anchor in seen:
            if anchor in seen and out:
                out[[r["u"] for r in out].index(url + ("#" + anchor if anchor else ""))]["x"] += " " + heading + " " + text
            continue
        seen.add(anchor)
        out.append(
            dict(
                u=url + ("#" + anchor if anchor else ""),
                t=title,
                h="" if heading == title else heading,
                tool=tool,
                kind=kind(rel),
                x=text,
            )
        )
    return out
