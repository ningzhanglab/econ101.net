# Econ101 design ownership

The shared package uses the owner-approved 2.8.3 visual design on every page. The root homepage uses the kit's Home layout with its own text, which the owner has not replaced. Edit that text in src/pages/index.astro and keep the kit's markup.

For content work, keep the approved design fixed. Select and combine components from the library, supply content and use documented options. Do not edit shared CSS, scripts, tokens, icons, typography, layouts or navigation, add overrides or create competing widgets. Request missing functionality from the hub maintainer. Only perform a design change with explicit owner authorization. These rules apply to course snapshots as well.

Read design-system/SPEC.md and design-system/README.md for component use and limits. Keep questions optional, ungraded and unselected by default. Preserve the section search, native simulations, no-script article text and old links. Never edit the generated deploy branch.

Fix an isolated issue in the affected lesson's content, markup, example or legacy selector. Do not adjust a template or add shared overrides to solve one page's problem. Before proposing a shared correction, reproduce the same issue on distinct pages, identify the common cause and add regression coverage for those pages. Tool agents still need to send such findings to the central maintainer.

## Template only

Do not publish any page design or layout that the kit does not have. Components may be chosen and combined freely, within the limits in SPEC.md. The logo is the one in design-system/logo. `lesson/strict.py` compares every published page with the kit and stops the build, here and in the five courses. If it reports a class or an element, change the content or use a kit component. Extend its list of hooks only for a reviewed teaching activity.

Each course uses Overview, Quick Start, Beginner, Intermediate, Advanced, Examples and Reference. Edit paths and levels in the course's econ101.catalog.json. The shared course_order in lesson/build.py resolves overlaps, landing pages and numbered sequences for both the hub and standalone builds.

Keep sidebar group labels as plain text in the template’s `<p class="group">`. Put chapter links in the chapter list only.
