"""Run with python -m pip install playwright and playwright install chromium."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from html.parser import HTMLParser
from threading import Thread
from pathlib import Path
from urllib.parse import urlencode
from playwright.sync_api import sync_playwright
import csv, json, os
from decimal import Decimal

ROOT = Path(__file__).parent
FACTS = json.loads((ROOT / "case/expected.json").read_text())["hours35"]
os.chdir(ROOT / "dist")


# What the main site lists: the chapter being read. Examples and Reference go together.
RESEARCH = ["Overview", "Workflow", "Methods", "Recipes", "Templates", "Skills"]
HUB = (["Start"], ["Tools"], RESEARCH, ["Examples", "Reference"], ["About"])
# Chapter names start at the left edge, and so does the line in front of the open chapter's pages.
# Behind it, every number or title starts at the same place, and so does the line in front of the sections.
EDGE = """list => { const x = (e) => e.getBoundingClientRect().left, edge = x(list), off = [];
  const at = (e, want) => { if (Math.abs(x(e) - edge - want) > 1) off.push([e.textContent.slice(0, 30), x(e) - edge]); };
  const first = (li) => li.querySelector(":scope > .no, :scope > a.go, :scope > b");
  list.querySelectorAll(":scope > li").forEach(li => at(first(li), 0));
  const lessons = list.querySelector(".lessons"), step = lessons ? 14 : 0;
  if (lessons) { at(lessons, 0); lessons.querySelectorAll(":scope > li").forEach(li => at(first(li), step)); }
  at(list.querySelector("#links"), step);
  if (lessons && getComputedStyle(lessons).borderLeftWidth !== "2px") off.push("no line");
  return off; }"""


def chapters(tool):
    """Five chapters open every course, in this order. The course's catalog names the others."""
    file = ROOT / ".courses" / tool / "econ101.catalog.json"
    paths = json.loads(file.read_text(encoding="utf-8")).get("paths", {}) if file.is_file() else {}
    extra = [n.replace("-", " ").capitalize().replace(" ai", " AI") for n in paths
             if n not in ("quick", "beginner", "intermediate", "advanced") and paths[n]]
    return ["Overview", "Quick Start", "Beginner", "Intermediate", "Advanced",
            *extra, *(["Reference"] if "Reference" not in extra else [])]


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
errors = []

PAGES = (
    "research/handbook/start", "research/handbook/context", "research/handbook/numerical-checks",
    "research/handbook/agent-project", "research/handbook/research-design",
    "research/recipes/compare-designs", "research/recipes/package-a-study",
    "research/recipes/changed-regression", "research/recipes/respond-to-review",
    "research/recipes/read-a-paper", "research/recipes/verify-a-citation",
    "research/recipes/read-a-codebase", "research/recipes/notebook-to-project",
    "research/recipes/test-a-function", "research/recipes/refresh-tables",
    "python/lessons/02-research/04-simulate.html", "python/lessons/02-research/05-standard-errors.html",
    "python/lessons/03-models/02-equilibrium.html", "python/lessons/03-models/03-two-periods.html",
    "research/skills/review-a-release", "research/recipes/rebuild-a-published-result",
    "python/lessons/04-dynamic/02-saving.html",
    "research/handbook/handoff", "research/recipes/reconcile-results",
    "python/lessons/02-research/06-fixed-effects.html",
    "ai/walkthroughs/build-a-skill.html", "github/lessons/review-a-skill.html",
    "python/work-with-ai/04-test-before-code.html", "python/topics/residual-vs-step.html",
    "", "start", "guides", "reference", "workflows", "glossary", "search", "about", "conversation", "read",
    "research", "research/templates", "research/skills", "research/handbook", "research/handbook/verify", "research/recipes", "research/recipes/build-a-skill",
    "examples", "examples/income-life", "course", "course/check", "course/analyze", "course/own",
    "course/units/who-disappeared", "course/teach", "ai", "ai/02_RA_Workflows/01_Literature_Review.html", "ai/03_Templates",
    "python", "python/lessons/02-research/01-combine-tables.html", "python/work-with-ai/01-ask-for-code.html",
    "python/lessons/04-dynamic/04-wealth.html", "python/reference", "python/projects", "python/lessons", "github", "latex", "markdown",
    "markdown/handbooks/beginner-handbook", "latex/learn/part-01",
)
# What a reader types, and a page that must be among the first three answers.
QUERIES = {
    "workflow builder": "/research/handbook/start/",
    "prompt builder": "/research/handbook/context/",
    "skills builder": "/research/skills/",
    "numerical lab": "/research/handbook/numerical-checks/",
    "context builder": "/research/handbook/context/",
    "coefficient changed": "/research/recipes/changed-regression/",
    "hidden state": "/research/recipes/notebook-to-project/",
    "response letter": "/research/recipes/respond-to-review/",
    "speed vs accuracy": "/research/handbook/numerical-checks/",
    "skill release": "/research/skills/review-a-release/",
    "card krueger": "/research/recipes/rebuild-a-published-result/",
    "research handoff": "/research/handbook/handoff/",
    "replication mismatch": "/research/recipes/reconcile-results/",
    "build a skill": "/ai/walkthroughs/build-a-skill.html",
    "agent stop point": "/research/handbook/decisions/",
    "when should AI ask me": "/research/handbook/decisions/",
    "stop point": "/python/topics/residual-vs-step.html",
    "test plan": "/python/work-with-ai/04-test-before-code.html",
    "AI changed my files": "/github/lessons/07-work-with-ai.html",
    "−99": "/python/lessons/01-basics/04-missing-values.html",
    "merge added rows": "/python/lessons/02-research/01-combine-tables.html",
    "undo pushed commit": "/github/help.html#wrong",
    "blank cells": "/python/lessons/01-basics/04-missing-values.html",
    "-99": "/python/lessons/01-basics/04-missing-values.html",
    ".loc": "/python/lessons/01-basics/03-read-a-table.html",
    "KeyError": "/python/reference/common-problems.html#by-message",
    "#": "/markdown/reference/#text",
    "[]()": "/markdown/reference/#links-and-pictures",
    "%": "/latex/cheatsheet/#special-characters",
    "\\includegraphics": "/latex/insert-a-figure/",
    "citation undefined": "/latex/learn/troubleshooting/#bibliography",
    "made up a citation": "/ai/walkthroughs/troubleshooting.html#it-gave-me-a-reference-that-doesnt-exist",
}


