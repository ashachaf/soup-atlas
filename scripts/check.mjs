// Checks every recipe against the rules in docs/recipe-guide.md.
// Run with `npm run check`. Exits with an error listing every problem found.
import { readFileSync, readdirSync } from 'node:fs';

const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const ING = read('../src/data/ingredients.json');
const META = read('../src/data/meta.json');
const dir = new URL('../src/data/recipes/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
const recipes = files.map((f) => ({ file: f, ...JSON.parse(readFileSync(new URL(f, dir), 'utf8')) }));

const UNITS = new Set(['', 'גרם', 'ק"ג', 'מ"ל', 'ליטר', 'כוס', 'כוסות', 'כף', 'כפות', 'כפית', 'צרור', 'שיני']);
const DIETS = new Set(['כשר', 'ללא גלוטן', 'ללא חלב', 'ללא ביצים', 'מתאים לפסח', 'צמחוני', 'טבעוני']);
const DIFFICULTY = new Set(['קל', 'בינוני', 'מאתגר']);
const ROLES = new Set(['core', 'optional', 'garnish']);
const SCOPES = new Set(['local', 'world']);
const QTY_IN_STEP = /\d+(\.\d+)?\s*(גרם|ק"ג|מ"ל|ליטר|כוסות|כוס|כפות|כף|כפיות|כפית)(?!\s*מחוררת)/;

const problems = [];
const bad = (r, msg) => problems.push(`${r.slug ?? r.file}: ${msg}`);

const slugs = new Set();
for (const r of recipes) {
  const kind = META.families[r.family]?.kind;
  const need = ['slug', 'title', 'short', 'family', 'scope', 'type', 'country', 'tradition', 'flavor', 'character',
    'diet', 'prep', 'cook', 'servings', 'difficulty', 'summary', 'ingredients', 'steps', 'tips', 'serve', 'sources'];
  for (const k of need) if (r[k] === undefined) bad(r, `missing "${k}"`);

  if (r.file !== `${r.slug}.json`) bad(r, `file name ${r.file} does not match slug`);
  if (slugs.has(r.slug)) bad(r, 'duplicate slug');
  slugs.add(r.slug);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(r.slug ?? '')) bad(r, 'slug must be lowercase English with hyphens');

  if (!kind) bad(r, `unknown family "${r.family}"`);
  for (const f of r.alsoIn ?? []) if (!META.families[f]) bad(r, `unknown alsoIn family "${f}"`);
  if (!SCOPES.has(r.scope)) bad(r, `scope must be local or world`);
  if (!META.types[r.type]) bad(r, `unknown type "${r.type}"`);
  if ((r.title ?? '').length > 50) bad(r, `title is ${r.title.length} characters (max 50)`);

  const len = (r.summary ?? '').length;
  if (len < 60 || len > 170) bad(r, `summary is ${len} characters (aim for 80-150)`);

  for (const k of Object.keys(META.flavors)) {
    const v = r.flavor?.[k];
    if (!Number.isInteger(v) || v < 0 || v > 3) bad(r, `flavor "${k}" must be a whole number 0-3`);
  }
  for (const k of Object.keys(r.flavor ?? {})) if (!META.flavors[k]) bad(r, `unknown flavor "${k}"`);

  const chars = r.character ?? [];
  if (kind === 'soup' && (chars.length < 2 || chars.length > 3)) bad(r, `character needs 2-3 items, has ${chars.length}`);
  if (kind !== 'soup' && chars.length) bad(r, 'character should be empty for stocks and add-ons');

  for (const d of r.diet ?? []) if (!DIETS.has(d)) bad(r, `unknown diet label "${d}"`);
  if ((r.diet ?? []).includes('טבעוני') && !(r.diet ?? []).includes('צמחוני')) bad(r, 'a טבעוני recipe must also be labelled צמחוני');
  if (!DIFFICULTY.has(r.difficulty)) bad(r, `difficulty must be one of ${[...DIFFICULTY].join(', ')}`);
  for (const k of ['prep', 'cook', 'servings']) if (!(r[k] > 0)) bad(r, `${k} must be a positive number`);

  for (const [i, l] of (r.ingredients ?? []).entries()) {
    const at = `ingredient ${i + 1}`;
    if (!ING[l.id]) bad(r, `${at}: unknown ingredient "${l.id}"`);
    if (!(l.qty === null || typeof l.qty === 'number')) bad(r, `${at}: qty must be a number or null`);
    if (!UNITS.has(l.unit)) bad(r, `${at}: unknown unit "${l.unit}"`);
    if (!l.text) bad(r, `${at}: missing text`);
    if (l.role && !ROLES.has(l.role)) bad(r, `${at}: unknown role "${l.role}"`);
  }
  const core = (r.ingredients ?? []).filter((l) => !l.role || l.role === 'core').filter((l) => ING[l.id] && !ING[l.id].staple);
  if (kind === 'soup' && new Set(core.map((l) => l.id)).size < 2) bad(r, 'needs at least 2 core ingredients besides staples');

  const steps = r.steps ?? [];
  if (steps.length < 3 || steps.length > 9) bad(r, `has ${steps.length} steps (aim for 4-8)`);
  steps.forEach((s, i) => {
    if (QTY_IN_STEP.test(s)) problems.push(`warning ${r.slug}: step ${i + 1} states an amount; check it is one of the allowed exceptions`);
  });
  if ((r.tips ?? []).length < 1 || r.tips.length > 5) bad(r, `has ${r.tips?.length ?? 0} tips (aim for 2-4)`);

  const src = r.sources ?? [];
  if (src.length < 2) bad(r, `needs at least 2 sources, has ${src.length}`);
  for (const s of src) {
    if (!s.name) bad(r, 'source without a name');
    if (!/^https:\/\//.test(s.url ?? '')) bad(r, `source URL must start with https:// (${s.url})`);
  }
  if (new Set(src.map((s) => s.url)).size !== src.length) bad(r, 'duplicate source URL');
}

// Links between recipes.
for (const r of recipes) {
  for (const s of [...(r.goesWith ?? []), ...(r.seeAlso ?? [])]) if (!slugs.has(s)) bad(r, `links to unknown recipe "${s}"`);
}

// Every family has members and at most one reference version.
for (const [key, f] of Object.entries(META.families)) {
  const members = recipes.filter((r) => r.family === key || (r.alsoIn ?? []).includes(key));
  if (!members.length) problems.push(`family ${key}: has no recipes (add a family only with its first recipe)`);
  const refs = recipes.filter((r) => r.family === key && r.reference);
  if (refs.length > 1) problems.push(`family ${key}: ${refs.length} reference versions (max 1)`);
  for (const k of ['title', 'intro', 'kind']) if (!f[k]) problems.push(`family ${key}: missing "${k}"`);
  // Soup families sit on one of the home page's shelves.
  const shelves = new Set(META.shelves.map((s) => s.key));
  if (f.kind === 'soup' && !shelves.has(f.shelf)) problems.push(`family ${key}: "shelf" must be one of ${[...shelves].join(', ')}`);
}

// Every soup's tradition belongs to a region, so the region filter on the soups page finds it.
const regionOf = new Map(META.regions.flatMap((g) => g.traditions.map((t) => [t, g.title])));
for (const r of recipes) {
  if (META.families[r.family]?.kind === 'soup' && !regionOf.has(r.tradition))
    bad(r, `tradition "${r.tradition}" is in no region; add it to "regions" in meta.json`);
}

// Featured soups on the home page.
for (const s of META.featured ?? []) if (!slugs.has(s)) problems.push(`featured: unknown recipe "${s}"`);

// Ingredient dictionary.
for (const [id, i] of Object.entries(ING)) {
  if (!i.he || !i.cat) problems.push(`ingredient ${id}: needs "he" and "cat"`);
  for (const s of i.subs ?? []) if (!ING[s]) problems.push(`ingredient ${id}: unknown substitute "${s}"`);
  if (i.recipe && !slugs.has(i.recipe)) problems.push(`ingredient ${id}: unknown recipe "${i.recipe}"`);
}

const soups = recipes.filter((r) => META.families[r.family]?.kind === 'soup').length;
const errors = problems.filter((p) => !p.startsWith('warning'));
const warnings = problems.filter((p) => p.startsWith('warning'));
warnings.forEach((w) => console.warn(w));
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`OK: ${recipes.length} recipes (${soups} soups) in ${Object.keys(META.families).length} families.`);
