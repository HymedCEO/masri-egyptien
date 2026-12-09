// Égyptien parlé : pas de voyelles de cas en fin de mot (kataba → katab, bētu, pas bētuhu).
// On pose un soukoun (ْ) sur la dernière consonne de chaque mot avant de l'envoyer à la synthèse vocale,
// sinon la voix lit en arabe classique. Exceptions : voyelles longues (ا ى و ي), ه (souvent prononcé -u ou -a : bitā3u, da)
// et quelques mots dont la voyelle finale ne s'écrit pas (inta).
(function (root) {
  const NO = /[اىويهأإآ]/, DIA = /[ً-ِْٰ]$/, KEEP = new Set(['انت', 'إنت', 'أنت']);
  function sukun(text) {
    return String(text).replace(/[\u0621-\u0652\u0670]+/g, w => {
      const bare = w.replace(/[ً-ْٰ]/g, '');
      if (KEEP.has(bare) || bare.length < 2) return w;
      const last = bare.slice(-1);
      if (NO.test(last) || DIA.test(w)) return w;
      return w + 'ْ';
    });
  }
  root.MASRI_SUKUN = sukun;
  if (typeof module !== 'undefined') module.exports = sukun;
})(typeof window !== 'undefined' ? window : globalThis);
