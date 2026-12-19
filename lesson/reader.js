// Econ101 reading shell. Course builds embed a local copy, including the outline.
(() => {
  const catalog = CONFIG_TOKEN,
    edition = KEY_TOKEN;
  const source = document.currentScript?.src;
  function mount() {
    if (
      document.querySelector("econ-reader") ||
      (edition !== "hub" && document.querySelector("script[data-textbook]"))
    )
      return;
    const all = (s, r = document) => Array.from(r.querySelectorAll(s)),
      first = (s, r = document) => r.querySelector(s);
    const clean = (s) => s.replace(/\s+/g, " ").replace(/[¶#]$/, "").trim();
    const esc = (s) =>
      String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
    const integrated = edition === "hub";
    const names = {
      hub: "Research tools",
      ai: "AI for research",
      github: "GitHub",
      markdown: "Markdown",
      python: "Python",
      latex: "LaTeX",
    };
    const key = integrated ? document.body.dataset.course || "hub" : edition;
    const group = catalog[key];
    if (!group) return;
    const base = integrated
      ? new URL(key === "hub" ? "/" : "/" + key + "/", location.href)
      : source
        ? new URL(
            { ai: "../", markdown: "../../", latex: "../", python: "./" }[
              key
            ] || "./",
            source,
          )
        : new URL("./", location.href);
    const relative = decodeURI(location.pathname.slice(base.pathname.length));
    const path =
      relative.endsWith("/") || !relative
        ? relative + "index.html"
        : relative.endsWith(".html")
          ? relative
          : relative + ".html";
    const home = path === "index.html",
      sim = key === "github" && path === "course.html",
      story = key === "github" && home;
    const loc = (p) =>
      new URL(
        location.protocol === "file:"
          ? p
          : p.replace(/index\.html$/, "") || "./",
        base,
      ).href;
    const site = (p) => (integrated ? "/" + p : loc(p || "index.html"));
    if (document.querySelector('meta[http-equiv="refresh"]')) return;
    const host = document.createElement("econ-reader");
    const root = host.attachShadow({ mode: "open" }),
      $ = (s) => first(s, root),
      $$ = (s) => all(s, root);
    root.innerHTML =
      "<style>" +
      STYLE_TOKEN +
      '</style><div class="book"><div class="progress"></div>' +
      BAR_TOKEN +
      "</div>";
    const target = first(".ec-cover h1,main h1,article h1,h1");
    const landing = home && key !== "hub";
    const title = sim
      ? "GitHub practice simulator"
      : landing
        ? names[key]
        : clean(target?.innerText || document.title.split(" | ")[0]);
    const main = first("main") || document.body;
    const headings = sim
      ? []
      : all("main h2,main .step-head h3,article h2")
          .filter(
            (h) =>
              h.offsetHeight &&
              !h.closest(
                "section#you-will-learn,#preview,.md-sidebar,.sidebar,.modal,.ec-sheet,nav",
              ) &&
              clean(h.innerText),
          )
          .slice(0, 50);

    const item = (p, t) => '<a href ="' + esc(loc(p)) + '">' + esc(t) + "</a>";
    const summary = {
      hub: [
        "Follow one question from your first AI conversation to a finished paper. No programming experience required.",
        "Draft a research plan and check what AI suggests.",
        "Read a note, a code change and a figure.",
      ],
      ai: [
        "What can an assistant do for your project, and what do you need to verify?",
        "Ask for a plan before sharing data.",
        "Separate a suggestion from a result.",
      ],
      github: [
        "Your coauthor sees a different draft. How do you find out which changes were saved and shared?",
        "Compare a local file with a saved version.",
        "Check which edits reached GitHub.",
      ],
      markdown: [
        "How do a few plain-text marks turn a research question into a structured note?",
        "Read a heading and a list in plain text.",
        "Preview your note and save a copy.",
      ],
      python: [
        "Which countries are behind the dots in a scatterplot? Read the code and check the sample.",
        "Identify the year selected by a filter.",
        "Compare the output with the original research question.",
      ],
      latex: [
        "How does a plain-text source file become a typeset paper?",
        "Recognize the title and author commands.",
        "Compile a document and compare it with the source.",
      ],
    }[key];
    const ordered = {
      hub: [
        "index.html",
        "start/",
        "conversation/",
        "read/",
        "guides/",
        "workflows/",
        "reference/",
        "glossary/",
        "search/",
        "about/",
      ],
      ai: [
        "index.html",
        "00_Start_Here/index",
        "00_Start_Here/First_Conversation",
        "00_Start_Here/What_",
        "00_Start_Here/Ground",
        "00_Start_Here/Check",
        "00_Start_Here/First_Task",
      ],
      markdown: [
        "index.html",
        "start-here/first-note",
        "start-here/practice",
        "start-here/save",
        "start-here/organize",
        "start-here/instructions",
        "start-here/troubleshooting",
        "start-here/exercises",
        "handbooks/",
        "deep/",
      ],
      latex: [
        "index.html",
        "first-document/",
        "write-a-paragraph/",
        "read-an-equation/",
        "read-a-table/",
        "insert-a-figure/",
        "cite-a-paper/",
        "review-your-paper/",
        "go-deeper/",
        "cheatsheet/",
        "templates/",
        "resources/",
      ],
      python: [
        "index.html",
        "lessons/index",
        "lessons/",
        "projects/index",
        "projects/",
        "reference/index",
        "reference/",
      ],
      github: ["index.html", "course.html", "help.html"],
    }[key];
    const rank = (p) => {
      const i = ordered.findIndex((x) => p.startsWith(x));
      return i < 0 ? 100 : i;
    };
    const pages = group.slice().sort((a, b) => rank(a[0]) - rank(b[0]));
    const pos = pages.findIndex(([p]) => p === path);
    const buckets = new Map();
    for (const [p, t] of pages) {
      let label =
        key === "hub"
          ? "Explore Econ101"
          : key === "github"
            ? "GitHub for research"
            : p === "index.html"
              ? "Getting started"
              : p.split("/")[0].replace(/^\d+_/, "").replace(/[-_]/g, " ");
      if (key === "latex")
        label =
          rank(p) < 8
            ? "Getting started"
            : p.startsWith("about/")
              ? "About"
              : "Go deeper";
      if (
        (key === "markdown" && p.startsWith("start-here")) ||
        label === "Start Here"
      )
        label = "Getting started";
      if (key === "python" && p.startsWith("lessons/"))
        label =
          p.split("/").length > 2
            ? p
                .split("/")[1]
                .replace(/^\d+-/, "")
                .replace("viz", "Visualization")
            : "Getting started";
      if (label.endsWith(".html")) label = "About";
      label = label[0].toUpperCase() + label.slice(1);
      if (!buckets.has(label)) buckets.set(label, []);
      buckets
        .get(label)
        .push([
          p,
          p === "index.html"
            ? "Overview"
            : p === "course.html"
              ? "Practice simulator"
              : t,
        ]);
    }
    const menu = integrated
      ? [
          ["/guides/", "Guides"],
          ["/glossary/", "Glossary"],
          ["/workflows/", "Workflows"],
          ["/about/", "About"],
        ]
      : pages
          .slice(0, 3)
          .map(([p, t], i) => [
            loc(p),
            i === 0
              ? "Overview"
              : i === 1
                ? "Start here"
                : key === "github"
                  ? "Help"
                  : "Next lesson",
          ]);
    $(".brand").href = site("");
    $(".topnav").innerHTML = menu
      .map(([url, name]) => '<a href ="' + esc(url) + '">' + name + "</a>")
      .join("");
    if (!sim)
      headings.forEach((h, i) => {
        if (h.tagName === "H2" && !story) {
          h.classList.add("ec-numbered");
          h.dataset.section = String(i + 1).padStart(2, "0");
        }
      });
    const sections = headings.map((h, i) => {
      const dest = h.closest(".step[id]") || h;
      if (!dest.id) dest.id = "econ-section-" + i;
      return [dest, clean(h.innerText).slice(0, 90)];
    });
    const onpage =
      '<ul class="onpage">' +
      sections
        .map(
          ([el, label], i) =>
            '<li><a data-idx="' +
            i +
            '" href ="#' +
            esc(encodeURIComponent(el.id)) +
            '">' +
            esc(label) +
            "</a></li>",
        )
        .join("") +
      "</ul>";
    const units = [...buckets]
      .map(
        ([unit, entries], i) =>
          '<details class="unit" ' +
          (entries.some(([p]) => p === path) ? "open" : "") +
          '><summary><span class="n">' +
          String(i + 1).padStart(2, "0") +
          "</span>" +
          esc(unit) +
          '</summary><ul class="lessons">' +
          entries
            .map(
              ([p, t]) =>
                "<li>" +
                (p === path
                  ? '<a aria-current="page" href ="' +
                    esc(loc(p)) +
                    '">' +
                    esc(t) +
                    "</a>" +
                    onpage
                  : item(p, t)) +
                "</li>",
            )
            .join("") +
          "</ul></details>",
      )
      .join("");
    const switcher = integrated
      ? '<details class="unit" ' +
        (key === "hub" ? "open" : "") +
        '><summary>All five guides</summary><ul class="lessons">' +
        Object.keys(names)
          .slice(1)
          .map((k) => '<li><a href ="/' + k + '/">' + names[k] + "</a></li>")
          .join("") +
        "</ul></details>"
      : "";
    $("#library").innerHTML =
      '<div class="prog">' +
      esc(names[key]) +
      " · " +
      pages.length +
      ' pages<div class="bar"><i></i></div></div>' +
      switcher +
      units;
    const prev = pages[pos - 1],
      next = pages[pos + 1];
    function connections() {
      return [prev, next]
        .map((entry, i) =>
          entry
            ? '<a href ="' +
              esc(loc(entry[0])) +
              '"><small>' +
              (i ? "Continue →" : "Previous ←") +
              "</small><b>" +
              esc(key === "github" && entry[0] === "course.html" ? "Practice simulator" : entry[1]) +
              "</b></a>"
            : "",
        )
        .join("");
    }
    const firstP = target?.nextElementSibling;
    const leads = {
      "read/index.html":
        "What changes when you replace 2007 with 2002 in a Python filter?",
      "conversation/index.html":
        "How do you ask for a useful analysis plan before you have any data?",
      "start/index.html":
        "Follow one question from your first prompt to a figure in your paper.",
      "workflows/index.html":
        "Choose a task and follow it across two research tools.",
      "guides/index.html":
        "Start with a tool you need today, or follow one project through all five guides.",
      "reference/index.html":
        "Find a command, work out what a file contains or look up a common error.",
      "glossary/index.html":
        "Look up the technical words you encounter in a research project.",
      "about/index.html":
        "A guide for researchers starting with AI, code and academic writing.",
      "search/index.html":
        "Find a topic across the five guides and their worked examples.",
      "start-here/practice/index.html":
        "Which marks create headings, lists and emphasis? Try changing one line of a reading note.",
      "insert-a-figure/index.html":
        "How do you get a figure from your analysis into a paper with the right caption?",
      "lessons/02-data/02-selecting.html":
        "Two samples can have the same number of rows. How do you check which year you selected?",
      "help.html":
        "Look up a GitHub Desktop task or find your way back after a mistake.",
    };
    const goalList = first("section#you-will-learn ul");
    const canLift =
      firstP?.matches("p") &&
      !firstP.children.length &&
      firstP.innerText.length > 38 &&
      firstP.innerText.length < 220 &&
      !firstP.className;
    const intro = home
      ? summary[0]
      : sim
        ? "Try a change in a fictional project without touching your own files."
        : leads[path] ||
          (key === "ai" ? first("meta[name=description]")?.content : null) ||
          (canLift ? clean(firstP.innerText) : null) ||
          (goalList
            ? "Learn to " +
              clean(goalList.innerText.split("\n")[0]).replace(/^./, (c) =>
                c.toLowerCase(),
              )
            : null);
    const goals = first("section#you-will-learn");
    const objectives = goals
      ? all("li", goals)
          .slice(0, 4)
          .map((li) => clean(li.innerText))
      : [];
    const overview = home
      ? summary.slice(1)
      : objectives.length
        ? objectives
        : sections
            .map((s) => s[1])
            .filter((s) => !/^Contents|^On this page|^You will learn/i.test(s))
            .slice(0, 3);
    const minutes = Math.max(
      1,
      Math.round(main.innerText.trim().split(/\s+/).length / 200),
    );
    const hasGoals = home || objectives.length;
    $("#opening").innerHTML =
      '<nav class="crumbs" aria-label="Breadcrumb"><a href ="' +
      esc(site("")) +
      '">Econ101</a> / ' +
      item("index.html", names[key]) +
      '</nav><div class="kicker">' +
      esc(names[key]) +
      " · " +
      (home
        ? "Overview"
        : pos >= 0
          ? "Page " + (pos + 1) + " of " + pages.length
          : "Guide") +
      "</div><h1>" +
      esc(title) +
      "</h1>" +
      (intro ? '<p class="lede">' + esc(intro) + "</p>" : "") +
      '<div class="facts"><span><b>' +
      (sim ? "15–20</b> min practice" : minutes + "</b> min read") +
      "</span><span>" +
      esc(
        home
          ? "Getting started"
          : [...buckets].find(([, list]) =>
              list.some(([p]) => p === path),
            )?.[0] || names[key],
      ) +
      "</span></div>" +
      (overview.length
        ? '<div class="split head-split"><div class="box outlined"><div class="lbl">' +
          (hasGoals ? "By the end you can" : "In this guide") +
          "</div><ol>" +
          overview.map((x) => "<li>" + esc(x) + "</li>").join("") +
          '</ol></div><nav class="m m-connect card"><span class="m-lbl">Connections</span>' +
          connections() +
          "</nav></div>"
        : "");
    $("#next").innerHTML = connections();
    const tip = {
      ai: [
        "Prompt",
        "The question or instructions you give an AI assistant.",
        "Ask for a plan.",
        "Tell the assistant what evidence it can use and which information is missing.",
        "A polished answer is verified.",
        "Open the source and check each claim.",
      ],
      github: [
        "Commit",
        "A named checkpoint of selected changes.",
        "Saved locally",
        "A commit records a version on your computer.",
        "Shared online",
        "Push publishes local commits to the remote repository.",
      ],
      markdown: [
        "Heading",
        "A line starting with a hash and a space introduces a section.",
        "Source",
        "# Research notes",
        "Preview",
        "Research notes",
      ],
      python: [
        "Filter",
        "A condition that selects the observations you want to keep.",
        "Code",
        'data[data["year"] == 2007]',
        "Meaning",
        "Keep only observations from 2007.",
      ],
      latex: [
        "Compile",
        "Turn a .tex source file into a typeset document.",
        "Source",
        "\\section{Results}",
        "PDF",
        "1  Results",
      ],
      hub: [
        "Replication",
        "Repeating an analysis to check whether you obtain the reported results.",
        "Research question",
        "Do people live longer in richer countries?",
        "Evidence",
        "Compare countries in one year. Describe the pattern without claiming causality.",
      ],
    }[key];
    const views =
      '<div class="m card m-views"><span class="m-lbl">Two views</span><div class="tabs" role="tablist">' +
      [2, 4]
        .map(
          (n, i) =>
            '<button role="tab" aria-selected="' +
            !i +
            '">' +
            esc(tip[n]) +
            "</button>",
        )
        .join("") +
      "</div>" +
      [3, 5]
        .map(
          (n, i) =>
            '<div role="tabpanel" data-name="' +
            esc(tip[n - 1]) +
            '" ' +
            (i ? "hidden" : "") +
            ">" +
            esc(tip[n]) +
            "</div>",
        )
        .join("") +
      "</div>";
    const special = [
      [
        /citation|cite-a-paper|literature.review/i,
        "Citation",
        "A reference to the source behind a specific claim. Check the author, title and original passage.",
      ],
      [
        /equation|regression|ols|fixed.effects/i,
        "Coefficient",
        "The number attached to a variable in a model. Check its units and which comparison it describes.",
      ],
      [
        /privacy|ground.rules|disclosure/i,
        "Permission",
        "Access to material does not automatically include permission to share it with an AI service.",
      ],
      [
        /missing/i,
        "Missing value",
        "An absent measurement. Treating it as zero can change your results.",
      ],
      [
        /figure|chart|plot|viz/i,
        "Caption",
        "A short description of a figure. Include the sample, time period, units and source.",
      ],
      [
        /merg|combin|join/i,
        "Key",
        "A column or group of columns that identifies records in a table. Check for duplicates before joining.",
      ],
      [
        /table/i,
        "Unit of observation",
        "What a single row represents, such as a country in one year.",
      ],
      [
        /folder|path|organize/i,
        "Relative path",
        "A file location described from a starting folder.",
      ],
      [
        /error|troubleshoot/i,
        "Minimal example",
        "The smallest piece of your work that still reproduces a problem.",
      ],
      [
        /notebook/i,
        "Cell",
        "One editable block in a notebook. A code cell can be run on its own.",
      ],
    ].find(([pattern]) => pattern.test(path));
    if (special) {
      tip[0] = special[1];
      tip[1] = special[2];
    }
    const note =
      '<div class="note term"><span class="lbl">Key term</span><b>' +
      tip[0] +
      "</b> · " +
      tip[1] +
      "</div>";
    const slider =
      '<div class="m card m-slider"><label>Sample year <output>2007</output></label><input type="range" min="2002" max="2007" step="5" value="2007" aria-label="Sample year"><code>year == <b>2007</b></code><span class="demo">Both years have 142 countries. Check the year as well as the count.</span></div>';
    const branch =
      '<details class="m m-branch card"><summary><span class="m-lbl">Go deeper</span><span class="t">What should I check?</span><span class="act"></span></summary><div class="body">' +
      {
        ai: "Compare each number and citation to the actual paper. Record the page or table.",
        github:
          "Compare the changed lines before you commit. Check the branch before sharing.",
        markdown:
          "Preview the saved .md file. Check headings, links and list indentation.",
        python:
          "Check units, missing values and the number of rows before and after a filter.",
        latex:
          "Compile after each small change and read the first error before fixing later ones.",
        hub: "Before using an AI edit, compare it to a saved version of your work.",
      }[key] +
      "</div></details>";
    $("#notes").innerHTML =
      note +
      (key === "ai"
        ? '<details class="m m-myth card"><summary><span class="m-lbl">Common misconception</span><b>' +
          tip[4] +
          '</b></summary><div class="body">' +
          tip[5] +
          "</div></details>"
        : views) +
      (key === "python" || key === "hub" ? slider : "") +
      branch;
    if (special) $(".m-views")?.remove();
    if (key === "latex" && path.includes("equation"))
      $("#notes").insertAdjacentHTML(
        "beforeend",
        '<div class="m card m-pin"><span class="m-lbl">Reading an equation</span><div class="eq">yᵢ = α + βxᵢ + εᵢ</div><dl><dt>α</dt><dd>Intercept</dd><dt>β</dt><dd>Slope</dd><dt>εᵢ</dt><dd>Error term</dd></dl></div>',
      );
    const lookup = $("#q");
    const results = document.createElement("div");
    results.className = "results";
    results.hidden = true;
    lookup.after(results);
    function find() {
      const q = lookup.value.trim().toLowerCase();
      results.hidden = !q;
      const library = Object.entries(catalog).flatMap(([k, arr]) =>
        arr.map(([p, t]) => [
          integrated
            ? "/" + (k === "hub" ? "" : k + "/") + p.replace(/index\.html$/, "")
            : loc(p),
          names[k] + " · " + t,
        ]),
      );
      const matches = library
        .concat(sections.map(([e, t]) => ["#" + encodeURIComponent(e.id), t]))
        .filter(([, t]) => t.toLowerCase().includes(q))
        .slice(0, 9);
      results.innerHTML =
        matches
          .map(([u, t]) => '<a href ="' + esc(u) + '">' + esc(t) + "</a>")
          .join("") || "No matching titles";
    }
    lookup.addEventListener("input", find);
    lookup.onkeydown = (e) => {
      if (e.key === "Enter") first("a", results)?.click();
      if (e.key === "Escape") results.hidden = true;
    };
    root.addEventListener("click", (e) => {
      if (e.target !== lookup) results.hidden = true;
    });
    document.addEventListener("click", (e) => {
      if (e.target !== host) results.hidden = true;
    });
    const outline = $(".outline"),
      opener = $("[data-open-outline]");
    function drawer(open) {
      outline.classList.toggle("open", open);
      $(".backdrop").classList.toggle("show", open);
      opener.setAttribute("aria-expanded", open);
      (open ? $(".outline-head button") : opener).focus({
        preventScroll: true,
      });
    }
    opener.onclick = () => drawer(true);
    $$("[data-close-outline]").forEach(
      (b) => (b.onclick = () => drawer(false)),
    );
    outline.onkeydown = (e) => {
      if (e.key === "Escape") drawer(false);
    };
    outline.onclick = (e) => {
      if (e.target.closest("a") && outline.classList.contains("open"))
        drawer(false);
    };
    $("#focusBtn").onclick = () => {
      const on = $(".book").classList.toggle("focus");
      $("#focusBtn").setAttribute("aria-pressed", on);
      host.toggleAttribute("focused", on);
    };
    $("#printBtn").onclick = () => window.print();
    let opened = [];
    addEventListener("beforeprint", () => {
      opened = [
        ...all("details:not([open])", host),
        ...$$("#notes details:not([open])"),
      ];
      opened.forEach((d) => (d.open = true));
    });
    addEventListener("afterprint", () =>
      opened.forEach((d) => (d.open = false)),
    );
    const tabs = $$("[role=tab]");
    tabs.forEach((t, i) => {
      t.onclick = () => {
        tabs.forEach((b, j) => b.setAttribute("aria-selected", i === j));
        $$("[role=tabpanel]").forEach((p, j) => (p.hidden = i !== j));
      };
      t.onkeydown = (e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          tabs[1 - i].focus();
          tabs[1 - i].click();
        }
      };
    });
    const range = $(".m-slider input");
    if (range)
      range.oninput = () => {
        for (const e of $$(".m-slider output,.m-slider b"))
          e.textContent = range.value;
        const chart = first(".chart select");
        if (chart) {
          chart.value = range.value;
          chart.dispatchEvent(new Event("change"));
        }
      };
    const chart = first(".chart select");
    if (chart && range)
      chart.addEventListener("change", () => {
        range.value = chart.value;
        for (const e of $$(".m-slider output,.m-slider b"))
          e.textContent = chart.value;
      });
    if (
      (key === "python" &&
        !home &&
        !/selecting|loading-data|viz|summaries/.test(path)) ||
      (key === "hub" && !home && !chart)
    )
      $(".m-slider")?.remove();
    function progress() {
      let cur = -1;
      sections.forEach(([el], i) => {
        if (el.getBoundingClientRect().top < 165) cur = i;
      });
      $$(".onpage a").forEach((a, i) =>
        a.classList.toggle("active", i === cur),
      );
      const max = document.documentElement.scrollHeight - innerHeight;
      $(".progress").style.width = $(".prog i").style.width =
        (max > 0 ? Math.min(100, (scrollY * 100) / max) : 0) + "%";
    }
    const style = document.createElement("style");
    style.textContent = NATIVE_TOKEN;
    document.head.append(style);
    host.dataset.book = key;
    if (home) host.classList.add("ec-landing");
    if (sim) host.classList.add("ec-simulator");
    if (story) host.classList.add("ec-story");
    if (target && !sim) target.classList.add("original-title");
    if (!home && !sim && canLift && intro === clean(firstP.innerText))
      firstP.classList.add("original-intro");
    if (key === "ai" && intro)
      for (const el of all("article p"))
        if (!el.children.length && clean(el.innerText) === intro)
          el.classList.add("original-intro");
    if (
      objectives.length &&
      goalList &&
      goalList.children.length === objectives.length &&
      !goalList.querySelector("a,code")
    )
      goalList.closest("section").classList.add("ec-goals");
    if (story && first(".frame .side")) {
      const side = first(".frame .side");
      side.slot = "story";
      host.append(side);
      $("#library").insertAdjacentHTML(
        "beforeend",
        '<slot name="story"></slot>',
      );
    }
    // Keep native editors, tables, math and event listeners in light DOM.
    const native = document.createElement("div");
    native.className = "original-pages";
    for (const child of Array.from(document.body.children))
      if (!["SCRIPT", "LINK", "STYLE", "NOSCRIPT"].includes(child.tagName))
        native.append(child);
    host.append(native);
    document.body.prepend(host);
    document.body.classList.add("reading-edition");
    if (home || sim || document.querySelector("#source"))
      $(".workspace").classList.add("wide");
    addEventListener("scroll", progress, { passive: true });
    addEventListener("resize", progress);
    requestAnimationFrame(() => {
      progress();
      const id = location.hash.slice(1);
      if (id && !sim) {
        const destination = document.getElementById(decodeURIComponent(id));
        if (destination && !destination.classList.contains("original-title"))
          destination.scrollIntoView();
      }
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
