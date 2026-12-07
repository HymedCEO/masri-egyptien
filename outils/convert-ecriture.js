// Conversion mécanique des champs en écriture latine vers la règle v3 :
// 9 → q, 5 → kh, lettre doublée (chadda) → lettre + apostrophe. Ne touche pas aux explications en français.
const fs = require('fs'), path = require('path');
// Règle v4 : hamza = apostrophe ; chadda = caron (ˇ) sur la lettre doublée.
const CARON = '\u030C';
const conv = s => String(s)
  .replace(/9/g, 'q').replace(/5/g, 'kh')
  .replace(/(ch|kh|gh|sh|[bdfgjklmnpqrstvwyzṣḍṭẓ37])\1/giu, '$1' + CARON)                       // ancienne double lettre
  .replace(/([aeiouāīūéô])(ch|kh|gh|sh|[bdfgjklmnpqrstvwyzṣḍṭẓ37])'/giu, '$1$2' + CARON)          // ancienne chadda v3 (apostrophe)
  .replace(/2/g, "'")                                                                               // hamza
  .normalize('NFD').replace(/[\u0300-\u036f]+/g, m => m)                                            // garde l'accent séparé (sinon ť ressemble à t')
  .replace(/([aeiou])\u0304/g, (m, v) => ({ a: 'ā', e: 'é', i: 'ī', o: 'ô', u: 'ū' })[v])             // voyelles longues recomposées
  .replace(/([sdtz])\u0323/g, (m, c) => ({ s: 'ṣ', d: 'ḍ', t: 'ṭ', z: 'ẓ' })[c])                  // emphatiques recomposées
  .replace(/([SDTZ])\u0323/g, (m, c) => ({ S: 'Ṣ', D: 'Ḍ', T: 'Ṭ', Z: 'Ẓ' })[c])
  .replace(/([AEIOU])\u0304/g, (m, v) => ({ A: 'Ā', E: 'É', I: 'Ī', O: 'Ô', U: 'Ū' })[v]);
module.exports = conv;
if (require.main === module) {
  for (const [file, name] of [['data-ex1.js', 'EX1'], ['data-ex1-ma.js', 'EX1_MA'], ['data-ex2.js', 'EX2'], ['data-ex2-ma.js', 'EX2_MA']]) {
    global.window = {}; const p = path.resolve(__dirname, '..', file); delete require.cache[p]; require(p);
    const D = window[name];
    for (const q of D) {
      if (q.options) { q.dz = conv(q.dz); q.options.forEach(o => o.eg = conv(o.eg)); }
      else {
        q.answer.forEach(w => w.eg = conv(w.eg)); q.traps.forEach(t => t.eg = conv(t.eg));
        if (q.alternatives) q.alternatives = q.alternatives.map(a => a.map(conv));
        if (q.optional) q.optional = q.optional.map(conv);
      }
    }
    fs.writeFileSync(p, `window.${name} = ` + JSON.stringify(D, null, 2) + ';\n');
    console.log(file, D.length, 'items convertis');
  }
}
