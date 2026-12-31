# Econ101 Design Specification

Version 2.17.0, December 30, 2026. The visual direction is approved by the site owner. Every page of econ101.net and of the five standalone courses uses this kit.

This document covers appearance and interaction. Values live in `src/tokens.css`. If this document and that file disagree, fix whichever is wrong in the same change.

## 1. Principles

The site should feel simple, confident and restrained. Usefulness comes first.

1. **Help the reader get something done.** Every element should help readers find, do or check something. If you can't say which, remove it.
2. **Keep common tools in plain sight.** Don't move them into a menu to make a page look cleaner.
3. **Remove what isn't useful.** Simplicity is not a reason to remove what is.

An earlier draft built the home page around one huge number and a lot of empty space. The owner rejected it because it put style ahead of use. Don't return to that direction.

## 2. Who the pages are for

Readers are social science students and researchers with no technical background. Experienced users come back to look things up. Page text is in plain American English.

## 3. Page types in this kit

| File | Use |
|---|---|
| `Econ101-Starter.html` | Blank lesson page. Start here. |
| `Econ101-Lesson.html` | Beginner lesson, sections not numbered |
| `Econ101-Lesson-Numbered.html` | Advanced lesson, sections numbered 4.1.1, 4.1.2 |
| `Econ101-Home.html` | Home page |
| `Econ101-Library.html` | All 46 components, each with a Copy HTML button |

### Home page

On a desktop, readers can start without scrolling. The owner approved this layout in December 2026. Its styles are in `src/home.css` and reach no other page. The page is as wide as the reading pages (1324px), so the logo and the menu links stay in the same place when a reader moves between them.

1. Title, one sentence and the site search, with real examples as the placeholder.
2. **One paper, five tools.** A finished page of a small paper. A note for each tool sits beside the line it is responsible for, joined to it by a thin blue rule, and ends with Start and Look it up. Nothing is hidden behind a click. Below 1132px the notes follow the paper. The numbers come from `case/expected.json`, and a line below says that the survey and the AI's reply are made up.
3. **What do you see on your screen?** Eight messages or signs, each with its meaning in plain words, and a link to the rest.
4. **What are you working on?** Four jobs, each with three pages that may belong to different tools.
5. Cheat sheets, examples and Research.

The owner turned down a blue band with a list of tabs because it was heavy and unlike the reading pages.

### Lesson page

- The title is no wider than the text (660px). A long title wraps onto two lines of similar length. Don't shorten a good title to fit one line.
- Links to the files the lesson needs come right after the introduction, with a link that skips to the code.
- **Code must run exactly as copied**, including imports and loading the data. Results in comments match the text.
- "If you get an error" follows the code. List only the errors this code can cause.
- "Commands on this page" closes the lesson for readers who return.
- Every lesson has previous and next links. They run through all numbered chapters, so the last Advanced lesson leads to Work with AI. Examples, Reference and Templates each stand alone. Previous is aligned left and Next is aligned right, label and link alike. Together they are as wide as the text (660px).

## 4. Headings and numbering

| Level | Example | Treatment |
|---|---|---|
| Part | Regression | One item in the contents list, without a number. Only the current part is expanded. Other parts link to their first lesson. |
| Lesson | 4.1 | Its own page. A light gray number comes before the title. |
| Section | 4.1.1 | `<section>` with an `<h2>`. The number is generated. |
| Smaller heading | none | `<h3>`. Not numbered, not in the contents list. |

