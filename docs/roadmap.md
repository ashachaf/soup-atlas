# Soup roadmap

The main plan for growing the site. Asian soups, beef stock and beef soups have their own list, [roadmap-asian-beef.md](roadmap-asian-beef.md), worked by a second daily task. The daily task takes the **first 5 unchecked soups** in order, writes them following [recipe-guide.md](recipe-guide.md), and ticks them off here in the same pull request.

**Rules for whoever works from this list:**
- **New families:** a family is added to `src/data/meta.json` only together with its first recipe. Use the slug, title and kind given in the family's heading, and write a one-sentence intro in the style of the existing ones.
- **The first soup** listed under a family is its reference version (`"reference": true`).
- **Swapping soups:** if a soup can't get two decent sources, skip it, mark it `[-]` with a short reason, and take the next one.
- **Stopping:** the task stops once every soup on this list is ticked or skipped.
- **Adding to the list:** new ideas go at the end of the relevant family, unchecked.

Soups counted at the start of this list: 16 (15 chicken soups + pho ga).

## מרק עדשים — `lentil-soup` (soup)
- [x] מרק עדשים כתומות — `red-lentil-soup`, local, Israeli (reference)
- [x] מרג'ימק: מרק עדשים טורקי — `mercimek-corbasi`, world, Turkish
- [x] חרירה: מרק עדשים וחומוס מרוקאי — `harira`, local, Moroccan
- [x] מרק עדשים ירוקות צרפתי — `french-green-lentil-soup`, world, French
- [x] דאל שורבה: מרק עדשים הודי — `dal-shorba`, world, Indian

## מרק דלעת — `pumpkin-soup` (soup)
- [x] מרק דלעת — `pumpkin-soup-classic`, local, Israeli (reference)
- [x] מרק דלעת תאילנדי בחלב קוקוס — `thai-pumpkin-coconut-soup`, world, Thai
- [x] מרק דלעת ובטטה עם ג'ינג'ר — `pumpkin-sweet-potato-ginger-soup`, local, Israeli
- [x] מרק דלעת חמאתית אמריקאי — `butternut-squash-soup`, world, American

## מרק קובה — `kubbeh-soup` (soup)
- [x] קובה חמוסטה — `kubbeh-hamusta`, local, Kurdish/Iraqi (reference)
- [x] קובה סלק — `kubbeh-selek`, local, Kurdish
- [x] קובה במיה — `kubbeh-bamia`, local, Iraqi

## מרק בצל — `onion-soup` (soup, shelf veg)
- [x] מרק בצל צרפתי — `french-onion-soup`, world, French (reference)
- [x] מרק בצל ובירה — `onion-beer-soup`, world, German
- [x] סופה דה סבויה: מרק בצל ספרדי — `sopa-de-cebolla`, world, Spanish

## מרק ירקות — `vegetable-soup` (soup)
- [x] מרק ירקות ביתי — `israeli-vegetable-soup`, local, Israeli (reference)
- [x] מינסטרונה — `minestrone`, world, Italian
- [x] שצ'י: מרק כרוב רוסי — `shchi`, local, Russian
- [x] בורשט — `borscht`, local, Ukrainian/Russian
- [x] קאלדו ורדה: מרק קייל ותפוחי אדמה פורטוגלי — `caldo-verde`, world, Portuguese (also in `potato-soup`)

## מרק עגבניות — `tomato-soup` (soup)
- [x] מרק עגבניות קלוי — `roasted-tomato-soup`, local, Israeli (reference)
- [x] פאפה אל פומודורו — `pappa-al-pomodoro`, world, Italian
- [x] גספאצ'ו — `gazpacho`, world, Spanish (also in `cold-soups`)
- [x] סלמורחו — `salmorejo`, world, Spanish (also in `cold-soups`)
- [x] סופה דה טורטיה: מרק טורטיות מקסיקני — `sopa-de-tortilla`, world, Mexican

## Vegetable soups for vegetarians

Four families built around one vegetable each. **Every soup in this section must be vegetarian (`צמחוני`):** use water or vegetable stock, never chicken or beef stock. Where the traditional version has meat (bacon in Spanish garlic soup, sausage in German potato soup), write the vegetarian version and mention the meat in a tip. Label it `טבעוני` too where it has no dairy or eggs.

## מרק שום — `garlic-soup` (soup)
- [x] סופה דה אחו: מרק שום ספרדי — `sopa-de-ajo`, world, Spanish (reference)
- [x] צ'סנצ'קה: מרק שום צ'כי — `cesnecka`, world, Czech
- [x] אייגו בולידו: מרק שום פרובנסלי — `aigo-boulido`, world, French

## מרק תפוחי אדמה — `potato-soup` (soup)
- [x] מרק תפוחי אדמה וכרישה — `potato-leek-soup`, local, Israeli (reference)
- [x] לוקרו דה פאפה: מרק תפוחי אדמה וגבינה אקוודורי — `locro-de-papa`, world, Ecuadorian
- [x] קרטופלזופה: מרק תפוחי אדמה גרמני — `kartoffelsuppe`, world, German

