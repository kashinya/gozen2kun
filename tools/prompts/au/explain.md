# Stage 1: write explanations (IPA システム監査技術者試験 午前Ⅱ)

IPA does not publish explanations for 午前 questions, so we write them. They are shown to learners after
a wrong answer, labelled "AI作成・未検証". They will be checked independently afterwards; anything wrong,
speculative or circular will be rejected, so accuracy matters more than length.

Input for each exam <exam>:
- data-src/transcripts/<exam>.json: the questions (stem, choices). For questions with
  "display": "image", also view build/au/hires/<exam>_qNN.png (the figure/table is only in the image).
- data-src/answers.json: <exam>.answers["N"] is the official correct answer (IPA 解答例). Treat it as correct.

Output: build/au/expl/<exam>_draft.json, a JSON object keyed by question id "au-<exam>-NN" (NN = 2 digits):
  { "au-2025r07a-01": { "correct": "...", "choices": { "ア": "...", "イ": "...", "ウ": "...", "エ": "..." } }, ... }
All 25 questions.

Style (match the existing ST explanations in data-src/explanations.json; read a few first):
- Japanese, である調, plain sentences. No markdown, no bullet characters, no line breaks.
- "correct": 1–3 sentences on why the official answer is right: the key concept, rule or calculation.
  For calculations, show the computation briefly.
- "choices": one or two sentences per choice. For the correct choice, say why it fits and end with
  "正解。". For each wrong choice, say what it actually describes (which concept/term/process it is) or
  exactly why it does not fit. Never just say "本問で求められているものではない" or "適切ではない"
  without the reason.
- Refer to standards by name where it helps (システム監査基準, システム管理基準, JIS Q 27001, JIS Q 31000,
  個人情報保護法 ...), but only state specifics (article/clause numbers, version years, exact wording)
  you are sure of. Do not invent clause numbers or quotations. If the question names a version of a
  standard, explain in terms of that version.
- Do not mention the exam, the year, other questions, or that this is AI-written.
