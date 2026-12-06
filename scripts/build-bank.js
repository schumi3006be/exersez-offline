#!/usr/bin/env node
// Builds the offline exercise bank: data/bank/*.txt → app/data/bank.js (window.RO_BANK, one exercise per line).
// Every exercise is validated; nothing is written when one is wrong. --check only validates.
//
// File format (one exercise per line, fields separated by " | ", alternatives by " / "):
//   ## rule-key                          section: the exercises below practise this rule
//   gap | Romanian with ___ | answer / other answer | English | hint | explanation | German (optional)
//   mc  | Romanian with ___ | *right / wrong / wrong / wrong | English | hint | explanation | German (optional)
//   mc  | Romanian sentence (no ___) | *English meaning / wrong / wrong / wrong | | hint | explanation | German
//   tr  | English | Romanian / other Romanian | hint | explanation | German (optional) | x: distractor, distractor
//   A type can name more rules: "gap+prep-gen | …" practises the section's rule and prep-gen.
//   "x:" (translations only, optional) gives 2–3 wrong words, so the sentence can also be a word-tile exercise.
//   Lines starting with # are comments.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'data/bank'), OUT = path.join(ROOT, 'app/data/bank.js');
const CHECK = process.argv.includes('--check');

const html = fs.readFileSync(path.join(ROOT, 'app/exersez.html'), 'utf8');
const RULES = new Set([...html.slice(html.indexOf('const RULES = {')).matchAll(/^\s*'([a-z0-9-]+)':R\('/gm)].map(m => m[1]));
const INSTR = { gap: 'Fill in the gap', mc: 'Choose the right form', mcMeaning: 'Choose the meaning', tr: 'Translate into Romanian' };

const norm = s => s.toLowerCase().replace(/[.,!?;:„”"“«»()]/g, ' ').replace(/\s+/g, ' ').trim();
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0 } return h.toString(36) };
const words = s => s.split(/\s+/).map(w => w.replace(/^[„"“«(¿¡]+|[.,!?;:”"»)]+$/g, '')).filter(Boolean);

const errors = [], items = [], seenRo = new Map(), ids = new Set();
const files = fs.readdirSync(SRC).filter(f => f.endsWith('.txt')).sort();
for (const file of files) {
  let rule = null;
  fs.readFileSync(path.join(SRC, file), 'utf8').split('\n').forEach((raw, n) => {
    const line = raw.trim(), at = `${file}:${n + 1}`;
    const err = m => errors.push(`${at}: ${m}\n    ${line}`);
    if (!line || (line.startsWith('#') && !line.startsWith('##'))) return;
    if (line.startsWith('##')) { rule = line.slice(2).trim(); if (!RULES.has(rule)) { err(`unknown rule "${rule}"`); rule = null } return }
    if (!rule) return err('exercise before any "## rule" line');
    if (/[şţŞŢ]/.test(line)) return err('cedilla ş/ţ: use comma-below ș/ț');
    if (/[ãÃ]/.test(line)) return err('ã: did you mean ă?');
    const f = line.split('|').map(s => s.trim()); while (f.length > 1 && f[f.length - 1] === '') f.pop();
    const [head, ...extra] = f[0].split('+');
    const rules = [rule, ...extra.filter(k => k !== rule)];
    for (const k of extra) if (!RULES.has(k)) return err(`unknown rule "${k}"`);
    let it;
    if (head === 'gap') {
      if (f.length < 6 || f.length > 7) return err(`gap needs 6–7 fields, has ${f.length}`);
      const [, prompt, ans, en, hint, explain, de = ''] = f;
      if (prompt.split('___').length !== 2) return err('gap prompt needs exactly one ___');
      const answers = ans.split(' / ').map(s => s.trim()).filter(Boolean);
      if (!answers.length) return err('no answer');
      if (!en) return err('no English');
      it = { type: 'gap', rules, instruction: INSTR.gap, prompt, en, ro: prompt.replace('___', answers[0]), answers, hint, explain, de };
    } else if (head === 'mc') {
      if (f.length < 6 || f.length > 7) return err(`mc needs 6–7 fields, has ${f.length}`);
      const [, prompt, opts, en, hint, explain, de = ''] = f;
      const options = opts.split(' / ').map(s => s.trim());
      const right = options.filter(o => o.startsWith('*'));
      if (right.length !== 1) return err('mc needs exactly one option marked with *');
      const clean = options.map(o => o.replace(/^\*/, '').trim());
      if (clean.length < 3 || clean.length > 4) return err('mc needs 3–4 options');
      if (new Set(clean.map(norm)).size !== clean.length) return err('mc options repeat');
      const gap = prompt.includes('___');
      if (gap && prompt.split('___').length !== 2) return err('mc prompt has more than one ___');
      if (gap && !en) return err('no English');
      const ans = right[0].slice(1).trim();
      it = { type: 'mc', rules, instruction: gap ? INSTR.mc : INSTR.mcMeaning, prompt, en: gap ? en : '', ro: gap ? prompt.replace('___', ans) : prompt, answers: [ans], options: clean, hint, explain, de };
    } else if (head === 'tr') {
      let x = null; const g = f.filter(s => { if (/^x:/.test(s)) { x = s.slice(2).split(',').map(t => t.trim()).filter(Boolean); return false } return true });
      if (g.length < 5 || g.length > 6) return err(`tr needs 5–6 fields (plus x:), has ${g.length}`);
      const [, en, ans, hint, explain, de = ''] = g;
      const answers = ans.split(' / ').map(s => s.trim()).filter(Boolean);
      if (!en || !answers.length) return err('tr needs English and an answer');
      for (const a of answers) if (!/[.?!]$/.test(a)) return err(`translation "${a}" should end with . ? or !`);
      if (x) {
        if (x.length < 2 || x.length > 3) return err('x: needs 2–3 distractors');
        const w = new Set(words(answers[0]).map(s => s.toLowerCase()));
        for (const d of x) if (w.has(d.toLowerCase())) return err(`distractor "${d}" is a word of the answer`);
      }
      it = { type: 'translate', rules, instruction: INSTR.tr, prompt: en, en, ro: answers[0], answers, hint, explain, de };
      if (x) it.x = x;
    } else return err(`unknown type "${head}" (gap, mc, tr)`);
    const key = norm(it.ro) + '|' + it.type;
    if (seenRo.has(key)) return err(`same sentence as ${seenRo.get(key)}`);
    seenRo.set(key, at);
    let id = hash(rule + '|' + it.type + '|' + norm(it.prompt)); while (ids.has(id)) id += 'x';
    ids.add(id); it.id = id;
    for (const k of Object.keys(it)) if (it[k] === '') delete it[k];
    items.push(it);
  });
}

// Report: exercises per rule and type.
const per = {}; for (const it of items) for (const k of it.rules) { per[k] = per[k] || { gap: 0, mc: 0, translate: 0, tiles: 0 }; per[k][it.type]++; if (it.x) per[k].tiles++ }
const THIN = 12; // the report lists rules with fewer exercises than this
const thin = [...RULES].filter(k => !per[k] || per[k].gap + per[k].mc + per[k].translate < THIN);
const report = [`Exercise bank: ${items.length} exercises in ${files.length} files, ${Object.keys(per).length} of ${RULES.size} rules.`,
  `By type: gap ${items.filter(i => i.type === 'gap').length}, mc ${items.filter(i => i.type === 'mc').length}, translate ${items.filter(i => i.type === 'translate').length} (${items.filter(i => i.x).length} also as tiles).`,
  thin.length ? `Rules with fewer than ${THIN} exercises: ${thin.join(', ')}` : `Every rule has at least ${THIN} exercises.`, '',
  'rule\tgap\tmc\ttranslate\ttiles', ...[...RULES].map(k => [k, ...(per[k] ? [per[k].gap, per[k].mc, per[k].translate, per[k].tiles] : [0, 0, 0, 0])].join('\t'))].join('\n');

if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s); nothing written.`); process.exit(1) }
console.log(report.split('\n').slice(0, 3).join('\n'));
if (CHECK) process.exit(0);
fs.writeFileSync(path.join(ROOT, 'data/bank-report.txt'), report + '\n');
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, `/* Exercise bank, generated by scripts/build-bank.js from data/bank/*.txt; do not edit by hand. */\nwindow.RO_BANK=[\n${items.map(it => JSON.stringify(it)).join(',\n')}\n];\n`);
console.log(`Wrote ${path.relative(ROOT, OUT)} (${(fs.statSync(OUT).size / 1024).toFixed(0)} KB) and data/bank-report.txt.`);
