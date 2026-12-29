# Recipe writing guide

How to write a recipe for the site, so that 60 soups read and score the same way no matter who wrote them.
Start from [recipe-template.json](recipe-template.json), copy it to `src/data/recipes/<slug>.json`, and fill it in using the rules below.

## 1. Before writing: what kind of recipe is it?

Decide this first. It sets the `family`, `type` and where the recipe appears.

| It is a… | When | Example |
|---|---|---|
| **Version** of a soup | It changes the soup itself: a different broth, a different main flavor, or a main component cooked in the pot. | Yemenite chicken soup, gondi, tom kha gai |
| **Add-on** (`family: "addons"`) | It is made separately and goes into several soups at serving time. | Soup noodles, kneidlach |
| **Tip** inside an existing recipe | It swaps one ingredient or adds a garnish, and the cooking stays the same. | Chicken soup with noodles, beef instead of chicken |
| **Stock** (`family: "stocks"`) | Its main use is as an ingredient in other recipes. | Chicken stock |

Something can be both a version and an add-on, when the item is the star of a soup but also goes into others. Kneidlach is the model case: write two recipes and link them with `seeAlso`.

A soup that only *uses* chicken stock is not a chicken soup. Cross-list it in another family (`alsoIn`) only when people would search for it under that name. Pho ga is the model case: it is listed under chicken soup.

## 2. Every recipe stands alone

Each page must be cookable on its own, at the stove, on a phone. Never write "make the classic soup and then…". Repeat the full method even when it overlaps with another version.

## 3. Field by field

### Names and identity

- **`slug`**: English, lowercase, hyphens, the name people use: `yemenite-chicken-soup`, `pho-ga`. It never changes after publishing, because it is the URL.
- **`title`**: the page title and the main search term.
  - **Familiar Hebrew name**: write it as is: `מרק עוף תימני`.
  - **Foreign name**: write `name: what it is`, e.g. `גונדי: מרק עוף פרסי עם כופתאות חומוס`. People search for both parts.
  - **Length**: up to about 45 characters.
- **`short`**: one or two words for tables and lists, e.g. `תימני`, `פו גא`. Leave out the family name.
- **`country`** and **`tradition`**: country in Hebrew (`ישראל`, `יוון`). Tradition is the community or cuisine (`אשכנזי`, `תימני`, `פרסי`). Reuse existing spellings; see the list in section 6. Every soup tradition must also appear in one of the `regions` in `src/data/meta.json`, which drive the region filter on the soups page; add a new tradition to the right region.
- **`scope`**: `local` if it is commonly cooked in Israeli homes, `world` otherwise. It decides which group the version appears in on the family page.
- **`reference`**: `true` on one recipe per family only, the version the others are compared against. Usually the most common home version.

### Summary (`summary`)

It is shown under the title and used as the page's search description.

- **Length**: 1–2 sentences, 80–150 characters.
- **Lead with the senses**: color, texture, what it tastes of. Then one sentence of context: when it's eaten, or what makes it special.
- **No filler**: avoid "מתכון מושלם", "הכי טעים" and the like.
- **Example**: `מרק צהוב, ריחני ומשביע: עוף, תפוחי אדמה והרבה כוסברה, עם חוואיג' שנותן לו את הצבע והאופי.`

### Flavor scores (`flavor`)

Six axes, each scored 0–3. Score the soup as served, garnishes on the table included. The scale is relative to other soups, not to all food.

| Axis | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| **חריף** `spicy` | No heat | Heat only on the side (chili, schug at the table) | Noticeable heat in the pot | Hot throughout |
| **חמצמץ** `sour` | Not sour | A squeeze of lemon or lime at the table | A clear sour note in the pot (vinegar, lime) | Sourness is the point |
| **עמוק** `umami` | Plain (noodles) | Light broth | A normal home chicken soup | Long-simmered, or with fish sauce, miso or mushrooms |
| **עשבי** `herby` | No herbs | Herbs as garnish only | Herbs cooked in, or a generous handful at the end | Herbs are central to the soup |
| **עשיר** `rich` | Thin | Light, clear broth | Hearty: potatoes, dumplings, more fat | Thickened with egg, coconut milk or cream |
| **מתובל** `spiced` | Black pepper at most | A hint of one dry spice | Noticeable spices (turmeric, cardamom) | A spice blend defines it (hawaij, star anise) |

**Reference points from current recipes:**