- The contents list has no arrows and nothing to fold. Beginner and advanced pages use the same style.
- On December 24, 2026 the owner decided that all five courses number their lessons, with the numbers on the left edge. Quick Start is 0, Beginner 1, and so on, in the order of the contents list. The build adds the numbers. Python keeps the ones its lessons and projects bring along, and the list pages that open its Quick Start and Examples have none. Overview has no number. The LaTeX and Markdown handbooks count their sections across pages, and other pages cite those numbers, so their sections keep them.
- Never type a number in front of a title or a section heading. In a text, refer to a page or section by its name.
- In a course, the chapter entries have no numbers. Overview, Quick Start, Beginner, Intermediate and Advanced always come first, in this order. Work with AI, Examples, Reference and any other chapter after them are optional. For the entries: use `<ol class="chapters plain">`. A number belongs to a lesson, never to the chapter around it.
- On December 24, 2026 the owner set the rule for every contents list. Lessons are numbered by chapter: Quick Start 0, Beginner 1, Intermediate 2, Advanced 3, then the later chapters in order, such as Work with AI 4. Overview, Examples, Reference and Templates have no numbers. The open chapter has a gray line in front of its pages, with or without numbers: line, number, title, or line, title. The line starts at the left edge, under the chapter name. The sections of the current page have the same line, one step further in.
- The main site is not a course. Its list shows only the chapter being read, with the line in front of its pages, because the top bar already has Start, Tools, Research, Reference and About. Research opens at /research/ and lists Overview, Workflow, Methods, Recipes, Templates and Skills in that order. Methods retains /course/ and all unit addresses. Examples are listed above Reference. On December 30, 2026 the owner moved About out of Reference and into the top bar. It is not part of the reading order, so it has no Previous or Next, and no page leads on to it.
- A course may name pages from an older version under `archive` in its catalog. They keep their address and appear in the contents list only while they are read.
- Stop at three levels. If a lesson seems to need 4.1.1.1, split it into two lessons.
- Set the lesson number once, on `<body class="numbered" style="--no:'4.1.'">`.
- To refer to a section in the text, write `{{no:section-id}}`. The build fills in the number.
- Links use the section's `id`, so they still work after sections are renumbered.
- Search accepts a section number such as 4.1.3.

## 5. Typography

| Use | Typeface and weight | Desktop | Phone |
|---|---|---|---|
| Page title | Source Serif 4, 620 | 42px | 32px |
| Section heading (`h2`) | Source Serif 4, 640 | 26px | 24px |
| Smaller heading (`h3`) | Source Serif 4, 640 | 21px | 21px |
| Smallest heading (`h4`) | Inter, 600 | 17px | 17px |
| Introduction | Source Serif 4, 400 | 21px | 19px |
| Body text | Source Serif 4, 400, line height 1.65 | 19px | 18px |
| What to remember | Source Serif 4, 400 | 24px | 21px |
| Key number | Source Serif 4, 500 | 56px | 46px |
| Interface, tables, panels | Inter, 400 | 15px | 15px |
| Margin notes | Inter, 400 | 14px | 14px |
| Contents list | Inter, 400 | 14px | 15px in the menu |
| Breadcrumbs, small labels | Inter, 400 | 13px | 13px |
| Code | JetBrains Mono, 400 | 15px | 13px |

- All three typefaces ship with the site. Pages make no outside font requests.
- Ligatures are off in code, so `!=` looks the way readers must type it.
- The introduction is upright, not italic. When italics are needed, load the real italic font. Don't let the browser slant the regular one.
- Don't use small labels in all capitals.

## 6. Color

Each color has one meaning.

| Color | Meaning | Value | Light version |
|---|---|---|---|
| Blue | You can select this, or you are here | `#17558f` | `#e9f1f8` |
| Rust | Something is wrong here | `#9c420c` | `#fcefe3` |
| Green | This has been corrected | `#1b6650` | `#e4f2ec` |

| Neutral | Value |
|---|---|
| Page | `#fdfdfd` |
| Panels and code | `#f4f4f4` |
| Headings | `#15202b` |
| Body text | `#2a3540` |
| Secondary text | `#586572` |
| Dividing lines | `#dfe4e8` |
| Control borders | `#7b8894` |
| Chart bars | `#4d6679` |

- Color never carries meaning alone. Words say the same thing.
- Don't use rust or green before a question is answered. They give the answer away.
- A selected option has a dark border. It doesn't use blue, rust or green.
- Charts use gray-blue. Blue is kept for things readers can select.
- **One exception:** a file comparison uses GitHub's red and green with plus and minus signs, because readers will see the same thing on GitHub.
- The five tools don't get colors of their own.
- Neutral gray is the owner's choice for panels. `src/tokens.css` lists two tested alternatives.

### Logo

