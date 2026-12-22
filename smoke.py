"""Run with python -m pip install playwright and playwright install chromium."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os

ROOT = Path(__file__).parent
FACTS = json.loads((ROOT / "case/expected.json").read_text())["hours35"]
os.chdir(ROOT / "dist")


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
    "course/units/who-disappeared", "course/teach", "ai", "ai/02_RA_Workflows", "ai/03_Templates",
    "python", "github", "latex", "markdown",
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
    return page.locator("econ-reader .results a:not(.all)").evaluate_all(
        "els => els.slice(0, 3).map(a => a.getAttribute('href'))"
    )


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (320, 390, 768, 1024, 1150, 1440):
        print("Checking width", width, flush=True)
        page = browser.new_page(viewport={"width": width, "height": 920}, reduced_motion="reduce")
        page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        for name in PAGES:
            page.goto(base + (name + "/" if name else ""))
            page.evaluate("document.fonts.ready")
            assert page.evaluate("document.documentElement.scrollWidth") <= width, (name, width)
            assert page.locator("econ-reader .topbar").is_visible()
            assert page.locator("econ-reader #opening h1").is_visible()
            if name:
                assert page.locator('econ-reader[data-design="2.4"]').evaluate("e=>e.shadowRoot.querySelectorAll('#progress').length") == 1, (name,width)
                assert page.locator("econ-reader .prog").count() == 0
                assert page.locator("econ-reader .topbar").evaluate("e=>getComputedStyle(e).position") == "sticky"
            else:
                assert page.locator("econ-reader[data-design]").count() == 0
            text = page.locator("econ-reader #opening").inner_text()
            assert "min read" not in text and "By the end" not in text, name
            assert page.locator("econ-reader .topnav a").all_inner_texts() == ["Story", "Tools", "Course", "Reference"]
            page.locator("#focusBtn").click()
            assert page.locator("econ-reader[focused]").count() == 1, (name,width)
            page.locator("#focusBtn").click()
            if width < 1300:
                page.locator("[data-open-outline]").click()
                assert page.locator("econ-reader .outline").is_visible()
                page.keyboard.press("Escape")
            if name in ("ai", "github", "markdown", "python", "latex"):
                assert page.locator(".ec-opening .ec-start").is_visible()
                assert page.locator(".ec-sheet").is_visible()
        # Story: each switch changes what is shown and resets.
        page.goto(base + "start/#step-5")
        box = page.locator("#step-5")
        good, bad = f"${FACTS['reported_mean']:.2f}", f"${FACTS['invalid_mean']:.2f}"
        assert box.locator(".x-a strong").inner_text() == good and box.locator(".x-b").is_hidden()
        box.get_by_text("Count -99 as a wage").first.click()
        assert box.locator(".x-b strong").inner_text() == bad and box.locator(".x-a").is_hidden()
        box.get_by_role("button", name="Reset").click()
        assert box.locator(".x-a").is_visible()
        page.emulate_media(media="print")
        assert box.locator(".x-a").is_visible() and box.locator(".x-b").is_visible()
        page.emulate_media(media="screen")
        # Margin notes sit beside the text on wide screens only.
        page.goto(base + "start/")
        note = page.locator(".x-side").first.bounding_box()
        text = page.locator("#step-1 > p").first.bounding_box()
        assert (note["x"] >= text["x"] + text["width"]) == (width >= 1100), (width, note, text)
        # Approved term notes are paired on desktop and opt-in on phones.
        term = page.locator('button[data-key="dictionary"]')
        definition = page.locator('aside[data-key="dictionary"]')
        assert definition.is_visible() == (width >= 1100)
        term.click()
        assert definition.is_visible() and term.get_attribute("aria-pressed") == "true"
        if width >= 1100:
            paragraph = term.locator("..").bounding_box()
            assert definition.bounding_box()["x"] >= paragraph["x"] + paragraph["width"] - 1
        page.keyboard.press("Escape")
        assert definition.is_visible() == (width >= 1100)
        # The slider swaps precomputed averages.
        slider = page.locator(".x-people input")
        slider.fill(str(FACTS["missing"]))
        assert page.locator(".x-people [data-mean]").inner_text() == bad
        assert page.locator(".x-grid .slipped").count() == FACTS["missing"]
        slider.fill("0")
        assert page.locator(".x-people [data-mean]").inner_text() == good
        # Quiz feedback appears for the chosen answer only.
        quiz = page.locator(".x-quiz").first
        assert quiz.locator("p:visible").count() == 0
        quiz.get_by_label("Who is in the average, and how many?").check()
        assert quiz.locator("p:visible").all_inner_texts()[0].startswith("Yes.")
        page.goto(base + "course/units/who-disappeared/")
        assert page.locator(".x-flow").is_hidden()
        page.locator(".x-compare summary").click()
        assert page.locator(".x-flow").is_visible()
        # Old walkthrough keeps its anchors, file tabs and year switch.
        page.goto(base + "examples/income-life/#step-7")
        assert page.locator("#step-7").is_visible()
        for file in ["note", "code", "data", "paper", "figure"]:
            page.locator("[data-file=" + file + "]").click()
            assert page.locator("[data-panel=" + file + "]").is_visible()
        for path in ("examples/income-life/", "read/", "conversation/"):
            page.goto(base + path)
            page.locator(".chart select").select_option("2002")
            assert page.locator('g[data-year="2002"] circle:visible').count() == 142
        for anchor in ("part1", "part3", "review"):
            assert page.locator("#" + anchor).count() == 1, (name,width)
        page.goto(base + "workflows/#task-7")
        assert page.locator("#task-7").is_visible()
        # Keyboard: skip link, radio arrows and search results.
        page.goto(base + "start/#step-5")
        page.locator("#step-5 input[value=a]").focus()
        page.keyboard.press("ArrowRight")
        assert page.locator("#step-5 .x-b").is_visible()
        page.goto(base + "guides/")
        page.locator("econ-reader .skip").focus()
        page.keyboard.press("Enter")
        assert page.evaluate("document.querySelector('econ-reader').shadowRoot.activeElement?.tagName") == "H1"
        page.locator("econ-reader #search").click()
        page.locator("econ-reader #q").fill("citation undefined")
        page.wait_for_selector("econ-reader .results a:not(.all)")
        page.keyboard.press("Enter")
        page.wait_for_url("**/latex/learn/troubleshooting/#bibliography")
        # Top-bar search.
        page.goto(base + "guides/")
        page.locator("econ-reader #search").click()
        lookup = page.locator("econ-reader #q")
        for query, want in QUERIES.items():
            lookup.fill(query)
            page.wait_for_selector("econ-reader .results a:not(.all)")
            assert want in results(page), (query, results(page))
        lookup.fill("zzzqqq")
        assert "No match" in page.locator("econ-reader .results").inner_text()
        page.keyboard.press("Escape")
        assert page.locator("econ-reader .results").is_hidden()
        # Full search page: query string, filters and an empty result.
        page.goto(base + "search/?q=merge")
        page.wait_for_selector(".x-results a")
        page.locator("select[name=tool]").select_option("python")
        assert all(h.startswith("/python/") for h in page.locator(".x-results a").evaluate_all("e => e.map(a => a.getAttribute('href'))"))
        page.locator("input[name=q]").fill("zzzqqq")
        assert "No results" in page.locator("[data-search-status]").inner_text()
        assert page.locator("input[name=q]").input_value() == "zzzqqq"
        page.goto(base + "reference/")
        page.locator("[data-filter]").fill("LaTeX")
        assert page.locator("[data-filter-status]").inner_text().endswith("matches")
        # Native course behaviour survives the shared shell.
        page.goto(base + "markdown/")
        page.locator(".ec-start").click()
        page.locator("#source").fill("# Reading a paper")
        assert page.locator("#source").input_value() == "# Reading a paper"
        page.goto(base + "latex/first-document/")
        if width >= 768:
            page.locator("#themeBtn").click()
            assert page.locator("body").get_attribute("data-md-color-scheme") == "slate"
            page.locator("#themeBtn").click()
            assert page.locator("body").get_attribute("data-md-color-scheme") == "default"
        page.goto(base + "markdown/start-here/practice/")
        page.goto(base)
        assert page.locator("#resume").evaluate("a=>new URL(a.href).pathname").startswith("/markdown/")
        page.goto(base + "github/")
        page.locator('label[for="sam"]').click()
        assert page.locator(".draft.shared").is_visible()
        assert not page.locator(".draft.local").is_visible()
        page.locator(".ec-start").click()
        page.wait_for_url("**/#step-1")
        page.locator('[data-done="1"]').first.click()
        assert page.locator('[data-done="1"]').first.get_attribute("aria-pressed") == "true"
        page.close()
    # A nested not-found page still gets the shared shell and its styles.
    for tool in ("latex", "markdown"):
        missing = browser.new_page()
        failed = []
        missing.on("response", lambda r: failed.append(r.url) if r.status >= 400 else None)
        missing.goto(base + tool + "/404.html")
        assert missing.locator("econ-reader").count() == 1 and not failed, (tool, failed)
        missing.close()
    # Without scripts the lessons and navigation still read.
    plain = browser.new_page(java_script_enabled=False, viewport={"width": 390, "height": 920})
    plain.goto(base + "start/")
    assert plain.locator(".econ-nav a", has_text="Reference").is_visible()
    assert plain.locator("#step-1 h2").is_visible()
    assert plain.evaluate("document.documentElement.scrollWidth") <= 390
    plain.close()
    browser.close()
assert not errors, errors
print("All viewport and interaction checks passed.")