def check_drafts(page, base):
    for route, filename, phrase in (
        ("handbook/start", "two-day-plan.md", "Deduplicate"),
        ("handbook/context", "request.md", "counterexample"),
        ("skills", "SKILL.md", "Draft a correction"),
    ):
        page.goto(base + "research/" + route + "/")
        box = page.locator("main [data-draft]")
        preview = box.locator("[data-document]")
        original = preview.inner_text()
        field = box.locator('input[type="text"]').first
        # History restoration may change field values without firing input.
        field.evaluate("(el) => {el.value = 'Restored example'; window.dispatchEvent(new Event('pageshow'))}")
        page.wait_for_function("document.querySelector('[data-document]').innerText.includes('Restored example')")
        field.fill("  ")
        assert box.locator("[data-save]").is_disabled()
        assert box.locator("[data-clipboard]").is_disabled()
        field.fill("人数 <b>test</b>")
        box.locator(".choice label").last.click()
        draft = preview.inner_text()
        assert "人数 <b>test</b>" in draft and phrase in draft
        assert not preview.locator("b").count()
        box.locator("[data-clipboard]").click()
        page.wait_for_function("document.querySelector('[data-draft] [role=status]').textContent.length > 0")
        with page.expect_download() as event:
            box.locator("[data-save]").click()
        file = event.value
        assert file.suggested_filename == filename
        assert file.path().read_text(encoding="utf-8") == draft + "\n"
        if filename == "SKILL.md":
            assert draft.startswith("---\nname: check-table-claim\ndescription:")
        box.locator("[data-defaults]").click()
        assert preview.inner_text() == original


