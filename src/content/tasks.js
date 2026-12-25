import { link } from "./links.js";

export const tasks = [
  {
    name: "Read a replication package",
    do: "Open the README first. Write down the required files and the order in which the scripts run. Run nothing yet.",
    see: "For the practice list above, you can say which script reads the raw file and which one writes the table.",
    not: "If the order is not written down, record it as unknown. Do not let a file name or an assistant decide it for you.",
    files: "README.md\ndata/raw/survey.csv\ncode/01_clean.py\ncode/02_tables.py\noutput/table1.csv",
    links: [["Write the order as a list", "markdown.lists-lesson"], ["Folders, paths and scripts", "/python/lessons/05-workflow/02-folders-paths-scripts.html"]],
    prompt: "Explain the folder names in this file list: README.md, data/raw/survey.csv, code/01_clean.py, code/02_tables.py, output/table1.csv. Which steps are explicitly documented and which are guesses?",
  },
  {
    name: "Understand unfamiliar code",
    do: "Read the inputs, then the filter, then the output. Check one observation by hand.",
    see: "One sentence per line of code, plus which rows are kept.",
    not: "If you cannot say which rows are kept, print the row count before and after the filter.",
    links: [["Read a line of Python", "/read/"], ["Check AI-written code", "/python/work-with-ai/03-trust-the-result.html"]],
    prompt: "Explain each line in plain English. Identify which rows are kept and what stays unchanged.",
  },
  {
    name: "Organize a research project",
    do: "Write down the question. Keep raw data apart from outputs. Commit your notes.",
    see: "A raw folder you never edit and an output folder you can delete and rebuild.",
    not: "If a script writes into the raw folder, stop and change the output path before running it again.",
    links: [["Explain the folder in a README", "markdown.readme-lesson"], ["Commit a note", "github.first-project"]],
    prompt: "Suggest a small folder structure. Explain where to keep raw data and generated figures separately.",
  },
  {
    name: "Move a chart into a paper",
    do: "Export the figure as a PDF, put it beside the paper file and insert it.",
    see: "The same axes, units and sample in the paper as in the original.",
    not: "If LaTeX cannot find the file, compare the file name character by character, including capitals.",
    links: [["Save a figure", "/python/lessons/03-viz/04-saving-figures.html"], ["Insert a figure", "latex.figures"]],
    prompt: "Draft a caption from the axis labels and sample definition I supply. Flag missing units.",
  },
  {
    name: "Fix a LaTeX error",
    do: "Read the first error only. Make a small copy that shows it, change one line and compile again.",
    see: "The first error disappears. Later messages often disappear with it.",
    not: "If the small copy compiles, add your own lines back a few at a time until the error returns.",
    links: [["LaTeX troubleshooting", "/latex/learn/troubleshooting/"], ["A first document that compiles", "latex.first-document"]],
    prompt: "Explain the first error message. Suggest one minimal change and how to check it.",
  },
  {
    name: "Undo an AI edit",
    do: "Save your other work, then inspect every changed line before accepting or reverting.",
    see: "The sample rule, the numbers and the causal words are back to what you can defend.",
    not: "If the edit was already shared, reverse it with a new commit and check the online version.",
    links: [["Review changed lines", "github.review"], ["Recover a shared version", "github.undo-shared"]],
    prompt: "Summarize this diff. Flag changes to sample selection, numerical values and causal language.",
  },
  {
    name: "Share work with a coauthor",
    do: "Check the file list for restricted data and the list of people who can see it. Agree on a branch and review the comparison together.",
    see: "Your coauthor can repeat two checks you name.",
    not: "If a file should not have been shared, stop. Removing it in a later commit does not remove it from history.",
    links: [["Make a branch", "github.branches"], ["Open a pull request", "github.open-pull-request"]],
    prompt: "Draft a short review request describing the change and two checks my coauthor can repeat.",
  },
].map((task) => ({
  ...task,
  links: task.links.map(([label, to]) => [label, to.startsWith("/") ? to : link(to)]),
}));
