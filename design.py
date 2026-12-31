"""Shared reading layout. Only transform built pages, never upstream sources."""

import re
from pathlib import Path

# name, headline, first action, further reading, resources, demo label
GUIDES = {
    "ai": (
        "AI for research",
        "Ask for a plan before sharing data. Learn what an AI assistant can tell you and which claims you need to check.",
        "See a conversation",
        "00_Start_Here/First_Conversation.html",
        "02_RA_Workflows/",
        "03_Templates/",
        "A first conversation",
    ),
    "github": (
        "GitHub",
        "Which draft did your coauthor get? Follow one file from Mia’s computer to GitHub and learn how to recover an earlier version.",
        "Follow the file",
        "#step-1",
        "#more",
        "help.html",
        "A change to notes.md",
    ),
    "markdown": (
        "Markdown",
        "Turn a research question into a reading note. See how a few simple marks create headings and lists.",
        "Edit a note",
        "start-here/practice/",
        "deep/",
        "resources/",
        "A reading note",
    ),
    "python": (
        "Python",
        "Read one line of code and see which countries enter a chart. Check whether the analysis answers your question.",
        "Read the example",
        "#read",
        "lessons/",
        "reference/",
        "Income and life expectancy",
    ),
    "latex": (
        "LaTeX",
        "Put your name on a seminar paper. See how two lines of text become the title and author on the page.",
        "Make a first PDF",
        "first-document/",
        "go-deeper/",
        "resources/",
        "A paper title",
    ),
}


def font_css(out):
    css = ""
    # The reader asks for the plain family names; course pages never load the
    # hub bundle, so declare them here for every page.
    for family, name in [
        ("EconText", "source-sans-3"),
        ("EconTitle", "source-serif-4"),
        ("EconCode", "jetbrains-mono"),
        ("Inter", "inter"),
        ("Source Serif 4", "source-serif-4"),
        ("JetBrains Mono", "jetbrains-mono"),
    ]:
        (path,) = (out / "_astro").glob(name + "-latin-wght-normal.*.woff2")
        css += f'@font-face{{font-family:"{family}";src:url(/{path.relative_to(out)}) format("woff2");font-weight:100 900;font-display:swap}}\n'
    return css


def navigation(active, current=None):
    links = "".join(
        f'<a href="/{slug}/"'
        + (' aria-current="page"' if slug == active else "")
        + f">{name}</a>"
        for slug, name in zip(GUIDES, ["AI", "GitHub", "Markdown", "Python", "LaTeX"])
    )
    bar = f"""<div class="econ-nav" data-pagefind-ignore>
    <div class="ec-row"><a class="ec-logo" href="/"><img width="33" height="33" alt="" src="/logo.svg">Econ101</a>
    <div role="navigation" aria-label="Main" class="ec-main"><a href="/start/">Start</a><a href="/guides/">Tools</a><a href="/research/">Research</a><a href="/reference/">Reference</a><a href="/about/">About</a></div>
    <a class="ec-search" href="/search/"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="m13 13 5 5"/></svg>Search</a></div>
    <div class="ec-tools" role="navigation" aria-label="Course switcher">{links}</div></div>"""
    if current:
        bar = bar.replace(
            f'href="/{current}/"', f'href="/{current}/" aria-current="page"'
        )
    return bar


def opening(html, name):
    # Lift the worked example out of each generator's original introduction.
    # Fail the build on upstream markup changes instead of dropping a lesson.
    # The guide already contains a complete two-version example. Keep its
    # fieldset and its controls together instead of extracting HTML fragments.
    if name == "github" and '<section class="versions"' in html:
        for old, new in [
            ('class="opening"', 'class="opening ec-opening"'),
            ('class="sample"', 'class="sample ec-sheet"'),
            ('class="button" id="startBtn"', 'class="button ec-start" id="startBtn"'),
        ]:
            if old not in html:
                raise ValueError(f"Missing GitHub introduction element {old}")
            html = html.replace(old, new, 1)
        return html, ""
    start, stop, demo = {
        "ai": (
            '<section class="hero">',
            '<div class="routes">',
            r"<blockquote>(.*?)</blockquote>",
        ),
        "github": (
            '<p class="series">',
            '<h2 id="start">',
            r'<div class="sample">(.*?)</div>',
        ),
        "python": (
            '<header id="title-block-header"',
            '<section id="read"',
            r'<div class="paper">(.*?)</div>',
        ),
        "markdown": (
            '<div class="course-home landing">',
            '<h2 id="two-ways-to-learn">',
            r'<div class="spread specimen">(.*?)</div>\s*<p>Read the example',
        ),
        "latex": (
            '<div class="course-pair">',
            '<h2 id="getting-started">',
            r'<div class="course-sheet">(.*?)</div>',
        ),
    }[name]
    left, right = html.index(start), html.index(stop, html.index(start))
    old = html[left:right]
    sample = re.search(demo, old, re.S)[1]
    title, description, action, url, deeper, resources, label = GUIDES[name]
    keep = {"markdown": start, "latex": start + "<div>"}.get(name, "")
    heading = re.search(r'<h1 id="([^"]+)"', old)
    anchor = ' id="' + heading[1] + '"' if heading else ""
    cta = f'<a class="ec-start" href="{url}">{action} →</a>'
    if name == "github":
        cta = (
            re.search(r'<p class="start">(.*?)</p>', old, re.S)[1]
            .replace('class="button"', 'class="button ec-start"')
            .replace("Follow a file through three places", action + " →")
        )
    note = {
        "ai": "Read along without an AI account.",
        "github": "A fictional study. Your files stay untouched.",
        "python": (
            re.search(
                r'<p>([^<]*<a href="downloads/00-start/.*?</a>.*?)</p>', old, re.S
            )[1]
            if name == "python"
            else ""
        ),
        "markdown": "Try it in your browser without a GitHub account.",
        "latex": "No account or installation needed.",
    }[name]
    number = list(GUIDES).index(name) + 1
    hero = f"""<div class="ec-cover"><div class="ec-opening">
    <div><div class="ec-label">Guide 0{number} &nbsp; / &nbsp; 05</div>
    <h1{anchor}>{title}</h1><p class="ec-deck">{description}</p>
    <div class="ec-actions">{cta}<a href="{deeper}">Go deeper</a><a href="{resources}">Resources</a></div>
    <div class="ec-note">{note}</div></div>
    <div class="ec-sheet"><div class="ec-label">{label}</div>{sample}</div>
    </div></div>"""
    return html[:left] + keep + html[right:], hero


def integrate(html, name, home):
    # MkDocs instant navigation swaps the article but leaves the course cover
    # and body attributes behind. Full navigation keeps the two in sync.
    html = html.replace('"navigation.instant", ', "")
    hero = ""
    if home:
        html, hero = opening(html, name)
    html = html.replace(
        "</head>",
        '<link rel="stylesheet" href="/reader.css"><script defer src="/site.js"></script></head>',
        1,
    )
    html = html.replace(
        "<body", f'<body data-course="{name}"' + (" data-opening" if home else ""), 1
    )
    where = (
        r'<header id="quarto-header"[^>]*>'
        if not home and 'id="quarto-header"' in html
        else r"<body\b[^>]*>"
    )
    return re.sub(where, lambda m: m[0] + navigation(name) + hero, html, count=1)
