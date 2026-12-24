// Licences (docs/specs/other-languages.md, item 30): the code is MIT (LICENSE); every language pack's pack.js and
// dict.js say at their top that they are CC BY-SA 4.0 (Wiktionary, FrequencyWords).
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), errs = [];
const lic = fs.readFileSync(path.join(root, 'LICENSE'), 'utf8');
if (!/^MIT License/.test(lic) || !/CC BY-SA 4\.0/.test(lic)) errs.push('LICENSE: MIT for the code and the packs\' CC BY-SA note');
if (JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).license !== 'MIT') errs.push('package.json licence');
const langs = fs.readdirSync(path.join(root, 'app/lang')).filter(d => fs.statSync(path.join(root, 'app/lang', d)).isDirectory());
for (const l of langs) for (const f of ['pack.js', 'dict.js']) {
  const p = path.join(root, 'app/lang', l, f); if (!fs.existsSync(p)) continue;
  const head = fs.readFileSync(p, 'utf8').slice(0, 2000);
  if (!/CC BY-SA 4\.0/.test(head) || !/Wiktionary/.test(head)) errs.push(l + '/' + f + ': no CC BY-SA 4.0 / Wiktionary credit at the top');
}
console.log('packs', langs.join(','));
console.log('errors', errs);
if (errs.length) process.exit(1);
