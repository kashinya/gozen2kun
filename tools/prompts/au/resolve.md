# Resolve and proofread (IPA システム監査技術者試験 午前Ⅱ)

You get two independent transcriptions of one exam (build/au/tx/<exam>_A.json and _B.json, format in
tools/prompts/au/transcribe.md, which you must read first: its transcription rules apply to the final text),
the list of fields where they differ (build/au/diff.json, key <exam>), and the original question images
(build/au/hires/<exam>_qNN.png, 4x scale scans).

Produce the final transcription and a proofreading record.

1. For every question, look at the image. For each differing field, decide the correct text from the
   image (it may be A, B, or neither). Where A and B agree, still read the image and proofread the text
   character by character (kanji, okurigana, punctuation ，。, ASCII vs full-width, numbers, symbols).
   Differences that are only whitespace are ignored by the diff, but the final text must still follow
   the spacing rule in transcribe.md.
2. Decide display for each question:
   - "image" if the question has a figure, diagram, table, chart, code, formula layout, or choices that
     are a table/figures (choices_layout "table" or "figure"), i.e. anything plain text cannot show
     faithfully. Still provide stem and choices text (for table choices use "<header>：<value>，…").
   - "text" otherwise (including "grid" layouts of plain-text choices).
3. Write the final transcription to data-src/transcripts/<exam>.json: a JSON array of 25 objects
   { "no": n, "display": "text"|"image", "stem": "...", "choices": { "ア": "...", "イ": "...", "ウ": "...", "エ": "..." } }
   with 1-space JSON indentation (like the existing files in data-src/transcripts/). The file
   must parse, have 25 entries, and every stem/choice must be non-empty.
4. Write data-src/verify/<exam>.json:
   { "checked": [numbers of the "text" questions you proofread against the image], "issues": [] }
   "issues" lists anything you could not settle from the image: { "no": n, "field": "stem"|"ア"|…, "note": "…" }.
   Leave it empty when everything is settled.

Rules: transcribe only from the images. Do not open answers, explanations, or anything online.
Do not change wording to "improve" it. Do not include the "問N" label.

Reply with only: per question where you changed something relative to both A and B, or where A and B
differed, one line "qNN field: chosen text (A/B/other) – reason"; then the list of "image" questions
and any issues.
