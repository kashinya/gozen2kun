# Transcription instructions (IPA システム監査技術者試験 午前Ⅱ)

Each image build/au/hires/<exam>_qNN.png is one question cut out of the official IPA question booklet
(scanned, 4x scale). Transcribe all 25 questions of your exam into one JSON file.

Output: a JSON array of 25 objects in order (no = 1..25), written to the path given in your task:

  {
    "no": 1,
    "header_ok": true,
    "stem": "...",
    "choices": { "ア": "...", "イ": "...", "ウ": "...", "エ": "..." },
    "has_figure": false,
    "choices_layout": "list",
    "note": ""
  }

Fields
- header_ok: true only if the image begins with the line "問<no>" for the expected number, contains the
  whole question (stem and all four choices ア〜エ), and contains nothing from another question.
  Otherwise false, and say what is wrong in note.
- stem: the question text, exactly as printed.
- choices: the text of each choice ア/イ/ウ/エ, exactly as printed, without the label itself.
- has_figure: true if the question contains a figure, diagram, table, chart, formula layout, code,
  or anything else that cannot be shown faithfully as plain text. Transcribe the surrounding text
  (stem and choices) anyway, and do not transcribe the figure's contents into stem.
- choices_layout: "list" (one choice per line or wrapped paragraphs), "grid" (short choices laid out in
  2 or 4 columns, but each is plain text), "table" (choices are rows of a table with column headers,
  e.g. combinations of a/b), or "figure" (choices are figures). For "table", write each choice as
  "<header>：<value>，<header>：<value>" (e.g. "a：監査証拠，b：監査調書").
- note: anything you could not read with certainty (quote the characters), or "" if none.

Transcription rules (follow strictly; the two transcriptions are compared character by character)
- Copy the text exactly: same words, same kanji/kana choices, same okurigana. Never correct, paraphrase,
  modernize, or "fix" what looks like a typo. If the print says 取組み, write 取組み.
- Japanese punctuation and brackets as printed, full-width: ，。、：；（）「」『』“”〔〕［］＜＞～・
  (IPA booklets use "，" as the comma: copy whichever is printed.)
- Latin letters, digits and ASCII symbols as half-width ASCII: "JIS Q 27001:2023", "IT", "100 万円",
  "(1)". Full-width parentheses （ ） only where the print clearly uses full-width ones (typically
  around Japanese text); half-width ( ) where they enclose ASCII text and look narrow.
- Spaces: where the print shows a visible gap between Latin/digit text and Japanese text, put one
  half-width space ("UDP を使用している"). No space inside purely Japanese text, none before or after
  full-width punctuation or brackets.
- Line breaks: join lines that merely wrap. Use "\n" only where the stem starts a new paragraph or
  item (e.g. a separate "ここで，…" paragraph, a 〔…〕 heading, or numbered items (1)(2)).
- Ignore underlines, bold and other formatting (keep the text). Do not include the "問N" label in stem.
- Do not add explanations or answers anywhere.

When done, validate that the file parses as JSON and has 25 entries with all four choices, then
reply with only: the output path, and a list of the questions with header_ok false, has_figure true,
or a non-empty note.
