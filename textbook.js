// Econ101 reading shell. Course builds embed a local copy, including the outline.
(() => {
  const catalog = {"ai": [["index.html", "AI as Your Research Assistant", "Overview"], ["00_Start_Here/index.html", "Learning path", "Quick Start"], ["00_Start_Here/What_An_AI_RA_Can_Do.html", "What is AI?", "Quick Start"], ["00_Start_Here/First_Conversation.html", "How do I start?", "Quick Start"], ["01_Setup_Guides/Privacy_And_Data.html", "What may I share?", "Beginner"], ["00_Start_Here/Check_One_Answer.html", "Ask and check", "Beginner"], ["01_Setup_Guides/Choose_Your_Tools.html", "Which model?", "Beginner"], ["01_Setup_Guides/Usage_Limits.html", "The five-hour limit", "Beginner"], ["01_Setup_Guides/Set_Up_A_Chat_Project.html", "Projects", "Beginner"], ["01_Setup_Guides/Drive_And_Dropbox.html", "Drive and Dropbox", "Beginner"], ["01_Setup_Guides/Web_Desktop_Or_Phone.html", "Web, desktop or phone?", "Beginner"], ["01_Setup_Guides/AI_With_GitHub.html", "AI with GitHub", "Intermediate"], ["01_Setup_Guides/Set_Up_A_Coding_Agent.html", "Let AI change files", "Intermediate"], ["01_Setup_Guides/Stop_Repeating_Yourself.html", "Stop repeating myself", "Intermediate"], ["02_RA_Workflows/01_Literature_Review.html", "Read and find papers", "Intermediate"], ["02_RA_Workflows/05_Writing_And_LaTeX.html", "Edit my text", "Intermediate"], ["02_RA_Workflows/02_Data_Cleaning.html", "Data and code", "Intermediate"], ["walkthroughs/disclosure.html", "Say that I used AI", "Intermediate"], ["walkthroughs/checking.html", "Check in detail", "Advanced"], ["walkthroughs/research-ideas.html", "Ideas and design", "Advanced"], ["walkthroughs/qualitative.html", "Interviews and surveys", "Advanced"], ["02_RA_Workflows/08_Screening_And_Batch_Checks.html", "Screen many items", "Advanced"], ["walkthroughs/replication.html", "Replicate a table", "Advanced"], ["walkthroughs/teaching.html", "Teaching", "Advanced"], ["walkthroughs/build-a-skill.html", "How do I turn a repeated task into a Skill?", "Advanced"], ["03_Templates/Examples.html", "Examples", "Examples"], ["walkthroughs/worked-example.html", "Mia's week", "Examples"], ["walkthroughs/troubleshooting.html", "What went wrong?", "Reference"], ["03_Templates/Reference.html", "ChatGPT and Claude", "Reference"], ["03_Templates/Cheat_Sheet.html", "Cheat sheet", "Reference"], ["00_Start_Here/Glossary.html", "Words explained", "Reference"], ["03_Templates/index.html", "Templates", "Reference"], ["03_Templates/Prompt_Library.html", "Prompt library", "Reference"], ["03_Templates/Task_Brief.html", "Task brief", "Reference"], ["03_Templates/RA_Project_Instructions.html", "Project instructions", "Reference"], ["03_Templates/AGENTS_Template.html", "AGENTS.md template", "Reference"], ["03_Templates/Verification_Checklist.html", "Checklist", "Reference"], ["03_Templates/AI_Use_Log.html", "AI use log", "Reference"], ["walkthroughs/sources.html", "Sources and dates", "Reference"]], "github": [["index.html", "GitHub for Research", "Overview"], ["lessons/01-what-is-github.html", "Why use GitHub?", "Quick Start"], ["lessons/read-a-project.html", "Read someone else’s project", "Quick Start"], ["lessons/02-get-set-up.html", "Create an account", "Quick Start"], ["lessons/install-github-desktop.html", "Install GitHub Desktop", "Quick Start"], ["lessons/03-your-first-project.html", "Save your first version", "Quick Start"], ["course.html", "Practice simulator", "Quick Start"], ["lessons/04-save-and-sync.html", "Your daily routine", "Beginner"], ["lessons/bring-in-your-paper.html", "Bring in your paper", "Beginner"], ["lessons/two-computers.html", "Work on two computers", "Beginner"], ["lessons/where-is-my-change.html", "Where did my change go?", "Beginner"], ["lessons/old-version.html", "Get an old version back", "Beginner"], ["lessons/08-fix-mistakes.html", "Undo a mistake", "Beginner"], ["lessons/break-and-rescue.html", "Break it, then rescue it", "Beginner"], ["lessons/invite-a-coauthor.html", "Invite a coauthor", "Intermediate"], ["lessons/06-work-with-other-people.html", "Write with a coauthor", "Intermediate"], ["lessons/09-resolve-a-conflict.html", "Resolve a conflict", "Intermediate"], ["lessons/05-branches-and-pull-requests.html", "Try an idea on a branch", "Intermediate"], ["lessons/open-a-pull-request.html", "Open a pull request", "Intermediate"], ["lessons/check-a-pull-request.html", "Check a pull request", "Intermediate"], ["lessons/11-trace-and-share.html", "Mark what you submitted", "Advanced"], ["lessons/share-replication-files.html", "Share replication files", "Advanced"], ["lessons/10-keep-things-out.html", "Keep data off GitHub", "Advanced"], ["lessons/academic-home-page.html", "Make a home page", "Advanced"], ["lessons/more-uses.html", "What else GitHub can do", "Advanced"], ["lessons/ai-in-your-folder.html", "Use an AI in your folder", "Work with AI"], ["lessons/07-work-with-ai.html", "Check what an AI changed", "Work with AI"], ["lessons/ai-on-github.html", "Use an AI on GitHub", "Work with AI"], ["lessons/ai-in-github-desktop.html", "Copilot in GitHub Desktop", "Work with AI"], ["lessons/ai-prompts.html", "Write a request for an AI", "Work with AI"], ["lessons/review-a-skill.html", "Review a change to a research Skill", "Work with AI"], ["examples.html", "One paper, start to finish", "Examples"], ["lessons/cheat-sheet.html", "Cheat sheet (PDF)", "Reference"], ["lessons/i-want-to.html", "I want to…", "Reference"], ["help.html", "Something is wrong", "Reference"], ["topics.html", "What does this mean?", "Reference"], ["lessons/private-upload.html", "I uploaded something private", "Reference"], ["lessons/overleaf.html", "Work with Overleaf", "Reference"]], "markdown": [["index.html", "Markdown for Research Notes", "Overview"], ["learn/start/index.html", "Do I need to install Markdown?", "Quick Start"], ["learn/read-the-marks/index.html", "What do these marks mean?", "Quick Start"], ["learn/fix-the-page/index.html", "Why does my page look wrong?", "Quick Start"], ["learn/index.html", "What should I learn next?", "Quick Start"], ["learn/reading-notes/index.html", "How do I write a reading note I can trust later?", "Beginner"], ["learn/lists/index.html", "How do I write a list or a set of steps?", "Beginner"], ["learn/links-and-images/index.html", "How do I link to a file or show a picture?", "Beginner"], ["learn/code-and-tables/index.html", "How do I make a small table or show code?", "Beginner"], ["learn/finish-a-readme/index.html", "How do I write a README that others can follow?", "Beginner"], ["learn/other-programs/index.html", "Why does my note look different in another program?", "Intermediate"], ["learn/notebooks/index.html", "How do I write text in Jupyter or Colab?", "Intermediate"], ["learn/word-and-pdf/index.html", "How do I turn my note into Word or PDF?", "Advanced"], ["learn/ai-text/index.html", "What do I do with the Markdown AI gives me?", "Work with AI"], ["learn/ai-changes/index.html", "Did AI change what I wrote?", "Work with AI"], ["learn/ai-request/index.html", "How do I write a request AI can follow?", "Work with AI"], ["examples/index.html", "Examples", "Examples"], ["start-here/exercises/index.html", "Practice exercises", "Examples"], ["start-here/practice/index.html", "Practice editor", "Examples"], ["templates/index.html", "Templates", "Examples"], ["examples/research-log/index.html", "Research log example", "Examples"], ["examples/reading-card/index.html", "Reading card", "Examples"], ["examples/project-readme/index.html", "Project README example", "Examples"], ["examples/data-dictionary/index.html", "Data dictionary example", "Examples"], ["examples/analysis-plan/index.html", "Analysis plan", "Examples"], ["examples/interview-record/index.html", "Interview record", "Examples"], ["examples/ai-instructions/index.html", "AI project instructions", "Examples"], ["reference/quick-card/index.html", "Cheat sheet (PDF)", "Reference"], ["reference/index.html", "How do I write…?", "Reference"], ["start-here/troubleshooting/index.html", "Why doesn’t mine look right?", "Reference"], ["start-here/glossary/index.html", "Glossary", "Reference"], ["topics/index.html", "Topics", "Reference"], ["topics/headings/index.html", "Headings", "Reference"], ["topics/paragraphs-and-line-breaks/index.html", "Paragraphs and line breaks", "Reference"], ["topics/emphasis/index.html", "Bold, italic and strikethrough", "Reference"], ["topics/lists/index.html", "Lists and task boxes", "Reference"], ["topics/links/index.html", "Links", "Reference"], ["topics/paths-and-images/index.html", "Images and relative paths", "Reference"], ["topics/code/index.html", "Inline code and code blocks", "Reference"], ["topics/tables/index.html", "Tables", "Reference"], ["topics/escaping/index.html", "Symbols, quotes and dividers", "Reference"], ["topics/math/index.html", "Math", "Reference"], ["topics/academic-extensions/index.html", "Footnotes, front matter, citations", "Reference"], ["topics/html-comments/index.html", "HTML, comments and collapsible sections", "Reference"], ["topics/diagrams/index.html", "Diagrams with Mermaid", "Reference"], ["topics/flavors/index.html", "Renderers and flavors", "Reference"], ["reference/renderers/index.html", "Renderer comparison", "Reference"], ["handbooks/setup-and-editors/index.html", "Setup and editors", "Reference"], ["learn/data-dictionary/index.html", "What does each column mean?", "Reference"], ["learn/research-folder/index.html", "Notes across several files", "Reference"], ["resources/index.html", "All resources", "Reference"], ["cheat-sheets/advanced/index.html", "Advanced cheat sheet (older version)", "Reference"], ["cheat-sheets/simple/index.html", "Simple cheat sheet (older version)", "Reference"], ["deep/index.html", "Handbook in six modules (older version)", "Reference"], ["handbooks/beginner-handbook/index.html", "Complete handbook (older version)", "Reference"], ["learn/headings/index.html", "Why is my title showing a #?", "Reference"], ["start-here/first-note/index.html", "Your first note", "Reference"], ["start-here/instructions/index.html", "Check an AI edit", "Reference"], ["start-here/organize/index.html", "Organize your notes", "Reference"], ["start-here/save/index.html", "Save and reopen your note", "Reference"]], "python": [["index.html", "Reading Python for Research", "Overview"], ["lessons/index.html", "Learn", "Quick Start"], ["lessons/00-start/01-get-python-running.html", "0.1 Get Python running", "Quick Start"], ["lessons/01-basics/01-first-code.html", "1.1 What happens when I change one number?", "Beginner"], ["lessons/01-basics/02-read-a-line.html", "1.2 Which parts of a line can I change?", "Beginner"], ["lessons/01-basics/03-read-a-table.html", "1.3 Who is in this survey?", "Beginner"], ["lessons/01-basics/04-missing-values.html", "1.4 Why is the average wage so low?", "Beginner"], ["lessons/01-basics/05-groups-and-charts.html", "1.5 Do people with more education earn more?", "Beginner"], ["lessons/01-basics/06-loops-and-functions.html", "1.6 How do I avoid writing the same code three times?", "Beginner"], ["lessons/01-basics/07-errors-and-checks.html", "1.7 My code runs. Is it right?", "Beginner"], ["lessons/01-basics/08-basic-skills-check.html", "1.8 Can you work with a table you have not seen? · Basic skills check", "Beginner"], ["lessons/02-research/01-combine-tables.html", "2.1 Why did my table get longer?", "Intermediate"], ["lessons/02-research/02-table-1.html", "2.2 What belongs in Table 1?", "Intermediate"], ["lessons/02-research/03-regression.html", "2.3 How much more do people earn with one more year of education?", "Intermediate"], ["lessons/02-research/04-simulate.html", "2.4 Is 1.87 the true effect?", "Intermediate"], ["lessons/02-research/05-standard-errors.html", "2.5 Do 12 rows for one country count as 12 pieces of evidence?", "Intermediate"], ["lessons/02-research/06-fixed-effects.html", "2.6 How do I compare a country only with itself?", "Intermediate"], ["lessons/02-research/07-tables-and-replication.html", "2.7 Can someone else make my table again?", "Intermediate"], ["lessons/03-models/01-arrays.html", "3.1 How does a computer calculate many rows at once?", "Advanced"], ["lessons/03-models/02-equilibrium.html", "3.2 Which price makes supply equal demand?", "Advanced"], ["lessons/03-models/03-two-periods.html", "3.3 How much should I spend today?", "Advanced"], ["lessons/03-models/04-iterate.html", "3.4 When can I stop calculating?", "Advanced"], ["lessons/04-dynamic/01-cake.html", "3.5 How much of the cake should I eat today?", "Advanced"], ["lessons/04-dynamic/02-saving.html", "3.6 What if there is no last day?", "Advanced"], ["lessons/04-dynamic/03-risk.html", "3.7 Why do people save when their job is not safe?", "Advanced"], ["lessons/04-dynamic/04-wealth.html", "3.8 Why do equal households end up with unequal savings?", "Advanced"], ["work-with-ai/01-ask-for-code.html", "4.1 How do I ask AI for Python code?", "Work with AI"], ["work-with-ai/02-let-ai-run-python.html", "4.2 How do I let AI run Python for me?", "Work with AI"], ["work-with-ai/03-trust-the-result.html", "4.3 Can I trust the result?", "Work with AI"], ["work-with-ai/04-test-before-code.html", "4.4 What should I test before AI writes the code?", "Work with AI"], ["projects/index.html", "Examples", "Examples"], ["projects/01-fertility-income/01-starter.html", "Fertility and income in 2019 · Starter", "Examples"], ["projects/01-fertility-income/02-solution.html", "Fertility and income in 2019 · Complete solution", "Examples"], ["projects/02-internet-urban/01-starter.html", "Internet use and urbanization in 2019 · Starter", "Examples"], ["projects/02-internet-urban/02-solution.html", "Internet use and urbanization in 2019 · Complete solution", "Examples"], ["reference/cheat-sheet.html", "Cheat sheet (PDF)", "Reference"], ["reference/index.html", "Reference", "Reference"], ["reference/patterns.html", "How do I write it? · Pattern reference", "Reference"], ["reference/common-problems.html", "What does this message mean? · Common problems", "Reference"], ["topics/installation-errors.html", "Python will not install or start · Installation errors", "Reference"], ["reference/regression.html", "How do I write this regression? · Regression reference", "Reference"], ["reference/algorithms.html", "How do I solve this model? · Method reference", "Reference"], ["topics/index.html", "Topics", "Reference"], ["topics/read-my-data.html", "How do I read my own data?", "Reference"], ["topics/missing-values.html", "Why did the average become negative? · Missing-value codes", "Reference"], ["topics/duplicate-keys.html", "Why did my merge add rows? · Duplicate keys", "Reference"], ["topics/data-checks.html", "Stop the run when data break a rule · Validation checks", "Reference"], ["lessons/02-data/08-dates-time-series.html", "Dates and time series basics", "Reference"], ["lessons/03-viz/04-saving-figures.html", "Saving figures for a paper or slides", "Reference"], ["lessons/03-viz/03-groups-small-multiples.html", "Comparing groups and small multiples", "Reference"], ["lessons/05-workflow/02-folders-paths-scripts.html", "Folders, paths, notebooks and scripts", "Reference"], ["lessons/05-workflow/03-public-data.html", "Getting public data by code", "Reference"], ["topics/which-standard-error.html", "Which standard error should I use?", "Reference"], ["topics/variable-disappears.html", "Why did my variable disappear when I added fixed effects?", "Reference"], ["topics/paper-tables.html", "How do I put regression results in a paper table?", "Reference"], ["topics/stata-differences.html", "Why is my result different from Stata?", "Reference"], ["topics/not-converging.html", "Why does my calculation never settle?", "Reference"], ["topics/residual-vs-step.html", "The solver stopped. How close am I to the solution?", "Reference"], ["topics/grid-points.html", "How many grid points do I need?", "Reference"], ["lessons/01-basics/06-importing-libraries.html", "Importing libraries", "Reference"], ["reference/python-basics.html", "Python syntax reference", "Reference"], ["reference/pandas.html", "pandas quick reference", "Reference"], ["topics/arguments-scope.html", "Why does my function not see that variable? · Arguments and scope", "Reference"], ["topics/comprehensions-strings.html", "Build lists and text in one line · Comprehensions and f-strings", "Reference"], ["topics/loops-while.html", "Repeat until a condition changes · while loops", "Reference"], ["topics/exceptions.html", "Handle an error without hiding it · try and except", "Reference"], ["topics/modules.html", "Reuse your own code from a file · Modules", "Reference"], ["reference/stata-python.html", "Stata → Python", "Reference"], ["reference/r-python.html", "R → Python", "Reference"], ["reference/glossary.html", "Glossary", "Reference"], ["about.html", "About this course", "Reference"]], "latex": [["index.html", "How do I write a paper in LaTeX?", "Overview"], ["first-document/index.html", "How do I make my first page?", "Quick Start"], ["lessons/read-a-file/index.html", "How do I read a .tex file?", "Beginner"], ["lessons/read-a-command/index.html", "How do I read one command?", "Beginner"], ["lessons/begin-and-end/index.html", "How do \\begin and \\end pair up?", "Beginner"], ["learn/first-error/index.html", "How do I find the cause of an error?", "Beginner"], ["write-a-paragraph/index.html", "How do I write text and special symbols?", "Beginner"], ["lessons/titles-and-sections/index.html", "How do I write titles, sections and a table of contents?", "Beginner"], ["lessons/lists-quotes-code/index.html", "How do I write lists, quotations and code?", "Beginner"], ["read-an-equation/index.html", "How do I write a formula?", "Beginner"], ["learn/align-equations/index.html", "How do I write derivations, cases and matrices?", "Beginner"], ["read-a-table/index.html", "How do I make a table?", "Beginner"], ["insert-a-figure/index.html", "How do I insert a figure?", "Beginner"], ["learn/cross-references/index.html", "How do I make numbers update themselves?", "Beginner"], ["cite-a-paper/index.html", "How do I cite a paper?", "Beginner"], ["lessons/find-the-answer/index.html", "How do I find the answer myself?", "Beginner"], ["learn/packages/index.html", "What are all those lines at the top?", "Intermediate"], ["learn/side-by-side-figures/index.html", "How do I arrange several figures?", "Intermediate"], ["lessons/regression-table/index.html", "How do I make a good regression table?", "Intermediate"], ["learn/tables-from-software/index.html", "Can my tables update themselves?", "Intermediate"], ["learn/bibliography/index.html", "How do I tidy my references?", "Intermediate"], ["learn/long-content/index.html", "What if it does not fit?", "Intermediate"], ["learn/macros/index.html", "How do I make my own commands?", "Intermediate"], ["learn/split-files/index.html", "How do I take over someone else’s paper?", "Intermediate"], ["lessons/propositions-and-proofs/index.html", "How do I write hypotheses, propositions and proofs?", "Advanced"], ["learn/beamer/index.html", "How do I make slides?", "Advanced"], ["lessons/number-an-appendix/index.html", "How do I number an appendix?", "Advanced"], ["learn/journal-formats/index.html", "How do I change to a journal’s format?", "Advanced"], ["lessons/answer-reviewers/index.html", "How do I answer the reviewers?", "Advanced"], ["lessons/draw-diagrams/index.html", "How do I draw causal graphs, timelines and game trees?", "Advanced"], ["lessons/organize-a-thesis/index.html", "How do I organize a thesis?", "Advanced"], ["lessons/write-together/index.html", "How do we write together?", "Advanced"], ["project/index.html", "Project: write a complete paper", "Examples"], ["project/set-up/index.html", "Step 1. Set up the paper", "Examples"], ["project/introduction/index.html", "Step 2. Write the introduction", "Examples"], ["project/data/index.html", "Step 3. Describe the data", "Examples"], ["project/method/index.html", "Step 4. Explain the method", "Examples"], ["project/results/index.html", "Step 5. Show the results", "Examples"], ["project/finish/index.html", "Step 6. Finish", "Examples"], ["practice/homework/index.html", "Practice: write a homework answer", "Examples"], ["practice/read-a-paper/index.html", "Practice: work with a paper you have never seen", "Examples"], ["templates/index.html", "Templates", "Templates"], ["cheatsheet/print/index.html", "Cheat sheet (PDF)", "Reference"], ["cheatsheet/index.html", "I want to ...", "Reference"], ["learn/troubleshooting/index.html", "Something went wrong", "Reference"], ["reference/what-does-this-mean/index.html", "What does this line mean?", "Reference"], ["reference/symbols/index.html", "Math symbols", "Reference"], ["setup/index.html", "Installation problems", "Reference"], ["reference/from-word/index.html", "Move from Word to LaTeX", "Reference"], ["reference/chinese/index.html", "Write in Chinese", "Reference"], ["review-your-paper/index.html", "Check what AI writes", "Reference"], ["reference/glossary/index.html", "Words you will meet", "Reference"], ["learn/index.html", "The handbook", "Reference"], ["learn/part-01/index.html", "Part 1. Start Here: How LaTeX Works", "Reference"], ["learn/part-02/index.html", "Part 2. Text, Punctuation, and Document Structure", "Reference"], ["learn/part-03/index.html", "Part 3. Math from Zero: Syntax You Will Reuse", "Reference"], ["learn/part-04/index.html", "Part 4. Equations in an Academic Paper", "Reference"], ["learn/part-05/index.html", "Part 5. Small Commands and Layout Tricks You Will Use Constantly", "Reference"], ["learn/part-06/index.html", "Part 6. Gap Check: More Small Commands Beginners Commonly Miss", "Reference"], ["learn/part-07/index.html", "Part 7. Showing Code and Referencing Things in Your Paper", "Reference"], ["learn/part-08/index.html", "Part 8. Tables: From First Table to Paper-Ready Table", "Reference"], ["learn/part-09/index.html", "Part 9. Figures and Graphics", "Reference"], ["learn/part-10/index.html", "Part 10. Cross-References, Footnotes, Links, and Citations", "Reference"], ["learn/part-11/index.html", "Part 11. Research Paper-Writing Patterns You Will Actually Reuse", "Reference"], ["learn/part-12/index.html", "Part 12. Appendices, Project Organization, and Reuse", "Reference"], ["learn/part-13/index.html", "Part 13. Common Mistakes and Debugging", "Reference"], ["learn/part-14/index.html", "Part 14. Complete Beginner Templates", "Reference"], ["learn/part-15/index.html", "Part 15. Quick Reference for Daily Use", "Reference"], ["about/faq/index.html", "FAQ", "Reference"], ["about/contributing/index.html", "Contributing", "Reference"], ["about/changelog/index.html", "Changelog", "Reference"], ["about/license/index.html", "License", "Reference"]], "hub": [["index.html", "Research tools for the social sciences"], ["start/index.html", "Check your first AI result"], ["guides/index.html", "Tools"], ["research/index.html", "Research with AI", "Overview"], ["research/handbook/index.html", "Research workflow with AI", "Workflow"], ["research/handbook/start/index.html", "Start a research project with AI", "Workflow"], ["research/handbook/decisions/index.html", "When should an AI agent stop and ask?", "Workflow"], ["research/handbook/verify/index.html", "What have I actually verified?", "Workflow"], ["research/handbook/handoff/index.html", "Can a coauthor rebuild my result?", "Workflow"], ["research/handbook/context/index.html", "What does my assistant actually know?", "Workflow"], ["research/handbook/agent-project/index.html", "How do I delegate one change to a coding agent?", "Workflow"], ["research/handbook/research-design/index.html", "Which research decisions should I make before looking at results?", "Workflow"], ["research/handbook/numerical-checks/index.html", "How accurate does this calculation need to be?", "Workflow"], ["course/index.html", "Practice on a whole report"], ["course/check/index.html", "Check a finished piece of work"], ["course/units/define-the-question/index.html", "Which average is this?"], ["course/units/restore-the-rules/index.html", "What did the tidy version lose?"], ["course/units/find-the-change/index.html", "Which difference matters?"], ["course/units/who-disappeared/index.html", "Who disappeared from your sample?"], ["course/units/fix-the-claim/index.html", "Does education raise wages here?"], ["course/analyze/index.html", "Run your own analysis"], ["course/units/plan-before-results/index.html", "Write the plan before you look"], ["course/units/write-the-dictionary/index.html", "Write the rules down"], ["course/units/peer-review/index.html", "Review someone’s changes"], ["course/units/check-the-analysis/index.html", "Check the merge, the missing values and the model"], ["course/units/report-with-limits/index.html", "Put the evidence next to the claim"], ["course/own/index.html", "Your own research"], ["course/units/scope-your-question/index.html", "What will you leave out?"], ["course/units/record-decisions/index.html", "Keep a decision record"], ["course/units/keep-versions/index.html", "Keep the versions that matter"], ["course/units/rebuild-the-result/index.html", "Rebuild the main result from the start"], ["course/units/submit-and-defend/index.html", "Submit, answer questions, exchange"], ["course/teach/index.html", "For teachers"], ["research/recipes/index.html", "Research recipes", "Recipes"], ["research/recipes/start-a-project/index.html", "Turn meeting notes into a one-page project", "Recipes"], ["research/recipes/inspect-a-package/index.html", "Inspect a replication package before running it", "Recipes"], ["research/recipes/build-a-skill/index.html", "Turn a repeated table check into a Skill", "Recipes"], ["research/recipes/review-a-skill/index.html", "Review a change to a research Skill", "Recipes"], ["research/recipes/test-before-code/index.html", "Write a test before AI writes the code", "Recipes"], ["research/recipes/audit-a-table/index.html", "Check a sentence against a results table", "Recipes"], ["research/recipes/reconcile-results/index.html", "Why does my result differ from the paper?", "Recipes"], ["research/recipes/rebuild-a-published-result/index.html", "Can I reproduce a published employment estimate?", "Recipes"], ["research/recipes/read-a-paper/index.html", "How do I read a paper with AI?", "Recipes"], ["research/recipes/verify-a-citation/index.html", "Does this citation support my sentence?", "Recipes"], ["research/recipes/compare-designs/index.html", "Which research design fits the question?", "Recipes"], ["research/recipes/read-a-codebase/index.html", "How do I understand unfamiliar research code?", "Recipes"], ["research/recipes/notebook-to-project/index.html", "How do I turn a notebook into a reproducible project?", "Recipes"], ["research/recipes/changed-regression/index.html", "Why did my regression coefficient change?", "Recipes"], ["research/recipes/test-a-function/index.html", "How do I test a function written by AI?", "Recipes"], ["research/recipes/refresh-tables/index.html", "How do I update tables when the data change?", "Recipes"], ["research/recipes/package-a-study/index.html", "Could someone rerun my journal submission?", "Recipes"], ["research/recipes/respond-to-review/index.html", "How do I answer a referee with AI?", "Recipes"], ["research/templates/index.html", "Research templates", "Templates"], ["research/skills/index.html", "Research Skills", "Skills"], ["research/skills/review-a-release/index.html", "Should we release this research Skill?", "Skills"], ["examples/index.html", "Examples"], ["examples/income-life/index.html", "Do people live longer in richer countries?"], ["conversation/index.html", "Your first conversation with AI"], ["read/index.html", "Read a line of Python"], ["reference/index.html", "Quick reference"], ["workflows/index.html", "Research workflows"], ["glossary/index.html", "Glossary"], ["search/index.html", "Search the textbook"], ["about/index.html", "About Econ101"]]},
    edition = "hub",
    local = [];
  // Ranking shared by the top bar and the search page. Records:
// {u url, t page title, h section, tool, kind, x text, a aliases[], l literals[], c curated}
function econSearch(index, raw, filter = {}) {
  const norm = (s) => String(s || "").toLowerCase().replace(/−/g, "-").replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
  const q = norm(raw);
  if (!q) return [];
  const stop = new Set(["a", "an", "the", "my", "is", "i", "to", "in", "of"]);
  const all = q.split(" ");
  const words = all.filter((w) => !stop.has(w));
  const tokens = words.length ? words : all;
  const scored = [];
  for (const r of index) {
    if (filter.tool && r.tool !== filter.tool) continue;
    if (filter.kind && r.kind !== filter.kind) continue;
    const head = norm(r.t + " " + (r.h || ""));
    const aliases = (r.a || []).map(norm);
    const literals = (r.l || []).map(norm);
    const names = head + " " + aliases.join(" ") + " " + literals.join(" ");
    const body = norm(r.x);
    let score = 0;
    if (literals.includes(q) || aliases.includes(q)) score = 1000;
    else if (q.length > 2 && (aliases.some((x) => x.includes(q)) || literals.some((x) => x.includes(q)))) score = 700;
    else if (q.length > 1 && head.includes(q)) score = 500;
    else if (tokens.every((w) => w.length > 1 && names.includes(w))) score = 300;
    else if (q.length > 1 && body.includes(q)) score = 200;
    else if (tokens.every((w) => w.length > 1 && (body.includes(w) || names.includes(w)))) score = 80;
    if (!score) continue;
    if (r.c) score += 50;
    if (r.kind === "error") score += 20;
    if (r.h && norm(r.h).includes(q)) score += 40;
    scored.push([score, r]);
  }
  scored.sort((a, b) => b[0] - a[0] || a[1].u.length - b[1].u.length);
  const seen = new Map();
  const out = [];
  for (const [, r] of scored) {
    const page = r.u.split("#")[0];
    if (out.some((x) => x.u === r.u) || (seen.get(page) || 0) >= 2) continue;
    seen.set(page, (seen.get(page) || 0) + 1);
    out.push(r);
  }
  return out;
}

  const source = document.currentScript?.src;
  function mount() {
    if (
      document.querySelector("econ-reader") ||
      (edition !== "hub" && document.querySelector("script[data-textbook]"))
    )
      return;
    const all = (s, r = document) => Array.from(r.querySelectorAll(s)),
      first = (s, r = document) => r.querySelector(s);
    const clean = (s) => s.replace(/\s+/g, " ").replace(/[¶#]$/, "").trim();
    const esc = (s) =>
      String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");
    const integrated = edition === "hub";
    const names = {
      hub: "Research tools",
      ai: "AI for research",
      github: "GitHub",
      markdown: "Markdown",
      python: "Python",
      latex: "LaTeX",
    };
    const key = integrated ? document.body.dataset.course || "hub" : edition;
    const group = catalog[key];
    if (!group) return;
    const base = integrated
      ? new URL(key === "hub" ? "/" : "/" + key + "/", location.href)
      : source
        ? new URL(
            { ai: "../", markdown: "../../", latex: "../", python: "./" }[
              key
            ] || "./",
            source,
          )
        : new URL("./", location.href);
    const relative = decodeURI(location.pathname.slice(base.pathname.length));
    const path =
      relative.endsWith("/") || !relative
        ? relative + "index.html"
        : relative.endsWith(".html")
          ? relative
          : relative + ".html";
    const home = path === "index.html",
      sim = key === "github" && path === "course.html",
      story = key === "github" && home;
    const loc = (p) =>
      new URL(
        location.protocol === "file:"
          ? p
          : p.replace(/index\.html$/, "") || "./",
        base,
      ).href;
    const site = (p) => (integrated ? "/" + p : loc(p || "index.html"));
    if (document.querySelector('meta[http-equiv="refresh"]')) return;
    const host = document.createElement("econ-reader");
    const root = host.attachShadow({ mode: "open" }),
      $ = (s) => first(s, root),
      $$ = (s) => all(s, root);
    root.innerHTML =
      "<style>" +
      "\n/* =====================================================================\n   Econ 101 lesson template\n   ---------------------------------------------------------------------\n   LAYOUT\n     .content           the text column (--measure wide)\n     .row               one paragraph group + its margin items.\n                        Put <div class=\"margin\"> FIRST inside the row: it floats into\n                        the right column, aligned with the top of the row, and a tall\n                        one simply overflows downward without pushing the text.\n     .span              full width of text + margin (header, wide figure, pinned rows)\n     .split             text-width block + margin-width block side by side\n     .pin-row           a row whose margin item (.m-pin) stays pinned while it scrolls\n     figure.wide        figure across text + margin\n\n   MARGIN COMPONENTS\n     .note              numbered aside          .note.term     key term\n     .m-branch          side path (can nest .m-deeper)\n     .m-views           two views, tabs         .m-pin         pinned formula\n     .m-slider          slider driving [data-out] numbers + small chart\n     .m-question        think-first question    .m-myth        common misconception\n     .m-figure          small figure            .m-number      one key figure\n     .m-link            see also / practice     .m-connect     builds on / used again in\n     .recap             one-line section recap (in the text column, end of section)\n\n   IN THE TEXT\n     [data-link=\"x\"]    hover a phrase and its margin item together (same x)\n     .gloss             term with a hover card: <span class=\"gloss\" tabindex=\"0\" data-def=\"\u2026\">\n\n   WIDTHS\n     \u2265 1300px  outline | text | margin\n     1100\u20131299 outline collapses to a rail (button opens it as a drawer)\n     < 1100    margin items drop below their paragraph\n     < 860     phone: outline button floats at bottom right\n   ===================================================================== */\n  :host {\n    --accent: #1F5C99;\n    --accent-soft: #EEF3F8;\n    --panel: #F4F5F6;\n    --bg: #FBFBFA;\n    --ink: #14171A;\n    --text: #24292F;\n    --muted: #4B535C;\n    --faint: #5B6169;\n    --line: #E3E5E8;\n    --serif: 'Source Serif 4', Georgia, serif;\n    --sans: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;\n    --mono: 'JetBrains Mono', ui-monospace, Menlo, monospace;\n    --measure: 660px;   /* text column */\n    --note: 250px;      /* margin column */\n    --gap: 48px;        /* between text and margin */\n    --outline: 230px;   /* left outline */\n  }\n  * { box-sizing: border-box; }\n  html { scroll-behavior: smooth; }\n  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } *, *::before, *::after { transition: none !important; } }\n  :host { margin: 0; background: var(--bg); color: var(--text); font-family: var(--serif); font-optical-sizing: auto; -webkit-font-smoothing: antialiased; }\n  a { color: var(--accent); text-decoration: none; }\n  a:hover { text-decoration: underline; }\n  button { font: inherit; color: inherit; }\n  .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }\n\n  /* ---------- Top bar ---------- */\n  .progress { position: fixed; top: 0; left: 0; height: 3px; width: 0; background: var(--accent); z-index: 30; }\n  .topbar { border-bottom: 1px solid var(--line); font-family: var(--sans); }\n  .topbar .in { max-width: 1360px; margin: 0 auto; padding: 0 24px; height: 60px; display: flex; align-items: center; gap: 28px; }\n  .brand { font-weight: 600; font-size: 17px; color: var(--ink); letter-spacing: -.01em; }\n  .brand span { color: var(--accent); }\n  .topnav { display: flex; gap: 22px; font-size: 14px; }\n  .topnav a { color: var(--muted); }\n  .topnav a[aria-current] { color: var(--ink); font-weight: 500; }\n  .tools { margin-left: auto; display: flex; gap: 8px; align-items: center; }\n  .search { width: 200px; height: 36px; border: 1px solid var(--line); border-radius: 8px; padding: 0 12px; font: 14px var(--sans); background: transparent; }\n  .tbtn { height: 36px; padding: 0 12px; border: 1px solid var(--line); border-radius: 8px; background: transparent; font-size: 13.5px; color: var(--muted); cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }\n  .tbtn:hover { color: var(--ink); border-color: var(--faint); }\n  .tbtn[aria-pressed=\"true\"] { color: var(--accent); border-color: var(--accent); }\n  .tbtn svg { width: 15px; height: 15px; }\n\n  /* ---------- Page grid ---------- */\n  .wrap { max-width: 1360px; margin: 0 auto; padding: 0 24px 96px; display: grid; grid-template-columns: var(--outline) minmax(0, 1fr); gap: 40px; }\n  main { min-width: 0; }\n  .content { max-width: var(--measure); margin-right: calc(var(--note) + var(--gap)); }\n  .span { margin-right: calc(-1 * (var(--note) + var(--gap))); clear: both; }\n  .split { display: grid; grid-template-columns: minmax(0, var(--measure)) var(--note); gap: 0 var(--gap); align-items: start; }\n\n  /* ---------- Left outline ---------- */\n  .rail { display: none; }\n  .outline { position: sticky; top: 0; align-self: start; max-height: 100vh; overflow-y: auto; padding: 32px 0 40px; font-family: var(--sans); }\n  .outline-head { display: none; }\n  .outline summary { list-style: none; cursor: pointer; }\n  .outline summary::-webkit-details-marker { display: none; }\n  .prog { font-size: 12px; color: var(--faint); margin-bottom: 16px; }\n  .prog .bar { height: 4px; border-radius: 2px; background: var(--line); margin-top: 7px; overflow: hidden; }\n  .prog .bar i { display: block; height: 100%; background: var(--accent); }\n  .unit { margin-bottom: 6px; }\n  .unit > summary { display: flex; gap: 8px; align-items: baseline; padding: 6px 0; font-size: 13px; font-weight: 600; color: var(--ink); }\n  .unit > summary .n { font: 500 11px var(--mono); color: var(--faint); min-width: 20px; }\n  .unit > summary::after { content: '+'; margin-left: auto; color: var(--faint); font-weight: 400; }\n  .unit[open] > summary::after { content: '\u2013'; }\n  .lessons { list-style: none; margin: 2px 0 10px 9px; padding: 0; border-left: 1px solid var(--line); }\n  .lessons a { display: flex; gap: 8px; align-items: baseline; margin-left: -1px; padding: 5px 0 5px 14px; font-size: 13.5px; line-height: 1.45; color: var(--muted); border-left: 2px solid transparent; }\n  .lessons a:hover { color: var(--ink); text-decoration: none; }\n  .lessons > li > a.done::before { content: '\u2713'; color: var(--faint); font-size: 11px; }\n  .lessons a[aria-current=\"page\"] { color: var(--ink); font-weight: 600; border-left-color: var(--accent); }\n  .onpage { list-style: none; margin: 4px 0 6px; padding: 0 0 0 14px; }\n  .onpage a { display: block; padding: 3px 0 3px 12px; font-size: 13px; color: var(--faint); border-left: 1px solid var(--line); }\n  .onpage a.active { color: var(--accent); border-left-color: var(--accent); }\n  .outline-btn { display: none; align-items: center; justify-content: center; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: 10px; background: var(--bg); color: var(--muted); cursor: pointer; }\n  .outline-btn:hover { color: var(--ink); border-color: var(--faint); }\n  .outline-btn svg { width: 18px; height: 18px; }\n  .backdrop { display: none; }\n\n  /* ---------- Lesson header (spans text + margin) ---------- */\n  .crumbs { font: 13px var(--sans); color: var(--faint); padding-top: 36px; display: flex; flex-wrap: wrap; gap: 6px; }\n  .crumbs a { color: var(--faint); }\n  .kicker { font: 500 12px var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--faint); margin-top: 32px; }\n  h1 { margin: 10px 0 0; font-size: 52px; line-height: 1.1; font-weight: 700; color: var(--ink); letter-spacing: -.02em; text-wrap: balance; max-width: 880px; }\n  .lede { margin: 18px 0 0; font-size: 22px; line-height: 1.5; font-style: italic; color: var(--muted); max-width: 760px; }\n  .facts { margin: 22px 0 0; display: flex; flex-wrap: wrap; gap: 8px 22px; font: 13.5px var(--sans); color: var(--faint); }\n  .facts b { color: var(--ink); font-weight: 500; }\n  .head-split { margin-top: 32px; }\n  .head-split .box { margin: 0; }\n\n  /* ---------- Text ---------- */\n  h2 { clear: both; font-size: 30px; line-height: 1.25; letter-spacing: -.01em; color: var(--ink); margin: 52px 0 16px; scroll-margin-top: 24px; }\n  h2 .num { font: 500 14px var(--mono); color: var(--faint); display: block; margin-bottom: 6px; letter-spacing: .04em; }\n  p { margin: 0 0 20px; font-size: 19px; line-height: 1.65; }\n  sup.ref { font: 500 11px var(--sans); color: var(--accent); margin-left: 1px; }\n  dfn { font-style: normal; font-weight: 600; color: var(--ink); }\n  [data-link] { transition: background-color .15s, box-shadow .15s; border-radius: 3px; }\n  .anchor { border-bottom: 1px dotted var(--faint); }\n  .anchor.hl { background: var(--accent-soft); border-bottom-color: var(--accent); }\n  .margin .hl { background: var(--accent-soft); box-shadow: 0 0 0 6px var(--accent-soft); }\n  .gloss { border-bottom: 1px dashed var(--accent); cursor: help; position: relative; outline: none; }\n  .gloss::after { content: attr(data-def); position: absolute; left: 0; bottom: calc(100% + 8px); width: 260px; padding: 10px 12px; background: var(--ink); color: #F1F2F3; font: 13px/1.5 var(--sans); border-radius: 8px; opacity: 0; visibility: hidden; transform: translateY(4px); transition: opacity .15s, transform .15s; z-index: 5; pointer-events: none; }\n  .gloss:hover::after, .gloss:focus::after { opacity: 1; visibility: visible; transform: none; }\n  .recap { clear: both; margin: 4px 0 0; padding: 12px 0 0; border-top: 1px solid var(--line); font: italic 17px/1.55 var(--serif); color: var(--ink); }\n  .recap b { display: block; font: 600 11px var(--sans); font-style: normal; letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 4px; }\n\n  /* ---------- Margin: floats into the right column ---------- */\n  .margin { float: right; clear: right; width: var(--note); margin-right: calc(-1 * (var(--note) + var(--gap))); padding-top: 4px; }\n  .note, .m { font: 13.5px/1.6 var(--sans); color: var(--muted); margin-bottom: 18px; }\n  .note { border-top: 1px solid var(--line); padding-top: 10px; }\n  .note .mk { display: inline-flex; align-items: center; justify-content: center; min-width: 18px; height: 18px; border-radius: 9px; background: var(--accent-soft); color: var(--accent); font: 500 11px var(--sans); margin-right: 6px; }\n  .m-lbl, .note .lbl { display: block; font: 600 11px var(--sans); letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 6px; }\n  .m summary { list-style: none; cursor: pointer; }\n  .m summary::-webkit-details-marker { display: none; }\n  .card { border: 1px solid var(--line); border-radius: 10px; padding: 12px 14px; }\n  .m .act { display: inline-block; margin-top: 6px; color: var(--accent); font-size: 12.5px; }\n\n  .m-branch { position: relative; }\n  .m-branch::before { content: ''; position: absolute; left: calc(-1 * var(--gap)); top: 21px; width: calc(var(--gap) - 1px); border-top: 1px dashed var(--accent); }\n  .m-branch::after { content: ''; position: absolute; left: calc(-1 * var(--gap) - 4px); top: 18px; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); }\n  .m-branch .t { display: block; font-weight: 600; color: var(--ink); }\n  .m-branch > summary .act::after, .m-deeper > summary .act::after { content: 'Open \u2193'; }\n  .m-branch[open] > summary .act::after, .m-deeper[open] > summary .act::after { content: 'Close \u2191'; }\n  .m-branch .body { margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--line); }\n  .m-deeper { margin-top: 10px; padding-left: 12px; border-left: 1px dashed var(--accent); }\n  .m-deeper .body { border-top: 0; padding-top: 0; margin-top: 6px; }\n  .level { font: 500 10.5px var(--mono); color: var(--faint); margin-left: 6px; letter-spacing: 0; text-transform: none; }\n  .m-deeper .level { display: block; margin: 0 0 2px; }\n\n  .pin-row { display: grid; grid-template-columns: minmax(0, var(--measure)) var(--note); gap: 0 var(--gap); }\n  .pin-row > .side { align-self: stretch; }\n  .m-pin { position: sticky; top: 24px; }\n  .m-pin .eq { font-size: 16px; color: var(--ink); text-align: center; padding: 6px 0; overflow-x: auto; }\n  .m-pin dl { margin: 8px 0 0; display: grid; grid-template-columns: auto 1fr; gap: 3px 10px; font-size: 12.5px; }\n  .m-pin dt { font-family: var(--mono); color: var(--ink); }\n  .m-pin dd { margin: 0; }\n\n  .m-slider label { display: flex; justify-content: space-between; font-size: 13px; color: var(--ink); font-weight: 500; }\n  .m-slider output { font: 500 13px var(--mono); color: var(--accent); }\n  .m-slider input[type=range] { width: 100%; accent-color: var(--accent); margin: 8px 0 6px; }\n  .m-slider svg { width: 100%; max-width: 300px; height: auto; display: block; margin: 4px auto 0; }\n  .m-slider .read { display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; font-size: 12.5px; margin-top: 6px; }\n  .m-slider .read b { font: 500 12.5px var(--mono); color: var(--ink); text-align: right; }\n  .m-slider .demo { display: block; margin-top: 8px; font-size: 11.5px; color: var(--faint); }\n  .live { font-family: var(--mono); font-size: .9em; color: var(--accent); background: var(--accent-soft); padding: 0 4px; border-radius: 4px; }\n\n  .m-views .tabs { display: flex; gap: 4px; margin-bottom: 8px; }\n  .m-views [role=tab] { flex: 1; padding: 6px 8px; border: 1px solid var(--line); border-radius: 6px; background: transparent; font-size: 12.5px; color: var(--muted); cursor: pointer; }\n  .m-views [role=tab][aria-selected=true] { color: var(--accent); border-color: var(--accent); background: var(--accent-soft); }\n\n  .m-question, .m-number { border-top: 1px solid var(--line); padding-top: 10px; }\n  .m-question p { font: 500 14.5px/1.55 var(--sans); color: var(--ink); margin: 0 0 4px; }\n  .m-myth .claim { color: var(--ink); font-weight: 500; }\n  .m-myth .body { margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--line); }\n  .m-figure { margin: 0 0 18px; }\n  .m-figure .slot { aspect-ratio: 4 / 3; border: 1px dashed #C4C8CD; border-radius: 8px; display: grid; place-items: center; padding: 10px; text-align: center; font-size: 12.5px; color: var(--faint); }\n  .m-figure figcaption { margin-top: 8px; font-size: 12.5px; }\n  .m-number .big { display: block; font: 700 34px/1.1 var(--serif); color: var(--ink); margin: 2px 0 6px; }\n  .m-number .src { display: block; margin-top: 6px; font-size: 12px; color: var(--faint); }\n  .m-link { display: block; color: var(--ink); }\n  .m-link:hover { border-color: var(--accent); text-decoration: none; }\n  .m-link small, .m-connect small { display: block; font-size: 11.5px; color: var(--faint); }\n  .m-link b::after { content: ' \u2192'; color: var(--accent); }\n  .m-link b, .m-connect b { font-weight: 500; }\n  .m-connect { margin: 0; }\n  .m-connect a { display: block; padding: 6px 0; color: var(--ink); }\n  .m-connect a + a { border-top: 1px solid var(--line); }\n  .m-connect a:hover { color: var(--accent); text-decoration: none; }\n\n  /* ---------- Text-column blocks ---------- */\n  .box { border-radius: 10px; padding: 20px 24px; margin: 8px 0 24px; font-family: var(--sans); background: var(--panel); }\n  .box > .lbl { font: 600 12px var(--sans); letter-spacing: .06em; text-transform: uppercase; color: var(--accent); margin-bottom: 10px; }\n  .box p, .box li { font: 15.5px/1.65 var(--sans); }\n  .box p:last-child { margin-bottom: 0; }\n  .outlined { background: transparent; border: 1px solid var(--line); }\n  .box ol, .box ul { margin: 0; padding-left: 20px; }\n  .box li { margin: 4px 0; }\n  .definition { background: transparent; border-radius: 0; border-left: 2px solid var(--accent); padding: 4px 0 4px 22px; }\n  .definition .term-name { font: 700 20px var(--serif); color: var(--ink); margin-bottom: 6px; }\n  .steps { counter-reset: s; list-style: none; padding: 0 !important; }\n  .steps li { counter-increment: s; position: relative; padding-left: 38px; margin: 12px 0; }\n  .steps li::before { content: counter(s); position: absolute; left: 0; top: 0; width: 24px; height: 24px; border-radius: 12px; background: #fff; border: 1px solid var(--line); color: var(--ink); font: 500 12px/22px var(--sans); text-align: center; }\n  .answer { margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--line); font-weight: 600; color: var(--ink); }\n  .equation { margin: 8px 0 24px; padding: 14px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); display: flex; align-items: center; gap: 16px; font-size: 20px; }\n  .equation .eqn { flex: 1; text-align: center; min-width: 0; overflow-x: auto; }\n  .equation .tag { font: 13px var(--sans); color: var(--faint); }\n  figure.wide { margin-top: 8px; margin-bottom: 28px; margin-left: 0; }\n  .chart-slot { aspect-ratio: 21 / 9; border: 1px dashed #C4C8CD; border-radius: 10px; display: grid; place-items: center; font: 14px var(--sans); color: var(--faint); }\n  .wide figcaption { display: grid; grid-template-columns: minmax(0, var(--measure)) var(--note); gap: 0 var(--gap); }\n  figcaption { font: 13.5px/1.6 var(--sans); color: var(--muted); margin-top: 10px; }\n  figcaption b { color: var(--ink); font-weight: 600; }\n  .check fieldset { border: 0; padding: 0; margin: 0 0 14px; }\n  .check legend { font: 500 16px/1.6 var(--sans); color: var(--ink); margin-bottom: 10px; padding: 0; }\n  .check label { display: flex; gap: 10px; align-items: flex-start; padding: 10px 12px; margin: 6px 0; background: #fff; border: 1px solid var(--line); border-radius: 8px; font-size: 15px; cursor: pointer; }\n  .check label:hover { border-color: var(--accent); }\n  .check details summary { cursor: pointer; font: 600 14px var(--sans); color: var(--accent); }\n  .check details p { margin-top: 10px; }\n\n  .pager { clear: both; margin-top: 56px; padding-top: 28px; border-top: 1px solid var(--line); display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-family: var(--sans); }\n  .pager a { display: block; padding: 16px 18px; border: 1px solid var(--line); border-radius: 10px; color: var(--ink); }\n  .pager a:hover { border-color: var(--accent); text-decoration: none; }\n  .pager small { display: block; font-size: 12px; color: var(--faint); margin-bottom: 4px; }\n  .pager .next { text-align: right; }\n\n  /* ---------- Focus mode: text only ---------- */\n  .focus .wrap { grid-template-columns: minmax(0, 1fr); }\n  .focus .outline, .focus .rail, .focus .margin, .focus .side, .focus .split > :last-child, .focus .topnav, .focus .search, .focus .outline-btn { display: none !important; }\n  .focus .content { margin: 0 auto; }\n  .focus .span { margin-right: 0; }\n  .focus .split, .focus .pin-row, .focus .wide figcaption { grid-template-columns: minmax(0, 1fr); }\n\n  /* ---------- Drawer (used below 1300px) ---------- */\n  @media (max-width: 1299px) {\n    .wrap { grid-template-columns: 44px minmax(0, 1fr); gap: 32px; }\n    .rail { display: block; }\n    .rail .outline-btn { display: inline-flex; position: sticky; top: 24px; margin-top: 36px; }\n    .outline { position: fixed; z-index: 40; left: 0; top: 0; height: 100vh; height: 100dvh; width: 300px; max-height: none; padding: 20px 24px 40px; background: var(--bg); border-right: 1px solid var(--line); box-shadow: 0 10px 40px rgba(20,23,26,.12); transform: translateX(-105%); transition: transform .25s ease; visibility: hidden; }\n    .outline.open { transform: none; visibility: visible; }\n    .outline-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; font-weight: 600; font-size: 14px; color: var(--ink); }\n    .outline-head .outline-btn { display: inline-flex; width: 36px; height: 36px; }\n    .backdrop.show { display: block; position: fixed; inset: 0; z-index: 35; background: rgba(20,23,26,.25); }\n  }\n  /* Margin items drop below their paragraph */\n  @media (max-width: 1099px) {\n    .content { margin-right: 0; }\n    .span { margin-right: 0; }\n    .row { display: flex; flex-direction: column; }\n    .row > .margin { order: 2; float: none; width: auto; margin: 0 0 8px; }\n    .split, .pin-row, .wide figcaption { grid-template-columns: minmax(0, 1fr); }\n    .split > :last-child { margin-top: 16px; }\n    .m-branch::before, .m-branch::after { display: none; }\n    .m-pin { position: static; }\n    .gloss::after { width: 220px; }\n    .chart-slot { aspect-ratio: 16 / 10; }\n  }\n  /* Phone */\n  @media (max-width: 859px) {\n    .wrap { grid-template-columns: minmax(0, 1fr); gap: 0; }\n    .topnav, .search { display: none; }\n    .tbtn .tl { display: none; }\n    .rail .outline-btn { position: fixed; top: auto; bottom: 20px; right: 20px; margin: 0; z-index: 20; width: 52px; height: 52px; border-radius: 26px; box-shadow: 0 4px 16px rgba(20,23,26,.15); color: var(--ink); }\n    .outline { width: min(320px, 86vw); }\n    h1 { font-size: 36px; }\n    .lede { font-size: 19px; }\n    .pager { grid-template-columns: 1fr; }\n  }\n\n  /* ---------- Print: clean handout ---------- */\n  @media print {\n    @page { margin: 18mm 16mm; }\n    :host { background: #fff; }\n    .progress, .topbar, .outline, .rail, .backdrop, .crumbs, .pager, .m-slider input, .tabs, .m .act { display: none !important; }\n    .wrap { display: block; padding: 0; max-width: none; }\n    .content { max-width: none; margin: 0; }\n    .span { margin: 0; }\n    .row { display: flex; flex-direction: column; }\n    .row > .margin, .side { order: 2; float: none; width: auto; margin: -6pt 0 14pt; padding: 6pt 0 0 12pt; border-left: 1.5pt solid #C4C8CD; }\n    .split, .pin-row, .wide figcaption { display: block; }\n    .note, .m { font-size: 9pt; margin-bottom: 6pt; border: 0 !important; padding: 0 !important; }\n    .m-branch::before, .m-branch::after, .gloss::after { display: none; }\n    .m-pin { position: static; }\n    .m-views [role=tabpanel] { display: block !important; }\n    .m-views [role=tabpanel]::before { content: attr(data-name) ': '; font-weight: 600; color: var(--ink); }\n    p { font-size: 11pt; line-height: 1.55; orphans: 3; widows: 3; }\n    h1 { font-size: 24pt; } h2 { font-size: 16pt; margin-top: 18pt; break-after: avoid; }\n    .box, figure, .equation { break-inside: avoid; }\n    .chart-slot { aspect-ratio: 16 / 7; }\n    a { color: var(--ink); }\n  }\n:host {\n  display: block;\n  width: 100%;\n  font-size: 16px;\n  text-align: left;\n  line-height: 1.5;\n  color-scheme: light;\n  --serif: \"Source Serif 4\", \"Source Serif 4 Variable\", Georgia, serif;\n  --sans: Inter, \"Inter Variable\", system-ui, sans-serif;\n  --mono: \"JetBrains Mono\", \"JetBrains Mono Variable\", monospace;\n}\n.reader,\n.workspace,\n.text,\n.tools {\n  min-width: 0;\n}\n.tools {\n  position: relative;\n}\n.results {\n  position: absolute;\n  top: 42px;\n  right: 0;\n  padding: 12px;\n  background: white;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  z-index: 60;\n  width: min(360px, 86vw);\n  font: 14px/1.45 var(--sans);\n  max-height: 60vh;\n  overflow: auto;\n}\n.results a {\n  display: block;\n  padding: 7px 4px;\n}\n.workspace {\n  display: grid;\n  grid-template-columns: minmax(0, var(--measure)) var(--note);\n  gap: var(--gap);\n  max-width: 958px;\n  align-items: start;\n}\n#notes {\n  padding-top: 14px;\n}\n#notes code {\n  font: 13px var(--mono);\n  overflow-wrap: anywhere;\n}\n#notes .m-pin {\n  position: static;\n}\n#notes:has(.m-pin) {\n  position: sticky;\n  top: 8px;\n}\n#notes .m-views [role=\"tabpanel\"] {\n  overflow-wrap: anywhere;\n}\n.facts {\n  padding-bottom: 16px;\n}\n.head-split {\n  margin-top: 6px;\n}\n.pager {\n  max-width: 958px;\n}\n.pager small,\n.pager b {\n  display: block;\n}\n.pager small {\n  font: 13px var(--sans);\n  margin-bottom: 5px;\n}\n.pager b {\n  font: 600 17px var(--serif);\n}\n.focus .workspace {\n  display: block;\n  max-width: 660px;\n  margin: auto;\n}\n.focus #notes,\n.focus .pager {\n  display: none;\n}\n.workspace.wide {\n  display: block;\n}\n.wide #notes {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(215px, 100%), 1fr));\n  gap: 16px;\n  align-items: start;\n}\n.wide .m-branch:before,\n.wide .m-branch:after {\n  display: none;\n}\n#library {\n  overflow-wrap: anywhere;\n}\n:host(.ec-story) .onpage {\n  display: none;\n}\n@media (max-width: 1099px) {\n  .workspace {\n    display: block;\n  }\n  .reader {\n    max-width: 100%;\n  }\n  #notes {\n    position: static !important;\n  }\n  .wide #notes {\n    display: block;\n  }\n}\n@media (max-width: 859px) {\n  .topbar .in {\n    padding: 0 16px;\n    gap: 8px;\n  }\n  .wrap {\n    padding: 0 18px 84px;\n  }\n  .tools {\n    gap: 5px;\n  }\n  .tbtn {\n    padding: 0 9px;\n  }\n  .facts {\n    flex-wrap: wrap;\n  }\n  .kicker {\n    margin-top: 20px;\n  }\n  .crumbs {\n    padding-top: 20px;\n  }\n  .head-split {\n    margin: 14px 0;\n  }\n  .split .box {\n    margin: 0;\n  }\n  .head-split .m-connect {\n    margin-bottom: 4px;\n  }\n  .search {\n    display: block;\n    width: 120px;\n  }\n  .book:not(.focus) .tools input {\n    max-width: 36vw;\n  }\n  h1 {\n    overflow-wrap: anywhere;\n    font-size: clamp(30px, 7vw, 36px);\n  }\n}\n@media (max-width: 430px) {\n  .topbar .in {\n    padding: 0 12px;\n  }\n  .tools input.search {\n    width: 100px;\n  }\n  .outline-btn {\n    min-width: 36px;\n  }\n}\n@media print {\n  .workspace,\n  .wide #notes {\n    display: block;\n  }\n  .wrap {\n    display: block;\n  }\n  #notes {\n    position: static !important;\n  }\n  .outline,\n  .rail,\n  .progress,\n  .topbar,\n  .pager {\n    display: none !important;\n  }\n}\n@media (max-width: 859px) {\n  :host(.ec-landing) .head-split {\n    display: none;\n  }\n  :host(.ec-landing) .facts {\n    margin-top: 10px;\n  }\n}\n:host(.ec-simulator) .onpage {\n  display: none;\n}\n@media (max-width: 859px) {\n  .topbar .in {\n    gap: 4px;\n  }\n  .search {\n    font-size: 13px;\n  }\n  .tools {\n    gap: 6px;\n  }\n}\n@media screen {\n  :host-context([data-md-color-scheme=\"slate\"]) {\n    --accent: #8adbc6;\n    --accent-soft: #1b2b29;\n    --ink: #f1f6f4;\n    --text: #f1f6f4;\n    --faint: #b2c5be;\n    --muted: #bdd0ca;\n    --line: #405451;\n    --bg: #12201f;\n    --panel: #1b2b29;\n    color-scheme: dark;\n  }\n  :host-context([data-md-color-scheme=\"slate\"]) .results {\n    background: #12201f;\n  }\n}\n\n.results p {\n  margin: 4px;\n}\n.results a.all {\n  border-top: 1px solid var(--line);\n  font-weight: 600;\n}\n/* Theme adds a fourth control on two courses; make room on small phones. */\n@media (max-width: 430px) {\n  #themeBtn ~ #printBtn {\n    display: none;\n  }\n}\n#opening h1 {\n  margin-bottom: 16px;\n}\n.skip {\n  position: absolute;\n  left: 8px;\n  top: -90px;\n  z-index: 80;\n  padding: 8px 12px;\n  background: white;\n  font: 600 14px var(--sans);\n}\n.skip:focus {\n  top: 8px;\n}\n" +
      '</style><div class="book"><div class="progress"></div>' +
      "<header class=\"topbar\">\n  <div class=\"in\">\n    <a class=\"brand\" href=\"./\">econ<span>101</span></a>\n    <nav class=\"topnav\" aria-label=\"Site\"></nav>\n    <div class=\"tools\">\n      <label class=\"sr-only\" for=\"q\">Search</label>\n      <input class=\"search\" id=\"q\" type=\"search\" placeholder=\"Search\">\n      <button class=\"tbtn\" id=\"focusBtn\" aria-label=\"Focus mode\" type=\"button\" aria-pressed=\"false\" title=\"Focus mode: text only\">\n        <svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M2 5V2h3M11 2h3v3M14 11v3h-3M5 14H2v-3\"/></svg><span class=\"tl\">Focus</span>\n      </button>\n      <button class=\"tbtn\" id=\"printBtn\" aria-label=\"Print\" type=\"button\" title=\"Print or save as PDF\">\n        <svg viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" aria-hidden=\"true\"><path d=\"M4 6V2h8v4M4 12H2V7h12v5h-2M4 10h8v4H4z\"/></svg><span class=\"tl\">Print</span>\n      </button>\n    </div>\n  </div>\n</header>\n\n<div class=\"wrap\">\n\n  <!-- Rail: shown below 1300px; holds the button that opens the outline -->\n  <div class=\"rail\">\n    <button class=\"outline-btn\" type=\"button\" data-open-outline aria-controls=\"outline\" aria-expanded=\"false\" aria-label=\"Open course outline\">\n      <svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" aria-hidden=\"true\"><path d=\"M3 5h14M3 10h14M3 15h9\"/></svg>\n    </button>\n  </div>\n\n  <!-- ============ Left: course outline (a drawer below 1300px) ============ -->\n  <aside class=\"outline\" id=\"outline\" aria-label=\"Course outline\">\n    <div class=\"outline-head\">Course outline\n      <button class=\"outline-btn\" type=\"button\" data-close-outline aria-label=\"Close course outline\">\n        <svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" aria-hidden=\"true\"><path d=\"M5 5l10 10M15 5L5 15\"/></svg>\n      </button>\n    </div>\n<div id=\"library\"></div></aside><div class=\"backdrop\" data-close-outline></div><div class=\"reader\"><div class=\"content\"><header class=\"span\" id=\"opening\"></header></div><div class=\"workspace\"><div class=\"text\"><slot></slot></div><aside id=\"notes\" aria-label=\"Reading notes\"></aside></div><div class=\"pager\" id=\"next\"></div></div></div>" +
      "</div>";
    const target = first(".ec-cover h1,main h1,article h1,h1");
    const landing = home && key !== "hub";
    const title = sim
      ? "GitHub practice simulator"
      : landing
        ? names[key]
        : clean(target?.innerText || document.title.split(" | ")[0]);
    const main = first("main") || document.body;
    const headings = sim
      ? []
      : all("main h2,main .step-head h3,article h2")
          .filter(
            (h) =>
              h.offsetHeight &&
              !h.closest(
                "section#you-will-learn,#preview,.md-sidebar,.sidebar,.modal,.ec-sheet,nav",
              ) &&
              clean(h.innerText),
          )
          .slice(0, 50);

    const item = (p, t) => '<a href ="' + esc(loc(p)) + '">' + esc(t) + "</a>";
    const summary = {
      ai: "What can an assistant do for your project, and what do you need to verify?",
      github: "Your coauthor sees a different draft. How do you find out which changes were saved and shared?",
      markdown: "How do a few plain-text marks turn a research question into a structured note?",
      python: "Which countries are behind the dots in a scatterplot? Read the code and check the sample.",
      latex: "How does a plain-text source file become a typeset paper?",
    }[key];
    const ordered = {
      hub: [
        "index.html",
        "start/",
        "guides/",
        "examples/index",
        "examples/",
        "conversation/",
        "read/",
        "research/index",
        "research/handbook/",
        "course/index",
        "course/check/",
        "course/analyze/",
        "course/own/",
        "course/teach/",
        "course/units/",
        "research/recipes/",
        "research/templates/",
        "research/skills/",
        "reference/",
        "workflows/",
        "glossary/",
        "search/",
        "about/",
      ],
      ai: [],
      markdown: [
        "index.html",
        "start-here/first-note",
        "start-here/practice",
        "start-here/organize",
        "start-here/instructions",
        "start-here/save",
        "start-here/troubleshooting",
        "start-here/exercises",
        "handbooks/",
        "deep/",
      ],
      latex: [
        "index.html",
        "first-document/",
        "write-a-paragraph/",
        "read-an-equation/",
        "read-a-table/",
        "insert-a-figure/",
        "cite-a-paper/",
        "review-your-paper/",
        "go-deeper/",
        "cheatsheet/",
        "templates/",
        "resources/",
      ],
      python: [
        "index.html",
        "lessons/index",
        "lessons/",
        "projects/index",
        "projects/",
        "reference/index",
        "reference/",
      ],
      github: ["index.html", "course.html", "help.html"],
    }[key];
    const rank = (p) => {
      const i = ordered.findIndex((x) => p.startsWith(x));
      return i < 0 ? 100 : i;
    };
    const pages = group.slice().sort((a, b) => rank(a[0]) - rank(b[0]));
    const pos = pages.findIndex(([p]) => p === path);
    const buckets = new Map();
    for (const [p, t] of pages) {
      let label =
        key === "hub"
          ? /^(research|course)\//.test(p)
            ? "Research"
            : p.startsWith("examples/") || /^(read|conversation)\//.test(p)
              ? "Examples"
              : /^(reference|workflows|glossary|search)\//.test(p)
                ? "Reference"
                : "Econ101"
          : key === "github"
            ? "GitHub for research"
            : p === "index.html"
              ? "Getting started"
              : p.split("/")[0].replace(/^\d+_/, "").replace(/[-_]/g, " ");
      if (key === "latex")
        label =
          rank(p) < 8
            ? "Getting started"
            : p.startsWith("about/")
              ? "About"
              : "Go deeper";
      if (
        (key === "markdown" && p.startsWith("start-here")) ||
        label === "Start Here"
      )
        label = "Getting started";
      if (key === "python" && p.startsWith("lessons/"))
        label =
          p.split("/").length > 2
            ? p
                .split("/")[1]
                .replace(/^\d+-/, "")
                .replace("viz", "Visualization")
            : "Getting started";
      if (label.endsWith(".html")) label = "About";
      label = label[0].toUpperCase() + label.slice(1);
      if (!buckets.has(label)) buckets.set(label, []);
      buckets
        .get(label)
        .push([
          p,
          p === "index.html"
            ? "Overview"
            : p === "course.html"
              ? "Practice simulator"
              : t,
        ]);
    }
    const menu = integrated
      ? [
          ["/start/", "Start"],
          ["/guides/", "Tools"],
          ["/research/", "Research"],
          ["/reference/", "Reference"],
          ["/about/", "About"],
        ]
      : pages
          .slice(0, 3)
          .map(([p], i) => [
            loc(p),
            i === 0 ? "Overview" : i === 1 ? "Start here" : key === "github" ? "Help" : "Next lesson",
          ]);
    $(".brand").href = site("");
    $(".topnav").innerHTML = menu
      .map(
        ([url, name]) =>
          '<a href ="' +
          esc(url) +
          '"' +
          (integrated && key === "hub" && ("/" + path).startsWith(url) ? ' aria-current="page"' : "") +
          ">" +
          esc(name) +
          "</a>",
      )
      .join("");
    if (!sim)
      headings.forEach((h, i) => {
        if (h.tagName === "H2" && !story && key !== "hub") {
          h.classList.add("ec-numbered");
          h.dataset.section = String(i + 1).padStart(2, "0");
        }
      });
    const sections = headings.map((h, i) => {
      const dest = h.closest(".step[id]") || h;
      if (!dest.id) dest.id = "econ-section-" + i;
      return [dest, clean(h.innerText).slice(0, 90)];
    });
    const onpage =
      '<ul class="onpage">' +
      sections
        .map(
          ([el, label], i) =>
            '<li><a data-idx="' +
            i +
            '" href ="#' +
            esc(encodeURIComponent(el.id)) +
            '">' +
            esc(label) +
            "</a></li>",
        )
        .join("") +
      "</ul>";
    const units = [...buckets]
      .map(
        ([unit, entries], i) =>
          '<details class="unit" ' +
          (entries.some(([p]) => p === path) ? "open" : "") +
          '><summary><span class="n">' +
          String(i + 1).padStart(2, "0") +
          "</span>" +
          esc(unit) +
          '</summary><ul class="lessons">' +
          entries
            .map(
              ([p, t]) =>
                "<li>" +
                (p === path
                  ? '<a aria-current="page" href ="' +
                    esc(loc(p)) +
                    '">' +
                    esc(t) +
                    "</a>" +
                    onpage
                  : item(p, t)) +
                "</li>",
            )
            .join("") +
          "</ul></details>",
      )
      .join("");
    const switcher = integrated
      ? '<details class="unit" ' +
        "" +
        '><summary>All five guides</summary><ul class="lessons">' +
        Object.keys(names)
          .slice(1)
          .map((k) => '<li><a href ="/' + k + '/">' + names[k] + "</a></li>")
          .join("") +
        "</ul></details>"
      : "";
    $("#library").innerHTML =
      '<div class="prog">' +
      esc(names[key]) +
      " · " +
      pages.length +
      ' pages<div class="bar"><i></i></div></div>' +
      switcher +
      units;
    const prev = pages[pos - 1],
      next = pages[pos + 1];
    function connections() {
      return [prev, next]
        .map((entry, i) =>
          entry
            ? '<a href ="' +
              esc(loc(entry[0])) +
              '"><small>' +
              (i ? "Continue →" : "Previous ←") +
              "</small><b>" +
              esc(key === "github" && entry[0] === "course.html" ? "Practice simulator" : entry[1]) +
              "</b></a>"
            : "",
        )
        .join("");
    }
    const own = first("main [data-lede]");
    const firstP = own || target?.nextElementSibling;
    const leads = {
      "start-here/practice/index.html":
        "Which marks create headings, lists and emphasis? Try changing one line of a reading note.",
      "insert-a-figure/index.html":
        "How do you get a figure from your analysis into a paper with the right caption?",
      "lessons/02-data/02-selecting.html":
        "Two samples can have the same number of rows. How do you check which year you selected?",
      "help.html":
        "Look up a GitHub Desktop task or find your way back after a mistake.",
    };
    const canLift =
      own ||
      (firstP?.matches("p") &&
        !firstP.children.length &&
        firstP.innerText.length > 38 &&
        firstP.innerText.length < 220 &&
        !firstP.className);
    const lifted = canLift ? clean(firstP.innerText) : null;
    const intro = own
      ? lifted
      : home && key !== "hub"
        ? summary
        : sim
          ? "Try a change in a fictional project without touching your own files."
          : leads[path] ||
            (key === "ai" ? first("meta[name=description]")?.content : null) ||
            lifted;
    $("#opening").innerHTML =
      '<nav class="crumbs" aria-label="Breadcrumb"><a href ="' +
      esc(site("")) +
      '">' +
      esc(integrated ? "Econ101" : names[key]) +
      "</a>" +
      (integrated && key !== "hub" ? " / " + item("index.html", names[key]) : "") +
      "</nav><h1>" +
      esc(title) +
      "</h1>" +
      (intro ? '<p class="lede">' + esc(intro) + "</p>" : "");
    $("#next").innerHTML = key === "hub" ? "" : connections();
    $("#notes").remove();
    const lookup = $("#q");
    const results = document.createElement("div");
    results.className = "results";
    results.id = "results";
    results.hidden = true;
    lookup.after(results);
    const home_ = (p) => p.replace(/index\.html(?=$|#)/, "");
    const titles = Object.entries(catalog).flatMap(([k, arr]) =>
      arr.map(([p, t]) => ({
        u: integrated ? "/" + (k === "hub" ? "" : k + "/") + home_(p) : loc(p),
        t,
        tool: k,
        x: "",
      })),
    );
    const bundled = local.map((r) => ({
      ...r,
      u: new URL(location.protocol === "file:" ? r.u : home_(r.u) || "./", base).href,
    }));
    let index = integrated ? null : titles.concat(bundled),
      failed = false;
    function load() {
      if (index || failed) return;
      fetch("/search-index.json")
        .then((r) => {
          if (!r.ok) throw Error(r.status);
          return r.json();
        })
        .then((data) => ((index = data), find()))
        .catch(() => ((failed = true), find()));
    }
    function find() {
      const q = lookup.value.trim();
      results.hidden = !q;
      if (!q) return;
      load();
      const here = sections.map(([e, t]) => ({
        u: "#" + encodeURIComponent(e.id),
        t: "On this page",
        h: t,
        tool: key,
        x: "",
      }));
      const matches = econSearch((index || titles).concat(index ? [] : here), q).slice(0, 8);
      const label = (r) => (r.tool === "hub" ? "Econ101" : names[r.tool]) + " · " + r.t + (r.h ? " › " + r.h : "");
      results.innerHTML =
        (matches
          .map((r) => '<a href ="' + esc(r.u) + '">' + esc(label(r)) + "</a>")
          .join("") ||
          "<p>" + (integrated && !index && !failed ? "Loading…" : "No match. Try fewer words.") + "</p>") +
        (integrated
          ? '<a class="all" href ="/search/?q=' + encodeURIComponent(q) + '">Search all text for “' + esc(q) + "”</a>"
          : "");
    }
    lookup.setAttribute("aria-label", "Search");
    lookup.setAttribute("autocomplete", "off");
    lookup.addEventListener("focus", load);
    lookup.addEventListener("input", find);
    lookup.onkeydown = (e) => {
      if (e.key === "Enter") first("a", results)?.click();
      if (e.key === "ArrowDown") (e.preventDefault(), first("a", results)?.focus());
      if (e.key === "Escape") results.hidden = true;
    };
    results.onkeydown = (e) => {
      if (e.key === "Escape") ((results.hidden = true), lookup.focus());
    };
    root.addEventListener("click", (e) => {
      if (e.target !== lookup) results.hidden = true;
    });
    document.addEventListener("click", (e) => {
      if (e.target !== host) results.hidden = true;
    });
    // Courses that ship a light and a dark palette keep their switch.
    const palettes = all("input[name=__palette]");
    if (palettes.length > 1) {
      const theme = document.createElement("button");
      theme.type = "button";
      theme.className = "tbtn";
      theme.id = "themeBtn";
      theme.textContent = "Theme";
      theme.onclick = () =>
        palettes
          .find((p) => p.dataset.mdColorScheme !== document.body.dataset.mdColorScheme)
          ?.click();
      $("#printBtn").before(theme);
    }
    const outline = $(".outline"),
      opener = $("[data-open-outline]");
    function drawer(open) {
      outline.classList.toggle("open", open);
      $(".backdrop").classList.toggle("show", open);
      opener.setAttribute("aria-expanded", open);
      (open ? $(".outline-head button") : opener).focus({
        preventScroll: true,
      });
    }
    opener.onclick = () => drawer(true);
    $$("[data-close-outline]").forEach(
      (b) => (b.onclick = () => drawer(false)),
    );
    outline.onkeydown = (e) => {
      if (e.key === "Escape") drawer(false);
    };
    outline.onclick = (e) => {
      if (e.target.closest("a") && outline.classList.contains("open"))
        drawer(false);
    };
    $("#focusBtn").onclick = () => {
      const on = $(".book").classList.toggle("focus");
      $("#focusBtn").setAttribute("aria-pressed", on);
      host.toggleAttribute("focused", on);
    };
    $("#printBtn").onclick = () => window.print();
    let opened = [];
    addEventListener("beforeprint", () => {
      opened = all("details:not([open])", host);
      opened.forEach((d) => (d.open = true));
    });
    addEventListener("afterprint", () =>
      opened.forEach((d) => (d.open = false)),
    );
    function progress() {
      let cur = -1;
      sections.forEach(([el], i) => {
        if (el.getBoundingClientRect().top < 165) cur = i;
      });
      $$(".onpage a").forEach((a, i) =>
        a.classList.toggle("active", i === cur),
      );
      const max = document.documentElement.scrollHeight - innerHeight;
      $(".progress").style.width = $(".prog i").style.width =
        (max > 0 ? Math.min(100, (scrollY * 100) / max) : 0) + "%";
    }
    const style = document.createElement("style");
    style.textContent = "body.reading-edition {\n  margin: 0 !important;\n  padding: 0 !important;\n  background: #fbfbfa !important;\n  color: #24292f !important;\n  display: block !important;\n  --accent: #1f5c99;\n  --teal: #1f5c99;\n  --ec-link: #1f5c99;\n  --ec-ink: #14171a;\n  --ec-paper: #fbfbfa;\n  --paper: #fbfbfa;\n  --panel: #fff;\n  --ink: #14171a;\n  --text: #24292f;\n  --muted: #4b535c;\n  --line: #e3e5e8;\n  --md-default-bg-color: #fbfbfa;\n  --md-default-fg-color: #24292f;\n  --md-typeset-a-color: #1f5c99;\n  --md-code-bg-color: #f4f5f6;\n  --md-code-fg-color: #14171a;\n  --md-default-fg-color--light: #4b535c;\n  color-scheme: light;\n}\necon-reader {\n  display: block;\n  min-width: 0;\n}\necon-reader .original-pages {\n  min-width: 0;\n  max-width: 100%;\n  font:\n    19px/1.65 \"Source Serif 4\",\n    \"Source Serif 4 Variable\",\n    Georgia,\n    serif;\n  overflow-wrap: anywhere;\n}\necon-reader\n  .original-pages\n  :is(\n    .econ-nav,\n    .md-header,\n    .md-tabs,\n    .md-sidebar,\n    .md-top,\n    .md-source,\n    .layout > .sidebar,\n    #quarto-header,\n    #quarto-sidebar,\n    #quarto-margin-sidebar,\n    #quarto-back-to-top,\n    .quarto-title-breadcrumbs,\n    .crumb,\n    .crumbs,\n    .page-head .kicker,\n    .course-kicker,\n    .ec-label:first-child,\n    .hero .eyebrow,\n    .intro > .series,\n    .md-path,\n    .md-footer-meta,\n    .original-intro\n  ) {\n  display: none !important;\n}\necon-reader .original-pages > .top,\necon-reader .original-pages > header[data-pagefind-ignore],\necon-reader .original-pages > .skip {\n  display: none !important;\n}\necon-reader .original-title {\n  position: absolute !important;\n  margin: 0 !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  height: 1px !important;\n  width: 1px !important;\n  white-space: nowrap !important;\n  padding: 0 !important;\n}\necon-reader\n  .original-pages\n  :is(\n    .layout,\n    .frame,\n    .wrap,\n    .md-grid,\n    .md-container,\n    .md-content,\n    .md-content__inner,\n    .md-main,\n    .md-main__inner,\n    .quarto-container,\n    main,\n    main > article,\n    .ec-cover,\n    .ec-opening,\n    .lesson\n  ) {\n  display: block !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  width: 100% !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  grid-template-columns: none !important;\n  min-height: 0 !important;\n}\necon-reader .original-pages .md-content__inner:before,\necon-reader .original-pages .lesson > aside,\necon-reader .original-pages .intro > .label,\necon-reader .original-pages .hero > div:first-child > .label,\necon-reader .original-pages .ec-deck,\necon-reader .original-pages .hero .lead,\necon-reader .original-pages .quarto-title-meta:empty {\n  display: none !important;\n}\necon-reader .original-pages .ec-opening > div:first-child {\n  min-height: 0 !important;\n}\necon-reader .original-pages .ec-cover {\n  border: 0 !important;\n  background: transparent !important;\n}\necon-reader .original-pages .ec-sheet {\n  margin: 22px 0;\n  padding: 20px 24px;\n  background: #fff;\n  border: 1px solid #e3e5e8;\n  box-shadow: none;\n}\necon-reader .original-pages .hero {\n  padding: 0 0 24px;\n  gap: 20px;\n  margin-top: 0;\n}\necon-reader[data-book=\"hub\"] .original-pages .hero {\n  display: block;\n}\necon-reader[data-book=\"hub\"] .original-pages .folder {\n  margin-top: 22px;\n}\necon-reader .original-pages .intro {\n  padding: 0 0 12px;\n  margin: 0;\n}\necon-reader[data-book=\"hub\"] .original-pages > .wrap > .intro {\n  display: none !important;\n}\necon-reader\n  .original-pages\n  :is(.md-typeset, main, main article, main p, main li, .content) {\n  font-family: \"Source Serif 4\", \"Source Serif 4 Variable\", Georgia, serif;\n  font-size: 19px;\n  line-height: 1.65;\n}\necon-reader .original-pages main :is(p, li) {\n  max-width: 100%;\n}\necon-reader .original-pages main :is(h2, h3, h4) {\n  font-family:\n    \"Source Serif 4\", \"Source Serif 4 Variable\", Georgia, serif !important;\n  font-weight: 700 !important;\n  line-height: 1.25 !important;\n  letter-spacing: -0.01em !important;\n  color: #14171a;\n  scroll-margin-top: 45px;\n}\necon-reader .original-pages main h2 {\n  font-size: 30px !important;\n  margin: 40px 0 16px !important;\n}\necon-reader .original-pages main h3 {\n  font-size: 23px !important;\n}\necon-reader .original-pages main :is(code, pre) {\n  font:\n    14px/1.6 \"JetBrains Mono\",\n    \"JetBrains Mono Variable\",\n    monospace;\n}\necon-reader\n  .original-pages\n  :is(\n    pre,\n    table,\n    figure,\n    .cell,\n    .cell-output,\n    .sourceCode,\n    .quarto-layout-panel,\n    .table-responsive\n  ) {\n  min-width: 0;\n  max-width: 100%;\n  overflow-x: auto;\n}\necon-reader .original-pages table {\n  display: block;\n  font:\n    15px/1.6 Inter,\n    system-ui,\n    sans-serif;\n}\necon-reader\n  .original-pages\n  main\n  :is(.admonition, .callout, blockquote, .box, .recap) {\n  border-radius: 8px;\n  border: 1px solid #e3e5e8;\n  border-left: 3px solid #1f5c99;\n  padding: 14px 18px;\n  background: #f4f5f6;\n  color: #24292f;\n  margin: 20px 0;\n}\necon-reader\n  .original-pages\n  main\n  :is(.admonition, .callout, blockquote, .box)\n  :is(p, li),\necon-reader\n  .original-pages\n  :is(\n    .board,\n    .step-head,\n    .pane,\n    .sample,\n    .cast,\n    .places,\n    .tips,\n    .hero .muted,\n    .note,\n    .sheet,\n    .btn,\n    .pager,\n    footer\n  ) {\n  font:\n    15px/1.55 Inter,\n    system-ui,\n    sans-serif;\n}\necon-reader\n  .original-pages\n  :is(\n    a.primary,\n    a.ec-start,\n    a.md-button--primary,\n    a.btn-primary,\n    a.button:not(.continue)\n  ) {\n  background: #1f5c99 !important;\n  color: #fff !important;\n  border: 0 !important;\n  font:\n    600 16px/1.45 Inter,\n    system-ui,\n    sans-serif !important;\n  padding: 10px 16px !important;\n  border-radius: 8px !important;\n}\necon-reader .original-pages main a:not([class]),\necon-reader .original-pages .ec-actions a:not(.ec-start) {\n  color: #1f5c99;\n  text-underline-offset: 4px;\n}\necon-reader .original-pages :is(img, video, svg, textarea, select, input) {\n  max-width: 100%;\n}\necon-reader\n  .original-pages\n  :is(\n    .spread,\n    .sheet,\n    .course-pair,\n    .reading-grid,\n    .folder,\n    .hero > div,\n    .board > div,\n    .card\n  ) {\n  min-width: 0;\n}\necon-reader .original-pages .page-columns {\n  display: block !important;\n}\necon-reader .original-pages .page-columns > * {\n  max-width: 100%;\n  margin-left: 0;\n  margin-right: 0;\n}\necon-reader .original-pages .ec-actions {\n  margin-top: 8px;\n}\necon-reader .original-pages .ec-note {\n  margin-bottom: 10px;\n}\necon-reader .original-pages .ec-sheet img {\n  height: auto;\n}\necon-reader .original-pages .bar {\n  top: 0;\n  background: #fbfbfa !important;\n  max-width: 100%;\n  z-index: 9;\n}\necon-reader.ec-story .side {\n  height: auto;\n  position: static;\n  padding: 0;\n  max-width: 100%;\n  font:\n    14px/1.5 Inter,\n    system-ui,\n    sans-serif;\n}\necon-reader.ec-simulator .shell {\n  display: block;\n  max-width: 100%;\n}\necon-reader.ec-simulator .sidebar {\n  position: static;\n  width: auto;\n  height: auto;\n  background: #f4f5f6;\n  color: #14171a;\n  padding: 14px;\n  border-radius: 10px;\n}\necon-reader.ec-simulator\n  .sidebar\n  :is(.brand, .side-label, .side-bottom, .nav-btn) {\n  color: #24292f;\n}\necon-reader.ec-simulator .nav-btn.active {\n  background: #1f5c99;\n  color: white;\n}\necon-reader.ec-simulator .lesson-nav {\n  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));\n}\necon-reader.ec-simulator .original-pages .lesson[hidden],\necon-reader.ec-simulator .original-pages .lesson:not(.active) {\n  display: none !important;\n}\necon-reader .original-pages .foot {\n  margin-top: 28px;\n}\necon-reader[focused]\n  .original-pages\n  :is(.cards, .hero, .reading-grid, .course-pair, .spread, .opening, .board) {\n  display: block !important;\n}\necon-reader[focused] .original-pages .bar {\n  display: none;\n}\necon-reader .original-pages .md-typeset .md-button {\n  white-space: normal;\n}\n@media (max-width: 859px) {\n  econ-reader .original-pages main :is(p, li) {\n    font-size: 18px;\n  }\n  econ-reader\n    .original-pages\n    :is(\n      .spread,\n      .course-pair,\n      .reading-grid,\n      .opening,\n      .cards,\n      .board,\n      .hero,\n      .ec-opening\n    ) {\n    display: block !important;\n  }\n  econ-reader .original-pages main h2 {\n    font-size: 26px !important;\n  }\n  econ-reader .original-pages .bar {\n    padding: 0 3px;\n  }\n  econ-reader .original-pages main .step-head h3 {\n    font-size: 22px !important;\n  }\n  econ-reader .original-pages .sheet {\n    margin-bottom: 14px;\n  }\n}\n@media print {\n  econ-reader .original-pages :is(footer, .bar, .sidebar, .md-footer, .pager) {\n    display: none !important;\n  }\n  econ-reader .original-pages main p {\n    font-size: 11pt !important;\n  }\n}\necon-reader .original-pages main .ec-numbered::before {\n  content: attr(data-section);\n  display: block;\n  font:\n    500 14px/1.35 \"JetBrains Mono\",\n    monospace;\n  color: #1f5c99;\n  letter-spacing: 0.04em;\n  margin: 0 0 6px;\n}\necon-reader\n  .original-pages\n  :is(\n    .md-typeset > .eyebrow,\n    .ec-opening .ec-label,\n    .hero .eyebrow,\n    .course-home > .eyebrow,\n    .reading-grid .intro > p:first-child\n  ) {\n  display: none !important;\n}\necon-reader.ec-story {\n  max-width: none !important;\n  margin: 0 !important;\n}\necon-reader.ec-story .side {\n  display: block !important;\n}\necon-reader .original-pages main .step .board {\n  font:\n    14px/1.4 system-ui,\n    sans-serif;\n}\necon-reader .original-pages .bar .top-links a {\n  font:\n    600 13px/1.4 system-ui,\n    sans-serif;\n}\necon-reader .original-pages .layout .content {\n  max-width: none;\n  margin: 0;\n}\necon-reader .original-pages .md-typeset .course-sheet img {\n  max-height: 215px;\n  object-fit: contain;\n}\necon-reader .original-pages .reading-grid .paper img {\n  height: auto;\n}\necon-reader .original-pages .md-main__inner {\n  overflow: visible;\n}\necon-reader .original-pages .original-title,\n.reading-edition econ-reader .original-intro {\n  pointer-events: none;\n}\necon-reader .original-pages .page-head {\n  padding: 0;\n  margin: 0;\n}\necon-reader.ec-landing .original-pages .hero > div > p:first-of-type {\n  margin: 0;\n}\n@media (max-width: 859px) {\n  econ-reader.ec-story .original-pages .intro .opening h2 {\n    display: none;\n  }\n  econ-reader.ec-landing .original-pages .hero > div:first-child > .actions {\n    margin: 0 0 6px;\n  }\n}\necon-reader.ec-story .original-pages .intro .opening > div:first-child {\n  display: flex;\n  flex-direction: column;\n}\necon-reader.ec-story .original-pages .intro .opening .start {\n  order: -1;\n  margin: 4px 0 16px;\n}\necon-reader.ec-story .original-pages .intro .opening h2 {\n  font-size: 24px !important;\n  margin: 10px 0 !important;\n}\necon-reader .original-pages main .intro .sample pre {\n  white-space: pre-wrap;\n}\necon-reader .original-pages .sample .ln {\n  white-space: pre-wrap;\n}\necon-reader .original-pages .course-kicker,\necon-reader .original-pages .original-intro {\n  display: none !important;\n}\necon-reader .original-pages .bar .brand {\n  font-family: Inter, system-ui, sans-serif;\n  font-size: 14px;\n}\necon-reader[data-book=\"latex\"] .md-typeset > p:has(+ h1):has(a) {\n  display: none;\n}\necon-reader .original-pages :is(.md-typeset, .content) .headerlink {\n  font-size: 18px;\n  color: #1f5c99;\n}\n@media (max-width: 859px) {\n  econ-reader .original-pages .bar {\n    padding: 6px 0;\n    gap: 4px;\n  }\n  econ-reader.ec-story .original-pages .intro .opening .start {\n    margin-top: 0;\n  }\n}\necon-reader .original-pages .md-typeset .tabbed-set .tabbed-labels {\n  max-width: 100%;\n  margin-inline: 0;\n  padding-inline: 0;\n  overflow-x: auto;\n}\necon-reader .original-pages .md-typeset .tabbed-set {\n  min-width: 0;\n}\necon-reader .original-pages .md-typeset .tabbed-set label {\n  white-space: nowrap;\n}\necon-reader .original-pages .md-typeset .tabbed-content {\n  min-width: 0;\n}\necon-reader .original-pages :is(.admonition-title, .admonition > summary) {\n  padding-left: 40px;\n}\necon-reader .original-pages .original-title {\n  clip: rect(0, 0, 0, 0);\n}\n/* Let Material preserve its high-contrast palette on dark devices. */\nbody.reading-edition[data-md-color-scheme=\"default\"] {\n  --action: #1f5c99;\n  --course-action: #1f5c99;\n}\n@media screen {\n  body.reading-edition[data-md-color-scheme=\"slate\"] {\n    color-scheme: dark;\n    background: #12201f !important;\n    color: #f1f6f4 !important;\n    --paper: #12201f;\n    --sheet: #1b2b29;\n    --panel: #1b2b29;\n    --ink: #f1f6f4;\n    --soft: #bdd0ca;\n    --action: #8adbc6;\n    --line: #405451;\n    --md-default-bg-color: #12201f;\n    --md-typeset-color: #f1f6f4;\n    --md-typeset-a-color: #8adbc6;\n    --md-code-bg-color: #1b2b29;\n    --md-code-fg-color: #f1f6f4;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    econ-reader\n    .original-pages\n    main\n    :is(h2, h3, h4) {\n    color: #f1f6f4;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    econ-reader\n    .original-pages\n    main\n    a:not([class]) {\n    color: #8adbc6;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    econ-reader\n    .original-pages\n    main\n    :is(.admonition, blockquote, .box, .recap) {\n    color: #f1f6f4;\n    background: #1b2b29;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"] .ec-cover {\n    background: #12201f;\n    color: #f1f6f4;\n  }\n  body.reading-edition[data-md-color-scheme=\"slate\"]\n    .ec-cover\n    .ec-actions\n    a:not(.ec-start),\n  body.reading-edition[data-md-color-scheme=\"slate\"] .ec-cover .ec-note {\n    color: #8adbc6;\n  }\n}\n\n/* Story switches and print: keep both views on paper. */\n@media print {\n  econ-reader .original-pages .x-switch :is(.x-a, .x-b) {\n    display: block !important;\n  }\n}\n";
    document.head.append(style);
    const skip = document.createElement("a");
    skip.href = "#";
    skip.className = "skip";
    skip.textContent = "Skip to content";
    skip.onclick = (e) => {
      e.preventDefault();
      const heading = $("#opening h1");
      heading.tabIndex = -1;
      heading.focus();
    };
    $(".book").prepend(skip);
    host.dataset.book = key;
    if (home) host.classList.add("ec-landing");
    if (sim) host.classList.add("ec-simulator");
    if (story) host.classList.add("ec-story");
    if (target && !sim) target.classList.add("original-title");
    if (!sim && canLift && intro === lifted && (own || !home))
      firstP.classList.add("original-intro");
    if (key === "ai" && intro)
      for (const el of all("article p"))
        if (!el.children.length && clean(el.innerText) === intro)
          el.classList.add("original-intro");
    if (story && first(".frame .side")) {
      const side = first(".frame .side");
      side.slot = "story";
      host.append(side);
      $("#library").insertAdjacentHTML(
        "beforeend",
        '<slot name="story"></slot>',
      );
    }
    // Keep native editors, tables, math and event listeners in light DOM.
    const native = document.createElement("div");
    native.className = "original-pages";
    for (const child of Array.from(document.body.children))
      if (!["SCRIPT", "LINK", "STYLE", "NOSCRIPT"].includes(child.tagName))
        native.append(child);
    host.append(native);
    document.body.prepend(host);
    document.body.classList.add("reading-edition");
    if (sim || document.body.hasAttribute("data-wide") || document.querySelector("#source") || (home && key !== "hub"))
      $(".workspace").classList.add("wide");
    addEventListener("scroll", progress, { passive: true });
    addEventListener("resize", progress);
    requestAnimationFrame(() => {
      progress();
      const id = location.hash.slice(1);
      if (id && !sim) {
        const destination = document.getElementById(decodeURIComponent(id));
        if (destination && !destination.classList.contains("original-title"))
          destination.scrollIntoView();
      }
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