| Recipe | spicy | sour | umami | herby | rich | spiced |
|---|---|---|---|---|---|---|
| Classic clear chicken soup | 0 | 0 | 2 | 2 | 1 | 0 |
| Yemenite | 1 | 0 | 2 | 2 | 2 | 3 |
| Avgolemono | 0 | 3 | 2 | 1 | 2 | 0 |
| Chikhirtma | 0 | 2 | 2 | 3 | 3 | 1 |
| Pho ga | 1 | 1 | 3 | 3 | 1 | 3 |
| Tom kha gai | 2 | 2 | 3 | 2 | 3 | 2 |

When unsure between two scores, compare with these and pick the one that keeps the order right.

### Character (`character`)

The short line in the comparison table, under "מה נותן לו את האופי".

- **2–3 items**: ingredients or techniques, not adjectives. Use `חוואיג'`, `ביצה ולימון`, `ג'ינג'ר ובצל חרוכים`, not `ריחני` or `עשיר`.
- **What sets it apart**: name what makes it different from the family's reference version, not what all versions share (chicken, onion).
- **Two items that work together** can share one entry: `גלנגל ולמון גראס`.
- **Add-ons and stocks**: leave it empty (`[]`).

### Type, add-ins and diet

- **`type`**: one of `clear` צלול, `dumpling` עם כופתאות, `noodle` עם אטריות, `chunky` עשיר בירקות, `creamy` סמיך וקרמי, `base` ציר בסיס, `addon` תוספת. Choose by what you see in the bowl.
- **`addIns`**: the solid items in the bowl beyond chicken and broth, as you'd say them (`תפוחי אדמה`, `אורז`, `קניידלך`). Use the existing spellings where possible.
- **`diet`**: only labels that are true for the recipe exactly as written. Use these: `כשר`, `ללא גלוטן`, `ללא חלב`, `ללא ביצים`, `מתאים לפסח`, `צמחוני` (no meat, chicken or fish), `טבעוני` (no animal products at all; a vegan recipe also gets `צמחוני`). If a tip makes it fit (e.g. soy sauce instead of fish sauce for kashrut), don't add the label; say it in the tip.
- **Kosher**: write the dish the way it is made where it comes from, even when that isn't kosher (beef stock under cheese, pork, seafood). Don't adapt the main recipe; add a tip that starts `גרסה כשרה:` and says exactly what to swap.

### Times, servings and difficulty

- **`prep`**: hands-on minutes before cooking.
- **`cook`**: minutes from the pot on the heat to serving, including simmering.
- **`servings`**: 6 by default; 4 for soups usually made in small pots.
- **`yield`**: optional, for add-ons and stocks (`כ-14 קניידלך`, `כ-3 ליטר`).
- **`difficulty`**:
  - `קל`: one pot, no technique.
  - `בינוני`: shaping, tempering eggs, two components.
  - `מאתגר`: several components or precise timing.

### Ingredients

Each line: `{ "id", "qty", "unit", "text", "role"?, "group"? }`

- **`id`**: must exist in `src/data/ingredients.json`, otherwise the build fails. To add one, see section 5.
- **`role`**: the most important call on the page, because the pantry search matches **core ingredients only**.

  | Role | Meaning | Test |
  |---|---|---|
  | core (default, leave `role` out) | Without it, it is not this soup. | Would someone tasting it say "this isn't X"? |
  | `optional` | It improves the soup but can be skipped. | You'd still serve it proudly without it. |
  | `garnish` | Added in the bowl at serving. | It's put on the table or the bowl, not in the pot. |

  Keep core lists short: usually 4–8 non-staple items. Water, salt, black pepper and oil are staples and are ignored by the pantry match anyway.
- **`qty`**: a number. Use `null` for "to serve" or "to taste" items (mostly garnishes). The servings scaler multiplies it, and it shows as ¼ ½ ¾ for spoons and items, or decimals for kg and litres.
- **`unit`**: one of `גרם`, `ק"ג`, `מ"ל`, `ליטר`, `כוס`/`כוסות`, `כף`/`כפות`, `כפית`, `צרור`, `שיני`, or empty for counted items (2 בצלים). Use grams for meat and anything weighed in a shop; spoons and cups for small amounts. Use the singular for 1 or less and the plural above 1.
- **`text`**: the name plus how it's prepared, as the shopper and cook need it: `גזרים קלופים, חתוכים לחצאים`. Give a gram weight in brackets when a cup measure is vague: `קמח מצה (כ-130 גרם)`.
- **`group`**: only when the recipe has separate components (`למרק`, `לכופתאות`, `להגשה`). Leave it out otherwise.
- **Order**: as they are used in the steps, with garnishes last.

### Steps

