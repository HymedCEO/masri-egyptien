// Convertit les mots arabizi cités dans les explications vers la règle v4, sans toucher au français.
const fs = require('fs'), path = require('path');
const conv = require('./convert-ecriture.js');
const C = "(ch|kh|gh|sh|[bdfgjklmnpqrstvwyzṣḍṭẓ37])", V = '[aeiouāīūēō]';
const isArabizi = w => {
  const n = w.normalize('NFD');
  if (/[0-9]/.test(w) && /\p{L}/u.test(w) && /[23579]/.test(w)) return true;
  if (/[āīūēōṣḍṭẓ]/u.test(w)) return true;
  if (new RegExp(V + C + "'" + V, 'iu').test(n)) return true;
  return false;
};
const fix = t => t == null ? t : String(t).replace(/[\p{L}\p{N}'̌̀-ͯ-]+/gu, w => isArabizi(w) ? conv(w) : w);
module.exports = fix;
if (require.main === module) {
  for (const [file, name] of [['data-ex1.js', 'EX1'], ['data-ex1-ma.js', 'EX1_MA'], ['data-ex2.js', 'EX2'], ['data-ex2-ma.js', 'EX2_MA']]) {
    global.window = {}; const p = path.resolve(__dirname, '..', file); delete require.cache[p]; require(p);
    const D = window[name];
    for (const q of D) {
      q.rule = fix(q.rule);
      if (q.options) q.options.forEach(o => o.why = fix(o.why));
      else { q.tip = fix(q.tip); q.traps.forEach(t => t.why = fix(t.why)); q.answer.forEach(w => w.gloss = fix(w.gloss)); }
    }
    fs.writeFileSync(p, `window.${name} = ` + JSON.stringify(D, null, 2) + ';\n');
  }
}
