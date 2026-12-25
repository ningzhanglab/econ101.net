# Econ101 Template Kit 2.14.1

Double-click any of the five HTML files to open it. You don't need to install anything or be online.

| File | Use |
|---|---|
| `Econ101-Library.html` | **Component library.** Every component has a Copy HTML button |
| `Econ101-Starter.html` | Blank lesson page. Start here to write a new page |
| `Econ101-Lesson.html` | A finished beginner lesson |
| `Econ101-Lesson-Numbered.html` | A finished lesson with 4.1.x section numbers |
| `Econ101-Home.html` | A finished home page |

The full design specification is in `SPEC.md`.

## Make a new lesson

1. Copy `src/starter.html` and rename it, for example `src/my-lesson.html`.
2. Replace the text in square brackets. When you need a component, select Copy HTML in the library and paste it inside a `<section>`.
3. Add a line for the page to `PAGES` in `build.py`, then run `python3 build.py`.
4. Optional: run `python3 tests/check.py` to check the kit's own pages and components in a browser. To check your new page for sideways scrolling, add its name to the list of pages in that file. The check needs Playwright, and the file's first line says how to install it.

You can also paste components straight into `Econ101-Starter.html` and save it. The page works the same way, but it won't pick up later style changes.

## Choose components

- Use at most two components from "To try" on a page. Use at most one Side path, one Warning, one Definition and one What to remember.
- Use at most one margin item in a section. Put anything readers need to get the right answer in the text.
- Every component works for every tool: Python, LaTeX, Markdown, GitHub and AI. Put `data-tool="LaTeX"`, for example, on a practice component, and it names the tool in its feedback.
- For a lesson that teaches code, start with the practice components at the end of “To try”: Watch the code run, Fill in and check, Fill in any line, Move one number, Build a program, and Guess, then look. `SPEC.md` says which one suits which problem.
- Components marked Optional are there when you need them. A regular lesson usually doesn't.

## Numbered pages (4.1.x)

Lessons in all five courses are numbered, and the build adds the numbers. For a page of your own outside the courses, copy `src/numbered.html` and change `--no:'4.1.'` near the top to the number of your lesson.

| Level | Example | Where it goes |
|---|---|---|
| Part | Regression | Contents list, without a number. Only the current part is expanded |
| Lesson | 4.1 | Its own page, in the title |
| Section | 4.1.1 | A `<section>` with an `<h2>`. **The number is generated**, so don't type it |
| Smaller heading | none | An `<h3>`, left out of the contents list |

- Stop at three levels. If you need 4.1.1.1, split the lesson in two.
- To refer to a section in the text, write `{{no:section-id}}`. The build fills in the number, so it stays right when you add or remove sections.
- Section numbers can change, but links use the section's `id`, so old links still work.

## Plain text, tables and images

Lists, quotations, smaller headings and keys (`<kbd>`) are standard HTML and need no class names. Wide tables get their own scroll box, and large images shrink to the text width. Give every image `alt` text.

## When you paste

- These components can appear only once on a page: Two versions, and Two choices and a number.
- If a page has several sliders or previews, give each one its own `id` and use it in the label. If it has Three places twice, give each set of options its own `name`.
- A page can have several numbered notes, but each pair needs its own `data-key`.
- If a page has several sets of options (A question of judgment, Choose your setup, Two approaches), give each set its own `name`. If it has several code samples, give each its own `id` and point `data-copy` to it.
- To use your own content, edit the list inside the component. No component needs a change in `src/components.js`. `SPEC.md` says what each list can hold.

## Logo

The header logo and the browser tab icon come from `logo/`. Replace `econ101-logo.svg` or `favicon.svg` and run `build.py` to change them on every page. The folder also has white and black versions and app icons.

## Change the style

Colors, main type sizes, column widths and spacing are in `src/tokens.css`. Change a value there and run `build.py` again, and all five pages update. The background of panels and code is `--soft`, which is neutral gray by default. Don't edit the generated HTML files.

All sample data is simulated. Font licenses are in `fonts/`.
