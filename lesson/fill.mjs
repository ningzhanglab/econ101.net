// Fill the owner's compiled templates. No site or course stylesheet or reader
// script is imported. The kit itself supplies all page controls and behavior.
import fs from "node:fs";
import { parse, parseFragment, serialize, serializeOuter } from "parse5";
const read = (p) => fs.readFileSync(p, "utf8");
const books = JSON.parse(read(0));
const kit = (name) => read("design-system/Econ101-" + name + ".html");
const starter = kit("Starter"),
  numbered = kit("Lesson-Numbered");
const kids = (n) => n?.childNodes || [];
const attr = (n, key) => n?.attrs?.find((a) => a.name === key)?.value || "";
const has = (n, c) => attr(n, "class").split(/\s+/).includes(c);
const id = (n) => attr(n, "id");
const nodes = (n, test) =>
  kids(n).flatMap((c) => (test(c) ? [c] : nodes(c, test)));
const find = (n, tag) => nodes(n, (x) => x.tagName === tag)[0];
const byClass = (n, c) => nodes(n, (x) => has(x, c))[0];
const text = (n) => n?.value ?? kids(n).map(text).join("");
const label = (n) => text(n).replace(/¶/g, "").replace(/\s+/g, " ").trim();
// A heading without the number box that some old layouts put in front of it.
const headline = (n) => label({ childNodes: kids(n).filter((c) => !has(c, "num")) });
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const library = parse(read("design-system/src/library.html"));
function component(key) {
  const c = nodes(library, (n) => id(n) === "c-" + key)[0];
  if (!c) throw Error(key);
  return kids(c)
    .filter((x) => x.tagName)
    .slice(2)
    .map(serializeOuter)
    .join("\n");
}
const names = {
  hub: "Econ101",
  ai: "AI",
  github: "GitHub",
  markdown: "Markdown",
  python: "Python",
  latex: "LaTeX",
};
const questions = {
  hub: "Research tools in the age of AI",
  ai: "How do I use AI and check its answers?",
  github: "What changed and who can see it?",
  markdown: "How can I share readable research notes?",
  python: "Where does the number come from?",
  latex: "How do I turn my draft into a paper?",
};
const url = (key, path) =>
  "/" + (key === "hub" ? "" : key + "/") + path.replace(/index\.html$/, "");
const plain = new Set(
  "p ol ul li dl dt dd strong em b i sup sub kbd details summary blockquote table caption thead tbody tfoot tr td th img figure figcaption a code pre hr br wbr mark small h3 h4 h5 h6 s del ins abbr".split(
    " ",
  ),
);
const reserved = new Set([
  "top",
  "lesson",
  "progress",
  "menu",
  "search",
  "focus",
  "print",
  "rail",
  "links",
  "drawer",
  "finder",
  "query",
  "results",
]);
const byAttr = (n, s) => nodes(n, (x) => x.attrs?.some((a) => a.name === s))[0];
const byId = (n, s) => nodes(n, (x) => id(x) === s)[0];
const omit = new Set(
  "script style link template iframe footer nav noscript dialog".split(" "),
);
const skipClasses =
  "finder topbar code-bar headerlink anchorjs-link sidebar pager foot toc quarto-title-meta title-block-header md-content__button md-code__nav md-clipboard code-copy-button done-row kicker top-links x-filter search crumb eyebrow md-path series".split(
    " ",
  );
