import { link } from "./links.js";

// One entry per tool. The Tools page shows it whole; the homepage uses "Learn" and "Reference".
const all = (rows) => rows.map(([label, id]) => [label, link(id)]);
export const tools = [
  {
    id: "ai",
    name: "AI",
    use: "An assistant can turn an association into a causal claim in one word. Learn to ask for the exact source and check what it supports.",
    start: all([["What is AI?", "ai.what-is-ai"], ["How do I start?", "ai.first-conversation"], ["What may I share?", "ai.privacy"], ["Ask and check", "ai.check-evidence"]]),
    can: "write a clear request, compare the answer with its source and test whether a reference exists.",
    deeper: all([["Build a skill from a repeated check", "ai.build-a-skill"], ["Read and find papers", "ai.literature-review"], ["Data and code", "ai.data-cleaning"], ["Replicate a table", "ai.replication"]]),
    stuck: all([["What went wrong?", "ai.troubleshooting"], ["Cheat sheet", "ai.cheat-sheet"]]),
    links: [["Learn", link("ai.what-is-ai")], ["Reference", link("ai.cheat-sheet")]],
  },
  {
    id: "github",
    name: "GitHub",
    use: "When an AI edit changes a sample rule along with the wording, GitHub lets you inspect the difference and recover the last tested version.",
    start: all([["Why use GitHub?", "github.what-is-github"], ["Install GitHub Desktop", "github.install"], ["Save your first version", "github.first-project"]]),
    can: "save versions of your own paper, find an old one and undo a mistake.",
    deeper: all([["Review a skill change", "github.review-a-skill"], ["Write with a coauthor", "github.collaborate"], ["Share replication files", "github.replication"], ["Check what an AI changed", "github.review"]]),
    stuck: all([["Something is wrong", "github.reference"], ["Cheat sheet (PDF)", "github.cheat-sheet"]]),
    links: [["Learn", link("github.what-is-github")], ["Reference", link("github.reference")]],
  },
  {
    id: "markdown",
    name: "Markdown",
    use: "Keep a readable record of what you asked, which evidence you supplied and which decisions remain open. A collaborator can use it without your chat history.",
    start: all([["Do I need to install Markdown?", "markdown.start"], ["What do these marks mean?", "markdown.read-the-marks"], ["Why does my page look wrong?", "markdown.fix-the-page"]]),
    can: "write a reading note with lists, links, a picture and a small table.",
    deeper: all([["Write an AI request", "markdown.ai-request"], ["Write text in Jupyter or Colab", "markdown.notebooks"], ["Turn a note into Word or PDF", "markdown.word-and-pdf"], ["See what AI changed", "markdown.ai-changes"]]),
    stuck: all([["How do I write…?", "markdown.reference"], ["Troubleshooting", "markdown.troubleshooting"], ["Cheat sheet (PDF)", "markdown.quick-card"]]),
    links: [["Learn", link("markdown.start")], ["Reference", link("markdown.reference")]],
  },
  {
    id: "python",
    name: "Python",
    use: "Run the same analysis again and check the observations behind it. A table can have the right number of rows and still include the wrong people.",
    start: all([["Your first notebook", "python.first-notebook"], ["Values and variables", "python.variables"], ["Read an error message", "python.read-errors"], ["Load a data file", "python.load-data"]]),
    can: "open a data file, choose rows, deal with missing values, draw a chart and read an error message.",
    deeper: all([["Test AI code against known IDs", "python.test-before-code"], ["Check why a solver stopped", "python.residual-vs-step"], ["Combine two tables", "python.merge"], ["What remains after fixed effects?", "python.fixed-effects"], ["Regression tables", "python.regression-table"]]),
    stuck: all([["What does this message mean?", "python.common-problems"], ["From Stata", "python.from-stata"], ["From R", "python.from-r"], ["Cheat sheet (PDF)", "python.cheat-sheet"]]),
    links: [["Learn", link("python.first-notebook")], ["Reference", link("python.reference")]],
  },
  {
    id: "latex",
    name: "LaTeX",
    use: "Keep equations, results and references together. Learn to spot when an AI edit changes a model even though the paper still compiles.",
    start: all([["Make your first page", "latex.first-document"], ["Write a paragraph", "latex.write-a-paragraph"], ["Fix your first error", "latex.first-error"]]),
    can: "write a short report with an equation, a table, a figure and a list of references.",
    deeper: all([["Verify an AI-written formula", "latex.review-claims"], ["Tables from a data file", "latex.external-tables"], ["Tidy your references", "latex.bibliography"], ["Make slides", "latex.slides"]]),
    stuck: all([["Troubleshooting", "latex.errors"], ["What does this line mean?", "latex.commands"], ["Cheat sheet (PDF)", "latex.printable"]]),
    links: [["Learn", link("latex.first-document")], ["Reference", link("latex.cheatsheet")]],
  },
];
