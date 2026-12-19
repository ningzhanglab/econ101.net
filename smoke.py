"""Run with python -m pip install playwright and playwright install chromium."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

os.chdir(Path(__file__).parent / "dist")


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
Thread(target=server.serve_forever, daemon=True).start()
base = f"http://127.0.0.1:{server.server_port}/"
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (320, 390, 1440):
        page = browser.new_page(
            viewport={"width": width, "height": 920}, reduced_motion="reduce"
        )
        page.route(
            "**/*",
            lambda r: r.continue_() if r.request.url.startswith(base) else r.abort(),
        )
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        for name in (
            "",
            "start",
            "ai",
            "ai/02_RA_Workflows",
            "ai/03_Templates",
            "conversation",
            "read",
            "guides",
            "reference",
            "workflows",
            "about",
            "glossary",
            "python",
            "github",
            "latex",
            "markdown",
            "search",
        ):
            page.goto(base + (name + "/" if name else ""))
            page.evaluate("document.fonts.ready")
            assert page.evaluate("document.documentElement.scrollWidth") <= width, (
                name,
                width,
            )
            if name == "":
                for file in ["note", "code", "data", "paper", "figure"]:
                    page.locator("[data-file=" + file + "]").click()
                    assert page.locator("[data-panel=" + file + "]").is_visible()
            if name in ("", "read", "conversation"):
                page.locator(".chart select").select_option("2002")
                assert page.locator('g[data-year="2002"] circle:visible').count() == 142
            assert page.locator("econ-reader .topbar").is_visible()
            assert page.locator("econ-reader #opening h1").is_visible()
            page.locator("#focusBtn").click()
            assert page.locator("econ-reader[focused]").count() == 1
            page.locator("#focusBtn").click()
            if width < 1300:
                page.locator("[data-open-outline]").click()
                assert page.locator("econ-reader .outline").is_visible()
                page.keyboard.press("Escape")
            if name in ("ai", "github", "markdown", "python", "latex"):
                assert page.locator(".ec-opening .ec-start").is_visible()
                assert (
                    page.locator(".ec-tools [aria-current]").evaluate(
                        "a=>new URL(a.href).pathname"
                    )
                    == f"/{name}/"
                )
                assert page.locator(".ec-sheet").is_visible()
            if name == "ai":
                assert "AI as Your Research Assistant" in page.title()
                assert page.locator("econ-reader .prog").is_visible() == (width >= 1300)
            if name == "conversation":
                assert page.locator(
                    'a[href="/ai/00_Start_Here/First_Conversation.html"]'
                ).count()
            if name == "search":
                page.locator("input[type=text],input[type=search]").first.fill("income")
                page.wait_for_selector(".pagefind-ui__result")
        page.goto(base)
        assert (
            page.locator("#resume").evaluate("a=>new URL(a.href).pathname")
            == "/markdown/"
        )
        page.goto(base + "markdown/")
        page.locator(".ec-start").click()
        page.locator("#source").fill("# Reading a paper")
        assert page.locator("#source").input_value() == "# Reading a paper"
        page.goto(base + "github/")
        page.locator('label[for="sam"]').click()
        assert page.locator(".draft.shared").is_visible()
        assert not page.locator(".draft.local").is_visible()
        page.locator(".ec-start").click()
        page.wait_for_url("**/#step-1")
        page.locator('[data-done="1"]').first.click()
        assert (
            page.locator('[data-done="1"]').first.get_attribute("aria-pressed")
            == "true"
        )
        page.close()
    browser.close()
assert not errors, errors
print("All viewport and interaction checks passed.")
