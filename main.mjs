// node main.mjs <input.csv> <output.csv>
import { readFileSync, writeFileSync } from 'node:fs';
const [input, output] = process.argv.slice(2);
const lines = readFileSync(input, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop();
const seen = new Set();
const kept = [lines[0]];
for (let i = 1; i < lines.length; i++) {
  const row = lines[i];
  if (!seen.has(row)) {
    seen.add(row);
    kept.push(row);
  }
}
writeFileSync(output, kept.join('\n') + '\n');
