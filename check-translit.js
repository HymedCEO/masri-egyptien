// Contrôle de la règle d'écriture v4 : node check-translit.js <fichier> <VARIABLE>
// 3 = ع · 7 = ح · h = ه · kh = خ · gh = غ · q = ق · k = ك · ' = ء (hamza) · chadda = ˇ (caron U+030C) sur la lettre doublée
global.window = {};
const [,, file, name] = process.argv;
require(require('path').resolve(file));
const D = window[name];
const errs = [];
const cnt = (s, re) => (String(s).match(re) || []).length;
function pair(id, where, lat, ar) {
  if (!lat || !ar) return;
  const L = String(lat).toLowerCase();
  const checks = [
    ['ع', /ع/g, '3', /3/g], ['ح', /ح/g, '7', /7/g], ['خ', /خ/g, 'kh', /kh/g],
    ['ق', /ق/g, 'q', /q/g], ['غ', /غ/g, 'gh', /gh/g], ['ك', /ك/g, 'k (hors kh)', /k(?!h)/g]
  ];
  for (const [n, rA, l, rL] of checks) {
    const a = cnt(ar, rA), b = cnt(L, rL);
    if (a !== b) errs.push(`${id} ${where} : ${a} × ${n} en arabe mais ${b} × ${l} en latin → « ${lat} » / « ${ar} »`);
  }
  if (/[ʿʾ’259ʃ\u0306]/.test(lat)) errs.push(`${id} ${where} : ancien signe (ʿ ʾ ’ 2 5 9) dans « ${lat} »`);
  const N = L.replace(/\([^)]*\)/g, '').normalize('NFD');   // les précisions en français entre parenthèses ne sont pas de l'arabe
  const dbl = N.match(/(ch|kh|gh|sh|[bdfgjklmnpqrstvwyzṣḍṭẓ37])\1/u);
  if (dbl) errs.push(`${id} ${where} : lettre doublée « ${dbl[0]} » → écrire la chadda avec ˇ dans « ${lat} »`);
}
const textFields = [];
for (const q of D) {
  if (q.kind === 'vocab' || q.kind === 'verbe') {
    for (const k of ['eg', 'dz', 'ma', 'fos7a']) {
      const v = q[k]; if (!v) continue;
      if (v.l) pair(q.id, k, v.l, v.ar);
      if (v.past) { pair(q.id, k + ' passé', v.past, v.pastAr); pair(q.id, k + ' présent', v.pres, v.presAr); }
    }
    if (q.conj) for (const [t, forms] of Object.entries(q.conj)) for (const [p, f] of Object.entries(forms)) pair(q.id, `conj ${t} ${p}`, f.l, f.ar);
    textFields.push([q.id, 'note', q.note]);
    continue;
  }
  if (q.options) {
    pair(q.id, 'source', q.dz, q.dzAr);
    q.options.forEach((o, i) => pair(q.id, 'option ' + (i + 1), o.eg, o.egAr));
    textFields.push([q.id, 'rule', q.rule], ...q.options.map((o, i) => [q.id, 'why ' + (i + 1), o.why]));
    const egs = q.options.map(o => o.eg.toLowerCase().replace(/[.?!,]/g, '').trim());
    if (new Set(egs).size !== egs.length) errs.push(`${q.id} : deux options identiques`);
  } else {
    q.answer.forEach((w, i) => pair(q.id, 'mot ' + (i + 1), w.eg, w.ar));
    q.traps.forEach((t, i) => pair(q.id, 'piège ' + (i + 1), t.eg, t.ar));
    textFields.push([q.id, 'rule', q.rule], [q.id, 'tip', q.tip], ...q.traps.map((t, i) => [q.id, 'why piège ' + (i + 1), t.why]), ...q.answer.map((w, i) => [q.id, 'gloss ' + (i + 1), w.gloss]));
    const a = q.answer.map(w => w.eg);
    for (const t of q.traps) if (a.includes(t.eg)) errs.push(`${q.id} : le piège « ${t.eg} » a le même texte qu'un mot de la réponse`);
    if (new Set(q.traps.map(t => t.eg)).size !== q.traps.length) errs.push(`${q.id} : deux pièges identiques`);
    for (const o of (q.optional || [])) if (!a.includes(o)) errs.push(`${q.id} : le mot facultatif « ${o} » n'est pas dans la réponse`);
    for (const alt of (q.alternatives || [])) if (alt.slice().sort().join('|') !== a.slice().sort().join('|')) errs.push(`${q.id} : alternative avec d'autres mots que la réponse`);
  }
}
// Explications : aucun mot arabizi à l'ancienne (5 ou 9 dans un mot, ʿ ʾ) ; signale les mots arabizi à lettre doublée
for (const [id, where, t] of textFields) {
  if (!t) continue;
  const words = String(t).match(/[\p{L}\p{N}'’-]+/gu) || [];
  for (const w of words) {
    const n = w.normalize('NFD');
    if (/[ʿʾ]/.test(w) || (/[259]/.test(w) && /\p{L}/u.test(w))) errs.push(`${id} ${where} : ancienne écriture « ${w} »`);
    else if (/[378āīūéôṣḍṭẓ\u030C]/u.test(n) && /\p{L}/u.test(w) && /(ch|kh|gh|sh|[bdfgjklmnpqrstvwyzṣḍṭẓ37])\1/iu.test(n)) errs.push(`${id} ${where} : chadda à écrire avec ˇ « ${w} »`);
  }
}
console.log(D.length + ' items, ' + errs.length + ' erreur(s)');
errs.slice(0, 60).forEach(e => console.log(' - ' + e));
process.exit(errs.length ? 1 : 0);
