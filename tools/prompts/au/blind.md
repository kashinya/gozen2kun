# Stage 2: answer blind (IPA システム監査技術者試験 午前Ⅱ)

Solve each question yourself, without knowing the official answer. Do NOT open data-src/answers.json,
data-src/explanations*.json, data/questions.json, anything under build/au/expl/ except your own output, or
anything online.

Input for each exam <exam>: data-src/transcripts/<exam>.json (stem, choices). For questions with
"display": "image", also view build/au/hires/<exam>_qNN.png (the figure/table is only in the image).

Think each question through (definitions in the named standards, calculations step by step), then write
build/au/expl/<exam>_blind.json:
  { "1": { "answer": "ア", "confidence": "high"|"medium"|"low", "reason": "one or two sentences" }, ... "25": {...} }
