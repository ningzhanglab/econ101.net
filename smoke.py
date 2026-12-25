"""Run with python -m pip install playwright and playwright install chromium."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from html.parser import HTMLParser
from threading import Thread
from pathlib import Path
from urllib.parse import urlencode
from playwright.sync_api import sync_playwright
import json, os

ROOT = Path(__file__).parent
FACTS = json.loads((ROOT / "case/expected.json").read_text())["hours35"]
os.chdir(ROOT / "dist")


def chapters(tool):
    """The seven chapters, plus Work with AI only where the course lists pages for it."""
    file = ROOT / ".courses" / tool / "econ101.catalog.json"
    paths = json.loads(file.read_text(encoding="utf-8")).get("paths", {}) if file.is_file() else {}
    return ["Overview", "Quick Start", "Beginner", "Intermediate", "Advanced",
            *(["Work with AI"] if paths.get("work-with-ai") else []), "Examples", "Reference"]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
errors = []

PAGES = (
    "", "start", "guides", "reference", "workflows", "glossary", "search", "about", "conversation", "read",
    "examples", "examples/income-life", "course", "course/check", "course/analyze", "course/own",
    "course/units/who-disappeared", "course/teach", "ai", "ai/02_RA_Workflows/01_Literature_Review.html", "ai/03_Templates",
    "python", "python/lessons/02-data/06-combining.html", "python/reference", "github", "latex", "markdown",
)
# What a reader types, and a page that must be among the first three answers.
QUERIES = {
    "merge added rows": "/python/lessons/02-data/06-combining.html",
    "undo pushed commit": "/github/help.html#wrong",
    "blank cells": "/python/lessons/02-data/04-missing-types.html",
    "-99": "/python/lessons/02-data/04-missing-types.html",
    ".loc": "/python/lessons/02-data/02-selecting.html",
    "KeyError": "/python/reference/errors.html#names-types-and-keys",
    "#": "/markdown/cheat-sheets/simple/#1-headings",
    "[]()": "/markdown/cheat-sheets/simple/#6-links",
    "%": "/latex/cheatsheet/#special-characters",
    "\\includegraphics": "/latex/insert-a-figure/",
    "citation undefined": "/latex/learn/troubleshooting/#bibliography",
    "made up a citation": "/ai/walkthroughs/troubleshooting.html#it-gave-me-a-reference-that-doesnt-exist",
}


def results(page):
    return page.locator("[data-search-results] a").evaluate_all(
        "els => els.slice(0, 3).map(a => a.getAttribute('href'))"
    )


class Shape(HTMLParser):
    """Element and class names inside <main>, once for each repeated list item."""

    def __init__(self, path):
        super().__init__()
        self.path, self.inside, self.seen = [], False, []
        self.feed(path.read_text())

    def handle_starttag(self, tag, attrs):
        self.inside = self.inside or tag == "main"
        if self.inside:
            self.path.append(tag + "." + (dict(attrs).get("class") or ""))
            if "/".join(self.path) not in self.seen:
                self.seen.append("/".join(self.path))
            if tag == "input":
                self.path.pop()

    def handle_endtag(self, tag):
        if self.inside:
            self.path.pop()
            self.inside = tag != "main"


import re


def template_parts(path):
    return re.findall(r"<(?:style|script)>.*?</(?:style|script)>", path.read_text(), re.S)


# Content may have exercise scripts, but cannot replace the kit or add CSS.
kits = [template_parts(ROOT / f"design-system/Econ101-{name}.html")
        for name in ("Starter", "Lesson-Numbered")]
for path in Path(".").rglob("*.html"):
    if ("downloads" in path.parts and path.name != "index.html") or str(path) in ("index.html", "github/workflows.html"):
        continue
    html = path.read_text()
    # An old GitHub or AI address that only sends readers on. It must lead to a real page.
    if path.parts[0] in {"github", "ai"} and 'http-equiv="refresh"' in html:
        target = re.search(r'http-equiv="refresh" content="0; ?url=([^"#]+)', html)
        assert target, path
        goal = path.parent / target[1]
        goal = goal / "index.html" if goal.is_dir() else goal
        assert goal.is_file() and 'http-equiv="refresh"' not in goal.read_text(), (path, target[1])
        continue
    assert template_parts(path) in kits, path
    assert '<link rel="stylesheet"' not in html and 'data-local-reader' not in html, path
    assert "<iframe" not in html, path
    if path.parts[0] in {"ai", "python", "github", "markdown", "latex"} and path.name != "404.html":
        rail = html.split('<aside id="rail">', 1)[1].split("</aside>", 1)[0]
        assert '<p class="group">' not in rail, path
        assert rail.count('<ol class="chapters plain">') == 1, path
        assert rail.count('<li><a class="go" href=') >= 6, path
        assert rail.count('id="links"') == 1, path
    else:
        assert '<p class="group"><a' not in html, path
    assert html.count('<nav class="pager"') == 1 and '<footer' not in html, path

# The homepage has its own content in the kit's Home layout.
kit_home = ROOT / "design-system/Econ101-Home.html"
assert template_parts(Path("index.html")) == template_parts(kit_home)
assert Shape(Path("index.html")).seen == Shape(kit_home).seen
assert "<link rel=\"stylesheet\"" not in Path("index.html").read_text()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (320, 390, 768, 1024, 1150, 1440):
        print("Checking width", width, flush=True)
        page = browser.new_page(viewport={"width": width, "height": 920}, reduced_motion="reduce")
        page.set_default_timeout(5000)
        page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        for name in (*PAGES, "github/course.html", "markdown/start-here/practice"):
            page.goto(base + (name if name.endswith(".html") or not name else name + "/"))
            page.evaluate("document.fonts.ready")
            assert page.evaluate("document.documentElement.scrollWidth") <= width, (name, width)
            if not name:
                assert page.locator(".find input").is_visible()
                assert page.locator(".tl li").count() == 5
                if width < 860:
                    page.click("#menu")
                    assert page.locator("#drawer a").count() == 4
                continue
            assert page.locator("#links a").count() == page.locator("main section").count() > 0, name
            if name.split("/")[0] in {"ai", "python", "github", "markdown", "latex"}:
                groups = chapters(name.split("/")[0])
                for rail in ("#rail", "#drawer"):
                    rows = page.locator(rail + " .chapters > li")
                    assert rows.locator(":scope > :is(b, a.go)").all_text_contents() == groups, name
                    assert rows.locator(":scope > a.go[href]").count() == len(groups) - 1, name
                    assert rows.locator(":scope > b").count() == 1, name
                    # Every lesson is numbered, except the one list page that opens Python's Quick Start and Examples.
                    lessons = page.locator(rail + " .lessons > li")
                    missing = lessons.count() - lessons.locator(":scope > .no").count()
                    assert missing == 0 or (name.startswith("python") and missing == 1), name
                    # The chapter entries carry no number. Lesson numbers stay.
                    assert rows.evaluate_all("rs => rs.every(r => getComputedStyle(r, '::before').content === 'none')"), name
                    assert page.locator(rail + " .group a").count() == 0, name
            assert page.locator("#search").is_visible()
            # Previous sits on the left edge of the text, Next on the right edge.
            left, right, text = page.evaluate("""() => {
              const box = (e) => e.getBoundingClientRect(), nav = document.querySelector("nav.pager");
              const [a, b] = nav.children;
              return [getComputedStyle(a).textAlign, getComputedStyle(b).textAlign,
                [box(nav).left, box(nav).right, box(b).right, box(document.querySelector("main section h2")).left, box(nav).width]];
            }""")
            assert left != "right" and right == "right", (name, left, right)
            assert abs(text[1] - text[2]) < 1 and abs(text[0] - text[3]) < 1 and text[4] <= 660.5, (name, text)
            assert not page.locator("econ-reader, footer, .topbar, .md-footer, .footer-nav, .page-navigation").count(), name
        if width not in (390, 1440):
            page.close()
            continue
        page.goto(base + "start/")
        page.click("#search")
        page.fill("#query", "wage")
        page.wait_for_selector("#results a")
        page.click("#finder button")
        page.click("#focus")
        assert page.get_attribute("#focus", "aria-pressed") == "true"
        page.click("#focus")
        page.click(".anchor[data-key=dictionary]")
        assert page.locator(".note[data-key=dictionary]").is_visible()
        assert page.locator(".quiz input:checked").count() == 0
        page.locator(".quiz input").first.check()
        assert page.locator(".quiz p:visible").count() == 1
        page.fill("#slips", "21")
        assert page.inner_text("[data-show=mean]") == "$11.64"
        page.goto(base + "read/")
        page.select_option("figure select", label="2002")
        assert page.locator('g[data-year="2002"] circle:visible').count() == 142
        assert page.locator("[data-current]").all_text_contents() == ["2002", "2002"]
        page.goto(base + "examples/income-life/")
        page.locator("label:has([name=file][value=code])").click()
        assert page.locator("[data-panel=code]").is_visible()
        page.goto(base + "latex/learn/troubleshooting/")
        page.locator("label:has([name=example][value='2'])").click()
        assert page.locator("[data-example='2']").is_visible()
        page.goto(base + "python/lessons/02-data/04-missing-types.html")
        activity = page.locator("[data-widget=missing]")
        activity.locator("input[type=checkbox]").check()
        assert "2 of 3 values used · mean 21" in activity.inner_text()
        page.goto(base + "github/course.html#lesson-3")
        page.click("[data-platform=windows]")
        page.click("#createRepo")
        page.click("#fillExample")
        page.click("#saveEdit")
        page.click("#reviewDone")
        page.fill("#commitSummary", "Add research note")
        page.click("#commitNow")
        page.click("#publishNow")
        assert page.locator("#restartSim").is_visible()
        page.click("#requestFix")
        page.click("#approveFix")
        assert page.locator("#replayReview").is_visible()
        page.goto(base + "ai/00_Start_Here/First_Task_In_15_Minutes.html")
        page.locator("li.task input").first.check()
        page.reload()
        assert page.locator("li.task input").first.is_checked()
        page.goto(base + "markdown/start-here/practice/")
        page.fill("#source", "# Seminar note")
        page.wait_for_function("document.querySelector('#preview').textContent.includes('Seminar note')")
        assert page.locator("#save").is_visible()
        page.goto(base)
        page.fill(".find input", "undo a commit")
        page.click(".find button")
        page.wait_for_url("**/search/?q=undo+a+commit")
        page.wait_for_selector("[data-search-results] a")
        if width == 1440:
            for query, want in QUERIES.items():
                page.goto(base + "search/?" + urlencode({"q": query}))
                page.wait_for_selector("[data-search-results] a")
                assert want in results(page), (query, results(page))
        page.goto(base + "search/?q=merge")
        page.wait_for_selector("[data-search-results] a")
        page.close()
    page = browser.new_page(java_script_enabled=False)
    page.goto(base + "start/")
    assert page.locator("#links a").count() > 0
    assert page.locator("main section").first.is_visible()
    page.emulate_media(media="print")
    assert not page.locator(".bar").is_visible()
    browser.close()
    assert not errors, errors
server.shutdown()
print("Template, content and exercise checks passed")
