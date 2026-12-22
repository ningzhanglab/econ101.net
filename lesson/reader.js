// Econ101 reading shell. Course builds embed a local copy, including the outline.
(() => {
  const catalog = CONFIG_TOKEN,
    edition = KEY_TOKEN,
    local = LOCAL_TOKEN;
  ENGINE_TOKEN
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
    const kit = !(integrated && key === "hub" && home);
    root.innerHTML =
      "<style>" +
      (kit ? KIT_CSS : STYLE_TOKEN) +
      '</style><div class="book"><div class="progress"></div>' +
      (kit ? KIT_BAR : BAR_TOKEN) +
      "</div>";
    if (kit) $(".progress").id = "progress";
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
      ai: "What can an assistant do for your project, and what do you need to verify?",
      github: "Your coauthor sees a different draft. How do you find out which changes were saved and shared?",
      markdown: "How do a few plain-text marks turn a research question into a structured note?",
      python: "Which countries are behind the dots in a scatterplot? Read the code and check the sample.",
      latex: "How does a plain-text source file become a typeset paper?",
    }[key];
    const ordered = {
      hub: [
        "index.html",
        "start/",
        "guides/",
        "examples/index",
        "examples/",
        "conversation/",
        "read/",
        "course/index",
        "course/check/",
        "course/analyze/",
        "course/own/",
        "course/teach/",
        "course/units/",
        "reference/",
        "workflows/",
        "glossary/",
        "search/",
        "about/",
      ],
      ai: [],
      markdown: [
        "index.html",
        "start-here/first-note",
        "start-here/practice",
        "start-here/organize",
        "start-here/instructions",
        "start-here/save",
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
          ? p.startsWith("course/")
            ? "Course"
            : p.startsWith("examples/") || /^(read|conversation)\//.test(p)
              ? "Examples"
              : /^(reference|workflows|glossary|search)\//.test(p)
                ? "Reference"
                : "Econ101"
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
          ["/start/", "Story"],
          ["/guides/", "Tools"],
          ["/course/", "Course"],
          ["/reference/", "Reference"],
        ]
      : pages
          .slice(0, 3)
          .map(([p], i) => [
            loc(p),
            i === 0 ? "Overview" : i === 1 ? "Start here" : key === "github" ? "Help" : "Next lesson",
          ]);
    $(".brand").href = site("");
    $(".topnav").innerHTML = menu
      .map(
        ([url, name]) =>
          '<a href ="' +
          esc(url) +
          '"' +
          (integrated && key === "hub" && ("/" + path).startsWith(url) ? ' aria-current="page"' : "") +
          ">" +
          esc(name) +
          "</a>",
      )
      .join("");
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
    if (!kit) {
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
          "" +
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
    } else {
      $("#library").innerHTML = '<p class="tool">' + esc(names[key]) + '</p>' +
        (summary ? '<p class="toolq">' + esc(summary) + '</p>' : "") +
        [...buckets].map(([label,entries]) => {
          if (!entries.some(([p]) => p === path))
            return '<p class="group">' + item(entries[0][0],label) + '</p>';
          return '<p class="group">' + esc(label) + '</p><ol class="chapters">' +
            entries.map(([p,t]) => p === path
              ? '<li class="now"><b>' + esc(t) + '</b><div class="onpage links">' +
                sections.map(([el,text]) => '<a href="#' + esc(encodeURIComponent(el.id)) + '">' + esc(text) + '</a>').join("") +
                '</div></li>'
              : '<li>' + item(p,t) + '</li>').join("") + '</ol>';
        }).join("");
    }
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
    const own = first("main [data-lede]");
    const firstP = own || target?.nextElementSibling;
    const leads = {
      "start-here/practice/index.html":
        "Which marks create headings, lists and emphasis? Try changing one line of a reading note.",
      "insert-a-figure/index.html":
        "How do you get a figure from your analysis into a paper with the right caption?",
      "lessons/02-data/02-selecting.html":
        "Two samples can have the same number of rows. How do you check which year you selected?",
      "help.html":
        "Look up a GitHub Desktop task or find your way back after a mistake.",
    };
    const canLift =
      own ||
      (firstP?.matches("p") &&
        !firstP.children.length &&
        firstP.innerText.length > 38 &&
        firstP.innerText.length < 220 &&
        !firstP.className);
    const lifted = canLift ? clean(firstP.innerText) : null;
    const intro = own
      ? lifted
      : home && key !== "hub"
        ? summary
        : sim
          ? "Try a change in a fictional project without touching your own files."
          : leads[path] ||
            (key === "ai" ? first("meta[name=description]")?.content : null) ||
            lifted;
    $("#opening").innerHTML =
      '<nav class="crumbs" aria-label="Breadcrumb"><a href ="' +
      esc(site("")) +
      '">' +
      esc(integrated ? "Econ101" : names[key]) +
      "</a>" +
      (integrated && key !== "hub" ? " / " + item("index.html", names[key]) : "") +
      "</nav><h1>" +
      esc(title) +
      "</h1>" +
      (intro ? '<p class="lede">' + esc(intro) + "</p>" : "");
    $("#next").innerHTML = key === "hub" ? "" : connections();
    $("#notes")?.remove();
    const lookup = $("#q");
    const results = $("#results") || document.createElement("div");
    results.className = "results";
    results.id = "results";
    results.hidden = true;
    lookup.after(results);
    if (kit) {
      $("#search").onclick = () => {
        $("#finder").showModal();
        lookup.focus();
        find();
      };
      results.addEventListener("click", () => $("#finder").close());
    }
    const home_ = (p) => p.replace(/index\.html(?=$|#)/, "");
    const titles = Object.entries(catalog).flatMap(([k, arr]) =>
      arr.map(([p, t]) => ({
        u: integrated ? "/" + (k === "hub" ? "" : k + "/") + home_(p) : loc(p),
        t,
        tool: k,
        x: "",
      })),
    );
    const bundled = local.map((r) => ({
      ...r,
      u: new URL(location.protocol === "file:" ? r.u : home_(r.u) || "./", base).href,
    }));
    let index = integrated ? null : titles.concat(bundled),
      failed = false;
    function load() {
      if (index || failed) return;
      fetch("/search-index.json")
        .then((r) => {
          if (!r.ok) throw Error(r.status);
          return r.json();
        })
        .then((data) => ((index = data), find()))
        .catch(() => ((failed = true), find()));
    }
    function find() {
      const q = lookup.value.trim();
      results.hidden = !q;
      if (!q) return;
      load();
      const here = sections.map(([e, t]) => ({
        u: "#" + encodeURIComponent(e.id),
        t: "On this page",
        h: t,
        tool: key,
        x: "",
      }));
      const matches = econSearch((index || titles).concat(index ? [] : here), q).slice(0, 8);
      const label = (r) => (r.tool === "hub" ? "Econ101" : names[r.tool]) + " · " + r.t + (r.h ? " › " + r.h : "");
      results.innerHTML =
        (matches
          .map((r) => '<a href ="' + esc(r.u) + '">' + esc(label(r)) + "</a>")
          .join("") ||
          "<p>" + (integrated && !index && !failed ? "Loading…" : "No match. Try fewer words.") + "</p>") +
        (integrated
          ? '<a class="all" href ="/search/?q=' + encodeURIComponent(q) + '">Search all text for “' + esc(q) + "”</a>"
          : "");
    }
    lookup.setAttribute("aria-label", "Search");
    lookup.setAttribute("autocomplete", "off");
    lookup.addEventListener("focus", load);
    lookup.addEventListener("input", find);
    lookup.onkeydown = (e) => {
      if (e.key === "Enter") first("a", results)?.click();
      if (e.key === "ArrowDown") (e.preventDefault(), first("a", results)?.focus());
      if (e.key === "Escape") results.hidden = true;
    };
    results.onkeydown = (e) => {
      if (e.key === "Escape") ((results.hidden = true), lookup.focus());
    };
    root.addEventListener("click", (e) => {
      if (e.target !== lookup) results.hidden = true;
    });
    document.addEventListener("click", (e) => {
      if (e.target !== host) results.hidden = true;
    });
    // Courses that ship a light and a dark palette keep their switch.
    const palettes = all("input[name=__palette]");
    if (palettes.length > 1) {
      const theme = document.createElement("button");
      theme.type = "button";
      theme.className = "tbtn";
      theme.id = "themeBtn";
      theme.textContent = "Theme";
      theme.onclick = () =>
        palettes
          .find((p) => p.dataset.mdColorScheme !== document.body.dataset.mdColorScheme)
          ?.click();
      $("#printBtn").before(theme);
    }
    if (kit) {
      const drawer = $("#drawer");
      const contents = $("#library").cloneNode(true);
      contents.removeAttribute("id");
      const nav = $(".topnav").cloneNode(true);
      nav.className = "site-in-menu";
      drawer.append(nav,contents);
      $("#menu").onclick = () => {
        drawer.showModal();
        drawer.querySelector('[aria-current="location"],.now')?.scrollIntoView({block:"nearest"});
      };
      drawer.onclick = e => {if(e.target.closest("a")) drawer.close()};
    } else {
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
    }
    $("#focusBtn").onclick = () => {
      const on = $(".book").classList.toggle("focus");
      $("#focusBtn").setAttribute("aria-pressed", on);
      host.toggleAttribute("focused", on);
    };
    $("#printBtn").onclick = () => window.print();
    let opened = [];
    addEventListener("beforeprint", () => {
      opened = all("details:not([open])", host);
      opened.forEach((d) => (d.open = true));
    });
    addEventListener("afterprint", () =>
      opened.forEach((d) => (d.open = false)),
    );
    function progress() {
      let cur = -1;
      sections.forEach(([el], i) => {
        if (el.getBoundingClientRect().top < 165) cur = i;
      });
      const max = document.documentElement.scrollHeight - innerHeight;
      if (kit && sections.length && scrollY >= max - 2) cur = sections.length - 1;
      $$(".onpage").forEach(list => {
        all("a", list).forEach((a,i) => {
          a.classList.toggle("active", i === cur);
          if (!kit || i !== cur) return a.removeAttribute("aria-current");
          if (a.hasAttribute("aria-current")) return;
          a.setAttribute("aria-current","location");
          const nav = a.closest("#library");
          if (nav) {
            const rect = a.getBoundingClientRect(), frame = nav.getBoundingClientRect();
            if (rect.top < frame.top + 30 || rect.bottom > frame.bottom - 30)
              nav.scrollTop += rect.top - frame.top - frame.height / 2;
          }
        });
      });
      const width = (max > 0 ? Math.min(100, (scrollY * 100) / max) : 0) + "%";
      $(".progress").style.width = width;
      if (!kit) $(".prog i").style.width = width;
    }
    const style = document.createElement("style");
    style.textContent = NATIVE_TOKEN;
    if (kit) style.textContent += KIT_NATIVE;
    document.head.append(style);
    const skip = document.createElement("a");
    skip.href = "#";
    skip.className = "skip";
    skip.textContent = "Skip to content";
    skip.onclick = (e) => {
      e.preventDefault();
      const heading = $("#opening h1");
      heading.tabIndex = -1;
      heading.focus();
    };
    $(".book").prepend(skip);
    if (kit) {
      host.dataset.design = "2.4";
      $(".progress").setAttribute("aria-hidden", "true");
      if (integrated && key !== "hub") $('.topnav a[href="/guides/"]').setAttribute("aria-current","page");
    }
    host.dataset.book = key;
    if (home) host.classList.add("ec-landing");
    if (sim) host.classList.add("ec-simulator");
    if (story) host.classList.add("ec-story");
    if (target && !sim) target.classList.add("original-title");
    if (!sim && canLift && intro === lifted && (own || !home))
      firstP.classList.add("original-intro");
    if (key === "ai" && intro)
      for (const el of all("article p"))
        if (!el.children.length && clean(el.innerText) === intro)
          el.classList.add("original-intro");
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
    if (kit && host.querySelector("[data-econ-kit]")) {
      host.querySelectorAll("[data-econ-kit]").forEach(el => el.classList.add("js"));
      KIT_WIDGETS
    }
    if (sim || document.body.hasAttribute("data-wide") || document.querySelector("#source") || (home && key !== "hub"))
      $(".workspace").classList.add("wide");
    if (kit) new ResizeObserver(progress).observe(host);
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
