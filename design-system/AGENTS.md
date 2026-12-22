# Instructions for AI agents working on this kit

- Read `SPEC.md` and `README.md` first. If you change the design, update `SPEC.md` in the same change.
- Edit only `src/`, then run `python3 build.py` and `python3 tests/check.py`. Don't edit the generated HTML files.
- Write page text in plain, natural American English.
- Blue means readers can select something or shows where they are. Rust means something is wrong. Green means it has been corrected. The one exception is a file comparison, which uses GitHub's red and green.
- Put a new component in the matching section of `src/library.html`, in the same form as the other `.comp` blocks, and add it to the contents list on that page. Put its script in `src/components.js`, in a block that runs only when the component is on the page.
- A new component must work when pasted into the starter page on its own. Nothing may be lost on a phone, with a keyboard, in print or without JavaScript.
- Label simulated data, and make sure every number can be reproduced.
