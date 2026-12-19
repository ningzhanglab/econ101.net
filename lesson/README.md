# Reading layout

The build uses the supplied template's CSS and toolbar, then builds course navigation from actual HTML titles. The example lesson, placeholder numbers and demo economics exercise are excluded. The hub regenerates its title index from the pinned course builds. Full-text search remains available at /search/. The reader's search field filters titles and sections.

- Edit the shared behavior in reader.js. It is compiled with the five tokens in build.py.
- Edit shell.css for the isolated layout and native.css for the existing editors and lesson text.
- All original article nodes stay in light DOM so original listeners, formulas, exercises, copy controls and links can keep working. Without JavaScript, the original course remains readable.
- Check 320, 390, 1150 and 1440 px, print and keyboard navigation. Run python smoke.py after npm run build.
- The header estimates reading time at 200 words per minute. The progress line measures scrolling. No accounts, invented completion scores or remote tracking.

## Refresh standalone editions

Each course carries a local JS snapshot. When changing this shared layout or adding routes, generate a new snapshot against that course's own built output. Example from the main project root:

    python lesson/build.py markdown .courses/markdown /tmp/textbook.js

Copy the result into the matching checkout and use its normal build. No remote script lookup is required at runtime.

| Course | Target |
| --- | --- |
| Markdown | website/assets/javascripts/textbook.js |
| LaTeX | docs/assets/textbook.js |
| Python | scripts/textbook.js |
| GitHub | tools/textbook.js, then run node tools/build-guide.cjs and commit all three HTML outputs |
| AI | In website/assets/site.js replace only the block beginning with the Econ101 reading shell comment. Run python website/build.py and commit the generated site assets. |

For a GitHub checkout, use its repository root as the site. For AI use site/. Keep the existing course IDs and page paths when possible. Refresh courses.json after upstream changes are merged. A single data-textbook marker prevents the standalone and integrated editions from mounting twice.
