// Exam category (試験区分) the data tools work on: CAT=au node tools/crop.mjs (default: st).
// Source PDFs go in raw/<cat>/, intermediate files in build/<cat>/, app images in img/<cat>/.
export const CAT = (process.env.CAT || 'st').toLowerCase();
export const RAW = `raw/${CAT}`;
export const BUILD = `build/${CAT}`;
export const IMG = `img/${CAT}`;
// Exam-title wording in the IPA answer PDFs, used to check that a file is the expected exam.
export const TITLES = { st: 'IT\\s*ストラテジスト試験', au: 'システム監査技術者試験' };
