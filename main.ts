// Entry for "Two Words of Dread": the knocking stopped.
// Writes the two words to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Knocking ' +
  'stopped.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
// Local check: node main.ts writes exactly the submitted one-line entry.