- Use `logo/econ101-logo.svg` in the page header, 28px high. Use `logo/favicon.svg` for the browser tab. It adapts to light and dark browsers.
- The logo is a page with a footnote. The three bars form the E: two lines of text, then the note in blue. The raised 101 is the note number, so it is blue too.
- The letters and numbers are drawn for this logo. Don't retype them in a font.
- Leave clear space around the logo equal to twice the thickness of one bar of the E.
- In spaces too narrow for the full logo, use `logo/econ101-mark.svg`, the E with 101 above it. It is drawn on a 16 by 16 grid, so show it at 16, 32 or 48px where you can.
- Use the white version on dark backgrounds and the black version for one-color printing. Don't change the colors, stretch the logo or add effects.
- The logo is the one place where blue doesn't show that readers can select something.

## 7. Layout

| Element | Size |
|---|---|
| Contents list | 230px |
| Text | 660px |
| Margin | 236px |
| Between text and margin | 56px |
| Between sections | 60px, or 46px on phones |
| Right column on the home page | 340px |

| Screen width | Layout |
|---|---|
| 1300px and up | Contents, text and margin |
| 1100 to 1299px | Contents move into the menu |
| 860 to 1099px | Margin items move into the text |
| Under 860px | Phone layout |

- The header stays at the top of the screen.
- From 860 to 899px the links in the top bar are 16px apart instead of 24px, so that all five fit.
- The phone menu holds Start, Tools, Research, Reference, About and the contents of the current course.
- Panels are separated by a light gray background, with no border and no shadow.
- When the contents list is longer than the screen, it scrolls to keep the current section in view.

## 8. Components

The library groups them by purpose. New components go into one of these groups.

| Group | Components |
|---|---|
| In the margin | A term, A whole paragraph, Think first, Common mistake, Side path, A small chart, *A whole section, More practice, Connections* |
| In the text | Basic text, Definition, Word card, Worked example, Numbered equation, Pinned equation, Warning, Data table, What to remember, *In one line, Objectives, Key takeaways* |
| To try | Slider, Slider with a chart and text, Read code piece by piece, Write and preview, A question of judgment, Two choices and a number, Watch the code run, Watch a loop, Fill in and check, Fill in any line, Move one number, Build a program, Guess, then look |
| To compare | Two versions, A change in a file, Three places, Choose your setup, Two approaches |
| Data and charts | A wide chart, Who is left in the sample, *A few values* |
| To look up | Reference entry, Files, Code with the changed step marked, If you get an error, Commands on this page |

The seven components in italics are optional. A regular lesson usually doesn't need them.

### Limits

- Two components from "To try" on a page at most.
- One margin item in a section at most. Use either Think first or Common mistake on a page, not both.
- One of each on a page at most: Side path, Warning, Definition, What to remember.
- Anything readers need to get the right answer belongs in the text, not in the margin.

### Practice components

The owner approved five practice components on December 24, 2026: Watch (with a table or a loop), Fill in, Move one number, Build and Guess. They share one frame: the task at the top, the activity, then the feedback.

- **One purpose each.** Watch is for readers who cannot see what a line does. Fill in is for readers who do not know what to type. Move one number is for a relationship. Build is for readers who cannot start with an empty page. Guess is for a result that surprises.
- **Limits.** They count as "To try" components, so two on a page at most. Use one Fill in or Build on a page at most.
- **Any tool.** On December 24, 2026 the owner decided that every component is general and belongs to no single tool. All of them work for Python, LaTeX, Markdown, GitHub and AI lessons. Name the tool with `data-tool="LaTeX"` on the component; without it, the wording is neutral. Never write a tool's name into the shared script.
- **Content.** Each component carries its own content, so a page can use the same one twice. New content needs no change to the script. The table below lists what the content can say.
- **Feedback.** It says what happened and why, quotes the message the tool gives, and uses a sign as well as a color. Check every quoted message and number by running the code.
- **Tapping is enough.** Readers can finish every activity without typing.
- **Without JavaScript and in print,** all steps, the answer or a sentence with the result appear instead.

