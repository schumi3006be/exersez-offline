// Runs every *.test.js in this folder one after another and prints their output.
// A test fails if it throws, or if its output reports page errors (a non-empty "errors [...]" line).
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
let failed = 0;
for (const f of fs.readdirSync(__dirname).filter(n => n.endsWith('.test.js')).sort()) {
  process.stdout.write(`\n=== ${f}\n`);
  try {
    const out = execFileSync('node', [path.join(__dirname, f)], { encoding: 'utf8', env: process.env });
    process.stdout.write(out);
    if (/errors \[\s*'/.test(out)) { failed++; console.log('!! page errors'); }
  } catch (e) { failed++; console.log(e.stdout || '', e.stderr || e.message); }
}
console.log(failed ? `\n${failed} test file(s) failed` : '\nAll test files passed');
process.exit(failed ? 1 : 0);
