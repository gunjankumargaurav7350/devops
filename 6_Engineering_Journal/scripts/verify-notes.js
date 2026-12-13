const fs = require('fs');
const path = require('path');

const notesDir = path.join(__dirname, '..', 'notes');
const files = fs.readdirSync(notesDir).filter((f) => f.endsWith('.md')).sort();
if (files.length === 0) {
  throw new Error('No monthly engineering journal files found.');
}
let entries = 0;
for (const f of files) {
  const txt = fs.readFileSync(path.join(notesDir, f), 'utf8');
  entries += (txt.match(/^- \[/gm) || []).length;
}
console.log(`Verified ${files.length} monthly journal files containing ${entries} dated entries.`);
