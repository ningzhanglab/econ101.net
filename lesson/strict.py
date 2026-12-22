"""Stop a release when a page shows a layout or design that the template does not have.

Every tag and class must come from a kit page, be plain HTML, or be a hook that a
reviewed teaching activity needs. Hooks carry no styles: the kit has none for them.
"""

from html.parser import HTMLParser
from pathlib import Path
import re

PLAIN = set("""html head meta title body main section div span p a b strong i em small sub sup s del ins mark abbr
code pre kbd br wbr hr ol ul li dl dt dd blockquote h1 h2 h3 h4 h5 h6 table caption thead tbody tfoot tr th td
img figure figcaption details summary form fieldset legend label input textarea select option button
svg g path circle rect line text script""".split())
HOOKS = set("""task w-mark highlight try try-toggle try-controls try-verdict result note-title note-label
box widget lbl say acts places range cases stops""".split())
FORBIDDEN = {"iframe", "footer", "embed", "object", "font", "center", "marquee"}


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.tags, self.classes, self.styles, self.navs = set(), set(), set(), []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        self.tags.add(tag)
        self.classes.update((a.get("class") or "").split())
        if a.get("style"):
            self.styles.add((tag, a["style"]))
        if tag == "nav":
            self.navs.append(a.get("aria-label") or a.get("class"))


def shape(style):
    """The same declaration with another number is the same component."""
    return re.sub(r"\d+(\.\d+)*", "N", style).replace(" ", "").rstrip(";")


class Kit:
    def __init__(self, folder="design-system"):
        self.tags, self.classes, self.styles = set(PLAIN), set(HOOKS), {("g", "display:none")}
        for name in ("Starter", "Lesson", "Lesson-Numbered", "Library", "Home"):
            page = Page(Path(folder, f"Econ101-{name}.html").read_text(encoding="utf-8"))
            self.tags |= page.tags - FORBIDDEN
            self.classes |= page.classes
            self.styles |= {(tag, shape(style)) for tag, style in page.styles}

    def problems(self, text):
        page = Page(text)
        found = [f"<{t}>" for t in sorted((page.tags - self.tags) | (page.tags & FORBIDDEN))]
        found += [f"class {c}" for c in sorted(page.classes - self.classes)]
        for tag, style in sorted(page.styles):
            if (tag, shape(style)) not in self.styles:
                found.append(f"style on <{tag}>")
        if len(page.navs) > 3:
            found.append("extra navigation")
        return found
