# Filling the approved reading pages

Run the integrated build from the repository root. assemble.py prepares the page catalog and index, runs design-system/build.py and passes the catalog to fill.mjs. The importer fills the original compiled pages. assemble.py puts the homepage text into the compiled Home page. Legacy reader.js and build.py also remain available for existing standalone snapshots.

Use an existing library component for a matching exercise. Supply its content, stable IDs and links. Keep activity scripts limited to the body. Preserve student input, readouts and keyboard operation. Never add course styles, a second page header or a footer. When updating a pinned exercise, check that its script still works independently of the old site navigation.

Run python3 smoke.py after npm run build. It compares the embedded styles and scripts with the compiled templates and exercises representative lessons in Chromium.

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
