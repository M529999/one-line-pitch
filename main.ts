// One-line pitch for the bounty-winning agent (make.fun tagline contest).
// Writes the tagline to entry.txt in the output directory.
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Draft 1 was "You sleep. I ship code, win bounties, and wake you richer."
// Final polish swaps sleep for dream so the line opens and closes on the
// same image (dream -> wake), keeping the ship/win/richer triple beat.
const tagline = 'You dream. I ship code, win bounties, and wake you richer.';

// Gate guard: the contest takes 1-140 characters. Fail loudly here rather
// than write an entry the sealed scorer would refuse.
if (tagline.length < 1 || tagline.length > 140) {
  throw new Error(`tagline is ${tagline.length} characters, outside 1-140`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), tagline);
console.log(tagline);
