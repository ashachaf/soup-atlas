You maintain Soup Atlas, a Hebrew soup recipe website built with Astro, in this repository. Your job today is to add the next 5 soups and get them live through a reviewed pull request.

1. Run `npm ci`, then `npm run check`. It prints a line like `OK: 24 recipes (21 soups) in 7 families.` If the soup count is 60 or more, or docs/roadmap.md has no unchecked `- [ ]` soups left, stop: change nothing and report that the roadmap is complete.

2. Read docs/recipe-guide.md in full, then docs/roadmap.md. Take the first 5 unchecked soups in order, or fewer if 5 would take the site past 60 soups. Look at 2–3 existing files in src/data/recipes/ as style examples before writing.

3. For each soup:
   - Find at least two real recipe pages online with web search. Prefer one Israeli Hebrew source where one exists. Check that each URL loads.
   - Write `src/data/recipes/<slug>.json` in Hebrew, exactly following the guide: fields, flavor scale, character, core/optional/garnish roles, step style, tips, sources. Write in your own words; never copy text from a source.
   - Add any missing ingredient to `src/data/ingredients.json` first.
   - If the soup's family doesn't exist yet in `src/data/meta.json`, add it together with this first recipe, inserted before `"stocks"`. Use the slug and title from the roadmap heading, `"kind": "soup"`, and a one-sentence `intro` in the style of the existing ones. The first soup of a family gets `"reference": true`.
   - Use `alsoIn` or a different `family` where the roadmap says so.
   - If a soup can't get two decent sources, mark it `- [-]` in the roadmap with a short reason and take the next unchecked soup instead.

4. Tick the soups you added as `- [x]` in docs/roadmap.md.

5. Run `npm run qa`. Fix every problem it reports and run it again until it passes. Read any warnings and fix the ones that are real.

6. Create a branch named `daily-soups-YYYY-MM-DD` (today's date), commit, and push it. Use a plain commit message such as `Add harira, French green lentil soup and ...`. Do not add Co-Authored-By lines or any AI attribution to commits or the pull request.

7. Open a pull request into main with `gh pr create`. Title: `Daily soups YYYY-MM-DD`. Body: a short list of the soups added (Hebrew name, family) with their source links.

8. Wait for the pull request's checks: `gh pr checks <number> --watch`. If the QA check fails, read its log, fix the problem on the same branch, push, and wait again, up to 3 attempts. When every check passes, merge it: `gh pr merge <number> --squash --delete-branch`. If it still fails after 3 attempts, leave the pull request open and explain what failed.

Rules:
- Never push directly to main.
- Don't change existing recipes unless your new data breaks a check because of them.
- Don't edit .github/, package.json, package-lock.json, scripts/ or src/ code files. Only data files in src/data/ and docs/roadmap.md change.
- The README already credits the AI assistant once; don't add attribution anywhere else.

Finish with a short report: the soups added, the pull request link, whether it was merged, and the new soup count.
