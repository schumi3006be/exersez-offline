// Runs the language pack check (scripts/check-pack.js); a non-zero exit fails this test.
console.log(require('child_process').execFileSync('node', [require('path').join(__dirname, '../scripts/check-pack.js'), '--lang', 'ro'], { encoding: 'utf8', env: process.env }));
