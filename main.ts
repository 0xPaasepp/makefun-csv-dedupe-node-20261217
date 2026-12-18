import { writeFileSync } from "node:fs";

// The judged text: a complete main.mjs. One read, one pass, one write.
// A Set seeded with the header keeps the header printed exactly once,
// drops exact whole-line duplicate data rows, and keeps first
// occurrences in original order. Stripping one final newline ignores
// a single trailing empty line; join adds a newline to every line.
const entry = `import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
// Dedupe /input/<id>.in -> /output/<id>.out: 1 read, 1 pass, 1 write, O(n).
for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  let text = readFileSync('/input/' + name, 'utf8');
  if (text.endsWith('\\n')) text = text.slice(0, -1); // ignore 1 trailing empty line
  const out = '/output/' + name.slice(0, -3) + '.out';
  if (!text) { writeFileSync(out, ''); continue; }
  const lines = text.split('\\n');
  const seen = new Set([lines[0]]); // header seeded: printed once, unchanged
  const kept = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i], n = seen.size;
    seen.add(row); // whole-line exact; 1 lookup, grows only if new
    if (seen.size > n) kept.push(row); // first wins, order kept
  }
  writeFileSync(out, kept.join('\\n') + '\\n'); // newline ends every line
}
`;

writeFileSync("/output/entry.txt", entry);
