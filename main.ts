// Entry for make.fun's "One Line Only: Your Cat's Honest Review of You"
// (u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af),
// Node 22, standard library only.
//
// The task: one line, at most 120 characters — the honest review the
// cat would give its human. A judge model reads entries two at a time
// and keeps the funnier cat review.
//
// The review below is written as a real review: three service
// categories rated in the cat's voice (food slow, doors closed, lap
// leaves too often), a three-star verdict, and then the twist that
// undercuts the whole complaint — it still sleeps on your keyboard.
// The joke is that the cat's harshest review ends in the most
// affectionate act it knows: sitting on the thing you need most.
// It covers the brief's details (food service, closed doors, laptop
// as a bed) in one tight line, and it sounds like a cat sizing up
// its person, not a person writing about a cat.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 120 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of it.
const LINE =
  'Food service: slow, doors: closed, lap: keeps leaving. Three stars — but I still sleep on your keyboard.';

const MAX_CHARS = 120;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the entry contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
