/* Masri — générateur de prix en égyptien (chiffres et argent)
   Écriture latine : 3 = ع, 7 = ح, 5 = خ, 9 = ق, 2 = ء. */
(function (root) {
  'use strict';
  // [latin, arabe]
  const U = [null, ['wa7ed', 'واحد'], ['itnén', 'اتنين'], ['talāta', 'تلاتة'], ['arba3a', 'أربعة'], ['khamsa', 'خمسة'],
    ['siťa', 'ستة'], ['sab3a', 'سبعة'], ['tamanya', 'تمانية'], ['tis3a', 'تسعة']];
  const TEN = ['3achara', 'عشرة'];
  const TEENS = { 11: ['7idāchar', 'حداشر'], 12: ['itnāchar', 'اتناشر'], 13: ['talaťāchar', 'تلتاشر'], 14: ['arba3tāchar', 'أربعتاشر'],
    15: ['khamastāchar', 'خمستاشر'], 16: ['siťāchar', 'ستاشر'], 17: ['saba3tāchar', 'سبعتاشر'], 18: ['tamantāchar', 'تمنتاشر'], 19: ['tisa3tāchar', 'تسعتاشر'] };
  const TENS = [null, null, ['3ichrīn', 'عشرين'], ['talatīn', 'تلاتين'], ['arbi3īn', 'أربعين'], ['khamsīn', 'خمسين'],
    ['siťīn', 'ستين'], ['sab3īn', 'سبعين'], ['tamanīn', 'تمانين'], ['tis3īn', 'تسعين']];
  const HUND = [null, ['miy̌a', 'مية'], ['mitén', 'ميتين'], ['tultumiy̌a', 'تلتمية'], ['rub3umiy̌a', 'ربعمية'], ['khumsumiy̌a', 'خمسمية'],
    ['suťumiy̌a', 'ستمية'], ['sub3umiy̌a', 'سبعمية'], ['tumnumiy̌a', 'تمنمية'], ['tus3umiy̌a', 'تسعمية']];
  const THOU = [null, ['alf', 'ألف'], ['alfén', 'ألفين'], ['talat t-alāf', 'تلات تلاف'], ['arba3t alāf', 'أربعة آلاف'], ['khamast alāf', 'خمسة آلاف'],
    ['siť t-alāf', 'ستة آلاف'], ['saba3t alāf', 'سبعة آلاف'], ['tamant alāf', 'تمانية آلاف'], ['tisa3t alāf', 'تسعة آلاف'], ['3achart alāf', 'عشرة آلاف']];
  const GNEH = ['gnéh', 'جنيه'], GNEHEN = ['gnéhén', 'جنيهين'];

  // Maghreb (pour les comparaisons dans les explications)
  const MAG = {
    dz: { two: 'zouj', u: [null, 'wa7ed', 'zouj', 'tlāta', 'rab3a', 'khamsa', 'seťa', 'sab3a', 'tmanya', 'tes3a'], h: [null, 'mya', 'mitīn', 'tlet mya', 'rba3 mya', 'khems mya', 'seť mya', 'sba3 mya', 'tmen mya', 'tse3 mya'], money: 'dinar' },
    ma: { two: 'jouj', u: [null, 'wa7ed', 'jouj', 'tlāta', 'rb3a', 'khmsa', 'seťa', 'sb3a', 'tmenya', 'ts3ud'], h: [null, 'mya', 'mitīn', 'tlt mya', 'rb3 mya', 'khems mya', 'seť mya', 'sb3 mya', 'tmn mya', 'ts3 mya'], money: 'dirham' }
  };
  MAG.ma.u[9] = 'ts3ud';

  // Découpe un nombre < 100 en blocs
  function under100(n) {
    if (n === 0) return [];
    if (n < 10) return [{ l: U[n][0], a: U[n][1], v: n, role: 'unité' }];
    if (n === 10) return [{ l: TEN[0], a: TEN[1], v: 10, role: 'dix' }];
    if (n < 20) return [{ l: TEENS[n][0], a: TEENS[n][1], v: n, role: 'onze à dix-neuf' }];
    const t = Math.floor(n / 10), u = n % 10;
    if (!u) return [{ l: TENS[t][0], a: TENS[t][1], v: t * 10, role: 'dizaine' }];
    return [{ l: U[u][0], a: U[u][1], v: u, role: 'unité' }, { l: TENS[t][0], a: TENS[t][1], v: t * 10, role: 'dizaine' }];
  }
  // Blocs d'un nombre jusqu'à 99 999
  function blocks(n) {
    const out = [];
    const th = Math.floor(n / 1000), rest = n % 1000, h = Math.floor(rest / 100), r = rest % 100;
    if (th) {
      if (th <= 10) out.push({ l: THOU[th][0], a: THOU[th][1], v: th * 1000, role: 'milliers' });
      else { const b = under100(th); b.forEach(x => x.role = 'milliers'); out.push(...b, { l: 'alf', a: 'ألف', v: 0, role: 'mot « mille »' }); }
    }
    if (h) out.push({ l: HUND[h][0], a: HUND[h][1], v: h * 100, role: 'centaines' });
    out.push(...under100(r));
    return out;
  }
  // Phrase complète (avec « w » / « و » entre les blocs) et la monnaie
  function say(n) {
    const b = blocks(n);
    const lat = [], ar = [], tokens = [];
    b.forEach((x, i) => {
      // le « alf » qui suit 11-99 (milliers) ne prend pas de « w »
      const joined = i > 0 && !(x.role === 'mot « mille »');
      lat.push((joined ? 'w ' : '') + x.l);
      const a = (joined ? 'و' : '') + x.a;
      ar.push(a); tokens.push(a);
    });
    let curL, curA;
    if (n === 1) { return { n, lat: 'gnéh wa7ed', ar: 'جنيه واحد', tokens: ['جنيه', 'واحد'], blocks: b }; }
    if (n === 2) { return { n, lat: GNEHEN[0], ar: GNEHEN[1], tokens: [GNEHEN[1]], blocks: b }; }
    curL = GNEH[0]; curA = GNEH[1];
    return { n, lat: lat.join(' ') + ' ' + curL, ar: ar.join(' ') + ' ' + curA, tokens: tokens.concat([curA]), blocks: b };
  }
  // Variante fautive « ordre français » : dizaine avant unité
  function frenchOrder(n) {
    const s = say(n); const b = s.blocks;
    const i = b.findIndex(x => x.role === 'unité'), j = b.findIndex(x => x.role === 'dizaine');
    if (i < 0 || j !== i + 1) return null;
    const lat = s.lat.replace(b[i].l + ' w ' + b[j].l, b[j].l + ' w ' + b[i].l);
    const ar = s.ar.replace(b[i].a + ' و' + b[j].a, b[j].a + ' و' + b[i].a);
    return lat === s.lat ? null : { lat, ar };
  }
  // Variante maghrébine pour les centaines 200-900 ou le 2
  function maghrebHundreds(n, lang) {
    const s = say(n), h = Math.floor((n % 1000) / 100);
    if (h < 3) return null;
    const m = MAG[lang] || MAG.dz;
    return { lat: s.lat.replace(HUND[h][0], m.h[h]), ar: null, mag: m.h[h] };
  }
  function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  // Prix « réalistes » selon la difficulté
  function randomPrice(level) {
    const r = Math.random();
    if (level === 1 || (level == null && r < 0.2)) return randInt(1, 19);
    if (level === 2 || (level == null && r < 0.5)) return randInt(20, 99);
    if (level === 3 || (level == null && r < 0.85)) { const n = randInt(1, 9) * 100 + (Math.random() < 0.5 ? randInt(1, 9) * 10 : randInt(0, 99)); return n; }
    return randInt(1, 25) * 1000 + (Math.random() < 0.6 ? randInt(0, 9) * 100 : 0) + (Math.random() < 0.3 ? 50 : 0);
  }
  // Explication détaillée
  function explain(n, lang) {
    const s = say(n), m = MAG[lang] || MAG.dz, b = s.blocks;
    const parts = b.map(x => `${x.l} (${x.v || '×1000'})`).join(' + ');
    const tips = [];
    if (b.some(x => x.role === 'unité') && b.some(x => x.role === 'dizaine')) tips.push('L\'unité se dit avant la dizaine, comme au Maghreb et en fos7a : 25 = khamsa w 3ichrīn (« cinq et vingt »).');
    if (b.some(x => x.v === 2)) tips.push(`Le 2 se dit itnén en égyptien (comme le fos7a ithnān), jamais ${m.two}.`);
    if (b.some(x => x.role === 'onze à dix-neuf')) tips.push('De 11 à 19, les nombres finissent en -āchar au Caire (7idāchar, khamastāchar), là où le Maghreb dit -ach (7dāch, khmesṭāch).');
    const h = Math.floor((n % 1000) / 100);
    if (h >= 3) tips.push(`Les centaines de 300 à 900 forment un seul mot qui change de voyelles : ${HUND[h][0]} (et pas ${m.h[h]}).`);
    if (h === 2) tips.push("200 se dit mitén, le duel de miy̌a.");
    if (n >= 1000) tips.push('1 000 = alf, 2 000 = alfén (duel), de 3 000 à 10 000 on dit alāf (talat t-alāf), et à partir de 11 000 on revient à alf (7idāchar alf).');
    if (n === 2) tips.push('Pour 2 livres, on emploie le duel : gnéhén.');
    if (n > 2) tips.push('Le prix se termine par gnéh (جنيه, la livre). On entend aussi gnéhāt après 3 à 10.');
    tips.push(`En ${lang === 'ma' ? 'marocain' : 'algérien'}, la monnaie serait le ${m.money} ; ici, tout se compte en gnéh.`);
    return { decompose: parts, tips };
  }
  // Toutes les petites briques audio (pour générer les fichiers)
  function audioTokens() {
    const set = new Set();
    const add = a => { set.add(a); set.add('و' + a); };
    U.slice(1).forEach(x => add(x[1])); add(TEN[1]);
    Object.values(TEENS).forEach(x => add(x[1])); TENS.slice(2).forEach(x => add(x[1]));
    HUND.slice(1).forEach(x => add(x[1])); THOU.slice(1).forEach(x => add(x[1]));
    set.add('ألف'); set.add(GNEH[1]); set.add(GNEHEN[1]); set.add('جنيه'); set.add('واحد');
    return Array.from(set);
  }
  root.MASRI_NUM = { say, blocks, frenchOrder, maghrebHundreds, randomPrice, explain, audioTokens, MAG, HUND };
})(typeof window !== 'undefined' ? window : globalThis);
