// Masri · dictionnaire et traducteur hors ligne (français ⇄ égyptien du Caire)
// Tout vient des données de l'appli (vocabulaire, verbes conjugués, phrases des exercices) : rien en ligne.
// Le traducteur assemble mot à mot : la phrase n'est pas toujours parfaite, mais elle se comprend.
(function () {
  const W = window;
  // ---------- normalisation ----------
  const deacc = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const nfr = s => deacc(s).toLowerCase().replace(/[’']/g, "' ").replace(/[^a-z0-9' -]+/g, ' ').replace(/\s+/g, ' ').trim();
  // égyptien en lettres latines : sans accents ni carons, ' et - retirés (on tape « bikam da » ou « bikām da »)
  const neg = s => deacc(s).toLowerCase().replace(/[ʼ'’`]/g, '').replace(/-/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').replace(/ou/g, 'u').replace(/([a-z])\1/g, '$1').replace(/\s+/g, ' ').trim();
  const nar = s => String(s || '').replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[؟?!.,،:;«»"]/g, ' ').replace(/\s+/g, ' ').trim();
  const isAr = s => /[\u0600-\u06FF]/.test(s);
  // les variantes d'un libellé français : « je, moi » → je / moi ; « combien ? (nombre) » → combien
  const frKeys = fr => String(fr).replace(/\([^)]*\)/g, '').split(/[,/;]| ou /).map(x => nfr(x).replace(/ \?$/, '')).filter(x => x && x.length > 0);

  // conjugaison approximative pour les verbes qui n'ont que « il a … / il … » (se comprend, sans être toujours parfaite)
  function synth(eg) {
    const P = eg.past, Pa = eg.pastAr || '', pr = eg.pres, pa = eg.presAr || '';
    const r = pr.replace(/^y/, ''), r0 = r.replace(/^[iu]/, ''), ra = pa.replace(/^ي/, '');
    const pt = P.replace(/ā(\S)$/, 'i$1').replace(/a$/, 'é').replace(/i$/, 'ī');
    const C = (l, ar) => ({ l, ar });
    return {
      past: { ana: C(pt + 't', Pa + 'ت'), inta: C(pt + 't', Pa + 'ت'), inti: C(pt + 'ti', Pa + 'تي'), huwa: C(P, Pa), hiya: C(P + 'it', Pa + 'ت'), i7na: C(pt + 'na', Pa + 'نا'), intu: C(pt + 'tu', Pa + 'توا'), huma: C(P + 'u', Pa + 'وا') },
      pres: { ana: C('ba' + r0, 'با' + ra), inta: C('bit' + r, 'بت' + ra), inti: C('bit' + r + 'i', 'بت' + ra + 'ي'), huwa: C('bi' + pr, 'بي' + ra), hiya: C('bit' + r, 'بت' + ra), i7na: C('bin' + r, 'بن' + ra), intu: C('bit' + r + 'u', 'بت' + ra + 'وا'), huma: C('bi' + pr + 'u', 'بي' + ra + 'وا') },
      fut: { ana: C('7a' + r0, 'حا' + ra), inta: C('7at' + r, 'حت' + ra), inti: C('7at' + r + 'i', 'حت' + ra + 'ي'), huwa: C('7a' + pr, 'حي' + ra), hiya: C('7at' + r, 'حت' + ra), i7na: C('7an' + r, 'حن' + ra), intu: C('7at' + r + 'u', 'حت' + ra + 'وا'), huma: C('7a' + pr + 'u', 'حي' + ra + 'وا') }
    };
  }
  let IDX = null;
  function build() {
    const E = [];   // entrées du dictionnaire : { fr, eg, ar, kind, cat, note }
    (W.VOCAB || []).forEach(v => v.eg && E.push({ fr: v.fr, eg: v.eg.l, ar: v.eg.ar, kind: 'mot', cat: v.cat, note: v.note || '' }));
    (W.LEXIQUE || []).forEach(x => x && x[0] && x[1] && E.push({ fr: x[0], eg: x[1], ar: x[2] || '', kind: 'mot', cat: x[3] || '', note: '' }));
    (W.VERBES || []).forEach(v => v.eg && E.push({ fr: v.fr, eg: v.eg.past + ' / ' + v.eg.pres, ar: v.eg.pastAr, kind: 'verbe', cat: v.cat, note: 'il a … / il …', verb: v }));
    // phrases des exercices (la bonne réponse égyptienne)
    const P = [];
    const addP = (fr, eg, ar) => { if (fr && eg) P.push({ fr: String(fr).trim(), eg: String(eg).trim(), ar: ar || '', kind: 'phrase' }); };
    [].concat(W.EX1 || [], W.EX1_MA || []).forEach(x => { const o = (x.options || []).find(y => y.ok); if (o) addP(x.fr, o.eg, o.egAr); });
    [].concat(W.EX2 || [], W.EX2_MA || []).forEach(x => x.answer && addP(x.fr, x.answer.map(a => a.eg).join(' '), x.answer.map(a => a.ar).join(' ')));
    (W.CONV_SCENES || []).forEach(sc => sc.turns.forEach(t => { addP(t.say[2], t.say[0], t.say[1]); addP(t.a[2], t.a[0], t.a[1]); }));
    (W.BASES || []).forEach(b => { b.lesson.blocks.forEach(k => (k.ex || []).forEach(e => addP(e[2], e[0], e[1]))); b.items.forEach(x => x.a && x.a[1] && addP(x.a[2], x.a[0], x.a[1])); });
    if (W.NEGO) ['open', 'press', 'accept', 'bye', 'wrap'].forEach(k => (W.NEGO[k] || []).forEach(x => !/\{p\}/.test(x[0]) && addP(x[2], x[0], x[1])));
    if (W.NEGO) W.NEGO.talk.forEach(t => { addP(t.v[2], t.v[0], t.v[1]); t.o.forEach(o => o.ok > 0 && addP(o.a[2], o.a[0], o.a[1])); });
    const seen = new Set(), PH = P.filter(p => { const k = nfr(p.fr) + '|' + neg(p.eg); if (seen.has(k)) return false; seen.add(k); return true; });
    PH.forEach(p => { p.fT = nfr(p.fr).split(' '); p.eT = neg(p.eg).split(' '); p.aT = nar(p.ar).split(' '); });

    // français → égyptien : expressions (jusqu'à 4 mots) et mots
    const FR = new Map();
    const put = (k, val) => { if (k && !FR.has(k)) FR.set(k, val); };
    (W.VOCAB || []).forEach(v => v.eg && frKeys(v.fr).forEach(k => put(k, { eg: v.eg.l, ar: v.eg.ar, fr: v.fr })));
    const first = t => String(t || '').split(/\s*\(/)[0].trim();
    (W.LEXIQUE || []).forEach(x => x && x[1] && frKeys(x[0]).forEach(k => put(k, { eg: first(x[1]), ar: first(x[2]), fr: x[0] })));
    // égyptien → français : mots du vocabulaire et toutes les formes conjuguées
    const EG = new Map(), AR = new Map();
    const putE = (l, ar, fr, extra) => { const k = neg(l); if (k && !EG.has(k)) EG.set(k, Object.assign({ fr, eg: l, ar }, extra)); const a = nar(ar); if (a && !AR.has(a)) AR.set(a, Object.assign({ fr, eg: l, ar }, extra)); };
    (W.VOCAB || []).forEach(v => v.eg && putE(v.eg.l, v.eg.ar, v.fr.replace(/\s*\?$/, ''), {}));
    (W.LEXIQUE || []).forEach(x => { if (!x || !x[1]) return; const ls = String(x[1]).replace(/[()]/g, ' / ').split(' / ').map(t => t.trim()).filter(Boolean), as = String(x[2] || '').replace(/[()]/g, ' / ').split(' / ').map(t => t.trim()).filter(Boolean); ls.forEach((l, k) => putE(l, as[k] || '', x[0], {})); });
    // verbes : formes conjuguées et formes françaises
    const PERS = { ana: 'je', inta: 'tu', inti: 'tu', huwa: 'il', hiya: 'elle', i7na: 'nous', intu: 'vous', huma: 'ils' };
    const VB = [];
    (W.VERBES || []).forEach(v => {
      const inf = nfr(String(v.fr).replace(/\([^)]*\)/g, '').split(',')[0]);
      const fc = (W.FR_CONJ || {})[v.id];
      if ((!v.conj || !v.conj.pres) && v.eg && /^y/.test(v.eg.pres || '')) v.conj = synth(v.eg);
      if (!v.conj || !v.conj.pres) return;
      VB.push({ v, inf });
      ['past', 'pres', 'fut'].forEach(t => Object.entries(v.conj[t] || {}).forEach(([p, f]) => {
        const frf = fc && fc[t] && fc[t][p] ? fc[t][p].replace(/\{e\}/g, '') : `${PERS[p]} ${inf}${t === 'past' ? ' (passé)' : t === 'fut' ? ' (futur)' : ''}`;
        putE(f.l, f.ar, frf, { verb: v, tense: t, pers: p });
      }));
    });
    const PG = { vouloir: ['veux', 'veux', 'voulons'], comprendre: ['comprends', 'comprends', 'comprenons'], savoir: ['sais', 'sais', 'savons'], aller: ['vais', 'vais', 'allons'], venir: ['viens', 'viens', 'venons'], attendre: ['attends', 'attends', 'attendons'], 'avoir besoin de': ['ai besoin de', 'ai besoin de', 'avons besoin de'] };
    PART.forEach(([fr, m, f, pl, am, af, apl]) => { const g = PG[fr]; putE(m, am, g[0], {}); putE(f, af, g[1], {}); putE(pl, apl, g[2], {}); });
    (W.VERBES || []).forEach(v => v.conj && Object.entries(v.conj.pres || {}).forEach(([p, f]) => { const sl = subj(f.l); putE(sl, subjAr(f.ar), nfr(String(v.fr).split(',')[0].replace(/\([^)]*\)/g, '')), {}); }));
    Object.entries(AVOIR).forEach(([k, w]) => putE(w[0], w[1], { ai: "j'ai", as: 'tu as', a: 'il a', avons: 'nous avons', avez: 'vous avez', ont: 'ils ont' }[k], {}));
    putE('3andik', 'عندك', 'tu as (fém.)', {}); putE('3andaha', 'عندها', 'elle a', {}); putE('mafīch', 'مفيش', "il n'y a pas", {}); putE('fīh', 'فيه', 'il y a', {}); putE('mich', 'مش', 'ne… pas', {});
    (W.VOCAB || []).forEach(v => v.eg && / /.test(v.eg.l) && v.eg.l.split(' ').length === 2 && false);
    IDX = { E, PH, FR, EG, AR, VB };
    return IDX;
  }
  const idx = () => IDX || build();

  // ---------- dictionnaire : recherche rapide dans les deux sens ----------
  function search(q, max) {
    const { E, PH } = idx(); q = String(q || '').trim(); if (!q) return [];
    const ar = isAr(q), qf = nfr(q), qe = neg(q), qa = nar(q);
    const score = e => {
      const f = nfr(e.fr), g = neg(e.eg), a = nar(e.ar);
      if (ar) return a === qa ? 100 : a.startsWith(qa) ? 70 : a.includes(qa) ? 40 : 0;
      const fk = frKeys(e.fr);
      let s = 0;
      if (fk.includes(qf) || f === qf) s = 100; else if (fk.some(k => k.startsWith(qf))) s = 75; else if (new RegExp('\\b' + qf.replace(/[.*+?^${}()|[\]\\]/g, '')).test(f)) s = 55; else if (f.includes(qf)) s = 35;
      const gk = g.split(' / ');
      if (gk.includes(qe) || g === qe) s = Math.max(s, 100); else if (gk.some(k => k.startsWith(qe))) s = Math.max(s, 72); else if (qe.length > 2 && g.includes(qe)) s = Math.max(s, 38);
      return s + (e.kind === 'mot' ? 3 : e.kind === 'verbe' ? 2 : 0);
    };
    return E.concat(PH).map(e => [score(e), e]).filter(x => x[0] > 5).sort((a, b) => b[0] - a[0] || a[1].fr.length - b[1].fr.length).slice(0, max || 8).map(x => x[1]);
  }

  // ---------- phrase déjà connue (la plus proche) ----------
  function nearest(tokens, field) {
    const { PH } = idx(); let best = null, bs = 0;
    const T = new Set(tokens.filter(t => t.length > 1));
    PH.forEach(p => { const U = p[field]; const inter = U.filter(t => T.has(t)).length; const s = inter / Math.max(T.size, new Set(U).size); if (s > bs) { bs = s; best = p; } });
    return bs >= 0.6 ? { p: best, s: bs } : null;
  }

  // ---------- français → égyptien ----------
  const SUBJ = { je: 'ana', "j'": 'ana', tu: 'inta', il: 'huwa', elle: 'hiya', on: 'i7na', nous: 'i7na', vous: 'intu', ils: 'huma', elles: 'huma' };
  const SUBJ_EG = { ana: ['ana', 'أنا'], inta: ['inta', 'إنت'], inti: ['inti', 'إنتي'], huwa: ['huw̌a', 'هو'], hiya: ['hiy̌a', 'هي'], i7na: ['i7na', 'إحنا'], intu: ['intu', 'إنتو'], huma: ['hum̌a', 'هما'] };
  const AUX_PAST = new Set(['ai', 'as', 'a', 'avons', 'avez', 'ont', 'suis', 'es', 'est', 'sommes', 'etes', 'sont']);
  const AUX_FUT = new Set(['vais', 'vas', 'va', 'allons', 'allez', 'vont']);
  const MODAL = { veux: 'want', voudrais: 'want', veut: 'want', voulons: 'want', voulez: 'want', veulent: 'want', voudrait: 'want', voudrions: 'want', voudriez: 'want',
    peux: 'can', peut: 'can', pouvons: 'can', pouvez: 'can', peuvent: 'can', pourrais: 'can', pourriez: 'can',
    dois: 'must', doit: 'must', devons: 'must', devez: 'must', doivent: 'must', faut: 'must' };
  const WANT = { ana: ['3āyiz', 'عايز'], inta: ['3āyiz', 'عايز'], inti: ['3ayza', 'عايزة'], huwa: ['3āyiz', 'عايز'], hiya: ['3ayza', 'عايزة'], i7na: ['3ayzīn', 'عايزين'], intu: ['3ayzīn', 'عايزين'], huma: ['3ayzīn', 'عايزين'] };
  // participes très courants (je veux, je comprends, je sais, je vais, je viens…), m / f / pluriel
  const PART = [['vouloir', '3āyiz', '3ayza', '3ayzīn', 'عايز', 'عايزة', 'عايزين'], ['comprendre', 'fāhim', 'fahma', 'fahmīn', 'فاهم', 'فاهمة', 'فاهمين'], ['savoir', '3ārif', '3arfa', '3arfīn', 'عارف', 'عارفة', 'عارفين'],
    ['aller', 'rāyi7', 'ray7a', 'ray7īn', 'رايح', 'رايحة', 'رايحين'], ['venir', 'gāy', 'gay̌a', 'gayyīn', 'جاي', 'جاية', 'جايين'], ['attendre', 'mistanni', 'mistanniy̌a', 'mistanniyīn', 'مستني', 'مستنية', 'مستنيين'], ['avoir besoin de', 'mi7tāg', 'mi7taga', 'mi7tagīn', 'محتاج', 'محتاجة', 'محتاجين']];
  const AVOIR = { ai: ['3andi', 'عندي'], as: ['3andak', 'عندك'], a: ['3andu', 'عنده'], avons: ['3andina', 'عندنا'], avez: ['3andukum', 'عندكم'], ont: ['3anduhum', 'عندهم'] };
  const ETRE = new Set(['suis', 'es', 'est', 'sommes', 'etes', 'sont', 'c\'', 'cest']);
  // expressions toutes faites
  const EXPR = { "s' il vous plait": ['law sama7t', 'لو سمحت'], "s' il te plait": ['law sama7t', 'لو سمحت'], 'il fait chaud': ['id-dinya 7arr', 'الدنيا حر'], 'il fait froid': ['id-dinya bard', 'الدنيا برد'], "d' accord": ['māchi', 'ماشي'], 'pas de probleme': ['mafīch muchkila', 'مفيش مشكلة'], 'combien coute': ['bikām', 'بكام'], 'combien ca coute': ['bikām', 'بكام'], 'ca coute combien': ['bikām', 'بكام'], "j' ai mal vers la tete": ['rāsi biyiwga3ni', 'راسي بيوجعني'], "j' ai mal au ventre": ['baṭni bitiwga3ni', 'بطني بتوجعني'], "j' ai mal au dos": ['ḍahri biyiwga3ni', 'ضهري بيوجعني'], 'vers quelle heure': ['is-sā3a kām', 'الساعة كام'], 'quelle heure': ['is-sā3a kām', 'الساعة كام'] };
  // petits mots absents du vocabulaire
  const FN = { dans: ['fi', 'في'], sur: ['3ala', 'على'], sous: ['ta7t', 'تحت'], devant: ['quďām', 'قدام'], derriere: ['wara', 'ورا'], pour: ['3achān', 'عشان'], chez: ['3and', 'عند'], avant: ['qabl', 'قبل'], apres: ['ba3d', 'بعد'], entre: ['bén', 'بين'], oui: ['aywa', 'أيوه'], non: ["la'", 'لأ'], pas: ['mich', 'مش'], mal: ['waga3', 'وجع'], monnaie: ['faǩa', 'فكة'], partir: ['yimchi', 'يمشي'], part: ['biyimchi', 'بيمشي'], partez: ['timchu', 'تمشوا'] };
  // mon thé → il-chāy bitā3i (le possessif se met après le nom)
  const POSS = { mon: ['bitā3i', 'بتاعي'], ma: ['bitā3ti', 'بتاعتي'], mes: ['bitū3i', 'بتوعي'], ton: ['bitā3ak', 'بتاعك'], ta: ['bitā3tak', 'بتاعتك'], tes: ['bitū3ak', 'بتوعك'], son: ['bitā3u', 'بتاعه'], sa: ['bitā3tu', 'بتاعته'], ses: ['bitū3u', 'بتوعه'], notre: ['bitā3na', 'بتاعنا'], nos: ['bitū3na', 'بتوعنا'], votre: ['bitā3kum', 'بتاعكم'], vos: ['bitū3kum', 'بتوعكم'], leur: ['bitā3hum', 'بتاعهم'], leurs: ['bitū3hum', 'بتوعهم'] };
  const STOP = new Set(['vers', 'le', 'la', "l'", 'les', 'un', 'une', 'des', 'du', 'de', "d'", 'au', 'aux', 'ne', "n'", 'me', "m'", 'te', "t'", 'se', "s'", 'en', 'y', 'que', "qu'", 'est-ce', 'ce', "c'", 'ca', 'cela']);
  const DEF = new Set(['le', 'la', "l'", 'les']);
  const NEG_END = new Set(['pas', 'jamais', 'plus', 'rien']);
  // présent sans bi- (après « je veux », « je peux », « il faut ») : barū7 → arū7
  const subj = l => l.replace(/^bi(?=[tyn])/, '').replace(/^bā/, 'ā').replace(/^ba(?=\S)/, 'a').replace(/^bi/, '');
  const subjAr = a => a.replace(/^ب/, '');
  // négation : ma-…-ch autour du verbe, mich devant le reste
  const negV = (l, a) => ['ma-' + l.replace(/([aiu])$/, (m, v) => ({ a: 'ā', i: 'ī', u: 'ū' })[v]) + 'ch', 'م' + a + 'ش'];
  let REFL = false;
  function findVerb(tok) {
    const VB = idx().VB.filter(x => REFL ? true : !/^se |^s'/.test(x.inf)).sort((a, b) => REFL ? (/^se |^s'/.test(b.inf) ? 1 : 0) - (/^se |^s'/.test(a.inf) ? 1 : 0) : 0); const t = tok.replace(/^(m|t|s)'/, '');
    let hit = VB.find(x => x.inf === t); if (hit) return { b: hit, form: 'inf' };
    // formes conjuguées françaises connues (FR_CONJ)
    for (const x of VB) { const fc = (W.FR_CONJ || {})[x.v.id]; if (!fc) continue;
      for (const tn of ['pres', 'past', 'fut']) for (const [p, f] of Object.entries(fc[tn] || {})) { const last = nfr(f.replace(/\{e\}/g, '').replace(/\s*\(.*?\)/g, '')).split(' ').pop(); if (last === t && t.length >= 2) return { b: x, form: tn, p }; } }
    // racine : mang-e, mang-eons, parl-é, fin-i…
    hit = VB.filter(x => { const st = x.inf.replace(/^se |^s' ?/, '').replace(/(er|ir|re|oir)$/, ''); return st.length >= 3 && t.startsWith(st) && t.length - st.length <= 5; }).sort((a, b) => b.inf.length - a.inf.length)[0];
    return hit ? { b: hit, form: 'guess' } : null;
  }
  const GRAM = new Set(['je', "j'", 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles', 'ne', "n'", 'pas']);
  function frToEg(input, opts) {
    const fem = opts && opts.fem; const src = String(input || '').trim(); if (!src) return null;
    const { FR } = idx();
    const q = /\?\s*$/.test(src);
    let T = nfr(src.replace(/(^|\s)à(?=\s|$)/g, ' vers ').replace(/(^|\s)À(?=\s)/g, ' vers ')).replace(/\?/g, '').split(' ').filter(Boolean);
    // « est-ce que », « qu'est-ce que » : on les retire
    T = T.filter((t, i) => !(t === 'est' && T[i + 1] === 'ce'));
    let avoirDone = false, veryNext = false, possNext = null; REFL = false;
    const out = [], parts = []; let person = null, tense = 'pres', neg = T.some(t => NEG_END.has(t)) && T.some(t => t === 'ne' || t === "n'"), modal = null, endQ = [];
    const push = (l, a, fr, ok) => { out.push([l, a]); parts.push({ fr, eg: l, ok: ok !== false }); };
    for (let i = 0; i < T.length; i++) {
      const t = T[i];
      // expressions du vocabulaire (de 4 mots à 1)
      let done = false;
      for (let n = Math.min(6, T.length - i); n >= 2 && !done; n--) { const e0 = EXPR[T.slice(i, i + n).join(' ')]; if (e0) { push(e0[0], e0[1], T.slice(i, i + n).join(' ')); i += n - 1; done = true; } }
      for (let n = Math.min(4, T.length - i); n >= 2 && !done; n--) { const k = T.slice(i, i + n).join(' ').replace(/' /g, "'"); const k2 = T.slice(i, i + n).join(' '); const h = FR.get(k) || FR.get(k2);
        if (h && GRAM.has(T[i]) && n < T.length) continue; // « je ne veux pas », « j'ai » : la grammaire s'en charge
        if (h) { const sl = T.slice(i, i + n); let he = h.eg, ha = h.ar;
          if (!sl.includes('plait')) { he = he.replace(/\s+(min faḍlak|law sama7t)$/, ''); ha = String(ha || '').replace(/\s+(من فضلك|لو سمحت)$/, ''); }
          if (sl.some(x => NEG_END.has(x))) neg = false; // la négation est déjà dans l'expression
          push(he, ha, sl.join(' ')); i += n - 1; done = true; } }
      if (done) continue;
      if (NEG_END.has(t)) { if (t === 'rien') push('wala 7āga', 'ولا حاجة', 'rien'); continue; }
      if (SUBJ[t] && !person) { person = SUBJ[t] === 'inta' && fem ? 'inti' : SUBJ[t]; continue; }
      if (AUX_FUT.has(t) && person && T[i + 1] && findVerb(T[i + 1]) && findVerb(T[i + 1]).form === 'inf') { tense = 'fut'; continue; }
      if (AUX_PAST.has(t) && person && T[i + 1] && findVerb(T[i + 1])) { tense = 'past'; continue; }
      if (MODAL[t]) { modal = MODAL[t]; if (!person && t === 'faut') person = 'ana';
        // « je veux de l'eau » : pas de verbe derrière, on dit directement 3āyiz
        const nx = T.slice(i + 1).find(x => !STOP.has(x) && !NEG_END.has(x));
        if (modal === 'want' && !(nx && findVerb(nx))) { const p = person || 'ana', w = WANT[p === 'inta' && fem ? 'inti' : p]; if (person) { const s0 = SUBJ_EG[person]; push(s0[0], s0[1], 'sujet'); } push(neg ? 'mich ' + w[0] : w[0], (neg ? 'مش ' : '') + w[1], 'vouloir'); neg = false; modal = null; }
        continue; }
      // avoir sans verbe derrière = 3and- (j'ai faim → 3andi… ; tu as de l'eau ? → 3andak may̌a ?)
      if (AVOIR[t] && person && !(T[i + 1] && findVerb(T[i + 1]))) { let w = AVOIR[t]; if (t === 'as' && fem) w = ['3andik', 'عندك']; if (t === 'a' && person === 'hiya') w = ['3andaha', 'عندها'];
        if (neg) { w = ['ma' + w[0] + 'ch', 'م' + w[1] + 'ش']; neg = false; } push(w[0], w[1], 'avoir'); person = null; avoirDone = true; continue; }
      // être : pas de verbe « être » au présent en égyptien (ana ta3bān = je suis fatigué)
      if (ETRE.has(t) && !(AUX_PAST.has(t) && T[i + 1] && findVerb(T[i + 1]))) continue;
      if (t === 'tres') { veryNext = true; continue; }
      if (POSS[t] && T[i + 1]) { possNext = POSS[t]; continue; }
      if (FN[t] && !(t === 'pas')) { push(FN[t][0], FN[t][1], t); continue; }
      if (STOP.has(t)) { if (/^(me|m'|te|t'|se|s')$/.test(t)) REFL = true; continue; }
      let v = findVerb(t);
      // impératif en tête de phrase (« Appelez un médecin ») : forme du présent sans bi-
      if (v && !person && !modal && out.length === 0) { const p = /ez$/.test(t) ? 'intu' : (fem ? 'inti' : 'inta'); const f = v.b.v.conj.pres[p]; push(subj(f.l), subjAr(f.ar), v.b.inf); continue; }
      if (v && (person || modal)) {
        const p = person || 'ana', vb = v.b.v, cj = vb.conj;
        if (modal === 'want') { const w = WANT[p === 'inta' && fem ? 'inti' : p]; if (person) { const s0 = SUBJ_EG[person]; push(s0[0], s0[1], 'sujet'); } push(neg ? 'mich ' + w[0] : w[0], (neg ? 'مش ' : '') + w[1], 'vouloir', true); const f = cj.pres[p]; push(subj(f.l), subjAr(f.ar), v.b.inf); neg = false; modal = null; continue; }
        if (modal === 'must') { push('lāzim', 'لازم', 'il faut'); const f = cj.pres[p]; push(subj(f.l), subjAr(f.ar), v.b.inf); modal = null; continue; }
        if (modal === 'can') { const pv = idx().VB.find(x => x.inf === 'pouvoir'); if (pv && pv.v.conj) { const f0 = pv.v.conj.pres[p]; const ff = [subj(f0.l), subjAr(f0.ar)]; const nn = neg ? negV(ff[0], ff[1]) : ff; push(nn[0], nn[1], 'pouvoir'); } const f = cj.pres[p]; push(subj(f.l), subjAr(f.ar), v.b.inf); neg = false; modal = null; continue; }
        const tn = tense !== 'pres' ? tense : v.form === 'pp' ? 'past' : (v.form === 'past' || v.form === 'fut' || v.form === 'pres') ? v.form : tense;
        const f = cj[tn] && cj[tn][p] ? cj[tn][p] : cj.pres[p];
        let r = [f.l, f.ar]; if (neg) r = tn === 'fut' ? ['mich ' + f.l, 'مش ' + f.ar] : negV(f.l, f.ar);
        push(r[0], r[1], v.b.inf); neg = false; continue;
      }
      // un mot du vocabulaire (avec ou sans pluriel)
      const h = FR.get(t) || FR.get(t.replace(/(s|x)$/, '')) || FR.get(t + 's') || FR.get(t.replace(/'$/, ''));
      if (h) {
        let l = h.eg, a = h.ar;
        if (DEF.has(T[i - 1]) && !/^il-/.test(l) && !/ /.test(l)) { l = 'il-' + l; a = 'ال' + a; }
        // où, quand, qui, combien à la fin, à l'égyptienne (inta rāyi7 fén ?)
        if (q && /^(fén|imta|mīn|minén)$/.test(h.eg) && i === 0) { endQ.push([l, a, t]); continue; }
        if (neg && !person && !modal) { l = 'mich ' + l; a = 'مش ' + a; neg = false; }
        if (possNext && !/^il-/.test(l)) { l = 'il-' + l; a = 'ال' + a; } push(l, a, t); if (possNext) { push(possNext[0], possNext[1], 'possessif'); possNext = null; } if (veryNext) { push('qawi', 'قوي', 'très'); veryNext = false; } continue;
      }
      if (/^\d+$/.test(t) && W.MASRI_NUM && W.MASRI_NUM.say) { const s = W.MASRI_NUM.say(+t); push(s.lat, t, t); continue; }
      push('[' + t + ']', '', t, false);
    }
    // pronom sujet seul, sans verbe trouvé (« je suis fatigué » → ana ta3bān)
    if (person && !avoirDone && !parts.some(x => x.fr && /er$|ir$|re$|oir$|vouloir|pouvoir|il faut|sujet/.test(x.fr))) { const s = SUBJ_EG[person]; out.unshift(s); parts.unshift({ fr: Object.keys(SUBJ).find(k => SUBJ[k] === person) || '', eg: s[0], ok: true }); }
    endQ.forEach(x => { out.push([x[0], x[1]]); parts.push({ fr: x[2], eg: x[0], ok: true }); });
    if (neg && out.length) { out.unshift(['mich', 'مش']); parts.unshift({ fr: 'ne… pas', eg: 'mich', ok: true }); }
    const lat = out.map(x => String(x[0]).replace(/[?؟]/g, '')).join(' ') + (q ? ' ?' : ''), ar = out.map(x => String(x[1] || '').replace(/[?؟]/g, '')).filter(Boolean).join(' ') + (q ? '؟' : '');
    const known = parts.filter(x => x.ok).length, total = parts.length;
    return { lat, ar, parts, conf: total ? known / total : 0, near: nearest(nfr(src).split(' '), 'fT') };
  }

  // ---------- égyptien → français ----------
  function egToFr(input) {
    const src = String(input || '').trim(); if (!src) return null;
    const { EG, AR } = idx(); const ar = isAr(src);
    const T = (ar ? nar(src).split(' ') : neg(src).split(' ')).reduce((a, t, k, all) => { if (!ar && t === 'ma' && all[k + 1] && /ch$/.test(all[k + 1])) { all[k + 1] = 'ma' + all[k + 1]; return a; } a.push(t); return a; }, []);
    const parts = []; let i = 0;
    const lookup = t => ar ? AR.get(t) : EG.get(t);
    while (i < T.length) {
      let hit = null, n;
      for (n = Math.min(3, T.length - i); n >= 1; n--) { hit = lookup(T.slice(i, i + n).join(' ')); if (hit) break; }
      if (hit) { parts.push({ eg: T.slice(i, i + n).join(' '), fr: hit.fr.replace(/\s*\?$/, '').replace(/\s*\([^)]*\)/g, '').split(',')[0].trim(), ok: true }); i += n; continue; }
      let t = T[i], fr = null, pre = '';
      // ma-…-ch (négation) ; il- (le, la) ; wi / w (et) ; bi (avec, en) ; fi (dans) ; 7a- (futur)
      const tries = ar ? [[/^ال/, '', 'le/la '], [/^م(.+)ش$/, '$1', 'ne… pas '], [/^و/, '', 'et '], [/^ب/, '', ''], [/^ح/, '', '(futur) ']]
        : [[/^(il|el)/, '', 'le/la '], [/^ma(.+)ch$/, '$1', 'ne… pas '], [/^mich$/, '', 'ne… pas'], [/^wi?/, '', 'et '], [/^bi?/, '', ''], [/^7a/, '', '(futur) '], [/^fi/, '', 'dans ']];
      for (const [re, rep, lab] of tries) { if (!re.test(t)) continue; const base = t.replace(re, rep); if (!base) { fr = lab.trim(); break; } const h = lookup(base) || lookup(base.replace(/(ch|ich|īch)$/, '')) || lookup(base.replace(/[iu]$/, '')) || lookup(base.replace(/^a/, 'ba')) || lookup('b' + base); if (h) { fr = lab + h.fr.replace(/\s*\?$/, ''); break; } }
      parts.push({ eg: T[i], fr: fr || '[' + T[i] + ']', ok: !!fr }); i++;
    }
    const known = parts.filter(x => x.ok).length;
    return { fr: parts.map(x => x.fr).join(' ').replace(/\b(\S+) \1\b/g, '$1').replace(/…/g, ''), parts, conf: parts.length ? known / parts.length : 0, near: nearest(T, ar ? 'aT' : 'eT') };
  }

  W.MASRI_TR = { search, frToEg, egToFr, rebuild: () => { IDX = null; return build(); }, isAr };
})();
