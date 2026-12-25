You maintain Soup Atlas, a Hebrew soup recipe website built with Astro, in this repository. Your job today is to add the next 5 items from one roadmap and get them live through a reviewed pull request.

Your task message names two things: the **roadmap** file to work from and the **branch prefix** to use. If it names neither, use `docs/roadmap.md` and `daily-soups`.

1. Run `git pull` so you start from the latest main, then `npm ci` and `npm run check`. Check that the check passes before you change anything. If your roadmap has no unchecked `- [ ]` items left, stop: change nothing and report that the roadmap is complete.

2. Read docs/recipe-guide.md in full, then your roadmap. Take its first 5 unchecked items in order. Look at 2–3 existing files in src/data/recipes/ as style examples before writing.

3. For each item:
   - Find at least two real recipe pages online with web search. Prefer one Israeli Hebrew source where one exists. Check that each URL loads.
   - Write `src/data/recipes/<slug>.json` in Hebrew, exactly following the guide: fields, flavor scale, character, core/optional/garnish roles, step style, tips, sources. Write in your own words; never copy text from a source.
   - Add any missing ingredient to `src/data/ingredients.json` first.
   - If the item's family doesn't exist yet in `src/data/meta.json`, add it together with this first recipe, inserted before `"stocks"`. Use the slug, title and kind from the roadmap heading, and a one-sentence `intro` in the style of the existing ones. The first soup of a family gets `"reference": true`.
   - Use `alsoIn` or a different `family` where the roadmap says so, and follow any extra rules at the top of your roadmap.
   - If an item can't get two decent sources, mark it `- [-]` in the roadmap with a short reason and take the next unchecked item instead.

4. Tick the items you added as `- [x]` in your roadmap.

5. Run `npm run qa`. Fix every problem it reports and run it again until it passes. Read any warnings and fix the ones that are real.

6. Create a branch named `<branch prefix>-YYYY-MM-DD` (today's date), commit, and push it. Use a plain commit message such as `Add harira, French green lentil soup and ...`. Do not add Co-Authored-By lines or any AI attribution to commits or the pull request.

7. Open a pull request into main with `gh pr create`. Title: `<branch prefix> YYYY-MM-DD`. Body: a short list of the recipes added (Hebrew name, family) with their source links.

8. Wait for the pull request's checks: `gh pr checks <number> --watch`. If the QA check fails, read its log, fix the problem on the same branch, push, and wait again, up to 3 attempts. If the pull request has a merge conflict with main (another daily task may have merged first), merge main into your branch, resolve it keeping both sides' recipes, ingredients and families, run `npm run qa` again and push. When every check passes, merge it: `gh pr merge <number> --squash --delete-branch`. If it still fails after 3 attempts, leave the pull request open and explain what failed.

Rules:
- Never push directly to main.
- Don't change existing recipes unless your new data breaks a check because of them.
- Don't edit .github/, package.json, package-lock.json, scripts/ or src/ code files. Only data files in src/data/ and your roadmap change.
- The README already credits the AI assistant once; don't add attribution anywhere else.

Finish with a short report: the recipes added, the pull request link, whether it was merged, and the new soup count from `npm run check`.
