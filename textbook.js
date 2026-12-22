// Econ101 reading shell. Course builds embed a local copy, including the outline.
(() => {
  const catalog = {"ai": [["index.html", "AI as Your Research Assistant"], ["00_Start_Here/index.html", "Getting Started"], ["00_Start_Here/First_Conversation.html", "What can I ask before I have data?"], ["00_Start_Here/What_An_AI_RA_Can_Do.html", "What an AI RA Can and Can't Do"], ["00_Start_Here/Ground_Rules.html", "Ground Rules"], ["00_Start_Here/Check_One_Answer.html", "Which number belongs in Mia’s note?"], ["00_Start_Here/First_Task_In_15_Minutes.html", "Your First Task in 15 Minutes"], ["00_Start_Here/Troubleshooting.html", "Troubleshooting"], ["00_Start_Here/Glossary.html", "Glossary"], ["01_Setup_Guides/index.html", "Setup Guides"], ["01_Setup_Guides/Choose_Your_Tools.html", "Choose Your Tools"], ["01_Setup_Guides/Set_Up_A_Chat_Project.html", "Set Up a Chat Project"], ["01_Setup_Guides/Set_Up_A_Coding_Agent.html", "Set Up a Coding Agent"], ["01_Setup_Guides/Privacy_And_Data.html", "Privacy and Data"], ["02_RA_Workflows/index.html", "Go Deeper"], ["02_RA_Workflows/01_Literature_Review.html", "Literature Review"], ["02_RA_Workflows/02_Data_Cleaning.html", "Data Cleaning"], ["02_RA_Workflows/03_Replication.html", "Replication"], ["02_RA_Workflows/04_Coding_Stata_R_Python.html", "Coding in Stata, R and Python"], ["02_RA_Workflows/05_Writing_And_LaTeX.html", "Writing and LaTeX"], ["03_Templates/index.html", "Resources"], ["03_Templates/RA_Project_Instructions.html", "RA Project Instructions (template)"], ["03_Templates/AGENTS_Template.html", "AGENTS.md (template)"], ["03_Templates/Task_Brief.html", "Task Brief (template)"], ["03_Templates/Prompt_Library.html", "Prompt Library"], ["03_Templates/Verification_Checklist.html", "Verification Checklist"], ["03_Templates/AI_Use_Log.html", "AI Use Log (template)"], ["walkthroughs/index.html", "Step-by-step walkthroughs"], ["walkthroughs/start.html", "How to use this site"], ["walkthroughs/what-ai-can-do.html", "What AI can and can't do"], ["walkthroughs/ground-rules.html", "Three ground rules"], ["walkthroughs/first-hour.html", "Your first hour"], ["walkthroughs/choose-tools.html", "Choose your tools"], ["walkthroughs/chat-project.html", "Set up a research project"], ["walkthroughs/asking-well.html", "How to ask well"], ["walkthroughs/privacy.html", "Privacy, IRB and data"], ["walkthroughs/coding-agent.html", "Coding agents (optional)"], ["walkthroughs/reading-papers.html", "Read and understand a paper"], ["walkthroughs/literature-review.html", "Literature review"], ["walkthroughs/research-ideas.html", "Ideas and identification"], ["walkthroughs/data-and-code.html", "Data and code, for non-coders"], ["walkthroughs/replication.html", "Replicate a published table"], ["walkthroughs/qualitative.html", "Interviews, text and surveys"], ["walkthroughs/writing.html", "Writing, LaTeX and slides"], ["walkthroughs/teaching.html", "Teaching and TA work"], ["walkthroughs/checking.html", "Check AI output"], ["walkthroughs/disclosure.html", "Disclosure and ethics"], ["walkthroughs/mistakes.html", "What not to do"], ["walkthroughs/worked-example.html", "A full week, worked example"], ["walkthroughs/prompts.html", "Prompt library"], ["walkthroughs/templates.html", "Templates"], ["walkthroughs/troubleshooting.html", "Troubleshooting"], ["walkthroughs/glossary.html", "Glossary"], ["walkthroughs/sources.html", "Sources and dates"]], "markdown": [["index.html", "Markdown for Research Notes"], ["cheat-sheets/advanced/index.html", "Markdown - Advanced Cheat Sheet"], ["cheat-sheets/simple/index.html", "Markdown - Simple Cheat Sheet"], ["deep/index.html", "Six modules"], ["handbooks/beginner-handbook/index.html", "Markdown Beginner Handbook"], ["handbooks/setup-and-editors/index.html", "Setup and editors"], ["resources/index.html", "Find a resource"], ["start-here/exercises/index.html", "Exercises"], ["start-here/first-note/index.html", "Original note"], ["start-here/glossary/index.html", "Glossary"], ["start-here/instructions/index.html", "Read research instructions"], ["start-here/organize/index.html", "Organize your notes"], ["start-here/practice/index.html", "Edit a reading note"], ["start-here/save/index.html", "Save and reopen"], ["start-here/troubleshooting/index.html", "Troubleshooting"], ["templates/index.html", "Templates"]], "github": [["index.html", "GitHub for Research: follow one project from start to finish"], ["course.html", "GitHub for Research"], ["help.html", "Help: quick answers for GitHub Desktop beginners"]], "python": [["index.html", "Reading Python for Research"], ["about.html", "About this course"], ["lessons/00-start/01-what-python-is-for.html", "0.1 What Python is for in social science"], ["lessons/00-start/02-first-notebook.html", "0.2 Your first notebook, in the browser"], ["lessons/00-start/03-how-to-learn.html", "0.3 How to use this course and get unstuck"], ["lessons/01-basics/01-values-variables.html", "1.1 Values and variables"], ["lessons/01-basics/02-lists-dictionaries.html", "1.2 Lists and dictionaries"], ["lessons/01-basics/03-decisions-repetition.html", "1.3 Making decisions and repeating things"], ["lessons/01-basics/04-functions.html", "1.4 Functions: using them and writing your own"], ["lessons/01-basics/05-reading-errors.html", "1.5 Reading error messages"], ["lessons/01-basics/06-importing-libraries.html", "1.6 Importing libraries"], ["lessons/02-data/01-loading-data.html", "2.1 Loading data and looking at it"], ["lessons/02-data/02-selecting.html", "2.2 Selecting rows and columns"], ["lessons/02-data/03-transforming.html", "2.3 Creating and transforming variables"], ["lessons/02-data/04-missing-types.html", "2.4 Missing values and data types"], ["lessons/02-data/05-group-summaries.html", "2.5 Group summaries: the pivot table lesson"], ["lessons/02-data/06-combining.html", "2.6 Combining datasets safely"], ["lessons/02-data/07-reshaping.html", "2.7 Wide and long data; panel structure"], ["lessons/02-data/08-dates-time-series.html", "2.8 Dates and time series basics"], ["lessons/03-viz/01-first-plots.html", "3.1 First plots from a DataFrame"], ["lessons/03-viz/02-readable-charts.html", "3.2 Making a chart readable"], ["lessons/03-viz/03-groups-small-multiples.html", "3.3 Comparing groups and small multiples"], ["lessons/03-viz/04-saving-figures.html", "3.4 Saving figures for a paper or slides"], ["lessons/04-regression/01-descriptive-statistics.html", "4.1 Descriptive statistics and a Table 1"], ["lessons/04-regression/02-correlation-ols.html", "4.2 Correlation and simple OLS"], ["lessons/04-regression/03-multiple-regression.html", "4.3 Multiple regression, categories and interactions"], ["lessons/04-regression/04-robust-clustered.html", "4.4 Robust and clustered standard errors"], ["lessons/04-regression/05-fixed-effects.html", "4.5 Fixed effects and panel models"], ["lessons/04-regression/06-regression-tables.html", "4.6 Regression tables you can share"], ["lessons/05-workflow/01-local-installation.html", "5.1 Optional local Python installation"], ["lessons/05-workflow/02-folders-paths-scripts.html", "5.2 Folders, paths, notebooks and scripts"], ["lessons/05-workflow/03-public-data.html", "5.3 Getting public data by code"], ["lessons/05-workflow/04-checking-ai.html", "5.4 Checking AI coding assistance"], ["lessons/index.html", "Go Deeper"], ["projects/01-fertility-income/01-starter.html", "6.1 Fertility and income in 2019 · Starter"], ["projects/01-fertility-income/02-solution.html", "6.1 Fertility and income in 2019 · Complete solution"], ["projects/02-internet-urban/01-starter.html", "6.2 Internet use and urbanization in 2019 · Starter"], ["projects/02-internet-urban/02-solution.html", "6.2 Internet use and urbanization in 2019 · Complete solution"], ["projects/index.html", "Guided projects"], ["reference/errors.html", "Common errors and fixes"], ["reference/glossary.html", "Glossary"], ["reference/index.html", "Resources"], ["reference/pandas.html", "pandas quick reference"], ["reference/r-python.html", "R → Python"], ["reference/stata-python.html", "Stata → Python"]], "latex": [["index.html", "LaTeX for Academic Writing"], ["about/changelog/index.html", "Changelog"], ["about/contributing/index.html", "Contributing"], ["about/faq/index.html", "FAQ"], ["about/license/index.html", "License"], ["cheatsheet/index.html", "Cheat sheet"], ["cite-a-paper/index.html", "Cite a paper"], ["first-document/index.html", "See your first PDF"], ["go-deeper/index.html", "Study by topic"], ["insert-a-figure/index.html", "Put a figure in your paper"], ["learn/index.html", "Handbook contents"], ["learn/path/index.html", "One-week learning path"], ["learn/troubleshooting/index.html", "Troubleshooting"], ["read-a-table/index.html", "Read a research table"], ["read-an-equation/index.html", "Read an equation"], ["resources/index.html", "Find a resource"], ["review-your-paper/index.html", "Review and share your work"], ["setup/index.html", "Setup"], ["templates/index.html", "Templates"], ["write-a-paragraph/index.html", "Write a paragraph"]], "hub": [["index.html", "Research Tools in the Age of AI"], ["about/index.html", "About Econ101"], ["conversation/index.html", "Your first conversation with AI"], ["course/analyze/index.html", "Round 2 · Run your own analysis"], ["course/check/index.html", "Round 1 · Check a finished piece of work"], ["course/index.html", "The course"], ["course/own/index.html", "Round 3 · Your own research"], ["course/teach/index.html", "For teachers"], ["examples/income-life/index.html", "Do people live longer in richer countries?"], ["examples/index.html", "Examples"], ["glossary/index.html", "Glossary"], ["guides/index.html", "Tools"], ["read/index.html", "Read a line of Python"], ["reference/index.html", "Quick reference"], ["search/index.html", "Search the textbook"], ["start/index.html", "One Number, Five Questions"], ["workflows/index.html", "Research workflows"], ["course/units/define-the-question/index.html", "Which average is this?"], ["course/units/restore-the-rules/index.html", "What did the tidy version lose?"], ["course/units/find-the-change/index.html", "Which difference matters?"], ["course/units/who-disappeared/index.html", "Who disappeared from your sample?"], ["course/units/fix-the-claim/index.html", "Does education raise wages here?"], ["course/units/plan-before-results/index.html", "Write the plan before you look"], ["course/units/write-the-dictionary/index.html", "Write the rules down"], ["course/units/peer-review/index.html", "Review a partner's changes"], ["course/units/check-the-analysis/index.html", "Check the merge, the missing values and the model"], ["course/units/report-with-limits/index.html", "Put the evidence next to the claim"], ["course/units/scope-your-question/index.html", "What will you leave out?"], ["course/units/record-decisions/index.html", "Keep a decision record"], ["course/units/keep-versions/index.html", "Keep the versions that matter"], ["course/units/rebuild-the-result/index.html", "Rebuild the main result from the start"], ["course/units/submit-and-defend/index.html", "Submit, answer questions, exchange"]]},
    edition = "hub",
    local = [];
  // Ranking shared by the top bar and the search page. Records:
// {u url, t page title, h section, tool, kind, x text, a aliases[], l literals[], c curated}
function econSearch(index, raw, filter = {}) {
  const norm = (s) => String(s || "").toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
  const q = norm(raw);
  if (!q) return [];
  const stop = new Set(["a", "an", "the", "my", "is", "i", "to", "in", "of"]);
  const all = q.split(" ");
  const words = all.filter((w) => !stop.has(w));
  const tokens = words.length ? words : all;
  const scored = [];
  for (const r of index) {
    if (filter.tool && r.tool !== filter.tool) continue;
    if (filter.kind && r.kind !== filter.kind) continue;
    const head = norm(r.t + " " + (r.h || ""));
    const aliases = (r.a || []).map(norm);
    const literals = (r.l || []).map(norm);
    const names = head + " " + aliases.join(" ") + " " + literals.join(" ");
    const body = norm(r.x);
    let score = 0;
    if (literals.includes(q) || aliases.includes(q)) score = 1000;
    else if (q.length > 2 && (aliases.some((x) => x.includes(q)) || literals.some((x) => x.includes(q)))) score = 700;
    else if (q.length > 1 && head.includes(q)) score = 500;
    else if (tokens.every((w) => w.length > 1 && names.includes(w))) score = 300;
    else if (q.length > 1 && body.includes(q)) score = 200;
    else if (tokens.every((w) => w.length > 1 && (body.includes(w) || names.includes(w)))) score = 80;
    if (!score) continue;
    if (r.c) score += 50;
    if (r.kind === "error") score += 20;
    if (r.h && norm(r.h).includes(q)) score += 40;
    scored.push([score, r]);
  }
  scored.sort((a, b) => b[0] - a[0] || a[1].u.length - b[1].u.length);
  const seen = new Map();
  const out = [];
  for (const [, r] of scored) {
    const page = r.u.split("#")[0];
    if (out.some((x) => x.u === r.u) || (seen.get(page) || 0) >= 2) continue;
    seen.set(page, (seen.get(page) || 0) + 1);
    out.push(r);
  }
  return out;
}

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
      (kit ? "/* The only place colors, type sizes, widths and spacing are defined. */\n/* --soft is the panel background. Default: neutral gray. Other tested choices: warm gray #f5f4f0, cool gray #f3f6f8. */\n:host{\n--paper:#fdfdfd;--surface:#fff;--ink:#15202b;--body:#2a3540;--muted:#586572;--rule:#dfe4e8;--field:#7b8894;\n--blue:#17558f;--pale:#e9f1f8;--soft:#f4f4f4;--alert:#9c420c;--alert-bg:#fcefe3;--good:#1b6650;--good-bg:#e4f2ec;\n--book:\"Source Serif 4\",Georgia,serif;--sans:Inter,system-ui,sans-serif;--mono:\"JetBrains Mono\",monospace;\n--t-h1:42px;--t-h2:26px;--t-lede:21px;--t-body:19px;--t-ui:15px;--t-small:13px;--t-figure:56px;\n--outline:230px;--column:660px;--gap:56px;--side:236px;\n--s1:8px;--s2:16px;--s3:24px;--s4:60px;--radius:8px}\n@media(max-width:859px){:host{--s4:46px;--t-h1:32px;--t-h2:24px;--t-lede:19px;--t-body:18px;--t-figure:46px}}\n/* Page shell and basic text. One rule per component in each media block. Values come from tokens.css. */\n*{box-sizing:border-box}\n:host{margin:0;background:var(--paper);color:var(--body);font:var(--t-body)/1.65 var(--book);overflow-wrap:break-word}\nbutton{font:inherit;border:0;background:none;padding:0;cursor:pointer;text-align:left;color:var(--blue)}\ninput{font:inherit;color:inherit;accent-color:var(--ink)}\na{color:var(--blue);text-underline-offset:.22em}\nsummary{color:var(--blue);font:600 var(--t-ui)/1.5 var(--sans);padding:11px 0;cursor:pointer;list-style:none}\n:focus-visible{outline:2px solid var(--blue);outline-offset:3px}\n.skip{position:absolute;top:-100px;left:8px;background:var(--surface);padding:var(--s1);z-index:10}\n.skip:focus{top:8px}\n#progress{position:fixed;top:0;left:0;height:3px;width:0;background:var(--blue);z-index:8}\n.bar{position:sticky;top:0;background:var(--paper);z-index:7;border-bottom:1px solid var(--rule);font:var(--t-ui)/1.5 var(--sans)}\n.in{max-width:1324px;margin:auto;padding-inline:var(--s3);display:flex;align-items:center;gap:var(--s3);min-height:64px}\n.page{max-width:1324px;margin:auto;padding-inline:var(--s3);display:grid;grid-template-columns:var(--outline) minmax(0,1fr);gap:40px;padding-bottom:96px}\n.brand{font:600 20px var(--sans);letter-spacing:-.5px;color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;min-height:44px}\n.brand span{color:var(--blue)}\n.site{display:flex;gap:var(--s3)}\n.site a{color:var(--muted);text-decoration:none;padding:10px 0}\n.site a:hover{text-decoration:underline}\n.site [aria-current]{color:var(--ink);font-weight:600}\n.tools{margin-left:auto;display:flex;gap:4px}\n.tools button{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 10px;color:var(--muted);border-radius:var(--radius)}\n.tools button:hover,.tools [aria-pressed=true]{background:var(--pale);color:var(--blue)}\n.tools svg{width:17px;height:17px}\n#menu{display:none}\nnav{font:var(--t-ui)/1.45 var(--sans)}\n#rail>nav{position:sticky;padding:36px 0;overflow:auto;top:65px;padding-top:44px;max-height:calc(100vh - 65px);font-size:14px}\nnav p{margin:0}\n.tool{font-weight:600;color:var(--ink)}\n.toolq{color:var(--muted);margin-bottom:var(--s3)}\n.group{font-weight:600;color:var(--ink);padding:var(--s1) 0}\n.chapters{list-style:none;counter-reset:c;padding:0;margin:0 0 var(--s2)}\n.chapters li{counter-increment:c;position:relative;padding:6px 0 6px 24px;color:var(--muted)}\n.chapters li::before{content:counter(c);position:absolute;left:0}\n.chapters .now::before,.chapters b{color:var(--ink);font-weight:600}\n#links,.links{margin-top:6px}\n.chapters a{display:block;padding:5px 12px;border-left:2px solid var(--rule);color:var(--muted);text-decoration:none}\n.chapters a:hover{color:var(--ink)}\n.chapters a[aria-current]{border-color:var(--blue);color:var(--blue);font-weight:500}\nmain{min-width:0;max-width:calc(var(--column) + var(--gap) + var(--side))}\n.intro{padding:36px 0 0;padding-top:44px}\n.crumbs{font:var(--t-small)/1.5 var(--sans);color:var(--muted);margin:0 0 var(--s2)}\n.crumbs a{color:inherit}\nh1{color:var(--ink);text-wrap:balance;margin:0;font-size:var(--t-h1);line-height:1.1;letter-spacing:-.018em;font-weight:620;max-width:var(--column)}\nh2{color:var(--ink);text-wrap:balance;margin:0;font-size:var(--t-h2);line-height:1.25;letter-spacing:-.01em;margin-bottom:var(--s2);font-weight:640}\n.lede{font-size:var(--t-lede);line-height:1.5;max-width:var(--column);margin:var(--s2) 0 0;color:var(--muted)}\nsection{margin-top:var(--s4);scroll-margin-top:84px}\nsection>*{max-width:var(--column)}\np{margin:0 0 20px}\n.note{float:right;clear:right;width:var(--side);margin-right:calc(-1*(var(--side) + var(--gap)));margin-bottom:var(--s3);font:var(--t-ui)/1.55 var(--sans);color:var(--muted);border-top:1px solid var(--rule);padding-top:10px}\n.note button{display:block;font-weight:600;margin-bottom:4px;min-height:24px;color:var(--ink)}\n.badge{place-items:center;width:22px;height:22px;border-radius:50%;display:inline;border:0;margin-right:8px;font-size:14px}\n.anchor{display:inline;color:inherit;border-bottom:1px solid #9fb9d1}\n.anchor sup{font:600 var(--t-small)/1 var(--sans);color:var(--blue);margin-left:3px}\n.note.hot,.anchor.hot{background:var(--pale)}\n.note.hot{box-shadow:0 0 0 8px var(--pale)}\nhtml:not(.js) .note{border-color:var(--blue)}\n.live{font-weight:600;color:var(--ink);background:var(--pale);padding:0 4px;border-radius:4px}\n.branch{position:relative;float:right;clear:right;width:var(--side);margin:0 calc(-1*(var(--side) + var(--gap))) var(--s3) 0;padding:0;border:1px dashed #9cbad6;border-radius:var(--radius);font:var(--t-ui)/1.55 var(--sans);color:var(--muted)}\n.branch::before{content:\"\";position:absolute;right:100%;top:22px;width:var(--gap);border-top:1px dashed var(--blue);display:none}\n.branch::after{content:\"\";position:absolute;left:calc(-1*var(--gap) - 4px);top:19px;width:7px;height:7px;border-radius:50%;background:var(--blue);display:none}\n.branch summary{padding:0 26px 8px 0!important;font-size:14px}\n.branch>summary small{display:block;font-size:var(--t-small);font-weight:400;color:var(--muted);margin-bottom:1px;position:absolute;top:0;left:0;text-decoration:none}\n.branch p{margin:0;padding:0 0 12px}\n.branch details{margin:0;border-width:1px 0 0;border:0}\n.scroll{overflow-x:auto;margin-bottom:20px}\ntable{border-collapse:collapse;width:100%;font:var(--t-ui)/1.5 var(--sans)}\ncaption{text-align:left;color:var(--muted);padding-bottom:var(--s1)}\nth{text-align:left;padding:10px 12px 10px 0;border-bottom:1px solid var(--rule);font:600 var(--t-small)/1.35 var(--mono);color:var(--muted);vertical-align:bottom;font-variant-ligatures:none;font-feature-settings:\"liga\" 0,\"calt\" 0}\ntd{text-align:left;padding:10px 12px 10px 0;border-bottom:1px solid var(--rule)}\n.n{text-align:right;font-variant-numeric:tabular-nums}\n.odd .n:last-child{background:var(--alert-bg);color:var(--alert);font-weight:600}\ntd.n:last-child,th.n:last-child{padding-right:10px}\n.work{margin-bottom:20px;font:var(--t-ui)/1.55 var(--sans);break-inside:avoid;background:var(--soft);border:0;border-radius:6px;padding:26px 28px 24px;margin:26px 0 24px}\n.choice{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:0}\n.choice legend{font-weight:600;padding:0 0 var(--s1);width:100%}\n.choice label{display:flex;gap:8px;align-items:center;min-height:44px;border:1px solid var(--field);cursor:pointer;background:var(--surface);border-color:var(--field);border-radius:0;margin-left:-1px;position:relative;padding:0 16px}\n.choice label:has(:checked){background:var(--surface);border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink);color:var(--ink);font-weight:500;z-index:1}\n.result{margin-top:22px}\n.view{flex-wrap:wrap;align-items:baseline;gap:0 var(--s2);color:var(--muted);display:block}\n.figure{font:700 var(--t-figure)/1.2 var(--book);color:var(--ink);display:block;font-weight:500;letter-spacing:-.03em;line-height:1.1}\ncode{font-variant-ligatures:none;font-feature-settings:\"liga\" 0,\"calt\" 0;font-family:var(--mono);font-size:.86em}\npre{font-variant-ligatures:none;font-feature-settings:\"liga\" 0,\"calt\" 0;font-family:var(--mono);margin:0;padding:var(--s2) 20px;font-size:var(--t-ui);line-height:1.6;overflow-x:auto;background:var(--soft);border-radius:6px}\n.code{margin-bottom:20px;background:var(--soft);border-radius:6px;overflow:hidden}\n.codebar{display:flex;justify-content:space-between;align-items:center;font:var(--t-ui)/1.5 var(--sans);color:var(--muted)}\n.codebar button{min-height:44px}\n.remember{border-top:2px solid var(--ink);padding-top:14px;margin-top:32px;color:var(--ink);border:0;padding:0;margin:44px 0 0;font-size:24px;line-height:1.38;text-wrap:balance}\n.remember b{display:block;font:600 var(--t-ui)/1.6 var(--sans);color:var(--muted);margin-bottom:4px;font-weight:500}\npre mark{display:block;margin-inline:-20px;padding-inline:17px 20px;border-left:3px solid var(--blue);color:inherit;background:var(--good-bg);border-left-color:var(--good)}\npre i{font-style:normal;color:var(--muted)}\n.site-in-menu{display:none}\ndetails{border-block:1px solid var(--rule);margin-bottom:20px;border-width:1px 0 0}\n.pager{display:grid;grid-template-columns:1fr 1fr;gap:var(--s3);margin-top:var(--s4);padding-top:20px;border-top:1px solid var(--rule);max-width:var(--column);color:var(--ink)}\n.pager small{display:block;font-size:var(--t-small);color:var(--muted)}\ndialog{width:min(92vw,520px);max-height:80vh;border:1px solid var(--rule);border-radius:var(--radius);padding:var(--s3);font:var(--t-ui)/1.5 var(--sans)}\ndialog::backdrop{background:#14253755}\ndialog form{float:right}\ndialog form button{min-height:44px;padding:0 8px}\n#q{width:100%;min-height:44px;padding:0 12px;border:1px solid #a4afbc;border-radius:var(--radius);margin:12px 0}\n#results a{display:block;padding:12px 0;border-top:1px solid var(--rule)}\n#results small{display:block;color:var(--muted)}\n.focus #rail,.focus .note,.focus .branch,.focus .anchor sup{display:none}\n.focus .page{display:block;max-width:708px}\n.focus .anchor{border:0;pointer-events:none}\n@media (max-width:1299px) {\n#rail{display:none}\n#menu{display:flex}\n.page{display:block;max-width:1006px}\n}\n@media (max-width:1099px) {\n.page{max-width:708px}\n.row{display:flex;flex-direction:column}\n.note{order:2;float:none;width:auto;margin:-8px 0 20px}\n.branch{order:2;float:none;width:auto;margin:0 0 20px}\n.branch::before,.branch::after,.js .note:not(.locked){display:none}\n.note.hot{box-shadow:none;background:none}\n}\n@media (max-width:859px) {\n.tools span{display:none}\n.tools button{min-width:44px;justify-content:center;padding:0}\n.in{gap:var(--s1);padding-inline:18px}\n.page{padding-inline:18px}\n.site{display:none}\n.site-in-menu{display:grid;grid-template-columns:1fr 1fr;gap:0 var(--s2);clear:both;border-bottom:1px solid var(--rule);margin-bottom:var(--s2);padding-bottom:var(--s1)}\n.site-in-menu a{min-height:44px;display:flex;align-items:center;color:var(--ink)}\n.tools #menu span{display:inline}\n.tools #menu{padding:0 8px}\n.tools{gap:0}\n.work{padding:20px 18px}\npre{padding:14px;font-size:13px}\npre mark{margin-inline:-14px;padding-inline:11px 14px}\n}\n@media print {\n@page{margin:16mm}\n.bar,#rail,#progress,.pager,.codebar button,.choice,dialog{display:none!important}\n.page{display:block;padding:0;max-width:none}\n.row{padding:0;max-width:none;display:flex;flex-direction:column}\nmain,section>*{max-width:none}\n:host{font-size:11pt;background:#fff}\n.note{display:block;float:none;width:auto;margin:0 0 12pt;order:2}\n.js .note:not(.locked){display:block;float:none;width:auto;margin:0 0 12pt}\npre mark{background:none}\nmain .view.a,main .view.b{display:flex!important}\nmain .say.a,main .say.b{display:block!important}\n.branch{float:none;width:auto;margin:0 0 12pt}\n.branch::before,.branch::after{float:none;width:auto;margin:0 0 12pt;display:none}\npre{white-space:pre-wrap;background:none}\nh1{font-size:26pt}\nh2{font-size:17pt;break-after:avoid}\n}\n.branch>summary{list-style:none;padding-right:0!important;position:relative;padding-top:21px!important}\n.branch>summary::-webkit-details-marker{display:none}\n.branch>summary::after{position:absolute;font-size:20px;line-height:1.2;right:0!important;top:0!important;content:none!important}\n.branch[open]>summary::after{content:\"\u2013\"}\n.need{display:flex;flex-wrap:wrap;font:var(--t-ui)/1.5 var(--sans);margin:var(--s1) 0 0;gap:0 28px}\n.need a{min-height:44px;display:inline-flex;align-items:center}\n.ui{font:var(--t-ui)/1.5 var(--sans)}\ndl{font:var(--t-ui)/1.55 var(--sans);margin:0 0 var(--s2)}\ndt{font:600 14px/1.5 var(--mono);color:var(--ink)}\ndd{margin:2px 0 14px}\nsection td:first-child{padding-right:20px}\n.home .page{display:block;max-width:1132px}\n.home main{max-width:none}\n.home .intro{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:64px;align-items:start;padding-top:56px}\n.home section{margin-top:0}\n.home section>*{max-width:none}\n.home a{text-decoration:none}\n.home a:hover{text-decoration:underline}\n.find{display:flex;gap:var(--s1);max-width:var(--column);margin:var(--s3) 0 0}\n.find input{flex:1;min-width:0;height:48px;padding:0 14px;border:1px solid var(--field);border-radius:var(--radius);background:var(--surface);font:16px var(--sans)}\n.find button{height:48px;padding:0 20px;border-radius:var(--radius);background:var(--blue);color:#fff;font:600 var(--t-ui) var(--sans)}\n.split{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:64px;margin-top:60px}\n.split h2{font-size:22px;margin-bottom:var(--s1);padding-bottom:6px}\n.split ul{list-style:none;margin:0;padding:0;font:var(--t-ui)/1.5 var(--sans)}\n.split li{border-top:1px solid var(--rule)}\n.tl li{display:grid;grid-template-columns:110px minmax(0,1fr) auto;gap:4px 20px;padding:14px 0}\n.tl b{color:var(--ink);font-size:17px;font-weight:600}\n.tl a{white-space:nowrap}\n.tl .go{display:flex;gap:18px}\n.pl a{display:flex;min-height:44px;align-items:center;padding:6px 0}\n.more{display:grid;gap:var(--s3) 40px;border-top:1px solid var(--rule);padding-top:var(--s3);font:var(--t-ui)/1.5 var(--sans);grid-template-columns:minmax(0,1fr) 340px;column-gap:64px;margin-top:60px!important}\n.more a{font-weight:600}\n.more p{margin:2px 0 0;color:var(--muted)}\n@media (max-width:859px) {\n.split{grid-template-columns:1fr;gap:36px;margin-top:44px!important}\n.home .intro{gap:28px;padding-top:32px;grid-template-columns:minmax(0,1fr)}\n.tl li{grid-template-columns:1fr;gap:2px;padding:12px 0 4px}\n.tl .go a{min-height:44px;display:flex;align-items:center}\n.more{grid-template-columns:1fr;margin-top:44px!important}\n}\n#search{white-space:nowrap}\n.home #menu{display:none}\n@media (max-width:859px) {\n.home #menu{display:flex}\n}\n.home .in{max-width:1132px}\n.new{font:var(--t-ui)/1.55 var(--sans);color:var(--muted);margin:14px 0 0;max-width:var(--column)}\n.note,.branch{font-size:14px;line-height:1.6}\n.note{border:0;padding:0;margin-top:5px}\n.note.hot{box-shadow:0 0 0 10px var(--pale);border-radius:2px}\n.branch{border:0;border-left:2px solid var(--rule);border-radius:0;margin-top:5px;padding-left:14px}\nmain>section>details{border-bottom:1px solid var(--rule)}\n.view>span:last-child{display:block;margin-top:4px}\n.view.a .figure{color:var(--alert)}\n.say.a .live{color:var(--alert);background:var(--alert-bg)}\n.view.b .figure{color:var(--good)}\n.say.b .live{color:var(--good);background:var(--good-bg)}\n.home .lede{margin-top:12px}\n.case{background:var(--soft);border-radius:6px;padding:24px 26px 22px;font:var(--t-ui)/1.55 var(--sans);color:var(--muted)}\n.case p{margin:0}\n.case .figure{color:var(--alert);margin:6px 0}\n.case a{display:inline-flex;align-items:center;min-height:44px;margin-bottom:-10px;font-weight:600}\n.case strong{color:var(--ink);font-weight:500}\n@media (max-width:859px) {\n.remember{font-size:21px}\n.branch{margin-top:0}\n}\n@media print {\n.work{background:none;break-inside:avoid}\n.branch{border:0;padding:0}\n}\n.home .case .figure{color:var(--ink)}\n@media (max-width:859px) {\n.home .intro>*{min-width:0}\n}\n.choice label:first-of-type{border-radius:6px 0 0 6px;margin-left:0}\n.choice label:last-of-type{border-radius:0 6px 6px 0}\n.choice label:hover{background:#fafbfc}\n.branch summary::before,summary::before{content:\"\";display:inline-block;width:0;height:0;border:4.5px solid transparent;border-left:6.5px solid currentColor;border-right:0;margin-right:9px;transition:transform .12s}\ndetails[open]>summary::before{transform:rotate(90deg)}\nsummary::-webkit-details-marker{display:none}\nsummary:hover{text-decoration:underline;text-underline-offset:.25em}\n.code .codebar{padding:0 20px;border-bottom:1px solid var(--rule);font-size:14px}\n.code pre{border-radius:0}\n@media (max-width:859px) {\n.code .codebar{padding-inline:14px}\n.choice{flex-wrap:nowrap}\n.choice label{flex:1 1 auto;justify-content:center;text-align:center;padding:0 10px;font-size:14px}\n.choice input{position:absolute;opacity:0;width:1px;height:1px}\n.choice label:has(:focus-visible){outline:2px solid var(--blue);outline-offset:3px}\n}\nmain img,main video{display:block;max-width:100%;height:auto}\nmain section>img,main section>p>img{max-width:min(100%,var(--column))}\nh3{font:640 21px/1.35 var(--book);letter-spacing:-.008em;color:var(--ink);margin:32px 0 8px}\nh4{font:600 17px/1.45 var(--sans);color:var(--ink);margin:26px 0 6px}\nmain section>ul:not([class]),main section>ol:not([class]){margin:0 0 20px;padding-left:24px}\nmain section>ul:not([class])>li,main section>ol:not([class])>li{margin:4px 0}\nmain li>a:not([class]){text-decoration:underline;text-decoration-thickness:1px}\nblockquote{margin:0 0 20px;padding:2px 0 2px 20px;border-left:2px solid var(--rule);color:var(--muted)}\nblockquote p:last-child{margin:0}\nkbd{font:500 .78em/1 var(--sans);color:var(--ink);background:var(--surface);border:1px solid var(--field);border-bottom-width:2px;border-radius:4px;padding:2px 6px;white-space:nowrap}\nhtml:not(.js) .tools,html:not(.js) [data-copy]{display:none}\nhtml:not(.js) main table{display:block;overflow-x:auto}\n@media (max-width:1299px) {\nhtml:not(.js) #rail{display:block}\nhtml:not(.js) #rail>nav{position:static;max-height:none;padding-bottom:0}\n}\n@media (max-width:859px) {\nhtml:not(.js) .in{flex-wrap:wrap;padding-bottom:10px}\nhtml:not(.js) .site{display:flex;flex-wrap:wrap}\n}\n@media (max-width:1099px) {\n.branch>summary{min-height:48px}\n.branch details summary{min-height:44px;display:flex;align-items:center}\n.more a{display:inline-flex;align-items:center;min-height:44px}\n}\n@media print {\n.branch{order:2}\n.code,table,blockquote,img{break-inside:avoid}\nh3,h4{break-after:avoid}\np{orphans:3;widows:3}\n}\n@supports selector(:has(*)) {\nmain:has([name=code][value=a]:checked) :is(.view,.say).b,main:has([name=code][value=b]:checked) :is(.view,.say).a{display:none}\n}\n@media (prefers-reduced-motion:no-preference) {\nhtml{scroll-behavior:smooth}\n}\n@media (min-width:860px) {\n#search{border:1px solid var(--field);width:190px;margin-right:6px}\n}\n@media (min-width:860px) and (max-width:1099px) {\n#focusBtn span,#printBtn span{display:none}\n}\n@media (prefers-reduced-motion:reduce) {\nsummary::before{transition:none}\n}\n\n/* Numbered lessons: <body class=\"numbered\" style=\"--no:'4.1.'\">. Sections count themselves. */\n.no{font-weight:400;color:var(--muted);font-variant-numeric:tabular-nums}\nh1 .no{margin-right:.18em}\n.numbered main{counter-reset:sec}\n.numbered main>section{counter-increment:sec}\n.numbered main>section>h2::before{content:var(--no) counter(sec);margin-right:.5em;font-weight:400;color:var(--muted);font-variant-numeric:tabular-nums}\n.chapters.from-zero{counter-reset:c -1}\n.chapters a.go{padding:0;border:0}\n.lessons{list-style:none;margin:4px 0 0;padding:0}\n.lessons li{padding:5px 0 5px 32px;counter-increment:none}\n.lessons li::before{content:none}\n.lessons .no{position:absolute;left:0}\n.lessons .now>.no{color:var(--ink);font-weight:600}\n.numbered #links,.numbered .links{counter-reset:sub;margin-left:-32px}\n.numbered :is(#links,.links) a{counter-increment:sub;position:relative;padding-left:57px}\n.numbered :is(#links,.links) a::before{content:var(--no) counter(sub);position:absolute;left:10px;font-variant-numeric:tabular-nums}\n.pager a{color:inherit}\n/* Only the reader lives in the shadow tree. Course editors stay in light DOM. */\n:host {\n  display: block;\n  width: 100%;\n  text-align: left;\n  color-scheme: light;\n  overflow-wrap: anywhere;\n}\n.workspace {\n  max-width: var(--column);\n  padding-top: var(--s3);\n}\n.workspace.wide {\n  max-width: 100%;\n}\n#next:empty {\n  display: none;\n}\n#next b {\n  font-weight: 400;\n}\n#next a:last-child:nth-child(2) {\n  text-align: right;\n}\n.group a {\n  color: inherit;\n  text-decoration: none;\n}\n.group a:hover {\n  text-decoration: underline;\n}\n#library {\n  overflow-wrap: anywhere;\n}\n#results[hidden] {\n  display: none;\n}\n:host(.ec-story) .onpage {\n  display: none;\n}\n:host(.ec-simulator) .onpage {\n  display: none;\n}\n:host-context([data-md-color-scheme=\"slate\"]) {\n  --paper: #12201f;\n  --ink: #fff;\n  --body: #f1f6f4;\n  --muted: #bdd0ca;\n  --rule: #405451;\n  --blue: #a1d6ff;\n  --pale: #223744;\n  --surface: #12201f;\n  color-scheme: dark;\n}\n@media (max-width: 859px) {\n  .tools #themeBtn {\n    font-size: 13px;\n    min-width: 40px;\n  }\n  .in:has(#themeBtn) {\n    padding-inline: 8px;\n    gap: 2px;\n  }\n}\n" : "\n/* =====================================================================\n   Econ 101 lesson template\n   ---------------------------------------------------------------------\n   LAYOUT\n     .content           the text column (--measure wide)\n     .row               one paragraph group + its margin items.\n                        Put <div class=\"margin\"> FIRST inside the row: it floats into\n                        the right column, aligned with the top of the row, and a tall\n                        one simply overflows downward without pushing the text.\n     .span              full width of text + margin (header, wide figure, pinned rows)\n     .split             text-width block + margin-width block side by side\n     .pin-row           a row whose margin item (.m-pin) stays pinned while it scrolls\n     figure.wide        figure across text + margin\n\n   MARGIN COMPONENTS\n     .note              numbered aside          .note.term     key term\n     .m-branch          side path (can nest .m-deeper)\n     .m-views           two views, tabs         .m-pin         pinned formula\n     .m-slider          slider driving [data-out] numbers + small chart\n     .m-question        think-first question    .m-myth        common misconception\n     .m-figure          small figure            .m-number      one key figure\n     .m-link            see also / practice     .m-connect     builds on / used again in\n     .recap             one-line section recap (in the text column, end of section)\n\n   IN THE TEXT\n     [data-link=\"x\"]    hover a phrase and its margin item together (same x)\n     .gloss             term with a hover card: <span class=\"gloss\" tabindex=\"0\" data-def=\"\u2026\">\n\n   WIDTHS\n     \u2265 1300px  outline | text | margin\n     1100\u20131299 outline collapses to a rail (button opens it as a drawer)\n     < 1100    margin items drop below their paragraph\n     < 860     phone: outline button floats at bottom right\n   ===================================================================== */\n  :host {\n    --accent: #1F5C99;\n    --accent-soft: #EEF3F8;\n    --panel: #F4F5F6;\n    --bg: #FBFBFA;\n    --ink: #14171A;\n    --text: #24292F;\n    --muted: #4B535C;\n    --faint: #5B6169;\n    --line: #E3E5E8;\n    --serif: 'Source Serif 4', Georgia, serif;\n    --sans: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;\n    --mono: 'JetBrains Mono', ui-monospace, Menlo, monospace;\n    --measure: 660px;   /* text column */\n    --note: 250px;      /* margin column */\n    --gap: 48px;        /* between text and margin */\n    --outline: 230px;   /* left outline */\n  }\n  * { box-sizing: border-box; }\n  html { scroll-behavior: smooth; }\n  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { transition: none !important; } }\n  :host { margin: 0; background: var(--bg); color: var(--text); font-family: var(--serif); font-optical-sizing: auto; -webkit-font-smoothing: antialiased; }\n  a { color: var(--accent); text-decoration: none; }\n  a:hover { text-decoration: underline; }\n  button { font: inherit; color: inherit; }\n  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }\n\n  /* ---------- Top bar ---------- */\n  .progress { position: fixed; top: 0; left: 0; height: 3px; width: 0; background: var(--accent); z-index: 30; }\n  .topbar { border-bottom: 1px solid var(--line); font-family: var(--sans); }\n  .topbar .in { max-width: 1360px; margin: 0 auto; padding: 0 24px; height: 60px; display: flex; align-items: center; gap: 28px; }\n  .brand { font-weight: 600; font-size: 17px; color: var(--ink); letter-spacing: -.01em; }\n  .brand span { color: var(--accent); }\n  .topnav { display: flex; gap: 22px; font-size: 14px; }\n  .topnav a { color: var(--muted); }\n  .topnav a[aria-current] { color: var(--ink); font-weight: 500; }\n  .tools { margin-left: auto; display: flex; gap: 8px; align-items: center; }\n  .search { width: 200px; height: 36px; border: 1px solid var(--line); border-radius: 8px; padding: 0 12px; font: 14px var(--sans); background: transparent; }\n  .tbtn { height: 36px; padding: 0 12px; border: 1px solid var(--line); border-radius: 8px; background: transparent; font-size: 13.5px; color: var(--muted); cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }\n  .tbtn:hover { color: var(--ink); border-color: var(--faint); }\n  .tbtn[aria-pressed=\"true\"] { color: var(--accent); border-color: var(--accent); }\n  .tbtn svg { width: 15px; height: 15px; }\n\n  /* ---------- Page grid ---------- */\n  .wrap { max-width: 1360px; margin: 0 auto; padding: 0 24px 96px; display: grid; grid-template-columns: var(--outline) minmax(0, 1fr); gap: 40px; }\n  main { min-width: 0; }\n  .content { max-width: var(--measure); margin-right: calc(var(--note) + var(--gap)); }\n  .span { margin-right: calc(-1 * (var(--note) + var(--gap))); clear: both; }\n  .split { display: grid; grid-template-columns: minmax(0, var(--measure)) var(--note); gap: 0 var(--gap); align-items: start; }\n\n  /* ---------- Left outline ---------- */\n  .rail { display: none; }\n  .outline { position: sticky; top: 0; align-self: start; max-height: 100vh; overflow-y: auto; padding: 32px 0 40px; font-family: var(--sans); }\n  .outline-head { display: none; }\n  .outline summary { list-style: none; cursor: pointer; }\n  .outline summary::-webkit-details-marker { display: none; }\n  .prog { font-size: 12px; color: var(--faint); margin-bottom: 16px; }\n  .prog .bar { height: 4px; border-radius: 2px; background: var(--line); margin-top: 7px; overflow: hidden; }\n  .prog .bar i { display: block; height: 100%; background: var(--accent); }\n  .unit { margin-bottom: 6px; }\n  .unit > summary { display: flex; gap: 8px; align-items: baseline; padding: 6px 0; font-size: 13px; font-weight: 600; color: var(--ink); }\n  .unit > summary .n { font: 500 11px var(--mono); color: var(--faint); min-width: 20px; }\n  .unit > summary::after { content: '+'; margin-left: auto; color: var(--faint); font-weight: 400; }\n  .unit[open] > summary::after { content: '\u2013'; }\n  .lessons { list-style: none; margin: 2px 0 10px 9px; padding: 0; border-left: 1px solid var(--line); }\n  .lessons a { display: flex; gap: 8px; align-items: baseline; margin-left: -1px; padding: 5px 0 5px 14px; font-size: 13.5px; line-height: 1.45; color: var(--muted); border-left: 2px solid transparent; }\n  .lessons a:hover { color: var(--ink); text-decoration: none; }\n  .lessons > li > a.done::before { content: '\u2713'; color: var(--faint); font-size: 11px; }\n  .lessons a[aria-current=\"page\"] { color: var(--ink); font-weight: 600; border-left-color: var(--accent); }\n  .onpage { list-style: none; margin: 4px 0 6px; padding: 0 0 0 14px; }\n  .onpage a { display: block; padding: 3px 0 3px 12px; font-size: 13px; color: var(--faint); border-left: 1px solid var(--line); }\n  .onpage a.active { color: var(--accent); border-left-color: var(--accent); }\n  .outline-btn { display: none; align-items: center; justify-content: center; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); color: var(--muted); cursor: pointer; }\n  .outline-btn:hover { color: var(--ink); border-color: var(--faint); }\n  .outline-btn svg { width: 18px; height: 18px; }\n  .backdrop { display: none; }\n\n  /* ---------- Lesson header (spans text + margin) ---------- */\n  .crumbs { font: 13px var(--sans); color: var(--faint); padding-top: 36px; display: flex; flex-wrap: wrap; gap: 6px; }\n  .crumbs a { color: var(--faint); }\n  .kicker { font: 500 12px var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--faint); margin-top: 32px; }\n  h1 { margin: 10px 0 0; font-size: 52px; line-height: 1.1; font-weight: 700; color: var(--ink); letter-spacing: -.02em; text-wrap: balance; max-width: 880px; }\n  .lede { margin: 18px 0 0; font-size: 22px; line-height: 1.5; font-style: italic; color: var(--muted); max-width: 760px; }\n  .facts { margin: 22px 0 0; display: flex; flex-wrap: wrap; gap: 8px 22px; font: 13.5px var(--sans); color: var(--faint); }\n  .facts b { color: var(--ink); font-weight: 500; }\n  .head-split { margin-top: 32px; }\n  .head-split .box { margin: 0; }\n\n  /* ---------- Text ---------- */\n  h2 { clear: both; font-size: 30px; line-height: 1.25; letter-spacing: -.01em; color: var(--ink); margin: 52px 0 16px; scroll-margin-top: 24px; }\n  h2 .num { font: 500 14px var(--mono); color: var(--faint); display: block; margin-bottom: 6px; letter-spacing: .04em; }\n  p { margin: 0 0 20px; font-size: 19px; line-height: 1.65; }\n  sup.ref { font: 500 11px var(--sans); color: var(--accent); margin-left: 1px; }\n  dfn { font-style: normal; font-weight: 600; color: var(--ink); }\n  [data-link] { transition: background-color .15s, box-shadow .15s; border-radius: 3px; }\n  .anchor { border-bottom: 1px dotted var(--faint); }\n  .anchor.hl { background: var(--accent-soft); border-bottom-color: var(--accent); }\n  .margin .hl { background: var(--accent-soft); box-shadow: 0 0 0 6px var(--accent-soft); }\n  .gloss { border-bottom: 1px dashed var(--accent); cursor: help; position: relative; outline: none; }\n  .gloss::after { content: attr(data-def); position: absolute; left: 0; bottom: calc(100% + 8px); width: 260px; padding: 10px 12px; background: var(--ink); color: #F1F2F3; font: 13px/1.5 var(--sans); border-radius: 8px; opacity: 0; visibility: hidden; transform: translateY(4px); transition: opacity .15s, transform .15s; z-index: 5; pointer-events: none; }\n  .gloss:hover::after, .gloss:focus::after { opacity: 1; visibility: visible; transform: none; }\n  .recap { clear: both; margin: 4px 0 0; padding: 12px 0 0; border-top: 1px solid var(--line); font: italic 17px/1.55 var(--serif); color: var(--ink); }\n  .recap b { display: block; font: 600 11px var(--sans); font-style: normal; letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 4px; }\n\n  /* ---------- Margin: floats into the right column ---------- */\n  .margin { float: right; clear: right; width: var(--note); margin-right: calc(-1 * (var(--note) + var(--gap))); padding-top: 4px; }\n  .note, .m { font: 13.5px/1.6 var(--sans); color: var(--muted); margin-bottom: 18px; }\n  .note { border-top: 1px solid var(--line); padding-top: 10px; }\n  .note .mk { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; border-radius: 9px; background: var(--accent-soft); color: var(--accent); font: 500 11px var(--sans); margin-right: 6px; }\n  .m-lbl, .note .lbl { display: block; font: 600 11px var(--sans); letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 6px; }\n  .m summary { list-style: none; cursor: pointer; }\n  .m summary::-webkit-details-marker { display: none; }\n  .card { border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; }\n  .m .act { display: inline-block; margin-top: 6px; color: var(--accent); font-size: 12.5px; }\n\n  .m-branch { position: relative; }\n  .m-branch::before { content: ''; position: absolute; left: calc(-1 * var(--gap)); top: 21px; width: calc(var(--gap) - 1px); border-top: 1px dashed var(--accent); }\n  .m-branch::after { content: ''; position: absolute; left: calc(-1 * var(--gap) - 4px); top: 18px; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }\n  .m-branch .t { display: block; font-weight: 600; color: var(--ink); }\n  .m-branch > summary .act::after, .m-deeper > summary .act::after { content: 'Open \u2193'; }\n  .m-branch[open] > summary .act::after, .m-deeper[open] > summary .act::after { content: 'Close \u2191'; }\n  .m-branch .body { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--line); }\n  .m-deeper { margin-top: 10px; padding-left: 12px; border-left: 1px dashed var(--accent); }\n  .m-deeper .body { border-top: 0; padding-top: 0; margin-top: 6px; }\n  .level { font: 500 10.5px var(--mono); color: var(--faint); margin-left: 6px; letter-spacing: 0; text-transform: none; }\n  .m-deeper .level { display: block; margin: 0 0 2px; }\n\n  .pin-row { display: grid; grid-template-columns: minmax(0, var(--measure)) var(--note); gap: 0 var(--gap); }\n  .pin-row > .side { align-self: stretch; }\n  .m-pin { position: sticky; top: 24px; }\n  .m-pin .eq { font-size: 16px; color: var(--ink); text-align: center; padding: 6px 0; overflow-x: auto; }\n  .m-pin dl { margin: 8px 0 0; display: grid; grid-template-columns: auto 1fr; gap: 3px 10px; font-size: 12.5px; }\n  .m-pin dt { font-family: var(--mono); color: var(--ink); }\n  .m-pin dd { margin: 0; }\n\n  .m-slider label { display: flex; justify-content: space-between; font-size: 13px; color: var(--ink); font-weight: 500; }\n  .m-slider output { font: 500 13px var(--mono); color: var(--accent); }\n  .m-slider input[type=range] { width: 100%; accent-color: var(--accent); margin: 8px 0 6px; }\n  .m-slider svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 4px auto 0; }\n  .m-slider .read { display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; font-size: 12.5px; margin-top: 6px; }\n  .m-slider .read b { font: 500 12.5px var(--mono); color: var(--ink); text-align: right; }\n  .m-slider .demo { display: block; margin-top: 8px; font-size: 11.5px; color: var(--faint); }\n  .live { font-family: var(--mono); font-size: .9em; color: var(--accent); background: var(--accent-soft); padding: 0 4px; border-radius: 4px; }\n\n  .m-views .tabs { display: flex; gap: 4px; margin-bottom: 8px; }\n  .m-views [role=tab] { flex: 1; padding: 6px 8px; border: 1px solid var(--line); border-radius: 6px; background: transparent; font-size: 12.5px; color: var(--muted); cursor: pointer; }\n  .m-views [role=tab][aria-selected=true] { color: var(--accent); border-color: var(--accent); background: var(--accent-soft); }\n\n  .m-question, .m-number { border-top: 1px solid var(--line); padding-top: 10px; }\n  .m-question p { font: 500 14.5px/1.55 var(--sans); color: var(--ink); margin: 0 0 4px; }\n  .m-myth .claim { color: var(--ink); font-weight: 500; }\n  .m-myth .body { margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--line); }\n  .m-figure { margin: 0 0 18px; }\n  .m-figure .slot { aspect-ratio: 4 / 3; border: 1px dashed #C4C8CD; border-radius: 8px; display: grid; place-items: center; padding: 10px; text-align: center; font-size: 12.5px; color: var(--faint); }\n  .m-figure figcaption { margin-top: 8px; font-size: 12.5px; }\n  .m-number .big { display: block; font: 700 34px/1.1 var(--serif); color: var(--ink); margin: 2px 0 6px; }\n  .m-number .src { display: block; margin-top: 6px; font-size: 12px; color: var(--faint); }\n  .m-link { display: block; color: var(--ink); }\n  .m-link:hover { border-color: var(--accent); text-decoration: none; }\n  .m-link small, .m-connect small { display: block; font-size: 11.5px; color: var(--faint); }\n  .m-link b::after { content: ' \u2192'; color: var(--accent); }\n  .m-link b, .m-connect b { font-weight: 500; }\n  .m-connect { margin: 0; }\n  .m-connect a { display: block; padding: 6px 0; color: var(--ink); }\n  .m-connect a + a { border-top: 1px solid var(--line); }\n  .m-connect a:hover { color: var(--accent); text-decoration: none; }\n\n  /* ---------- Text-column blocks ---------- */\n  .box { border-radius: 10px; padding: 20px 24px; margin: 8px 0 24px; font-family: var(--sans); background: var(--panel); }\n  .box > .lbl { font: 600 12px var(--sans); letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 10px; }\n  .box p, .box li { font: 15.5px/1.65 var(--sans); }\n  .box p:last-child { margin-bottom: 0; }\n  .outlined { background: transparent; border: 1px solid var(--line); }\n  .box ol, .box ul { margin: 0; padding-left: 20px; }\n  .box li { margin: 4px 0; }\n  .definition { background: transparent; border-radius: 0; border-left: 2px solid var(--accent); padding: 4px 0 4px 22px; }\n  .definition .term-name { font: 700 20px var(--serif); color: var(--ink); margin-bottom: 6px; }\n  .steps { counter-reset: s; list-style: none; padding: 0 !important; }\n  .steps li { counter-increment: s; position: relative; padding-left: 38px; margin: 12px 0; }\n  .steps li::before { content: counter(s); position: absolute; left: 0; top: 0; width: 24px; height: 24px; border-radius: 12px; background: #fff; border: 1px solid var(--line); color: var(--ink); font: 500 12px/22px var(--sans); text-align: center; }\n  .answer { margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--line); font-weight: 600; color: var(--ink); }\n  .equation { margin: 8px 0 24px; padding: 14px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); display: flex; align-items: center; gap: 16px; font-size: 20px; }\n  .equation .eqn { flex: 1; text-align: center; min-width: 0; overflow-x: auto; }\n  .equation .tag { font: 13px var(--sans); color: var(--faint); }\n  figure.wide { margin-top: 8px; margin-bottom: 28px; margin-left: 0; }\n  .chart-slot { aspect-ratio: 21 / 9; border: 1px dashed #C4C8CD; border-radius: 10px; display: grid; place-items: center; font: 14px var(--sans); color: var(--faint); }\n  .wide figcaption { display: grid; grid-template-columns: minmax(0, var(--measure)) var(--note); gap: 0 var(--gap); }\n  figcaption { font: 13.5px/1.6 var(--sans); color: var(--muted); margin-top: 10px; }\n  figcaption b { color: var(--ink); font-weight: 600; }\n  .check fieldset { border: 0; padding: 0; margin: 0 0 14px; }\n  .check legend { font: 500 16px/1.6 var(--sans); color: var(--ink); margin-bottom: 10px; padding: 0; }\n  .check label { display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; margin: 6px 0; background: #fff; border: 1px solid var(--line); border-radius: 8px; font-size: 15px; cursor: pointer; }\n  .check label:hover { border-color: var(--accent); }\n  .check details summary { cursor: pointer; font: 600 14px var(--sans); color: var(--accent); }\n  .check details p { margin-top: 10px; }\n\n  .pager { clear: both; margin-top: 56px; padding-top: 28px; border-top: 1px solid var(--line); display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-family: var(--sans); }\n  .pager a { display: block; padding: 16px 18px; border: 1px solid var(--line); border-radius: 10px; color: var(--ink); }\n  .pager a:hover { border-color: var(--accent); text-decoration: none; }\n  .pager small { display: block; font-size: 12px; color: var(--faint); margin-bottom: 4px; }\n  .pager .next { text-align: right; }\n\n  /* ---------- Focus mode: text only ---------- */\n  .focus .wrap { grid-template-columns: minmax(0, 1fr); }\n  .focus .outline, .focus .rail, .focus .margin, .focus .side, .focus .split > :last-child, .focus .topnav, .focus .search, .focus .outline-btn { display: none !important; }\n  .focus .content { margin: 0 auto; }\n  .focus .span { margin-right: 0; }\n  .focus .split, .focus .pin-row, .focus .wide figcaption { grid-template-columns: minmax(0, 1fr); }\n\n  /* ---------- Drawer (used below 1300px) ---------- */\n  @media (max-width: 1299px) {\n    .wrap { grid-template-columns: 44px minmax(0, 1fr); gap: 32px; }\n    .rail { display: block; }\n    .rail .outline-btn { display: inline-flex; position: sticky; top: 24px; margin-top: 36px; }\n    .outline { position: fixed; z-index: 40; left: 0; top: 0; height: 100vh; height: 100dvh; width: 300px; max-height: none; padding: 20px 24px 40px; background: var(--bg); border-right: 1px solid var(--line); box-shadow: 0 10px 40px rgba(20,23,26,.12); transform: translateX(-105%); transition: transform .25s ease; visibility: hidden; }\n    .outline.open { transform: none; visibility: visible; }\n    .outline-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; font-weight: 600; font-size: 14px; color: var(--ink); }\n    .outline-head .outline-btn { display: inline-flex; width: 36px; height: 36px; }\n    .backdrop.show { display: block; position: fixed; inset: 0; z-index: 35; background: rgba(20,23,26,.25); }\n  }\n  /* Margin items drop below their paragraph */\n  @media (max-width: 1099px) {\n    .content { margin-right: 0; }\n    .span { margin-right: 0; }\n    .row { display: flex; flex-direction: column; }\n    .row > .margin { order: 2; float: none; width: auto; margin: 0 0 8px; }\n    .split, .pin-row, .wide figcaption { grid-template-columns: minmax(0, 1fr); }\n    .split > :last-child { margin-top: 16px; }\n    .m-branch::before, .m-branch::after { display: none; }\n    .m-pin { position: static; }\n    .gloss::after { width: 220px; }\n    .chart-slot { aspect-ratio: 16 / 10; }\n  }\n  /* Phone */\n  @media (max-width: 859px) {\n    .wrap { grid-template-columns: minmax(0, 1fr); gap: 0; }\n    .topnav, .search { display: none; }\n    .tbtn .tl { display: none; }\n    .rail .outline-btn { position: fixed; top: auto; bottom: 20px; right: 20px; margin: 0; z-index: 20; width: 52px; height: 52px; border-radius: 26px; box-shadow: 0 4px 16px rgba(20,23,26,.15); color: var(--ink); }\n    .outline { width: min(320px, 86vw); }\n    h1 { font-size: 36px; }\n    .lede { font-size: 19px; }\n    .pager { grid-template-columns: 1fr; }\n  }\n\n  /* ---------- Print: clean handout ---------- */\n  @media print {\n    @page { margin: 18mm 16mm; }\n    :host { background: #fff; }\n    .progress, .topbar, .outline, .rail, .backdrop, .crumbs, .pager, .m-slider input, .tabs, .m .act { display: none !important; }\n    .wrap { display: block; padding: 0; max-width: none; }\n    .content { max-width: none; margin: 0; }\n    .span { margin: 0; }\n    .row { display: flex; flex-direction: column; }\n    .row > .margin, .side { order: 2; float: none; width: auto; margin: -6pt 0 14pt; padding: 6pt 0 0 12pt; border-left: 1.5pt solid #C4C8CD; }\n    .split, .pin-row, .wide figcaption { display: block; }\n    .note, .m { font-size: 9pt; margin-bottom: 6pt; border: 0 !important; padding: 0 !important; }\n    .m-branch::before, .m-branch::after, .gloss::after { display: none; }\n    .m-pin { position: static; }\n    .m-views [role=tabpanel] { display: block !important; }\n    .m-views [role=tabpanel]::before { content: attr(data-name) ': '; font-weight: 600; color: var(--ink); }\n    p { font-size: 11pt; line-height: 1.55; orphans: 3; widows: 3; }\n    h1 { font-size: 24pt; } h2 { font-size: 16pt; margin-top: 18pt; break-after: avoid; }\n    .box, figure, .equation { break-inside: avoid; }\n    .chart-slot { aspect-ratio: 16 / 7; }\n    a { color: var(--ink); }\n  }\n:host {\n  display: block;\n  width: 100%;\n  font-size: 16px;\n  text-align: left;\n  line-height: 1.5;\n  color-scheme: light;\n  --serif: \"Source Serif 4\", \"Source Serif 4 Variable\", Georgia, serif;\n  --sans: Inter, \"Inter Variable\", system-ui, sans-serif;\n  --mono: \"JetBrains Mono\", \"JetBrains Mono Variable\", monospace;\n}\n.reader,\n.workspace,\n.text,\n.tools {\n  min-width: 0;\n}\n.tools {\n  position: relative;\n}\n.results {\n  position: absolute;\n  top: 42px;\n  right: 0;\n  padding: 12px;\n  background: white;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  z-index: 60;\n  width: min(360px, 86vw);\n  font: 14px/1.45 var(--sans);\n  max-height: 60vh;\n  overflow: auto;\n}\n.results a {\n  display: block;\n  padding: 7px 4px;\n}\n.workspace {\n  display: grid;\n  grid-template-columns: minmax(0, var(--measure)) var(--note);\n  gap: var(--gap);\n  max-width: 958px;\n  align-items: start;\n}\n#notes {\n  padding-top: 14px;\n}\n#notes code {\n  font: 13px var(--mono);\n  overflow-wrap: anywhere;\n}\n#notes .m-pin {\n  position: static;\n}\n#notes:has(.m-pin) {\n  position: sticky;\n  top: 8px;\n}\n#notes .m-views [role=\"tabpanel\"] {\n  overflow-wrap: anywhere;\n}\n.facts {\n  padding-bottom: 16px;\n}\n.head-split {\n  margin-top: 6px;\n}\n.pager {\n  max-width: 958px;\n}\n.pager small,\n.pager b {\n  display: block;\n}\n.pager small {\n  font: 13px var(--sans);\n  margin-bottom: 5px;\n}\n.pager b {\n  font: 600 17px var(--serif);\n}\n.focus .workspace {\n  display: block;\n  max-width: 660px;\n  margin: auto;\n}\n.focus #notes,\n.focus .pager {\n  display: none;\n}\n.workspace.wide {\n  display: block;\n}\n.wide #notes {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(215px, 100%), 1fr));\n  gap: 16px;\n  align-items: start;\n}\n.wide .m-branch:before,\n.wide .m-branch:after {\n  display: none;\n}\n#library {\n  overflow-wrap: anywhere;\n}\n:host(.ec-story) .onpage {\n  display: none;\n}\n@media (max-width: 1099px) {\n  .workspace {\n    display: block;\n  }\n  .reader {\n    max-width: 100%;\n  }\n  #notes {\n    position: static !important;\n  }\n  .wide #notes {\n    display: block;\n  }\n}\n@media (max-width: 859px) {\n  .topbar .in {\n    padding: 0 16px;\n    gap: 8px;\n  }\n  .wrap {\n    padding: 0 18px 84px;\n  }\n  .tools {\n    gap: 5px;\n  }\n  .tbtn {\n    padding: 0 9px;\n  }\n  .facts {\n    flex-wrap: wrap;\n  }\n  .kicker {\n    margin-top: 20px;\n  }\n  .crumbs {\n    padding-top: 20px;\n  }\n  .head-split {\n    margin: 14px 0;\n  }\n  .split .box {\n    margin: 0;\n  }\n  .head-split .m-connect {\n    margin-bottom: 4px;\n  }\n  .search {\n    display: block;\n    width: 120px;\n  }\n  .book:not(.focus) .tools input {\n    max-width: 36vw;\n  }\n  h1 {\n    overflow-wrap: anywhere;\n    font-size: clamp(30px, 7vw, 36px);\n  }\n}\n@media (max-width: 430px) {\n  .topbar .in {\n    padding: 0 12px;\n  }\n  .tools input.search {\n    width: 100px;\n  }\n  .outline-btn {\n    min-width: 36px;\n  }\n}\n@media print {\n  .workspace,\n  .wide #notes {\n    display: block;\n  }\n  .wrap {\n    display: block;\n  }\n  #notes {\n    position: static !important;\n  }\n  .outline,\n  .rail,\n  .progress,\n  .topbar,\n  .pager {\n    display: none !important;\n  }\n}\n@media (max-width: 859px) {\n  :host(.ec-landing) .head-split {\n    display: none;\n  }\n  :host(.ec-landing) .facts {\n    margin-top: 10px;\n  }\n}\n:host(.ec-simulator) .onpage {\n  display: none;\n}\n@media (max-width: 859px) {\n  .topbar .in {\n    gap: 4px;\n  }\n  .search {\n    font-size: 13px;\n  }\n  .tools {\n    gap: 6px;\n  }\n}\n@media screen {\n  :host-context([data-md-color-scheme=\"slate\"]) {\n    --accent: #8adbc6;\n    --accent-soft: #1b2b29;\n    --ink: #f1f6f4;\n    --text: #f1f6f4;\n    --faint: #b2c5be;\n    --muted: #bdd0ca;\n    --line: #405451;\n    --bg: #12201f;\n    --panel: #1b2b29;\n    color-scheme: dark;\n  }\n  :host-context([data-md-color-scheme=\"slate\"]) .results {\n    background: #12201f;\n  }\n}\n\n.results p {\n  margin: 4px;\n}\n.results a.all {\n  border-top: 1px solid var(--line);\n  font-weight: 600;\n}\n/* Theme adds a fourth control on two courses; make room on small phones. */\n@media (max-width: 430px) {\n  #themeBtn ~ #printBtn {\n    display: none;\n  }\n}\n#opening h1 {\n  margin-bottom: 16px;\n}\n.skip {\n  position: absolute;\n  left: 8px;\n  top: -90px;\n  z-index: 80;\n  padding: 8px 12px;\n  background: white;\n  font: 600 14px var(--sans);\n}\n.skip:focus {\n  top: 8px;\n}\n") +
      '</style><div class="book"><div class="progress"></div>' +
      (kit ? "<header class=\"bar topbar\"><div class=\"in\">\n<a class=\"brand\" href=\"https://econ101.net/\">econ<span>101</span></a>\n<nav class=\"site topnav\" aria-label=\"Site\"><a href=\"https://econ101.net/start/\">Story</a><a href=\"https://econ101.net/guides/\" aria-current=\"true\">Tools</a><a href=\"https://econ101.net/course/\">Course</a><a href=\"https://econ101.net/reference/\">Reference</a></nav>\n<div class=\"tools\">\n<button id=\"menu\" data-open-outline ><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M4 6h16M4 12h16M4 18h16\"/></svg><span>Menu</span></button>\n<button id=\"search\" aria-label=\"Search\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6\"/></svg><span>Search</span></button>\n<button id=\"focusBtn\" aria-label=\"Focus mode\" aria-pressed=\"false\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6M9 12h6\"/></svg><span>Focus</span></button>\n<button id=\"printBtn\" aria-label=\"Print\"><svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1\"/></svg><span>Print</span></button>\n</div></div></header>\n\n<div class=\"page\">\n<aside id=\"rail\"><nav aria-label=\"Contents\" id=\"library\"></nav></aside>\n<main id=\"lesson\"><header class=\"intro\" id=\"opening\"></header>\n<div class=\"workspace\"><slot></slot></div>\n<nav class=\"pager\" id=\"next\" aria-label=\"Chapters\"></nav></main></div>\n<dialog id=\"drawer\" class=\"outline\" aria-label=\"Contents\"><form method=\"dialog\"><button>Close</button></form></dialog>\n<dialog id=\"finder\" aria-label=\"Search\"><form method=\"dialog\"><button>Close</button></form><label for=\"q\">Search</label>\n<input id=\"q\" type=\"search\" placeholder=\"Try \u221299 or mean\"><div id=\"results\" class=\"results\"></div></dialog>\n" : "<header class=\"topbar\">\n  <div class=\"in\">\n    <a class=\"brand\" href=\"./\">econ<span>101</span></a>\n    <nav class=\"topnav\" aria-label=\"Site\"></nav>\n    <div class=\"tools\">\n      <label class=\"sr-only\" for=\"q\">Search</label>\n      <input class=\"search\" id=\"q\" type=\"search\" placeholder=\"Search\">\n      <button class=\"tbtn\" id=\"focusBtn\" aria-label=\"Focus mode\" type=\"button\" aria-pressed=\"false\" title=\"Focus mode: text only\">\n        <svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3\"/></svg><span class=\"tl\">Focus</span>\n      </button>\n      <button class=\"tbtn\" id=\"printBtn\" aria-label=\"Print\" type=\"button\" title=\"Print or save as PDF\">\n        <svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M4 6V2h8v4M4 12H2V7h12v5h-2M4 10h8v4H4z\"/></svg><span class=\"tl\">Print</span>\n      </button>\n    </div>\n  </div>\n</header>\n\n<div class=\"wrap\">\n\n  <!-- Rail: shown below 1300px; holds the button that opens the outline -->\n  <div class=\"rail\">\n    <button class=\"outline-btn\" type=\"button\" data-open-outline aria-controls=\"outline\" aria-expanded=\"false\" aria-label=\"Open course outline\">\n      <svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" aria-hidden=\"true\"><path d=\"M3 5h14M3 10h14M3 15h9\"/></svg>\n    </button>\n  </div>\n\n  <!-- ============ Left: course outline (a drawer below 1300px) ============ -->\n  <aside class=\"outline\" id=\"outline\" aria-label=\"Course outline\">\n    <div class=\"outline-head\">Course outline\n      <button class=\"outline-btn\" type=\"button\" data-close-outline aria-label=\"Close course outline\">\n        <svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" aria-hidden=\"true\"><path d=\"M5 5l10 10M15 5L5 15\"/></svg>\n      </button>\n    </div>\n<div id=\"library\"></div></aside><div class=\"backdrop\" data-close-outline></div><div class=\"reader\"><div class=\"content\"><header class=\"span\" id=\"opening\"></header></div><div class=\"workspace\"><div class=\"text\"><slot></slot></div><aside id=\"notes\" aria-label=\"Reading notes\"></aside></div><div class=\"pager\" id=\"next\"></div></div></div>") +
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
    style.textContent = "body.reading-edition {\n  margin: 0 !important;\n  padding: 0 !important;\n  background: #fbfbfa !important;\n  color: #24292f !important;\n  display: block !important;\n  --accent: #1f5c99;\n  --teal: #1f5c99;\n  --ec-link: #1f5c99;\n  --ec-ink: #14171a;\n  --ec-paper: #fbfbfa;\n  --paper: #fbfbfa;\n  --panel: #fff;\n  --ink: #14171a;\n  --text: #24292f;\n  --muted: #4b535c;\n  --line: #e3e5e8;\n  --md-default-bg-color: #fbfbfa;\n  --md-default-fg-color: #24292f;\n  --md-typeset-a-color: #1f5c99;\n  --md-code-bg-color: #f4f5f6;\n  --md-code-fg-color: #14171a;\n  --md-default-fg-color--light: #4b535c;\n  color-scheme: light;\n}\necon-reader {\n  display: block;\n  min-width: 0;\n}\necon-reader .original-pages {\n  min-width: 0;\n  max-width: 100%;\n  font:\n    19px/1.65 \"Source Serif 4\",\n    \"Source Serif 4 Variable\",\n    Georgia,\n    serif;\n  overflow-wrap: anywhere;\n}\necon-reader\n  .original-pages\n  :is(\n    .econ-nav,\n    .md-header,\n    .md-tabs,\n    .md-sidebar,\n    .md-top,\n    .md-source,\n    .layout > .sidebar,\n    #quarto-header,\n    #quarto-sidebar,\n    #quarto-margin-sidebar,\n    #quarto-back-to-top,\n    .quarto-title-breadcrumbs,\n    .crumb,\n    .crumbs,\n    .page-head .kicker,\n    .course-kicker,\n    .ec-label:first-child,\n    .hero .eyebrow,\n    .intro > .series,\n    .md-path,\n    .md-footer-meta,\n    .original-intro\n  ) {\n  display: none !important;\n}\necon-reader .original-pages > .top,\necon-reader .original-pages > header[data-pagefind-ignore],\necon-reader .original-pages > .skip {\n  display: none !important;\n}\necon-reader .original-title {\n  position: absolute !important;\n  margin: 0 !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  height: 1px !important;\n  width: 1px !important;\n  white-space: nowrap !important;\n  padding: 0 !important;\n}\necon-reader\n  .original-pages\n  :is(\n    .layout,\n    .frame,\n    .wrap,\n    .md-grid,\n    .md-container,\n    .md-content,\n    .md-content__inner,\n    .md-main,\n    .md-main__inner,\n    .quarto-container,\n    main,\n    main > article,\n    .ec-cover,\n    .ec-opening,\n    .lesson\n  ) {\n  display: block !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  grid-template-columns: none !important;\n  min-height: 0 !important;\n}\necon-reader .original-pages .md-content__inner:before,\necon-reader .original-pages .lesson > aside,\necon-reader .original-pages .intro > .label,\necon-reader .original-pages .hero > div:first-child > .label,\necon-reader .original-pages .ec-deck,\necon-reader .original-pages .hero .lead,\necon-reader .original-pages .quarto-title-meta:empty {\n  display: none !important;\n}\necon-reader .original-pages .ec-opening > div:first-child {\n  min-height: 0 !important;\n}\necon-reader .original-pages .ec-cover {\n  border: 0 !important;\n  background: transparent !important;\n}\necon-reader .original-pages .ec-sheet {\n  margin: 22px 0;\n  padding: 20px 24px;\n  background: #fff;\n  border: 1px solid #e3e5e8;\n  box-shadow: none;\n}\necon-reader .original-pages .hero {\n  padding: 0 0 24px;\n  gap: 20px;\n  margin-top: 0;\n}\necon-reader[data-book=\"hub\"] .original-pages .hero {\n  display: block;\n}\necon-reader[data-book=\"hub\"] .original-pages .folder {\n  margin-top: 22px;\n}\necon-reader .original-pages .intro {\n  padding: 0 0 12px;\n  margin: 0;\n}\necon-reader[data-book=\"hub\"] .original-pages > .wrap > .intro {\n  display: none !important;\n}\necon-reader\n  .original-pages\n  :is(.md-typeset, main, main article, main p, main li, .content) {\n  font-family: \"Source Serif 4\", \"Source Serif 4 Variable\", Georgia, serif;\n  font-size: 19px;\n  line-height: 1.65;\n}\necon-reader .original-pages main :is(p, li) {\n  max-width: 100%;\n}\necon-reader .original-pages main :is(h2, h3, h4) {\n  font-family:\n    \"Source Serif 4\", \"Source Serif 4 Variable\", Georgia, serif !important;\n  font-weight: 700 !important;\n  line-height: 1.25 !important;\n  letter-spacing: -0.01em !important;\n  color: #14171a;\n  scroll-margin-top: 45px;\n}\necon-reader .original-pages main h2 {\n  font-size: 30px !important;\n  margin: 40px 0 16px !important;\n}\necon-reader .original-pages main h3 {\n  font-size: 23px !important;\n}\necon-reader .original-pages main :is(code, pre) {\n  font:\n    14px/1.6 \"JetBrains Mono\",\n    \"JetBrains Mono Variable\",\n    monospace;\n}\necon-reader\n  .original-pages\n  :is(\n    pre,\n    table,\n    figure,\n    .cell,\n    .cell-output,\n    .sourceCode,\n    .quarto-layout-panel,\n    .table-responsive\n  ) {\n  min-width: 0;\n  max-width: 100%;\n  overflow-x: auto;\n}\necon-reader .original-pages table {\n  display: block;\n  font:\n    15px/1.6 Inter,\n    system-ui,\n    sans-serif;\n}\necon-reader\n  .original-pages\n  main\n  :is(.admonition, .callout, blockquote, .box, .recap) {\n  border-radius: 8px;\n  border: 1px solid #e3e5e8;\n  border-left: 3px solid #1f5c99;\n  padding: 14px 18px;\n  background: #f4f5f6;\n  color: #24292f;\n  margin: 20px 0;\n}\necon-reader\n  .original-pages\n  main\n  :is(.admonition, .callout, blockquote, .box)\n  :is(p, li),\necon-reader\n  .original-pages\n  :is(\n    .board,\n    .step-head,\n    .pane,\n    .sample,\n    .cast,\n    .places,\n    .tips,\n    .hero .muted,\n    .note,\n    .sheet,\n    .btn,\n    .pager,\n    footer\n  ) {\n  font:\n    15px/1.55 Inter,\n    system-ui,\n    sans-serif;\n}\necon-reader\n  .original-pages\n  :is(\n    a.primary,\n    a.ec-start,\n    a.md-button--primary,\n    a.btn-primary,\n    a.button:not(.continue)\n  ) {\n  background: #1f5c99 !important;\n  color: #fff !important;\n  border: 0 !important;\n  font:\n    600 16px/1.45 Inter,\n    system-ui,\n    sans-serif !important;\n  padding: 10px 16px !important;\n  border-radius: 8px !important;\n}\necon-reader .original-pages main a:not([class]),\necon-reader .original-pages .ec-actions a:not(.ec-start) {\n  color: #1f5c99;\n  text-underline-offset: 4px;\n}\necon-reader .original-pages :is(img, video, svg, textarea, select, input) {\n  max-width: 100%;\n}\necon-reader\n  .original-pages\n  :is(\n    .spread,\n    .sheet,\n    .course-pair,\n    .reading-grid,\n    .folder,\n    .hero > div,\n    .board > div,\n    .card\n  ) {\n  min-width: 0;\n}\necon-reader .original-pages .page-columns {\n  display: block !important;\n}\necon-reader .original-pages .page-columns > * {\n  max-width: 100%;\n  margin-left: 0;\n  margin-right: 0;\n}\necon-reader .original-pages .ec-actions {\n  margin-top: 8px;\n}\necon-reader .original-pages .ec-note {\n  margin-bottom: 10px;\n}\necon-reader .original-pages .ec-sheet img {\n  height: auto;\n}\necon-reader .original-pages .bar {\n  top: 0;\n  background: #fbfbfa !important;\n  max-width: 100%;\n  z-index: 9;\n}\necon-reader.ec-story .side {\n  height: auto;\n  position: static;\n  padding: 0;\n  max-width: 100%;\n  font:\n    14px/1.5 Inter,\n    system-ui,\n    sans-serif;\n}\necon-reader.ec-simulator .shell {\n  display: block;\n  max-width: 100%;\n}\necon-reader.ec-simulator .sidebar {\n  position: static;\n  width: auto;\n  height: auto;\n  background: #f4f5f6;\n  color: #14171a;\n  padding: 14px;\n  border-radius: 10px;\n}\necon-reader.ec-simulator\n  .sidebar\n  :is(.brand, .side-label, .side-bottom, .nav-btn) {\n  color: #24292f;\n}\necon-reader.ec-simulator .nav-btn.active {\n  background: #1f5c99;\n  color: white;\n}\necon-reader.ec-simulator .lesson-nav {\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n}\necon-reader.ec-simulator .original-pages .lesson[hidden],\necon-reader.ec-simulator .original-pages .lesson:not(.active) {\n  display: none !important;\n}\necon-reader .original-pages .foot {\n  margin-top: 28px;\n}\necon-reader[focused]\n  .original-pages\n  :is(.cards, .hero, .reading-grid, .course-pair, .spread, .opening, .board) {\n  display: block !important;\n}\necon-reader[focused] .original-pages .bar {\n  display: none;\n}\necon-reader .original-pages .md-typeset .md-button {\n  white-space: normal;\n}\n@media (max-width: 859px) {\n  econ-reader .original-pages main :is(p, li) {\n    font-size: 18px;\n  }\n  econ-reader\n    .original-pages\n    :is(\n      .spread,\n      .course-pair,\n      .reading-grid,\n      .opening,\n      .cards,\n      .board,\n      .hero,\n      .ec-opening\n    ) {\n    display: block !important;\n  }\n  econ-reader .original-pages main h2 {\n    font-size: 26px !important;\n  }\n  econ-reader .original-pages .bar {\n    padding: 0 3px;\n  }\n  econ-reader .original-pages main .step-head h3 {\n    font-size: 22px !important;\n  }\n  econ-reader .original-pages .sheet {\n    margin-bottom: 14px;\n  }\n}\n@media print {\n  econ-reader .original-pages :is(footer, .bar, .sidebar, .md-footer, .pager) {\n    display: none !important;\n  }\n  econ-reader .original-pages main p {\n    font-size: 11pt !important;\n  }\n}\necon-reader .original-pages main .ec-numbered::before {\n  content: attr(data-section);\n  display: block;\n  font:\n    500 14px/1.35 \"JetBrains Mono\",\n    monospace;\n  color: #1f5c99;\n  letter-spacing: 0.04em;\n  margin: 0 0 6px;\n}\necon-reader\n  .original-pages\n  :is(\n    .md-typeset > .eyebrow,\n    .ec-opening .ec-label,\n    .hero .eyebrow,\n    .course-home > .eyebrow,\n    .reading-grid .intro > p:first-child\n  ) {\n  display: none !important;\n}\necon-reader.ec-story {\n  max-width: none !important;\n  margin: 0 !important;\n}\necon-reader.ec-story .side {\n  display: block !important;\n}\necon-reader .original-pages main .step .board {\n  font:\n    14px/1.4 system-ui,\n    sans-serif;\n}\necon-reader .original-pages .bar .top-links a {\n  font:\n    600 13px/1.4 system-ui,\n    sans-serif;\n}\necon-reader .original-pages .layout .content {\n  max-width: none;\n  margin: 0;\n}\necon-reader .original-pages .md-typeset .course-sheet img {\n  max-height: 215px;\n  object-fit: contain;\n}\necon-reader .original-pages .reading-grid .paper img {\n  height: auto;\n}\necon-reader .original-pages .md-main__inner {\n  overflow: visible;\n}\necon-reader .original-pages .original-title,\n.reading-edition econ-reader .original-intro {\n  pointer-events: none;\n}\necon-reader .original-pages .page-head {\n  padding: 0;\n  margin: 0;\n}\necon-reader.ec-landing .original-pages .hero > div > p:first-of-type {\n  margin: 0;\n}\n@media (max-width: 859px) {\n  econ-reader.ec-story .original-pages .intro .opening h2 {\n    display: none;\n  }\n  econ-reader.ec-landing .original-pages .hero > div:first-child > .actions {\n    margin: 0 0 6px;\n  }\n}\necon-reader.ec-story .original-pages .intro .opening > div:first-child {\n  display: flex;\n  flex-direction: column;\n}\necon-reader.ec-story .original-pages .intro .opening .start {\n  order: -1;\n  margin: 4px 0 16px;\n}\necon-reader.ec-story .original-pages .intro .opening h2 {\n  font-size: 24px !important;\n  margin: 10px 0 !important;\n}\necon-reader .original-pages main .intro .sample pre {\n  white-space: pre-wrap;\n}\necon-reader .original-pages .sample .ln {\n  white-space: pre-wrap;\n}\necon-reader .original-pages .course-kicker,\necon-reader .original-pages .original-intro {\n  display: none !important;\n}\necon-reader .original-pages .bar .brand {\n  font-family: Inter, system-ui, sans-serif;\n  font-size: 14px;\n}\necon-reader[data-book=\"latex\"] .md-typeset > p:has(+ h1):has(a) {\n  display: none;\n}\necon-reader .original-pages :is(.md-typeset, .content) .headerlink {\n  font-size: 18px;\n  color: #1f5c99;\n}\n@media (max-width: 859px) {\n  econ-reader .original-pages .bar {\n    padding: 6px 0;\n    gap: 4px;\n  }\n  econ-reader.ec-story .original-pages .intro .opening .start {\n    margin-top: 0;\n  }\n}\necon-reader .original-pages .md-typeset .tabbed-set .tabbed-labels {\n  max-width: 100%;\n  margin-inline: 0;\n  padding-inline: 0;\n  overflow-x: auto;\n}\necon-reader .original-pages .md-typeset .tabbed-set {\n  min-width: 0;\n}\necon-reader .original-pages .md-typeset .tabbed-set label {\n  white-space: nowrap;\n}\necon-reader .original-pages .md-typeset .tabbed-content {\n  min-width: 0;\n}\necon-reader .original-pages :is(.admonition-title, .admonition > summary) {\n  padding-left: 40px;\n}\necon-reader .original-pages .original-title {\n  clip: rect(0, 0, 0, 0);\n}\n/* Let Material preserve its high-contrast palette on dark devices. */\nbody.reading-edition[data-md-color-scheme=\"default\"] {\n  --action: #1f5c99;\n  --course-action: #1f5c99;\n}\n@media screen {\n  body.reading-edition[data-md-color-scheme=\"slate\"] {\n    color-scheme: dark;\n    background: #12201f !important;\n    color: #f1f6f4 !important;\n    --paper: #12201f;\n    --sheet: #1b2b29;\n    --panel: #1b2b29;\n    --ink: #f1f6f4;\n    --soft: #bdd0ca;\n    --action: #8adbc6;\n    --line: #405451;\n    --md-default-bg-color: #12201f;\n    --md-typeset-color: #f1f6f4;\n    --md-typeset-a-color: #8adbc6;\n    --md-code-bg-color: #1b2b29;\n    --md-code-fg-color: #f1f6f4;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    econ-reader\n    .original-pages\n    main\n    :is(h2, h3, h4) {\n    color: #f1f6f4;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    econ-reader\n    .original-pages\n    main\n    a:not([class]) {\n    color: #8adbc6;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    econ-reader\n    .original-pages\n    main\n    :is(.admonition, blockquote, .box, .recap) {\n    color: #f1f6f4;\n    background: #1b2b29;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"] .ec-cover {\n    background: #12201f;\n    color: #f1f6f4;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    .ec-cover\n    .ec-actions\n    a:not(.ec-start),\n  body.reading-edition[data-md-color-scheme=\"slate\"] .ec-cover .ec-note {\n    color: #8adbc6;\n  }\n}\n\n/* Story switches and print: keep both views on paper. */\n@media print {\n  econ-reader .original-pages .x-switch :is(.x-a, .x-b) {\n    display: block !important;\n  }\n}\n";
    if (kit) style.textContent += "@font-face{font-family:\"Inter\";font-style:normal;font-weight:200 800;font-display:swap;src:url(/design-fonts/inter-latin-wght-normal.woff2) format(\"woff2\")}\n@font-face{font-family:\"JetBrains Mono\";font-style:normal;font-weight:200 800;font-display:swap;src:url(/design-fonts/jetbrains-mono-latin-wght-normal.woff2) format(\"woff2\")}\n@font-face{font-family:\"Source Serif 4\";font-style:italic;font-weight:200 800;font-display:swap;src:url(/design-fonts/source-serif-4-latin-wght-italic.woff2) format(\"woff2\")}\n@font-face{font-family:\"Source Serif 4\";font-style:normal;font-weight:200 800;font-display:swap;src:url(/design-fonts/source-serif-4-latin-wght-normal.woff2) format(\"woff2\")}\n/* The only place colors, type sizes, widths and spacing are defined. */\n/* --soft is the panel background. Default: neutral gray. Other tested choices: warm gray #f5f4f0, cool gray #f3f6f8. */\nbody.reading-edition{\n--paper:#fdfdfd;--surface:#fff;--ink:#15202b;--body:#2a3540;--muted:#586572;--rule:#dfe4e8;--field:#7b8894;\n--blue:#17558f;--pale:#e9f1f8;--soft:#f4f4f4;--alert:#9c420c;--alert-bg:#fcefe3;--good:#1b6650;--good-bg:#e4f2ec;\n--book:\"Source Serif 4\",Georgia,serif;--sans:Inter,system-ui,sans-serif;--mono:\"JetBrains Mono\",monospace;\n--t-h1:42px;--t-h2:26px;--t-lede:21px;--t-body:19px;--t-ui:15px;--t-small:13px;--t-figure:56px;\n--outline:230px;--column:660px;--gap:56px;--side:236px;\n--s1:8px;--s2:16px;--s3:24px;--s4:60px;--radius:8px}\n@media(max-width:859px){body.reading-edition{--s4:46px;--t-h1:32px;--t-h2:24px;--t-lede:19px;--t-body:18px;--t-figure:46px}}\n/* Map legacy course selectors to the approved values inherited from the host. */\nbody.reading-edition:not([data-md-color-scheme=\"slate\"]) {\n  background: var(--paper) !important;\n  color: var(--body) !important;\n  --accent: var(--blue);\n  --md-typeset-a-color: var(--blue);\n  --md-default-bg-color: var(--paper);\n  --md-code-bg-color: var(--soft);\n  --md-default-fg-color: var(--body);\n}\necon-reader .original-pages {\n  font-family: var(--book);\n  font-size: var(--t-body);\n}\necon-reader .original-pages main h2 {\n  font-size: var(--t-h2) !important;\n  font-weight: 640 !important;\n  letter-spacing: -0.01em !important;\n  line-height: 1.25 !important;\n  margin: var(--s4) 0 var(--s2) !important;\n}\necon-reader .original-pages main h3 {\n  font-size: 21px !important;\n  font-weight: 640 !important;\n}\necon-reader .original-pages main :is(h2, h3, h4) {\n  color: var(--ink);\n}\necon-reader .original-pages :is([id], h2, h3, h4) {\n  scroll-margin-top: 84px !important;\n}\necon-reader .original-pages main :is(pre, code) {\n  font-family: var(--mono);\n  font-variant-ligatures: none;\n  font-size: 15px;\n}\necon-reader .original-pages main pre {\n  background: var(--soft);\n  border: 0;\n  box-shadow: none;\n}\necon-reader .original-pages main :is(.admonition, .callout, .box, .recap) {\n  border: none;\n  background: var(--soft);\n  box-shadow: none;\n}\necon-reader .original-pages main a:not([class]),\necon-reader[data-book=\"python\"]\n  .original-pages\n  main\n  a:not(.btn, .primary, .ec-start, .btn-primary) {\n  color: var(--blue) !important;\n}\necon-reader\n  .original-pages\n  :is(\n    a.primary,\n    a.ec-start,\n    a.md-button--primary,\n    a.btn-primary,\n    a.button:not(.continue)\n  ) {\n  background: var(--blue) !important;\n}\necon-reader .original-pages main .x-side {\n  font: 14px/1.55 var(--sans);\n  color: var(--muted);\n}\n@media screen and (min-width: 1100px) {\n  econ-reader:not([focused]) .original-pages main .x-side {\n    width: var(--side);\n    margin-right: calc(-1 * (var(--side) + var(--gap)));\n  }\n}\n@media (max-width: 859px) {\n  econ-reader .original-pages main :is(pre, code) {\n    font-size: 13px;\n  }\n  econ-reader .original-pages main p:not([class]) {\n    font-size: var(--t-body);\n  }\n  econ-reader[data-book=\"python\"] .original-pages main pre :is(code, span),\n  econ-reader[data-book=\"python\"] .original-pages main pre {\n    white-space: pre-wrap;\n    overflow-wrap: anywhere;\n  }\n}\necon-reader[focused] [data-econ-kit] :is(.note, .branch, .anchor sup) {\n  display: none;\n}\necon-reader[focused] [data-econ-kit] .anchor {\n  border: 0;\n  color: inherit;\n}\necon-reader .original-pages [data-econ-kit] .note {\n  font: 14px/1.6 var(--sans);\n}\n@media print {\n  econ-reader[focused] [data-econ-kit] .note {\n    display: block;\n  }\n}\n/* The host carries the JS capability flag outside the component scope. */\n@media screen and (max-width: 1099px) {\n  [data-econ-kit].js .note:not(.locked) {\n    display: none;\n  }\n}\n\n@scope ([data-econ-kit]) {\n/* Page shell and basic text. One rule per component in each media block. Values come from tokens.css. */\n*{box-sizing:border-box}\nbody{margin:0;background:var(--paper);color:var(--body);font:var(--t-body)/1.65 var(--book);overflow-wrap:break-word}\nbutton{font:inherit;border:0;background:none;padding:0;cursor:pointer;text-align:left;color:var(--blue)}\ninput{font:inherit;color:inherit;accent-color:var(--ink)}\na{color:var(--blue);text-underline-offset:.22em}\nsummary{color:var(--blue);font:600 var(--t-ui)/1.5 var(--sans);padding:11px 0;cursor:pointer;list-style:none}\n:focus-visible{outline:2px solid var(--blue);outline-offset:3px}\n.skip{position:absolute;top:-100px;left:8px;background:var(--surface);padding:var(--s1);z-index:10}\n.skip:focus{top:8px}\n#progress{position:fixed;top:0;left:0;height:3px;width:0;background:var(--blue);z-index:8}\n.bar{position:sticky;top:0;background:var(--paper);z-index:7;border-bottom:1px solid var(--rule);font:var(--t-ui)/1.5 var(--sans)}\n.in{max-width:1324px;margin:auto;padding-inline:var(--s3);display:flex;align-items:center;gap:var(--s3);min-height:64px}\n.page{max-width:1324px;margin:auto;padding-inline:var(--s3);display:grid;grid-template-columns:var(--outline) minmax(0,1fr);gap:40px;padding-bottom:96px}\n.brand{font:600 20px var(--sans);letter-spacing:-.5px;color:var(--ink);text-decoration:none;display:inline-flex;align-items:center;min-height:44px}\n.brand span{color:var(--blue)}\n.site{display:flex;gap:var(--s3)}\n.site a{color:var(--muted);text-decoration:none;padding:10px 0}\n.site a:hover{text-decoration:underline}\n.site [aria-current]{color:var(--ink);font-weight:600}\n.tools{margin-left:auto;display:flex;gap:4px}\n.tools button{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 10px;color:var(--muted);border-radius:var(--radius)}\n.tools button:hover,.tools [aria-pressed=true]{background:var(--pale);color:var(--blue)}\n.tools svg{width:17px;height:17px}\n#menu{display:none}\nnav{font:var(--t-ui)/1.45 var(--sans)}\n#rail>nav{position:sticky;padding:36px 0;overflow:auto;top:65px;padding-top:44px;max-height:calc(100vh - 65px);font-size:14px}\nnav p{margin:0}\n.tool{font-weight:600;color:var(--ink)}\n.toolq{color:var(--muted);margin-bottom:var(--s3)}\n.group{font-weight:600;color:var(--ink);padding:var(--s1) 0}\n.chapters{list-style:none;counter-reset:c;padding:0;margin:0 0 var(--s2)}\n.chapters li{counter-increment:c;position:relative;padding:6px 0 6px 24px;color:var(--muted)}\n.chapters li::before{content:counter(c);position:absolute;left:0}\n.chapters .now::before,.chapters b{color:var(--ink);font-weight:600}\n#links,.links{margin-top:6px}\n.chapters a{display:block;padding:5px 12px;border-left:2px solid var(--rule);color:var(--muted);text-decoration:none}\n.chapters a:hover{color:var(--ink)}\n.chapters a[aria-current]{border-color:var(--blue);color:var(--blue);font-weight:500}\nmain{min-width:0;max-width:calc(var(--column) + var(--gap) + var(--side))}\n.intro{padding:36px 0 0;padding-top:44px}\n.crumbs{font:var(--t-small)/1.5 var(--sans);color:var(--muted);margin:0 0 var(--s2)}\n.crumbs a{color:inherit}\nh1{color:var(--ink);text-wrap:balance;margin:0;font-size:var(--t-h1);line-height:1.1;letter-spacing:-.018em;font-weight:620;max-width:var(--column)}\nh2{color:var(--ink);text-wrap:balance;margin:0;font-size:var(--t-h2);line-height:1.25;letter-spacing:-.01em;margin-bottom:var(--s2);font-weight:640}\n.lede{font-size:var(--t-lede);line-height:1.5;max-width:var(--column);margin:var(--s2) 0 0;color:var(--muted)}\nsection{margin-top:var(--s4);scroll-margin-top:84px}\nsection>*{max-width:var(--column)}\np{margin:0 0 20px}\n.note{float:right;clear:right;width:var(--side);margin-right:calc(-1*(var(--side) + var(--gap)));margin-bottom:var(--s3);font:var(--t-ui)/1.55 var(--sans);color:var(--muted);border-top:1px solid var(--rule);padding-top:10px}\n.note button{display:block;font-weight:600;margin-bottom:4px;min-height:24px;color:var(--ink)}\n.badge{place-items:center;width:22px;height:22px;border-radius:50%;display:inline;border:0;margin-right:8px;font-size:14px}\n.anchor{display:inline;color:inherit;border-bottom:1px solid #9fb9d1}\n.anchor sup{font:600 var(--t-small)/1 var(--sans);color:var(--blue);margin-left:3px}\n.note.hot,.anchor.hot{background:var(--pale)}\n.note.hot{box-shadow:0 0 0 8px var(--pale)}\nhtml:not(.js) .note{border-color:var(--blue)}\n.live{font-weight:600;color:var(--ink);background:var(--pale);padding:0 4px;border-radius:4px}\n.branch{position:relative;float:right;clear:right;width:var(--side);margin:0 calc(-1*(var(--side) + var(--gap))) var(--s3) 0;padding:0;border:1px dashed #9cbad6;border-radius:var(--radius);font:var(--t-ui)/1.55 var(--sans);color:var(--muted)}\n.branch::before{content:\"\";position:absolute;right:100%;top:22px;width:var(--gap);border-top:1px dashed var(--blue);display:none}\n.branch::after{content:\"\";position:absolute;left:calc(-1*var(--gap) - 4px);top:19px;width:7px;height:7px;border-radius:50%;background:var(--blue);display:none}\n.branch summary{padding:0 26px 8px 0!important;font-size:14px}\n.branch>summary small{display:block;font-size:var(--t-small);font-weight:400;color:var(--muted);margin-bottom:1px;position:absolute;top:0;left:0;text-decoration:none}\n.branch p{margin:0;padding:0 0 12px}\n.branch details{margin:0;border-width:1px 0 0;border:0}\n.scroll{overflow-x:auto;margin-bottom:20px}\ntable{border-collapse:collapse;width:100%;font:var(--t-ui)/1.5 var(--sans)}\ncaption{text-align:left;color:var(--muted);padding-bottom:var(--s1)}\nth{text-align:left;padding:10px 12px 10px 0;border-bottom:1px solid var(--rule);font:600 var(--t-small)/1.35 var(--mono);color:var(--muted);vertical-align:bottom;font-variant-ligatures:none;font-feature-settings:\"liga\" 0,\"calt\" 0}\ntd{text-align:left;padding:10px 12px 10px 0;border-bottom:1px solid var(--rule)}\n.n{text-align:right;font-variant-numeric:tabular-nums}\n.odd .n:last-child{background:var(--alert-bg);color:var(--alert);font-weight:600}\ntd.n:last-child,th.n:last-child{padding-right:10px}\n.work{margin-bottom:20px;font:var(--t-ui)/1.55 var(--sans);break-inside:avoid;background:var(--soft);border:0;border-radius:6px;padding:26px 28px 24px;margin:26px 0 24px}\n.choice{border:0;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:0}\n.choice legend{font-weight:600;padding:0 0 var(--s1);width:100%}\n.choice label{display:flex;gap:8px;align-items:center;min-height:44px;border:1px solid var(--field);cursor:pointer;background:var(--surface);border-color:var(--field);border-radius:0;margin-left:-1px;position:relative;padding:0 16px}\n.choice label:has(:checked){background:var(--surface);border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink);color:var(--ink);font-weight:500;z-index:1}\n.result{margin-top:22px}\n.view{flex-wrap:wrap;align-items:baseline;gap:0 var(--s2);color:var(--muted);display:block}\n.figure{font:700 var(--t-figure)/1.2 var(--book);color:var(--ink);display:block;font-weight:500;letter-spacing:-.03em;line-height:1.1}\ncode{font-variant-ligatures:none;font-feature-settings:\"liga\" 0,\"calt\" 0;font-family:var(--mono);font-size:.86em}\npre{font-variant-ligatures:none;font-feature-settings:\"liga\" 0,\"calt\" 0;font-family:var(--mono);margin:0;padding:var(--s2) 20px;font-size:var(--t-ui);line-height:1.6;overflow-x:auto;background:var(--soft);border-radius:6px}\n.code{margin-bottom:20px;background:var(--soft);border-radius:6px;overflow:hidden}\n.codebar{display:flex;justify-content:space-between;align-items:center;font:var(--t-ui)/1.5 var(--sans);color:var(--muted)}\n.codebar button{min-height:44px}\n.remember{border-top:2px solid var(--ink);padding-top:14px;margin-top:32px;color:var(--ink);border:0;padding:0;margin:44px 0 0;font-size:24px;line-height:1.38;text-wrap:balance}\n.remember b{display:block;font:600 var(--t-ui)/1.6 var(--sans);color:var(--muted);margin-bottom:4px;font-weight:500}\npre mark{display:block;margin-inline:-20px;padding-inline:17px 20px;border-left:3px solid var(--blue);color:inherit;background:var(--good-bg);border-left-color:var(--good)}\npre i{font-style:normal;color:var(--muted)}\n.site-in-menu{display:none}\ndetails{border-block:1px solid var(--rule);margin-bottom:20px;border-width:1px 0 0}\n.pager{display:grid;grid-template-columns:1fr 1fr;gap:var(--s3);margin-top:var(--s4);padding-top:20px;border-top:1px solid var(--rule);max-width:var(--column);color:var(--ink)}\n.pager small{display:block;font-size:var(--t-small);color:var(--muted)}\ndialog{width:min(92vw,520px);max-height:80vh;border:1px solid var(--rule);border-radius:var(--radius);padding:var(--s3);font:var(--t-ui)/1.5 var(--sans)}\ndialog::backdrop{background:#14253755}\ndialog form{float:right}\ndialog form button{min-height:44px;padding:0 8px}\n#query{width:100%;min-height:44px;padding:0 12px;border:1px solid #a4afbc;border-radius:var(--radius);margin:12px 0}\n#results a{display:block;padding:12px 0;border-top:1px solid var(--rule)}\n#results small{display:block;color:var(--muted)}\n.focus #rail,.focus .note,.focus .branch,.focus .anchor sup{display:none}\n.focus .page{display:block;max-width:708px}\n.focus .anchor{border:0;pointer-events:none}\n@media (max-width:1299px) {\n#rail{display:none}\n#menu{display:flex}\n.page{display:block;max-width:1006px}\n}\n@media (max-width:1099px) {\n.page{max-width:708px}\n.row{display:flex;flex-direction:column}\n.note{order:2;float:none;width:auto;margin:-8px 0 20px}\n.branch{order:2;float:none;width:auto;margin:0 0 20px}\n.branch::before,.branch::after,.js .note:not(.locked){display:none}\n.note.hot{box-shadow:none;background:none}\n}\n@media (max-width:859px) {\n.tools span{display:none}\n.tools button{min-width:44px;justify-content:center;padding:0}\n.in{gap:var(--s1);padding-inline:18px}\n.page{padding-inline:18px}\n.site{display:none}\n.site-in-menu{display:grid;grid-template-columns:1fr 1fr;gap:0 var(--s2);clear:both;border-bottom:1px solid var(--rule);margin-bottom:var(--s2);padding-bottom:var(--s1)}\n.site-in-menu a{min-height:44px;display:flex;align-items:center;color:var(--ink)}\n.tools #menu span{display:inline}\n.tools #menu{padding:0 8px}\n.tools{gap:0}\n.work{padding:20px 18px}\npre{padding:14px;font-size:13px}\npre mark{margin-inline:-14px;padding-inline:11px 14px}\n}\n@media print {\n@page{margin:16mm}\n.bar,#rail,#progress,.pager,.codebar button,.choice,dialog{display:none!important}\n.page{display:block;padding:0;max-width:none}\n.row{padding:0;max-width:none;display:flex;flex-direction:column}\nmain,section>*{max-width:none}\nbody{font-size:11pt;background:#fff}\n.note{display:block;float:none;width:auto;margin:0 0 12pt;order:2}\n.js .note:not(.locked){display:block;float:none;width:auto;margin:0 0 12pt}\npre mark{background:none}\nmain .view.a,main .view.b{display:flex!important}\nmain .say.a,main .say.b{display:block!important}\n.branch{float:none;width:auto;margin:0 0 12pt}\n.branch::before,.branch::after{float:none;width:auto;margin:0 0 12pt;display:none}\npre{white-space:pre-wrap;background:none}\nh1{font-size:26pt}\nh2{font-size:17pt;break-after:avoid}\n}\n.branch>summary{list-style:none;padding-right:0!important;position:relative;padding-top:21px!important}\n.branch>summary::-webkit-details-marker{display:none}\n.branch>summary::after{position:absolute;font-size:20px;line-height:1.2;right:0!important;top:0!important;content:none!important}\n.branch[open]>summary::after{content:\"\u2013\"}\n.need{display:flex;flex-wrap:wrap;font:var(--t-ui)/1.5 var(--sans);margin:var(--s1) 0 0;gap:0 28px}\n.need a{min-height:44px;display:inline-flex;align-items:center}\n.ui{font:var(--t-ui)/1.5 var(--sans)}\ndl{font:var(--t-ui)/1.55 var(--sans);margin:0 0 var(--s2)}\ndt{font:600 14px/1.5 var(--mono);color:var(--ink)}\ndd{margin:2px 0 14px}\nsection td:first-child{padding-right:20px}\n.home .page{display:block;max-width:1132px}\n.home main{max-width:none}\n.home .intro{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:64px;align-items:start;padding-top:56px}\n.home section{margin-top:0}\n.home section>*{max-width:none}\n.home a{text-decoration:none}\n.home a:hover{text-decoration:underline}\n.find{display:flex;gap:var(--s1);max-width:var(--column);margin:var(--s3) 0 0}\n.find input{flex:1;min-width:0;height:48px;padding:0 14px;border:1px solid var(--field);border-radius:var(--radius);background:var(--surface);font:16px var(--sans)}\n.find button{height:48px;padding:0 20px;border-radius:var(--radius);background:var(--blue);color:#fff;font:600 var(--t-ui) var(--sans)}\n.split{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:64px;margin-top:60px}\n.split h2{font-size:22px;margin-bottom:var(--s1);padding-bottom:6px}\n.split ul{list-style:none;margin:0;padding:0;font:var(--t-ui)/1.5 var(--sans)}\n.split li{border-top:1px solid var(--rule)}\n.tl li{display:grid;grid-template-columns:110px minmax(0,1fr) auto;gap:4px 20px;padding:14px 0}\n.tl b{color:var(--ink);font-size:17px;font-weight:600}\n.tl a{white-space:nowrap}\n.tl .go{display:flex;gap:18px}\n.pl a{display:flex;min-height:44px;align-items:center;padding:6px 0}\n.more{display:grid;gap:var(--s3) 40px;border-top:1px solid var(--rule);padding-top:var(--s3);font:var(--t-ui)/1.5 var(--sans);grid-template-columns:minmax(0,1fr) 340px;column-gap:64px;margin-top:60px!important}\n.more a{font-weight:600}\n.more p{margin:2px 0 0;color:var(--muted)}\n@media (max-width:859px) {\n.split{grid-template-columns:1fr;gap:36px;margin-top:44px!important}\n.home .intro{gap:28px;padding-top:32px;grid-template-columns:minmax(0,1fr)}\n.tl li{grid-template-columns:1fr;gap:2px;padding:12px 0 4px}\n.tl .go a{min-height:44px;display:flex;align-items:center}\n.more{grid-template-columns:1fr;margin-top:44px!important}\n}\n#search{white-space:nowrap}\n.home #menu{display:none}\n@media (max-width:859px) {\n.home #menu{display:flex}\n}\n.home .in{max-width:1132px}\n.new{font:var(--t-ui)/1.55 var(--sans);color:var(--muted);margin:14px 0 0;max-width:var(--column)}\n.note,.branch{font-size:14px;line-height:1.6}\n.note{border:0;padding:0;margin-top:5px}\n.note.hot{box-shadow:0 0 0 10px var(--pale);border-radius:2px}\n.branch{border:0;border-left:2px solid var(--rule);border-radius:0;margin-top:5px;padding-left:14px}\nmain>section>details{border-bottom:1px solid var(--rule)}\n.view>span:last-child{display:block;margin-top:4px}\n.view.a .figure{color:var(--alert)}\n.say.a .live{color:var(--alert);background:var(--alert-bg)}\n.view.b .figure{color:var(--good)}\n.say.b .live{color:var(--good);background:var(--good-bg)}\n.home .lede{margin-top:12px}\n.case{background:var(--soft);border-radius:6px;padding:24px 26px 22px;font:var(--t-ui)/1.55 var(--sans);color:var(--muted)}\n.case p{margin:0}\n.case .figure{color:var(--alert);margin:6px 0}\n.case a{display:inline-flex;align-items:center;min-height:44px;margin-bottom:-10px;font-weight:600}\n.case strong{color:var(--ink);font-weight:500}\n@media (max-width:859px) {\n.remember{font-size:21px}\n.branch{margin-top:0}\n}\n@media print {\n.work{background:none;break-inside:avoid}\n.branch{border:0;padding:0}\n}\n.home .case .figure{color:var(--ink)}\n@media (max-width:859px) {\n.home .intro>*{min-width:0}\n}\n.choice label:first-of-type{border-radius:6px 0 0 6px;margin-left:0}\n.choice label:last-of-type{border-radius:0 6px 6px 0}\n.choice label:hover{background:#fafbfc}\n.branch summary::before,summary::before{content:\"\";display:inline-block;width:0;height:0;border:4.5px solid transparent;border-left:6.5px solid currentColor;border-right:0;margin-right:9px;transition:transform .12s}\ndetails[open]>summary::before{transform:rotate(90deg)}\nsummary::-webkit-details-marker{display:none}\nsummary:hover{text-decoration:underline;text-underline-offset:.25em}\n.code .codebar{padding:0 20px;border-bottom:1px solid var(--rule);font-size:14px}\n.code pre{border-radius:0}\n@media (max-width:859px) {\n.code .codebar{padding-inline:14px}\n.choice{flex-wrap:nowrap}\n.choice label{flex:1 1 auto;justify-content:center;text-align:center;padding:0 10px;font-size:14px}\n.choice input{position:absolute;opacity:0;width:1px;height:1px}\n.choice label:has(:focus-visible){outline:2px solid var(--blue);outline-offset:3px}\n}\nmain img,main video{display:block;max-width:100%;height:auto}\nmain section>img,main section>p>img{max-width:min(100%,var(--column))}\nh3{font:640 21px/1.35 var(--book);letter-spacing:-.008em;color:var(--ink);margin:32px 0 8px}\nh4{font:600 17px/1.45 var(--sans);color:var(--ink);margin:26px 0 6px}\nmain section>ul:not([class]),main section>ol:not([class]){margin:0 0 20px;padding-left:24px}\nmain section>ul:not([class])>li,main section>ol:not([class])>li{margin:4px 0}\nmain li>a:not([class]){text-decoration:underline;text-decoration-thickness:1px}\nblockquote{margin:0 0 20px;padding:2px 0 2px 20px;border-left:2px solid var(--rule);color:var(--muted)}\nblockquote p:last-child{margin:0}\nkbd{font:500 .78em/1 var(--sans);color:var(--ink);background:var(--surface);border:1px solid var(--field);border-bottom-width:2px;border-radius:4px;padding:2px 6px;white-space:nowrap}\nhtml:not(.js) .tools,html:not(.js) [data-copy]{display:none}\nhtml:not(.js) main table{display:block;overflow-x:auto}\n@media (max-width:1299px) {\nhtml:not(.js) #rail{display:block}\nhtml:not(.js) #rail>nav{position:static;max-height:none;padding-bottom:0}\n}\n@media (max-width:859px) {\nhtml:not(.js) .in{flex-wrap:wrap;padding-bottom:10px}\nhtml:not(.js) .site{display:flex;flex-wrap:wrap}\n}\n@media (max-width:1099px) {\n.branch>summary{min-height:48px}\n.branch details summary{min-height:44px;display:flex;align-items:center}\n.more a{display:inline-flex;align-items:center;min-height:44px}\n}\n@media print {\n.branch{order:2}\n.code,table,blockquote,img{break-inside:avoid}\nh3,h4{break-after:avoid}\np{orphans:3;widows:3}\n}\n@supports selector(:has(*)) {\nmain:has([name=code][value=a]:checked) :is(.view,.say).b,main:has([name=code][value=b]:checked) :is(.view,.say).a{display:none}\n}\n@media (prefers-reduced-motion:no-preference) {\nhtml{scroll-behavior:smooth}\n}\n@media (min-width:860px) {\n#search{border:1px solid var(--field);width:190px;margin-right:6px}\n}\n@media (min-width:860px) and (max-width:1099px) {\n#focus span,#print span{display:none}\n}\n@media (prefers-reduced-motion:reduce) {\nsummary::before{transition:none}\n}\n\n/* Numbered lessons: <body class=\"numbered\" style=\"--no:'4.1.'\">. Sections count themselves. */\n.no{font-weight:400;color:var(--muted);font-variant-numeric:tabular-nums}\nh1 .no{margin-right:.18em}\n.numbered main{counter-reset:sec}\n.numbered main>section{counter-increment:sec}\n.numbered main>section>h2::before{content:var(--no) counter(sec);margin-right:.5em;font-weight:400;color:var(--muted);font-variant-numeric:tabular-nums}\n.chapters.from-zero{counter-reset:c -1}\n.chapters a.go{padding:0;border:0}\n.lessons{list-style:none;margin:4px 0 0;padding:0}\n.lessons li{padding:5px 0 5px 32px;counter-increment:none}\n.lessons li::before{content:none}\n.lessons .no{position:absolute;left:0}\n.lessons .now>.no{color:var(--ink);font-weight:600}\n.numbered #links,.numbered .links{counter-reset:sub;margin-left:-32px}\n.numbered :is(#links,.links) a{counter-increment:sub;position:relative;padding-left:57px}\n.numbered :is(#links,.links) a::before{content:var(--no) counter(sub);position:absolute;left:10px;font-variant-numeric:tabular-nums}\n.pager a{color:inherit}\n/* Components from Econ101-Library.html. Paste-in markup needs only these class names. */\n.demo-h{border-top:1px solid var(--rule);padding-top:16px;margin:52px 0 20px;max-width:none!important;clear:both;font:var(--t-ui)/1.55 var(--sans);margin-top:48px}\nh2+.demo-h{margin-top:12px}\n.demo-h h3{font:600 var(--t-ui)/1.5 var(--sans);color:var(--ink);margin:0}\n.demo-h p{margin:0;color:var(--muted)}\n.lab{font:600 var(--t-ui)/1.5 var(--sans);color:var(--ink);margin:0 0 10px;display:block}\n.cap,figcaption{font:var(--t-ui)/1.55 var(--sans);color:var(--muted);margin:10px 0 0}\n.wide{max-width:none!important}\n.two{display:grid;grid-template-columns:1fr 1fr;gap:28px}\n.two>*{min-width:0}\n.side{float:right;clear:right;width:var(--side);margin:5px calc(-1*(var(--side) + var(--gap))) var(--s3) 0;font:14px/1.6 var(--sans);color:var(--muted)}\n.side small{font-size:13px;display:block}\n.side p{margin:0 0 4px}\n.side .q{color:var(--ink);font-weight:500}\n.side details{border:0;margin:0}\n.side summary{font-size:14px;padding:5px 0}\n.num{display:block;font:500 32px/1.25 var(--book);letter-spacing:-.02em;color:var(--ink)}\ninput[type=range]{width:100%;height:32px;margin:0;appearance:none;background:none;cursor:pointer}\n.lab output{font-weight:400;color:var(--muted);margin-left:8px}\n.ends{display:flex;justify-content:space-between;color:var(--muted);font-size:13px;margin-bottom:14px}\n#slipm{color:var(--good)}\n#slide.bad #slipm{color:var(--alert)}\n#slipt{color:var(--muted);display:block;margin-top:4px}\n.tokens{display:flex;flex-wrap:wrap;gap:0}\n.token{font:15px/1.5 var(--mono);font-variant-ligatures:none;color:var(--ink);background:var(--surface);border:1px solid var(--field);min-height:44px;border-radius:0;margin-left:-1px;padding:0 10px;position:relative}\n.token[aria-pressed=true]{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink);z-index:1}\n.explain{margin:16px 0 0;min-height:3.2em}\ntextarea{width:100%;font:14px/1.7 var(--mono);font-variant-ligatures:none;color:var(--ink);background:var(--surface);border:1px solid var(--field);border-radius:6px;padding:14px 16px;resize:vertical;min-height:250px}\n#mdout{background:var(--soft);border-radius:6px;padding:18px 22px;min-height:250px;font-size:17px;line-height:1.55}\n#mdout h4{font:640 24px/1.3 var(--book);color:var(--ink);margin:0 0 10px}\n#mdout h5{font:640 19px/1.3 var(--book);color:var(--ink);margin:14px 0 6px}\n#mdout ul{margin:0;padding-left:20px}\n#mdout p{margin:0 0 8px}\n.quiz{border:0;padding:0;margin:0;font:var(--t-ui)/1.55 var(--sans)}\n.quiz legend{font:var(--t-body)/1.5 var(--book);color:var(--ink);padding:0 0 10px}\n.quiz>div{border-top:1px solid var(--rule)}\n.quiz label{display:flex;gap:10px;align-items:center;min-height:46px;cursor:pointer}\n.quiz p{margin:0 0 14px 23px;color:var(--muted)}\n.quiz p b{color:var(--alert)}\n.quiz .ok b{color:var(--good)}\npre mark.was{background:var(--alert-bg);border-left-color:var(--alert)}\n.two pre{padding-left:20px;font-size:14px}\n.ln{display:block;margin-inline:-20px;padding-inline:20px}\n.ln.del{background:#fbe6e6}\n.ln.add{background:#dff3e6}\n.three{display:grid;grid-template-columns:repeat(3,1fr);margin-top:20px;font:var(--t-ui)/1.5 var(--sans);gap:34px}\n.three>div{background:var(--soft);padding:18px 20px;position:relative;border-top:3px solid #c5ced6;border-radius:0 0 6px 6px}\n.three b{color:var(--ink);font-weight:600;display:block}\n.three .st{display:block;color:var(--muted);margin:6px 0}\n.three .st.on{color:var(--good);font-weight:500}\n.three p{margin:0;font-size:14px;color:var(--muted)}\n#places .choice{font:var(--t-ui)/1.5 var(--sans)}\n.tabs{font:var(--t-ui)/1.6 var(--sans)}\n.tabs fieldset{border:0;padding:0;margin:0 0 14px;display:flex;gap:24px;border-bottom:1px solid var(--rule)}\n.tabs label{min-height:44px;display:flex;align-items:center;cursor:pointer;color:var(--muted);margin-bottom:-1px;border-bottom:2px solid transparent}\n.tabs label:has(:checked){color:var(--ink);font-weight:600;border-color:var(--ink)}\n.tabs label:has(:focus-visible){outline:2px solid var(--blue)}\n.tabs input{position:absolute;opacity:0;width:1px}\n.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n.steps ol{counter-reset:s;list-style:none;margin:0;padding:0}\n.steps li{counter-increment:s;padding:9px 0 9px 36px;position:relative;padding-block:7px}\n.steps li::before{content:counter(s);position:absolute;left:0;font:500 var(--t-ui)/31px var(--sans);color:var(--muted);line-height:27px}\n.ans{border-top:1px solid var(--rule);padding-top:14px;margin-top:8px;color:var(--ink);font-weight:600}\n.pinrow{display:grid;grid-template-columns:minmax(0,var(--column)) var(--side);gap:var(--gap)}\n.pin{position:sticky;top:90px;background:var(--soft);border-radius:6px;padding:18px 20px;font-size:14px}\n.pin math{font-size:24px;color:var(--ink);margin:4px 0 14px}\n.pin dl{display:grid;grid-template-columns:auto 1fr;gap:3px 14px;font:14px/1.5 var(--sans);margin:0;color:var(--muted)}\n.pin dt{font:500 15px/1.4 var(--book);color:var(--ink);font-style:italic;font-weight:400;font-size:17px}\n.pin dd,figure{margin:0}\n.bars{display:grid;column-gap:18px;font:var(--t-ui)/1.4 var(--sans);align-items:center;grid-template-columns:max-content minmax(0,1fr);row-gap:10px}\n.bars i{height:18px;width:calc(var(--v)/26.7*100%);background:#4d6679;border-radius:0 4px 4px 0;border-left:0}\n.bars.flow i{width:calc(var(--v)/600*100%)}\n.bars b{font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums;text-align:right}\n.look{font:var(--t-ui)/1.6 var(--sans)}\n.look h4{font:640 21px/1.35 var(--book);color:var(--ink);margin:0 0 12px}\n.look dl{display:grid;grid-template-columns:120px 1fr;gap:10px 20px;margin:0}\n.look dt{font:500 var(--t-ui)/1.6 var(--sans);color:var(--muted)}\n.look dd{margin:0}\n.warn{background:var(--alert-bg);border-radius:6px;padding:18px 22px;font:var(--t-ui)/1.6 var(--sans)}\n.warn b{color:var(--alert)}\n.warn p{margin:4px 0 0}\n.files{list-style:none;margin:0;padding:0;font:var(--t-ui)/1.5 var(--sans)}\n.files li{display:grid;grid-template-columns:210px 1fr;gap:20px;align-items:center;border-top:1px solid var(--rule);min-height:48px}\n.files span{color:var(--muted)}\n.focus .side{display:none}\n@media (max-width:1099px) {\n.side{order:2;float:none;width:auto;margin:-4px 0 20px;border-left:2px solid var(--rule);padding-left:14px}\n.pinrow{display:flex;flex-direction:column-reverse;gap:18px}\n.pin{position:static}\n}\n@media (max-width:859px) {\n.two{grid-template-columns:minmax(0,1fr);gap:18px}\n.three{grid-template-columns:minmax(0,1fr);gap:26px}\n.look dl{grid-template-columns:1fr;gap:0}\n.files li{grid-template-columns:1fr;gap:0;padding:4px 0 12px}\n.look dd{margin-bottom:10px}\n.files a{min-height:36px;display:flex;align-items:center}\n.two pre{font-size:13px}\n.diff pre{font-size:12.5px;padding-inline:10px}\n.ln{margin-inline:-10px;padding-inline:10px}\n.tabs fieldset{flex-wrap:wrap;gap:0 18px}\n.bars{column-gap:12px;font-size:14px}\n}\n.ln b{display:inline-block;width:2.2ch;font-weight:400;color:var(--muted);white-space:pre}\n.reveal{margin-top:16px}\n.token:first-child{border-radius:6px 0 0 6px;margin-left:0;padding-left:14px}\n.token:last-child{border-radius:0 6px 6px 0;padding-right:14px}\n.token:hover{background:#fafbfc}\ninput[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:linear-gradient(to right,var(--ink) var(--p,0%),#c5ced6 var(--p,0%))}\ninput[type=range]::-moz-range-track{height:4px;border-radius:2px;background:#c5ced6}\ninput[type=range]::-moz-range-progress{height:4px;border-radius:2px;background:var(--ink)}\ninput[type=range]::-webkit-slider-thumb{appearance:none;width:22px;height:22px;margin-top:-9px;border-radius:50%;background:var(--ink);border:3px solid #fff;box-shadow:0 0 0 1px var(--field)}\ninput[type=range]::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--ink);border:3px solid #fff;box-shadow:0 0 0 1px var(--field)}\n.two>div{display:flex;flex-direction:column}\n.two>div>:last-child{flex:1}\n.quiz>div:last-child{border-bottom:1px solid var(--rule)}\n.quiz label:hover{color:var(--ink)}\n.quiz label:has(:checked){color:var(--ink);font-weight:600}\n.diff{background:var(--soft);border-radius:6px;overflow:hidden}\n.diff .codebar{padding:9px 20px;border-bottom:1px solid var(--rule);min-height:44px}\n.diff pre{border-radius:0;padding-block:12px}\n.three>.has{border-color:var(--good)}\n.three>div+div::before{content:\"\u2192\";position:absolute;left:-26px;top:50%;transform:translateY(-50%);color:var(--field);font-size:17px}\n.three>.has+.has::before{color:var(--good)}\n.steps{background:var(--soft);border-radius:6px;padding:22px 28px;font-size:17px;line-height:1.55}\n.steps .ans{margin-bottom:0}\n.bar1{display:flex;align-items:center;gap:10px;--w:calc(100% - 64px)}\n.bar1 i{width:calc(var(--v)/26.7*var(--w));flex:none}\n.bars.flow .bar1 i{width:calc(var(--v)/600*var(--w))}\n.files li:last-child{border-bottom:1px solid var(--rule)}\n@media (max-width:859px) {\n.three>div+div::before{content:\"\u2193\";left:20px;top:-24px;transform:none}\n.steps{padding:18px}\n.diff .codebar{padding-inline:10px;font-size:13px}\n#places .choice label{padding:0 10px;gap:6px}\n.tokens{flex-wrap:nowrap}\n.token,.token:first-child,.token:last-child{font-size:12.5px;padding:0 7px}\n}\n.anchor[aria-label]{border:0}\n.anchor[aria-label] sup{font-size:14px}\n.sec{border-top:2px solid var(--rule);padding-top:8px}\n.def small,.one small{display:block;font:var(--t-small)/1.6 var(--sans);color:var(--muted)}\n.def{border-left:3px solid var(--ink);padding:2px 0 2px 22px}\n.def b{font-size:22px;color:var(--ink);font-weight:640}\n.def p{margin:4px 0 0}\n.eqn{display:grid;grid-template-columns:1fr auto;align-items:center;gap:16px;background:var(--soft);border-radius:6px;padding:20px 24px;overflow-x:auto}\n.eqn math{font-size:23px;color:var(--ink)}\n.eqn span{font:var(--t-ui) var(--sans);color:var(--muted)}\n.gloss{position:relative}\n.gloss button{color:inherit;border-bottom:1px dotted var(--field);cursor:help}\n.tip{position:absolute;left:var(--dx,0);bottom:calc(100% + 8px);width:250px;padding:11px 14px;background:var(--ink);color:#fff;font:14px/1.5 var(--sans);border-radius:6px;visibility:hidden;z-index:5}\n.gloss:hover .tip,.gloss:focus-within .tip{visibility:visible}\n.gloss.off .tip{visibility:hidden}\n#sixth svg{display:block;width:100%;margin-top:10px;font:13px var(--sans);fill:var(--muted)}\n#w6t{fill:var(--ink);font-weight:600}\n.comp .live{background:none;padding:0;color:var(--ink)}\n.cells{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}\n.cells span{background:var(--soft);border-radius:4px;text-align:center;padding:10px 0 12px;font:500 18px/1.4 var(--mono);color:var(--ink)}\n.cells small{display:block;font:var(--t-small)/1.5 var(--sans);color:var(--muted)}\n.cells .x{background:var(--alert-bg);color:var(--alert)}\n.mini{font-size:13px;row-gap:5px;column-gap:10px;margin-bottom:8px}\n.mini i{height:12px}\n.mini .bar1{gap:6px;--w:calc(100% - 56px)}\n.obj ul{margin:0;padding-left:20px}\n.obj li{padding:2px 0}\n.obj li::before{content:none}\n.one{border-top:1px solid var(--rule);padding-top:12px;color:var(--ink)}\n@media (max-width:859px) {\n.cells{grid-template-columns:repeat(3,1fr)}\n.eqn{padding:16px 14px}\n.eqn math{font-size:16px}\n#sixth svg{font-size:20px}\n}\n@media (max-width:1099px) {\n.sec{border-top:0;padding-top:0}\n}\n@media (max-width:859px) {\n.gloss{white-space:normal}\n.tip{width:min(250px,70vw)}\n#w6t{font-size:20px}\n}\n.comp{max-width:none!important;margin-top:40px;scroll-margin-top:84px;display:flow-root;overflow:visible}\n.comp>*{max-width:var(--column)}\n.comp h3{font:640 21px/1.35 var(--book);letter-spacing:-.008em;color:var(--ink);margin:0 0 4px}\n.comp h3+p{font:var(--t-ui)/1.55 var(--sans);color:var(--muted);margin:0 0 18px}\n.opt{font:400 var(--t-small)/1 var(--sans);letter-spacing:0;color:var(--muted);margin-left:8px}\n.comp>:last-child,.gallery section>p{margin-bottom:0}\n.chapters .ch{display:inline;padding:0;border:0;color:inherit}\n.chapters .now .ch,.chapters li.now::before{color:var(--ink);font-weight:600}\n.links2{display:none;margin-top:6px}\n.now .links2{display:block;max-height:none}\n.chapters .links2 a.at{border-color:var(--blue);color:var(--blue);font-weight:500}\ndialog .links2{display:none!important}\n.gallery .remember{max-width:var(--column)}\n.comp>.get{float:right;min-height:32px;padding:0 0 0 16px;font:var(--t-ui)/32px var(--sans);color:var(--blue)}\n.comp>.get:hover{text-decoration:underline;text-underline-offset:.25em}\n#htmltext{min-height:0;margin-top:10px;font-size:13px}\n.comp .remember{margin-top:0}\n@media (max-width:1099px) {\n.side summary{min-height:44px;display:flex;align-items:center}\n.get{min-height:44px;line-height:44px}\n}\n.comp>ul:not([class]){margin:0 0 20px;padding-left:24px}\n.comp>ul:not([class])>li{margin:4px 0}\n.comp h4{margin-top:0}\n@supports selector(:has(*)) {\n.quiz>div:not(:has(:checked)) p,.tabs:has([value=a]:checked) :is(.pb,.pc),.tabs:has([value=b]:checked) :is(.pa,.pc),.tabs:has([value=c]:checked) :is(.pa,.pb){display:none}\nmain:not(:has(.reveal[open])) mark.was{background:none;border-left-color:transparent}\n}\n@media print {\n.side{float:none;width:auto;margin:0 0 12pt;order:2}\n.quiz p,.tabs p{display:block!important}\n.pin{position:static}\n.bars i,.ln,mark{print-color-adjust:exact}\n.tip{position:static;visibility:visible;background:none;color:inherit;padding:0;width:auto}\n.tip::before{content:\" (\"}\n.tip::after{content:\")\"}\n.get{display:none}\n.steps,.diff,.look,.warn,.def,.quiz,figure{break-inside:avoid}\n}\n@media (max-width:359px) {\n.token,.token:first-child,.token:last-child{font-size:11px;padding:0 4px}\n}\n@media screen {\n.tip{display:none}\n.gloss:hover .tip,.gloss:focus-within .tip{display:block}\n.gloss.off .tip{display:none}\n}\n\n}\n";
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
      
    const scope = '[data-econ-kit] ';
    const all = selector => Array.from(host.querySelectorAll(scope + selector));
    const one = selector => host.querySelector(scope + selector);
    const compact = matchMedia("(max-width:1099px)");
    const pairs = all(".anchor").map((anchor, i) => {
  const note = anchor.closest(".row").querySelector(".note[data-key]");
  const back = note.querySelector("button");
  const number = String(i + 1);
  const sup = document.createElement("sup");
  sup.textContent = number;
  anchor.append(sup);
  const label = anchor.getAttribute("aria-label");
  if (label) anchor.setAttribute("aria-label", number + ". " + label);
  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = number;
  back.prepend(badge);
  note.id = "note-" + note.dataset.key;
  anchor.setAttribute("aria-controls", note.id);
  anchor.setAttribute("aria-describedby", note.id);
  return { anchor, note, back, over: false };
});
let pinned = null;
function show() {
  pairs.forEach((p) => {
    const on = p === pinned;
    p.note.classList.toggle("locked", on);
    for (const el of [p.note, p.anchor])
      el.classList.toggle("hot", on || p.over);
    p.anchor.setAttribute("aria-pressed", on);
    p.back.setAttribute("aria-pressed", on);
    if (compact.matches) p.anchor.setAttribute("aria-expanded", on);
    else p.anchor.removeAttribute("aria-expanded");
  });
}
pairs.forEach((p) => {
  for (const el of [p.note, p.anchor]) {
    const hover = (state) => {
      p.over = state;
      show();
    };
    el.onmouseenter = () => hover(true);
    el.onmouseleave = () => hover(false);
    el.addEventListener("focusin", () => hover(true));
    el.addEventListener("focusout", () => hover(false));
  }
  p.anchor.onclick = () => {
    pinned = pinned === p ? null : p;
    p.over = false;
    show();
  };
  p.back.onclick = () => {
    pinned = pinned === p ? null : p;
    if (compact.matches) p.anchor.focus();
    p.over = false;
    show();
  };
});
compact.addEventListener("change", show);
show();
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !one("dialog[open]")) {
    if (pinned?.note.contains(document.activeElement)) pinned.anchor.focus();
    pinned = null;
    pairs.forEach((p) => (p.over = false));
    show();
  }
});

    $("#focusBtn").addEventListener("click", () => {
      pairs.forEach(p => p.anchor.disabled = host.hasAttribute("focused"));
      pinned = null;
      show();
    });
    all("[data-copy]").forEach(
  (b) =>
    (b.onclick = async () => {
      const code = document.getElementById(b.dataset.copy),
        original = b.textContent;
      try {
        await navigator.clipboard.writeText(code.textContent);
        b.textContent = "Copied";
      } catch {
        const r = document.createRange();
        r.selectNodeContents(code);
        getSelection().removeAllRanges();
        getSelection().addRange(r);
        b.textContent = "Selected · use Copy";
      }
      setTimeout(() => (b.textContent = original), 2000);
    }),
);
all("[data-walk]").forEach((box) => {
  const tokens = box.querySelectorAll(".token");
  tokens.forEach(
    (t) =>
      (t.onclick = () => {
        tokens.forEach((other) =>
          other.setAttribute("aria-pressed", other === t),
        );
        box.querySelector(".explain").textContent = t.dataset.explain;
      }),
  );
  tokens[0]?.click();
});
// Each block runs only when its component is on the page.
// Slider
if (one("#slips")) {
  const S = [21.09,20.6,20.12,19.64,19.17,18.7,18.23,17.76,17.31,16.85,16.4,15.95,15.5,15.06,14.62,14.19,13.75,13.33,12.9,12.48,12.06,11.64];
  const r = one("#slips"), slide = () => {
    const n = +r.value;
    one("#slipn").textContent = n + " of 21";
    one("#slipm").textContent = "$" + S[n].toFixed(2);
    one("#slipt").textContent = "average of " + (246 + n) + " numbers, " + (n ? n + " of them code" + (n > 1 ? "s" : "") : "all of them wages");
    r.style.setProperty("--p", (n / 21) * 100 + "%");
    one("#slide").classList.toggle("bad", n > 0);
  };
  r.oninput = slide; slide();
}
// Three places
if (one("[name=pl]")) {
  const P = [["New line is here", "Shown as a change", "Still the old version"], ["New line is here", "In the history", "Still the old version"], ["New line is here", "In the history", "New line is here"]];
  const on = [[1, 0, 0], [1, 1, 0], [1, 1, 1]];
  const place = () => { const k = +one("[name=pl]:checked").value; all(".three .st").forEach((e, i) => { e.textContent = P[k][i]; e.classList.toggle("on", !!on[k][i]); e.parentElement.classList.toggle("has", !!on[k][i]); }); };
  all("[name=pl]").forEach((e) => (e.onchange = place)); place();
}
// Write and preview
if (one("#md")) {
  // Headings, lists and bold only. Text goes in as text, never as HTML.
  const draw = () => {
    const out = one("#mdout"); out.replaceChildren(); let ul = null;
    for (const line of one("#md").value.split("\n")) {
      const m = /^(#{1,2}|[-*])\s+(.*)$/.exec(line);
      if (!line.trim()) { ul = null; continue; }
      const li = m && !m[1].startsWith("#");
      const el = document.createElement(!m ? "p" : li ? "li" : m[1].length === 1 ? "h4" : "h5");
      (m ? m[2] : line).split(/(\*\*[^*]+\*\*)/).forEach((t) => {
        if (/^\*\*.+\*\*$/.test(t)) { const b = document.createElement("strong"); b.textContent = t.slice(2, -2); el.append(b); } else el.append(t);
      });
      if (li) { if (!ul) out.append((ul = document.createElement("ul"))); ul.append(el); } else { ul = null; out.append(el); }
    }
  };
  one("#md").oninput = draw; draw();
}
// Slider with a chart and text
if (one("#w6")) {
  const r = one("#w6"), x = (v) => 20 + (v / 60) * 560;
  const f = () => {
    const v = +r.value, m = (100 + v) / 6;
    r.style.setProperty("--p", (v / 60) * 100 + "%");
    one("#w6o").textContent = one("#w6a").textContent = "$" + v;
    one("#w6b").textContent = "$" + m.toFixed(2);
    one("#w6t").textContent = "average $" + m.toFixed(2);
    one("#w6d").setAttribute("cx", x(v));
    one("#w6m").setAttribute("transform", `translate(${x(m)} 0)`);
  };
  r.oninput = f; f();
}
// Word cards
{
  all(".gloss").forEach((g) => {
    const t = g.querySelector(".tip"), show = () => {
      g.classList.remove("off");
g.style.setProperty("--dx", "0px");
      requestAnimationFrame(() => {
        const over = t.getBoundingClientRect().right + 16 - document.documentElement.clientWidth;
        if (over > 0) g.style.setProperty("--dx", -over + "px");
      });
    };
    addEventListener("resize", show);
    g.addEventListener("mouseenter", show);
    g.addEventListener("focusin", show);
    g.onkeydown = (e) => { if (e.key === "Escape") g.classList.add("off"); };
  });
}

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
