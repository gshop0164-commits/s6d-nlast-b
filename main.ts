// What You'd Do With Your Last $100, variant B — pay the electricity bill.
// Entry line (243 chars): keep the lights on so the job search can continue —
// no power means no Wi-Fi, no charged phone, no way to keep searching.
// Node 22, standard library only. Writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const LINE = "I'd spend my last $100 paying the electricity bill so the lights stay on and I can keep applying for jobs — no power means no Wi-Fi, no charged phone, and no way to keep searching, so keeping the lights on is keeping my chance to earn it back.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const text = LINE.trim();
const chars = [...text].length;
if (chars < 1 || chars > 280) { throw new Error(`line is ${chars} characters, gate needs 1-280`); }
if (text.includes('\n') || text.includes('\r')) { throw new Error('line must be a single line'); }
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
console.log(`wrote entry.txt (${chars}/280 chars)`);
