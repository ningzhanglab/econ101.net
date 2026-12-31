# Filling the approved reading pages

Run the integrated build from the repository root. assemble.py prepares the page catalog and index, runs design-system/build.py and passes the catalog to fill.mjs. The importer fills the original compiled pages. assemble.py puts the homepage text into the compiled Home page. The older reader.js, shell.css, native.css and template.html feed build.py, which also makes the textbook.js snapshots of the Python and Markdown courses.

Use an existing library component for a matching exercise. Supply its content, stable IDs and links. Keep activity scripts limited to the body. Preserve student input, readouts and keyboard operation. Never add course styles, a second page header or a footer. When updating a pinned exercise, check that its script still works independently of the old site navigation.

Run python3 smoke.py after npm run build. It compares the embedded styles and scripts with the compiled templates and exercises representative lessons in Chromium.

## Reader snapshots

Two courses commit a generated `textbook.js`. After adding, renaming or retitling pages, build the course and make its snapshot again from the repository root:

    npm run build -- --course markdown
    python lesson/build.py markdown .courses/markdown courses/markdown/website/assets/javascripts/textbook.js
    python lesson/build.py python .courses/python courses/python/scripts/textbook.js
