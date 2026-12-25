# Soup roadmap

The plan for growing the site to about 60 soups. The daily task takes the **first 5 unchecked soups** in order, writes them following [recipe-guide.md](recipe-guide.md), and ticks them off here in the same pull request.

**Rules for whoever works from this list:**
- **New families:** a family is added to `src/data/meta.json` only together with its first recipe. Use the slug, title and kind given in the family's heading, and write a one-sentence intro in the style of the existing ones.
- **The first soup** listed under a family is its reference version (`"reference": true`).
- **Swapping soups:** if a soup can't get two decent sources, skip it, mark it `[-]` with a short reason, and take the next one.
- **Stopping:** stop once the site has 60 soups. Stocks and add-ons don't count.
- **Adding to the list:** new ideas go at the end of the relevant family, unchecked.

Soups counted at the start of this list: 16 (15 chicken soups + pho ga).

## מרק עדשים — `lentil-soup` (soup)
- [x] מרק עדשים כתומות — `red-lentil-soup`, local, Israeli (reference)
- [x] מרג'ימק: מרק עדשים טורקי — `mercimek-corbasi`, world, Turkish
- [ ] חרירה: מרק עדשים וחומוס מרוקאי — `harira`, local, Moroccan
- [ ] מרק עדשים ירוקות צרפתי — `french-green-lentil-soup`, world, French
- [ ] דאל שורבה: מרק עדשים הודי — `dal-shorba`, world, Indian

## מרק דלעת — `pumpkin-soup` (soup)
- [x] מרק דלעת — `pumpkin-soup-classic`, local, Israeli (reference)
- [x] מרק דלעת תאילנדי בחלב קוקוס — `thai-pumpkin-coconut-soup`, world, Thai
- [ ] מרק דלעת ובטטה עם ג'ינג'ר — `pumpkin-sweet-potato-ginger-soup`, local, Israeli
- [ ] מרק דלעת חמאתית אמריקאי — `butternut-squash-soup`, world, American

## מרק קובה — `kubbeh-soup` (soup)
- [x] קובה חמוסטה — `kubbeh-hamusta`, local, Kurdish/Iraqi (reference)
- [ ] קובה סלק — `kubbeh-selek`, local, Kurdish
- [ ] קובה במיה — `kubbeh-bamia`, local, Iraqi

## מרק ירקות — `vegetable-soup` (soup)
- [ ] מרק ירקות ביתי — `israeli-vegetable-soup`, local, Israeli (reference)
- [ ] מינסטרונה — `minestrone`, world, Italian
- [ ] מרק בצל צרפתי — `french-onion-soup`, world, French
- [ ] שצ'י: מרק כרוב רוסי — `shchi`, local, Russian
- [ ] בורשט — `borscht`, local, Ukrainian/Russian

## מרק עגבניות — `tomato-soup` (soup)
- [ ] מרק עגבניות קלוי — `roasted-tomato-soup`, local, Israeli (reference)
- [ ] פאפה אל פומודורו — `pappa-al-pomodoro`, world, Italian
- [ ] גספאצ'ו — `gazpacho`, world, Spanish (also in `cold-soups`)
- [ ] סלמורחו — `salmorejo`, world, Spanish (also in `cold-soups`)

## מרק שעועית וקטניות — `bean-soup` (soup)
- [ ] מרק שעועית לבנה — `white-bean-soup`, local, Balkan/Turkish (reference)
- [ ] פסולדה: מרק שעועית יווני — `fasolada`, world, Greek
- [ ] פסטה א פג'ולי — `pasta-e-fagioli`, world, Italian
- [ ] מרק שעועית שחורה קובני — `cuban-black-bean-soup`, world, Cuban
- [ ] מרק אפונה יבשה — `split-pea-soup`, local, Ashkenazi

## מרק בשר — `beef-soup` (soup)
- [ ] מרק גולאש הונגרי — `goulash-soup`, local, Hungarian (reference)
- [ ] מרק בשר תימני — `yemenite-beef-soup`, local, Yemenite
- [ ] גלביטאנג: מרק צלעות קוריאני — `galbitang`, world, Korean
- [ ] פו בו: מרק בקר וייטנאמי — `pho-bo`, world, Vietnamese (family `pho`, also in `beef-soup`)

## מרק פטריות — `mushroom-soup` (soup)
- [ ] מרק פטריות קרמי — `cream-of-mushroom-soup`, local, Israeli (reference)
- [ ] מרק פטריות וגריסים — `mushroom-barley-soup`, local, Ashkenazi

## מרק דגים — `fish-soup` (soup)
- [ ] בויאבז — `bouillabaisse`, world, French (reference)
- [ ] מרק דגים תוניסאי — `tunisian-fish-soup`, local, Tunisian
- [ ] קקביה: מרק דייגים יווני — `kakavia`, world, Greek

## מרקים קרים — `cold-soups` (soup)
- [ ] טרטור: מרק יוגורט ומלפפון בולגרי — `tarator`, local, Bulgarian (reference)
- [ ] חולודניק: מרק סלק קר — `chlodnik`, local, Polish/Lithuanian

## מרקי אטריות אסייתיים — `asian-noodle-soup` (soup)
- [ ] ראמן שויו — `shoyu-ramen`, world, Japanese (reference)
- [ ] מרק מיסו — `miso-soup`, world, Japanese
- [ ] לקסה — `laksa`, world, Malaysian

## מרקי קרם ירקות — `cream-soups` (soup)
- [ ] מרק כרובית — `cauliflower-soup`, local, Israeli (reference)
- [ ] מרק אפונה ונענע — `pea-mint-soup`, world, British
- [ ] מרק ברוקולי — `broccoli-soup`, local, Israeli
- [ ] ויסוואז — `vichyssoise`, world, French (also in `cold-soups`)