// Set from the course catalog. The patterns below serve pages without one.
const placed = new Map();
// The practice units belong to one of three rounds; books.hub lists each round before its units.
const rounds = new Map();
let round = "";
for (const [p] of books.hub || []) {
  const m = p.match(/^course\/(check|analyze|own)\//);
  if (m) round = { check: 1, analyze: 2, own: 3 }[m[1]];
  if (m || p.startsWith("course/units/")) rounds.set(p, round);
}
const roundOf = (path) => rounds.get(path);
const group = (key, path) => {
  if (placed.has(key + "/" + path)) return placed.get(key + "/" + path);
  if (key === "hub")
    return path.startsWith("course/")
      ? "Methods"
      : /^(examples|read|conversation)/.test(path)
        ? "Examples"
        : /^(workflows|reference|glossary|search)/.test(path)
          ? "Reference"
          : path.startsWith("about/")
            ? "About"
            : path.startsWith("guides/")
              ? "Tools"
              : "Start";
  return "Reference";
};
// Every course opens with these five chapters. Its catalog decides which others follow (course_order in lesson/build.py).
const core = ["Overview", "Quick Start", "Beginner", "Intermediate", "Advanced"];
const chaptersOf = (key, entries) => [...new Set(entries.map(([p]) => group(key, p)))];
const inline = new Set(["a", "span", "b", "strong", "button", "label", "small"]);
// Old layouts kept neighbours apart with styles alone. Give them a visible divider.
function apart(n, out) {
  if (n.tagName === "p") {
    // A row of links and nothing else.
    const links = kids(n).map((c, i) => [c, out[i]]).filter(([c]) => c.tagName && label(c));
    const words = kids(n).filter((c) => !c.tagName).map(text).join("").replace(/[·\s]/g, "");
    if (words || links.length < 2 || !links.every(([c]) => c.tagName === "a")) return null;
    return "<p>" + links.map(([, t]) => t.trim()).join(" · ") + "</p>";
  }
  if (!["div", "nav", "section"].includes(n.tagName)) return null;
  const parts = kids(n).map((c, i) => [c, out[i]]).filter(([c, t]) => c.nodeName !== "#comment" && (c.tagName || text(c).trim()) && t.trim());
  if (parts.length < 2 || !parts.every(([c]) => inline.has(c.tagName))) return null;
  return "<p>" + parts.map(([, t]) => t.trim()).join(" · ") + "</p>";
}
// One row of a screen picture for each thing the reader would see.
function seen(n) {
  if (!n.tagName) return text(n).trim() ? [esc(text(n).trim())] : [];
  if (["svg", "button", "style"].includes(n.tagName) || has(n, "doc-name")) return [];
  if (has(n, "files")) return ["Files: " + kids(n).map(label).filter(Boolean).map(esc).join(", ")];
  if (has(n, "history")) return ["History: " + kids(n).map(label).filter(Boolean).map(esc).join("; ")];
  if (has(n, "tabs")) return nodes(n, (e) => has(e, "on")).map((e) => "Open tab: " + esc(label(e)));
  if (has(n, "seg")) return [kids(n).map(label).filter(Boolean).map(esc).join(": ")].filter(Boolean);
  if (n.tagName === "pre") {
    const lines = nodes(n, (e) => has(e, "ln"));
    return (lines.length ? lines.map(text) : text(n).split("\n")).filter((t) => t.trim()).map((t) => "<code>" + esc(t.trim()) + "</code>");
  }
  if (nodes(n, (e) => ["div", "p", "pre", "ul", "ol", "li", "figure"].includes(e.tagName)).length)
    return kids(n).flatMap(seen);
  const parts = kids(n).map(label).filter(Boolean);
  return parts.length ? [parts.map(esc).join(kids(n).every((c) => c.tagName || !text(c).trim()) ? " · " : " ")] : [];
}
const places = (rows) =>
  '<div class="scroll"><table><thead><tr><th>Place</th><th>What you see</th></tr></thead><tbody>' +
  rows.map(([name, cell]) => "<tr><td>" + esc(name) + "</td><td>" + cell + "</td></tr>").join("") +
  "</tbody></table></div>";
// A lesson's number is its chapter, then its place in it: Quick Start 0, Beginner 1, Intermediate 2, Advanced 3,
// and so on. Pages to look something up are not read in order, so these chapters have no numbers.
const noNumbers = ["Overview", "Examples", "Reference", "Templates"];
function numberOf(key, path, entries) {
  const name = group(key, path);
  // Python's list of lessons opens Quick Start and is not a lesson itself.
  const list = (p) => key === "python" && p === "lessons/index.html";
  if (key === "hub" || noNumbers.includes(name) || list(path)) return "";
  const numbered = [...new Set([...core.slice(1), ...chaptersOf(key, entries)])].filter((n) => !noNumbers.includes(n));
  const rows = entries.filter(([p]) => group(key, p) === name && !list(p));
  return numbered.indexOf(name) + "." + (rows.findIndex(([p]) => p === path) + 1);
}
// The course's catalog also gives each page a one-line summary, and may name pages from an older version under
// "archive". Those keep their address, and stand in the contents list only while they are read.
const shelves = new Map();
function shelf(key) {
  if (!shelves.has(key)) {
    const file = "dist/" + key + "/econ101.catalog.json";
    const data = key !== "hub" && fs.existsSync(file) ? JSON.parse(read(file)) : {};
    const page = (p) => p.replace(/(^|\/)$/, "$1index.html");
    const items = (data.items || []).filter((i) => !i.path.includes("#"));
    const old = new Set(data.archive || []);
    // A sentence that several pages share says nothing about any of them.
    const shared = (i) => items.filter((x) => x.summary === i.summary).length > 1;
    shelves.set(key, {
      summary: new Map(items.filter((i) => !shared(i)).map((i) => [page(i.path), i.summary])),
      archive: new Set(items.filter((i) => old.has(i.id)).map((i) => page(i.path))),
    });
  }
  return shelves.get(key);
}
// The line under a title. A page without its own takes its first paragraph, if that is one or two plain sentences,
// and otherwise the summary from the catalog. Returns that line and what is left of the opening.
function opening(intro, summary) {
  const [lead] = intro.match(/^(?:\s|<span id="[^"]*"><\/span>|<p>(?:\s|<span id="[^"]*"><\/span>)*<\/p>)*/);
  const first = intro.slice(lead.length).match(/^<p(?: id="[^"]*")?>([\s\S]*?)<\/p>/);
  const line = first ? label(parseFragment(first[1])).replace(/^(The )?short answer:\s*/i, "") : "";
  // "Example for a first chat" and other labels belong to what follows them, not to the page.
  const labelled = first && /^<strong>(?!(The )?short answer)[^<]*<\/strong>\s*\S/i.test(first[1].trim());
  // A paragraph that quotes an example is not about the page either.
  const plainLine = first && !labelled && !line.includes("“") && !/<(a|img|input|br)\b/.test(first[1]) && !/^<em>[^<]*<\/em>$/.test(first[1].trim());
  if (!plainLine || line.length < 40 || line.length > 260 || /:$/.test(line)) return [summary || "", intro];
  const ids = (lead + first[0]).match(/ id="[^"]*"/g) || [];
  return [line[0].toUpperCase() + line.slice(1), ids.map((i) => "<span" + i + "></span>").join("") + intro.slice(lead.length + first[0].length)];
}
// What a search engine shows under the title: whole sentences, up to about 160 characters.
function describe(line) {
  if (line.length <= 170) return line;
  const cut = line.slice(0, 160), end = cut.search(/[.?!] [^.?!]*$/);
  return end > 60 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "") + "…";
}
const unnumbered = (t) => t.replace(/^\d+\.\d+\s+/, "");
const researchChapters = ["Overview", "Workflow", "Methods", "Recipes", "Templates", "Skills"];
const isResearch = (path) => /^(research|course)\//.test(path);
function chapter(key, path, entries, links, title) {
  const current = group(key, path);
  let out =
    '<p class="tool">' +
    names[key] +
    '</p><p class="toolq">' +
    questions[key] +
    "</p>";
  const link = ([p, t]) =>
    '<a class="go" href="' + esc(url(key, p)) + '">' + esc(t) + "</a>";
  out += '<ol class="chapters plain">';
  // Only the active chapter contains lessons. The main site is not a course: its list shows only the chapter being
  // read, because the top bar has the rest. Examples and Reference go together, since the top bar has only Reference.
  const pair = ["Examples", "Reference"];
  const shown = key !== "hub" ? chaptersOf(key, entries)
    : isResearch(path) ? researchChapters
    : pair.includes(current) ? pair : [current];
  // On the main site the logo leads home, and a question of the course appears only while it is read.
  const shut = (p) =>
    p !== path && (key === "hub" ? p === "index.html" || p.startsWith("course/units/") : shelf(key).archive.has(p));
  for (const name of shown) {
    const rows = entries.filter(([p]) => group(key, p) === name && !shut(p));
    if (name !== current) {
      out += "<li>" + link([rows[0][0], name]) + "</li>";
      continue;
    }
    out += '<li class="now"><b>' + esc(name) + "</b>";
    if (rows.length === 1 && !numberOf(key, rows[0][0], entries)) {
      out += links + "</li>";
      continue;
    }
    out += '<ol class="lessons">';
    for (const [p, t] of rows) {
      const no = numberOf(key, p, entries);
      const prefix = no ? '<span class="no">' + no + "</span>" : "";
      const label = t === "Learn" ? "Learning paths" : p === path ? title : t;
      const clean = unnumbered(label);
      out += p === path
        ? '<li class="now">' + prefix + "<b>" + esc(clean) + "</b>" + links + "</li>"
        : "<li>" + prefix + link([p, clean]) + "</li>";
    }
    out += "</ol></li>";
  }
  return out + "</ol>";
}
function fill(key, path, entries, pos) {
  const file = "dist/" + (key === "hub" ? "" : key + "/") + path;
  const input = read(file);
  if (/<meta[^>]+http-equiv=["']refresh/i.test(input)) return;
  const doc = parse(
    path === "404.html"
      ? '<main><h1>Page not found</h1><h2>Find a lesson</h2><p><a href="/guides/">Browse the tools</a></p></main>'
      : input,
  );
  const main = find(doc, "main");
  const article =
    nodes(main, (n) => has(n, "md-content__inner"))[0] ||
    (key === "ai" ? find(main, "article") : null) ||
    main;
  if (!article) throw Error("Missing article " + file);
  const heading = find(article, "h1"),
    lead = nodes(article, (n) =>
      n.attrs?.some((a) => a.name === "data-lede"),
    )[0];
  const title =
    path === "course.html"
      ? "GitHub practice simulator"
      : label(heading) || entries[pos][1];
  const number = path === "404.html" ? "" : numberOf(key, path, entries);
  // The handbooks count their sections across pages, and other pages cite those numbers. Keep them.
  const counted = number && !/^(handbooks\/|learn\/part-)/.test(path);
  const sections = [],
    used = new Set(reserved);
  let seq = 0;
  const claim = (s) => {
    if (!s || used.has(s)) return "";
    used.add(s);
    return s;
  };
  const anchor = (s) => (claim(s) ? '<span id="' + esc(s) + '"></span>' : "");
  const anchorOf = (s) => (s ? '<span id="' + esc(s) + '"></span>' : "");
  const code = (v) => "<pre>" + esc(v) + "</pre>";
  const sim = key === "github" && path === "course.html";
  const convertOptional = (n) => (n ? convert(n) : "");
  // Notes become kit components. SPEC.md allows one Definition, one Warning and one
  // Think first or Common mistake on a page; later ones read as ordinary text.
  const spent = new Set();
  const once = (name) => !spent.has(name) && spent.add(name);
  const inside = (list) => list.map(convert).join("").trim();
  const block = (html) => (/^<(p|ul|ol|div|pre|table|details)\b/.test(html) ? html : "<p>" + html + "</p>");
  const plainNote = (title, html) => "<p><b>" + title + "</b></p>" + block(html);
  const definition = (title, html) =>
    once("definition") ? '<div class="def"><small>Definition</small><b>' + title + "</b>" + block(html) + "</div>" : "<p><b>" + title + ".</b> " + html + "</p>";
  const aside = (name, question, prompt, html) => {
    const fold = "<details><summary>" + prompt + "</summary>" + block(html) + "</details>";
    return once("side")
      ? '<div class="row"><aside class="side"><small>' + name + '</small><p class="q">' + question + "</p>" + fold + "</aside></div>"
      : "<p><b>" + name + ".</b> " + question + "</p>" + fold;
  };
  function convert(n) {
    const tag = n.nodeName;
    if (
      id(n) === "quarto-back-to-top" ||
      (key === "github" && id(n) === "none")
    )
      return "";
    if (
      tag === "p" &&
      (/^(Next|Previous) ·/.test(label(n)) ||
        / \/ \d+ of \d+$/.test(label(n)) ||
        /^LaTeX for Academic Writing \/ /.test(label(n)) ||
        / \/ .*· (Beginner|Intermediate|Advanced) \d+ of \d+$/.test(label(n)) ||
        (key === "latex" && label(n).endsWith(" →") && kids(n).length === 1))
    )
      return "";
    if (tag === "#text")
      return esc(
        key === "github" && path === "help.html"
          ? n.value.replace(
              "Type a word, or scroll.",
              "Use Search this page or scroll.",
            )
          : n.value,
      );
    if (tag === "iframe" && has(n, "pdf-frame"))
      return (
        '<p><a href="' + esc(attr(n, "src")) + '">Open the PDF</a></p>'
      );
    if (
      !n.tagName ||
      omit.has(tag) ||
      skipClasses.some((c) => has(n, c)) ||
      n === lead
    )
      return "";
    if (key === "markdown" && id(n) === "reset") return serializeOuter(n);
    if (n === heading && path !== "course.html") return anchor(id(n));
    if (
      attr(n, "data-econ-kit") ||
      n.attrs.some((a) => a.name === "data-econ-kit")
    )
      return serialize(n);
    if (has(n, "x-people")) return component("slider");
    if (has(n, "x-flow")) return component("flow");
    if (has(n, "x-quiz"))
      return serializeOuter(n)
        .replace('class="x-quiz"', 'class="quiz"')
        .replaceAll("<p><b>Yes.", '<p class="ok"><b>Yes.');
    if (has(n, "x-switch") || has(n, "versions")) {
      const labels = nodes(n, (e) => e.tagName === "label");
      const variants = has(n, "versions")
        ? nodes(n, (e) => has(e, "draft"))
        : ["a", "b"].map((c) => byClass(n, "x-" + c));
      return (
        anchor(id(n)) + '<div class="tabs"><fieldset><legend>' +
        esc(label(find(n, "legend"))) +
        "</legend>" +
        labels
          .map(
            (l, i) =>
              '<label><input type="radio" name="' +
              esc(attr(find(n, "input"), "name")) +
              '" value="' +
              "ab"[i] +
              '"' +
              (i ? "" : " checked") +
              ">" +
              esc(label(l)) +
              "</label>",
          )
          .join("") +
        "</fieldset>" +
        variants
          .map(
            (v, i) =>
              '<div class="p' +
              "ab"[i] +
              '">' +
              (has(n, "versions")
                ? code(
                    nodes(v, (e) => has(e, "ln"))
                      .map(text)
                      .join("\n"),
                  ) +
                  "<p>" +
                  esc(label(find(v, "footer"))) +
                  "</p>"
                : kids(v)
                    .filter((e) => !has(e, "x-tag"))
                    .map(convert)
                    .join("")) +
              "</div>",
          )
          .join("") +
        convertOptional(byClass(n, "x-note")) +
        "</div>"
      );
    }
    if (has(n, "x-side")) {
      const fold = find(n, "details");
      if (has(n, "x-branch"))
        return (
          '<div class="row"><details class="branch"><summary><small>Side path</small>Why not “raises”?</summary>' +
          kids(fold)
            .filter((e) => e.tagName !== "summary")
            .map(convert)
            .join("") +
          "</details></div>"
        );
      if (label(n).startsWith("Think first"))
        return (
          '<div class="row"><aside class="side"><small>Think first</small><p class="q">' +
          esc(label(nodes(n, (e) => e.tagName === "p")[1])) +
          "</p>" +
          convert(fold) +
          "</aside></div>"
        );
      return kids(n)
        .filter((e) => !has(e, "x-tag"))
        .map(convert)
        .join("");
    }
    if (has(n, "chart"))
      return (
        "<figure><strong>" +
        esc(label(find(n, "strong"))) +
        "</strong> " +
        serializeOuter(find(n, "select")) +
        serializeOuter(find(n, "svg")) +
        convert(find(n, "figcaption")) +
        "</figure>"
      );
    if (n.attrs.some((a) => a.name === "data-current"))
      return serializeOuter(n);
    if (has(n, "folder"))
      return (
        '<div class="tabs"><fieldset><legend class="sr">Project files</legend>' +
        nodes(n, (x) => attr(x, "data-file"))
          .map(
            (b, i) =>
              '<label><input type="radio" name="file" value="' +
              esc(attr(b, "data-file")) +
              '"' +
              (i ? "" : " checked") +
              ">" +
              esc(label(b)) +
              "</label>",
          )
          .join("") +
        "</fieldset>" +
        nodes(n, (x) => attr(x, "data-panel"))
          .map(
            (v, i) =>
              '<div data-panel="' +
              esc(attr(v, "data-panel")) +
              '"' +
              (i ? " hidden" : "") +
              ">" +
              kids(v).map(convert).join("") +
              "</div>",
          )
          .join("") +
        "</div>"
      );
    if (has(n, "tabbed-set")) {
      const labels = nodes(n, (e) => e.tagName === "label");
      const panels = nodes(n, (x) => has(x, "tabbed-block"));
      return (
        '<div class="tabs"><fieldset><legend class="sr">Examples</legend>' +
        labels
          .map(
            (l, i) =>
              '<label><input type="radio" name="example" value="' +
              i +
              '"' +
              (i ? "" : " checked") +
              ">" +
              esc(label(l)) +
              "</label>",
          )
          .join("") +
        "</fieldset>" +
        panels
          .map(
            (v, i) =>
              '<div data-example="' +
              i +
              '">' +
              kids(v).map(convert).join("") +
              "</div>",
          )
          .join("") +
        "</div>"
      );
    }
    // Keep just the exercise markup that the pinned teaching scripts address.
    if (
      (key === "github" && attr(n, "data-widget")) ||
      (["markdown", "latex"].includes(key) && has(n, "try")) ||
      (key === "ai" &&
        ["data-widget", "data-e", "data-claim"].some((a) => attr(n, a)))
    ) {
      const fragment = serializeOuter(n);
      if (/<(?:style|script|nav|footer|header)\b|\son\w+=/i.test(fragment))
        throw Error("Unexpected widget markup: " + file);
      return fragment
        .replace(/ style="[^"]*"/g, "")
        .replace(/<span class="[a-z]{1,2}\d?">([^<]*)<\/span>/g, "$1")
        .replace(/(<\/(?:button|span|label)>)\s*(?=<(?:button|span|label)\b)/g, "$1 · ");
    }
    if (tag === "input" && attr(n, "type") === "checkbox")
      return serializeOuter(n);
    if (tag === "label" && find(n, "input"))
      return "<label>" + kids(n).map(convert).join("") + "</label>";
    if (key === "ai" && has(n, "task"))
      return '<li class="task">' + kids(n).map(convert).join("") + "</li>";
    if (key === "markdown" && path.includes("/practice/")) {
      if (id(n) === "practice")
        return (
          '<div class="wide two" id="practice"><div><label class="lab" for="source">Your Markdown</label>' +
          serializeOuter(find(n, "textarea")) +
          '</div><div><p class="lab" id="viewlabel">Example preview</p>' +
          serializeOuter(byId(n, "preview")) +
          "</div></div>"
        );
      if (["examples", "tools", "message", "example-guide"].includes(id(n)))
        return serializeOuter(n).replace(/ class="[^"]*"/g, "");
    }
    if (has(n, "how") || has(n, "footer-nav") || has(n, "continue")) return "";
    if (
      sim &&
      [
        "button",
        "input",
        "label",
        "textarea",
        "div",
        "span",
        "fieldset",
        "legend",
        "p",
        "pre",
      ].includes(tag)
    ) {
      const attrs = n.attrs
        .filter((a) => !["class", "style"].includes(a.name))
        .map((a) => " " + a.name + '="' + esc(a.value) + '"')
        .join("");
      if (tag === "input") return "<input" + attrs + ">";
      return (
        "<" +
        tag +
        attrs +
        ">" +
        kids(n).map(convert).join("") +
        "</" +
        tag +
        ">" +
        (tag === "button" ? " " : "")
      );
    }
    if (key === "github" && has(n, "board"))
      return places(
        nodes(n, (e) => has(e, "pane")).map((e) => {
          const head = find(e, "figcaption");
          const chips = nodes(head, (c) => c.tagName === "span").map(label);
          const here = chips.includes("This step");
          const rows = kids(e).filter((c) => c !== head).flatMap(seen);
          const notes = chips.slice(1).filter((c) => c && c !== "This step");
          return [chips[0] + (here ? " (you act here)" : ""), [...notes.map((c) => (c === "Out of date" ? c : "Branch: " + esc(c))), ...rows].join("<br>")];
        }),
      );
    if (has(n, "page-margin")) {
      const title = esc(attr(n, "data-title")), kind = attr(n, "data-kind"), html = inside(kids(n));
      if (kind === "term") return definition(title, html);
      if (kind === "myth") return aside("Common mistake", title, "Why not?", html);
      return "<p><b>" + title + ".</b> " + html + "</p>";
    }
    if (key === "github" && has(n, "note") && has(n, "term")) {
      const word = find(n, "b");
      const rest = kids(n).filter((c) => c !== word && !has(c, "lbl"));
      return definition(esc(label(word)), inside(rest).replace(/^:\s*/, ""));
    }
    if (key === "github" && has(n, "m-myth"))
      return aside("Common mistake", "“" + esc(label(byClass(n, "claim"))) + "”", "Why not?", inside(kids(byClass(n, "body"))));
    if (key === "github" && has(n, "m-question"))
      return aside("Think first", esc(label(find(n, "p"))), "One answer", inside(kids(find(find(n, "details"), "div"))));
    if (key === "github" && has(n, "m-connect")) return "";
    if (key === "github" && has(n, "outlined") && label(byClass(n, "lbl")).startsWith("By the end"))
      return '<div class="steps obj"><p class="lab">' + esc(label(byClass(n, "lbl"))) + "</p><ul>" + inside(kids(find(n, "ol") || find(n, "ul"))) + "</ul></div>";
    if (has(n, "admonition") || (key === "ai" && has(n, "callout"))) {
      const head = byClass(n, "admonition-title") || byClass(n, "callout-label");
      if (head) {
        const html = inside(kids(n).filter((c) => c !== head)), title = esc(label(head));
        if ((has(n, "warning") || has(n, "warn")) && once("warning"))
          return anchor(id(n)) + '<div class="warn"><b>' + title + "</b>" + block(html) + "</div>";
        return anchor(id(n)) + plainNote(title, html);
      }
    }
    if (key === "github" && has(n, "state-row"))
      return places(
        kids(n).filter((e) => e.tagName).map((e) => [
          label(find(e, "strong")),
          esc(label({ childNodes: kids(e).filter((c) => c.tagName !== "strong") })),
        ]),
      );
    if (key === "github" && has(n, "oneline"))
      return (
        '<div class="one"><small>In one line</small>' +
        kids(n).filter((c) => c.tagName !== "b" || label(c) !== "In one line").map(convert).join("") +
        "</div>"
      );
    if (key === "github" && has(n, "check") && find(n, "fieldset")) {
      const answer = nodes(find(n, "details"), (e) => e.tagName === "p").map(convert).join(" ").replace(/<\/?p[^>]*>/g, "");
      return (
        '<p><b>Quick check</b></p><fieldset class="quiz"><legend>' + esc(label(find(n, "legend"))) + "</legend>" +
        nodes(n, (e) => e.tagName === "label")
          .map((l) => {
            const input = find(l, "input"),
              ok = attr(input, "value") === attr(n, "data-answer");
            return (
              '<div><label><input type="radio" name="' + esc(attr(input, "name")) + '"> ' + esc(label(l)) + "</label><p" +
              (ok ? ' class="ok"><b>Yes.</b> ' : "><b>Not quite.</b> ") + answer + "</p></div>"
            );
          })
          .join("") +
        "</fieldset>"
      );
    }
    if (key === "github" && has(n, "places") && byClass(n, "place"))
      return places(nodes(n, (e) => has(e, "place")).map((e) => [label(find(e, "b")), esc(label(nodes(e, (c) => c.tagName === "span")[0]))]));
    if (key === "github" && has(n, "launch-panel")) return "";
    if (key === "github" && has(n, "chapter"))
      return anchor(id(n)) + kids(n).map(convert).join("");
    if (tag === "svg" && attr(n, "viewBox") && !has(n, "ic") && label(n)) {
      const svg = serializeOuter(n).replace(
        "<svg ",
        '<svg xmlns="http://www.w3.org/2000/svg" ',
      );
      return (
        '<img alt="' +
        esc(attr(n, "aria-label") || label(n).slice(0, 120)) +
        '" src="data:image/svg+xml;base64,' +
        Buffer.from(svg).toString("base64") +
        '">'
      );
    }
    if (
      tag === "svg" ||
      tag === "input" ||
      tag === "button" ||
      tag === "select" ||
      tag === "label" ||
      tag === "canvas"
    )
      return "";
    if (tag === "textarea") return anchor(id(n)) + code(text(n));
    if (tag === "pre") {
      const v = nodes(n, (e) => e.tagName === "code")[0] || n;
      const lines = kids(v).filter((x) => x.tagName === "span" && id(x));
      const preid = claim(id(n)) || claim("example-" + ++seq);
      const raw = lines.length > 1 ? lines.map(text).join("\n") : text(v);
      return (
        lines.map((e) => anchor(id(e))).join("") +
        '<div class="code"><div class="codebar"><span>' +
        ({ python: "Python", latex: "LaTeX", markdown: "Markdown" }[key] ||
          "Example") +
        '</span><button data-copy="' +
        preid +
        '">Copy code</button></div><pre id="' +
        preid +
        '">' +
        (byAttr(v, "data-current") ? kids(v).map(convert).join("") : esc(raw)) +
        "</pre></div>"
      );
    }
    if (tag === "img" && attr(n, "src"))
      return (
        anchor(id(n)) +
        '<img alt="' +
        esc(attr(n, "alt")) +
        '" src="' +
        esc(attr(n, "src")) +
        '">'
      );
    const ident = claim(id(n));
    const mark = ident ? ' id="' + esc(ident) + '"' : "";
    if (
      key === "hub" &&
      tag === "button" &&
      n.attrs.some((a) => a.name === "data-copy")
    )
      return "";
    if (
      key === "hub" &&
      tag === "p" &&
      kids(n.parentNode).some(
        (e) =>
          e.tagName === "button" && e.attrs.some((a) => a.name === "data-copy"),
      )
    ) {
      const target = ident || claim("prompt-" + ++seq);
      return (
        '<p id="' +
        target +
        '">' +
        kids(n).map(convert).join("") +
        '</p><button data-copy="' +
        target +
        '">Copy prompt</button>'
      );
    }
    const parts = kids(n).map(convert);
    let inner = parts.join("");
    if (key !== "hub") {
      const divided = apart(n, parts);
      if (divided) return anchorOf(ident) + divided;
    }
    // Keep the heading inside the Quarto anchor for the exercise loader.
    // Only top-level lesson sections belong to the kit's contents list.
    if (key === "python" && tag === "section" && ident)
      return "<div" + mark + ">" + inner + "</div>";
    if (has(n, "x-actions")) inner = parts.filter((t) => t.trim()).join(" · ");
    if (tag === "li" && has(n.parentNode, "x-list"))
      inner = parts.filter((t) => t.trim()).join(" ");
    if (tag === "table")
      return (
        '<div class="scroll"><table' + mark + ">" + inner + "</table></div>"
      );
    // A link that a script used to fill has nothing to show.
    if (tag === "a" && !inner.trim()) return anchorOf(ident);
    if (
      tag === "a" &&
      attr(n, "href") &&
      !/^javascript:/i.test(attr(n, "href"))
    )
      return (
        "<a" +
        mark +
        ' href="' +
        esc(attr(n, "href")) +
        '"' +
        (n.attrs.some((a) => a.name === "download") ? " download" : "") +
        ">" +
        inner +
        "</a>"
      );
    if (tag === "h1" || tag === "h2")
      return "<h3" + mark + ">" + inner + "</h3>";
    if (tag === "br" || tag === "hr" || tag === "wbr")
      return "<" + tag + mark + ">";
    if (plain.has(tag) && tag !== "a" && tag !== "img") {
      const span = ["td", "th"].includes(tag)
        ? ["colspan", "rowspan"]
            .map((a) =>
              attr(n, a) ? " " + a + '="' + esc(attr(n, a)) + '"' : "",
            )
            .join("")
        : "";
      return "<" + tag + mark + span + ">" + inner + "</" + tag + ">";
    }
    const block_ = [
      "section",
      "div",
      "article",
      "header",
      "fieldset",
      "aside",
      "form",
    ].includes(tag);
    const loose = block_ && key !== "hub" && kids(n).some((c) => (c.tagName ? inline.has(c.tagName) || c.tagName === "code" || c.tagName === "em" : text(c).trim()));
    if (loose && inner.trim() && !/<(p|div|ul|ol|dl|pre|table|details|h[1-6]|blockquote|fieldset|figure|aside|form|section|label|input|textarea|select|button)\b/.test(inner))
      inner = "<p>" + inner.trim() + "</p>";
    return (
      (ident ? "<span" + mark + "></span>" : "") +
      (block_ ? "\n" : "") +
      inner +
      (block_ ? "\n" : "")
    );
  }
  const blocks = [];
  if (key === "hub" && path === "search/index.html") {
    const topics = JSON.parse(read("course-map.json")).lookups;
    const catalog = Object.entries(books)
      .map(
        ([k, list]) =>
          '<h2 id="topics-' +
          k +
          '">' +
          names[k] +
          "</h2><ul>" +
          list
            .map(
              ([p, t]) =>
                '<li><a href="' + esc(url(k, p)) + '">' + esc(t) + "</a></li>",
            )
            .join("") +
          "</ul>",
      )
      .join("");
    const answers =
      '<h2 id="common">Common questions</h2><ul>' +
      topics
        .map(
          (t) =>
            '<li><a href="' +
            esc(t.url) +
            '">' +
            esc(t.title) +
            "</a> " +
            esc(t.summary) +
            "</li>",
        )
        .join("") +
      "</ul>";
    article.childNodes = parseFragment(answers + catalog).childNodes;
  }
  // Split at the source's semantic section boundaries, preserving deep links.
  function split(n) {
    const direct = kids(n).find((e) => e.tagName === "h2");
    const step = key === "github" && has(n, "step") && find(n, "h3");
    if (n.tagName === "section" && (direct || step) && !has(n, "versions")) {
      const h = direct || step;
      // What comes before the heading belongs to the section above it.
      const before = direct && key === "github" ? kids(n).slice(0, kids(n).indexOf(h)) : [];
      blocks.push(...before);
      blocks.push({ heading: h, slug: id(n) || id(h), step: step && attr(n, "data-step") });
      for (const c of kids(n).slice(before.length))
        if (c !== h && !(step && has(c, "step-text"))) blocks.push(c);
        else if (step && has(c, "step-text"))
          blocks.push(...kids(c).filter((e) => !has(e, "step-head")));
    } else if (n.tagName === "h2") blocks.push({ heading: n, slug: id(n) });
    else if (
      id(n) === "story" ||
      id(n) === "answers" ||
      has(n, "course-home") ||
      (has(n, "content") && key === "ai")
    ) {
      blocks.push({ raw: anchor(id(n)) });
      kids(n).forEach(split);
    } else if (has(n, "chapter") && key === "github") {
      blocks.push({ heading: find(n, "h1"), slug: id(n) });
      blocks.push(
        { raw: anchor("lesson-" + (Number(id(n).split("-")[1]) + 1)) },
        ...kids(byClass(n, "hero")).filter((e) => e.tagName === "p"),
        ...kids(n).filter((e) => !has(e, "hero")),
      );
    } else if (
      key === "github" &&
      ["div", "section", "article"].includes(n.tagName) &&
      !attr(n, "data-widget") &&
      find(n, "h2")
    ) {
      blocks.push({ raw: anchor(id(n)) });
      kids(n).forEach(split);
    } else blocks.push(n);
  }
  kids(article).forEach(split);
  let intro = "";
  for (const b of blocks) {
    if (b.heading) {
      const heading = headline(b.heading) || title;
      // The page numbers its sections, so a number typed in front of a heading would be a second one.
      const name = (b.step ? "Step " + b.step + ": " : "") + (counted ? heading.replace(/^\d+\.\s+(?=\S)/, "") : heading);
      const target = claim(b.slug) || claim("topic-" + ++seq);
      sections.push({ target, name, html: anchor(id(b.heading)) });
      continue;
    }
    const out = b.raw ?? convert(b);
    if (sections.length) sections.at(-1).html += out;
    else intro += out;
  }
  let summary =
    path === "search/index.html"
      ? "Search every guide from the homepage, or browse the common questions below."
      : label(lead);
  if (!summary && key !== "hub" && path !== "404.html") {
    const [line, rest] = opening(intro, shelf(key).summary.get(path));
    const empty = !rest.replace(/<span id="[^"]*"><\/span>/g, "").trim();
    // A page needs at least one section.
    if (rest === intro || !empty || sections.length) [summary, intro] = [line, rest];
    else summary = shelf(key).summary.get(path) || "";
    // Links to the old opening section still work.
    if (empty && sections.length) intro += anchor("overview");
  }
  if (!sections.length || intro.trim()) {
    if (
      sections.length &&
      !intro.replace(/<span id="[^"]*"><\/span>/g, "").trim()
    )
      sections[0].html = intro + sections[0].html;
    else
      sections.unshift({
        target: claim("overview") || claim("topic-" + ++seq),
        name: sections.length ? "Overview" : "In this guide",
        html: intro,
      });
  }
  if (key === "github" && path === "index.html")
    (sections.find((s) => s.target === "start") || sections[0]).html += component("places");
  const links =
    '<div id="links">' +
    sections
      .map((s) => '<a href="#' + esc(s.target) + '">' + esc(s.name) + "</a>")
      .join("") +
    "</div>";
  const body = sections
    .map(
      (s) =>
        '<section id="' +
        esc(s.target) +
        '"><h2>' +
        esc(s.name) +
        "</h2>" +
        s.html +
        "</section>",
    )
    .join("\n");
  // Numbered chapters form one course, from Quick Start to the last one. Chapters to look something up stand alone.
  const sequence = (p) => {
    const name = group(key, p);
    if (key !== "hub" && shelf(key).archive.has(p)) return "archive " + p;
    if (key === "hub" && name === "About") return name;
    return key !== "hub" && name !== "Overview" && noNumbers.includes(name) ? name : "course";
  };
  const pager = [entries[pos - 1], entries[pos + 1]]
    .map((item) => item && sequence(item[0]) === sequence(path) ? item : null)
    .map((item, i) =>
      item
        ? "<span><small>" +
          (i ? "Next" : "Previous") +
          '</small><a href="' +
          esc(url(key, item[0])) +
          '">' +
          esc((numberOf(key, item[0], entries) + " ").trimStart() + unnumbered(item[1])) +
          "</a></span>"
        : "<span></span>",
    )
    .join("");
  const crumb = [
    ...new Set([
      names[key],
      group(key, path),
    ]),
  ].join(" / ");
  const headingText = number
    ? '<span class="no">' +
      number +
      "</span> " +
      esc(unnumbered(title))
    : esc(unnumbered(title));
  const source = counted ? numbered : starter;
  const active =
    key !== "hub"
      ? "guides"
      : isResearch(path)
        ? "research"
        : ["Examples", "Reference"].includes(group(key, path))
          ? "reference"
          : path.startsWith("about/")
            ? "about"
            : path.startsWith("guides/")
              ? "guides"
              : "start";
  const prefix = source
    .slice(0, source.indexOf('<p class="tool">'))
    .replace(
      /<title>.*?<\/title>/,
      () => "<title>" + esc(title) + (key === "hub" || path === "index.html" ? "" : " · " + names[key]) + " · Econ101</title>",
    )
    .replace(
      '<body id="top" class="numbered" style="--no:\'4.1.\'',
      '<body id="top" class="numbered" style="--no:\'' + number + ".'",
    )
    .replaceAll("https://econ101.net/", "/")
    .replace(' aria-current="true"', "")
    .replace(
      'href="/' + active + '/"',
      'href="/' + active + '/" aria-current="true"',
    );
  // One address for each page, also in the standalone editions, and a sentence for search results.
  const about = path === "404.html" ? "" :
    '<meta name="description" content="' +
    esc(describe(summary || title + ": " + sections.map((s) => s.name.replace(/^\d+\.\s*/, "")).filter((n) => n !== "Overview").join(", "))) + '">\n' +
    '<link rel="canonical" href="https://econ101.net' + esc(url(key, path).replace(/\.html$/, "")) + '">\n';
  const suffix = source.slice(source.indexOf("</nav>\n</main>"));
  let page =
    prefix.replace("</title>", () => "</title>\n" + about.trimEnd()) +
    chapter(key, path, entries, links, title) +
    '\n</nav></aside>\n<main id="lesson">\n<header class="intro">\n<p class="crumbs">' +
    esc(crumb) +
    "</p>\n<h1>" +
    headingText +
    "</h1>\n" +
    (summary ? '<p class="lede">' + esc(summary) + "</p>" : "") +
    "</header>\n" +
    body +
    '\n<nav class="pager" aria-label="Chapters">' +
    pager +
    suffix;
  // The global search route accepts queries originating on the homepage.
  // Render its results as ordinary lesson links without changing the page finder.
  if (path === "search/index.html")
    page = page
      .replace(
        '<section id="common">',
        '<div data-search-results></div><section id="common">',
      )
      .replace("</body>", '<script defer src="/search.js"></script></body>');
  const scripts = [];
  if (isResearch(path) && (byAttr(article, "data-draft") || byAttr(article, "data-solver"))) {
    fs.copyFileSync("lesson/research-tools.js", "dist/research-tools.js");
    scripts.push("/research-tools.js");
  }
  if (sim) {
    // Import only the pinned exercises. The kit owns navigation and progress.
    let js = text(
      nodes(
        doc,
        (e) =>
          e.tagName === "script" && text(e).includes("function renderSim()"),
      )[0],
    );
    if (!js.includes("function openLesson()"))
      throw Error("Review GitHub practice source");
    js =
      js.slice(0, js.indexOf("function goto(")) +
      "function goto(n){location.hash='chapter-'+n;}\n" +
      js.slice(js.indexOf("document.querySelectorAll('[data-platform]"));
    js =
      js.slice(0, js.indexOf("$id('prev')")) +
      js.slice(js.indexOf("$id('showDiff')"));
    js = js.slice(0, js.indexOf("function openLesson()")) + "})();";
    js = js
      .replace(/ (class|style)="[^"]*"/g, "")
      .replace(/\$id\('quizResponse'\)\.style.color='[^']*'/g, "void 0")
      .replace(/<svg[^>]*>[\s\S]*?<\/svg>/g, "")
      .replaceAll("</span>", "</span> ")
      .replaceAll("</button>", "</button> ");
    fs.writeFileSync("dist/github/practice.js", js);
    scripts.push("/github/practice.js");
  }
  if (key === "ai") {
    const helper = read("dist/ai/assets/site.js").split(
      "// Econ101 reading shell",
    )[0];
    fs.writeFileSync(
      "dist/ai/tasks.js",
      helper.slice(0, helper.indexOf("// Copy buttons")) +
        helper.slice(helper.indexOf("// Remember ticked")),
    );
    scripts.push("/ai/tasks.js");
  }
  if (key === "markdown" && path.includes("/practice/"))
    scripts.push("/markdown/assets/javascripts/practice.js");
  if (key === "hub" || byClass(article, "tabbed-set"))
    scripts.push("/exercises.js");
  const root = "dist/" + key + "/";
  if (key === "python" && byId(doc, "page-notes")) {
    const data = JSON.parse(text(byId(doc, "page-notes")));
    page = page.replace(
      "</body>",
      () =>
        '<script type="application/json" id="page-notes">' +
        JSON.stringify(data).replaceAll("<", "\\u003c") +
        "</script></body>",
    );
    scripts.push("/python/notes.js");
  }
  if (key === "github" && byAttr(article, "data-widget")) {
    const widget = nodes(
      doc,
      (e) =>
        e.tagName === "script" && text(e).includes('all("[data-widget=places]'),
    ).at(0);
    if (widget) {
      const raw = text(widget),
        start = raw.lastIndexOf(
          "(function ()",
          raw.indexOf('all("[data-widget=places]'),
        );
      const end = raw.indexOf("})();", start);
      if (start < 0 || end < 0) throw Error("Review GitHub widget script");
      fs.writeFileSync(root + "activities.js", raw.slice(start, end + 5));
      scripts.push("/github/activities.js");
    }
  }
  if (["ai", "markdown", "latex"].includes(key)) {
    const rel =
      key === "markdown"
        ? "assets/javascripts/widgets.js"
        : "assets/widgets.js";
    if (fs.existsSync(root + rel)) {
      let js = read(root + rel);
      if (key === "ai")
        js = js
          .slice(0, js.indexOf("\n})();") + 6)
          .replace(
            "e.classList.toggle('w-hit', on)",
            "e.classList.toggle('w-hit', on); e.toggleAttribute('data-highlight',on); if(on && e.parentElement.tagName!=='MARK'){const m=document.createElement('mark');m.dataset.evidence='';e.before(m);m.append(e)}else if(!on&&e.parentElement.hasAttribute('data-evidence'))e.parentElement.replaceWith(e)",
          )
          .replace(
            "e.classList.remove('w-hit');",
            "e.classList.remove('w-hit'); if(e.parentElement.hasAttribute('data-evidence'))e.parentElement.replaceWith(e);",
          );
      if (key === "markdown") js = js.replace("article .try", "main .try");
      if (key === "latex")
        js =
          js.split("// The shared reader")[0] +
          'document.querySelectorAll(".try[data-slider]").forEach(setUp);})();';
      fs.writeFileSync(root + "activities.js", js);
      scripts.push("/" + key + "/activities.js");
    }
  }
  page = page.replace(
    "</body>",
    scripts.map((src) => '<script defer src="' + src + '"></script>').join("") +
      "</body>",
  );
  fs.writeFileSync(file, page);
}
for (const [key, items] of Object.entries(books)) {
  if (fs.existsSync("dist/" + (key === "hub" ? "" : key + "/") + "404.html"))
    fill(key, "404.html", [["404.html", "Page not found"]], 0);
  const entries = items.filter(
    ([p]) => p !== "workflows.html" || key !== "github",
  );
  for (const [p, , g] of entries) if (g) placed.set(key + "/" + p, g);
  entries.forEach(([p], i) => {
    if (key !== "hub" || p !== "index.html") fill(key, p, entries, i);
  });
}
