"""Browser check. Needs: pip install playwright, playwright install chromium."""
import tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
WIDTHS = (320, 390, 768, 860, 1024, 1150, 1300, 1440)

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    for name in ("Starter", "Library", "Lesson", "Lesson-Numbered", "Home"):
        for width in WIDTHS:
            page.set_viewport_size({"width": width, "height": 900})
            page.goto((ROOT / f"Econ101-{name}.html").as_uri())
            assert page.evaluate("document.documentElement.scrollWidth") <= width, (name, width)
        ids = page.evaluate("[...document.querySelectorAll('[id]')].map(e => e.id)")
        assert len(ids) == len(set(ids)), name
        print(name, "OK")

    # Practice components: each one leads to its answer, and a typical mistake gets its own explanation.
    page.set_viewport_size({"width": 390, "height": 900})
    page.goto((ROOT / "Econ101-Library.html").as_uri())
    for watch in page.locator("[data-watch]").all():
        for _ in range(watch.locator(".stack > li").count() - 1):
            watch.locator(".btn.main").click()
        assert watch.locator(".btn.main").inner_text() == "Start again"
    fill = page.locator("[data-fill]").first
    for blanks, message in (
        (("wage", ">", "20"), "NameError"), (('"Wage"', ">", "20"), "KeyError"), (('"wage"', "=", "20"), "SyntaxError"),
        (('"wage"', ">", '"20"'), "TypeError"), (('"wage"', ">=", "20"), "sign says something else"), (('"wage"', ">", "20"), "Right."),
    ):
        for i, value in enumerate(blanks):
            fill.locator("input").nth(i).fill(value)
        fill.locator(".btn.main").click()
        assert message in fill.locator(".fb").inner_text(), blanks
    move = page.locator("[data-slide]")
    move.locator("input").fill("20")
    assert "Found it" in move.locator(".goal").inner_text()
    build = page.locator("[data-build]")
    for order, message in ((("groupby",), "NameError"), (("import", "read_csv", "== -99", "groupby", "print("), "result is wrong"), (("import", "read_csv", "!= -99", "groupby", "print("), "Right.")):
        build.get_by_text("Start again").click()
        for line in order:
            build.locator(".pool button", has_text=line).click()
        build.locator(".btn.main").click()
        assert message in build.locator(".fb").inner_text(), order
    guess = page.locator("[data-guess]")
    for value, message in (("21", "what a person would do"), ("-19", "saw it coming")):
        guess.locator("input").fill(value)
        guess.locator(".btn.main").click()
        assert message in guess.locator(".fb").inner_text(), value
    blanks = page.locator("[data-fill]").nth(1)
    for values, message in ((("tabular", ""), "This makes a table."), (("equation", "figure"), "Not this one."), (("equation", "equation"), "Right.")):
        for i, value in enumerate(values):
            blanks.locator("input").nth(i).fill(value)
        blanks.locator(".btn.main").click()
        assert message in blanks.locator(".fb").inner_text(), values
    slides = page.locator("[data-follow]")
    slides.nth(0).locator("input").fill("21")
    assert "$11.64" in slides.nth(0).inner_text() and "21 of them codes" in slides.nth(0).inner_text()
    slides.nth(1).locator("input").fill("60")
    assert "the average of all six is $26.67" in slides.nth(1).inner_text()
    places = page.locator("[data-places]")
    places.get_by_text("Pushed").click()
    assert places.locator(".st.on").count() == 3
    page.locator("[data-preview] textarea").fill("# One\n- **two**")
    assert page.locator("[data-out] h4").inner_text() == "One" and page.locator("[data-out] strong").count() == 1
    print("Practice components OK")

    # The shared script belongs to no tool: without data-tool, no component names one.
    script = (ROOT / "src/components.js").read_text(encoding="utf-8")
    for line in script.splitlines():
        assert line.strip().startswith("//") or not any(t in line for t in ("Python", "LaTeX", "GitHub")), line

    # Paste each component into the starter page, on its own.
    page.goto((ROOT / "Econ101-Library.html").as_uri())
    page.evaluate("Object.defineProperty(navigator, 'clipboard', {value: {writeText: async (t) => { window.copied = t; }}})")
    parts = []
    for i in range(page.locator(".get").count()):
        page.locator(".get").nth(i).click()
        parts.append((page.locator(".comp h3").nth(i).inner_text(), page.evaluate("window.copied")))
    starter = (ROOT / "Econ101-Starter.html").read_text(encoding="utf-8")
    slot = "<!-- Paste a component from Econ101-Library.html here. -->"
    assert slot in starter
    trial = Path(tempfile.mkdtemp()) / "trial.html"
    for name, html in parts:
        trial.write_text(starter.replace(slot, html), encoding="utf-8")
        for width in (390, 1440):
            page.set_viewport_size({"width": width, "height": 900})
            page.goto(trial.as_uri())
            assert page.evaluate("document.documentElement.scrollWidth") <= width, (name, width)
        assert page.locator("#links a").count() == 3, name
    print(len(parts), "components pasted OK")
    # Content that real lessons bring: big images, bare wide tables, long code, many steps.
    cells = "<tr>" + "<td>12345.67</td>" * 14 + "</tr>"
    svg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1600' height='500'/%3E"
    hard = (
        f'<img alt="" src="{svg}"><p><img alt="" src="{svg}"></p><table>{cells}</table>'
        f'<pre>{"long_name " * 30}</pre><p>https://example.org/{"a" * 160}</p><p><code>{"long_name_" * 14}</code></p>'
    )
    steps = "".join(f'<section id="s{i}"><h2>Step {i} has a longer title</h2><p>Text.</p></section>' for i in range(20))
    trial.write_text(starter.replace(slot, hard).replace('<nav class="pager"', steps + '<nav class="pager"'), encoding="utf-8")
    for width in WIDTHS:
        page.set_viewport_size({"width": width, "height": 900})
        page.goto(trial.as_uri())
        assert page.evaluate("document.documentElement.scrollWidth") <= width, ("long content", width)
    page.evaluate("document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('#s16').scrollIntoView()")
    page.wait_for_timeout(200)
    box = page.locator("#links [aria-current]").bounding_box()
    assert 60 < box["y"] < 880, box
    print("Long content OK")

    # Without scripts: contents, notes and both results stay readable, and no dead buttons show.
    plain = browser.new_context(java_script_enabled=False).new_page()
    plain.goto((ROOT / "Econ101-Lesson.html").as_uri())
    assert plain.locator("#links a:visible").count() == 5
    assert plain.locator(".tools button:visible, [data-copy]:visible").count() == 0
    assert plain.locator(".note:visible").count() == 2
    plain.goto((ROOT / "Econ101-Library.html").as_uri())
    assert plain.locator(".play .needjs:visible").count() == 0
    assert plain.locator(".play .nojs:visible").count() == 4
    assert plain.locator(".play .stack li:visible").count() == plain.locator(".play .stack li").count()
    print("No scripts OK")

    # Numbered lesson: a reference in the text must match the section it points to.
    page.set_viewport_size({"width": 390, "height": 900})
    page.goto((ROOT / "Econ101-Lesson-Numbered.html").as_uri())
    assert page.locator('main p a[href="#sample"]').inner_text() == "4.1.1"
    page.click("#menu")
    assert page.locator("#drawer form button").bounding_box()["y"] > 0
    print("Numbered lesson OK")
    assert not errors, errors
    browser.close()
