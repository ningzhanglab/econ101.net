# Econ101 · One paper, five tools

[Econ101](https://econ101.net/) helps social science students and researchers use AI, GitHub, Markdown, Python and LaTeX in their everyday work. You’ll learn to check an AI answer, read a coauthor’s code and make small changes to a paper, even if you’ve never programmed before.

**[Start here with a short story about a research mistake](https://econ101.net/start/)**

You can follow the whole story in your browser. You don’t need a GitHub account, a paid AI subscription or any coding experience. There’s nothing to download or install.

## Why learn these tools if AI can write the code?

Imagine you ask an AI assistant to calculate the average hourly wage in a survey. It gives you **$11.64** and a few lines of Python. The code runs. Would you put that number in your paper?

Here’s one clue from the survey’s data dictionary, the file that explains what each value means.

> A wage of `-99` means the person did not report a wage.

What would happen if the assistant included those entries in the average?

<details>
<summary>See what happened in Mia’s survey</summary>

Mia is studying people aged 25 to 55 who work at least 35 hours a week. Of the 267 people in this group, 21 did not report a wage. The assistant treated each missing answer as a wage of negative 99 dollars an hour. That pulled the average down to $11.64.

After checking the data dictionary, Mia can write a more precise sentence in her paper.

> Among the 246 people who reported a wage, average hourly pay was **$21.09**.

The survey and the assistant’s reply are fictional. You can [try the example yourself](https://econ101.net/start/) and see what changes when you change the rules.

</details>

You can start by learning to read just enough of the code to spot which rows it includes. Then you can ask for a correction, check the result and show a coauthor exactly what changed.

## Which guide should I open?

Pick the question closest to yours. Each guide works on its own, so you can start anywhere.

| Your question | Start here | Keep for later |
| --- | --- | --- |
| How do I ask an AI assistant about a paper and check what it tells me? | [AI](https://econ101.net/ai/) | [AI cheat sheet](https://econ101.net/ai/03_Templates/Cheat_Sheet.html) |
| Which draft did my coauthor change, and can I get the old one back? | [GitHub](https://econ101.net/github/) | [GitHub cheat sheet](https://econ101.net/github/lessons/cheat-sheet.html) |
| How do I turn a plain text file into organized research notes? | [Markdown](https://econ101.net/markdown/) | [Markdown quick card](https://econ101.net/markdown/reference/quick-card/) |
| How did this file of survey responses become a chart? | [Python](https://econ101.net/python/) | [Python cheat sheet](https://econ101.net/python/reference/cheat-sheet.html) |
| How do I edit an equation or add a citation in a paper someone sent me? | [LaTeX](https://econ101.net/latex/) | [LaTeX cheat sheet](https://econ101.net/latex/cheatsheet/print/) |

**Trying a tool for the first time?** Open **Overview** to see what it does, then follow **Quick Start** for a first example. You can stop there and come back to **Beginner**, **Intermediate** or **Advanced** when you need more.

**Already stuck on something?** [Search the guides](https://econ101.net/search/) for the words you see on screen, such as `KeyError: 'wage'` or `Undefined control sequence`. You can also look up a single command like `\begin`. Search runs in your browser.

**Prefer to try something first?** Walk through [a first conversation with AI](https://econ101.net/conversation/), practice in the [GitHub simulator](https://econ101.net/github/course.html) or explore [income and life expectancy](https://econ101.net/examples/income-life/).

## Learning with a class or research group

For a first meeting, try [Which average is this?](https://econ101.net/course/units/define-the-question/). Ask everyone to write one sentence describing who belongs in the calculation. Compare the sentences before opening the suggested answer. What did people assume differently?

The [full methods course](https://econ101.net/course/) has 15 short, ungraded units. You can use one in a workshop or work through three rounds over a term.

1. [Check a finished report](https://econ101.net/course/check/) and correct what it leaves out.
2. [Analyze a new file](https://econ101.net/course/analyze/) and keep a record of your decisions.
3. [Apply the checks to your own research](https://econ101.net/course/own/) and prepare work someone else can rerun.

See the [teaching notes](https://econ101.net/course/teach/) for ways to use the materials in class.

## Found something confusing?

A sentence that assumes too much is worth reporting, even if the code works. If you have a GitHub account, [open an issue](https://github.com/ningzhanglab/econ101.net/issues) and include the page link, the step you tried and what you expected to happen. A small made-up example is enough. Please leave out private data, participant details and passwords.

## What is in this repository

Everything on econ101.net: the main website, the shared story, the methods course and the five guides.

[AI](courses/ai/) · [GitHub](courses/github/) · [Markdown](courses/markdown/) · [Python](courses/python/) · [LaTeX](courses/latex/) · [Main site](src/pages/) · [Template](design-system/)

The guides grew up in separate repositories, and their full history came along. [Econ-Agent-Skills](https://github.com/ningzhanglab/Econ-Agent-Skills) is an independent project.

## Edit the site

```sh
npm ci
npm run dev
```

[CONTRIBUTING.md](CONTRIBUTING.md) lists the software you need, all commands and where each page lives. [How lessons are written](docs/teaching.md) · [How the site is built and published](docs/architecture.md) · [Rules for AI agents](AGENTS.md)

Only the project owner can authorize changes to the design, page structure or navigation behavior.

## License and credits

Each guide is under the MIT License in its own folder. Third-party datasets keep their own terms, listed in [courses/python/data/README.md](courses/python/data/README.md). The template's fonts carry their licenses in [design-system/fonts](design-system/fonts/).