| Component | What the list inside can hold |
|---|---|
| Fill in, any line | For each question: `task`, `hint`, `yes`, optional `prints`, and `blanks`. Each blank has `what`, `answer`, `chips`, and optionally `also` (other right answers), `hint`, and `wrong`: for each typical mistake a heading, an explanation and, if there is one, the message |
| Fill in, choosing rows | `col`, `op`, `val`, `chips`, `edge`. The table and the explanations use Python's rules for quotes and signs |
| Build | `lines` with `code`, `makes`, `needs`, `closes`, `flaw` and `early` (an explanation of its own, and a message). `needs` and `makes` can be lists. `plan`, `start`, `prints` and `yes`. Optional `first`, `done` and `message`, where `{name}` is the missing part |
| Guess | `answer`, `none`, `right`, `cases`, and optionally `close`: how far away still counts as very close |
| Both sliders | `show` and `move`: one entry for each position, used by `data-show` and `data-move`. Optional `bad` |
| Three places | `text` and `on`: one row for each choice, one entry for each place |

### Behavior

- **Notes.** Selecting a term or its note keeps the pair highlighted. Escape releases it. On narrow screens the note opens below its paragraph.
- **Choices.** Options sit in one joined row, on phones too. The sentence below changes with the choice.
- **Folds.** Everything that opens and closes in the text uses the same small triangle.
- **Code.** Mark only the step the text explains. Don't add full syntax coloring. Sample code should fit a 390px screen without sideways scrolling.
- **Tables.** Horizontal lines only. Keep the column that matters visible on a phone. Wide tables scroll inside their own box.
- **Images.** Large images shrink to the text width. Every image needs alternative text, or an empty `alt` if it is decorative.
- **Charts.** Write the values on the chart, beside the bars.
- **Questions.** Every answer gets an explanation. Nothing is scored.
- **Data.** Label simulated data next to the data. Every number must be reproducible.

### Not used

Reading times, completion rates, a key number repeated in the margin, decorative illustrations, gradients, shadows on panels, and decorative animation. Short transitions and smooth scrolling turn off when a reader's system asks for reduced motion.

## 9. Accessibility and resilience

- Everything works with a keyboard, and focus is always visible.
- Text contrast is at least 4.5 to 1. Control borders are at least 3 to 1.
- Main controls are about 44px high on phones.
- Without JavaScript, the text, notes, contents list and both results of a choice remain readable, and buttons that would do nothing are hidden.
- In print, folds open, notes follow the paragraph they explain, both results appear, and navigation is left out.
- In scripts, attach focus events with `addEventListener("focusin", …)`. Assigning `element.onfocusin` doesn't work in Chrome.

## 10. Before you accept a change

- [ ] `python3 build.py` runs without an error.
- [ ] `python3 tests/check.py` passes. It checks every page at eight widths from 320 to 1440px, pastes each component into the starter page, and tries long content, no JavaScript and section numbers.
- [ ] On a desktop, a first-time visitor can find the right tool without scrolling.
- [ ] A visitor with a problem can reach an answer in two clicks.
- [ ] Every code sample runs as the page describes and gives the result shown.
- [ ] You have looked at the page on a phone and in print preview.

The checks above don't replace readers. The kit has not been tried with students yet.

## 11. Moving the kit into econ101.net (history)

The move is finished. This section records what was planned before it and is not a list of open work.

These problems were found in the site at commit `f2a40ba`. Check each one again before you fix it.

1. The $11.64 on the home page should be 26px, but the lesson shell reduces it to 19px.
2. Introductions appear in a slanted regular font, because `font_css()` in `design.py` loads no italic.
3. On phones, course pages have no link to Story, Course or Reference.
4. At 390px, 15 of the 24 code blocks in Python 2.4 need sideways scrolling.
5. The header scrolls away. On a phone the GitHub guide is about 49 screens long, so search is out of reach.
6. Python pages still have green links and buttons.

Two decisions are still open. The recommendation comes first.

- **Color scheme.** Offer light mode only for now and remove the switch on the Markdown and LaTeX pages, or support dark mode in all five courses.
- **Where the kit lives.** Keep it in the main site as `design-system/`, or in a separate repository.