def check_research_practice(page, base):
    page.goto(base + "research/handbook/context/")
    tabs = page.locator("main .tabs").filter(has=page.locator('input[name="context"]'))
    for i, panel in enumerate(("pa", "pb", "pc")):
        tabs.locator("label").nth(i).click()
        assert tabs.locator("." + panel).is_visible()
        assert tabs.locator(".pa:visible,.pb:visible,.pc:visible").count() == 1
    page.goto(base + "research/handbook/numerical-checks/")
    for key, first, last in (("newton-start", "6.6667", "-4.9663"), ("monte-carlo", "0.2000", "0.0125")):
        control = page.locator("#" + key)
        result = page.locator("main [data-follow]").filter(has=control).locator('[data-show="answer"]')
        control.press("Home")
        assert result.inner_text() == first
        control.press("End")
        assert result.inner_text() == last

    trace = page.locator("[data-trace] tbody")
    assert trace.locator("tr").nth(1).locator("td").first.inner_text() == "Bisect"
    assert abs(float(trace.locator("tr").last.locator("td").last.inner_text())) < 0.001

    price = page.locator("#newton-start")
    price.press("Home")
    for start in range(0, 41, 5):
        if start:
            price.press("ArrowRight")
        rows = trace.locator("tr")
        assert float(rows.first.locator("td").nth(1).inner_text()) == start
        first_step = rows.nth(1).locator("td")
        assert first_step.first.inner_text() == ("Bisect" if start >= 30 else "Newton")
        if start >= 30:
            assert float(first_step.nth(1).inner_text()) == start / 2
        assert abs(float(rows.last.locator("td").last.inner_text())) < 0.001

    for route, group, answer, download in (
        ("research/handbook/agent-project/", "quiz-agent-project", 1, "research-project.zip"),
        ("research/recipes/compare-designs/", "quiz-design", 1, "analysis-plan.md"),
        ("research/recipes/package-a-study/", "quiz-package", 1, "research-project.zip"),
        ("research/skills/review-a-release/", "quiz-release", 1, "check_review.py"),
        ("research/recipes/rebuild-a-published-result/", "quiz-paper", 1, "rebuild.py"),
        ("research/handbook/handoff/", "quiz-handoff", 2, "run-record.md"),
        ("research/recipes/reconcile-results/", "quiz-weights", 1, "run-record.md"),
    ):
        page.goto(base + route)
        labels = page.locator(f'fieldset.quiz label:has(input[name="{group}"])')
        assert labels.count() == 3 and not page.locator("fieldset.quiz input:checked").count()
        labels.first.click()
        assert not page.locator("fieldset.quiz p.ok").is_visible()
        labels.nth(answer).click()
        assert page.locator("fieldset.quiz p.ok").is_visible()
        assert page.locator(f'main a[href$="/{download}"]').count() == 1

    page.goto(base + "research/")
    page.click('main a[href$="#check-the-remaining-variation"]')
    assert page.locator("#check-the-remaining-variation").is_visible()

    page.goto(base + "ai/walkthroughs/build-a-skill.html")
    tabs = page.locator(".tabs").filter(has=page.locator('input[name="unit-rule"]'))
    assert tabs.locator(".pa").is_visible() and not tabs.locator(".pb").is_visible()
    tabs.locator("label").last.click()
    assert tabs.locator(".pb").is_visible() and not tabs.locator(".pa").is_visible()
    assert "cannot verify" in tabs.locator(".pb").inner_text()

    for route, key in (
        ("github/lessons/review-a-skill.html", "review-unit"),
        ("markdown/learn/ai-request/", "quiz"),
        ("python/work-with-ai/04-test-before-code.html", "age-boundary"),
    ):
        page.goto(base + route)
        quiz = page.locator("main fieldset.quiz").filter(has=page.locator(f'input[name="{key}"]'))
        assert quiz.count() == 1 and quiz.locator("input:checked").count() == 0, route
        for i in (0, 2, 1):
            quiz.locator("label").nth(i).click()
            assert quiz.locator("p:visible").count() == 1, route
            assert quiz.locator("p.ok").is_visible() == (i == 1), route

    page.goto(base + "latex/review-your-paper/")
    row = page.locator("[data-walk]").filter(has_text="Select a cell in the draft row")
    for index, value in ((1, "0.42"), (2, "0.08")):
        row.locator(".token").nth(index).click()
        assert value in row.locator(".explain").inner_text()

    page.goto(base + "python/topics/residual-vs-step.html")
    slider = page.locator("#solver-round")
    for n in range(1, 18):
        if n > 1:
            slider.press("ArrowRight")
        shortage = 10 / 2**n
        assert page.locator('[data-show="count"]').inner_text() == str(n)
        assert page.locator('[data-show="gap"]').inner_text() == f"{shortage:.7f} units"
        note = page.locator('[data-show="note"]').inner_text()
        assert ("Both checks pass." in note) == (shortage <= 0.0001)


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
    # An old course address that only sends readers on. It must lead to a real page.
    if path.parts[0] in {"ai", "python", "github", "markdown", "latex"} and 'http-equiv="refresh"' in html:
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

# About stands alone: it has no Previous or Next, and the page before it does not lead on to it.
for name in ("about", "search"):
    turn = Path(name, "index.html").read_text().split('<nav class="pager"', 1)[1].split("</nav>", 1)[0]
    assert "/about/" not in turn and (name != "about" or "<a" not in turn), name

