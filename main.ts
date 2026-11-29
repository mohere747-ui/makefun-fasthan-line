const fs = require('node:fs');
const path = require('node:path');

// One-line ad for FastHan: PDF and image tools, in-browser, no signup, no install.
const entry = "Got a file to fix? FastHan: free PDF and image tools in your browser — no signup, no install. Open it now.";

const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });

const destination = path.join(dir, 'entry.txt');
fs.writeFileSync(destination, entry, 'utf8');

console.log(`Source: ${__dirname}`);
console.log(`Destination: ${destination}`);
console.log(`Characters: ${entry.length}`);
