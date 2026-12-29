# Asian and beef soup roadmap

A second list, worked by its own daily task: beef stock, the soups built on it, and Asian soups. The task takes the **first 5 unchecked items** in order, writes them following [recipe-guide.md](recipe-guide.md), and ticks them off here in the same pull request. The rules at the top of [roadmap.md](roadmap.md) apply here too.

**Extra rules for this list:**
- **Stocks first:** beef stock and dashi are stocks, in the existing `stocks` family. They don't count as soups and get an empty `character`. Add a matching ingredient (`beef-stock`, `dashi`) to `src/data/ingredients.json` with `"cat": "בסיסים"` and `"recipe"` pointing at the stock's slug.
- **Using the stocks:** soups below that are made with beef stock or dashi list that ingredient, so their pages link to the stock recipe.
- **Two families:** an Asian beef soup goes in the family shown and is cross-listed with `alsoIn`.

## Stocks — `stocks` (stock)
- [x] ציר בקר — `beef-stock`, local, Israeli
- [x] דאשי: ציר יפני — `dashi`, world, Japanese

## מרק בשר — `beef-soup` (soup)
- [x] מרק בשר וירקות — `beef-vegetable-soup`, local, Israeli (reference)
- [x] מרק גולאש הונגרי — `goulash-soup`, local, Hungarian
- [x] מרק בשר תימני — `yemenite-beef-soup`, local, Yemenite
- [x] מרק בקר וגריסים — `beef-barley-soup`, local, Ashkenazi

## מרקים אסייתיים — `asian-soup` (soup)
- [x] ראמן שויו — `shoyu-ramen`, world, Japanese (reference)
- [x] פו בו: מרק בקר וייטנאמי — `pho-bo`, world, Vietnamese (family `pho`, also in `beef-soup`)
- [x] מרק מיסו — `miso-soup`, world, Japanese
- [x] מרק אטריות בקר טייוואני — `taiwanese-beef-noodle-soup`, world, Taiwanese (also in `beef-soup`)
- [x] גלביטאנג: מרק צלעות קוריאני — `galbitang`, world, Korean (also in `beef-soup`)
- [x] מרק חמוץ־חריף סיני — `hot-and-sour-soup`, world, Chinese
- [x] מרק וונטון — `wonton-soup`, world, Chinese
- [x] טום יאם — `tom-yum`, world, Thai
- [x] לקסה — `laksa`, world, Malaysian
- [x] סולונגטאנג: מרק עצמות בקר קוריאני — `seolleongtang`, world, Korean (also in `beef-soup`)
- [x] קימצ'י ג'יגה — `kimchi-jjigae`, world, Korean

## More Asian soups — `asian-soup` (soup)
Write each one the way it's made in its home country, with pork, seafood or fish sauce where the original has them, and put the kosher swap in a `גרסה כשרה:` tip.
- [ ] טונג'ירו: מרק מיסו עם חזיר וירקות שורש — `tonjiru`, world, Japanese
- [ ] יוקגאג'אנג: מרק בקר חריף קוריאני — `yukgaejang`, world, Korean (also in `beef-soup`)
- [ ] בון בו הואה: מרק אטריות בקר חריף — `bun-bo-hue`, world, Vietnamese (also in `beef-soup`)
- [ ] סינינגאנג: מרק חמוץ פיליפיני עם תמרינדי — `sinigang`, world, Filipino
- [ ] סוטו איאם: מרק עוף אינדונזי בכורכום — `soto-ayam`, world, Indonesian (family `chicken-soup`, also in `asian-soup`)
- [ ] מרק אטריות בקר מלנז'ואו — `lanzhou-beef-noodle-soup`, world, Chinese (also in `beef-soup`)
- [ ] קאו סוי: מרק קארי ואטריות מצפון תאילנד — `khao-soi`, world, Thai
- [ ] מיוקגוק: מרק אצות קוריאני — `miyeokguk`, world, Korean (also in `beef-soup`)
- [ ] ראסאם: מרק עגבניות ותמרינדי מדרום הודו — `rasam`, world, Indian
- [ ] באק קוט טה: מרק צלעות ותבלינים — `bak-kut-teh`, world, Malaysian
- [ ] קאנה צ'ואה: מרק דג חמוץ וייטנאמי — `canh-chua`, world, Vietnamese
- [ ] סונדובו ג'יגה: תבשיל טופו רך חריף — `sundubu-jjigae`, world, Korean
- [ ] בולאלו: מרק עצם מח פיליפיני — `bulalo`, world, Filipino (also in `beef-soup`)
- [ ] מרק אודון קיטסונה — `kitsune-udon`, world, Japanese
- [ ] מוליגטוני: מרק עדשים וקארי אנגלו־הודי — `mulligatawny`, world, Indian (also in `lentil-soup`)