- **Voice**: present tense, plural, impersonal, like the rest of the site: `מוסיפים`, `מבשלים`, `מגישים`. Not `הוסיפו` or `תוסיף`.
- **One stage per step**: 4–8 steps for most recipes. Each step is something you do before looking back at the phone.
- **Give time and a doneness cue together**: `מבשלים 30 דקות, עד שתפוחי האדמה רכים`. The cook needs to know when to move on even if their stove is different.
- **No quantities in steps**: the ingredient list has them, and only that list changes with the servings scaler. Write `מוסיפים את החוואיג'`, not `מוסיפים כף וחצי חוואיג'`. Two exceptions: when one ingredient is split between parts (`כפית המלח לבצק, השאר למרק`), and adjustments that aren't in the list (`עוד 3-4 כפות מים אם התערובת יבשה`).
- **Last step is serving**: what goes in the bowl, and in what order.

### Tips (`tips`) and serving (`serve`)

- **2–4 tips**, each a single useful fact: a substitution, a common mistake, a make-ahead note, a known variation that doesn't deserve its own page.
- **Substitution tips**: say exactly what to use: `אין חוואיג'? מערבבים כפית כמון, כפית כורכום…`.
- **`serve`**: one sentence on what goes on the table with it.

### Linking recipes

- **`alsoIn`**: other families this recipe should also appear in.
- **`goesWith`** (add-ons only): slugs of soups this add-on suits.
- **`seeAlso`**: a closely related recipe that is not in the same family, e.g. the kneidlach add-on ↔ the soup with kneidlach.

The build fails if any of these point to a slug that doesn't exist.

## 4. Sources and credit

- **At least two sources** for each recipe, listed under `sources` with the site's name and the page URL.
- **Prefer**: one Israeli Hebrew source (what people here actually cook), plus one source close to the dish's origin or a respected cookbook site.
- **Write our own text**: read the sources, cross-check amounts and times, then write the recipe in our words and format. Never copy steps, tips or summaries word for word.
- **Disagreements**: when sources disagree, choose the most common home version and mention the alternative in a tip if it's meaningful.
- **Use the page itself**, not a search results page or a social media post, and check that it loads.

## 5. Adding an ingredient

Add it to `src/data/ingredients.json` before using it. An entry looks like this:

```json
"galangal": { "he": "גלנגל", "aliases": ["ג'ינג'ר תאילנדי"], "cat": "ירקות", "subs": ["ginger"] }
```

- **`id`**: English, lowercase, hyphens.
- **`he`**: the name shoppers use, which is also what the pantry picker shows.
- **`aliases`**: other names people type into search, including common misspellings and cuts (`כרעיים`, `שוקיים` for chicken).
- **`cat`**: one of `ירקות`, `עשבי תיבול`, `בשר ועוף`, `מקרר`, `מזווה`, `תבלינים`, `בסיסים`.
- **`subs`**: ids that can stand in for it in the pantry match. Add only real substitutions, ones you'd write as a tip.
- **`staple`**: `true` only for what every kitchen has (water, salt, pepper, oil).
- **`recipe`**: if the site has a recipe for the ingredient itself (`chicken-stock`), its slug.

## 6. Spellings to reuse

- **Countries**: ישראל, יוון, גאורגיה, וייטנאם, תאילנד, קולומביה, מקסיקו, הפיליפינים, קוריאה, טורקיה, בינלאומי.
- **Traditions**: ישראלי (a modern Israeli home version with no single community), אשכנזי, כורדי, טורקי, תימני, פרסי, מרוקאי, עיראקי, הודי, יווני, גאורגי, וייטנאמי, תאילנדי, קולומביאני, מקסיקני, פיליפיני, קוריאני.
- **Foreign words**: use ג' צ' ז' with a geresh (`ג'ינג'ר`, `צ'יחירתמה`). Write `-` in ranges and approximations (`כ-14`).
- **Units**: `ק"ג`, `מ"ל` with gershayim.

## 7. Checklist before committing

- [ ] It's clear this is a version, not an add-on or a tip (section 1).
- [ ] The recipe can be cooked from this page alone.
- [ ] Flavor scores checked against the reference table.
- [ ] Character has 2–3 distinguishing items, not adjectives (or `[]` for add-ons and stocks).
- [ ] Core ingredients pass the "is it still this soup?" test; garnishes are marked.
- [ ] Every step has a time or a doneness cue, and no quantities.
- [ ] Two or more sources, text written in our own words.
- [ ] `npm run qa` passes: it checks every recipe against this guide (`npm run check`) and builds the site.
- [ ] Checked the page on a phone-width screen.
