// Extract official answers from the IPA answer PDFs (text layer) -> data-src/answers.json (merged by exam)
import * as mupdf from 'mupdf';
import fs from 'node:fs';
import { RAW, CAT, TITLES } from './cat.mjs';
const out = fs.existsSync('data-src/answers.json') ? JSON.parse(fs.readFileSync('data-src/answers.json', 'utf8')) : {};
for (const f of fs.readdirSync(RAW).filter((f) => f.endsWith('_ans.pdf'))) {
  const exam = f.split('_')[0];
  const doc = mupdf.Document.openDocument(fs.readFileSync(`${RAW}/${f}`), 'application/pdf');
  const text = doc.loadPage(0).toStructuredText().asText().normalize('NFKC');
  const header = text.match(new RegExp(`((?:令和|平成)\\s*(?:元|\\d+)\\s*年度)\\s*(春期|秋期|10\\s*月)\\s*(${TITLES[CAT]})`));
  if (!header) throw new Error(`${exam}: header with ${TITLES[CAT]} not found`);
  const section = text.match(/午前\s*[ⅡII]+\s*試験/);
  const pairs = [...text.matchAll(/問\s*(\d+)\s*\n?\s*([アイウエ])/g)].map((m) => [+m[1], m[2]]);
  const answers = {};
  for (const [n, a] of pairs) {
    if (answers[n] && answers[n] !== a) throw new Error(`${exam} 問${n} conflict`);
    answers[n] = a;
  }
  out[exam] = { header: header && header.slice(1).map((s) => s.replace(/\s+/g, ' ')), section: section && section[0], answers };
  console.log(exam, out[exam].header, out[exam].section, Object.keys(answers).length, Object.values(answers).join(''));
}
fs.writeFileSync('data-src/answers.json', JSON.stringify(out, null, 1));