# One address and one sentence about every page for search engines, and a sitemap that lists them all.
sitemap = re.findall(r"<loc>https://econ101\.net(/[^<]*)</loc>", Path("sitemap.xml").read_text())
assert len(sitemap) == len(set(sitemap)) > 250
for url in sitemap:
    path = Path("." + url)
    path = path / "index.html" if url.endswith("/") else Path(f"{path}.html")
    html = path.read_text()
    assert 'http-equiv="refresh"' not in html, path
    assert html.count(f'<link rel="canonical" href="https://econ101.net{url}">') == 1, path
    assert html.count('<meta name="description" content="') == 1, path

def linked(page, href):
    """The file a link on this page opens. Links inside the site start with a slash."""
    goal = (Path("." + href) if href.startswith("/") else page.parent / href).resolve()
    return goal / "index.html" if goal.is_dir() else goal


# Next leads through every numbered chapter, and never to a page of an older version.
for course in ("ai", "python", "github", "markdown", "latex"):
    data = json.loads(Path(course, "econ101.catalog.json").read_text())
    file = {i["id"]: re.sub(r"(^|/)$", r"\1index.html", i["path"]) for i in data["items"]}
    apart = {"examples", "reference", "templates"}
    core = ["quick", "beginner", "intermediate", "advanced"]
    names = core + [n for n in data["paths"] if n not in core and n not in apart]
    steps = [file[i] for n in names for i in data["paths"][n] if "#" not in file[i]]
    old = {file[i] for i in data.get("archive", [])}
    for here, there in zip(steps, steps[1:]):
        page = Path(course, here)
        pager = page.read_text().split('<nav class="pager"', 1)[1].split("</nav>", 1)[0]
        link = re.search(r'<small>Next</small><a href="([^"]+)"', pager)
        assert link, (course, here, "has no Next")
        assert linked(page, link[1]) == Path(course, there).resolve(), (course, here, link[1], there)
    page = Path(course, file[data["paths"]["reference"][0]])
    rail = page.read_text().split('<aside id="rail">', 1)[1].split("</aside>", 1)[0]
    shown = [linked(page, h) for h in re.findall(r'href="([^"#]+)"', rail)]
    for name in old:
        assert Path(course, name).is_file(), (course, name)
        assert Path(course, name).resolve() not in shown, (course, name)