## מרק מלפפונים — `cucumber-soup` (soup)
- [x] זופה אוגורקובה: מרק מלפפונים חמוצים פולני — `zupa-ogorkowa`, local, Polish (reference)
- [x] אב דוע' ח'יאר: מרק יוגורט ומלפפון פרסי קר — `ab-doogh-khiar`, local, Persian (also in `cold-soups`)

## מרק גזר — `carrot-soup` (soup)
- [x] מרק גזר וג'ינג'ר — `carrot-ginger-soup`, local, Israeli (reference)
- [x] מרק גזר מרוקאי בתבלינים — `moroccan-carrot-soup`, local, Moroccan

## מרק תירס — `corn-soup` (soup, shelf `veg`)
- [ ] מרק תירס קרמי — `cream-of-corn-soup`, local, Israeli (reference)
- [ ] סופה דה אלוטה: מרק תירס מקסיקני — `sopa-de-elote`, world, Mexican
- [ ] צ'אודר תירס — `corn-chowder`, world, American
- [ ] מרק תירס וביצה סיני — `chinese-corn-egg-drop-soup`, world, Chinese (also in `asian-soup`)

## Stocks and add-ons

Many add-ons come from what a soup on the site is served with (tortilla strips, hilbeh, sambal). Write the add-on as its own recipe and, when a soup already lists it as an ingredient, give that ingredient in `ingredients.json` a `recipe` link to the add-on, adding the ingredient if needed. Add-ons go in the existing `addons` family (kind `addon`, no `character`, no flavor comparison). Each one gets a `goesWith` list of the existing soups it suits, at least two; the soup pages show matching add-ons automatically, so don't edit the soups. Stocks go in `stocks`; when you add one, give its matching ingredient in `ingredients.json` a `recipe` link to it, adding the ingredient if it doesn't exist.

### ציר — `stocks` (stock)
The vegetarian stocks are labelled `צמחוני` and `טבעוני`. Each stock gets a tip naming 2–3 existing soups that use it.
- [ ] ציר ירקות — `vegetable-stock`, local, Israeli (ingredient `vegetable-stock`; the vegetarian soups that use water or stock can mention it in a tip)
- [ ] ציר ירקות קלוי כהה — `roasted-vegetable-stock`, local, Israeli (vegan; deep and brown, the kosher and vegetarian swap for beef stock in French onion soup and other dark soups; ingredient `roasted-vegetable-stock`, `subs` `vegetable-stock`)
- [ ] ציר פטריות — `mushroom-stock`, local, Israeli (vegan; dried porcini or shiitake with onion and thyme; ingredient `mushroom-stock`, `subs` `vegetable-stock`; good for the mushroom and barley soups)
- [ ] דאשי קומבו ושיטאקי: דאשי טבעוני — `kombu-shiitake-dashi`, world, Japanese (vegan; no bonito; ingredient `kombu-shiitake-dashi`, `subs` `dashi`; `seeAlso` dashi; for miso soup and udon without fish)
- [ ] ציר דגים — `fish-stock`, local, Israeli (from white-fish heads and bones; ingredient `fish-stock`; for the fish soups below)

### תוספות למרק — `addons` (addon)
- [ ] קרפלך: כיסוני בשר — `kreplach`, local, Ashkenazi (goes with chicken soup)
- [ ] קציצות עוף למרק — `chicken-meatballs`, local, Israeli (goes with chicken soup, vegetable soup and the Yemenite chicken soup; ingredient `ground-chicken`; `seeAlso` gondi, the Persian soup built on chicken dumplings)
- [ ] שקדי מרק ביתיים — `mandlen`, local, Ashkenazi (goes with chicken and vegetable soups)
- [ ] קרוטונים — `croutons`, world, French (goes with French onion, tomato, garlic and cream soups)
- [ ] נוקדלי: כופתאות ביצה הונגריות — `nokedli`, local, Hungarian (goes with goulash and beef soups)
- [ ] ביצת ראמן מושרית — `ajitama`, world, Japanese (goes with ramen and the Asian noodle soups)
- [ ] סחוג ירוק — `schug-for-soup`, local, Yemenite (goes with Yemenite chicken and beef soups and marag; ingredient `schug` gets a `recipe` link)
- [ ] חוואייג' למרק — `hawaij-for-soup`, local, Yemenite (the spice blend; ingredient `hawaij` gets a `recipe` link)
- [ ] שמן צ'ילי — `chili-oil`, world, Chinese (goes with wonton, hot and sour, Taiwanese beef noodle soup)
- [ ] בצל מטוגן פריך — `crispy-fried-onions`, local, Israeli (goes with lentil and bean soups, laksa)
- [ ] פיסטו: רוטב בזיליקום פרובנסלי — `pistou`, world, French (goes with minestrone and vegetable soups)
- [ ] רצועות טורטיה פריכות — `tortilla-strips`, world, Mexican (from sopa de tortilla; goes with sopa de tortilla, sopa de lima, ajiaco and caldo de pollo)
- [ ] קרוטון גבינה מוזהב — `cheese-croutes`, world, French (the bread and melted cheese from French onion soup; goes with the onion soups, aigo boulido and cesnecka)
- [ ] צלחת ירק לפו — `pho-herb-plate`, world, Vietnamese (bean sprouts, Thai basil, lime and chili served beside the bowl; goes with pho bo, pho ga, bun bo hue, soto ayam and laksa)
- [ ] חילבה — `hilbeh`, local, Yemenite (from the Yemenite soups; goes with Yemenite chicken and beef soups and marag; ingredient `hilbeh` gets a `recipe` link)
- [ ] חמאת פפריקה — `paprika-butter`, world, Turkish (the sizzling spiced butter on mercimek; goes with mercimek, red lentil soup, yayla-style and bean soups)
- [ ] גרעיני דלעת קלויים ומתובלים — `toasted-pumpkin-seeds`, local, Israeli (from the pumpkin soups; goes with the pumpkin, carrot and cream soups; ingredient `pumpkin-seeds` gets a `recipe` link)
- [ ] סמבל אולק — `sambal`, world, Indonesian (the chili paste beside soto ayam; goes with soto ayam, laksa and tom yum; ingredient `sambal` gets a `recipe` link)
- [ ] כופתאות קובה סולת — `kubbeh-dumplings`, local, Kurdish/Iraqi (the kubbeh on their own, to add to any soup; goes with the three kubbeh soups and the Israeli vegetable soup; `seeAlso` kneidlach)

