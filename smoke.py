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
            if name == "ai":
                assert "AI as Your Research Assistant" in page.title()
                assert page.locator(".econ-nav").is_visible()
            if name == "conversation":
                assert page.locator(
                    'a[href="/ai/00_Start_Here/First_Conversation.html"]'
                ).count()
            if name == "search":
                page.locator("input[type=text],input[type=search]").first.fill("income")
                page.wait_for_selector(".pagefind-ui__result")
        page.goto(base)
        assert page.locator("#resume").get_attribute("href") == "/markdown/"
        page.close()
    browser.close()
assert not errors, errors
print("All viewport and interaction checks passed.")