# The homepage has its own content in the kit's Home layout.
kit_home = ROOT / "design-system/Econ101-Home.html"
assert template_parts(Path("index.html")) == template_parts(kit_home)
assert Shape(Path("index.html")).seen == Shape(kit_home).seen
assert "<link rel=\"stylesheet\"" not in Path("index.html").read_text()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (320, 390, 768, 860, 1024, 1150, 1440):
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
            nav = page.locator("nav.site a")
            assert nav.all_text_contents() == ["Start", "Tools", "Research", "Reference", "About"], name
            assert nav.nth(2).get_attribute("href") == "/research/", name
            if name == "workflows":
                for n, heading in enumerate((
                    "Read a replication package", "Understand unfamiliar code",
                    "Organize a research project", "Move a chart into a paper",
                    "Fix a LaTeX error", "Undo an AI edit", "Share work with a coauthor",
                    "When should the agent stop?", "Turn a repeated task into a skill",
                ), 1):
                    assert page.locator(f"#task-{n} h2").inner_text().strip() == heading, (n, heading)
            if not name:
                assert page.locator(".find input").is_visible()
                # Five notes beside the paper, each with a way to start and a way to look things up.
                assert page.locator(".aside").count() == 5
                assert page.locator(".aside .ways a").count() == 10
                boxes = [b.bounding_box() for b in page.locator(".desk > *").all()]
                for i, a in enumerate(boxes):
                    for b in boxes[i + 1:]:
                        apart = a["x"] + a["width"] <= b["x"] + 1 or b["x"] + b["width"] <= a["x"] + 1
                        assert apart or a["y"] + a["height"] <= b["y"] + 1 or b["y"] + b["height"] <= a["y"] + 1, (width, a, b)
                if width < 860:
                    page.click("#menu")
                    assert page.locator("#drawer a").count() == 5
                continue
            assert page.locator("#links a").count() == page.locator("main section").count() > 0, name
            if name.split("/")[0] in {"ai", "python", "github", "markdown", "latex"}:
                groups = chapters(name.split("/")[0])
                for rail in ("#rail", "#drawer"):
                    rows = page.locator(rail + " .chapters > li")
                    assert rows.locator(":scope > :is(b, a.go)").all_text_contents() == groups, name
                    assert rows.locator(":scope > a.go[href]").count() == len(groups) - 1, name
                    assert rows.locator(":scope > b").count() == 1, name
                    # Every lesson is numbered, except the list page that opens Python's Quick Start.
                    # Overview, Examples, Reference and Templates have no numbers.
                    lessons = page.locator(rail + " .lessons > li")
                    missing = lessons.count() - lessons.locator(":scope > .no").count()
                    if rows.locator(":scope > b").text_content() in {"Overview", "Examples", "Reference", "Templates"}:
                        assert missing == lessons.count(), name
                    else:
                        assert missing == 0 or (name.startswith("python") and missing == 1), name
                    # The chapter entries carry no number. Lesson numbers stay.
                    assert rows.evaluate_all("rs => rs.every(r => getComputedStyle(r, '::before').content === 'none')"), name
                    assert page.locator(rail + " .group a").count() == 0, name
            else:
                for rail in ("#rail", "#drawer"):
                    rows = page.locator(rail + " .chapters > li")
                    labels = rows.locator(":scope > :is(b, a.go)").all_text_contents()
                    assert labels in HUB, (name, labels)
                    assert rows.locator(":scope > b").count() == 1, name
                    if name.split("/")[0] in ("research", "course"):
                        assert labels == RESEARCH, (name, labels)
                        assert page.locator('nav.site a[aria-current="true"]').inner_text() == "Research", name
                        assert rows.locator(":scope > a.go").count() == 5, name
                    if name.startswith("course"):
                        lessons = page.locator(rail + " .lessons > li")
                        assert lessons.count() == (6 if "/units/" in name else 5), name
                assert page.locator(".no").count() == 0, name
            # On narrower screens the list is in the menu, so there is nothing to measure in the rail.
            assert width < 1440 or page.locator("#rail .chapters").is_visible(), name
            if page.locator("#rail .chapters").is_visible():
                off = page.locator("#rail .chapters").evaluate(EDGE)
                assert not off, (name, off)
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
        check_drafts(page, base)
        check_research_practice(page, base)
        page.goto(base)
        if width == 390:
            page.click("#menu")
            page.click('#drawer a[href="/research/"]')
        else:
            page.click('nav.site a[href="/research/"]')
        assert page.url == base + "research/"
        page.click('main a[href="/course/"]')
        assert page.url == base + "course/"
        page.goto(base + "reference/")
        page.click('main a[href="/research/recipes/"]')
        page.click('main a[href="/research/recipes/build-a-skill/"]')
        quiz = page.locator("main fieldset.quiz")
        assert quiz.locator("label").count() == 3
        quiz.locator("label").nth(1).click()
        assert quiz.locator("p.ok").is_visible()
        assert page.locator("main button[data-copy]").count() >= 1
        assert page.locator('main a[href$="/SKILL.md"]').count() == 1
        if width == 390:
            page.click("#menu")
            assert page.locator('#drawer a[href="/research/recipes/"]').is_visible()
        page.goto(base)
        assert page.locator(".jobs a").count() == 12
        page.click('.made a[href="/start/"]')
        assert page.url == base + "start/"
        with Path("course-files/education-wages.csv").open(newline="") as f:
            sample = [r for r in csv.DictReader(f) if r["person_id"] in {"13", "14", "16"}]
        cells = page.locator("#step-1 tbody td").all_text_contents()
        assert [cell.replace("−", "-") for cell in cells] == [
            r[k] for r in sample for k in ("person_id", "age", "hours_per_week", "hourly_wage")
        ]
        pay = [Decimal(r["hourly_wage"]) for r in sample if r["hourly_wage"] != "-99"]
        assert len(pay) == 2 and f"${sum(pay) / len(pay):.2f}" in page.locator("#step-1").text_content()
        page.locator('label:has(input[name="ask"][value="b"])').click()
        assert "IDs 13, 14 and 16" in page.locator("#step-2 pre:visible").inner_text()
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
        page.goto(base + "latex/write-a-paragraph/")
        exercise = page.locator("[data-fill]")
        for blank, sign in enumerate(("\\%", "\\&")):
            exercise.locator("input").nth(blank).fill(sign)
        exercise.locator(".btn.main").click()
        assert "Right." in exercise.locator(".fb").inner_text()
        page.goto(base + "python/topics/missing-values.html")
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
            minus = {}
            for query, want in QUERIES.items():
                page.goto(base + "search/?" + urlencode({"q": query}))
                page.wait_for_selector("[data-search-results] a")
                top = results(page)
                assert want in top, (query, top)
                if query == "stop point":
                    assert QUERIES["agent stop point"] in top, top
                if query == "build a skill":
                    assert top[0] == want, top
                if query in ("-99", "−99"):
                    minus[query] = page.locator("[data-search-results] a").evaluate_all(
                        "els => els.slice(0, 5).map(a => a.getAttribute('href'))")
            assert minus["-99"] == minus["−99"], minus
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
