// Merge AI-written explanations that passed both checks into data-src/explanations.json.
// CAT=<cat> node tools/explanations.mjs
// Inputs per exam in build/<cat>/expl/: <exam>_draft.json (written with the official answer),
// <exam>_blind.json (solved without it), <exam>_check.json (cross-check of draft vs blind).
// A draft is kept only if the blind answer equals the official answer and the cross-check passed;
// the others are listed with the reason in data-src/explanations-excluded.json.
import fs from 'node:fs';
import { BUILD, CAT } from './cat.mjs';

const LABELS = ['ア', 'イ', 'ウ', 'エ'];
const read = (p, d) => (fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : d);
const answers = read('data-src/answers.json', {});
const exams = read('data-src/exams.json', []).filter((e) => e.category.toLowerCase() === CAT);
const kept = read('data-src/explanations.json', {});
const excluded = read('data-src/explanations-excluded.json', {});
const dir = `${BUILD}/expl`;
let nKept = 0, nExcluded = 0;
for (const e of exams) {
  const draft = read(`${dir}/${e.src}_draft.json`, null);
  const blind = read(`${dir}/${e.src}_blind.json`, null);
  const check = read(`${dir}/${e.src}_check.json`, null);
  if (!draft || !blind || !check) {
    console.log(e.id, 'skipped (missing', [!draft && 'draft', !blind && 'blind', !check && 'check'].filter(Boolean).join(', ') + ')');
    continue;
  }
  for (let no = 1; no <= 25; no++) {
    const id = `${e.id}-${String(no).padStart(2, '0')}`;
    const official = answers[e.src]?.answers?.[no];
    const ex = draft[id];
    const b = blind[String(no)]?.answer;
    const c = check[id];
    let reason = '';
    if (!ex || !ex.correct?.trim() || !LABELS.every((l) => ex.choices?.[l]?.trim())) reason = 'draft missing or incomplete';
    else if (b !== official) reason = `blind answer ${b} != official ${official}`;
    else if (!c || c.pass !== true) reason = `cross-check: ${c?.reason || 'no verdict'}`;
    delete kept[id];
    delete excluded[id];
    if (reason) { excluded[id] = reason; nExcluded++; }
    else { kept[id] = { correct: ex.correct, choices: Object.fromEntries(LABELS.map((l) => [l, ex.choices[l]])) }; nKept++; }
  }
}
const sortKeys = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));
fs.writeFileSync('data-src/explanations.json', JSON.stringify(sortKeys(kept), null, 1) + '\n');
fs.writeFileSync('data-src/explanations-excluded.json', JSON.stringify(sortKeys(excluded), null, 1) + '\n');
console.log(`${CAT}: kept ${nKept}, excluded ${nExcluded}`);
for (const [id, r] of Object.entries(excluded)) if (id.startsWith(CAT + '-')) console.log('  excluded', id, r);
