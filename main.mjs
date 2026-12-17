// node main.mjs <input.csv> <output.csv>
import { readFileSync, writeFileSync } from 'node:fs';
const [input, output] = process.argv.slice(2);
const lines = readFileSync(input, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop();
const [header, ...rows] = lines;
const seen = new Set();
const kept = [];
for (const row of rows) {
  if (!seen.has(row)) {
    seen.add(row);
    kept.push(row);
  }
}
writeFileSync(output, [header, ...kept].join('\n') + '\n');