## מרק שעועית וקטניות — `bean-soup` (soup, shelf `legumes`)
- [ ] מרק שעועית לבנה — `white-bean-soup`, local, Balkan/Turkish (reference)
- [ ] פסולדה: מרק שעועית יווני — `fasolada`, world, Greek
- [ ] פסטה א פג'ולי — `pasta-e-fagioli`, world, Italian
- [ ] מרק שעועית שחורה קובני — `cuban-black-bean-soup`, world, Cuban
- [ ] מרק אפונה יבשה — `split-pea-soup`, local, Ashkenazi
- [ ] אש רשטה: מרק קטניות, עשבים ואטריות פרסי — `ash-reshteh`, local, Persian
- [ ] ביסארה: מרק פול מרוקאי — `bissara`, local, Moroccan
- [ ] לבלבי: מרק חומוס תוניסאי — `lablabi`, local, Tunisian
- [ ] ריבוליטה: מרק ירקות ושעועית טוסקני — `ribollita`, world, Tuscan (also in `vegetable-soup`)

## מרק פטריות — `mushroom-soup` (soup, shelf `veg`)
- [ ] מרק פטריות קרמי — `cream-of-mushroom-soup`, local, Israeli (reference)
- [ ] מרק פטריות וגריסים — `mushroom-barley-soup`, local, Ashkenazi
- [ ] זופה גז'יבובה: מרק פטריות יער פולני — `zupa-grzybowa`, local, Polish

## מרק דגים — `fish-soup` (soup, shelf `meat`)
- [ ] בויאבז — `bouillabaisse`, world, French (reference)
- [ ] מרק דגים תוניסאי — `tunisian-fish-soup`, local, Tunisian
- [ ] קקביה: מרק דייגים יווני — `kakavia`, world, Greek
- [ ] הלאסלה: מרק דגים הונגרי בפפריקה — `halaszle`, world, Hungarian
- [ ] אוחה: מרק דגים רוסי צלול — `ukha`, local, Russian

## מרקים קרים — `cold-soups` (soup)
- [ ] טרטור: מרק יוגורט ומלפפון בולגרי — `tarator`, local, Bulgarian (reference, also in `cucumber-soup`)
- [ ] חולודניק: מרק סלק קר — `chlodnik`, local, Polish/Lithuanian
- [ ] אוקרושקה: מרק קר רוסי — `okroshka`, local, Russian
- [ ] מגיילבש: מרק דובדבנים חמוצים קר — `meggyleves`, local, Hungarian
- [ ] אחו בלנקו: מרק שקדים ושום קר — `ajo-blanco`, world, Spanish

## מרקי קרם ירקות — `cream-soups` (soup, shelf `veg`)
- [ ] מרק כרובית — `cauliflower-soup`, local, Israeli (reference)
- [ ] מרק אפונה ונענע — `pea-mint-soup`, world, British
- [ ] מרק ברוקולי — `broccoli-soup`, local, Israeli
- [ ] ויסוואז — `vichyssoise`, world, French (also in `cold-soups` and `potato-soup`)

## עוד מרקי עוף — `chicken-soup` (soup)
The family already has its reference, so none of these is one.
- [ ] מרק פריקה עם עוף — `freekeh-soup`, local, Palestinian/Levantine
- [ ] סטרצ'טלה: מרק ביצה ופרמזן איטלקי — `stracciatella`, world, Italian
- [ ] קלדו דה פויו: מרק עוף מקסיקני — `caldo-de-pollo`, world, Mexican
