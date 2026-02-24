#!/usr/bin/env node

// empty - Create empty file
// Usage: empty [filename]

const fs = require('fs');

const args = process.argv.slice(2);

if (args.includes('--help')) {
  console.log(`empty 📄 - Create empty file

Usage: empty [filename]

Examples:
  empty
  empty test.txt
`);
  process.exit(0);
}

const filename = args[0] || 'empty.txt';

try {
  fs.writeFileSync(filename, '');
  console.log(`\n📄 Created: ${filename}\n`);
} catch (e) {
  console.error('Error:', e.message);
  process.exit(1);
}