# Cutover and rollback

The cutover took place on 2026-12-30 with merge commit `1f55fa3`. The deployment before it was `deploy` a2f1df5.

**Merging this branch into `main` publishes the site.** The workflow on `main` copies the build that passed to `deploy`, and Cloudflare Pages serves it. No Cloudflare or DNS setting changes.

## Before

1. Push the branch and open a pull request. Wait for every job, and look at the `econ101` artifact. This is the first run on GitHub.
2. Check that nothing moved since the import. Compare the newest commit of each repository with [source-revisions.json](source-revisions.json):

   ```sh
   for r in For-Beginner-AI-as-RA-setup Github-for-Beginners Markdown-for-Beginners Python-for-Beginners LaTeX-for-Beginners econ101.net; do echo "$r $(git ls-remote https://github.com/ningzhanglab/$r refs/heads/main)"; done
   ```

   Bring in a later course change with `git subtree merge --prefix=courses/python <commit>` after fetching that commit. Merge a later change on `main` into the branch. Then run the checks again.
3. Write down the current production deployment in Cloudflare Pages. It should be `deploy` a2f1df5 or newer.

## Cutover

4. Merge with **Create a merge commit**. *Squash and merge* and *Rebase and merge* would throw away the history of the five courses. Recent pull requests here were squashed, so check the button.
5. Watch the run on `main` until **publish** is done.
6. Open `/`, `/start/`, `/course/`, `/search/?q=merge`, one lesson of each course, `/github/course.html`, one notebook download, and `/about/`. `/course-versions.json` must name the merge commit and say `"modified": false`.
7. Start the workflow of one old course repository by hand. It must still accept the design release.
8. Freeze the old repositories and move the Python addresses ([steps 1 and 2](compatibility.md#retire-them-in-four-steps)).

## Rollback

1. In Cloudflare Pages, restore the deployment from step 3. Readers see the old site at once.
2. Revert the merge, or the next daily run publishes the new site again:

   ```sh
   git switch -c rollback main
   git revert -m 1 <merge commit>
   ```

   Open a pull request and merge it. The old build then runs again from the five repositories, which were never changed. If you had already added step 2 of the retirement plan, revert that first.
3. To try again later, revert the revert. Merging the old branch a second time would bring nothing back.
