// Start a new pass on a problem: copies the untouched starter, tests and README into attempts/.
// The README copy is git-ignored (see .gitignore); the original stays in react/, python/ or cpp/.
// Usage: pnpm new-pass 04 learn      React problem 04   (mode: learn | pair | exam)
//        pnpm new-pass py01 learn    Python problem 01
//        pnpm new-pass cpp01 learn   C++ problem 01
import fs from 'node:fs';
import path from 'node:path';

const [arg, mode = 'learn'] = process.argv.slice(2);
const lang = !arg ? 'react' : arg.startsWith('py') ? 'python' : arg.startsWith('cpp') ? 'cpp' : 'react';
const num = arg && arg.replace(/^(py|cpp)/, '');
if (!num || !['learn', 'pair', 'exam'].includes(mode)) {
  console.error('Usage: pnpm new-pass <04 | py01 | cpp01> <learn|pair|exam>');
  process.exit(1);
}
const name = fs.readdirSync(lang).find(d => d.startsWith(num + '-'));
if (!name) { console.error(`No problem ${num} in ${lang}/`); process.exit(1); }

const prefix = { python: 'py-', cpp: 'cpp-', react: '' }[lang];
const base = path.join('attempts', prefix + name);
fs.mkdirSync(base, { recursive: true });
const passes = fs.readdirSync(base).filter(d => d.startsWith('pass-')).length;
const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
const dest = path.join(base, `pass-${passes + 1}_${today}_${mode}`);

fs.mkdirSync(dest);
for (const f of fs.readdirSync(path.join(lang, name))) {
  if (!fs.statSync(path.join(lang, name, f)).isFile()) continue;
  fs.copyFileSync(path.join(lang, name, f), path.join(dest, f));
}
console.log(`New pass: ${dest}`);
const where = dest.split(path.sep).join('/');
console.log({
  react: `Tests: pnpm exec jest --watchAll ${where}`,
  python: `Tests: uv run pytest ${where}`,
  cpp: `Tests: pnpm cpp ${num}`,
}[lang]);
