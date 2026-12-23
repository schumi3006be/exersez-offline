// Extracts the app's main <script> and syntax-checks it with Node (no execution).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), os = require('os');
const html = fs.readFileSync(path.resolve(__dirname, '../app/exersez.html'), 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const tmp = path.join(os.tmpdir(), 'exersez-check.js');
fs.writeFileSync(tmp, scripts[scripts.length - 1]);
execFileSync('node', ['--check', tmp], { stdio: 'inherit' });
for (const c of fs.readdirSync(path.resolve(__dirname, '../app/lang'))) execFileSync('node', ['--check', path.resolve(__dirname, '../app/lang', c, 'pack.js')], { stdio: 'inherit' });   // language packs
console.log('Syntax OK');
