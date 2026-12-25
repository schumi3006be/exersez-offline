// Runs the language pack check (scripts/check-pack.js) for Romanian and Italian; a non-zero exit fails this test.
const cp = require('child_process'), path = require('path'), fs = require('fs'), assert = require('assert');
const CHECK = path.join(__dirname, '../scripts/check-pack.js');
for (const l of ['ro', 'it']) console.log(cp.execFileSync('node', [CHECK, '--lang', l], { encoding: 'utf8', env: process.env }));
// A pack without a flag is refused (item 34).
const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
const noflag = path.join(out, 'pack-noflag.js');
fs.writeFileSync(noflag, fs.readFileSync(path.join(__dirname, '../app/lang/ro/pack.js'), 'utf8').replace(/^\s*flagSvg:.*\n/m, ''));
const r = cp.spawnSync('node', [CHECK, '--lang', 'ro', '--pack', noflag], { encoding: 'utf8', env: process.env });
assert.ok(r.status === 1 && /LANG\.flagSvg/.test(r.stdout + r.stderr), 'pack without a flag passed: ' + r.stdout + r.stderr);
console.log('pack without a flag refused');
