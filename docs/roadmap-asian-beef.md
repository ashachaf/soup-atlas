# Asian and beef soup roadmap

A second list, worked by its own daily task: beef stock, the soups built on it, and Asian soups. The task takes the **first 5 unchecked items** in order, writes them following [recipe-guide.md](recipe-guide.md), and ticks them off here in the same pull request. The rules at the top of [roadmap.md](roadmap.md) apply here too.

**Extra rules for this list:**
- **Stocks first:** beef stock and dashi are stocks, in the existing `stocks` family. They don't count as soups and get an empty `character`. Add a matching ingredient (`beef-stock`, `dashi`) to `src/data/ingredients.json` with `"cat": "בסיסים"` and `"recipe"` pointing at the stock's slug.
- **Using the stocks:** soups below that are made with beef stock or dashi list that ingredient, so their pages link to the stock recipe.
- **Two families:** an Asian beef soup goes in the family shown and is cross-listed with `alsoIn`.

## Stocks — `stocks` (stock)
- [ ] ציר בקר — `beef-stock`, local, Israeli
- [ ] דאשי: ציר יפני — `dashi`, world, Japanese

## מרק בשר — `beef-soup` (soup)
- [ ] מרק בשר וירקות — `beef-vegetable-soup`, local, Israeli (reference)
- [ ] מרק גולאש הונגרי — `goulash-soup`, local, Hungarian
- [ ] מרק בשר תימני — `yemenite-beef-soup`, local, Yemenite
- [ ] מרק בקר וגריסים — `beef-barley-soup`, local, Ashkenazi

## מרקים אסייתיים — `asian-soup` (soup)
- [ ] ראמן שויו — `shoyu-ramen`, world, Japanese (reference)
- [ ] פו בו: מרק בקר וייטנאמי — `pho-bo`, world, Vietnamese (family `pho`, also in `beef-soup`)
- [ ] מרק מיסו — `miso-soup`, world, Japanese
- [ ] מרק אטריות בקר טייוואני — `taiwanese-beef-noodle-soup`, world, Taiwanese (also in `beef-soup`)
- [ ] גלביטאנג: מרק צלעות קוריאני — `galbitang`, world, Korean (also in `beef-soup`)
- [ ] מרק חמוץ־חריף סיני — `hot-and-sour-soup`, world, Chinese
- [ ] מרק וונטון — `wonton-soup`, world, Chinese
- [ ] טום יאם — `tom-yum`, world, Thai
- [ ] לקסה — `laksa`, world, Malaysian
- [ ] סולונגטאנג: מרק עצמות בקר קוריאני — `seolleongtang`, world, Korean (also in `beef-soup`)
- [ ] קימצ'י ג'יגה — `kimchi-jjigae`, world, Korean
