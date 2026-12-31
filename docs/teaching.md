# How lessons are written

These rules hold for every course and for research pages. A course's own `AGENTS.md` adds what is special to it.

**Who reads.** A social science student or researcher who may never have written code, and a more experienced reader who wants one answer. Serve both: a short answer first, depth below it.

**What a page does**

- Start with a research question or problem, then introduce the tool that solves it. Say why the tool matters.
- Give a small example that works without signing in, and what the reader should see.
- Show a small change to try, and a way to check the result that does not depend on the AI or the code that produced it.
- Make each page useful on its own. Link to what it needs. No single case has to run through every lesson.
- Explain an idea in one place and link to it from the others. Link to official documentation for product details instead of repeating it.

**Working with AI.** AI is part of learning from the start. Show how to ask, what to check and what to keep out of a prompt. The researcher stays responsible for every number and claim.

**Honesty.** Label simulated data and prewritten AI replies. Never invent a source, a result or a test. Keep data sources, credits and licenses. When you change code, compare every number in the text with a fresh run.

**Language.** Plain American English, short sentences, new terms defined when they first appear.

**Limits.** Questions are optional, ungraded and unselected by default. Do not add reading times, invented objectives or generic margin cards. Use only components of the approved template, within the limits in [SPEC.md](../design-system/SPEC.md).

**On main-site pages.** Put `<aside class="x-side">` directly before the paragraph that it belongs to. Interactive pieces are in `src/components`, and their numbers come from `case/expected.json`. Add `data-noindex` to keep a block out of search.
