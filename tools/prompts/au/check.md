# Stage 3: cross-check explanations (IPA システム監査技術者試験 午前Ⅱ)

You are the reviewer. For each question of exam <exam> you have:
- the question: data-src/transcripts/<exam>.json (+ build/au/hires/<exam>_qNN.png when "display": "image");
- the official answer: data-src/answers.json, <exam>.answers["N"] (IPA 解答例; treat as correct);
- a draft explanation written with the answer known: build/au/expl/<exam>_draft.json ("au-<exam>-NN");
- an independent blind answer from a solver who did not know the answer: build/au/expl/<exam>_blind.json.

Judge each draft explanation. It passes only if ALL hold:
1. It supports the official answer, and "correct" gives the actual reason (not a restatement of the choice).
2. Every statement is factually right as far as you can tell (definitions, standards, laws, calculations).
   Recompute any calculation.
3. Each wrong choice gets a concrete, non-circular reason (what it describes instead, or why it fails).
4. No speculation presented as fact: no invented clause numbers, quotations, or dubious specifics.
5. Where the blind answer differs from the official one, the explanation must make clear why the blind
   answer's choice is wrong; if the official answer itself looks doubtful to you, say so in reason.
Be strict: when in doubt, fail it and say exactly what is wrong.

Output build/au/expl/<exam>_check.json:
  { "au-<exam>-01": { "pass": true|false, "reason": "" or "what is wrong (Japanese or English)" }, ... }
All 25 questions. Do not edit the draft.
