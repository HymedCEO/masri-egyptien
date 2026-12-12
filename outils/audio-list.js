// Relance du 7 décembre 2026 (verbes en « se… »)
// Liste toutes les phrases à lire : node outils/audio-list.js > liste.json
// La clé doit rester identique à celle calculée dans app.js (FNV-1a sur « voix|texte »).
global.window = {};
const path = require('path');
for (const f of ['data-ex1.js', 'data-ex1-ma.js', 'data-ex2.js', 'data-ex2-ma.js', 'numbers.js', 'data-vocab.js', 'data-verbes.js', 'data-bases.js', 'data-conv.js', 'data-nego.js']) { try { require(path.resolve(__dirname, '..', f)); } catch (e) { if (!/data-(vocab|verbes|bases|conv|nego)/.test(f)) throw e; } }
function fnv(str) { const b = Buffer.from(str, 'utf8'); let h = 0x811c9dc5; for (const x of b) { h ^= x; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
const VOICES = { eg: 'ar-EG-SalmaNeural', dz: 'ar-DZ-IsmaelNeural', ma: 'ar-MA-JamalNeural' };
const out = new Map();
const sukun = require(path.resolve(__dirname, '..', 'sukun.js'));
// la clé reste calculée sur le texte d'origine (comme dans app.js) ; la voix reçoit le texte sans voyelles finales
const add = (v, text) => { if (!text) return; const key = fnv(v + '|' + text); out.set(key, { key, voice: VOICES[v], text: sukun(text) }); };
for (const [list, v] of [[window.EX1, 'dz'], [window.EX1_MA, 'ma']]) for (const q of list) { add(v, q.dzAr); q.options.forEach(o => add('eg', o.egAr)); }
for (const list of [window.EX2, window.EX2_MA]) for (const q of list) { q.answer.forEach(w => add('eg', w.ar)); add('eg', q.answer.map(w => w.ar).join(' ')); }
window.MASRI_NUM.audioTokens().forEach(t => add('eg', t));
for (const w of (window.VOCAB || [])) { add('eg', w.eg && w.eg.ar); add('dz', w.dz && w.dz.ar); add('ma', w.ma && w.ma.ar); }
for (const v of (window.VERBES || [])) {
  add('eg', v.eg.pastAr); add('dz', v.dz && v.dz.pastAr); add('ma', v.ma && v.ma.pastAr);
  if (v.conj) for (const t of Object.values(v.conj)) for (const f of Object.values(t)) add('eg', f.ar);
}
add('eg', 'أهلاً وسهلاً، إزيك؟');
// Les bases, la conversation et la négociation (les répliques avec un prix {p} sont lues autrement)
const egOk = t => t && !/\{p\}/.test(t) && /[\u0600-\u06FF]/.test(t);
for (const b of (window.BASES || [])) { b.lesson.blocks.forEach(k => (k.ex || []).forEach(e => egOk(e[1]) && add('eg', e[1]))); b.items.forEach(x => { egOk(x.q[1]) && add('eg', x.q[1]); egOk(x.a[1]) && add('eg', x.a[1]); }); }
for (const sc of (window.CONV_SCENES || [])) sc.turns.forEach(t => [t.say, t.sayF, t.a, t.aF].forEach(x => x && egOk(x[1]) && add('eg', x[1])));
if (window.NEGO) { const N = window.NEGO; ['open', 'openF', 'press', 'insult', 'accept', 'bye', 'wrap'].forEach(k => (N[k] || []).forEach(x => egOk(x[1]) && add('eg', x[1])));
  N.talk.forEach(t => { [t.v, t.vF].forEach(x => x && egOk(x[1]) && add('eg', x[1])); t.o.forEach(o => [o.a, o.aF, o.r].forEach(x => x && egOk(x[1]) && add('eg', x[1]))); }); }
process.stdout.write(JSON.stringify(Array.from(out.values()), null, 0));
