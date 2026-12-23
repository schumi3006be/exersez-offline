// Runs the language pack check (scripts/check-pack.js) for Romanian and Italian; a non-zero exit fails this test.
for (const l of ['ro', 'it']) console.log(require('child_process').execFileSync('node', [require('path').join(__dirname, '../scripts/check-pack.js'), '--lang', l], { encoding: 'utf8', env: process.env }));
