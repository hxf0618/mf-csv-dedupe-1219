// Entry text for the judged CSV-dedupe contest: a complete main.mjs program.
import { writeFileSync, mkdirSync, chmodSync } from 'node:fs';

const entry = `// CSV dedupe: header once, exact duplicate rows dropped, first wins.
// One read, one pass, one Set probe per row, one write: O(n).
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const lines = readFileSync(inDir + '/' + name, 'utf8').split('\\n');
if (lines[lines.length - 1] === '') lines.pop(); // trailing empty line

// Header kept as-is, out of the Set, so a data row equal to it still
// counts as a first occurrence. Rows compare as whole lines.
const seen = new Set();
const kept = lines.length ? [lines[0]] : [];
for (let i = 1; i < lines.length; i++) {
  const size = seen.size;
  seen.add(lines[i]);
  if (seen.size !== size) kept.push(lines[i]);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/' + name.replace(/\\.in$/, '.out'),
  kept.length ? kept.join('\\n') + '\\n' : '');
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(outDir + '/entry.txt', entry, { mode: 0o644 });
chmodSync(outDir + '/entry.txt', 0o644);
