# Econ101 design ownership

## Owner rule for every AI agent — preserve the approved template

**Fit content to the template. Only the project owner can authorize a change to the template, page design, structure or behavior.** This applies to every page, preview, standalone build and integrated build, including changes made indirectly through generators, importers, configuration, scripts or prompts. Pass this rule to any agent you delegate to.

- **What you can change.** Write, shorten, split or reorder teaching content within the existing content slots. Choose, repeat and combine components from the approved Econ101 library as the lesson needs. Use their documented options and limits in `SPEC.md`. Preserve existing teaching interactions, including simulations and charts, inside the lesson body.
- **What stays fixed.** Keep the approved page skeleton, element hierarchy, order and roles. Preserve the header, navigation, sidebar, progress bar, article and notes regions, section links, controls, Previous/Next and footer behavior. Do not add a new region, wrapper, menu, link row, widget or page layout. Keep typography, spacing, colors, icons, logo, favicon and responsive behavior unchanged. Do not introduce CSS, inline styles, script overrides or local template forks to work around these limits.
- **Content and structure are separate.** A request to change a directory, label, lesson order or destination authorizes only the requested content or data edits. For example, a plain group heading must stay plain text. Do not turn it into a link, button or accordion. Using approved tags and classes in a new arrangement can still violate the template.
- **Permission must be explicit and specific.** A request to improve usability, fix a problem, update content, merge or publish does not authorize a redesign. Neither a repeated issue nor a passing build grants permission. If the content still cannot fit, describe the limitation and the exact change needed. Leave that part unchanged until the owner explicitly approves it. Continue independent content work. Implement only the approved change in the central `ningzhanglab/econ101.net` template or renderer. Course repositories consume the official release.
- **Check the rendered result.** For page changes, compare affected pages with the approved template on desktop and mobile. Check structure, appearance and click behavior, including the mobile menu. Revert any unapproved design changes you introduced. Never weaken a check to accept a deviation. Report the checks run, anything unverified and the scope of any owner-approved exception.


The shared package uses the owner-approved 2.8.3 visual design on every page. The root homepage uses the kit's Home layout with its own text, which the owner has not replaced. Edit that text in src/pages/index.astro and keep the kit's markup.

Read design-system/SPEC.md and design-system/README.md for component use and limits. Keep questions optional, ungraded and unselected by default. Preserve the section search, native simulations, no-script article text and old links. Never edit the generated deploy branch.

Fix an isolated issue in the affected lesson's content, markup, example or legacy selector. Do not adjust a template or add shared overrides to solve one page's problem. Before proposing a shared correction, reproduce the same issue on distinct pages, identify the common cause and add regression coverage for those pages. Tool agents still need to send such findings to the central maintainer.

## Template only

Do not publish any page design or layout that the kit does not have. Components may be chosen and combined freely, within the limits in SPEC.md. The logo is the one in design-system/logo. `lesson/strict.py` compares every published page with the kit and stops the build, here and in the five courses. If it reports a class or an element, change the content or use a kit component. Extend its list of hooks only for a reviewed teaching activity.

Each course uses seven regular chapter entries in the template’s `ol.chapters` list. These are Overview, Quick Start, Beginner, Intermediate, Advanced, Examples and Reference. The owner approved one optional entry, Work with AI, between Advanced and Examples. It appears only when the course's catalog lists its pages in `paths["work-with-ai"]`. Edit paths and levels in the course's econ101.catalog.json. The shared course_order in lesson/build.py resolves overlaps, landing pages and numbered sequences for both the hub and standalone builds.

Use the existing chapter link pattern for each inactive entry. Open its first page and show only the current chapter’s lessons and current page’s section links. Plain group captions (`p.group`) are not navigation. Never use them in place of these seven chapter entries.
