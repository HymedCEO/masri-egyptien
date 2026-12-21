/* Masri — l'arabe égyptien pour qui parle algérien ou marocain
   Profils, XP, parcours, badges, prix, voix (fichiers audio + secours), scores partagés.
   Écriture latine : 3 = ع, 7 = ح, h = ه, kh = خ, gh = غ, q = ق, k = ك, ' = ء (hamza), chadda = ˇ (U+030C) sur la lettre. Au Caire, le q se prononce '. */
(function () {
  'use strict';

  // ================= Stockage local =================
  const KEY = 'masri-v2';
  function load(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  let quotaWarned = false;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { if (!quotaWarned) { quotaWarned = true; setTimeout(() => { try { toast('Mémoire du téléphone pleine : ta progression risque de ne plus être enregistrée.'); } catch (x) {} }, 0); } } }
  const DB = load(KEY, { active: null, profiles: {}, arabic: true });
  const P = () => DB.profiles[DB.active];
  const DEV = DB.dev || (DB.dev = Math.random().toString(36).slice(2, 10));   // identifiant de ce téléphone (XP comptée par appareil)

  const PRESETS = [
    { id: 'hymed', name: 'Hymed', lang: 'dz', g: 'm' },
    { id: 'myriam', name: 'Myriam', lang: 'ma', g: 'f' }
  ];
  function newProfile(id, name, lang, g) {
    return { id, name, lang, g, xp: 0, days: 0, lastDay: null, bestCombo: 0, sessions: 0, progress: {}, path: {}, badges: [], updated: 0 };
  }

  // ================= Scores partagés (stockage JSON gratuit, sans compte) =================
  const REMOTE = 'https://api.npoint.io/0fe8cb868486a4b0ca0b';
  let remote = null, syncTimer = null;
  async function pull() {
    try {
      const r = await fetch(REMOTE + '?t=' + Date.now(), { cache: 'no-store' });
      if (!r.ok) return null;
      remote = await r.json();
      if (!remote || typeof remote !== 'object') remote = { app: 'masri', players: {} };
      remote.players = remote.players || {};
      // Récupère la progression d'un joueur depuis un autre téléphone (ou après réinstallation),
      // en FUSIONNANT élément par élément : rien de ce qui est sur ce téléphone n'est écrasé
      let changed = false;
      for (const [id, rp] of Object.entries(remote.players)) {
        if (!rp || !validProfile(id, rp.full)) continue;   // le serveur est public : on ignore tout ce qui n'a pas la forme d'un profil
        const lp = DB.profiles[id], m = mergeProfile(lp, rp.full);
        if (JSON.stringify(m) !== JSON.stringify(lp)) { if (lp) { for (const k in lp) delete lp[k]; Object.assign(lp, m); } else DB.profiles[id] = m; changed = true; }
        if (id === DB.active && lp && JSON.stringify(m) !== JSON.stringify(rp.full)) DB.dirty = true;   // ce téléphone a du neuf à envoyer
      }
      if (changed) save();
      return remote;
    } catch (e) { return null; }
  }
  function validProfile(id, f) {
    return f && typeof f === 'object' && f.id === id && /^[a-z0-9]{1,24}$/.test(id) && (f.lang === 'dz' || f.lang === 'ma') && Number.isFinite(+f.xp)
      && typeof f.name === 'string' && f.name.length < 40 && Array.isArray(f.badges || []);
  }
  const dnOf = s => { const [y, mo, d] = String(s || '0-1-1').split('-').map(Number); return Math.round(Date.UTC(y || 0, (mo || 1) - 1, d || 1) / 864e5); };
  // XP et séries comptées par téléphone : deux téléphones qui jouent hors ligne additionnent, au lieu de garder le max
  function sumBy(a, b, k) {
    const xa = a[k + 'By'] || { _base: +a[k] || 0 }, xb = b[k + 'By'] || { _base: +b[k] || 0 }, m = {};
    for (const key of new Set([...Object.keys(xa), ...Object.keys(xb)])) m[key] = Math.max(+xa[key] || 0, +xb[key] || 0);
    return m;
  }
  function addBy(p, k, g) { p[k + 'By'] = p[k + 'By'] || { _base: +p[k] || 0 }; p[k + 'By'][DEV] = (p[k + 'By'][DEV] || 0) + g; p[k] = Object.values(p[k + 'By']).reduce((x, y) => x + y, 0); }
  // Fusion de deux versions d'un même joueur : on garde le meilleur de chaque élément
  function mergeProfile(a, b) {
    if (!a) return Object.assign(newProfile(b.id, b.name, b.lang, b.g), b);
    if (!b) return a;
    const m = Object.assign({}, b, a);
    for (const k of ['bestCombo', 'saga']) m[k] = Math.max(+a[k] || 0, +b[k] || 0);
    for (const k of ['xp', 'sessions']) { m[k + 'By'] = sumBy(a, b, k); m[k] = Object.values(m[k + 'By']).reduce((x, y) => x + y, 0); }
    const newer = (a.updated || 0) >= (b.updated || 0) ? a : b;
    m.name = newer.name; m.lang = newer.lang; m.g = newer.g;
    m.onb = newer.onb || a.onb || b.onb; m.view = newer.view || a.view || b.view;
    // série de jours : le dernier jour joué le plus récent, prolongé si l'autre téléphone a joué entre-temps
    const w = dnOf(a.lastDay) >= dnOf(b.lastDay) ? a : b, o = w === a ? b : a;
    m.days = w.days; m.lastDay = w.lastDay;
    if (o.lastDay && w.lastDay && dnOf(w.lastDay) - dnOf(o.lastDay) <= (w.days || 0)) m.days = Math.max(w.days || 0, (o.days || 0) + dnOf(w.lastDay) - dnOf(o.lastDay));
    const da = a.daily || {}, db = b.daily || {};
    m.daily = da.day === db.day ? { day: da.day, n: Math.max(da.n || 0, db.n || 0) } : ((da.day || 0) > (db.day || 0) ? da : db);
    m.badges = Array.from(new Set([].concat(a.badges || [], b.badges || [])));
    m.path = Object.assign({}, b.path, a.path);
    for (const k of Object.keys(b.path || {})) { const x = (a.path || {})[k], y = b.path[k]; if (x && y) m.path[k] = { stars: Math.max(x.stars || 0, y.stars || 0), best: Math.max(x.best || 0, y.best || 0) }; }
    m.progress = Object.assign({}, b.progress, a.progress);
    for (const k of Object.keys(b.progress || {})) { const x = (a.progress || {})[k], y = b.progress[k]; if (x && y && (y.ok + y.ko) > (x.ok + x.ko)) m.progress[k] = y; }
    m.srs = Object.assign({}, b.srs, a.srs);
    for (const k of Object.keys(b.srs || {})) { const x = (a.srs || {})[k], y = b.srs[k]; if (x && y && ((y.n || 0) > (x.n || 0) || ((y.n || 0) === (x.n || 0) && y.due > x.due))) m.srs[k] = y; }
    m.speed = Object.assign({}, b.speed, a.speed);
    for (const k of Object.keys(b.speed || {})) { const x = (a.speed || {})[k], y = b.speed[k]; if (x && y && (y.n || 0) > (x.n || 0)) m.speed[k] = y; }
    m.last = Object.assign({}, b.last, a.last);
    for (const k of Object.keys(b.last || {})) m.last[k] = Math.max((a.last || {})[k] || 0, b.last[k] || 0);
    // les dernières séries jouées (pour montrer à l'autre ce qu'on a fait) : union par date, les 8 plus récentes
    const rs = new Map(); [].concat(a.runs || [], b.runs || []).forEach(x => { if (x && +x.t) rs.set(+x.t, x); });
    m.runs = Array.from(rs.values()).sort((x, y) => x.t - y.t).slice(-8);
    m.updated = Math.max(a.updated || 0, b.updated || 0);
    return m;
  }
  function summary(p) { return { name: p.name, lang: p.lang, g: p.g, xp: p.xp, level: levelOf(p.xp) + 1, title: title(p), stars: totalStars(p), badges: p.badges.length, days: streakOf(p), updated: Date.now() }; }
  let pushRetry = null;
  function push(delay) {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
      if (!P()) return;
      try {
        const cur = await pull();
        if (!cur) { DB.dirty = true; save(); return; }   // serveur illisible : on n'envoie rien (sinon on effacerait l'autre joueur), on réessaiera
        const p = P();   // relu APRÈS la fusion avec le serveur : on envoie la version fusionnée
        const mine = Object.assign({}, p); mine.updated = Date.now();
        cur.players[p.id] = Object.assign(summary(p), { full: mine });
        const r = await fetch(REMOTE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cur) });
        if (r.ok) { remote = cur; DB.dirty = false; save();
          // l'autre joueur a pu envoyer en même temps : on relit, et on renvoie si notre version a été écrasée
          clearTimeout(pushRetry); pushRetry = setTimeout(() => pull().then(() => { if (DB.dirty) push(3000 + Math.random() * 7000); }), 8000);
        } else { DB.dirty = true; save(); clearTimeout(pushRetry); pushRetry = setTimeout(() => push(0), 3000 + Math.random() * 7000); }
      } catch (e) { DB.dirty = true; save(); }
    }, delay == null ? 1500 : delay);
  }
  window.addEventListener('online', () => { if (DB.dirty) push(); });
  setInterval(() => { if (DB.dirty && navigator.onLine !== false) push(); }, 120000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && DB.dirty) push(); });

  // ================= Données =================
  const LANGS = {
    dz: { name: 'algérien', adj: 'algériens', flag: '🇩🇿', voice: 'ar-DZ', ex1: () => window.EX1 || [], ex2: () => window.EX2 || [] },
    ma: { name: 'marocain', adj: 'marocains', flag: '🇲🇦', voice: 'ar-MA', ex1: () => window.EX1_MA || [], ex2: () => window.EX2_MA || [] }
  };
  const L = () => LANGS[(P() && P().lang) || 'dz'];
  const NUM = window.MASRI_NUM;
  // Taux de change (moyenne des banques égyptiennes, 3ommla.com, 7 décembre 2026). Astuce de tête : 1 € ≈ 60 £E.
  const RATE = 58.6, RATE_DATE = '7 décembre 2026';

  const PATH = [
    { t: 'Les politesses', icon: '🤝', e1: ['Politesse'], e2: ['Politesse'] },
    { t: 'Poser des questions', icon: '❓', e1: ['Questions'], e2: ['Rencontres'] },
    { t: 'Les chiffres et l\'argent', icon: '💷', e1: ['Chiffres'], e2: [], prices: 4 },
    { t: 'Au souk', icon: '🧺', e1: ['Souk et prix'], e2: ['Souk et prix'], prices: 2 },
    { t: 'Au restaurant', icon: '🍽️', e1: ['Restaurant'], e2: ['Restaurant et café'] },
    { t: 'En taxi', icon: '🚕', e1: ['Transport'], e2: ['Transport'] },
    { t: "À l'hôtel", icon: '🛏️', e1: ['Hôtel'], e2: ['Hôtel'] },
    { t: 'Trouver son chemin', icon: '🧭', e1: ['Directions'], e2: ['Directions'] },
    { t: 'Les verbes du voyage', icon: '🏛️', e1: ['Verbes'], e2: ['Visites'] },
    { t: 'Parler comme au Caire', icon: '👑', e1: ['Conjugaison'], e2: ['Santé et imprévus'] }
  ];
  const PASS = 0.7;
  // 30 niveaux : les premiers vont vite, les suivants demandent de plus en plus d'XP
  const LEVELS = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200, 4000, 4900, 5900, 7000, 8200, 9500, 10900, 12400, 14000, 15700, 17500, 19400, 21400, 23500, 25700, 28000, 30400, 32900, 35500, 38200];
  const TITLES = {
    m: ['Touriste fraîchement débarqué', 'Touriste qui dit chukran', 'Survivant du premier taxi', 'Habitué du souk', 'As du marchandage', 'Invité aux mariages', 'Klaxonne sans raison', 'Cairote d\'adoption', 'Ibn el-balad',
      'Maître du klaxon', 'Roi du kochari', 'Négocie avec les chameaux', 'Traverse la rue sans regarder', 'Pilote de microbus', 'Ami des chats du Caire',
      'Dompteur de feux rouges', 'Parle aux pyramides', 'Champion de tawla', 'Invité permanent des mariages', 'Philosophe du café', 'Cousin de tout le monde',
      'Connaît le vrai prix', 'Pacha du Nil', 'Plus cairote que le Sphinx', 'Klaxonne en morse', 'Star des films en noir et blanc', 'Arbitre du couscous',
      'Ami des chauffeurs de taxi', 'Le Nil coule pour toi', 'Pharaon du dialecte'],
    f: ['Touriste fraîchement débarquée', 'Touriste qui dit chukran', 'Survivante du premier taxi', 'Habituée du souk', 'As du marchandage', 'Invitée aux mariages', 'Klaxonne sans raison', 'Cairote d\'adoption', 'Bint el-balad',
      'Maîtresse du klaxon', 'Reine du kochari', 'Négocie avec les chameaux', 'Traverse la rue sans regarder', 'Pilote de microbus', 'Amie des chats du Caire',
      'Dompteuse de feux rouges', 'Parle aux pyramides', 'Championne de tawla', 'Invitée permanente des mariages', 'Philosophe du café', 'Cousine de tout le monde',
      'Connaît le vrai prix', 'Princesse du Nil', 'Plus cairote que le Sphinx', 'Klaxonne en morse', 'Star des films en noir et blanc', 'Arbitre du couscous',
      'Amie des chauffeurs de taxi', 'Le Nil coule pour toi', 'Néfertiti du dialecte']
  };
  function levelOf(xp) { let l = 0; while (l + 1 < LEVELS.length && xp >= LEVELS[l + 1]) l++; return l; }
  function title(p) { return TITLES[p.g === 'f' ? 'f' : 'm'][levelOf(p.xp)]; }
  const BADGES = {
    first: { i: '🌱', t: 'Premier pas', d: 'Une série terminée. Toutes les grandes conquêtes ont commencé par un « salām ».' },
    perfect: { i: '💯', t: 'Sans faute', d: 'Zéro faute sur une série. Même le scribe accroupi du Louvre est impressionné.' },
    combo5: { i: '🔥', t: 'Combo x5', d: 'Cinq bonnes réponses d\'affilée. Ça chauffe comme un mois d\'août à Assouan.' },
    combo10: { i: '☄️', t: 'Combo x10', d: 'Dix d\'affilée. Météorite repérée au-dessus du Caire.' },
    money: { i: '💷', t: 'Roi du souk', d: 'Dix prix justes d\'affilée. Les vendeurs du souk ont ta photo, et pas pour te faire une ristourne.' },
    mots50: { i: '📚', t: '50 mots', d: '50 mots maîtrisés : de quoi survivre à un repas de famille.' },
    mots150: { i: '🧠', t: '150 mots', d: '150 mots : tu peux maintenant te plaindre de la circulation avec nuance.' },
    verbes20: { i: '🏃', t: '20 verbes', d: '20 verbes maîtrisés : tu ne te contentes plus de montrer du doigt.' },
    eclair: { i: '⚡', t: 'Éclair', d: 'Dix réponses en moins de 5 secondes d\'affilée. Plus rapide qu\'une rumeur dans un café du Caire.' },
    days3: { i: '📅', t: 'Trois jours', d: 'Trois jours de suite. L\'habitude s\'installe, comme le sable dans les chaussures.' },
    days7: { i: '🗓️', t: 'Une semaine', d: 'Sept jours de suite. Même le Nil n\'est pas aussi régulier. Enfin, si, mais c\'est le Nil.' },
    half: { i: '🐪', t: 'Mi-parcours', d: 'Cinq étapes validées : la moitié du chemin, comme un chameau à mi-désert.' },
    path: { i: '🏆', t: 'Parcours terminé', d: 'Les dix étapes ! Il ne te reste plus qu\'à prendre l\'avion.' },
    xp1000: { i: '💎', t: '1 000 XP', d: '1 000 XP. Ça vaut combien en livres égyptiennes ? Beaucoup. Ne marchande pas.' }
  };
  // ================= Humour : une petite phrase à chaque réponse, jamais deux fois la même d'affilée =================
  const G = (m, f) => (P() && P().g === 'f') ? f : m;
  const BLED = () => (P() && P().lang) === 'ma' ? 'ta tante de Casa' : 'ton cousin du bled';
  const LOL = {
    ok: [
      () => `Juste ! Le Sphinx hoche la tête. Moi aussi. Mais moi, c'est de dépit.`,
      () => `Tamām ! Ton accent vient de prendre un aller simple pour Le Caire. Garde-moi une place à côté.`,
      () => `Tous ces films égyptiens regardés chez ta grand-mère ont servi. Je vais devoir en regarder aussi.`,
      () => `Bien vu ! Je n'applaudis pas. Je me gratte la main, c'est tout.`,
      () => `À ce rythme, même les chats du Caire vont te comprendre. Moi, je commence à m'inquiéter.`,
      () => `Ta valise pèse toujours aussi lourd, mais ta tête, non. Enfin, ta tête enfle un peu, là.`,
      () => `${G('Champion', 'Championne')} ! Je le dis une fois, ne me demande pas de le répéter.`,
      () => `Encore un comme ça et je te laisse choisir le restaurant au Caire. Non, j'exagère.`
    ],
    ko: [
      () => `Ma3lech ! Même le Sphinx a perdu son nez. Toi, tu viens juste de perdre un point. Contre moi.`,
      () => `Pas grave : cette erreur reviendra te voir, comme un vendeur de cartes postales. Et moi, je te la rappellerai.`,
      () => `Raté, mais tu as souri. Moi aussi. Pas pour les mêmes raisons.`,
      () => `Aïe. Respire, bois un karkadé, on recommence. Moi, je compte.`,
      () => `Ton cerveau parle encore ${L().name}. Il fait ses valises plus lentement que toi. Et c'est dire.`,
      () => `Faux, mais personne n'a rien vu. Sauf moi. Et je vois tout.`,
      () => `Ma3lech ! Au Caire, on dit « bukra, in chā' Allāh ». Demain, tu l'auras. Aujourd'hui, c'est moi.`
    ],
    skip: [
      () => `Pas de honte : Champollion aussi a commencé par l'alphabet. Lui, il n'avait pas quelqu'un qui comptait les points.`,
      () => `Joker utilisé. Je le note. Discrètement. Au feutre rouge.`,
      () => `Tu as bien fait de demander : au Caire, celui qui demande ne se perd pas. Toi qui ne demandes jamais ton chemin, c'est un grand jour.`
    ],
    new: [
      () => `Nouveau mot débloqué ! Il rejoint ta collection, entre « chukran » et « la' ». Moi, je l'avais déjà.`,
      () => `Tu ne le connaissais pas il y a dix secondes. Moi, je le connaissais hier. Je dis ça, je ne dis rien.`,
      () => `Première rencontre, premier succès. Comme nous deux, au fond.`,
      () => `Nouveau mot, zéro hésitation. Le dictionnaire transpire. Moi aussi, un peu.`
    ],
    'ok.prix': [
      () => `Bravo, tu sais compter ! Au souk, c'est toi qui tiendras la calculatrice. Moi, le portefeuille.`,
      () => `Le compte est bon. Le prix « spécial touriste » vient de perdre un client. Et moi, une excuse pour te garder le budget.`,
      () => `Juste ! Ton prof de maths de cinquième verse une petite larme. Moi, je verse un thé, pour me consoler.`,
      () => `Calcul parfait. Tu viens d'économiser un chameau. Je le dépense en souvenirs.`,
      () => `Exact ! Le vendeur range son « prix d'ami ». Moi, je range mon envie de te faire la leçon.`,
      () => `Même ta calculatrice est jalouse. Moi aussi, mais je le cache mieux qu'elle.`
    ],
    'ko.prix': [
      () => `Aïe. À ce prix-là, le marchand t'invite à prendre le thé… et ta carte bleue avec. Au Caire, c'est moi qui paie.`,
      () => `Raté : tu viens d'acheter un papyrus au prix d'un tapis. On le mettra où, dans notre salon ?`,
      () => `Ma3lech. Les chiffres, c'est comme la circulation au Caire : ça finit par passer. Mais je garde le portefeuille.`,
      () => `Le vendeur te remercie pour ce généreux pourboire involontaire. Moi, je te retire la carte bleue.`
    ],
    'ok.conj': [
      () => `Conjugaison parfaite. Ton prof de fos7a serait fier, et moi un peu vexé{re}.`,
      () => `Tu conjugues comme on double au Caire : sans clignotant, mais avec assurance. Comme toi en voiture, en fait.`,
      () => `Le verbe est dompté. Il n'a pas eu le temps de se cacher. Toi, cache ta fierté, elle déborde.`,
      () => `Les pharaons gravaient ça dans la pierre. Toi, tu le fais de tête. Moi, je le grave dans ma mémoire, pour me venger.`,
      () => `Encore quelques verbes et tu pourras râler en égyptien. Tu as déjà le niveau C1 en râlerie, en français.`
    ],
    'ko.conj': [
      () => `Presque ! Tu as conjugué pour quelqu'un d'autre. Très généreux, mais ce point, c'est pour moi.`,
      () => `Ma3lech. Les momies ont mis trois mille ans à se décider. Toi, tu as le droit à deux essais. Moi, j'en ai eu besoin d'un.`,
      () => `Ce verbe a gagné cette manche. Moi aussi, au passage.`
    ],
    'ok.phrase': [
      () => `Phrase validée ! Un Cairote va te demander « ${G('inta maṣri', 'inti maṣriy̌a')} ? ». Et moi, je répondrai : « Non, juste agaçant${G('', 'e')}. »`,
      () => `Là, tu ne demandes plus ton chemin : tu le donnes. Une première dans notre couple.`,
      () => `Parfait. Un guide touristique vient de perdre un client. Moi, je garde le mien : toi.`,
      () => `Phrase impeccable. ${BLED()[0].toUpperCase() + BLED().slice(1)} ne va pas te reconnaître. Moi non plus, d'ailleurs.`,
      () => `L'accent du Caire et l'assurance d'un vendeur de Khan el-Khalili. Je vais devoir te surveiller au souk.`
    ],
    'ko.phrase': [
      () => `Pas tout à fait : là, tu as parlé ${L().name} déguisé${G('', 'e')} en Égyptien${G('', 'ne')}. Je t'ai reconnu${G('', 'e')} tout de suite.`,
      () => `Raté, mais avec panache. Le serveur t'apportera quand même quelque chose. On ne sait pas quoi. Je goûterai.`,
      () => `Une phrase, c'est comme un kochari : tous les ingrédients dans le bon ordre. Toi, tu as mis les oignons au fond.`
    ],
    combo: {
      3: () => `Trois d'affilée ! Comme les pyramides de Gizeh. Je fais semblant de ne pas regarder.`,
      5: () => `Combo x5 ! Je pose mon téléphone. Là, c'est sérieux.`,
      10: () => `Combo x10 ! J'appelle l'arbitrage. Il doit y avoir triche quelque part.`,
      15: () => `Combo x15 ! Le Nil coule, et toi tu déroules. Moi, je coule au classement.`,
      20: () => `Combo x20 ! Appelle ta mère : dis-lui que tu es devenu${G('', 'e')} Cairote. Moi, je n'appelle personne, je boude.`
    },
    fast: ['plus rapide que toi quand on annonce le dessert', 'réflexe de Cairote, je suis bluffé{re}', 'tu n\'as même pas réfléchi, et moi qui cherchais encore', 'la mouche du souk n\'a pas eu le temps de se poser'],
    quick: ['un peu plus vite et tu me doubles', 'rapide comme une rumeur dans la famille', 'pas loin du par cœur'],
    slow: ['juste, mais à la vitesse d\'une felouque sans vent', 'juste, mais j\'avais déjà fini ta phrase dans ma tête', 'juste ; prends ton temps, tu le prends toujours'],
    end: {
      perfect: [() => `Sans faute ! Les pyramides ont tenu 4 500 ans. Ta série aussi, en plus rapide. Moi, je tiens à peine.`, () => `Parfait. On pourrait te lâcher seul${G('', 'e')} à Khan el-Khalili. Mais je viendrai quand même, pour le portefeuille.`, () => `100 % ! Même Champollion demande à voir tes notes. Moi aussi, pour vérifier.`],
      good: [() => `Très bien ! Encore deux ou trois réflexes et tu marchanderas pour le sport. Je t'arbitrerai.`, () => `Belle série. Je commence à baisser mes prétentions au classement. Un peu.`, () => `Bien joué ! Ton ${L().name} fait ses valises, ton égyptien défait les siennes. Ne prends pas ma place dans le placard.`],
      mid: [() => `Ça vient ! Tes erreurs reviendront, comme le vendeur de papyrus : poliment, mais sûrement. Moi aussi, je reviendrai les compter.`, () => `Pas mal ! Tu ne te perdrais qu'une fois sur deux au Caire. Pour toi, c'est un record.`],
      low: [() => `Normal au début : tes réflexes ${L().adj} s'accrochent comme un chat à un balcon. Moi, je m'accroche à ma première place.`, () => `Ma3lech ! Les pyramides non plus n'ont pas été construites en une série. Je t'aide à porter les pierres. Un peu.`]
    },
    lvl: [`Je fais semblant d'être content{re} pour toi. Ça se voit ?`, `Pense à mettre ton CV à jour. Et à me remercier.`, `Ta mère a été prévenue. Par moi, par message, avec une photo.`, `Le Sphinx t'a vu passer. Moi aussi. Je te rattrape.`]
  };
  // Rivalité Maroc–Algérie, toujours affectueuse : on taquine le joueur et son rival
  function rival() {
    const me = P(); if (!me) return null;
    const list = [].concat(typeof remote !== 'undefined' && remote && remote.players ? Object.entries(remote.players).map(([id, x]) => Object.assign({ id }, x)) : [], Object.values(DB.profiles || {}));
    const r = list.find(x => x.id !== me.id && x.lang && x.lang !== me.lang) || list.find(x => x.id !== me.id);
    return r ? { name: r.name, xp: r.xp || 0 } : null;
  }
  const RIV = () => { const r = rival(); return r ? r.name : (P() && P().lang === 'ma' ? 'L\'Algérien de service' : 'La Marocaine de service'); };
  Object.assign(LOL, {
    'ma.ok': [
      () => `Juste ! Point pour le Maroc. Moi, côté Algérie, je dis que c'était facile.`,
      () => `Bravo ! Encore une victoire marocaine. Je demande la VAR. Et un thé.`,
      () => `Réponse parfaite, digne d'un zellige : chaque pièce à sa place. Moi, je suis l'Algérien qui cherche la pièce manquante.`,
      () => `Tu parles égyptien avec l'élégance d'un caftan de mariage. Et moi, je suis en jogging. Ça m'agace.`,
      () => `Juste ! Aussi bien roulé qu'un couscous du vendredi. Marocain, d'après toi. Je conteste, évidemment.`,
      () => `Je viens de renverser mon thé à la menthe. De jalousie. Algérien, le thé, mais renversé quand même.`,
      () => `Les Marocaines négocient même avec les mots. Et elles gagnent. Je le note, pour le souk.`
    ],
    'ma.ko': [
      () => `Raté ! Quelque part, un Algérien applaudit. C'est moi. Trop fort, je sais.`,
      () => `Ma3lech ! Même les Lions de l'Atlas ratent un penalty. Les Fennecs, eux, sont déjà sur la balle.`,
      () => `Faux. Ton darija a encore glissé un « wakha » quelque part. Je l'ai entendu d'ici.`,
      () => `J'ai tout vu. Prépare-toi à en entendre parler au dîner. Et au petit-déjeuner.`,
      () => `Pas encore : au Maroc, vous dites « mazal », au Caire « lissa ». Moi, je dis « un point pour moi ».`,
      () => `Raté. Les Algériens ne sont pas meilleurs, on parle juste plus fort. Là, je parle très fort.`,
      () => `Ma3lech : une Marocaine ne se trompe jamais, elle « improvise ». C'est toi qui me l'as appris.`
    ],
    'dz.ok': [
      () => `Juste ! Point pour l'Algérie. Moi, côté Maroc, je dis que c'était facile.`,
      () => `Bravo ! Encore une victoire algérienne. Je demande la VAR. Et un thé à la menthe, un vrai.`,
      () => `Un Algérien qui a raison du premier coup. Je l'encadre. Tu le savais déjà, je sais.`,
      () => `Tu avais déjà le nif, maintenant tu as l'accent du Caire. Je ne sais pas lequel des deux m'agace le plus.`,
      () => `Juste ! Tu dis que ce couscous-là est algérien. Je ne dis rien. Je prépare ma revanche.`,
      () => `Je viens de poser mon thé. Le danger est réel.`
    ],
    'dz.ko': [
      () => `Raté ! Quelque part, une Marocaine applaudit. Très poliment. C'est moi. Trop poliment, même.`,
      () => `Ma3lech ! Même les Fennecs ratent un penalty. Les Lions de l'Atlas, eux, sont déjà sur la balle.`,
      () => `Faux. Ton darija a encore glissé un « wech » quelque part. Je l'ai entendu d'ici.`,
      () => `Ton algérien a repris le dessus. Normal : il parle toujours plus fort. Moi, je souris en silence.`,
      () => `J'ai tout vu. Le dîner va être long. Et délicieux, pour moi.`,
      () => `Raté. Un Algérien ne se trompe jamais : c'est la question qui était mal posée. Je connais la chanson.`,
      () => `Faux. Même mon couscous aurait trouvé. C'est dire.`
    ],
    both: [
      () => `Toi, moi, {pays}, {paysRival} : au Caire, tout le monde nous comprendra grâce aux films. L'inverse, c'est une autre histoire.`,
      () => `Le Caire va nous réconcilier : ici, le meilleur couscous, c'est le kochari. Ne le répète à personne. Surtout pas à nos mères.`
    ]
  });
  // Les blagues du fichier data-blagues.js s'ajoutent aux nôtres ; {rival}, {moi}, {e}, {pays}, {paysRival} sont remplacés
  const PAYS = l => l === 'ma' ? 'le Maroc' : 'l\'Algérie';
  function fillJ(t) {
    const me = P() || {}, r = rival();
    const AU = l => l === 'ma' ? 'au Maroc' : 'à l\'Algérie', DU = l => l === 'ma' ? 'du Maroc' : 'de l\'Algérie', ol = me.lang === 'ma' ? 'dz' : 'ma';
    t = String(t).replace(/(^|[\s'’(«])à \{pays\}/g, (m, a) => a + AU(me.lang)).replace(/\bde \{pays\}/g, DU(me.lang)).replace(/(^|[\s'’(«])à \{paysRival\}/g, (m, a) => a + AU(ol)).replace(/\bde \{paysRival\}/g, DU(ol));
    // {re} : accord au féminin quand c'est l'autre joueur (celui qui parle dans les bulles) qui est une femme
    const rp = Object.values(DB.profiles || {}).find(x => x.id !== me.id && x.lang && x.lang !== me.lang), rf = rp ? rp.g === 'f' : me.g !== 'f';
    return String(t).replace(/\{rival\}/g, RIV()).replace(/\{moi\}/g, me.name || 'toi').replace(/\{e\}/g, G('', 'e')).replace(/\{re\}/g, rf ? 'e' : '')
      .replace(/\{paysRival\}/g, PAYS(me.lang === 'ma' ? 'dz' : 'ma')).replace(/\{pays\}/g, PAYS(me.lang));
  }
  function pool(key, sub) { const B = window.BLAGUES || {}; const a = sub ? (LOL[key] || {})[sub] : LOL[key], b = sub ? (B[key] || {})[sub] : B[key]; return [].concat(a || [], b || []); }
  // Une blague au hasard parmi celles pas encore vues (mémoire des 200 dernières, gardée d'une ouverture à l'autre)
  function lol(list) {
    if (!list || !list.length) return '';
    const seen = DB.jseen = DB.jseen || [];
    const key = x => String(typeof x === 'function' ? x() : x).slice(0, 60);
    const items = list.map(x => ({ x, k: key(x) })), fresh = items.filter(o => !seen.includes(o.k));
    // tout a déjà servi : on reprend la plus ancienne
    const o = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : items.sort((a, b) => seen.indexOf(a.k) - seen.indexOf(b.k))[0];
    seen.push(o.k); if (seen.length > 200) seen.splice(0, seen.length - 200);
    return fillJ(typeof o.x === 'function' ? o.x() : o.x);
  }
  const ctxOf = k => ({ 1: 'phrase', 2: 'phrase', 14: 'phrase', 15: 'phrase', 3: 'prix', 4: 'prix', 10: 'prix', 11: 'prix', 13: 'prix', 20: 'prix', 21: 'prix', 22: 'phrase', 24: 'phrase', 23: 'phrase', 25: 'phrase', 7: 'conj', 12: 'conj', 18: 'phrase', 19: 'phrase' })[k] || 'mot';
  // La petite phrase de la correction : palier de combo, mot découvert, puis selon l'exercice
  function jokeFor(content) {
    if (!S) return '';
    const it = S.items[S.i] || {}, ctx = ctxOf(it.kind), ok = !!S.lastOk;
    let t;
    if (/Pas de souci/.test(content)) t = lol(pool('skip'));
    else if (ok && S.lastFirst && LOL.combo[S.combo]) t = LOL.combo[S.combo]();
    else if (Math.random() < 0.75 && (t = topical(it, ok))) { /* blague liée au mot, à la phrase ou au chiffre */ }
    else if (ok && S.lastNew && Math.random() < 0.6) t = lol(pool('new'));
    else if ((t = '') || (ok && S.lastSpeed && S.lastSpeed.sb === 5 && Math.random() < 0.3)) { const q = lol(LOL.fast); t = `⚡ Réponse éclair : ${q}. Les Cairotes n'ont même pas eu le temps de klaxonner.`; }
    else if (Math.random() < 0.3) t = lol(pool(((P() && P().lang) || 'dz') + (ok ? '.ok' : '.ko')).concat(Math.random() < 0.15 ? LOL.both : []));
    else t = lol(pool((ok ? 'ok.' : 'ko.') + ctx).concat(pool(ok ? 'ok' : 'ko')));
    return t ? esc(t) : '';
  }
  // Blague sur ce qu'on vient de travailler : le mot ou le verbe, la phrase, ou le prix (chiffre, tranche, négociation)
  function topical(it, ok) {
    const W = window.BLAGUES_MOTS || {}, PH = window.BLAGUES_PHRASES || {}, C = window.BLAGUES_CHIFFRES;
    const id = it.id && String(it.id).replace(/:w$/, ''), side = ok ? 'ok' : 'ko';
    const own = (W[id] || PH[id] || {})[side];
    if (own && own.length) return lol(own);
    if (it.num == null || !C) return '';
    const n = +it.num, eurK = it.kind === 11, list = [].concat(C.exact && C.exact[String(n)] || []);
    list.push(...(eurK ? C.euros || [] : n < 20 ? C.petit || [] : n < 200 ? C.moyen || [] : n < 1000 ? C.gros || [] : C.enorme || []));
    if (n % 100 === 0 && n) list.push(...(C.rond || []));
    if (it.kind === 10) list.push(...(C.euros || []));
    list.push(...(C.negociation || []), ...(C[side] || []));
    const lv = eurK ? n * RATE : n, eu = eurK ? n : n / RATE;
    return lol(list).replace(/\{n\}/g, n.toLocaleString('fr-FR')).replace(/\{eur\}/g, eu.toLocaleString('fr-FR', { maximumFractionDigits: eu < 10 ? 2 : 0 }) + ' €').replace(/\{lv\}/g, Math.round(lv).toLocaleString('fr-FR') + ' £E');
  }
  function addBadge(p, id, got) { if (!p.badges.includes(id)) { p.badges.push(id); got && got.push(id); } }

  // ================= Outils =================
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function dayKey(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  const today = () => dayKey(new Date()), yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); };
  function streakOf(p) { return p.lastDay === today() || p.lastDay === yesterday() ? p.days : 0; }
  function weight(id) { const r = P().progress[id]; if (!r) return 3; return Math.max(0.3, Math.min(6, 1 + r.ko * 2 - r.ok * 0.7)); }
  function pick(items, n) {
    const pool = items.slice(), out = [];
    while (out.length < n && pool.length) {
      const tot = pool.reduce((s, q) => s + weight(q.id), 0);
      let r = Math.random() * tot, i = 0;
      for (; i < pool.length; i++) { r -= weight(pool[i].id); if (r <= 0) break; }
      out.push(pool.splice(Math.min(i, pool.length - 1), 1)[0]);
    }
    return out;
  }
  function stepUnlocked(k) { return k === 0 || (P().path[k - 1] && P().path[k - 1].stars > 0); }
  function totalStars(p) { return Object.values(p.path || {}).reduce((s, x) => s + (x.stars || 0), 0); }
  // Prononciation cairote : le ق (q) se dit comme un coup de glotte (2)
  const pron = eg => String(eg || '').replace(/q/g, "'").replace(/Q/g, "'");
  const pronLine = eg => /q/i.test(eg || '') ? `<div class="pron">se prononce : <b>${esc(pron(eg))}</b></div>` : '';

  // ================= Voix : fichiers audio générés, sinon voix du téléphone =================
  const VOICE_KEY = { 'ar-EG': 'eg', 'ar-DZ': 'dz', 'ar-MA': 'ma' };
  function fnv(str) { const b = new TextEncoder().encode(str); let h = 0x811c9dc5; for (const x of b) { h ^= x; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
  let manifest = null;
  // la liste des voix est aussi gardée dans le téléphone : sans réseau (avion), on sait quand même quels fichiers existent
  const idxLocal = () => { try { return JSON.parse(localStorage.getItem('masri-audio-idx') || '[]'); } catch (e) { return []; } };
  fetch('audio/index.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(a => { manifest = new Set(a); try { localStorage.setItem('masri-audio-idx', JSON.stringify(a)); } catch (e) {} })
    .catch(() => { manifest = new Set(idxLocal()); });
  const audioKey = (text, lang) => fnv((VOICE_KEY[lang] || 'eg') + '|' + text);
  const hasAudio = (text, lang) => manifest && manifest.has(audioKey(text, lang));
  let player = null, lastSpoken = '', lastAt = 0;
  function slowNow(text) { const now = Date.now(); const s = text === lastSpoken && now - lastAt < 4000; lastSpoken = text; lastAt = now; return s; }
  function stopAll() { try { if (player) { player.pause(); player.onended = null; } } catch (e) {} try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }
  function playFiles(keys, slow) {
    stopAll();
    let i = 0;
    const step = () => {
      if (i >= keys.length) return;
      player = new Audio('audio/' + keys[i++] + '.mp3');
      player.playbackRate = slow ? 0.75 : 1;
      player.onended = step;
      player.play().catch(() => toast('Touche à nouveau 🔊 pour écouter.'));
    };
    step();
  }
  function speak(text, lang, quiet) {
    if (!text) return;
    const slow = slowNow(text);
    if (hasAudio(text, lang)) return playFiles([audioKey(text, lang)], slow);
    tts(text, lang, quiet, slow);
  }
  // Pour les prix générés : on enchaîne les petits fichiers des nombres
  function speakTokens(tokens, quiet) {
    const all = tokens.join(' ');
    const slow = slowNow(all);
    if (tokens.every(t => hasAudio(t, 'ar-EG'))) return playFiles(tokens.map(t => audioKey(t, 'ar-EG')), slow);
    tts(all, 'ar-EG', quiet, slow);
  }
  let voices = [];
  function loadVoices() { try { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voices = []; } }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function voiceFor(lang) {
    const ar = voices.filter(v => /^ar/i.test(v.lang)), n = l => l.replace('_', '-').toLowerCase();
    return ar.find(v => n(v.lang) === lang.toLowerCase()) || ar.find(v => n(v.lang) === 'ar-eg') || ar.find(v => n(v.lang) === 'ar-sa') || ar[0] || null;
  }
  function tts(text, lang, quiet, slow) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { if (!quiet) toast('La voix n\'est pas encore prête pour ce mot.'); return; }
    loadVoices();
    const v = voiceFor(lang);
    if (!v && voices.length) { if (!quiet) toast('Le fichier audio de ce mot n\'est pas encore prêt et ce téléphone n\'a pas de voix arabe.'); return; }
    const go = () => { const u = new SpeechSynthesisUtterance(window.MASRI_SUKUN ? window.MASRI_SUKUN(text) : text); u.lang = v ? v.lang : 'ar'; if (v) u.voice = v; u.rate = slow ? 0.6 : 0.9; window.__u = u; speechSynthesis.resume(); speechSynthesis.speak(u); };
    if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(go, 150); } else go();
  }
  // ✈️ Mode avion : tout mettre dans le téléphone (l'appli, les questions, les images et les 2 700 voix)
  async function offlineStatus() {
    if (!('caches' in window)) return { ok: false };
    const keys = Array.from(manifest || []), c = await caches.open('masri-audio');
    const have = new Set((await c.keys()).map(r => (r.url.match(/audio\/([0-9a-f]{8})\.mp3/) || [])[1]).filter(Boolean));
    const names = await caches.keys(), app0 = names.find(n => /^masri-v\d+$/.test(n));
    const appN = app0 ? (await (await caches.open(app0)).keys()).length : 0;
    return { ok: true, voices: keys.filter(k => have.has(k)).length, total: keys.length, appN, app0 };
  }
  async function downloadVoices() {
    if (!('caches' in window)) return toast('Ce navigateur ne permet pas le hors-ligne.');
    if (!manifest || !manifest.size) return toast('La liste des voix n\'est pas encore chargée : réessaie avec du réseau.');
    let stop = false, ok = 0, fail = 0;
    sheet(`<div class="sh-h">✈️ Préparer le mode avion</div><p class="muted">Garde l'appli ouverte pendant le téléchargement (environ 40 Mo, une à trois minutes en wifi).</p>
      <div class="offl"><div class="offl-r"><span>📱 Appli, questions, leçons, images</span><b id="ofa">…</b></div>
      <div class="offl-r"><span>🔊 Voix</span><b id="ofv">…</b></div><div class="offbar"><span id="ofb"></span></div><p class="muted" id="oft"></p></div>
      <div class="actions"><button class="btn ghost" id="ofx">Fermer</button></div>`, o => { o.querySelector('#ofx').onclick = () => { stop = true; closeSheet(); }; });
    const $ = id => document.getElementById(id);
    try { navigator.storage && navigator.storage.persist && await navigator.storage.persist(); } catch (e) {}
    // 1. l'appli elle-même : on force la mise en cache de tous les fichiers de la page
    try {
      const files = ['./', 'index.html', 'audio/index.json'].concat(Array.from(document.querySelectorAll('script[src], link[rel="stylesheet"][href]')).map(e => e.getAttribute('src') || e.getAttribute('href')).filter(u => u && !/^https?:/.test(u)), ['img/caire.jpg', 'img/pyramides.jpg', 'img/louxor.jpg', 'img/felouque.jpg', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']);
      const names = await caches.keys(), cn = names.find(n => /^masri-v\d+$/.test(n)) || 'masri-app';
      const ca = await caches.open(cn); let a = 0;
      await Promise.all(files.map(f => fetch(f, { cache: 'no-cache' }).then(r => { if (r.ok) { a++; return ca.put(f, r); } }).catch(() => {})));
      if ($('ofa')) $('ofa').textContent = a >= files.length - 1 ? '✓ prête' : `${a} / ${files.length}`;
    } catch (e) { if ($('ofa')) $('ofa').textContent = '⚠️ réseau'; }
    // 2. les voix, 8 par 8, en reprenant là où on s'était arrêté
    const c = await caches.open('masri-audio'), have = new Set((await c.keys()).map(r => (r.url.match(/audio\/([0-9a-f]{8})\.mp3/) || [])[1]));
    const keys = Array.from(manifest), todo = keys.filter(k => !have.has(k)); ok = keys.length - todo.length;
    const show = () => { if (!$('ofv')) return; $('ofv').textContent = `${ok} / ${keys.length}`; $('ofb').style.width = (ok / keys.length * 100) + '%'; };
    show();
    for (let i = 0; i < todo.length && !stop; i += 8) {
      await Promise.all(todo.slice(i, i + 8).map(k => fetch('audio/' + k + '.mp3').then(r => { if (!r.ok) throw 0; return c.put('audio/' + k + '.mp3', r); }).then(() => ok++).catch(() => fail++)));
      show();
    }
    if (stop) return;
    DB.offlineAt = Date.now(); save();
    if ($('oft')) $('oft').innerHTML = fail ? `⚠️ ${fail} voix n'ont pas pu être téléchargées (réseau). Relance pour les reprendre.` : '✅ <b>Tout est dans ton téléphone.</b> Tu peux passer en mode avion : l\'appli, les questions et les voix marchent sans réseau. Les scores partiront à ta prochaine connexion.';
    if (!fail) try { navigator.vibrate && navigator.vibrate([30, 60, 30]); } catch (e) {}
  }
  const spk = (text, lang) => text ? `<button class="spk" data-say="${esc(text)}" data-lang="${lang}" aria-label="Écouter">🔊</button>` : '';
  function bindSpeak(root) { (root || document).querySelectorAll('.spk').forEach(b => b.onclick = e => { e.stopPropagation(); if (b.dataset.tokens) speakTokens(JSON.parse(b.dataset.tokens)); else speak(b.dataset.say, b.dataset.lang); }); }
  let toastT;
  function toast(msg) {
    let el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; document.body.appendChild(el); }
    el.textContent = msg; el.className = 'show';
    clearTimeout(toastT); toastT = setTimeout(() => el.className = '', 3800);
  }

  const app = document.getElementById('app');
  let S = null;
  const ar = (t, lang) => DB.arabic && t ? `<div class="ar-row"><div class="ar" dir="rtl" lang="ar">${esc(t)}</div>${spk(t, lang)}</div>` : (t ? `<div class="ar-row">${spk(t, lang)}</div>` : '');
  const hero = `<header class="hero"><div class="arch"><div class="calli" lang="ar" dir="rtl">مصري</div><h1>Masri</h1><div class="eyebrow">L'arabe du Caire</div></div><div class="orn" aria-hidden="true"><span>✦</span></div></header>`;

  // ================= Qui es-tu ? =================
  function welcome() {
    S = null;
    const card = (id, name, lang, p) => `<button class="who" data-id="${esc(id)}"><span class="who-flag">${(LANGS[lang] || LANGS.dz).flag}</span><span class="who-name">${esc(name)}</span><span class="who-sub">${p ? `Niveau ${levelOf(p.xp) + 1} · ${p.xp} XP` : 'Parle ' + LANGS[lang].name}</span></button>`;
    const presets = PRESETS.map(pr => card(pr.id, pr.name, pr.lang, DB.profiles[pr.id])).join('');
    const others = Object.values(DB.profiles).filter(p => !PRESETS.some(pr => pr.id === p.id)).map(p => card(p.id, p.name, p.lang, p)).join('');
    app.className = 'shell';
    app.innerHTML = `<div class="body welcomeb">` + hero + `
      <section class="card intro">
        <h2>Ahlan wa sahlan !</h2>
        <p>Masri t'apprend à parler comme au Caire en partant de <b>ta</b> langue, l'algérien ou le marocain. Tu suis un parcours en dix étapes, tu gagnes des points, des étoiles et des badges, et après chaque réponse tu as l'explication de grammaire.</p>
        <p class="muted">Pas de compte : tes scores se synchronisent tout seuls, et tu retrouves ta progression même sur un autre téléphone.</p>
      </section>
      <h3 class="sec">Qui es-tu ?</h3>
      <div class="whos">${presets}${others}</div>
      <button class="btn ghost" id="other">Je suis quelqu'un d'autre</button>
      <div id="newp"></div></div>`;
    app.querySelectorAll('.who').forEach(b => b.onclick = () => {
      const id = b.dataset.id;
      if (!DB.profiles[id]) { const pr = PRESETS.find(x => x.id === id); DB.profiles[id] = newProfile(id, pr.name, pr.lang, pr.g); }
      DB.active = id; if (P().view) setView(P().view); save(); (P().onb ? home() : onboarding(-1)); push();
    });
    document.getElementById('other').onclick = () => {
      document.getElementById('newp').innerHTML = `<section class="card">
          <label class="field">Ton prénom <input id="np-name" maxlength="20" autocomplete="off"></label>
          <label class="field">Ta langue <select id="np-lang"><option value="dz">🇩🇿 Algérien</option><option value="ma">🇲🇦 Marocain</option></select></label>
          <label class="field">Pour les titres et les accords <select id="np-g"><option value="m">Je suis un homme</option><option value="f">Je suis une femme</option></select></label>
          <button class="btn primary" id="np-go">C'est parti</button></section>`;
      document.getElementById('np-go').onclick = () => {
        const name = document.getElementById('np-name').value.trim();
        if (!name) return toast('Écris ton prénom.');
        const id = 'p' + name.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '').slice(0, 12) + Date.now().toString(36).slice(-3);
        DB.profiles[id] = newProfile(id, name, document.getElementById('np-lang').value, document.getElementById('np-g').value);
        DB.active = id; save(); onboarding(-1); push();
      };
    };
  }

  // ================= Parcours d'accueil (onboarding) =================
  const GOALS = [
    ['souk', '💰', 'Payer, négocier au souk'], ['oral', '👂', 'Comprendre ce qu\'on me dit'],
    ['parler', '💬', 'Parler, faire des phrases'], ['lire', '🔤', 'Lire l\'écriture arabe'], ['conj', '🧩', 'Maîtriser la conjugaison']
  ];
  const LVL = {
    lat: ['🔤', 'Phonétique seule', 'Tu ne lis pas encore l\'arabe : tout est en lettres latines. Quand tu voudras commencer à lire, passe à « Débutant » dans Réglages → Ce que je vois.'],
    deb: ['🌱', 'Débutant', 'On part de la phonétique : l\'arabe est affiché en petit, les racines en lettres latines. Tu vas apprendre à lire en douceur.'],
    int: ['🌿', 'Intermédiaire', 'Tu lis déjà un peu : phonétique et arabe côte à côte, les racines dans les deux écritures.'],
    lec: ['🌳', 'Lecteur', 'Tu lis l\'arabe : les questions arrivent en arabe seul, la phonétique n\'apparaît qu\'avec la correction.']
  };
  const lvlHtml = k => `<div class="lvl-k">Ton niveau de lecture</div><div class="lvl-n2"><span>${LVL[k][0]}</span>${LVL[k][1]}</div><p>${LVL[k][2]}</p>`;
  const DISP = { lat: 'Phonétique seule : pas d\'écriture arabe', deb: 'Débutant : la phonétique en grand, l\'arabe en petit', int: 'Intermédiaire : phonétique et arabe', lec: 'Lecteur : la question en arabe seul, la phonétique avec la correction' };
  let OB = null;
  // Ce que je vois : une seule règle d'affichage (écriture arabe + niveau de lecture), modifiable dans Réglages
  const VIEWS = [['lat', '🔤', 'Phonétique seule', 'Je ne lis pas l\'arabe'], ['deb', '🌱', 'Débutant', 'Phonétique en grand, arabe en petit'], ['int', '🌿', 'Intermédiaire', 'Phonétique et arabe'], ['lec', '🌳', 'Lecteur', 'Question en arabe seul']];
  const viewOf = () => DB.arabic === false ? 'lat' : (DB.display || 'int');
  function setView(k) {
    DB.arabic = k !== 'lat'; DB.display = k === 'lat' ? 'deb' : k;
    const p = P(); if (p) { p.view = k; if (p.onb) p.onb.disp = k; }
    save(); applyDisplay();
  }
  const dots = k => `<div class="dots">${[0, 1, 2, 3].map(i => `<span class="${i === k ? 'on' : i < k ? 'done' : ''}"></span>`).join('')}</div>`;
  // Mots de TA langue maternelle : partie A en phonétique (un mot par signe : 3, 7, kh, ch, q, ', ˇ, gh), partie B en écriture arabe
  function readingTest(lang) {
    const ok = w => w[lang] && w[lang].l && w[lang].ar && !/[()]/.test(w.fr) && w.fr.length <= 22 && w[lang].l.length <= 12;
    const pool = shuffle(VOC().filter(ok)), used = new Set(), A = [];
    for (const re of [/3/, /7/, /kh/, /ch/, /q/, /'/, /̌/, /gh/]) {
      if (A.length >= 4) break;
      const w = pool.find(x => !used.has(x.id) && re.test(x[lang].l)); if (w) { used.add(w.id); A.push(w); }
    }
    const B = pool.filter(x => !used.has(x.id) && x[lang].ar.replace(/\s/g, '').length >= 3).sort((a, b) => a[lang].ar.length - b[lang].ar.length);
    const pickB = [0.1, 0.5, 0.9].map(f => B[Math.floor(f * (B.length - 1))]).filter((x, i, a) => x && a.indexOf(x) === i);
    const mk = (w, mode) => ({ id: w.id, mode, lat: w[lang].l, ar: w[lang].ar, show: mode === 'phon' ? w[lang].l : w[lang].ar, good: w.fr, opts: shuffle([w.fr].concat(shuffle(VOC().filter(x => x.fr !== w.fr && x.cat !== w.cat && !/[()]/.test(x.fr) && x.fr.length <= 22)).slice(0, 3).map(x => x.fr))) });
    return A.map(w => mk(w, 'phon')).concat(pickB.map(w => mk(w, 'ar')));
  }
  // ---- Décor de l'accueil : photos du Caire, de Gizeh, de Louxor et d'Assouan en fondu lent (effet Ken Burns), poussière d'or
  const PHOTOS = [
    ['caire.jpg', 'Le Caire au coucher du soleil', 'Frank Schulenburg · CC BY-SA', 'https://commons.wikimedia.org/wiki/File:Late_evening_in_Cairo.jpg'],
    ['pyramides.jpg', 'Les pyramides de Gizeh', 'Ricardo Liberato · CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg'],
    ['louxor.jpg', 'Le temple de Louxor la nuit', 'Vyacheslav Argenberg · CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Luxor_Temple_at_night,_Luxor,_Egypt.jpg'],
    ['felouque.jpg', 'Felouques à Assouan', 'Vyacheslav Argenberg · CC BY 4.0', "https://commons.wikimedia.org/wiki/File:Aswan,_Kitchener's_Island,_felucca_wharf,_Egypt,_Oct_2004.jpg"]
  ];
  function obBg(i) {
    let bg = document.getElementById('obbg');
    if (!bg) {
      bg = document.createElement('div'); bg.id = 'obbg';
      bg.innerHTML = '<div class="obveil"></div><div class="obdust">' + Array.from({ length: 16 }, (_, k) => `<i style="left:${(k * 37) % 100}%;animation-delay:${-(k * 1.7) % 18}s;animation-duration:${16 + (k * 5) % 12}s;--s:${2 + (k % 3)}px"></i>`).join('') + '</div><a id="obcredit" target="_blank" rel="noopener"></a>';
      document.body.appendChild(bg); document.body.classList.add('obmode');
    }
    const ph = PHOTOS[i % PHOTOS.length];
    if (bg.dataset.ph === ph[0]) return; bg.dataset.ph = ph[0];
    const old = [...bg.querySelectorAll('.obl')];
    const img = new Image(), layer = document.createElement('div'); layer.className = 'obl';
    img.onload = () => { layer.style.backgroundImage = `url(img/${ph[0]})`; bg.insertBefore(layer, bg.querySelector('.obveil')); requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('in'))); setTimeout(() => old.forEach(o => o.remove()), 2200);
      const c = document.getElementById('obcredit'); c.textContent = `📷 ${ph[1]} · ${ph[2]}`; c.href = ph[3]; };
    img.src = 'img/' + ph[0];
  }
  function obEnd(then) {
    const bg = document.getElementById('obbg');
    app.classList.add('obout'); if (bg) bg.classList.add('out');
    setTimeout(() => { if (bg) bg.remove(); document.body.classList.remove('obmode'); then(); }, 900);
  }
  // Le 8 étoiles (rosace) dessiné en or, puis qui tourne très lentement
  function rosette() {
    const pts = (n, r1, r2, rot) => Array.from({ length: n * 2 }, (_, k) => { const r = k % 2 ? r2 : r1, a = Math.PI * k / n + rot; return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
    return `<svg class="rosette" viewBox="0 0 200 200" aria-hidden="true"><g>
      <circle cx="100" cy="100" r="92" pathLength="1"/><circle cx="100" cy="100" r="84" pathLength="1"/>
      <polygon points="${pts(8, 80, 52, -Math.PI / 2)}" pathLength="1"/><polygon points="${pts(8, 80, 52, -Math.PI / 2 + Math.PI / 8)}" pathLength="1"/>
      <polygon points="${pts(8, 46, 30, -Math.PI / 2)}" pathLength="1"/><circle cx="100" cy="100" r="22" pathLength="1"/></g></svg>`;
  }
  function onboarding(step) {
    const p = P(); if (!p) return welcome();
    if (!OB || step <= 0) OB = { goals: (p.onb && p.onb.goals) || ['souk', 'oral'], dep: (p.onb && p.onb.dep) || '', min: (p.onb && p.onb.min) || 10, test: null, i: 0, sc: { phon: 0, ar: 0 }, skipAr: false };
    S = null; app.className = 'shell onb';
    const go = k => onboarding(k);
    obBg(Math.max(0, step));
    if (step === -1) {
      app.innerHTML = `<div class="body wow"><div class="wow-hero">${rosette()}<div class="calli wow-calli" lang="ar" dir="rtl">مصري</div>
          <div class="wow-title">Masri</div><div class="wow-sub">L'arabe du Caire, depuis ${L().name === 'marocain' ? 'le marocain' : 'l\'algérien'}</div></div>
          <p class="wow-hello">Ahlan wa sahlan, ${esc(p.name)}</p><button class="notme" id="notme">Ce n'est pas toi ? Changer de joueur</button></div>
        <div class="obar wow-go"><button class="btn primary" id="n">Découvrir la méthode</button></div>`;
      document.getElementById('n').onclick = () => go(0);
      document.getElementById('notme').onclick = () => obEnd(() => { DB.active = null; save(); OB = null; welcome(); });
      return;
    }
    if (step === 0) {
      app.innerHTML = `<div class="body rise">${dots(0)}<section class="card"><h2>Ahlan ${esc(p.name)} ! Masri en 3 idées</h2>
        <div class="idea"><span>1</span><p><b>Les mots d'abord</b>, puis les verbes et la conjugaison, puis les phrases. On construit sur ce qu'on sait déjà.</p></div>
        <div class="idea"><span>2</span><p><b>On écrit, on ne coche pas.</b> Retrouver le mot et le taper, c'est ce qui le fixe dans la mémoire. L'orthographe est souple.</p></div>
        <div class="idea"><span>3</span><p><b>Chaque mot revient au bon moment</b> : le lendemain, puis à 3, 7, 14 et 30 jours. Le bouton « Révisions du jour » s'en occupe.</p></div>
        <p class="muted">Deux minutes pour régler l'app : tes objectifs, un petit test de lecture, et ton programme.</p></section></div>
        <div class="obar"><button class="btn ghost" id="skip">Passer</button><button class="btn primary" id="n">C'est parti →</button></div>`;
      document.getElementById('n').onclick = () => go(1);
      document.getElementById('skip').onclick = () => { p.onb = Object.assign({ goals: [], min: 10, per: 2 }, p.onb || {}, { done: Date.now(), skipped: true }); save(); push(); OB = null; obEnd(() => home('dash')); };
    } else if (step === 1) {
      app.innerHTML = `<div class="body rise">${dots(1)}<section class="card"><h2>Tes objectifs</h2><p class="muted">Coche ce qui compte pour toi.</p>
        <div class="goals">${GOALS.map(([id, i, t]) => `<label class="goal"><input type="checkbox" value="${id}" ${OB.goals.includes(id) ? 'checked' : ''}><span>${i}</span>${esc(t)}</label>`).join('')}</div>
        <label class="field">Départ le <input type="date" id="dep" value="${esc(OB.dep)}"></label>
        <div class="field">Temps par jour</div><div class="segs">${[5, 10, 20].map(m => `<button class="seg-b ${OB.min === m ? 'on' : ''}" data-m="${m}">${m} min</button>`).join('')}</div></section></div>
        <div class="obar"><button class="btn ghost" id="b">←</button><button class="btn primary" id="n">Suivant →</button></div>`;
      app.querySelectorAll('.seg-b').forEach(b => b.onclick = () => { OB.min = +b.dataset.m; app.querySelectorAll('.seg-b').forEach(x => x.classList.toggle('on', x === b)); });
      document.getElementById('b').onclick = () => go(0);
      document.getElementById('n').onclick = () => { OB.goals = [...app.querySelectorAll('.goal input:checked')].map(x => x.value); OB.dep = document.getElementById('dep').value; OB.test = readingTest(lk()); OB.i = 0; OB.sc = { phon: 0, ar: 0 }; OB.skipAr = false; go(2); };
    } else if (step === 2) {
      const T = OB.test, q = T[OB.i];
      if (!q) return go(3);
      const isAr = q.mode === 'ar';
      app.innerHTML = `<div class="body${OB.i ? '' : ' rise'}">${dots(2)}<section class="card q"><div class="tag">Test de lecture · ${isAr ? 'B · l\'arabe' : 'A · la phonétique'} · ${OB.i + 1}/${T.length}</div>
        <p class="muted">${isAr ? `Un mot ${L().name} écrit en arabe. Que veut-il dire ?` : `Un mot ${L().name} écrit avec la phonétique de Masri. Que veut-il dire ?`}</p>
        <div class="${isAr ? 'ar tst' : 'src tst'}" ${isAr ? 'dir="rtl" lang="ar"' : ''}>${esc(q.show)}</div>
        <div class="opts g2">${q.opts.map((o, k) => `<div class="opt" role="button" data-k="${k}"><span class="eg">${esc(o)}</span></div>`).join('')}</div>
        <div id="tx"></div></section></div>
        <div class="obar" id="tbar2"><button class="btn ghost" id="idk">Je ne sais pas</button>${isAr ? '<button class="btn ghost" id="noar">Je ne lis pas l\'arabe</button>' : ''}</div>`;
      // L'explication après chaque mot : comment se lit-il, signe par signe
      const SIGNS = [[/3/, '3 = ع'], [/7/, '7 = ح (H fort)'], [/kh/, 'kh = خ'], [/gh/, 'gh = غ'], [/ch/, 'ch = ش'], [/q/, 'q = ق'], [/'/, "' = ء (coup de glotte)"], [/̌/, 'ˇ = lettre doublée'], [/[āīū]/, 'ā ī ū = voyelles longues'], [/é/, 'é comme dans « été »']];
      const explain = ok => {
        const signs = SIGNS.filter(([re]) => re.test(q.lat)).map(([, t]) => t);
        return `<div class="tst-exp ${ok ? 'ok' : 'ko'}"><b>${ok ? 'Juste !' : 'La réponse :'}</b> ${isAr ? `<span class="ar-s" dir="rtl">${esc(q.ar)}</span> se lit <b>${esc(q.lat)}</b>` : `<b>${esc(q.lat)}</b> = <span class="ar-s" dir="rtl">${esc(q.ar)}</span>`} → « ${esc(q.good)} ».${signs.length ? `<br><small>${esc(signs.join(' · '))}</small>` : ''}</div>`;
      };
      const done = (k) => {
        if (OB.answered === OB.i) return; OB.answered = OB.i;
        const ok = k != null && q.opts[k] === q.good;
        app.querySelectorAll('.opt').forEach((el, j) => { el.classList.add('done'); if (q.opts[j] === q.good) el.classList.add('good'); else if (j === k) el.classList.add('bad'); });
        if (ok) OB.sc[q.mode]++;
        document.getElementById('tx').innerHTML = explain(ok);
        document.getElementById('tbar2').innerHTML = `<button class="btn primary" id="nx">${OB.i + 1 < T.length ? 'Suivant →' : 'Voir mon programme →'}</button>`;
        document.getElementById('nx').onclick = () => { OB.i++; go(2); };
      };
      app.querySelectorAll('.opt').forEach(b => b.onclick = () => done(+b.dataset.k));
      document.getElementById('idk').onclick = () => done(null);
      const na = document.getElementById('noar'); if (na) na.onclick = () => { OB.skipAr = true; OB.i = T.length; go(3); };
    } else {
      const T = OB.test || [], nA = T.filter(x => x.mode === 'phon').length || 1, nB = T.filter(x => x.mode === 'ar').length || 1;
      const phon = OB.sc.phon / nA, arr = OB.skipAr ? 0 : OB.sc.ar / nB;
      let disp = arr >= 0.8 ? 'lec' : arr >= 0.4 ? 'int' : 'deb';
      if (OB.goals.includes('lire') && disp === 'int') disp = 'lec';
      if (OB.skipAr && !OB.goals.includes('lire')) disp = 'lat';
      const legend = phon < 0.7, per = Math.max(1, Math.round(OB.min / 5));
      const days = OB.dep ? Math.ceil((new Date(OB.dep + 'T12:00') - new Date()) / 864e5) : null;
      const plan = ['📅 Révisions du jour'].concat(OB.goals.includes('souk') ? ['💱 Prix et conversions (repères 1)'] : [], OB.goals.includes('oral') ? ['👂 Comprendre un prix à l\'oral'] : [], OB.goals.includes('conj') ? ['🧩 Une série de conjugaison'] : [], OB.goals.includes('parler') ? ['💬 Les phrases dès 30 mots connus'] : []).slice(0, per + 1);
      app.innerHTML = `<div class="body rise">${dots(3)}<section class="card"><h2>Ton programme</h2>
        <div class="lvlann" id="lvlann">${lvlHtml(disp)}</div>
        <div class="lvlsc">📖 phonétique <b>${OB.sc.phon}/${nA}</b> · 🔤 arabe <b>${OB.skipAr ? '—' : OB.sc.ar + '/' + nB}</b>${days != null && days >= 0 ? ` · ✈️ <b>J-${days}</b>` : ''}</div>
        <label class="field">Affichage <select id="disp">${Object.entries(DISP).map(([k, t]) => `<option value="${k}" ${k === disp ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        <label class="switch"><input type="checkbox" id="o-w" checked> ✍️🎙️ Écrire ou dire mes réponses (pas de QCM)</label>
        <label class="switch"><input type="checkbox" id="o-l" ${legend ? 'checked' : ''}> 🔤 Légende 3, 7, kh… sous les questions</label>
        <label class="switch"><input type="checkbox" id="o-c"> ⏱️ Chronomètre (plus tard)</label>
        <div class="label">Chaque jour · ${OB.min} min · ${per} série${per > 1 ? 's' : ''}</div><p class="plan">${plan.map(esc).join('<br>')}</p>
        ${legend ? '<p class="muted">La phonétique t\'a posé problème : lis « La règle d\'écriture » (Réglages), deux minutes suffisent.</p>' : ''}</section></div>
        <div class="obar"><button class="btn ghost" id="b">←</button><button class="btn primary" id="n">C'est parti !</button></div>`;
      document.getElementById('b').onclick = () => go(1);
      document.getElementById('disp').onchange = e => { document.getElementById('lvlann').innerHTML = lvlHtml(e.target.value); };
      document.getElementById('n').onclick = () => {
        setView(document.getElementById('disp').value); DB.write = document.getElementById('o-w').checked;
        DB.legend = document.getElementById('o-l').checked; DB.chrono = document.getElementById('o-c').checked;
        if (OB.goals.includes('souk')) DB.convLevel = DB.convLevel || 1;
        p.onb = { done: Date.now(), goals: OB.goals, dep: OB.dep, min: OB.min, per, read: { phon: OB.sc.phon, ar: OB.skipAr ? null : OB.sc.ar }, disp: viewOf() };
        p.updated = Date.now(); save(); push(); applyDisplay(); OB = null; obEnd(() => home('dash'));
      };
    }
  }
  const LEGEND = '3 = ع · 7 = ح · kh = خ · ch = ش · gh = غ · q = ق (dit \') · \' = ء · ˇ = lettre doublée · é comme « été »';
  function applyDisplay() {
    const t = DB.theme || 'auto', h = document.documentElement;
    if (t === 'auto') h.removeAttribute('data-theme'); else h.setAttribute('data-theme', t);
    const dark = t === 'dark' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#15130F' : '#1F4E5F';
    const b = document.body.classList; b.toggle('deb', DB.display === 'deb'); b.toggle('lec', DB.display === 'lec' && DB.arabic !== false); b.toggle('noar', DB.arabic === false); b.toggle('leg', !!DB.legend); }
  // Objectif du jour : nombre de séries terminées aujourd'hui
  function dailyDone(p) { return p.daily && p.daily.day === dayN() ? p.daily.n : 0; }
  // ================= Accueil : 4 onglets, sans défilement =================
  const TABS = [['dash', '🏠', 'Accueil'], ['bases', '📘', 'Bases'], ['sit', '🧭', 'Situer'], ['dico', '🔎', 'Dico'], ['scores', '🏆', 'Scores'], ['me', '⚙️', 'Réglages']];
  const tabbar = cur => `<nav class="tabbar">${TABS.map(([id, i, t]) => `<button class="tab ${id === cur ? 'on' : ''}" data-tab="${id}"><i>${i}</i>${t}</button>`).join('')}</nav>`;
  const hasResume = p => DB.session && DB.session.pid === p.id && DB.session.i < DB.session.items.length;
  const conjKnown = () => Object.entries(P().progress).filter(([k, r]) => /-(pres|past|fut)-/.test(k) && r && r.ok > r.ko).length;
  const conjFast = () => Object.entries(P().speed || {}).filter(([k, r]) => /-(pres|past|fut)-/.test(k) && r && r.lastOk && r.last < 5).length;
  const conjMastered = () => Object.keys(P().progress).filter(k => /-(pres|past|fut)-/.test(k) && isMastered(k)).length;
  const masteredOf = list => list.filter(x => isMastered(x.id)).length;
  const ring = (n, tot) => { const pct = tot ? Math.round(n / tot * 100) : 0; return `<div class="ring" style="--p:${pct}"><span>${pct}%</span></div>`; };

  // Les activités : texte court sur la tuile, texte complet dans l'info-bulle (ⓘ)
  const ACTS = {
    voc: { i: '📖', t: 'Les mots', d: () => `Mot ${L().name} → mot du Caire`, info: () => `Un mot en ${L().name}, le français dessous : tu dis le mot du Caire à voix haute (ou tu le tapes, au choix dans « Réponse »). L'orthographe et la prononciation sont jugées avec souplesse. Un mot compte comme maîtrisé seulement quand tu l'as écrit juste. Le bouton « Révisions du jour » de l'accueil te le refait revenir au bon moment : le lendemain, puis à 3, 7, 14 et 30 jours.` },
    verb: { i: '🔁', t: 'Les verbes', d: () => `Ton verbe → le verbe du Caire`, info: () => `Le verbe en ${L().name} au passé et au présent, avec le français dessous : tape le passé et le présent du Caire comme tu les entends, l'orthographe est souple. Après la réponse, tu as la forme en fos7a et la racine.` },
    conj: { i: '🧩', t: 'Conjugaison', d: () => 'La bonne forme : ana, inta, hiy̌a…', info: () => 'Un verbe, un temps (passé, présent avec bi-, futur avec 7a-) et une personne : choisis la bonne forme du Caire. La correction affiche tout le tableau du temps.' },
    prix: { i: '💰', t: 'Les prix', d: () => 'Dire et comprendre un prix', info: () => 'Des prix tirés au hasard, à l\'infini. « Dire » : tu choisis comment annoncer le prix affiché. « Comprendre » : tu écoutes le vendeur et tu tapes le nombre. « Convertir » : tu passes de la livre à l\'euro et de l\'euro à la livre, de tête, à 12 % près.' },
    mix: { i: '🎲', t: 'Tout mélangé', d: () => 'Tous les exercices dans une série', info: () => 'Une série de 16 questions qui mélange tout : tes mots et verbes à revoir (QCM ou écriture), la conjugaison, les prix à dire et à comprendre, les conversions €/£E, et les phrases à traduire ou à construire. C\'est le meilleur entraînement avant de partir.' },
    ex1: { i: '💬', t: 'Traduire', d: () => `Phrase ${L().name} → égyptien`, info: () => `Une phrase en ${L().name} : choisis comment un Égyptien la dirait. Chaque réponse est expliquée, avec la règle de grammaire.` },
    song: { i: '🎵', t: 'Chansons', d: () => '10 tubes, 1918 → 2019', info: () => 'Écoute les chansons cultes d\'Égypte dans l\'app, puis traduis leur titre et leurs mots clés. Chaque chanson a son contexte, ses crédits et une anecdote de 3am̌ Sayed.' },
    convo: { i: '🗨️', t: 'Conversation', d: () => 'On te parle, tu réponds', info: () => 'Des scènes de la vraie vie au Caire (taxi, hôtel, resto, chemin, rencontre…) : quelqu\'un te parle en égyptien, tu réponds en égyptien, en choisissant, en écrivant ou au micro. La correction explique les pièges.' },
    ex2: { i: '🧱', t: 'Construire', d: () => 'Français → phrase égyptienne', info: () => 'Une phrase en français : construis-la en égyptien en touchant les mots dans l\'ordre, sans tomber dans les mots pièges.' }
  };
  function mark(type) { const p = P(); p.last = p.last || {}; p.last[type] = Date.now(); save(); }
  const GO = {
    voc: cat => { mark('voc'); start(pick(VOC().filter(w => !cat || w.cat === cat), writeMode() ? 15 : 20).map(w => ({ kind: 5, id: w.id })), null); },
    verb: cat => { mark('verb'); start(pick(VERB().filter(v => !cat || v.cat === cat), writeMode() ? 10 : 12).map(v => ({ kind: 6, id: v.id })), null); },
    vocw: cat => { mark('vocw'); start(pick(VOC().filter(w => !cat || w.cat === cat), 12).map(w => ({ kind: 8, id: w.id })), null); },
    verbw: () => { mark('verbw'); start(pick(VERB(), 10).map(v => ({ kind: 9, id: v.id })), null); },
    conj: (tense, cat, dir) => { mark('conj'); start(genConj(12, tense, cat, dir || DB.conjDir || 'fr'), null); },
    say: () => { mark('prix'); start(genPrices(10, 3), null); },
    conv: () => { mark('prix'); start(genConv(10), null); },
    calc: lv => { mark('prix'); start(genCalc(10, lv), null); },
    nego: () => { mark('prix'); start(genNego(5), null); },
    mix: () => { mark('mix'); start(mixItems(), null); },
    hear: () => { mark('prix'); start(genPrices(10, 4), null); },
    ex1: () => { mark('sit'); start(pick(L().ex1(), 10).map(q => ({ kind: 1, id: q.id })), null); },
    song: ids => { mark('sit'); start(songItems(ids), null); },
    ex2: l => { mark('sit'); start(pick(L().ex2().filter(q => !l || q.level === l), 8).map(q => ({ kind: 2, id: q.id })), null); }
  };
  // Ce qu'on te propose de faire maintenant : la méthode (mots → verbes → conjugaison → phrases), en alternant
  function nextUp(p) {
    if (hasResume(p)) return { i: '▶', t: 'Reprendre ta série', s: `${DB.session.i + (DB.session.doneIdx === DB.session.i ? 1 : 0)} / ${DB.session.items.length} questions faites`, go: resumeSession };
    const due = dueCards().length, seen = Object.keys(p.srs || {}).length;
    if (due || seen < 12) return { i: '↻', t: due ? 'Révisions du jour' : 'Commencer les révisions', s: due ? `${due} à revoir aujourd'hui (mots et verbes)` : 'Tes premiers mots, puis le calendrier se met en place', go: () => { mark('rev'); start(reviewItems(), null); } };
    const mv = masteredOf(VOC()), mb = masteredOf(VERB()), last = p.last || {};
    const cands = [
      { k: 'voc', ok: true, t: 'De nouveaux mots', s: 'Des mots que tu n\'as jamais vus', go: () => { mark('voc'); start(reviewItems(), null); } },
      { k: 'verb', ok: mv >= 15, t: 'Les verbes', s: '12 verbes', go: GO.verb },
      { k: 'conj', ok: mb >= 8, t: 'La conjugaison', s: '12 formes', go: () => GO.conj('') },
      { k: 'prix', ok: !!(p.onb && p.onb.goals.includes('souk')), t: 'Les prix au souk', s: 'Convertir € ⇄ £E par repères', go: GO.conv },
      { k: 'sit', ok: mv >= (p.onb && p.onb.goals.includes('parler') ? 30 : 60) && mb >= 15, t: 'Mise en situation', s: 'Les phrases du parcours', go: () => { const k = PATH.findIndex((s, i) => stepUnlocked(i) && !(p.path[i] && p.path[i].stars)); startStep(k < 0 ? 0 : k); } }
    ].filter(c => c.ok);
    cands.sort((a, b) => (last[a.k] || 0) - (last[b.k] || 0));
    const c = cands[0];
    return { i: '▶', t: 'Continuer : ' + c.t, s: c.s, go: c.go };
  }

  // L'échelle des niveaux : où on en est, combien il en reste
  function levelLadder() {
    const p = P(), lv = levelOf(p.xp), T = TITLES[p.g === 'f' ? 'f' : 'm'];
    sheet(`<h2>Les niveaux</h2><p class="muted">Tu as <b>${p.xp.toLocaleString('fr-FR')} XP</b>. Chaque bonne réponse rapporte 10 à 20 XP, plus les bonus de vitesse et d'étoiles.</p>
      <ol class="ladder" id="ladder">${LEVELS.map((x, k) => `<li class="${k < lv ? 'done' : k === lv ? 'cur' : ''}"><span>${k < lv ? '✓' : k === lv ? '📍' : k + 1}</span><b>${esc(T[k])}</b><small>${x.toLocaleString('fr-FR')} XP${k === lv && LEVELS[k + 1] ? ` · encore ${LEVELS[k + 1] - p.xp}` : ''}</small></li>`).join('')}</ol>
      <p class="muted ladmore">Fais défiler la liste : ${LEVELS.length} niveaux, jusqu'à « ${esc(T[LEVELS.length - 1])} » 👑</p>
      <button class="btn primary" id="lclose">OK</button>`, o => { o.querySelector('#lclose').onclick = closeSheet;
        const l = o.querySelector('#ladder'), c = l && l.querySelector('.cur'); if (c) l.scrollTop = Math.max(0, c.offsetTop - l.offsetTop - l.clientHeight / 2 + c.clientHeight / 2); });
  }
  function sheet(html, bind) {
    closeSheet();
    const o = document.createElement('div'); o.className = 'overlay'; o.id = 'sheet';
    o.innerHTML = `<div class="sheet" role="dialog"><button class="sheet-x" aria-label="Fermer">✕</button>${html}</div>`;
    o.onclick = e => { if (e.target === o || e.target.closest('.sheet-x')) closeSheet(); };
    app.appendChild(o); bindSpeak(o); bind && bind(o);
  }
  // Annuler la série en cours, après confirmation (ce qu'on garde, ce qu'on perd)
  function cancelSeries() {
    const se = DB.session; if (!se) return;
    const n = se.items.length, done = se.i, left = n - done;
    sheet(`<div class="sh-h">Annuler la série en cours ?</div>
      <p>Tu as répondu à <b>${done} question${done > 1 ? 's' : ''} sur ${n}</b>.</p>
      <div class="keep"><b>✅ Tu gardes</b><br>Les ${se.xp || 0} XP déjà gagnés, tes réponses enregistrées dans le calendrier de révision, tes badges.</div>
      <div class="lose"><b>❌ Tu perds</b><br>Les ${left} question${left > 1 ? 's' : ''} restante${left > 1 ? 's' : ''}, le bonus de fin de série (sans faute +15 XP${se.step != null ? ', étoiles de l\'étape' : ''}), la liste « Refaire mes erreurs », et la série ne compte pas dans ton objectif du jour.</div>
      <div class="actions"><button class="btn ghost" id="keepgo">Continuer la série</button><button class="btn danger" id="dokill">Annuler la série</button></div>`,
      o => { o.querySelector('#keepgo').onclick = () => { closeSheet(); resumeSession(); }; o.querySelector('#dokill').onclick = () => { DB.session = null; save(); closeSheet(); toast('Série annulée.'); home('dash'); }; });
  }
  function closeSheet() { const o = document.getElementById('sheet'); if (o) o.remove(); }
  const SE = 'Verbes en se…';
  const vgroup = () => `<label class="field">Verbes <select id="vgrp"><option value="">Tous les verbes</option><option value="${SE}">Les verbes en « se… » (se perdre, se tromper…)</option></select></label>`;
  const amode = () => DB.write === false ? 'qcm' : (window.SpeechRecognition || window.webkitSpeechRecognition) && DB.voice !== false && (DB.voice === true || !IOS) && !DB.voiceOff ? 'voice' : 'write';
  const modeSeg = () => `<span class="tseg amode">${[['voice', '🎙️ Oral'], ['write', '✍️ Écrit'], ['qcm', '☑️ QCM']].map(([k, t]) => `<button data-am="${k}" class="${amode() === k ? 'on' : ''}">${t}</button>`).join('')}</span>`;
  const writeSwitch = () => `<div class="switch wsw">Réponse ${modeSeg()}</div>`;
  function bindMode(o) {
    o.querySelectorAll('[data-am]').forEach(b => b.onclick = () => {
      const k = b.dataset.am;
      if (k === 'voice' && !(window.SpeechRecognition || window.webkitSpeechRecognition)) return toast('La reconnaissance vocale n\'est pas disponible sur ce navigateur.');
      DB.write = k !== 'qcm'; DB.voice = k === 'voice'; if (k === 'voice') DB.voiceOff = null; save();
      o.querySelectorAll('[data-am]').forEach(x => x.classList.toggle('on', x === b));
      const cs = o.querySelector('.chrsw'); if (cs) cs.hidden = k !== 'qcm';
    });
  }
  const chronoSwitch = () => writeSwitch() + `<label class="switch chrsw" ${amode() !== 'qcm' ? 'hidden' : ''}><input type="checkbox" class="chr" ${DB.chrono !== false ? 'checked' : ''}> Chronomètre (QCM)</label>`;
  const bindChrono = o => {
    const c = o.querySelector('.chr'); if (c) c.onchange = e => { DB.chrono = e.target.checked; save(); };
    bindMode(o);
  };
  function infoSheet(k) { const a = ACTS[k]; sheet(`<div class="sh-h">${a.i} ${esc(a.t)}</div><p>${esc(a.info())}</p><button class="btn primary" id="sgo">Lancer</button>`, o => o.querySelector('#sgo').onclick = () => { closeSheet(); launch(k); }); }
  // Fenêtre d'un exercice : chaque sous-exercice est une carte qui se lance d'un toucher, les réglages en petit en bas
  const xcard = (id, i, t, ex, meta) => `<button class="xcard" id="${id}"><span class="xi">${i}</span><span class="xt"><b>${esc(t)}</b>${ex ? `<small>${ex}</small>` : ''}${meta ? `<em>${meta}</em>` : ''}</span><span class="xgo">›</span></button>`;
  const chips = (name, opts, cur) => `<div class="chips" data-chips="${name}">${opts.map(([v, t]) => `<button data-v="${esc(v)}" class="${String(cur) === String(v) ? 'on' : ''}">${esc(t)}</button>`).join('')}</div>`;
  const chipVal = (o, name) => { const b = o.querySelector(`[data-chips="${name}"] .on`); return b ? b.dataset.v : ''; };
  const bindChips = o => o.querySelectorAll('.chips').forEach(c => c.querySelectorAll('button').forEach(b => b.onclick = () => { c.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }));
  const xset = extra => `<div class="xset">${chronoSwitch()}${extra || ''}</div>`;
  function launch(k) {
    const a = ACTS[k], head = `<div class="sh-h">${a.i} ${esc(a.t)}</div><p class="muted xsub">${esc(a.d())}</p>`;
    const lang = lk(), p = P(), kn = list => list.filter(x => { const c = srsGet(x.id); return c && c.box >= 1; }).length;
    const ex = (x, from) => `${esc(from)} → <b>${esc(x)}</b>`;
    const w0 = ['w019', 'w092', 'w123', 'w055'].map(id => VOC().find(w => w.id === id)).find(w => w && w[lang] && w[lang].l !== w.eg.l) || VOC()[0], v0 = VERB().find(v => v.id === 'v11') || VERB()[0], vs = v0[lang] || v0.dz;
    const done = (o, fn) => { closeSheet(); fn(); };
    if (k === 'voc') sheet(head + `<div class="label">Thème</div>${chips('cat', [['', 'Tous']].concat(cats(VOC()).map(c => [c, c])), '')}
        ${xcard('govoc', '📖', `${writeMode() ? 15 : 20} mots`, ex(w0.eg.l, w0[lang].l), `${kn(VOC())}/${VOC().length} connus`)}` + xset(),
      o => { bindChrono(o); bindChips(o); o.querySelector('#govoc').onclick = () => { const c = chipVal(o, 'cat'); done(o, () => GO.voc(c)); }; });
    else if (k === 'verb') sheet(head + `${chips('grp', [['', 'Tous les verbes'], [SE, 'Verbes en « se… »']], '')}
        ${xcard('goverb', '🔁', `${writeMode() ? 10 : 12} verbes`, ex(v0.eg.past + ' · ' + v0.eg.pres, vs.past + ' · ' + vs.pres), `${kn(VERB())}/${VERB().length} connus`)}
        ${xcard('goconjfr', '🧩', 'Les conjuguer', '« Je mange » → <b>ana bākul</b>', 'Français → Caire')}` + xset(),
      o => { bindChrono(o); bindChips(o); o.querySelector('#goverb').onclick = () => { const c = chipVal(o, 'grp'); done(o, () => GO.verb(c)); };
        o.querySelector('#goconjfr').onclick = () => { const c = chipVal(o, 'grp'); DB.conjDir = 'fr'; save(); done(o, () => GO.conj('', c, 'fr')); }; });
    else if (k === 'conj') sheet(head + `${xcard('gofr', '🇫🇷', 'Français → Caire', '« Je mange » → <b>ana bākul</b>', '')}
        ${xcard('goeg', '🧩', 'Pronom + verbe → la forme', '<b>hiy̌a</b> + katab → <b>katabit</b>', '')}
        <div class="label">Temps</div>${chips('tense', [['pres', 'Présent'], ['past', 'Passé'], ['fut', 'Futur'], ['', 'Les trois']], DB.conjTense != null ? DB.conjTense : 'pres')}
        ${chips('grp', [['', 'Tous les verbes'], [SE, 'Verbes en « se… »']], '')}` + xset(`<div class="xlinks"><button class="lnk" id="course">📘 Le cours</button><button class="lnk" id="tables">📋 Tableaux</button></div>`),
      o => { bindChrono(o); bindChips(o);
        const go = dir => { const t = chipVal(o, 'tense'), c = chipVal(o, 'grp'); DB.conjDir = dir; DB.conjTense = t; save(); done(o, () => GO.conj(t, c, dir)); };
        o.querySelector('#gofr').onclick = () => go('fr'); o.querySelector('#goeg').onclick = () => go('eg');
        o.querySelector('#tables').onclick = () => done(o, conjTables); o.querySelector('#course').onclick = () => done(o, conjCourse); });
    else if (k === 'prix') { const s250 = NUM.say(250), s8 = NUM.say(8);
      sheet(head + `${xcard('say', '🗣️', 'Dire un prix', `« 250 £E » → <b>${esc(s250.lat)}</b>`, '')}
        ${xcard('hear', '👂', 'Comprendre un prix', `🔊 « ${esc(s8.lat)} » → <b>8</b>`, 'pavé numérique')}
        ${xcard('conv', '💱', 'Convertir € ⇄ £E', '100 £E ≈ <b>1,7 €</b> · 5 € ≈ <b>290 £E</b>', '')}
        <div class="xduo">${xcard('calc', '🧮', 'Calcul éclair', '<b>÷ 60</b> ou <b>briques de 17</b>', '')}${xcard('nego', '🤝', 'Négocie', 'sous pression ⏱', '')}</div>
        ${chips('ntalk', [['fr', '🇫🇷 vendeur francophone'], ['ar', '🇪🇬 arabophone'], ['0', '⚡ direct']], DB.negoTalk === false ? '0' : DB.negoLang === 'ar' ? 'ar' : 'fr')}
        ${chips('cvl', [1, 2, 3, 4].map(n => [n, '💱 ' + CONV_LV[n].replace(/^Repères (\d) · /, '$1 · ')]), DB.convLevel || 1)}` + xset(`<div class="xlinks"><button class="lnk" id="money">💷 L'argent en Égypte</button></div>`),
        o => { bindChrono(o); bindChips(o);
          o.querySelector('#conv').onclick = () => { DB.convLevel = +chipVal(o, 'cvl') || 1; save(); done(o, GO.conv); };
          o.querySelector('#calc').onclick = () => done(o, () => GO.calc((DB.calcLv || 0) >= 8 ? 2 : 1));
          o.querySelector('#nego').onclick = () => { const v = chipVal(o, 'ntalk'); DB.negoTalk = v !== '0'; if (v !== '0') DB.negoLang = v; save(); done(o, GO.nego); };
          o.querySelector('#say').onclick = () => done(o, GO.say); o.querySelector('#hear').onclick = () => done(o, GO.hear); o.querySelector('#money').onclick = () => done(o, moneyInfo); }); }
    else if (k === 'mix') sheet(head + xcard('gomix', '🎲', '16 questions mélangées', 'mots, verbes, conjugaison, prix et phrases', '') + xset(), o => { bindChrono(o); o.querySelector('#gomix').onclick = () => done(o, GO.mix); });
    else if (k === 'ex1') sheet(head + xcard('go1', '💬', '10 phrases', `${L().name} → la phrase du Caire`, '') + xset(), o => { bindChrono(o); o.querySelector('#go1').onclick = () => done(o, GO.ex1); });
    else if (k === 'song') { const S0 = window.SONGS || [];
      // par époques de 2 ou 3 chansons : la liste tient sans défiler
      const ERAS = [['old', '1917–23 🎤', x => x.year < 1930], ['60', 'Années 60', x => x.year >= 1930 && x.year < 1970], ['70', 'Années 70', x => x.year >= 1970 && x.year < 1990], ['90', '1990–2009', x => x.year >= 1990 && x.year < 2010], ['now', '2010 +', x => x.year >= 2010]];
      const lvChip = x => { const v = (window.SONG_LV || {})[x.lvl]; return v ? `<span class="slv" title="${esc(v[1])}">${v[0]}</span>` : ''; };
      const list = e => S0.filter((ERAS.find(r => r[0] === e) || ERAS[0])[2]).map(x => `<button class="songrow" data-s="${x.id}"><span class="sy">${x.approx ? '≈' : x.year}</span><span class="st"><b>${esc(x.pop)} ${lvChip(x)}${x.lines ? ' <span class="slv" title="Les phrases à comprendre">🎤</span>' : ''}</b><small>${esc(x.artist)} · « ${esc(x.fr)} »</small></span><span class="xgo">▶</span></button>`).join('');
      sheet(head + `${chips('dec', ERAS.map(r => [r[0], r[1]]), 'old')}<div class="songlist" id="slist">${list('old')}</div>
        <p class="muted slvl">${Object.entries(window.SONG_LV || {}).map(([k, v]) => `${v[0]} ${esc(v[1])}`).join(' · ')} · 🎤 les phrases de la chanson</p>
        ${xcard('gosong', '🎯', 'Quiz des chansons', 'titres, mots clés et phrases 🎤', '')}` + xset(),
        o => { bindChrono(o);
          const bindRows = () => o.querySelectorAll('.songrow').forEach(b => b.onclick = () => { closeSheet(); songPage(S0.find(x => x.id === b.dataset.s)); });
          o.querySelectorAll('[data-chips="dec"] button').forEach(b => b.onclick = () => { o.querySelectorAll('[data-chips="dec"] button').forEach(x => x.classList.toggle('on', x === b)); o.querySelector('#slist').innerHTML = list(b.dataset.v); bindRows(); });
          bindRows();
          o.querySelector('#gosong').onclick = () => done(o, () => GO.song(null)); }); }
    else if (k === 'convo') { const SC = window.CONV_SCENES || [];
      const done0 = id => SC.length ? (SCN(id) || { turns: [] }).turns.filter((t, n) => { const c = srsGet('c-' + id + '-' + n); return c && c.box >= 1; }).length : 0;
      sheet(head + `<div class="scgrid">${SC.map(x => `<button class="scb" data-sc="${x.id}"><span>${x.icon}</span><b>${esc(x.title)}</b><small>${done0(x.id)}/${x.turns.length}</small></button>`).join('') || '<p class="muted">Les scènes arrivent bientôt.</p>'}</div>
        ${xcard('goconvo', '🎲', 'Deux scènes au hasard', 'enchaîne deux conversations', '')}
        ${chips('cvh', [[0, '🇫🇷 avec traduction'], [1, '🇪🇬 sans traduction']], DB.convHard ? 1 : 0)}` + xset(),
        o => { bindChrono(o); bindChips(o); const keep = () => { DB.convHard = chipVal(o, 'cvh') === '1'; save(); };
          o.querySelectorAll('.scb').forEach(b => b.onclick = () => { keep(); done(o, () => GO.convo(b.dataset.sc)); });
          o.querySelector('#goconvo').onclick = () => { keep(); done(o, () => GO.convo('mix')); }; }); }
    else if (k === 'ex2') sheet(head + xcard('go2', '🧱', '8 phrases à construire', 'le français → les mots du Caire dans l\'ordre', '') + `<div class="label">Niveau</div>${chips('l2', [[0, 'Tous'], [1, '1 · simple'], [2, '2 · moyen'], [3, '3 · avancé']], 0)}` + xset(),
      o => { bindChrono(o); bindChips(o); o.querySelector('#go2').onclick = () => { const l = +chipVal(o, 'l2'); done(o, () => GO.ex2(l)); }; });
  }
  const actTile = (k, stat) => `<div class="act" data-act="${k}" role="button" tabindex="0"><button class="info" data-info="${k}" aria-label="En savoir plus">i</button>
    <b class="act-t"><span class="act-i">${ACTS[k].i}</span>${esc(ACTS[k].t)}</b><span class="act-d">${esc(ACTS[k].d())}</span>${stat || ''}</div>`;
  const bindActs = root => {
    root.querySelectorAll('.act').forEach(el => el.onclick = e => { if (e.target.closest('.info')) return infoSheet(e.target.closest('.info').dataset.info); launch(el.dataset.act); });
  };

  function home(tab) {
    S = null; stopTimer && stopTimer();
    if (window.__reloadAfterSeries) { window.__reloadAfterSeries = false; location.reload(); return; }
    const p = P(); if (!p) return welcome();
    if (!p.onb) return onboarding(-1);   // joueurs existants : le parcours d'accueil s'affiche une fois
    tab = tab || DB.tab || 'dash'; DB.tab = tab; save();
    const lv = levelOf(p.xp), next = LEVELS[lv + 1], cur = LEVELS[lv];
    const pct = next ? Math.round((p.xp - cur) / (next - cur) * 100) : 100;
    const per = (p.onb && p.onb.per) || 2, dd = dailyDone(p), dep = p.onb && p.onb.dep ? Math.ceil((new Date(p.onb.dep + 'T12:00') - new Date()) / 864e5) : null;
    const chip = `<div class="goalchip">${ring(Math.min(dd, per), per)}<small>${Math.min(dd, per)}/${per} séries<br>${dep != null && dep >= 0 ? `J-${dep}` : 'aujourd\'hui'}</small></div>`;
    const head = `<header class="mini">${chip}<div class="calli sm" lang="ar" dir="rtl">مصري</div>
        <div class="mini-t"><div class="hello">Ahlan, ${esc(p.name)} ${L().flag}</div><div class="ttl">${esc(title(p))}</div></div></header>`;
    let body = '';
    if (tab === 'dash') {
      const nu = nextUp(p), mv = masteredOf(VOC()), mb = masteredOf(VERB()), mc = conjMastered();
      const knownOf = list => list.filter(x => { const c = srsGet(x.id); return c && c.box >= 1; }).length;
      const fastOf = list => list.filter(x => { const sp = (p.speed || {})[x.id]; return sp && sp.lastOk && sp.last < 5; }).length;
      const stat = (n, tot, u, k, f) => `<span class="act-s">${ring(k == null ? n : k, tot)}<small>${k == null ? `${n}/${tot} ${u}` : `<b>${k}</b>/${tot} ${u} ${u === 'formes' ? 'connues' : 'connus'}<br>${n} maîtrisé${u === 'formes' ? 'e' : ''}${n > 1 ? 's' : ''} · ${f || 0} ⚡`}</small></span>`;
      body = `<section class="card stats">
          <button class="lvl" id="lvlb"><span class="lvl-n">Niv. ${lv + 1}</span><div class="meter"><span style="width:${pct}%"></span></div><span class="xp">${next ? `${p.xp - cur}<small>/${next - cur} XP</small>` : `${p.xp} XP`}</span></button>
          <div class="lvl-next"><em>${next ? `Encore <b>${next - p.xp} XP</b> pour devenir « ${esc(TITLES[p.g === 'f' ? 'f' : 'm'][lv + 1])} »` : 'Niveau maximum : tu es Cairote pour de bon !'}</em><span>›</span></div>
          <div class="kpis"><div><b>🔥 ${streakOf(p)}</b><span>jour${streakOf(p) > 1 ? 's' : ''}</span></div><div><b>⭐ ${totalStars(p)}</b><span>étoiles</span></div><div><b>🏅 ${p.badges.length}</b><span>badges</span></div></div>
        </section>
        <div class="ctaw"><button class="cta" id="cta"><span class="cta-i">${nu.i}</span><span><b>${esc(nu.t)}</b><small>${esc(nu.s)}</small></span></button>${hasResume(p) ? '<button class="ctax" id="ctax" aria-label="Annuler la série en cours">✕</button>' : ''}</div>
        <div class="grid4">${actTile('voc', stat(mv, VOC().length, 'mots', knownOf(VOC()), fastOf(VOC())))}${actTile('verb', stat(mb, VERB().length, 'verbes', knownOf(VERB()), fastOf(VERB())))}${actTile('conj', stat(mc, VERB().filter(v => v.conj).length * 24, 'formes', conjKnown(), conjFast()))}${actTile('prix', `<span class="act-s"><span class="inf">∞</span><small>à l'infini</small></span>`)}</div>
        <div class="minirow"><button class="mixbtn act" data-act="mix">🎲 <b>Tout mélangé</b></button>${warBar(p)}</div>`;
    } else if (tab === 'bases') {
      const B = window.BASES || [];
      body = `<div class="tab-h"><h2>Les bases</h2><p class="muted">Une leçon en quelques pages, puis 10 questions.</p></div>
        <div class="bgrid">${B.map(b => { const n = b.items.length, k = b.items.filter((x, i) => { const c = srsGet('b-' + b.id + '-' + i); return c && c.box >= 1; }).length;
          return `<button class="bcard" data-b="${b.id}"><span class="bi">${b.icon}</span><b>${esc(b.title)}</b>${ring(k, n)}<small>${k}/${n}</small></button>`; }).join('') || '<p class="muted">Les leçons arrivent bientôt.</p>'}</div>`;
    } else if (tab === 'sit') {
      body = `<div class="tab-h"><h2>Mise en situation</h2><p class="muted">Quand tu connais les mots et les verbes, passe aux phrases.</p></div>
        <div class="steps">${PATH.map((s, k) => { const st = p.path[k], open = stepUnlocked(k);
          return `<button class="stp ${open ? '' : 'locked'} ${st && st.stars ? 'done' : ''}" data-k="${k}"><span class="stp-i">${open ? s.icon : '🔒'}</span><span class="stp-t"><small>Étape ${k + 1}</small>${esc(s.t)}</span><span class="stars">${[0, 1, 2].map(i => `<span class="${st && st.stars > i ? 'on' : ''}">★</span>`).join('')}</span></button>`; }).join('')}</div>
        <div class="grid4 sit4">${actTile('ex1')}${actTile('ex2')}${actTile('convo')}${actTile('song')}</div>`;
    } else if (tab === 'scores') {
      body = `<div class="tab-h"><h2>Classement</h2></div><section class="card board" id="board"><p class="muted">Chargement des scores…</p></section>
        <button class="btn ghost cpst" id="cpst">📋 Copier mes stats</button>
        <div class="tab-h"><h2>Badges <small>${p.badges.length} / ${Object.keys(BADGES).length}</small></h2></div>
        <div class="bgrid">${Object.entries(BADGES).map(([id, b]) => `<button class="bdg ${p.badges.includes(id) ? 'got' : ''}" data-b="${id}"><span>${b.i}</span><small>${esc(b.t)}</small></button>`).join('')}</div>`;
    } else {
      body = `<section class="card view"><div class="view-h">👁️ Ce que je vois <small>réglé par ton test d'accueil</small></div>
          <div class="vgrid">${VIEWS.map(([k, i, t, d]) => `<button class="vopt ${viewOf() === k ? 'on' : ''}" data-v="${k}"><span>${i}</span><b>${t}</b><small>${d}</small></button>`).join('')}</div>
          <label class="switch"><input type="checkbox" id="leg" ${DB.legend ? 'checked' : ''}> Légende 3, 7, kh… sous les questions</label>
        </section>
        <section class="card list">
          <div class="switch theme">🎨 Thème <span class="tseg">${[['auto', 'Auto'], ['light', 'Clair'], ['dark', 'Sombre']].map(([k, t]) => `<button data-th="${k}" class="${(DB.theme || 'auto') === k ? 'on' : ''}">${t}</button>`).join('')}</span></div>
          <div class="switch wsw">Réponse ${modeSeg()}</div>
          <label class="switch"><input type="checkbox" id="chrono" ${DB.chrono !== false ? 'checked' : ''}> Chronomètre dans les QCM</label>
        </section>
        <section class="card list links">
          <button class="li" id="rules">📖 La règle d'écriture <span>3, 7, kh, q, ', ˇ</span></button>
          <button class="li" id="course">📘 Le cours de conjugaison</button>
          <button class="li" id="money">💷 L'argent en Égypte</button>
          <button class="li" id="mict">🎙️ Tester le micro</button>
          <button class="li" id="voices">✈️ Mode avion : tout télécharger <span id="offst">…</span></button>
          <button class="li" id="onb">🧭 Refaire le parcours d'accueil et le test</button>
          <button class="li" id="switch">🔄 Changer de joueur</button>
        </section>
        <p class="muted ver">Masri · version ${(((document.querySelector('script[src*="app.js"]') || {}).src || '').match(/v=(\d+)/) || [, '?'])[1]}</p>`;
    }
    app.className = 'shell';
    app.innerHTML = head + `<div class="body tab-${tab}">${body}</div>` + tabbar(tab);
    app.querySelectorAll('.tab').forEach(b => b.onclick = () => b.dataset.tab === 'dico' ? dico() : home(b.dataset.tab));
    bindActs(app);
    if (tab === 'dash') {
      document.getElementById('cta').onclick = () => nextUp(p).go();
      const cx = document.getElementById('ctax'); if (cx) cx.onclick = cancelSeries;
      document.getElementById('war').onclick = warSheet;
      document.getElementById('lvlb').onclick = levelLadder;
      setTimeout(rivalNews, 2600); drawBoardLine().then(() => setTimeout(rivalNews, 2600));
    } else if (tab === 'bases') {
      app.querySelectorAll('.bcard').forEach(b => b.onclick = () => baseLesson(b.dataset.b));
    } else if (tab === 'sit') {
      app.querySelectorAll('.stp').forEach(b => b.onclick = () => { const k = +b.dataset.k; if (!stepUnlocked(k)) return toast(`Valide d'abord l'étape ${k} pour ouvrir celle-ci.`); startStep(k); });
    } else if (tab === 'scores') {
      document.getElementById('cpst').onclick = copyStats;
      app.querySelectorAll('.bdg').forEach(b => b.onclick = () => { const x = BADGES[b.dataset.b]; toast(`${x.i} ${x.t} : ${x.d}${p.badges.includes(b.dataset.b) ? ' Obtenu !' : ''}`); });
      drawBoard();
    } else {
      app.querySelectorAll('.vopt').forEach(b => b.onclick = () => { setView(b.dataset.v); app.querySelectorAll('.vopt').forEach(x => x.classList.toggle('on', x === b)); toast(`${LVL[b.dataset.v][0]} ${LVL[b.dataset.v][1]} : ${LVL[b.dataset.v][2]}`); });
      document.getElementById('leg').onchange = e => { DB.legend = e.target.checked; save(); applyDisplay(); };
      document.getElementById('chrono').onchange = e => { DB.chrono = e.target.checked; save(); };
      bindMode(app);
      document.getElementById('rules').onclick = writingRules;
      document.getElementById('course').onclick = conjCourse;
      document.getElementById('money').onclick = moneyInfo;
      document.getElementById('voices').onclick = downloadVoices;
      offlineStatus().then(st => { const el = document.getElementById('offst'); if (el && st.ok) el.textContent = st.total && st.voices >= st.total ? '✓ prêt' : `voix ${st.voices}/${st.total}`; }).catch(() => {});
      document.getElementById('mict').onclick = micTest;
      document.getElementById('onb').onclick = () => onboarding(-1);
      app.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { DB.theme = b.dataset.th; save(); applyDisplay(); app.querySelectorAll('[data-th]').forEach(x => x.classList.toggle('on', x === b)); });
      document.getElementById('switch').onclick = () => { DB.active = null; DB.tab = 'dash'; save(); welcome(); };
    }
  }
  const boardList = r => Object.entries((r && r.players) || {}).filter(([id, x]) => x && typeof x === 'object' && typeof x.name === 'string').map(([id, x]) => Object.assign({ id }, x)).sort((a, b) => (+b.xp || 0) - (+a.xp || 0));
  async function drawBoardLine() {
    const r = remote || await pull(); const el = document.getElementById('blt'); if (!el) return;
    const list = boardList(r);
    el.innerHTML = !r ? 'Classement hors connexion' : !list.length ? 'Personne n\'a encore joué' : list.slice(0, 3).map((x, i) => `<span class="${x.id === DB.active ? 'isme' : ''}">${['🥇', '🥈', '🥉'][i]} ${esc(x.name)} <b>${+x.xp || 0}</b></span>`).join('');
  }
  async function drawBoard() {
    const el = document.getElementById('board'); if (!el) return;
    const r = remote || await pull();
    const el2 = document.getElementById('board'); if (!el2) return;
    if (!r) { el2.innerHTML = '<p class="muted">Classement indisponible hors connexion. Tes scores seront envoyés dès que tu auras du réseau.</p>'; return; }
    const list = boardList(r);
    if (!list.length) { el2.innerHTML = '<p class="muted">Personne n\'a encore joué. À toi de commencer !</p>'; return; }
    el2.innerHTML = list.slice(0, 4).map((x, i) => `<div class="rank ${x.id === DB.active ? 'isme' : ''}"><span class="pos">${['🥇', '🥈', '🥉'][i] || i + 1}</span>
      <span class="who2"><b>${esc(x.name)} ${LANGS[x.lang] ? LANGS[x.lang].flag : ''}</b><small>Niv. ${+x.level || 1} · ${esc(x.title || '')}</small></span>
      <span class="pts"><b>${+x.xp || 0} XP</b><small>⭐ ${+x.stars || 0} · 🔥 ${+x.days || 0}</small></span></div>`).join('');
  }

  // ================= Écrans d'information =================
  function infoPage(html) {
    const from = S ? null : DB.tab;
    app.className = 'shell';
    app.innerHTML = `<div class="topbar"><button class="btn link" id="back">← Retour</button></div><div class="body">${html}</div>`;
    document.getElementById('back').onclick = () => home(from); bindSpeak(app);
  }
  function moneyInfo() {
    const ex = [5, 20, 50, 100, 200].map(n => { const s = NUM.say(n); return `<tr><td><b>${n} £E</b></td><td>${esc(s.lat)}${pronLine(s.lat)}</td><td>${DB.arabic ? `<span class="ar-s" dir="rtl">${esc(s.ar)}</span>` : ''}<button class="spk" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button></td></tr>`; }).join('');
    infoPage(`<section class="card">
      <h2>L'argent en Égypte</h2>
      <p>La monnaie est la <b>livre égyptienne</b> (EGP, notée <b>LE</b> ou <b>£E</b>). Au Caire, on dit <b>gnéh</b> (جنيه). Une livre vaut 100 piastres, en égyptien <b>qirch</b> (قرش), qui se prononce <b>'irch</b>. On ne les voit presque plus que dans « nuṣ̌ gnéh », une demi-livre.</p>
      <div class="label">Billets et pièces</div>
      <p>Billets de 5, 10, 20, 50, 100 et 200 livres (les billets de 10 et 20 récents sont en plastique). Pièces de 50 piastres et de 1 livre.</p>
      <div class="label">Le taux (à vérifier avant de partir)</div>
      <p>Le ${RATE_DATE}, 1 € valait environ <b>${String(RATE).replace('.', ',')} £E</b>. Deux chemins de tête : <b>A · ÷ 60</b> (÷ 2, ÷ 3, enlève un zéro, puis ajoute 2 %) ou <b>C · les briques de 17</b> : <b>1 000 £E = 17 €</b>, <b>100 £E = 1,70 €</b>, <b>10 £E = 0,17 €</b>, et on additionne (1 350 → 17 + 5,10 + 0,85 = 22,95 €). Le taux bouge, car la livre flotte depuis 2024.</p>${anchorTable(3)}
      <div class="label">Dollar, carte ou espèces ?</div>
      <p>Les dollars sont acceptés pour certaines excursions, croisières et hôtels. Au quotidien (taxi, souk, café, petits pourboires), on paie en livres. La carte passe dans les hôtels, les grands restaurants et les billetteries des monuments, mais pas au souk ni en taxi. Retire aux distributeurs des banques et choisis toujours d'être débité en livres.</p>
      <div class="label">Le pourboire</div>
      <p>Le pourboire se dit <b>baqchīch</b> (بقشيش), prononcé <b>ba'chīch</b>. On en donne partout : garde toujours des petits billets de 5, 10 et 20.</p>
      <div class="label">Bonne nouvelle pour un Maghrébin</div>
      <p>Pas de piège des centimes comme en Algérie : un prix annoncé est un prix en livres. « Miy̌a » veut vraiment dire 100 £E.</p></section>
      <section class="card"><h2>Comment on dit un prix</h2>
      <p>L'unité se dit avant la dizaine, comme chez toi. Le prix se termine par <b>gnéh</b>. Pour 2 livres, on dit <b>gnéhén</b>.</p>
      <table class="mtable">${ex}</table>
      <div class="actions"><button class="btn primary" id="m-say">Dire un prix</button><button class="btn primary" id="m-hear">Comprendre un prix</button></div></section>
      <p class="muted">Sources du taux et des usages : 3ommla.com (moyenne des banques égyptiennes, ${RATE_DATE}) et le guide « Money in Egypt » de Pure Nile Tours.</p>`);
    document.getElementById('m-say').onclick = () => start(genPrices(10, 3), null);
    document.getElementById('m-hear').onclick = () => start(genPrices(10, 4), null);
  }
  // ================= 🔎 Dictionnaire et traducteur (hors ligne, translate.js) =================
  function dico(mode0) {
    const TR = window.MASRI_TR; if (!TR) return toast('Le dictionnaire se charge…');
    const st = { mode: mode0 || DB.dicoMode || 'dico', dir: DB.dicoDir || 'fr', q: '' };
    app.className = 'shell dico';
    app.innerHTML = `<div class="dico-top"><button class="btn ghost" id="dback">←</button><div class="dseg"><button data-m="dico">📖 Dico</button><button data-m="tr">🔁 Traduire</button></div></div>
      <div class="body dico-b"><div id="dzone"></div></div>`;
    document.getElementById('dback').onclick = () => home();
    const zone = document.getElementById('dzone');
    const egCard = (eg, ar, fr, extra) => `<div class="dres">${fr ? `<div class="dfr">${esc(fr)}</div>` : ''}<div class="deg">${esc(eg)}</div>${ar ? `<div class="dar" dir="rtl" lang="ar">${esc(ar)}</div>` : ''}<div class="dact">${ar ? spk(ar, 'ar-EG') : ''}${ar ? `<button class="lnk dshow" data-ar="${esc(ar)}" data-eg="${esc(eg)}">🖐️ Montrer</button>` : ''}${extra || ''}</div></div>`;
    const bindRes = root => { bindSpeak(root); root.querySelectorAll('.dshow').forEach(b => b.onclick = () => showBig(b.dataset.ar, b.dataset.eg)); };
    const showBig = (a, l) => { const o = document.createElement('div'); o.className = 'dbig'; o.innerHTML = `<div dir="rtl" lang="ar">${esc(a)}</div><small>${esc(l)}</small><p>Touche pour fermer</p>`; o.onclick = () => o.remove(); document.body.appendChild(o); };
    const render = () => {
      app.querySelectorAll('.dseg button').forEach(b => b.classList.toggle('on', b.dataset.m === st.mode));
      if (st.mode === 'dico') {
        zone.innerHTML = `<input class="dinp" id="dq" type="search" placeholder="Un mot en français, en égyptien ou en arabe" autocomplete="off" value="${esc(st.q)}"><div id="dlist"></div>`;
        const inp = document.getElementById('dq'), list = document.getElementById('dlist');
        const go = () => { st.q = inp.value; const r = TR.search(inp.value, 6);
          list.innerHTML = !inp.value.trim() ? `<p class="muted">Exemples : <b>pain</b>, <b>toilettes</b>, <b>bikām</b>, <b>شكرا</b>. ${(window.LEXIQUE || []).length + (window.VOCAB || []).length + (window.VERBES || []).length} mots et des centaines de phrases, sans réseau.</p>`
            : r.length ? r.map(e => egCard(e.eg, e.ar, e.fr, `<small class="dcat">${e.kind === 'phrase' ? '💬 phrase vérifiée' : esc(e.cat || e.kind)}</small>`)).join('') : '<p class="muted">Pas trouvé. Essaie un autre mot, ou l\'onglet 🔁 Traduire.</p>';
          bindRes(list); };
        inp.oninput = go; go(); setTimeout(() => inp.focus(), 50);
      } else {
        zone.innerHTML = `<div class="ddir"><button data-d="fr" class="${st.dir === 'fr' ? 'on' : ''}">🇫🇷 → 🇪🇬</button><button data-d="eg" class="${st.dir === 'eg' ? 'on' : ''}">🇪🇬 → 🇫🇷</button></div>
          <textarea class="dinp dta" id="dq" rows="2" placeholder="${st.dir === 'fr' ? 'Ex. : je veux aller à l\'hôtel' : 'Ex. : ana 3āyiz arū7 il-funduq  (ou en arabe)'}">${esc(st.q)}</textarea><div id="dout"></div>`;
        app.querySelectorAll('.ddir button').forEach(b => b.onclick = () => { st.dir = DB.dicoDir = b.dataset.d; save(); st.q = ''; render(); });
        const inp = document.getElementById('dq'), out = document.getElementById('dout');
        const go = () => { st.q = inp.value; const v = inp.value.trim(); if (!v) { out.innerHTML = `<p class="muted">Traduction mot à mot, sans réseau : la phrase n'est pas toujours parfaite, mais elle se comprend. Les mots entre [crochets] sont inconnus : montre-les ou mime-les 😉</p>`; return; }
          const fr2eg = st.dir === 'fr' && !TR.isAr(v), fem = (P() || {}).g === 'f';
          if (fr2eg) { let r; try { r = TR.frToEg(v, { fem }); } catch (e) { out.innerHTML = '<p class="muted">Je n\'arrive pas à traduire cette phrase : essaie plus court.</p>'; return; }
            out.innerHTML = egCard(r.lat, r.ar, '', `<small class="dconf">${r.conf >= 0.99 ? '✅ tous les mots connus' : r.conf >= 0.6 ? '🟠 quelques mots inconnus' : '🔴 beaucoup de mots inconnus'}</small>`)
              + `<div class="dchips">${r.parts.map(x => `<span class="${x.ok ? '' : 'ko'}"><small>${esc(x.fr)}</small><b>${esc(x.eg)}</b></span>`).join('')}</div>`
              + (r.near ? `<div class="dnear"><div class="label">💬 Phrase vérifiée proche</div>${egCard(r.near.p.eg, r.near.p.ar, r.near.p.fr)}</div>` : '');
          } else { let r; try { r = TR.egToFr(v); } catch (e) { out.innerHTML = '<p class="muted">Je n\'arrive pas à traduire cette phrase : essaie plus court.</p>'; return; }
            out.innerHTML = `<div class="dres"><div class="deg dfrout">${esc(r.fr)}</div><small class="dconf">${r.conf >= 0.99 ? '✅ tous les mots connus' : r.conf >= 0.6 ? '🟠 quelques mots inconnus' : '🔴 beaucoup de mots inconnus'}</small></div>`
              + `<div class="dchips">${r.parts.map(x => `<span class="${x.ok ? '' : 'ko'}"><small>${esc(x.eg)}</small><b>${esc(x.fr)}</b></span>`).join('')}</div>`
              + (r.near ? `<div class="dnear"><div class="label">💬 Phrase vérifiée proche</div>${egCard(r.near.p.eg, r.near.p.ar, r.near.p.fr)}</div>` : '');
          }
          bindRes(out); };
        let tmo; inp.oninput = () => { clearTimeout(tmo); tmo = setTimeout(go, 250); }; go(); setTimeout(() => inp.focus(), 50);
      }
    };
    app.querySelectorAll('.dseg button').forEach(b => b.onclick = () => { st.mode = DB.dicoMode = b.dataset.m; save(); st.q = ''; render(); });
    render();
  }
  function writingRules() {
    const row = (l, ar, ex) => `<tr><td><b>${l}</b></td><td>${ar}</td><td>${ex}</td></tr>`;
    infoPage(`<section class="card"><h2>La règle d'écriture</h2>
      <p>Masri écrit l'arabe en lettres latines. On utilise un maximum de lettres, et deux chiffres seulement pour les sons qui n'existent pas en français :</p>
      <table class="mtable">${[
        row('3', 'ع', "3āyiz, ma3a"), row('7', 'ح (H fort)', "7am̌ām, sa7̌a"), row('h', 'ه (h léger)', 'hina, huw'),
        row('kh', 'خ', "khalāṣ, khubz"), row('gh', 'غ (comme le R français)', 'ghāli'), row('q', 'ق', 'qahwa, ma laqitch'),
        row('k', 'ك', "kitīr, kway'is"), row("'", 'ء (hamza)', "la', su'āl"), row('ch', 'ش', 'chukran'),
        row('g / j', 'ج', 'g au Caire, j au Maghreb'), row('ṣ ḍ ṭ ẓ', 'ص ض ط ظ', 'lettres emphatiques'),
        row('ˇ', 'chadda (lettre doublée)', "7am̌ām = حمّام, siťa = ستّة"), row('ā ī ū', 'a, i, ou longs (le ī a une barre)', 'māchi, kitīr, kūra'), row('é', 'é long, comme dans « été » (jamais « eu »)', 'fén, gnéh, bét'), row('ô', 'o long, comme dans « côte »', 'yôm, lôn')].join('')}</table>
      <div class="label">Le ق au Caire</div>
      <p>On écrit toujours la vraie lettre, <b>q</b>, mais au Caire elle se prononce comme une hamza, un petit arrêt de la voix noté <b>'</b>. L'application l'affiche sous chaque mot : <b>qahwa</b>, se prononce <b>'ahwa</b>.</p>
      <div class="label">La chadda</div>
      <p>Le petit accent ˇ posé sur une lettre veut dire qu'on la double, qu'on appuie dessus : <b>7am̌ām</b> se dit « 7am-mām ». L'apostrophe, elle, note la hamza, un petit arrêt de la voix : <b>la'</b> (non).</p>
      <div class="label">Les pronoms</div>
      <p>Comme en arabe classique, la conjugaison porte déjà la personne : <b>it'akȟart</b> veut dire « je suis en retard » grâce au -t final. Le pronom <b>ana</b> ne sert qu'à insister. Il est obligatoire seulement dans les phrases sans verbe : <b>ana min faransa</b>.</p></section>`);
  }

  // ================= Prix générés =================
  function genPrices(n, kind, level) { const out = []; for (let i = 0; i < n; i++) out.push({ kind: kind || (Math.random() < 0.5 ? 3 : 4), num: NUM.randomPrice(level) }); return out; }


  // ================= Convertir € ⇄ £E, de tête =================
  const EUROS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200];
  const fmtE = x => (Math.round(x * 10) / 10).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' €';
  // Les paliers de repères : on apprend d'abord 10 et 100, puis 5 et 50, puis 25, avant les prix libres
  const ANCHORS = {
    1: { eur: [1, 10, 100], egp: [10, 100, 1000] },
    2: { eur: [5, 50], egp: [50, 500, 5000] },
    3: { eur: [25], egp: [250, 2500] }
  };
  const CONV_LV = ['', 'Repères 1 · 10 et 100', 'Repères 2 · + 5 et 50', 'Repères 3 · + 25', 'Tous les prix'];
  function anchorsUpTo(lv) { const a = { eur: [], egp: [] }; for (let k = 1; k <= Math.min(lv, 3); k++) { a.eur.push(...ANCHORS[k].eur); a.egp.push(...ANCHORS[k].egp); } return a; }
  function genConv(n, lv) {
    lv = lv || DB.convLevel || 1; const out = [];
    if (lv >= 4) { for (let i = 0; i < n; i++) out.push(Math.random() < 0.6 ? { kind: 10, num: NUM.randomPrice(), oral: Math.random() < 0.5, lvl: 4 } : { kind: 11, num: EUROS[Math.floor(Math.random() * EUROS.length)], lvl: 4 }); return out; }
    // le palier en cours revient deux fois plus souvent que les précédents
    const all = anchorsUpTo(lv), cur = ANCHORS[lv];
    const poolE = all.eur.concat(cur.eur), poolL = all.egp.concat(cur.egp);
    let last = null;
    for (let i = 0; i < n; i++) {
      let it, g = 0;
      do { it = i % 2 ? { kind: 11, num: poolE[Math.floor(Math.random() * poolE.length)], lvl: lv } : { kind: 10, num: poolL[Math.floor(Math.random() * poolL.length)], oral: Math.random() < 0.4, lvl: lv }; } while (last && it.num === last.num && it.kind === last.kind && g++ < 5);
      out.push(it); last = it;
    }
    return out;
  }
  // Le tableau de repères affiché après chaque conversion
  function anchorTable(lv) {
    const a = anchorsUpTo(lv || 3), r = x => x.toLocaleString('fr-FR');
    const eur = a.eur.slice().sort((x, y) => x - y).map(e => `<tr><td><b>${r(e)} €</b></td><td>≈ <b>${r(Math.round(e * RATE / (e >= 10 ? 10 : 1)) * (e >= 10 ? 10 : 1))} £E</b></td><td class="muted">de tête : ${r(e * 60)}</td></tr>`).join('');
    const egp = a.egp.slice().sort((x, y) => x - y).map(l => `<tr><td><b>${r(l)} £E</b></td><td>≈ <b>${fmtE(l / RATE)}</b></td><td class="muted">de tête : ${fmtE(l / 60)}</td></tr>`).join('');
    return `<div class="label">Tes repères${lv && lv < 4 ? ' · ' + CONV_LV[lv].replace(/^Repères \d · /, '') : ''}</div><table class="mtable anch">${eur}${egp}</table>`;
  }
  const numIn = v => parseFloat(String(v).replace(/\s/g, '').replace(',', '.'));
  // Pavé numérique de l'app : pas de clavier du téléphone, l'écran ne bouge pas, et on peut taper tout de suite
  const padHtml = dec => `<div class="npad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', dec ? ',' : '', '0', '⌫'].map(k => k ? `<button type="button" class="nk${k === '⌫' ? ' nk-del' : ''}" data-k="${k}">${k}</button>` : '<span></span>').join('')}</div>`;
  function bindPad(inp, go) {
    inp.readOnly = true; inp.setAttribute('inputmode', 'none'); inp.classList.add('active');
    const press = k => {
      if (S.answered) return;
      let v = inp.value;
      if (k === '⌫') v = v.slice(0, -1);
      else if (k === ',') { if (!v.includes(',')) v = (v || '0') + ','; }
      else if (v.replace(/\D/g, '').length < 7) v += k;
      inp.value = v; try { navigator.vibrate && navigator.vibrate(8); } catch (e) {}
    };
    app.querySelectorAll('.nk').forEach(b => b.onclick = () => press(b.dataset.k));
    const onKey = e => {
      if (S.answered || !document.body.contains(inp)) return removeEventListener('keydown', onKey);
      if (/^[0-9]$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('⌫'); else if (e.key === ',' || e.key === '.') press(','); else if (e.key === 'Enter') go(false);
    };
    addEventListener('keydown', onKey);
  }
  function convRun(cfg) {
    S.answered = false;
    app.className = 'shell q'; app.innerHTML = topbar() + `<div class="body"><section class="card q"><div class="tag">${cfg.tol ? '' : 'Convertir · '}${esc(cfg.tag)}</div>${cfg.prompt}
      <input class="numin" id="num" type="text" placeholder="${esc(cfg.ph)}" autocomplete="off">
      ${cfg.tol ? '' : '<p class="muted whint">À peu près suffit (12 % près). Astuce : 1 € ≈ 60 £E.</p>'}${padHtml(true)}
      <div class="actions"><button class="btn ghost" id="wskip">Je ne sais pas</button><button class="btn primary" id="check">Vérifier</button></div></section></div><div id="fb"></div>`;
    if (cfg.autoplay) setTimeout(cfg.autoplay, 300);
    const inp = document.getElementById('num');
    if (cfg.nag) { const iv = setInterval(() => { const b = document.getElementById('cvmb'); if (!b || S.answered) return clearInterval(iv); b.textContent = nagLine(cfg.nag, P()); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); try { navigator.vibrate && navigator.vibrate(20); } catch (e) {} }, 4000); }
    const go = skip => {
      if (S.answered) return;
      const v = numIn(inp.value);
      if (!skip && isNaN(v)) return toast('Tape un nombre (ou « Je ne sais pas »).');
      S.answered = true; inp.blur(); inp.disabled = true;
      const ok = !skip && (Math.abs(v - cfg.exact) <= Math.max(cfg.exact * (cfg.tol || 0.12), 0.05) || Math.round(v * 10) === Math.round(cfg.exact * 10));
      if (ok && cfg.onOk) cfg.onOk();
      const g = answer('conv', ok, true); priceRun(ok);
      if (!ok) S.mistakes.push(cfg.mistake);
      inp.classList.add(ok ? 'good' : 'bad');
      const fb = feedback(`<div class="fb ${ok ? 'ok' : 'ko'}"><div class="verdict">${ok ? 'Juste !' : skip ? 'Pas de souci, voici le calcul.' : 'Pas tout à fait.'} ${gainHtml(g)}</div>
          ${skip ? '' : `<p>Tu as répondu <b>${esc(inp.value.trim())}</b>, le bon montant est <b>${cfg.exactTxt}</b>.</p>`}</div>
        <div class="rule"><div class="label">Le calcul</div>${cfg.explain}</div>`, `<button class="btn primary" id="next">${nextLabel()}</button>`);
      bindSpeak(fb); persist(); nextBtn();
    };
    document.getElementById('check').onclick = () => go(false);
    document.getElementById('wskip').onclick = () => go(true);
    bindPad(inp, go);
  }
  // Un objet plausible pour un prix donné (prix du jeu), pour que la conversion parle de quelque chose de concret
  const OBJ = [[0, 60, [['🥤', 'un jus de canne'], ['🍵', 'un thé à l\'ahwa'], ['🥙', 'un sandwich de ṭa3miy̌a'], ['🍞', 'des galettes de pain'], ['🍬', 'des bonbons']]],
    [60, 400, [['🍲', 'deux kochari'], ['🌶️', 'des épices'], ['🚕', 'une course en taxi'], ['🧴', 'de la crème solaire'], ['🔺', 'une pyramide miniature']]],
    [400, 2000, [['🧣', 'une écharpe brodée'], ['📜', 'un papyrus peint'], ['👘', 'une galabeya'], ['🏮', 'une lanterne en cuivre'], ['🐈', 'un chat en albâtre']]],
    [2000, 1e9, [['🐪', 'une balade à dos de chameau'], ['⛵', 'une soirée en felouque'], ['🏺', 'une statuette'], ['👟', 'des baskets'], ['💍', 'une bague en argent']]]];
  const objFor = n => { const r = OBJ.find(([a, b]) => n >= a && n < b) || OBJ[1]; return r[2][Math.floor(Math.random() * r[2].length)]; };
  const mateHtml = (t, mood) => { const p = P() || {}, fx = FX(); return `<div class="ng-mate cv"><span class="ng-mav">${fx ? fx.av(otherLang(p.lang), mood || 'surpris', false, 'av-pop') : ''}</span><span class="ng-mb" id="cvmb">${esc(t)}</span></div>`; };
  // Le vendeur annonce un prix en livres : combien en euros ?
  function renderConvE(n, oral, lvl) {
    const s = NUM.say(n), e = n / RATE, tip = n / 60;
    convRun({
      tag: '£E → €', ph: 'Le prix en euros', exact: e, exactTxt: fmtE(e), mistake: { kind: 10, num: n },
      prompt: `${(o => `<div class="cv-obj"><span>${o[0]}</span><b>${esc(o[1])}</b></div>`)(objFor(n))}
        <div class="hearbox calcq"><button class="spk big" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button><div><div class="src">${esc(s.lat)}</div>${oral ? '' : `<div class="price sm">${n.toLocaleString('fr-FR')} <small>£E</small></div>`}</div></div>
        ${mateHtml(nagLine('eur', P()))}`, nag: 'eur',
      autoplay: () => speakTokens(s.tokens, true),
      explain: `<p><b>${n.toLocaleString('fr-FR')} ÷ ${String(RATE).replace('.', ',')} = ${fmtE(e)}</b> (taux du ${RATE_DATE}).</p><p>De tête : <b>${n.toLocaleString('fr-FR')} ÷ 60 ≈ ${fmtE(tip)}</b>. Diviser par 60, c'est diviser par 6 puis par 10.</p>${anchorTable(lvl)}`
    });
  }
  // Un prix en euros : combien de livres ? (et comment le dire)
  function renderConvL(eur, lvl) {
    const l = eur * RATE, r5 = Math.max(5, Math.round(l / 5) * 5), s = NUM.say(r5);
    convRun({
      tag: '€ → £E', ph: 'Le montant en livres', exact: l, exactTxt: Math.round(l).toLocaleString('fr-FR') + ' £E', mistake: { kind: 11, num: eur },
      prompt: `<div class="label">Chez toi, ça coûte</div><div class="price">${eur} <small>€</small></div><div class="label">Combien de livres égyptiennes ?</div>`,
      explain: `<p><b>${eur} × ${String(RATE).replace('.', ',')} = ${Math.round(l).toLocaleString('fr-FR')} £E</b> (taux du ${RATE_DATE}).</p><p>De tête : <b>${eur} × 60 = ${(eur * 60).toLocaleString('fr-FR')} £E</b>, un peu plus que le vrai montant.</p>
        <p>Pour le dire (arrondi à ${r5.toLocaleString('fr-FR')}) : <b>${esc(s.lat)}</b> <button class="spk" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button></p>${anchorTable(lvl)}`
    });
  }

  // ================= 🧮 Calcul éclair : n'importe quel prix de tête, deux chemins =================
  // A : ÷ 60 (÷ 2, ÷ 3, enlève un zéro) · C : les briques (1 000 £E = 17 €, 100 = 1,70, 10 = 0,17)
  const CALC1 = [50, 100, 200, 300, 500, 1000, 1500, 2000, 250, 3000, 5000, 150];
  function genCalc(n, lv) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const num = lv >= 2 ? (Math.random() < 0.5 ? 10 * (12 + Math.floor(Math.random() * 88)) : 10 * (100 + Math.floor(Math.random() * 390))) : CALC1[Math.floor(Math.random() * CALC1.length)];
      out.push({ kind: 20, num, lvl: lv });
    }
    return out;
  }
  const fr2 = x => (Math.round(x * 100) / 100).toLocaleString('fr-FR', { minimumFractionDigits: x % 1 ? 2 : 0, maximumFractionDigits: 2 });
  function bricks(n) {
    const th = Math.floor(n / 1000), h = Math.floor((n % 1000) / 100), t = n % 100, parts = [];
    if (th) parts.push([th * 1000, th * 17]); if (h) parts.push([h * 100, h * 1.7]); if (t) parts.push([t, t * 0.017]);
    return parts;
  }
  function calcPaths(n) {
    const b = bricks(n), sum = b.reduce((a, x) => a + x[1], 0), h2 = n / 2, h3 = h2 / 3;
    const A = `<p><b>A · ÷ 60</b> : ${n.toLocaleString('fr-FR')} ÷ 2 = ${fr2(h2)}, ÷ 3 = ${fr2(h3)}, on enlève un zéro → <b>${fmtE(h3 / 10)}</b> <span class="muted">(un poil en dessous : ajoute 2 %)</span></p>`;
    const C = `<p><b>C · les briques de 17</b> : ${b.map(x => x[0].toLocaleString('fr-FR')).join(' + ')} → ${b.map(x => fr2(x[1])).join(' + ')} = <b>${fmtE(sum)}</b></p>`;
    return A + C + `<p class="muted">Vrai montant : ${n.toLocaleString('fr-FR')} ÷ ${String(RATE).replace('.', ',')} = ${fmtE(n / RATE)} (taux du ${RATE_DATE}). À retenir : <b>100 £E = 1,70 €</b>, <b>1 000 £E = 17 €</b>.</p>`;
  }
  function renderCalc(n, lv) {
    const s = NUM.say(n), e = n / RATE;
    const hint = lv < 2 ? `<div class="bricks">${bricks(n).map(x => `<span>${x[0].toLocaleString('fr-FR')} £E → <b>?</b></span>`).join('')}<small>1 000 = 17 € · 100 = 1,70 € · 10 = 0,17 €</small></div>` : '';
    convRun({
      tag: 'Calcul éclair · palier ' + lv, ph: 'En euros', exact: e, exactTxt: fmtE(e), tol: 0.05, mistake: { kind: 20, num: n },
      prompt: `<div class="label">Le vendeur dit</div>
        <div class="hearbox calcq"><button class="spk big" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button><div><div class="src">${esc(s.lat)}</div><div class="price sm">${n.toLocaleString('fr-FR')} <small>£E</small></div></div></div>${hint}
        <div class="label">Combien en euros ? (à 5 % près)</div>`,
      autoplay: () => speakTokens(s.tokens, true),
      onOk: () => { DB.calcLv = (DB.calcLv || 0) + 1; save(); },
      explain: calcPaths(n)
    });
  }

  // ================= 🤝 Négocie au souk : 3 offres, 12 s chacune, le vendeur met la pression =================
  // Prix du jeu (pas des prix réels) : le vendeur a un prix plancher caché entre 35 et 55 % de son premier prix.
  const NEGO_ITEMS = [['🧣', 'une écharpe brodée', [300, 900]], ['📜', 'un papyrus peint', [400, 1500]], ['🏮', 'une lanterne en cuivre (fanūs)', [600, 2500]], ['🌶️', 'une boîte d\'épices', [150, 600]], ['👘', 'une galabeya', [500, 1800]], ['🐈', 'un chat en albâtre', [300, 1200]], ['🔺', 'une pyramide miniature', [100, 500]], ['🪔', 'un flacon de parfum', [200, 900]]];
  const PRESS = ['Ya 7abībi, da si3r maṣri ! (c\'est le prix égyptien !)', 'Un autre client le veut, décide-toi !', 'Il ne m\'en reste qu\'un, w allāhi !', 'Pour toi, prix spécial, parce que tu es mon frère.', 'Assieds-toi, un thé ? Et on parle.', 'Mes enfants doivent manger, ya bācha !', 'Tu me ruines ! Ma femme va me tuer !', 'Yalla, yalla, décide !'];
  function genNego(n) {
    return shuffle(NEGO_ITEMS.slice()).slice(0, n).map(([i, t, [a, b]]) => { const ask = Math.round((a + Math.random() * (b - a)) / 50) * 50; return { kind: 21, icon: i, label: t, ask, floor: Math.round(ask * (0.35 + Math.random() * 0.2) / 5) * 5 }; });
  }
  // Les répliques de l'autre joueur (Myriam pour Hymed, et inversement) qui met la pression
  const NAG = {
    eur: ['Ya {moi}, ça fait combien en euros ?! Vite !', 'Combien en euros ? Je n\'ai pas toute la journée !', 'Alors ? En euros ? Il nous regarde !', 'Calcule, {moi}, calcule !'],
    offer: ['Propose moins, je te regarde !', 'Tu vas vraiment payer ça ?!', 'Il te prend pour un touriste, {moi}…', 'Si tu paies plus que moi hier, je le raconte à tout le monde.', 'Je compte les secondes… 😤', '{pays2}, on aurait déjà fini 😏']
  };
  const nagLine = (k, p) => pickR(NAG[k]).replace('{moi}', p.name).replace('{pays2}', otherLang(p.lang) === 'ma' ? 'Au Maroc' : 'En Algérie');
  // La conversation avant le prix (option) : une mauvaise réplique fait monter le prix ou conclut la vente
  const TALK = [
    { v: 'Ahlan ya bācha, itfaḍ̌al ! (Bienvenue, entre !)', ask: 'Réponds-lui', o: [['Ahlan bīk !', 1, 'Parfait : il sourit, tu as l\'air d\'un habitué.'], ['Labās 3lik ?', 0, 'Ça, c\'est algérien et marocain : il flaire le touriste, le prix monte de 15 %.'], ['Mar7aban, ayyuha as-sayyid !', 0, 'Arabe de journal télévisé ! Il flaire le touriste : +15 %.']] },
    { v: 'Tu veux quoi, ya 7abībi ? Tout est fait main !', ask: 'Demande le prix', o: [['Bikām da ?', 1, 'C\'est ça : « c\'est combien ? » à la cairote.'], ['Ch7āl hādi ?', 0, 'Algérien et marocain : il ne comprend pas, et le prix monte de 15 %.'], ['Kam aṯ-ṯaman ?', 0, 'Arabe classique : prix spécial touriste, +15 %.']] }
  ];
  const REACT = { ask: 'Réagis au prix', o: [['Ghāli \'awi !', 1, 'Parfait : « c\'est très cher ! », la négociation commence.'], ['Bežāf !', 0, 'Algérien et marocain : il ne comprend pas, il garde son prix.'], ['Māchi.', 'deal', 'Māchi veut dire « d\'accord » au Caire : il emballe déjà, tu paies son prix !']] };
  function renderNego(it) {
    S.answered = false; stopTimer();
    const p = P(), ol = otherLang(p.lang), rv = rival(), pn = rv ? rv.name : RIV(), fx = FX();
    const N = { round: 0, cur: it.ask, done: false, phase: 'talk', step: 0, eurOk: null, heart: 1 }, SEC = 20;
    const talk = DB.negoTalk !== false, NG = window.NEGO, AR = DB.negoLang === 'ar' && NG, fem = p.g === 'f';
    const vav = m => fx ? fx.av('vendeur', m, false, 'av-pop') : '<span class="ng-i">🧔</span>';
    app.className = 'shell q'; app.innerHTML = topbar() + `<div class="body"><section class="card q nego">
        <div class="ng-top"><div class="ng-ven" id="ngven">${vav('accueil')}</div>
          <div class="ng-obj"><span class="ng-big">${it.icon}</span><b>${esc(it.label)}</b><div class="ng-price"><span id="ngcur">${talk ? '? £E' : it.ask.toLocaleString('fr-FR') + ' £E'}</span><i class="ng-heart" id="nghe"></i><small id="ngeur"></small></div></div></div>
        <div class="ng-say" id="ngsay">Ahlan ya bācha !</div>
        <div class="ng-mate"><span class="ng-mav" id="ngmav">${fx ? fx.av(ol, 'neutre', false, 'av-pop') : ''}</span><span class="ng-mb" id="ngmb">On achète ${esc(it.label)} ? 😍</span></div>
        <div class="ngbar"><span id="ngbar"></span></div><div class="ng-r" id="ngr"></div>
        <div id="ngzone"></div></section></div><div id="fb"></div>`;
    const $ = id => document.getElementById(id);
    const say = t => { const el = $('ngsay'); if (!el) return; el.textContent = t; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); };
    // une réplique du vendeur en égyptien [latin, arabe, français] ; {p} = un prix. En mode arabophone, pas de traduction (sauf en payant un cœur)
    const sayV = (L0, pr) => { const el = $('ngsay'); if (!el || !L0) return; const sub = t => pr == null ? t : String(t).replace(/\{p\}/g, pr.lat || pr), lat = sub(L0[0]), ar0 = String(L0[1]).replace(/\{p\}/g, pr == null ? '' : (pr.n != null ? pr.n : pr)), fr = sub(L0[2]);
      el.innerHTML = `<span class="eg">${esc(lat)}</span>${DB.arabic ? `<span class="ar" dir="rtl" lang="ar">${esc(ar0)}</span>` : ''}${AR ? `<button class="lnk ngtr">👂 traduire (−❤️)</button>` : `<small>${esc(fr)}</small>`}`;
      el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
      const tb = el.querySelector('.ngtr'); if (tb) tb.onclick = () => { tb.outerHTML = `<small>${esc(fr)}</small>`; heart(-1, true); };
      if (pr && pr.tokens) speakTokens(pr.tokens, true); else if (L0[1] && !/\{p\}/.test(L0[1])) speak(L0[1], 'ar-EG', true); };
    const prOf = n => { const sp = NUM.say(n); return { lat: sp.lat.replace(/ gnéh$/, '') + ' gnéh', n: n + ' جنيه', tokens: sp.tokens }; };
    const heart = (d, quiet) => { N.heart = Math.max(0, Math.min(5, N.heart + d)); const h = $('nghe'); if (h) { h.innerHTML = '❤️'.repeat(N.heart) + '🤍'.repeat(5 - N.heart); h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop'); } if (!quiet && d > 0) try { navigator.vibrate && navigator.vibrate([15, 40, 15]); } catch (e) {} };
    const ven = m => { const el = $('ngven'); if (el) el.innerHTML = vav(m); };
    const mate = (t, m) => { const b = $('ngmb'), a = $('ngmav'); if (!b) return; b.textContent = t; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); if (m && a && fx) a.innerHTML = fx.av(ol, m, false, m === 'danse' ? 'av-dance' : 'av-pop'); };
    const setCur = v => { N.cur = v; $('ngcur').textContent = v.toLocaleString('fr-FR') + ' £E'; if (N.eurOk != null) $('ngeur').textContent = '≈ ' + fmtE(v / RATE); };
    let tm, pr;
    const stop = () => { clearInterval(tm); clearInterval(pr); };
    const timer = (sec, onEnd, nag) => {
      stop(); const t0 = Date.now(), bar = $('ngbar');
      tm = setInterval(() => { if (!bar.isConnected) return stop(); const left = Math.max(0, sec - (Date.now() - t0) / 1000); bar.style.width = (left / sec * 100) + '%'; bar.className = left < 5 ? 'low' : ''; if (left < 5 && N.phase === 'offer' && !N.pressed) { N.pressed = 1; ven('presse'); say('Yalla, yalla ! Décide-toi !'); } if (left <= 0) { stop(); onEnd(); } }, 100);
      if (nag) pr = setInterval(() => { if (!$('ngmb')) return stop(); if (Math.random() < 0.5) mate(nagLine(nag, p), pickR(['moqueur', 'surpris', 'concentre'])); else if (NG && AR) sayV(pickR(NG.press)); else say(pickR(PRESS)); try { navigator.vibrate && navigator.vibrate(25); } catch (e) {} }, 4200);
    };
    const opts = (ask, list, pick) => { $('ngr').textContent = ask; $('ngbar').style.width = '100%'; $('ngzone').innerHTML = `<div class="ng-opts">${shuffle(list.map((x, k) => [x, k])).map(([x, k]) => `<button class="btn ghost ng-o" data-k="${k}"><span>${esc(x[0])}</span>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</button>`).join('')}</div>`; app.querySelectorAll('.ng-o').forEach(b => b.onclick = () => pick(list[+b.dataset.k])); };
    // on avance quand on a lu : un bouton « Suite » au lieu d'un minuteur
    const cont = (fn, label) => { stop(); $('ngbar').style.width = '100%'; $('ngzone').innerHTML = `<div class="ng-opts"><button class="btn primary" id="ngnext">${label || 'Suite ›'}</button></div>`; $('ngnext').onclick = fn; };
    const pad = (ph, label, go, extra) => { $('ngzone').innerHTML = `<input class="numin" id="num" type="text" placeholder="${esc(ph)}" autocomplete="off">${padHtml(label === '€')}<div class="actions">${extra || ''}<button class="btn primary" id="check">Valider</button></div>`; const inp = $('num'); $('check').onclick = () => go(inp); bindPad(inp, () => go(inp)); return inp; };
    // 1. la conversation
    // la causette : se mettre le vendeur dans la poche (jauge de sympathie)
    const QN = NG ? shuffle(NG.talk.slice()).slice(0, 3) : [];
    const doChat = () => {
      if (N.step === 0) { heart(0, true); sayV(pickR(fem && NG.openF && NG.openF.length ? NG.openF : NG.open)); ven('accueil'); mate('Fais-toi bien voir, il sera plus gentil sur le prix 😉', 'content'); N.step = 1; $('ngr').textContent = 'Il t\'accueille'; return cont(doChat); }
      if (N.step > QN.length) { const k = 1 - 0.04 * N.heart; it.floor = Math.round(it.floor * k / 5) * 5; mate(N.heart >= 4 ? 'Il t\'adore ! Le prix va être doux 😍' : N.heart <= 1 ? 'Il ne t\'aime pas trop… courage 😬' : 'Ça va, il t\'aime bien.', N.heart >= 4 ? 'danse' : 'neutre'); $('ngr').textContent = 'La causette est finie'; return cont(announce, 'Voir le prix ›'); }
      const t = QN[N.step - 1], ops = t.o.filter(o => !o.who || o.who === p.lang).map(o => fem && o.aF ? Object.assign({}, o, { a: o.aF }) : o);
      sayV(fem && t.vF ? t.vF : t.v); ven(N.step % 2 ? 'vend' : 'accueil');
      opts(`Réponds-lui · ${N.step}/${QN.length}`, ops.map(o => Object.assign([o.a[0], o.ok, o.why, o], { sub: AR ? '' : o.a[2] })), x => { const o = x[3];
        heart(o.ok > 0 ? 1 : o.ok < 0 ? -1 : 0); if (o.r) sayV(o.r); ven(o.ok > 0 ? 'accepte' : o.ok < 0 ? 'choque' : 'neutre');
        mate(o.why || (o.ok > 0 ? 'Bien joué !' : 'Hmm…'), o.ok > 0 ? 'content' : o.ok < 0 ? 'facepalm' : 'neutre');
        N.step++; $('ngr').textContent = 'Sa réponse'; cont(doChat); });
    };
    const doTalk = () => {
      if (talk && NG && N.step === 0 && !N.chatDone) { N.chatDone = 1; return doChat(); }
      if (!talk || N.step >= TALK.length) return announce();
      const t = TALK[N.step]; say(t.v); ven(N.step ? 'vend' : 'accueil');
      opts(t.ask, t.o, o => { if (!o[1]) { it.ask = Math.round(it.ask * 1.15 / 5) * 5; it.floor = Math.round(it.floor * 1.15 / 5) * 5; mate(o[2], 'facepalm'); } else mate(o[2], 'content'); N.step++; cont(doTalk); });
    };
    // 2. le prix, puis 3. combien en euros (l'autre met la pression)
    const announce = () => {
      N.cur = it.ask; $('ngcur').textContent = it.ask.toLocaleString('fr-FR') + ' £E'; ven('vend');
      if (NG) sayV(pickR(NG.price), prOf(it.ask)); else { const sp = NUM.say(it.ask); say(sp.lat.replace(/ gnéh$/, '') + ' gnéh, 3achānak ! (pour toi)'); setTimeout(() => speakTokens(sp.tokens, true), 200); }
      const toEur = () => { N.phase = 'eur'; mate(nagLine('eur', p), 'surpris'); $('ngr').textContent = 'Combien en euros ?';
        const done = v => { stop(); const e = it.ask / RATE; N.eurOk = !isNaN(v) && Math.abs(v - e) <= Math.max(e * 0.1, 0.1); $('ngeur').textContent = '≈ ' + fmtE(e);
          mate(N.eurOk ? `Bien. ${fmtE(e)}… c'est cher, négocie !` : `Non ! ${fmtE(e)} ! Tu ne sais même pas ce que tu paies ?!`, N.eurOk ? 'content' : 'facepalm');
          $('ngr').textContent = 'Combien en euros ?'; cont(talk ? react : offers); };
        pad('En euros', '€', inp => done(numIn(inp.value)));
        timer(12, () => done(NaN), 'eur'); };
      setTimeout(toEur, 1300);
    };
    const react = () => { stop(); opts(REACT.ask, REACT.o, o => { if (o[1] === 'deal') { mate(o[2], 'facepalm'); ven('accepte'); return setTimeout(() => end(N.cur, o[2]), 900); } mate(o[2], o[1] ? 'content' : 'triste'); if (!o[1]) say('Hein ? Bon… ' + N.cur + ', c\'est mon prix.'); else { ven('pleure'); say('Ghāli ?! Mes enfants doivent manger !'); } cont(offers, 'Négocier ›'); }); };
    // 4. les offres
    const offers = () => {
      N.phase = 'offer'; N.pressed = 0; $('ngr').textContent = `Ta contre-offre en £E · ${N.round + 1} / 3`;
      pad('Ta contre-offre en £E', '£E', inp => offer(inp), '<button class="btn ghost" id="ngwalk">🚶 Ana māchi</button>');
      $('ngwalk').onclick = walk;
      timer(SEC, () => end(N.cur, 'Trop lent ! Il emballe déjà le paquet : tu paies son prix.'), 'offer');
    };
    const offer = inp => {
      if (N.done) return; const v = numIn(inp.value);
      if (isNaN(v) || v <= 0) return toast('Tape ta contre-offre en livres.');
      if (v >= N.cur) { ven('accepte'); return end(N.cur, 'Tu as proposé plus que son prix : il accepte en souriant… beaucoup.'); }
      if (v >= it.floor) { ven('accepte'); if (NG) sayV(pickR(NG.accept)); else say('Khalāṣ, māchi !'); return setTimeout(() => end(Math.round(v), 'Khalāṣ, māchi ! Il accepte ton offre.'), 700); }
      N.round++;
      if (v < it.ask * 0.2) { ven('choque'); if (NG) sayV(pickR(NG.insult)); else say('Tu m\'insultes ! Mon grand-père a fabriqué ça de ses mains !'); mate('Bravo… tu l\'as vexé 🙄', 'facepalm'); setCur(Math.min(N.cur, Math.round(N.cur * 0.97 / 5) * 5)); }
      else { const c = Math.max(it.floor, Math.round((N.cur - (N.cur - v) * 0.45) / 5) * 5); setCur(c); ven('pleure'); if (NG) sayV(pickR(NG.counter), prOf(c)); else say(pickR(['Ghāli \'awi ? Allez : ' + c + ', ākhir kalām !', 'Tu es dur… ' + c + ', et je perds de l\'argent !', 'Bon, pour toi : ' + c + '. Mais tu ne le dis à personne.'])); mate(nagLine('offer', p), 'moqueur'); }
      if (N.round >= 3) return end(N.cur, 'Trois offres refusées : il campe sur son dernier prix, et tu le prends.');
      offers();
    };
    const walk = () => {
      if (N.done) return; stop();
      if (N.cur > it.floor * 1.1) { const q = Math.round(it.floor * 1.05 / 5) * 5; ven('rappelle'); if (NG) sayV(pickR(NG.callback), prOf(q)); else say('Ta3āla, ta3āla ! Reviens ! ' + q + ', c\'est bon !'); mate('Il te rappelle ! Bien joué 😎', 'danse'); setTimeout(() => end(q, 'Tu es parti, il t\'a rappelé avec son vrai prix. Bien joué !'), 1300); }
      else { mate('Tu pars ?! C\'était une affaire !', 'facepalm'); if (NG) sayV(pickR(NG.bye)); end(null, 'Il te laisse partir : son prix était déjà presque au plancher. Dommage, c\'était une affaire.'); }
    };
    const end = (price, why) => {
      if (N.done) return; N.done = true; stop(); S.answered = true;
      const deal = price != null, saved = deal ? Math.round((1 - price / it.ask) * 100) : 0, ok = deal && price <= it.floor * 1.15 && N.eurOk !== false;
      const g = answer('nego', ok, true); priceRun(ok); if (!ok) S.mistakes.push({ kind: 21, ask: it.ask, label: it.label });
      const fb = feedback(`<div class="fb ${ok ? 'ok' : 'ko'}"><div class="verdict">${ok ? 'Bonne affaire !' : deal ? (N.eurOk === false && price <= it.floor * 1.15 ? 'Bon prix, mais conversion ratée.' : 'Tu as payé trop cher.') : 'Pas d\'affaire.'} ${gainHtml(g)}</div>
          <p>${esc(why)}</p>${deal ? `<p>${it.icon} Tu paies <b>${price.toLocaleString('fr-FR')} £E</b> (≈ ${fmtE(price / RATE)}), soit <b>${saved} %</b> de moins que son premier prix.</p>` : ''}
          <p>Son prix plancher était <b>${it.floor.toLocaleString('fr-FR')} £E</b> (≈ ${fmtE(it.floor / RATE)})${NG && talk ? ` · sympathie ${'❤️'.repeat(N.heart) || '🤍'} : −${4 * N.heart} % grâce à la causette` : ''}.</p></div>
        <div class="rule"><div class="label">Pour gagner</div><p>Convertis vite (1 000 £E = 17 €), fixe ton prix <b>avant</b> d'écouter le vendeur, commence bas, monte doucement, et sois prêt à partir : c'est souvent là que sort le vrai prix. Une fois d'accord, on paie : renégocier après est mal vu.</p>
        <p>Phrases utiles : <b>ahlan bīk</b> (bienvenue à toi) · <b>bikām da ?</b> (c'est combien ?) · <b>ghāli 'awi !</b> (trop cher !) · <b>ākhir kalām ?</b> (dernier prix ?) · attention, <b>māchi</b> = « d'accord ».</p><p class="muted">Prix du jeu, pour s'entraîner : au vrai souk, demande dans deux ou trois boutiques avant d'acheter.</p>${calcPaths(it.ask)}</div>`, `<button class="btn primary" id="next">${nextLabel()}</button>`);
      bindSpeak(fb); persist(); nextBtn();
    };
    if (talk) doTalk(); else announce();
  }

  // ================= 📘 Les bases : leçons d'un écran + entraînement (data-bases.js) =================
  const BASE = id => (window.BASES || []).find(b => b.id === id);
  function baseItem(it) { const b = BASE(it.les); if (!b) return null; const x = b.items[it.n]; return x ? Object.assign({ id: 'b-' + b.id + '-' + it.n, les: b }, x) : null; }
  // La leçon en pages (une règle par page) : tout tient sans défiler, on avance avec ‹ ›
  function baseLesson(id, pg0) {
    const b = BASE(id); if (!b) return; const L0 = b.lesson, pages = L0.blocks.length;
    const exHtml = e => `<div class="bex"><div class="bex-l"><span class="eg">${esc(e[0])}</span>${spk(e[1], 'ar-EG')}</div>${DB.arabic && e[1] ? `<div class="ar" dir="rtl" lang="ar">${esc(e[1])}</div>` : ''}<small>${esc(e[2])}</small></div>`;
    const page = k => { const blk = L0.blocks[k], last = k === pages - 1;
      return `<div class="sh-h">${b.icon} ${esc(b.title)}</div>${k === 0 ? `<p class="bintro">${esc(L0.intro)}</p>` : ''}
        <div class="bblk"><div class="bh">${k + 1}/${pages} · ${esc(blk.h)}</div><p>${blk.rule}</p>${(blk.ex || []).map(exHtml).join('')}</div>
        ${last && L0.tip ? `<p class="btip">💡 ${esc(L0.tip)}</p>` : ''}
        <div class="bdots">${L0.blocks.map((x, i) => `<span class="${i === k ? 'on' : ''}"></span>`).join('')}</div>
        <div class="actions"><button class="btn ghost" id="bprev" ${k ? '' : 'disabled'}>‹ Avant</button>${last ? '<button class="btn primary" id="bgo">S\'entraîner · 10</button>' : '<button class="btn primary" id="bnext">Suite ›</button>'}</div>`; };
    const show = k => sheet(page(k), o => { bindSpeak(o);
      const pv = o.querySelector('#bprev'); if (pv && k) pv.onclick = () => show(k - 1);
      const nx = o.querySelector('#bnext'); if (nx) nx.onclick = () => show(k + 1);
      const go = o.querySelector('#bgo'); if (go) go.onclick = () => { closeSheet(); GO.base(id); }; });
    show(pg0 || 0);
  }
  GO.base = id => {
    const b = BASE(id); if (!b) return; mark('bases');
    // d'abord celles pas encore sues, dans l'ordre (du plus facile au plus dur)
    const idx = b.items.map((x, i) => i), todo = idx.filter(i => { const c = srsGet('b-' + id + '-' + i); return !c || c.box < 1; });
    const pickI = todo.slice(0, 7).concat(shuffle(idx.filter(i => !todo.slice(0, 7).includes(i)))).slice(0, 10);
    start(pickI.map(n => ({ kind: 22, les: id, n })), null);
  };
  function baseFb(x) {
    return `<div class="eg strong">${esc(x.a[0])}</div>${ar(x.a[1], 'ar-EG')}<div class="fr">« ${esc(x.a[2])} »</div><p>${esc(x.why)}</p>
      ${(x.distract || []).length ? `<div class="rule"><div class="label">Les pièges</div>${x.distract.map(d => `<p><b>${esc(d[0])}</b> : ${esc(d[1])}</p>`).join('')}</div>` : ''}`;
  }
  function renderBase(x, w) {
    if (!x) return next();
    const head = `<div class="qfocus"><div class="qlab">${x.les.icon} ${esc(x.task)}</div><div class="qbig">${esc(x.q[0])}</div></div>${x.q[1] ? `${DB.arabic ? `<div class="ar-row"><div class="ar" dir="rtl">${esc(x.q[1])}</div>${spk(x.q[1], 'ar-EG')}</div>` : ''}<div class="fr">« ${esc(x.q[2])} »</div>` : (x.q[2] ? `<div class="fr">${esc(x.q[2])}</div>` : '')}`;
    const mistake = { kind: 22, les: x.les.id, n: +x.id.split('-').pop() };
    if (!w) return quick({ id: x.id, tag: 'Les bases · ' + x.les.title, seconds: 25, mistake, prompt: head, ask: 'La bonne forme ?',
      options: [{ ok: true, html: `<div class="eg">${esc(x.a[0])}</div>` }].concat((x.distract || []).map(d => ({ ok: false, html: `<div class="eg">${esc(d[0])}</div>` }))),
      say: () => speak(x.a[1], 'ar-EG', true), feedback: () => baseFb(x) });
    write({ id: x.id, tag: 'Les bases · ' + x.les.title, mistake, prompt: head, ask: 'Écris la bonne forme',
      fields: [{ answer: x.a[0], judge: t => judgeLong(t, [x.a[0]].concat(x.alt || []), (x.distract || []).map(d => d[0])), ph: 'en égyptien' }],
      voice: { targets: [x.a[1]] }, say: () => speak(x.a[1], 'ar-EG', true), feedback: () => baseFb(x) });
  }

  // ================= 💬 Conversation : quelqu'un te parle, tu réponds (data-conv.js) =================
  const SCN = id => (window.CONV_SCENES || []).find(s => s.id === id);
  function convTurn(it) {
    const sc = SCN(it.sc); if (!sc) return null; const t = sc.turns[it.n]; if (!t) return null;
    const f = (P() || {}).g === 'f';
    return Object.assign({}, t, { id: 'c-' + sc.id + '-' + it.n, sc, n: it.n, ans: f && t.aF ? t.aF : t.a, alts: (f && t.altF ? t.altF : t.alt) || [], say: f && t.sayF ? t.sayF : t.say, distract: f && t.distractF ? t.distractF : t.distract });
  }
  GO.convo = id => {
    mark('convo'); const all = window.CONV_SCENES || [];
    if (id && id !== 'mix') { const sc = SCN(id); return start(sc.turns.map((t, n) => ({ kind: 23, sc: id, n })), null); }
    // mélange : deux scènes au hasard, chacune dans l'ordre
    const two = shuffle(all.slice()).slice(0, 2);
    start([].concat(...two.map(sc => sc.turns.map((t, n) => ({ kind: 23, sc: sc.id, n })))), null);
  };
  function convFb(x) {
    return `<div class="eg strong">${esc(x.ans[0])}</div>${ar(x.ans[1], 'ar-EG')}<div class="fr">« ${esc(x.ans[2])} »</div>${x.note ? `<p>${esc(x.note)}</p>` : ''}
      ${(x.distract || []).length ? `<div class="rule"><div class="label">Les pièges</div>${x.distract.map(d => `<p><b>${esc(d[0])}</b> : ${esc(d[1])}</p>`).join('')}</div>` : ''}`;
  }
  function renderConvo(x, w) {
    if (!x) return next();
    const sc = x.sc, hideFr = DB.convHard;
    const head = `<div class="cvs-h">${sc.icon} <b>${esc(sc.title)}</b> · ${x.n + 1}/${sc.turns.length}${x.n === 0 ? `<small>${esc(sc.ctx)}</small>` : ''}</div>
      <div class="cvs-say"><span class="cvs-who">${esc(sc.who)}</span><div class="cvs-l"><span class="eg">« ${esc(x.say[0])} »</span>${spk(x.say[1], 'ar-EG')}</div>${DB.arabic ? `<div class="ar" dir="rtl" lang="ar">${esc(x.say[1])}</div>` : ''}${hideFr ? '<button class="lnk cvs-tr" id="cvtr">👂 traduire</button>' : `<small class="fr">${esc(x.say[2])}</small>`}</div>
      <div class="cvs-task">À toi : ${esc(x.task)}</div>`;
    const mistake = { kind: 23, sc: sc.id, n: x.n };
    const auto = () => speak(x.say[1], 'ar-EG', true), sayAns = () => speak(x.ans[1], 'ar-EG', true);
    const after = () => { const b = document.getElementById('cvtr'); if (b) b.onclick = () => { b.outerHTML = `<small class="fr">${esc(x.say[2])}</small>`; }; };
    if (!w) { quick({ id: x.id, tag: 'Conversation', seconds: 0, mistake, prompt: head, ask: 'Ta réponse ?',
      options: [{ ok: true, html: `<div class="eg">${esc(x.ans[0])}</div>` }].concat((x.distract || []).map(d => ({ ok: false, html: `<div class="eg">${esc(d[0])}</div>` }))),
      say: sayAns, feedback: () => convFb(x) }); after(); setTimeout(auto, 700); return; }
    write({ id: x.id, tag: 'Conversation', mistake, prompt: head, ask: 'Réponds en égyptien',
      fields: [{ answer: x.ans[0], judge: t => judgeLong(t, [x.ans[0]].concat(x.alts), (x.distract || []).map(d => d[0])), ph: 'ta réponse' }],
      voice: { targets: [x.ans[1]], manual: true }, say: sayAns, feedback: () => convFb(x) }); after(); setTimeout(auto, 700);
  }

  // ================= Tout mélangé : une série qui combine tous les exercices =================
  function mixItems() {
    const rev = reviewItems().slice(0, 4);
    const items = rev.concat(
      genConj(2, ''),
      genPrices(1, 3), genPrices(1, 4), genConv(2),
      pick(L().ex1(), 3).map(q => ({ kind: 1, id: q.id })),
      pick(L().ex2().filter(q => q.level <= 2), 2).map(q => ({ kind: 2, id: q.id })),
      pick(VERB(), 2).map(v => ({ kind: Math.random() < 0.5 ? 6 : 9, id: v.id }))
    );
    return shuffle(items).slice(0, 16);
  }

  // ================= Sessions (enregistrées à chaque réponse) =================
  function findItem(it) {
    if (it.kind === 1) return L().ex1().find(q => q.id === it.id);
    if (it.kind === 2) return L().ex2().find(q => q.id === it.id);
    if (it.kind === 5) return VOC().find(w => w.id === it.id);
    if (it.kind === 8) return VOC().find(w => w.id === it.id);
    if (it.kind === 6 || it.kind === 7 || it.kind === 9) return VERB().find(v => v.id === it.id);
    if (it.kind === 10 || it.kind === 11) return { id: 'conv', num: it.num };
    if (it.kind === 20) return { id: 'calc', num: it.num };
    if (it.kind === 21) return { id: 'nego', num: it.ask };
    if (it.kind === 14) return L().ex1().find(q => q.id === it.id);
    if (it.kind === 15) return L().ex2().find(q => q.id === it.id);
    if (it.kind === 12) return VERB().find(v => v.id === it.id);
    if (it.kind === 13) return { id: 'prix-' + it.num, num: it.num };
    if (it.kind === 18 || it.kind === 19) return (window.SONGS || []).find(x => x.id === it.id);
    if (it.kind === 22 || it.kind === 24) return baseItem(it);
    if (it.kind === 23 || it.kind === 25) return convTurn(it);
    return { id: 'prix-' + it.num, num: it.num };
  }
  function startStep(k) {
    const s = PATH[k];
    const a = L().ex1().filter(q => s.e1.includes(q.theme)), b = L().ex2().filter(q => s.e2.includes(q.theme));
    const nP = s.prices || 0, nB = Math.min(b.length, 4), nA = Math.min(a.length, Math.max(3, 9 - nB - nP));
    const items = pick(a, nA).map(q => ({ kind: 1, id: q.id })).concat(pick(b, nB).map(q => ({ kind: 2, id: q.id })), genPrices(nP));
    start(shuffle(items), k);
  }
  // Mode écriture (par défaut) : chaque exercice à choix devient un exercice où l'on tape la réponse
  const TO_WRITE = { 5: 8, 6: 9, 7: 12, 3: 13, 1: 14, 2: 15, 18: 19, 22: 24, 23: 25 };
  const writeMode = () => DB.write !== false;
  // origin : la série de départ, gardée quand on refait ses erreurs, pour que « Tout refaire » reprenne bien toute la série
  function start(items, step, origin) {
    if (!items.length) return toast('Rien à réviser ici pour le moment.');
    if (writeMode()) items = items.map(it => TO_WRITE[it.kind] ? Object.assign({}, it, { kind: TO_WRITE[it.kind] }) : it);
    S = { pid: DB.active, items, origin: (origin || items).slice(), step, i: 0, score: 0, xp: 0, combo: 0, best: 0, priceRun: 0, mistakes: [] };
    persist(); render();
  }
  function persist() { DB.session = S; save(); }
  function resumeSession() { S = DB.session; S.noVoice = false; if (S.doneIdx === S.i) S.i++; if (S.i >= S.items.length) return finish(); render(); }
  function topbar() {
    return `<div class="topbar qbar"><button class="x" id="quit" aria-label="Quitter">✕</button><div class="progress"><span style="width:${(S.i / S.items.length) * 100}%"></span></div>
      <div class="count">${S.i + 1}/${S.items.length}</div><span class="sw fast" id="sw">0 s</span><div class="score">${S.combo >= 2 ? `<span class="combo">🔥x${S.combo}</span>` : ''}+${S.xp}</div></div>
      ${S.step != null ? `<div class="steptag">${PATH[S.step].icon} Étape ${S.step + 1} · ${esc(PATH[S.step].t)}</div>` : ''}`;
  }
  // Chronomètre de chaque question (temps de réponse = indicateur du « par cœur »)
  let watch = null;
  function startWatch() {
    clearInterval(watch); S.qStart = Date.now(); S.lastSpeed = null; S.vStarted = false; S.qEnd = null;
    watch = setInterval(() => {
      const el = document.getElementById('sw'); if (!el || !S || S.lastSpeed) return;
      const dt = (Date.now() - S.qStart) / 1000; el.textContent = Math.floor(dt) + ' s';
      el.className = 'sw ' + (dt < 5 ? 'fast' : dt < 10 ? 'quick' : 'slow');
    }, 250);
  }
  const fmtS = dt => (Math.round(dt * 10) / 10).toLocaleString('fr-FR') + ' s';
  function render() {
    stopRec();
    const it = S.items[S.i], q = findItem(it);
    if (!q) { S.i++; persist(); return S.i < S.items.length ? render() : finish(); }
    startWatch();
    if (it.kind === 1) renderQ1(q); else if (it.kind === 2) renderQ2(q); else if (it.kind === 3) renderSay(it.num); else if (it.kind === 4) renderHear(it.num); else if (it.kind === 10) renderConvE(it.num, it.oral, it.lvl); else if (it.kind === 11) renderConvL(it.num, it.lvl); else if (it.kind === 20) renderCalc(it.num, it.lvl); else if (it.kind === 21) renderNego(it); else if (it.kind === 12) renderConjW(q, it.tense, it.person, it.fr); else if (it.kind === 13) renderSayW(it.num); else if (it.kind === 14) renderQ1W(q); else if (it.kind === 15) renderQ2W(q);
    else if (it.kind === 5) renderVocab(q); else if (it.kind === 6) renderVerb(q); else if (it.kind === 8) renderVocabW(q); else if (it.kind === 9) renderVerbW(q); else if (it.kind === 18) renderSong(q, it.part); else if (it.kind === 19) renderSongW(q, it.part); else if (it.kind === 22 || it.kind === 24) renderBase(q, it.kind === 24); else if (it.kind === 23 || it.kind === 25) renderConvo(q, it.kind === 25); else renderConj(q, it.tense, it.person, it.fr);
    document.getElementById('quit').onclick = () => { stopRec(); stopTimer(); persist(); home(); };
    bindSpeak(app);
  }
  // XP crédité tout de suite (pas de perte si on quitte en route)
  function answer(id, ok, firstTry) {
    const p = P();
    S.lastOk = ok; S.lastFirst = firstTry; S.lastNew = firstTry && ok && !p.progress[id];
    if (firstTry) { const r = p.progress[id] || { ok: 0, ko: 0 }; if (ok) r.ok++; else r.ko++; p.progress[id] = r; }
    let g = 0;
    if (ok && firstTry) { S.score++; S.combo++; S.best = Math.max(S.best, S.combo); g = 10 + Math.min(10, 2 * (S.combo - 1)); }
    else if (ok) g = 3;
    else if (firstTry) S.combo = 0;
    // Vitesse : ⚡ moins de 5 s = +5 XP, 🔥 moins de 10 s = +2 XP ; chaque temps est gardé pour mesurer le par cœur
    if (firstTry && S.qStart) {
      const dt = ((S.qEnd || Date.now()) - S.qStart) / 1000, sb = ok ? (dt < 5 ? 5 : dt < 10 ? 2 : 0) : 0;
      g += sb; S.lastSpeed = { dt, sb, ok };
      (S.times = S.times || []).push({ dt, ok });
      const key = String(id).replace(/:w$/, ''); p.speed = p.speed || {};
      const sp = p.speed[key] || { n: 0, fast: 0 };
      sp.n++; sp.last = Math.round(dt * 10) / 10; sp.lastOk = ok; if (ok) { sp.best = Math.min(sp.best || 999, sp.last); if (dt < 5) sp.fast++; }
      p.speed[key] = sp;
      S.fastRun = ok && dt < 5 ? (S.fastRun || 0) + 1 : 0; if (S.fastRun >= 10) addBadge(p, 'eclair');
    }
    const lb = levelOf(p.xp); S.xp += g; addBy(p, 'xp', g); if (firstTry) S.doneIdx = S.i;
    if (levelOf(p.xp) > lb) S.lvPending = [lb, levelOf(p.xp)];
    const t = today(); if (p.lastDay !== t) { p.days = p.lastDay === yesterday() ? p.days + 1 : 1; p.lastDay = t; }
    if (S.best >= 5) addBadge(p, 'combo5'); if (S.best >= 10) addBadge(p, 'combo10');
    p.bestCombo = Math.max(p.bestCombo || 0, S.best); p.updated = Date.now();
    DB.dirty = true; persist(); push(20000); refreshTop();
    return g;
  }
  const gainHtml = g => g ? `<span class="gain">+${g} XP${S.combo >= 3 ? ` · combo x${S.combo} 🔥` : ''}</span>` : '';
  function refreshTop() { const s = app.querySelector('.score'); if (s) s.innerHTML = `${S.combo >= 2 ? `<span class="combo">🔥x${S.combo}</span>` : ''}+${S.xp} XP`; }
  function nextBtn(container) {
    const b = document.getElementById('next');
    b.onclick = () => { if (!S) return; stopTimer(); S.i++; persist(); S.i < S.items.length ? render() : finish(); };
  }
  // La correction s'ouvre dans un panneau du bas : contenu qui défile à l'intérieur, boutons toujours visibles
  // La correction : bandeau verdict, la bonne réponse en grand, la bulle de 3am̌ Sayed ;
  // l'explication (💡 Pourquoi ?) et l'anecdote (📜 Le savais-tu ?) s'ouvrent en plein écran, sans défilement de la page
  function feedback(content, actions) {
    const fb = document.getElementById('fb');
    const v = S && S.lastSpeed;
    const sw = document.getElementById('sw'); if (sw && v) { sw.textContent = fmtS(v.dt); sw.className = 'sw ' + (v.dt < 5 ? 'fast' : v.dt < 10 ? 'quick' : 'slow'); }
    const spd = !v ? '' : `<span class="bspd ${v.ok && v.sb === 5 ? 'fast' : v.ok && v.sb === 2 ? 'quick' : ''}">${v.ok && v.sb === 5 ? '⚡' : v.ok && v.sb === 2 ? '🔥' : '⏱'} ${fmtS(v.dt)}${v.sb ? ` · +${v.sb}` : ''}</span>`;
    const joke = jokeFor(content);
    const tmp = document.createElement('div'); tmp.innerHTML = content;
    const box = tmp.querySelector('.fb'), ok = box ? box.classList.contains('ok') : !!(S && S.lastOk);
    const take = el => { if (!el) return ''; const h = el.outerHTML; el.remove(); return h; };
    const vEl = box && box.querySelector('.verdict'), verdict = vEl ? vEl.innerHTML : (ok ? 'Juste !' : 'Pas tout à fait.'); if (vEl) vEl.remove();
    let main = '', said = '', saved = '';
    if (box) {
      const kids = [...box.children];
      const eg = kids.find(c => c.matches('.eg.strong')), gloss = kids.find(c => c.matches('.gloss'));
      const grab = el => { const parts = []; const lab = el.previousElementSibling; if (lab && lab.matches('.label')) parts.push(lab); parts.push(el);
        let n = el.nextElementSibling; while (n && n.matches('.pron, .ar-row, .fr, .listen')) { parts.push(n); n = n.nextElementSibling; } return parts.map(take).join(''); };
      if (eg) main = grab(eg);
      else if (gloss) {   // phrase : une ligne compacte ici, le détail mot à mot dans « Pourquoi ? »
        const lab = gloss.previousElementSibling, lat = [...gloss.querySelectorAll('.g > .eg')].map(x => x.textContent).join(' '), arr = [...gloss.querySelectorAll('.g > .ar-s')].map(x => x.textContent).join(' ');
        const pr = box.querySelector(':scope > .pron');
        main = `${lab && lab.matches('.label') ? lab.outerHTML : ''}<div class="eg strong">${esc(lat)}</div>${arr ? `<div class="ar-row"><div class="ar" dir="rtl">${esc(arr)}</div>${spk(arr, 'ar-EG')}</div>` : ''}${take(pr)}${take(box.querySelector(':scope > .listen'))}`;
        if (lab && lab.matches('.label')) lab.textContent = 'Mot à mot';
      }
      else { const pp = kids.find(c => c.tagName === 'P' && !c.matches('.fr')); main = take(pp); }
      if (!ok) said = take(box.querySelector(':scope > .wres'));
      saved = take(box.querySelector(':scope > .saved'));
      if (!box.children.length && !box.textContent.trim()) box.remove();
    }
    const why = tmp.innerHTML.trim();
    const lore = loreFor();
    fb.innerHTML = `<div class="fbs fbmain">
        <div class="band ${ok ? 'ok' : 'ko'}"><span class="bv">${verdict}</span>${spd}</div>
        ${main ? `<div class="ans">${main}</div>` : ''}${said ? `<div class="said">${said}</div>` : ''}
        ${joke ? sayBubble(joke, ok ? 'ok' : 'ko', ...bubbleMood(ok)) : ''}
        ${saved}
      </div>
      <div class="fbpane" id="pwhy" hidden><div class="ph"><button class="pback">← Retour</button><b>💡 Pourquoi ?</b></div><div class="fbs pbody">${why}</div></div>
      <div class="fbpane" id="plore" hidden><div class="ph"><button class="pback">← Retour</button><b>📜 Le savais-tu ?</b></div><div class="fbs pbody"><div class="lore">${esc(lore)}</div></div></div>
      <div class="fba"><div class="fbx">${why ? `<button class="btn ghost ${ok ? '' : 'pulse'}" id="bwhy">💡 Pourquoi ?</button>` : ''}<button class="btn ghost" id="blore">📜 Le savais-tu ?</button></div>${actions}</div>`;
    const open = id => { fb.classList.add('full'); fb.querySelector('.fbmain').hidden = true; fb.querySelectorAll('.fbpane').forEach(x => x.hidden = x.id !== id); fb.querySelector('.fbx').hidden = true; };
    const close = () => { fb.classList.remove('full'); fb.querySelector('.fbmain').hidden = false; fb.querySelectorAll('.fbpane').forEach(x => x.hidden = true); fb.querySelector('.fbx').hidden = false; };
    const bw = fb.querySelector('#bwhy'); if (bw) bw.onclick = () => { bw.classList.remove('pulse'); open('pwhy'); };
    fb.querySelector('#blore').onclick = () => open('plore');
    fb.querySelectorAll('.pback').forEach(x => x.onclick = close);
    bindSpeak(fb); fb.classList.remove('full'); fb.classList.add('open'); app.classList.add('answered'); fxAfter(ok); return fb;
  }
  // ---------- Effets : avatars, passage de niveau, guerre du couscous (fx.js) ----------
  const FX = () => window.MASRI_FX;
  // Les blagues sont dites par l'autre joueur (Myriam taquine Hymed, et inversement), avec son avatar
  // L'humeur et l'animation de l'avatar de la bulle : il danse quand tu rates, boude quand tu enchaînes…
  function bubbleMood(ok) {
    if (!S) return [ok ? 'surpris' : 'moqueur', null, 'av-pop'];
    S.koRun = ok ? 0 : (S.koRun || 0) + 1;
    if (!ok) { S.koN = (S.koN || 0) + 1; return S.koRun >= 3 ? ['facepalm', null, 'av-pop'] : S.koN % 2 === 1 ? ['danse', null, 'av-shoulders'] : ['moqueur', null, 'av-shoulders']; }
    if (S.combo && S.combo % 3 === 0) return ['boude', null, 'av-pop'];
    return [S.combo >= 2 ? 'surpris' : pickR(['surpris', 'content', 'neutre']), null, 'av-pop'];
  }
  function sayBubble(html, cls, mood, note, anim) {
    const p = P() || {}, ol = p.lang === 'ma' ? 'dz' : 'ma', r = rival(), name = r ? r.name : RIV(), fx = window.MASRI_FX;
    return `<div class="bubble say ${cls}">${fx ? fx.av(ol, mood, false, 'sayav ' + (anim || 'av-pop')) : ''}<div class="say-t">${html}<div class="sayed">${esc(name)} ${ol === 'ma' ? '🇲🇦' : '🇩🇿'}${note ? ' · ' + esc(note) : ''}</div></div></div>`;
  }
  const otherLang = l => l === 'ma' ? 'dz' : 'ma';
  // les piques de l'autre quand tu rates (elle ou il entre en dansant)
  const TAUNT = {
    ma: ['Raté ! Je danse, c\'est plus fort que moi 💃', 'Le couscous change de camp… vers le Maroc 🥘', 'Ma3lech, ya Hymed. Enfin… pas ma3lech pour moi 😏', 'Un Algérien qui se trompe ? Je note.', 'Je ne me moque pas. Je danse. Nuance.'],
    dz: ['Raté ! Je danse, c\'est la tradition 🕺', 'Le couscous rentre en Algérie 🥘', 'Ma3lech, ya Myriam. Enfin… pas pour moi 😏', 'Une Marocaine qui se trompe ? Je l\'encadre.', 'Je ne me moque pas. Je fête. Nuance.']
  };
  const TK_GOOD = { ma: ['Bon… Je vais devoir réviser ce soir.', 'Pas mal. Mais au Maroc, on aurait eu le pourboire.', 'Tu as triché ? Je demande la VAR.'], dz: ['Bon… Je vais devoir réviser ce soir.', 'Pas mal. Mais en Algérie, on aurait eu le pourboire.', 'Tu as triché ? Je demande la VAR.'] };
  const TK_BAD = { ma: ['Je garde le ticket. Pour l\'encadrer.', 'Le couscous me tend les bras 🥘', 'Ma3lech… (je rigole intérieurement)'], dz: ['Je garde le ticket. Pour l\'encadrer.', 'Le couscous me tend les bras 🥘', 'Ma3lech… (je rigole intérieurement)'] };
  const PROUD = ['Combo ! Le couscous est à moi 🥘', 'Trois d\'affilée. Qui dit mieux ?', 'Imbattable aujourd\'hui 😎', 'Le Caire m\'attend !'];
  const LVJIBE = {
    ma: ['Mouais. Au Maroc, on passe ce niveau en dormant.', 'Bravo… Je fais semblant d\'être impressionnée.', 'Pas mal. Pour un Algérien.', 'Profite : je te rattrape après le thé.'],
    dz: ['Mouais. En Algérie, on passe ce niveau en dormant.', 'Bravo… Je fais semblant d\'être impressionné.', 'Pas mal. Pour une Marocaine.', 'Profite : je te rattrape après le café.']
  };
  const pickR = a => a[Math.floor(Math.random() * a.length)];
  function fxAfter(ok) {
    const fx = FX(), p = P(); if (!fx || !S || !p) return;
    if (S.lvPending) { const [a, b] = S.lvPending; S.lvPending = null; S.lvShown = true; setTimeout(() => showLevelUp(p, a, b), 650); return; }
    // des animations plus souvent : course au drapeau sur les combos, et une pose de l'un ou de l'autre environ une réponse sur deux
    const ol = otherLang(p.lang), rnd = Math.random(), fast = S.lastSpeed && S.lastSpeed.ok && S.lastSpeed.dt < 4;
    if (ok && S.combo && S.combo % 3 === 0) return fx.runAcross({ lang: p.lang, mood: 'court', text: pickR(['Yallaaa ! 🔥 x' + S.combo, 'Qui m\'arrête ?', 'Viva ' + (p.lang === 'ma' ? 'el Maghrib !' : 'el Djazaïr !')]) });
    if (ok && fast && rnd < 0.6) return fx.react({ lang: p.lang, mood: 'content', anim: 'shoulders', text: pickR(['Reggada ! 🕺', 'Les épaules, ya 7abībi !', 'Trop facile 😎', 'Hop hop hop !']), ms: 2600 });
    if (ok && rnd < 0.35) return fx.react({ lang: ol, mood: pickR(['boude', 'surpris', 'facepalm']), anim: 'pop', full: true, ms: 2400 });
    if (!ok && (S.koRun || 0) >= 2 && rnd < 0.8) return fx.react({ lang: ol, mood: 'danse', anim: 'enter-dance', full: true, ms: 3000 });
    if (!ok && rnd < 0.4) return fx.react({ lang: ol, mood: pickR(['the', 'moqueur', 'couscous']), anim: 'pop', full: true, ms: 2400 });
  }
  function showLevelUp(p, a, b) {
    const fx = FX(); if (!fx) return Promise.resolve();
    const T = TITLES[p.g === 'f' ? 'f' : 'm'], r = rival();
    return fx.levelUp({ from: a + 1, to: b + 1, title: T[b], next: T[b + 1], lang: p.lang, rivalLang: otherLang(p.lang), rivalName: r ? r.name : (p.lang === 'ma' ? 'L\'Algérien de service' : 'La Marocaine de service'), line: pickR(LVJIBE[otherLang(p.lang)]) });
  }
  const SAGA = () => (window.BLAGUES && window.BLAGUES.saga) || [];
  function sagaEp(n) {   // n commence à 1
    const L0 = SAGA(); if (!L0.length) return null;
    const raw = fillJ(L0[(n - 1) % L0.length]), m = raw.match(/^Épisode \d+ · ([^—]+)—\s*([\s\S]*)$/);
    return { n, total: L0.length, title: m ? m[1].trim() : 'Épisode ' + n, text: m ? m[2].trim() : raw };
  }
  function showEpisode(n) {
    const fx = FX(), e = sagaEp(n), p = P(); if (!fx || !e) return Promise.resolve();
    const r = rival();
    const pos = r ? Math.round(50 - Math.max(-42, Math.min(42, (p.xp - r.xp) / Math.max(1, p.xp + r.xp) * 100))) : 50, prev = DB.warPos;
    DB.warPos = pos; save();
    return fx.episode(Object.assign(e, { prevPos: prev, lang: p.lang, rivalLang: otherLang(p.lang), meName: p.name, meXp: p.xp, rivalName: r ? r.name : null, rivalXp: r ? r.xp : 0 }));
  }
  // Ce que l'autre a fait depuis ta dernière visite : il ou elle traverse l'écran avec son drapeau, boit le thé ou fait le facepalm
  function rivalNews() {
    const p = P(), fx = FX(); if (!p || !fx || S || !app.querySelector('.tabbar')) return;
    const rp = Object.values(DB.profiles || {}).find(x => x.id !== p.id && x.lang && x.lang !== p.lang); if (!rp) return;
    DB.seenRuns = DB.seenRuns || {}; const seen = +DB.seenRuns[rp.id] || 0;
    const fresh = (rp.runs || []).filter(x => +x.t > seen && +x.n > 0);
    if (!seen) { DB.seenRuns[rp.id] = Date.now(); save(); return; }   // première fois : on ne rejoue pas l'historique
    if (!fresh.length) return;
    DB.seenRuns[rp.id] = Math.max(...fresh.map(x => +x.t)); save();
    const last = fresh[fresh.length - 1], sc = Math.min(+last.s || 0, +last.n), nn = +last.n, r = sc / nn, xp = fresh.reduce((a, x) => a + (+x.x || 0), 0);
    const ol = rp.lang, F = rp.g === 'f' ? 'e' : '', overtook = rp.xp > p.xp && rp.xp - xp <= p.xp;
    const T = (k, ...a) => pickR(a);
    if (overtook) return fx.pose({ lang: ol, mood: 'couscous', text: `Pendant ton absence, je suis passé${F} devant ! Le couscous est à moi 🥘`, ms: 3200 });
    if (r >= 0.8) return fx.runAcross({ lang: ol, mood: 'court', rtl: true, text: T(0, `${sc}/${nn} pendant que tu dormais 😏`, `+${xp} XP sans toi ! Yallaaa 🏃`, `${rp.name} : ${sc}/${nn}. À ton tour !`), ms: 2800 });
    if (r >= 0.5) return fx.pose({ lang: ol, mood: 'the', text: `${sc}/${nn}. Tranquille, je prends le thé ☕`, ms: 3000 });
    return fx.pose({ lang: ol, mood: 'facepalm', text: T(0, `J'ai fait ${sc}/${nn}… on n'en parle pas 🤐`, `${sc}/${nn}. Ne dis rien. Rien.`), ms: 3000 });
  }
  function warBar(p) {
    const r = rival(), n = p.saga || 0, tot = SAGA().length || 30, F = { dz: '🇩🇿', ma: '🇲🇦' };
    const d = r ? p.xp - r.xp : 0, pos = r ? Math.round(50 - Math.max(-40, Math.min(40, d / Math.max(1, p.xp + r.xp) * 100))) : 50;
    return `<button class="war" id="war" title="${r ? `${p.xp} XP contre ${r.xp} XP` : ''}"><span class="wt">🥘 <b>Couscous</b> ⚔️</span><span class="ep">📺 ${Math.min(n, tot)}/${tot}</span>
      ${r ? `<span class="wr"><i style="left:${pos}%"></i></span>` : ''}</button>`;
  }
  function warSheet() {
    const p = P(), n = p.saga || 0, tot = SAGA().length, r = rival();
    const d = r ? p.xp - r.xp : 0;
    const who = !r ? 'Ton rival n\'a pas encore joué.' : d > 0 ? `Tu mènes de ${d} XP : le couscous est ${p.lang === 'ma' ? 'marocain' : 'algérien'}, pour l'instant.` : d < 0 ? `${r.name} mène de ${-d} XP : le couscous est ${p.lang === 'ma' ? 'algérien' : 'marocain'}. Inacceptable.` : 'Égalité parfaite : le couscous est coupé en deux.';
    sheet(`<h2>🥘 La guerre du couscous</h2><p class="muted">${esc(who)} Chaque série terminée débloque un épisode.</p>
      <div class="grid6">${Array.from({ length: tot }, (_, k) => k < n ? `<button class="epn" data-n="${k + 1}">${k + 1}</button>` : `<span class="epn lock">${k === n ? '▶' : '🔒'}</span>`).join('')}</div>
      <p class="muted">▶ = l'épisode ${Math.min(n + 1, tot)}, après ta prochaine série.</p><button class="btn primary" id="wok">OK</button>`,
      o => { o.querySelector('#wok').onclick = closeSheet; o.querySelectorAll('.epn[data-n]').forEach(b => b.onclick = () => { closeSheet(); showEpisode(+b.dataset.n); }); });
  }
  // L'anecdote : celle du mot ou de la phrase, sinon une anecdote du thème
  function loreFor() {
    const it = (S && S.items[S.i]) || {}, L0 = window.LORE || {}, G0 = window.LORE_GEN || {};
    const own = it.id && L0[String(it.id).replace(/:w$/, '')];
    return own || lol(G0[ctxOf(it.kind)] || G0.mot || ['Le Caire compte plus de vingt millions d\'habitants : la plus grande ville du monde arabe.']);
  }
  const nextLabel = () => S.i + 1 < S.items.length ? 'Continuer' : 'Voir mon résultat';

  // ---------- Type 1 : choisir l'égyptien ----------
  function renderQ1(q) {
    S.answered = false;
    const opts = shuffle(q.options);
    app.className = 'shell q'; app.innerHTML = topbar() + `<div class="body"><section class="card q"><div class="tag">${esc(q.theme)}</div>
        <div class="label">En ${L().name}</div><div class="src lat">${esc(q.dz)}</div>${ar(q.dzAr, L().voice)}
        <div class="fr">« ${esc(q.fr)} »</div><div class="label">Comment le dirait un Égyptien ?</div>
        <div class="opts">${opts.map((o, k) => `<div class="opt" role="button" tabindex="0" data-k="${k}"><span class="eg">${esc(o.eg)}</span>${ar(o.egAr, 'ar-EG')}</div>`).join('')}</div>
        </section></div><div id="fb"></div>`;
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (S.answered) return; S.answered = true;
      const o = opts[+b.dataset.k], good = opts.find(x => x.ok);
      const g = answer(q.id, o.ok, true);
      if (!o.ok) S.mistakes.push({ kind: 1, id: q.id });
      app.querySelectorAll('.opt').forEach((el, k) => { el.classList.add('done'); if (opts[k].ok) el.classList.add('good'); else if (k === +b.dataset.k) el.classList.add('bad'); });
      if (o.ok) speak(good.egAr, 'ar-EG', true);
      const fb = feedback(`<div class="fb ${o.ok ? 'ok' : 'ko'}"><div class="verdict">${o.ok ? 'Juste !' : 'Pas tout à fait.'} ${gainHtml(g)}</div>
          <p>${esc(o.why)}</p>
          ${o.ok ? pronLine(good.eg) : `<div class="label">La bonne réponse</div><div class="eg strong">${esc(good.eg)}</div>${pronLine(good.eg)}${ar(good.egAr, 'ar-EG')}<p>${esc(good.why)}</p>`}</div>
        <div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p></div>`, `<button class="btn primary" id="next">${nextLabel()}</button>`);
      bindSpeak(fb); persist(); nextBtn();
    });
  }

  // ---------- Type 2 : construire la phrase ----------
  function renderQ2(q) {
    S.answered = false; S.first = true;
    const tiles = shuffle(q.answer.map(w => ({ eg: w.eg, ar: w.ar, trap: null })).concat(q.traps.map(t => ({ eg: t.eg, ar: t.ar, trap: t }))));
    tiles.forEach((t, k) => t.k = k); S.pool = tiles; S.built = [];
    const fem = P().g === 'f' && q.answer.some(w => /^3āyiz$|^3ayzīn$/.test(w.eg));
    const opt = (q.optional || []).length ? `<div class="note">Le mot <b>${esc(q.optional.join(', '))}</b> est facultatif : la phrase est juste avec ou sans.</div>` : '';
    app.className = 'shell q'; app.innerHTML = topbar() + `<div class="body"><section class="card q"><div class="tag">${esc(q.theme)} · niveau ${q.level}</div>
        <div class="label">Dis en égyptien</div><div class="src">« ${esc(q.fr)} »</div>
        ${fem ? '<div class="note">Les phrases sont écrites pour un homme (3āyiz). Toi, tu diras <b>3ayza</b> (عايزة).</div>' : ''}
        <div class="label">Ta phrase</div><div class="line" id="line"></div><div class="tiles" id="tiles"></div>
        <div class="actions"><button class="btn ghost" id="clear">Effacer</button><button class="btn primary" id="check" disabled>Vérifier</button></div>
        </section></div><div id="fb"></div>`;
    S.optNote = opt;
    draw();
    document.getElementById('clear').onclick = () => { if (S.answered) return; S.built = []; draw(); };
    document.getElementById('check').onclick = () => check(q);
  }
  const tileHtml = (t, where) => `<button class="tile ${where}" data-k="${t.k}"><span class="eg">${esc(t.eg)}</span>${DB.arabic ? `<span class="ar-s" dir="rtl" lang="ar">${esc(t.ar)}</span>` : ''}</button>`;
  function draw() {
    const line = document.getElementById('line'), box = document.getElementById('tiles');
    line.innerHTML = S.built.length ? S.built.map(k => tileHtml(S.pool[k], 'in')).join('') : '<span class="hint">Touche les mots dans l\'ordre</span>';
    // les mots restent à leur place (on joue vite sans les chercher) : déjà pris = transparent + badge de position
    box.innerHTML = S.pool.map(t => { const i = S.built.indexOf(t.k); return i < 0 ? tileHtml(t, 'out') : tileHtml(t, 'out used').replace('</button>', `<b class="tpos">${i + 1}</b></button>`); }).join('');
    line.querySelectorAll('.tile').forEach(el => el.onclick = () => { if (S.answered) return; S.built = S.built.filter(k => k !== +el.dataset.k); draw(); });
    box.querySelectorAll('.tile').forEach(el => el.onclick = () => { if (S.answered) return; const k = +el.dataset.k; S.built = S.built.includes(k) ? S.built.filter(x => x !== k) : S.built.concat(k); draw(); });
    document.getElementById('check').disabled = !S.built.length || S.answered;
  }
  function accepted(q) {
    const base = [q.answer.map(w => w.eg)].concat(q.alternatives || []);
    const optional = q.optional || [];
    const out = [];
    for (const seq of base) {
      out.push(seq);
      if (optional.length) out.push(seq.filter(w => !optional.includes(w)));
    }
    return out;
  }
  function check(q) {
    const built = S.built.map(k => S.pool[k]), words = built.map(t => t.eg);
    const ok = accepted(q).some(a => a.length === words.length && a.every((w, i) => w === words[i]));
    const traps = built.filter(t => t.trap).map(t => t.trap);
    const missing = q.answer.filter(w => !words.includes(w.eg) && !(q.optional || []).includes(w.eg));
    const first = S.first; S.first = false;
    const g = answer(q.id, ok, first);
    if (!ok && first) S.mistakes.push({ kind: 2, id: q.id });
    let detail = '';
    if (!ok) {
      if (traps.length) detail += `<div class="label">Les mots pièges que tu as pris</div>` + traps.map(t => `<p><b>${esc(t.eg)}</b> : ${esc(t.why)}</p>`).join('');
      if (missing.length) detail += `<div class="label">Il te manque</div><p>${missing.map(w => `<b>${esc(w.eg)}</b> (${esc(w.gloss)})`).join(', ')}</p>`;
      if (!traps.length && !missing.length) detail += `<p>Tu as les bons mots, mais <b>l'ordre</b> n'est pas celui d'un Égyptien.</p>`;
    }
    const full = q.answer.map(w => w.ar).join(' ');
    const sentence = q.answer.map(w => w.eg).join(' ');
    const gloss = `<div class="gloss">${q.answer.map(w => `<div class="g"><span class="eg">${esc(w.eg)}</span>${DB.arabic ? `<span class="ar-s" dir="rtl" lang="ar">${esc(w.ar)}</span>` : ''}<span class="gl">${esc(w.gloss)}${(q.optional || []).includes(w.eg) && !/facultatif/.test(w.gloss) ? ' · facultatif' : ''}</span>${spk(w.ar, 'ar-EG')}</div>`).join('')}</div>`;
    const fb = feedback(`<div class="fb ${ok ? 'ok' : 'ko'}"><div class="verdict">${ok ? 'Juste !' : 'Pas encore.'} ${gainHtml(g)}</div>${detail}
        <div class="label">${ok ? 'Mot à mot' : 'La bonne phrase'}</div>${gloss}${pronLine(sentence)}${S.optNote || ''}
        <button class="btn ghost listen">🔊 Écouter la phrase</button></div>
      <div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p>${q.tip ? `<p class="tip">💡 ${esc(q.tip)}</p>` : ''}</div>`,
      `<div class="actions">${ok ? '' : '<button class="btn ghost" id="retry">Réessayer</button>'}<button class="btn primary" id="next">${nextLabel()}</button></div>`);
    S.answered = true; document.getElementById('check').disabled = true;
    document.querySelectorAll('#line .tile').forEach(el => { const t = S.pool[+el.dataset.k]; if (t.trap) el.classList.add('bad'); else if (ok) el.classList.add('good'); });
    bindSpeak(fb);
    fb.querySelector('.listen').onclick = () => speak(full, 'ar-EG');
    if (ok) speak(full, 'ar-EG', true);
    if (!ok) document.getElementById('retry').onclick = () => { S.answered = false; S.built = []; fb.innerHTML = ''; fb.classList.remove('open', 'full'); app.classList.remove('answered'); draw(); };
    nextBtn();
  }

  // ---------- Type 3 : dire un prix (choisir la bonne formulation) ----------
  function priceOptions(n) {
    const good = NUM.say(n), opts = [{ lat: good.lat, ok: true, why: 'C\'est la forme du Caire.' }];
    const fo = NUM.frenchOrder(n);
    if (fo) opts.push({ lat: fo.lat, why: 'La dizaine est placée avant l\'unité, à la française. En arabe, on dit l\'unité d\'abord : khamsa w 3ichrīn = 25.' });
    const mh = NUM.maghrebHundreds(n, P().lang);
    if (mh) opts.push({ lat: mh.lat, why: `« ${mh.mag} » est la forme maghrébine. Au Caire, les centaines forment un seul mot : ${NUM.HUND[Math.floor((n % 1000) / 100)][0]}.` });
    if (/itnén/.test(good.lat)) opts.push({ lat: good.lat.replace('itnén', NUM.MAG[P().lang].two), why: `${NUM.MAG[P().lang].two} est le 2 maghrébin. Au Caire, on dit itnén.` });
    const tries = [n + 10, n - 10, n + 100, n + 1, n - 1, n * 2, n + 5].filter(x => x > 0 && x !== n);
    for (const x of shuffle(tries)) { if (opts.length >= 4) break; const s = NUM.say(x); if (!opts.some(o => o.lat === s.lat)) opts.push({ lat: s.lat, why: `Ça, c'est ${x.toLocaleString('fr-FR')} livres, pas ${n.toLocaleString('fr-FR')}.` }); }
    return shuffle(opts.filter((o, i, a) => a.findIndex(z => z.lat === o.lat) === i).slice(0, 4));
  }
  function priceExplain(n) {
    const e = NUM.explain(n, P().lang), s = NUM.say(n);
    return `<div class="rule"><div class="label">Comment ça se construit</div><p><b>${n.toLocaleString('fr-FR')} £E</b> = ${esc(e.decompose)}</p>
      <p>${DB.arabic ? `<span class="ar-s" dir="rtl">${esc(s.ar)}</span>` : ''}</p>${e.tips.map(t => `<p>• ${esc(t)}</p>`).join('')}</div>`;
  }
  function renderSay(n) {
    S.answered = false;
    const opts = priceOptions(n);
    app.className = 'shell q'; app.innerHTML = topbar() + `<div class="body"><section class="card q"><div class="tag">Les prix · dire</div>
        <div class="label">Le vendeur te montre ce prix. Comment le dis-tu ?</div><div class="price">${n.toLocaleString('fr-FR')} <small>£E</small></div>
        <div class="opts g2">${opts.map((o, k) => `<div class="opt" role="button" tabindex="0" data-k="${k}"><span class="eg">${esc(o.lat)}</span></div>`).join('')}</div></section></div><div id="fb"></div>`;
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (S.answered) return; S.answered = true;
      const o = opts[+b.dataset.k], s = NUM.say(n);
      const g = answer('prix', o.ok, true); priceRun(o.ok);
      if (!o.ok) S.mistakes.push({ kind: 3, num: n });
      app.querySelectorAll('.opt').forEach((el, k) => { el.classList.add('done'); if (opts[k].ok) el.classList.add('good'); else if (k === +b.dataset.k) el.classList.add('bad'); });
      speakTokens(s.tokens, true);
      const fb = feedback(`<div class="fb ${o.ok ? 'ok' : 'ko'}"><div class="verdict">${o.ok ? 'Juste !' : 'Pas tout à fait.'} ${gainHtml(g)}</div><p>${esc(o.why)}</p>
          ${o.ok ? '' : `<div class="label">La bonne réponse</div><div class="eg strong">${esc(s.lat)}</div>`}
          <div class="ar-row"><button class="spk" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button></div></div>
        ${priceExplain(n)}`, `<button class="btn primary" id="next">${nextLabel()}</button>`);
      bindSpeak(fb); persist(); nextBtn();
    });
  }
  // ---------- Type 4 : comprendre un prix (écouter et taper le nombre) ----------
  function renderHear(n) {
    S.answered = false;
    const s = NUM.say(n);
    app.className = 'shell q'; app.innerHTML = topbar() + `<div class="body"><section class="card q"><div class="tag">Les prix · comprendre</div>
        <div class="label">Le vendeur annonce son prix. Combien ça fait ?</div>
        <div class="hearbox"><button class="spk big" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button>
          <div><div class="src lat">${esc(s.lat)}</div>${DB.arabic ? `<div class="ar" dir="rtl">${esc(s.ar)}</div>` : ''}</div></div>
        <input class="numin" id="num" type="text" placeholder="Le prix en chiffres" autocomplete="off">${padHtml(false)}
        <button class="btn primary" id="check">Vérifier</button></section></div><div id="fb"></div>`;
    setTimeout(() => speakTokens(s.tokens, true), 300);
    const inp = document.getElementById('num');
    const go = () => {
      if (S.answered) return;
      const v = parseInt(inp.value.replace(/\D/g, ''), 10);
      if (isNaN(v)) return toast('Tape un nombre.');
      S.answered = true;
      const ok = v === n;
      const g = answer('prix', ok, true); priceRun(ok);
      if (!ok) S.mistakes.push({ kind: 4, num: n });
      const fb = feedback(`<div class="fb ${ok ? 'ok' : 'ko'}"><div class="verdict">${ok ? 'Juste !' : 'Pas tout à fait.'} ${gainHtml(g)}</div>
          ${ok ? '' : `<p>Tu as tapé ${v.toLocaleString('fr-FR')}, le vendeur a dit <b>${n.toLocaleString('fr-FR')} £E</b>.</p>`}</div>
        ${priceExplain(n)}`, `<button class="btn primary" id="next">${nextLabel()}</button>`);
      inp.blur(); bindSpeak(fb); persist(); nextBtn();
    };
    bindPad(inp, go);
    document.getElementById('check').onclick = go;
  }
  function priceRun(ok) { S.priceRun = ok ? (S.priceRun || 0) + 1 : 0; if (S.priceRun >= 10) addBadge(P(), 'money'); }


  // ================= Mots, verbes, conjugaison (par cœur, avec chrono) =================
  const VOC = () => window.VOCAB || [], VERB = () => window.VERBES || [];
  const lk = () => (P() && P().lang) || 'dz';
  const cats = list => Array.from(new Set(list.map(w => w.cat)));
  // ================= Révisions espacées (boîtes de Leitner) =================
  // Boîte 0 : à revoir aujourd'hui · 1 : J+1 · 2 : J+3 · 3 : J+7 · 4 : J+14 · 5 : J+30.
  // Le QCM fait monter jusqu'à la boîte 2 au maximum ; seul « Écrire » juste fait passer au-delà : un mot est maîtrisé à partir de la boîte 3.
  const IV = [0, 1, 3, 7, 14, 30];
  const dayN = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
  function srsGet(id) {
    const p = P(); p.srs = p.srs || {};
    if (p.srs[id]) return p.srs[id];
    const r = p.progress[id];   // anciens mots déjà vus : ils entrent dans les révisions dès aujourd'hui
    return r ? { box: r.ok > r.ko ? 1 : 0, due: dayN() } : null;
  }
  function srsUpdate(id, mode, ok) {
    const p = P(); p.srs = p.srs || {};
    const c = Object.assign({ box: 0, due: dayN() }, srsGet(id));
    // pas encore à revoir : une bonne réponse ne fait pas monter (sinon on « maîtrise » un mot en un soir)
    if (ok && c.box > 0 && c.due > dayN()) { c.n = (c.n || 0) + 1; p.srs[id] = c; save(); if (S) { S.saved = S.saved || {}; S.saved[id] = c.box; } return; }
    if (ok) {
      if (mode === 'write') c.box = Math.min(c.box + 1, 5);
      else if (c.box < 2) c.box = c.box + 1;
      else return;   // QCM juste sur un mot déjà avancé : pas de crédit, c'est l'écriture qui compte
    } else c.box = 0;
    c.due = dayN() + IV[c.box]; c.n = (c.n || 0) + 1;
    p.srs[id] = c; save();
    if (S) { S.saved = S.saved || {}; S.saved[id] = c.box; }
  }
  // Une conjugaison juste prouve qu'on connaît le verbe : il compte comme « connu » (sans le faire monter plus haut)
  function verbCredit(cfg, ok) {
    if (!ok || !cfg.verb) return;
    const c = (P().srs || {})[cfg.verb];
    if (!c || c.box === 0) srsUpdate(cfg.verb, 'qcm', true);
  }
  // Ligne qui confirme l'enregistrement après chaque réponse
  function srsLine(id) {
    const c = (P().srs || {})[id]; if (!c) return '';
    const when = c.box === 0 ? 'revient plus tard aujourd\'hui' : c.box === 1 ? 'revient demain' : `revient dans ${IV[c.box]} jours`;
    return `<div class="saved">${c.box >= 3 ? '🏆 Maîtrisé' : c.box >= 1 ? '📅 Enregistré' : '🔁 À revoir'} · ${when}${c.box === 2 ? ' (à écrire pour le maîtriser)' : ''}</div>`;
  }
  const isMastered = id => {
    const c = srsGet(id); if (c) return c.box >= 3;
    if (/-(pres|past|fut)-/.test(id)) { const r = P().progress[id]; return !!(r && r.ok >= 2 && r.ok > r.ko); }
    return false;
  };
  function dueCards() {
    const t = dayN(), out = [];
    VOC().forEach(w => { const c = srsGet(w.id); if (c && c.due <= t) out.push({ t: 'voc', id: w.id, c }); });
    VERB().forEach(v => { const c = srsGet(v.id); if (c && c.due <= t) out.push({ t: 'verb', id: v.id, c }); });
    return out.sort((a, b) => a.c.due - b.c.due || a.c.box - b.c.box);
  }
  // Séance du jour : les cartes dues (QCM si boîte 0-1, écriture à partir de la boîte 2), mots et verbes mélangés, complétées par du neuf
  function reviewItems() {
    const due = dueCards().slice(0, 20);
    const items = due.map(d => d.t === 'voc' ? { kind: d.c.box >= 2 ? 8 : 5, id: d.id } : { kind: d.c.box >= 2 ? 9 : 6, id: d.id });
    if (items.length < 12) {
      const fresh = x => !srsGet(x.id);
      const nv = pick(VOC().filter(fresh), 12 - items.length).map(w => ({ kind: 5, id: w.id }));
      const nb = VOC().filter(w => isMastered(w.id) || (srsGet(w.id) && srsGet(w.id).box >= 1)).length >= 15 ? pick(VERB().filter(fresh), 3).map(v => ({ kind: 6, id: v.id })) : [];
      items.push(...nv, ...nb);
    }
    return shuffle(items);
  }
  function mastery(list, unit) {
    if (!list.length) return '';
    const m = list.filter(x => isMastered(x.id)).length, pct = Math.round(m / list.length * 100);
    return `<div class="meter"><span style="width:${pct}%"></span></div><div class="meta">${m} ${unit} maîtrisés sur ${list.length}</div>`;
  }
  const TENSES = { pres: 'présent', past: 'passé', fut: 'futur' };
  const PERS = {
    ana: { l: 'ana', fr: 'je' }, inta: { l: 'inta', fr: 'tu (homme)' }, inti: { l: 'inti', fr: 'tu (femme)' },
    huwa: { l: 'huw\u030Ca', fr: 'il' }, hiya: { l: 'hiy\u030Ca', fr: 'elle' }, i7na: { l: 'i7na', fr: 'nous' },
    intu: { l: 'intu', fr: 'vous' }, huma: { l: 'hum\u030Ca', fr: 'ils, elles' }
  };
  function genConj(n, tense, cat, dir) {
    const fr = dir === 'fr' && window.FR_CONJ;
    const core = VERB().filter(v => v.conj && (!cat || v.cat === cat) && (!fr || window.FR_CONJ[v.id])), out = [];
    if (!core.length) return out;
    for (let i = 0; i < n; i++) {
      const v = core[Math.floor(Math.random() * core.length)];
      const t = tense || ['pres', 'past', 'fut'][Math.floor(Math.random() * 3)];
      const ps = Object.keys(PERS); out.push(Object.assign({ kind: 7, id: v.id, tense: t, person: ps[Math.floor(Math.random() * ps.length)] }, fr ? { fr: true } : {}));
    }
    return out;
  }
  // Chronomètre
  let timer = null;
  function startTimer(sec, onEnd) {
    stopTimer();
    if (DB.chrono === false || !sec) return;
    const bar = document.getElementById('tbar'); if (!bar) return;
    const t0 = Date.now();
    timer = setInterval(() => {
      const left = Math.max(0, sec - (Date.now() - t0) / 1000);
      bar.style.width = (left / sec * 100) + '%';
      bar.className = left < sec * 0.3 ? 'low' : '';
      if (left <= 0) { stopTimer(); onEnd(); }
    }, 100);
    S.t0 = t0; S.tsec = sec;
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function speedBonus() {
    if (DB.chrono === false || !S.t0) return 0;
    const used = (Date.now() - S.t0) / 1000, left = Math.max(0, S.tsec - used);
    S.fast = used < 3 ? (S.fast || 0) + 1 : 0;
    if (S.fast >= 10) addBadge(P(), 'eclair');
    return Math.round(left / S.tsec * 5);
  }
  const wordBlock = (x, lang, big) => `<div class="${big ? 'src lat' : 'eg'}">${esc(x.l)}</div>${pronLine(lang === 'ar-EG' ? x.l : '')}${x.ar ? ar(x.ar, lang) : ''}`;
  // QCM rapide générique
  function quick(cfg) {
    S.answered = false;
    const opts = shuffle(cfg.options);
    app.className = 'shell q'; app.innerHTML = topbar() + `<div class="body"><section class="card q"><div class="tag">${esc(cfg.tag)}</div>
      ${DB.chrono !== false ? '<div class="timer"><span id="tbar"></span></div>' : ''}
      ${cfg.prompt}
      <div class="label">${esc(cfg.ask)}</div>
      <div class="opts g2">${opts.map((o, k) => `<div class="opt" role="button" tabindex="0" data-k="${k}">${o.html}</div>`).join('')}</div>
      <button class="btn ghost idk" id="idk">Je ne sais pas</button>${DB.legend ? `<p class="muted whint">${esc(LEGEND)}</p>` : ''}
      </section></div><div id="fb"></div>`;
    const done = (k, idk) => {
      if (S.answered) return; S.answered = true; stopTimer();
      const o = k == null ? null : opts[k], ok = !!(o && o.ok);
      if (cfg.srs) srsUpdate(cfg.srs, 'qcm', ok); verbCredit(cfg, ok);
      let g = answer(cfg.id, ok, true);
      if (!ok) S.mistakes.push(cfg.mistake);
      app.querySelectorAll('.opt').forEach((el, i) => { el.classList.add('done'); if (opts[i].ok) el.classList.add('good'); else if (i === k) el.classList.add('bad'); });
      if (cfg.say) cfg.say();
      const fb = feedback(`<div class="fb ${ok ? 'ok' : 'ko'}"><div class="verdict">${ok ? 'Juste !' : idk ? 'Pas de souci, voici la réponse.' : (k == null ? 'Temps écoulé !' : 'Pas tout à fait.')} ${gainHtml(g)}</div>${cfg.srs ? srsLine(cfg.srs) : ''}${cfg.feedback(ok, o)}</div>`,
        `<button class="btn primary" id="next">${nextLabel()}</button>`);
      bindSpeak(fb); persist(); nextBtn();
    };
    app.querySelectorAll('.opt').forEach(b => b.onclick = e => { if (e.target.closest('.spk')) return; done(+b.dataset.k); });
    document.getElementById('idk').onclick = () => done(null, true);
    startTimer(cfg.seconds, () => done(null));
  }
  function renderVocab(w) {
    const lang = lk(), src = w[lang] || w.dz;
    const same = VOC().filter(x => x.cat === w.cat && x.id !== w.id && x.eg.l !== w.eg.l);
    const pool = same.length >= 3 ? same : VOC().filter(x => x.id !== w.id && x.eg.l !== w.eg.l);
    const distract = shuffle(pool).filter((x, i, arr) => arr.findIndex(y => y.eg.l === x.eg.l) === i).slice(0, 3);
    quick({
      id: w.id, srs: w.id, tag: 'Vocabulaire · ' + w.cat, seconds: 15, mistake: { kind: 5, id: w.id },
      prompt: `<div class="label">En ${L().name}</div>${wordBlock(src, L().voice, true)}<div class="fr">« ${esc(w.fr)} »</div>`,
      ask: 'Et au Caire ?',
      options: [{ ok: true, html: wordBlock(w.eg, 'ar-EG') }].concat(distract.map(x => ({ ok: false, html: wordBlock(x.eg, 'ar-EG') }))),
      say: () => speak(w.eg.ar, 'ar-EG', true),
      feedback: (ok, o) => `${ok ? '' : `<div class="label">Le mot du Caire</div>`}<div class="eg strong">${esc(w.eg.l)}</div>${pronLine(w.eg.l)}${ar(w.eg.ar, 'ar-EG')}<p class="fr">« ${esc(w.fr)} »</p>${w.note ? `<p>${esc(w.note)}</p>` : ''}`
    });
  }
  const verbLine = (x, lang) => `<div class="eg">${esc(x.past)} · ${esc(x.pres)}</div>${pronLine(lang === 'ar-EG' ? x.past + ' · ' + x.pres : '')}${DB.arabic && x.pastAr ? `<div class="ar-row"><div class="ar" dir="rtl" lang="ar">${esc(x.pastAr)} · ${esc(x.presAr)}</div>${spk(x.pastAr, lang)}</div>` : ''}`;
  function fos7aBlock(v) { const f = v.fos7a; return f ? `<div class="rule"><div class="label">En fos7a</div><p><b>${esc(f.past)} · ${esc(f.pres)}</b> ${DB.arabic ? `<span class="ar-s" dir="rtl">${esc(f.pastAr)} · ${esc(f.presAr)}</span>` : ''}</p>${f.root ? `<p>Racine : <b>${esc(f.root)}</b></p>` : ''}</div>` : ''; }
  function renderVerb(v) {
    const lang = lk(), src = v[lang] || v.dz;
    const distract = shuffle(VERB().filter(x => x.id !== v.id && x.eg.past !== v.eg.past)).slice(0, 3);
    quick({
      id: v.id, srs: v.id, tag: 'Verbes · ' + (v.cat || ''), seconds: 20, mistake: { kind: 6, id: v.id },
      prompt: `<div class="label">En ${L().name} (passé · présent)</div><div class="src lat">${esc(src.past)} · ${esc(src.pres)}</div>${DB.arabic && src.pastAr ? `<div class="ar-row"><div class="ar" dir="rtl">${esc(src.pastAr)} · ${esc(src.presAr)}</div>${spk(src.pastAr, L().voice)}</div>` : ''}<div class="fr">« ${esc(v.fr)} »</div>`,
      ask: 'Le verbe au Caire ?',
      options: [{ ok: true, html: verbLine(v.eg, 'ar-EG') }].concat(distract.map(x => ({ ok: false, html: verbLine(x.eg, 'ar-EG') }))),
      say: () => speak(v.eg.pastAr, 'ar-EG', true),
      feedback: () => `<div class="eg strong">${esc(v.eg.past)} · ${esc(v.eg.pres)}</div>${pronLine(v.eg.past + ' · ' + v.eg.pres)}<p class="fr">« ${esc(v.fr)} » : il a … · il …</p>${v.note ? `<p>${esc(v.note)}</p>` : ''}${fos7aBlock(v)}`
    });
  }
  function conjTable(v, t, hi) {
    return `<table class="mtable conj">${Object.keys(PERS).map(p => { const f = v.conj[t][p]; return `<tr class="${p === hi ? 'hi' : ''}"><td><b>${esc(PERS[p].l)}</b><small> ${esc(PERS[p].fr)}</small></td><td>${esc(f.l)}${pronLine(f.l)}</td><td>${DB.arabic ? `<span class="ar-s" dir="rtl">${esc(f.ar)}</span>` : ''}${spk(f.ar, 'ar-EG')}</td></tr>`; }).join('')}</table>`;
  }
  // ================= Les chansons : écoute dans l'app, titre, mots clés, contexte, crédits =================
  const ytSrc = id => `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&modestbranding=1&playsinline=1&cc_load_policy=1&cc_lang_pref=fr&hl=fr`;
  // vidéo sous-titrée en priorité (paroles traduites à l'écran par YouTube), version originale au choix
  const ytFrame = (s, h) => `<div class="ytw" style="${h ? `height:${h}px` : ''}"><iframe src="${ytSrc(s.ytSub || s.yt)}" title="${esc(s.pop)}" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
  const songLv = s => { const v = (window.SONG_LV || {})[s.lvl]; return v ? `<span class="slvb">${v[0]} ${esc(v[1])}</span>` : ''; };
  // La page d'une chanson tient sur un écran : vidéo, titre, sens ; les détails s'ouvrent dans des fenêtres
  function songPage(s) {
    if (!s) return;
    infoPage(`<section class="card songp"><div class="songtop"><span class="label">🎵 ${s.approx ? esc(s.approx) : s.year} · ${esc(s.artist)}</span>${songLv(s)}</div>
      ${ytFrame(s)}
      <div class="qbig">« ${esc(s.pop)} »</div>
      <div class="songl"><span class="eg">${esc(s.l)}</span>${DB.arabic ? `<span class="ar" dir="rtl">${esc(s.ar)}</span>` : ''}${spk(s.ar, 'ar-EG')}</div>
      <p class="songfr">= ${esc(s.fr)}</p>
      ${s.ytSub ? `<div class="chips ytsw" data-chips="yt"><button class="on" data-v="sub">📝 Sous-titrée</button><button data-v="orig">🎧 Originale</button></div>` : ''}
      <div class="songbtns ${s.lines ? 'n3' : ''}">${s.lines ? '<button class="btn ghost" id="slines">🎤 Les phrases</button>' : ''}<button class="btn ghost" id="swords">📖 Les mots</button><button class="btn ghost" id="sstory">📜 L'histoire</button></div>
      <button class="btn primary" id="squiz">🎯 Quiz sur cette chanson</button>
      <p class="credits">${esc(s.credits)} · vidéo : YouTube · <a href="https://www.youtube.com/watch?v=${encodeURIComponent(s.yt)}" target="_blank" rel="noopener">ouvrir dans YouTube</a></p></section>`);
    document.getElementById('squiz').onclick = () => GO.song([s.id]);
    app.querySelectorAll('.ytsw button').forEach(b => b.onclick = () => { app.querySelectorAll('.ytsw button').forEach(x => x.classList.toggle('on', x === b)); const f = app.querySelector('.songp iframe'); if (f) f.src = ytSrc(b.dataset.v === 'sub' ? s.ytSub : s.yt); });
    const sl = document.getElementById('slines'); if (sl) sl.onclick = () => sheet(`<div class="sh-h">🎤 Les phrases de « ${esc(s.pop)} »</div><ol class="songl2">${s.lines.map(x => `<li><div class="eg">${esc(x[0])} ${spk(x[1], 'ar-EG')}</div>${DB.arabic ? `<div class="ar" dir="rtl">${esc(x[1])}</div>` : ''}<div class="fr">« ${esc(x[2])} »</div>${x[3] ? `<small>${esc(x[3])}</small>` : ''}</li>`).join('')}</ol><p class="credits">Paroles du domaine public (avant 1929).</p><button class="btn primary" id="sok">OK</button>`, o => { bindSpeak(o); o.querySelector('#sok').onclick = closeSheet; });
    document.getElementById('swords').onclick = () => sheet(`<div class="sh-h">📖 Les mots de « ${esc(s.pop)} »</div><ul class="songw">${s.words.map(w => `<li><b>${esc(w[0])}</b>${DB.arabic ? ` <span class="ar-s" dir="rtl">${esc(w[1])}</span>` : ''} ${spk(w[1], 'ar-EG')} : ${esc(w[2])}</li>`).join('')}</ul>
      ${s.refrain ? `<div class="label">Le refrain (1918, domaine public)</div><p class="eg">${esc(s.refrain)}</p><p class="muted">${esc(s.refrainFr)}</p>` : ''}<button class="btn primary" id="sok">OK</button>`, o => { bindSpeak(o); o.querySelector('#sok').onclick = closeSheet; });
    document.getElementById('sstory').onclick = () => sheet(`<div class="sh-h">📜 L'histoire</div><div class="lore">${esc(s.ctx)}</div><p class="credits">${esc(s.credits)}</p><button class="btn primary" id="sok">OK</button>`, o => { o.querySelector('#sok').onclick = closeSheet; });
  }
  function songItems(ids, one) {
    const S0 = (window.SONGS || []).filter(x => !ids || !ids.length || ids.includes(x.id)), out = [];
    S0.forEach(x => { out.push({ kind: 18, id: x.id, part: 't' }); x.words.forEach((w, i) => out.push({ kind: 18, id: x.id, part: 'w' + i })); (x.lines || []).forEach((l, i) => out.push({ kind: 18, id: x.id, part: 'L' + i })); });
    const L0 = shuffle(out.filter(i => i.part[0] === 'L')), t = shuffle(out.filter(i => i.part === 't')), w = shuffle(out.filter(i => i.part[0] === 'w'));
    // une chanson seule : tout ; sinon les phrases d'abord, puis les titres, puis des mots, 10 questions
    if (S0.length === 1) return L0.concat(t, w);
    return shuffle(L0.slice(0, 4).concat(t.slice(0, 4), w)).slice(0, 10);
  }
  const songHead = s => `<div class="songq"><small>🎵 ${s.approx ? esc(s.approx) : s.year} · ${esc(s.artist)}</small><button class="btn ghost ytbtn" type="button" onclick="this.outerHTML=this.dataset.f" data-f='${ytFrame(s, 150).replace(/'/g, '&#39;')}'>🎧 Écouter</button></div>`;
  const songWord = (s, part) => s.words[+String(part).slice(1)] || s.words[0];
  const glossOf = w => w[2].split(' (')[0];
  function renderSong(s, part) {
    const all = window.SONGS || [];
    if (part[0] === 'L') {
      const ln = s.lines[+part.slice(1)], others = shuffle(all.flatMap(x => (x.lines || []).map(y => y[2]).concat([x.fr])).filter(f => f !== ln[2])).slice(0, 3);
      return quick({ id: s.id + '-' + part, tag: 'Chansons · une phrase 🎤', seconds: 25, mistake: { kind: 18, id: s.id, part },
        prompt: `${songHead(s)}<div class="qfocus"><div class="qlab">Dans « ${esc(s.pop)} »</div><div class="qbig qline">${esc(ln[0])}</div></div>${DB.arabic ? `<div class="ar-row"><div class="ar" dir="rtl">${esc(ln[1])}</div>${spk(ln[1], 'ar-EG')}</div>` : ''}`,
        ask: 'Ça veut dire… ?',
        options: [{ ok: true, html: `<div class="eg">${esc(ln[2])}</div>` }].concat(others.map(f => ({ ok: false, html: `<div class="eg">${esc(f)}</div>` }))),
        say: () => speak(ln[1], 'ar-EG', true),
        feedback: () => `<div class="eg strong">${esc(ln[0])}</div>${ar(ln[1], 'ar-EG')}<div class="fr">« ${esc(ln[2])} »</div>${ln[3] ? `<p>${esc(ln[3])}</p>` : ''}<p class="credits">${esc(s.credits)}</p>` });
    }
    if (part === 't') {
      const others = shuffle(all.filter(x => x.id !== s.id)).slice(0, 3);
      return quick({ id: s.id, tag: 'Chansons · le titre ' + (((window.SONG_LV || {})[s.lvl] || [''])[0]), seconds: 20, mistake: { kind: 18, id: s.id, part },
        prompt: `${songHead(s)}<div class="qfocus"><div class="qbig">« ${esc(s.pop)} »</div><div class="qwho">${esc(s.l)}</div></div>${DB.arabic ? `<div class="ar-row"><div class="ar" dir="rtl">${esc(s.ar)}</div></div>` : ''}`,
        ask: 'Ça veut dire… ?',
        options: [{ ok: true, html: `<div class="eg">${esc(s.fr)}</div>` }].concat(others.map(x => ({ ok: false, html: `<div class="eg">${esc(x.fr)}</div>` }))),
        say: () => speak(s.ar, 'ar-EG', true),
        feedback: () => `<div class="eg strong">${esc(s.l)} = ${esc(s.fr)}</div>${ar(s.ar, 'ar-EG')}<div class="label">Les mots</div><ul class="songw">${s.words.map(w => `<li><b>${esc(w[0])}</b> : ${esc(w[2])}</li>`).join('')}</ul><p class="credits">${esc(s.credits)}</p>` });
    }
    const w = songWord(s, part), pool = shuffle(all.flatMap(x => x.words).filter(x => x[0] !== w[0] && glossOf(x) !== glossOf(w))).slice(0, 3);
    quick({ id: s.id + '-' + part, tag: 'Chansons · un mot', seconds: 20, mistake: { kind: 18, id: s.id, part },
      prompt: `${songHead(s)}<div class="qfocus"><div class="qlab">Dans « ${esc(s.pop)} »</div><div class="qbig">${esc(w[0])}</div></div>${DB.arabic ? `<div class="ar-row"><div class="ar" dir="rtl">${esc(w[1])}</div></div>` : ''}`,
      ask: 'Ça veut dire… ?',
      options: [{ ok: true, html: `<div class="eg">${esc(glossOf(w))}</div>` }].concat(pool.map(x => ({ ok: false, html: `<div class="eg">${esc(glossOf(x))}</div>` }))),
      say: () => speak(w[1], 'ar-EG', true),
      feedback: () => `<div class="eg strong">${esc(w[0])} = ${esc(glossOf(w))}</div>${ar(w[1], 'ar-EG')}<p>${esc(w[2])}</p><p class="credits">${esc(s.credits)}</p>` });
  }
  function renderSongW(s, part) {
    const all = window.SONGS || [];
    if (part[0] === 'L') {
      const ln = s.lines[+part.slice(1)], others = all.flatMap(x => (x.lines || []).map(y => y[0])).filter(y => y !== ln[0]);
      return write({ id: s.id + '-' + part, tag: 'Chansons · une phrase 🎤', mistake: { kind: 18, id: s.id, part },
        prompt: `${songHead(s)}<div class="qfocus"><div class="qlab">Dans « ${esc(s.pop)} »</div><div class="qbig qline">« ${esc(ln[2])} »</div></div>`,
        ask: 'Dis la phrase de la chanson',
        fields: [{ answer: ln[0], judge: t => judgeLong(t, [ln[0]], others), ph: 'ex. salma ya salāma' }],
        voice: { targets: [ln[1]] },
        say: () => speak(ln[1], 'ar-EG', true),
        feedback: () => `<div class="eg strong">${esc(ln[0])}</div>${ar(ln[1], 'ar-EG')}<div class="fr">« ${esc(ln[2])} »</div>${ln[3] ? `<p>${esc(ln[3])}</p>` : ''}` });
    }
    if (part === 't') {
      return write({ id: s.id, tag: 'Chansons · le titre ' + (((window.SONG_LV || {})[s.lvl] || [''])[0]), mistake: { kind: 18, id: s.id, part },
        prompt: `${songHead(s)}<div class="qfocus"><div class="qlab">Le titre en français</div><div class="qbig">« ${esc(s.fr)} »</div></div>`,
        ask: 'Écris le titre égyptien',
        fields: [{ answer: s.l, judge: t => judgeLong(t, [s.l, s.pop], all.filter(x => x.id !== s.id).map(x => x.l)), ph: 'ex. ' + all.find(x => x.id !== s.id).l }],
        voice: { targets: [s.ar] },
        say: () => speak(s.ar, 'ar-EG', true),
        feedback: () => `<div class="eg strong">${esc(s.l)}</div>${ar(s.ar, 'ar-EG')}<div class="fr">« ${esc(s.pop)} » = ${esc(s.fr)}</div><p class="credits">${esc(s.credits)}</p>` });
    }
    const w = songWord(s, part);
    write({ id: s.id + '-' + part, tag: 'Chansons · un mot', mistake: { kind: 18, id: s.id, part },
      prompt: `${songHead(s)}<div class="qfocus"><div class="qlab">Dans « ${esc(s.pop)} »</div><div class="qbig">${esc(glossOf(w))}</div></div>`,
      ask: 'Le mot égyptien ?',
      fields: [{ answer: w[0], ph: 'ex. ' + (all[0].words[0][0]) }],
      voice: { targets: [w[1]] },
      say: () => speak(w[1], 'ar-EG', true),
      feedback: () => `<div class="eg strong">${esc(w[0])}</div>${ar(w[1], 'ar-EG')}<p>${esc(w[2])}</p>` });
  }
  // La question de conjugaison : en grand ce qu'il faut dire, en petit le reste
  function conjPrompt(v, t, person, fr) {
    const who = person === 'inta' ? '👨 à un homme' : person === 'inti' ? '👩 à une femme' : person === 'huma' ? 'ils ou elles' : '';
    const info = `<div class="qinfo">${fr ? `Verbe <b>${esc(v.eg.past)} · ${esc(v.eg.pres)}</b>` : `« ${esc(v.fr.split(',')[0])} »`} · ${esc(TENSES[t])}</div>`;
    if (fr) {
      const txt = window.FR_CONJ[v.id][t][person].replace(/\{e\}/g, P().g === 'f' ? 'e' : '');
      return `<div class="qfocus"><div class="qlab">En français</div><div class="qbig">« ${esc(txt[0].toUpperCase() + txt.slice(1))} »</div>${who ? `<div class="qwho">${who}</div>` : ''}</div>${info}`;
    }
    return `<div class="qfocus"><div class="qlab">${esc(TENSES[t])}</div><div class="qbig"><span class="qpr">${esc(PERS[person].l)}</span> + ${esc(t === 'past' ? v.eg.past : v.eg.pres)} ?</div><div class="qwho">${esc(PERS[person].fr)}</div></div>${info}`;
  }
  const conjAnswer = (v, t, person, fr) => { const f = v.conj[t][person];
    return `${fr ? `<div class="qrecall">« ${esc(window.FR_CONJ[v.id][t][person].replace(/\{e\}/g, P().g === 'f' ? 'e' : ''))} » au Caire</div>` : ''}<div class="eg strong">${esc(PERS[person].l)} ${esc(f.l)}</div>${ar(f.ar, 'ar-EG')}<div class="label">Tout le ${esc(TENSES[t])}</div>${conjTable(v, t, person)}`; };
  function renderConj(v, t, person, fr) {
    const f = v.conj[t][person];
    const others = shuffle(Object.keys(PERS).filter(p => p !== person && v.conj[t][p].l !== f.l)).slice(0, 3).map(p => v.conj[t][p]);
    quick({
      id: `${v.id}-${t}-${person}`, verb: v.id, tag: (fr ? 'Français → Caire · ' : 'Conjugaison · ') + TENSES[t], seconds: 20, mistake: Object.assign({ kind: 7, id: v.id, tense: t, person }, fr ? { fr: true } : {}),
      prompt: conjPrompt(v, t, person, fr),
      ask: fr ? 'Comment on dit ça au Caire ?' : 'Quelle forme ?',
      options: [{ ok: true, html: `<div class="eg">${esc(f.l)}</div>${pronLine(f.l)}` }].concat(others.map(x => ({ ok: false, html: `<div class="eg">${esc(x.l)}</div>${pronLine(x.l)}` }))),
      say: () => speak(f.ar, 'ar-EG', true),
      feedback: () => conjAnswer(v, t, person, fr)
    });
  }
  function conjTables() {
    const core = VERB().filter(v => v.conj);
    infoPage(`<section class="card"><h2>Les tableaux de conjugaison</h2><p class="muted">Présent avec bi-, passé, et futur avec 7a-. Touche un verbe pour l'ouvrir.</p></section>` +
      core.map(v => `<details class="card verbcard"><summary><b>${esc(v.eg.past)} · ${esc(v.eg.pres)}</b> <span class="muted">${esc(v.fr)}</span></summary>
        ${['pres', 'past', 'fut'].map(t => `<div class="label">${esc(TENSES[t])}</div>${conjTable(v, t)}`).join('')}${v.note ? `<p>${esc(v.note)}</p>` : ''}</details>`).join(''));
  }

  // ================= Écrire (phonétique libre, orthographe souple) =================
  // On compare des squelettes : sans accents ni chadda, ' et 3 facultatifs, q = ' (Caire), ch = sh, j = g, e = i, o = u, lettres doublées simplifiées
  function skel(t) {
    let x = String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    x = x.replace(/[’ʿʾ`´]/g, "'").replace(/[^a-z0-9' ]/g, ' ');
    x = x.replace(/\b(bi|b|ma|il|el|al)\s+(?=[a-z])/g, '$1').replace(/\s+/g, '');
    x = x.replace(/sh/g, 'c').replace(/ch/g, 'c').replace(/dj/g, 'j').replace(/kh/g, 'x').replace(/gh/g, 'r').replace(/th/g, 't').replace(/dh/g, 'd').replace(/ou/g, 'u')
      .replace(/q/g, '').replace(/[3'29]/g, '').replace(/7/g, 'h').replace(/5/g, 'x').replace(/e/g, 'i').replace(/o/g, 'u').replace(/w/g, 'u').replace(/y/g, 'i');
    return x.replace(/(.)\1+/g, '$1');
  }
  // Distance pondérée : une voyelle (a, i, u) compte pour 0,5, une consonne pour 1
  const isV = c => c === 'a' || c === 'i' || c === 'u';
  function lev(a, b) {
    const m = a.length, n = b.length, del = c => isV(c) ? 0.5 : 1;
    let prev = [0]; for (let j = 1; j <= n; j++) prev[j] = prev[j - 1] + del(b[j - 1]);
    for (let i = 1; i <= m; i++) {
      const cur = [prev[0] + del(a[i - 1])];
      for (let j = 1; j <= n; j++) {
        const x = a[i - 1], y = b[j - 1], sub = x === y ? 0 : isV(x) && isV(y) ? 0.5 : 1;
        cur[j] = Math.min(prev[j] + del(x), cur[j - 1] + del(y), prev[j - 1] + sub);
      }
      prev = cur;
    }
    return prev[n];
  }
  // Tous les mots connus : si ce que tu tapes est exactement un AUTRE mot, ce n'est pas « à peu près juste »
  let RIVALS = null;
  const rivals = () => RIVALS || (RIVALS = new Set([].concat(VOC().map(w => w.eg.l), VERB().map(v => v.eg.past), VERB().map(v => v.eg.pres)).flatMap(t => String(t).split(/\s*(?:\/|,| ou )\s*/)).map(skel)));
  // Squelette strict (conjugaison) : garde le 3 et le y, qui distinguent les personnes (michīt / michyit, rigi3t / rig3it)
  function skelS(t) {
    let x = String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, '');
    x = x.replace(/sh/g, 'c').replace(/ch/g, 'c').replace(/dj/g, 'j').replace(/kh/g, 'x').replace(/gh/g, 'r').replace(/ou/g, 'u').replace(/q/g, '').replace(/7/g, 'h').replace(/o/g, 'u');   // le e (é) reste distinct du i : qarét (je) ≠ qarit (elle), fén ≠ fīn
    return x.replace(/(.)\1+/g, '$1');
  }
  // 'exact' (même squelette), 'close' (une voyelle ou une lettre d'écart selon la longueur), sinon false
  function judge(typed, target) {
    const variants = String(target).split(/\s*(?:\/|,| ou )\s*/).filter(Boolean);
    const a = skel(typed); if (!a) return false;
    const vs = variants.map(skel);
    if (vs.includes(a)) return 'exact';
    if (rivals().has(a)) return false;
    return vs.some(b => lev(a, b) <= (b.length <= 5 ? 0.5 : b.length <= 9 ? 1 : 2)) ? 'close' : false;
  }
  const verdictOf = r => r === 'exact' ? '<span class="wok">✓ juste</span>' : r === 'close' ? '<span class="wok">≈ c\'est bon, à une lettre près</span>' : '<span class="wko">✗</span>';
  // ================= Répondre à l'oral (reconnaissance vocale du téléphone, arabe égyptien) =================
  // Conception : Fable. Moteur gratuit du navigateur (Google sur Android, Siri sur iPhone), réseau nécessaire.
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const voiceOn = () => !!SR && DB.voice !== false && (DB.voice === true || !IOS) && !DB.voiceOff && !(S && S.noVoice);
  function listen({ onInterim, onFinal, onFail, onStart }) {
    if (!SR) return onFail('unsupported');
    if (navigator.onLine === false) return onFail('offline');
    let r; try { r = new SR(); } catch (e) { return onFail('unsupported'); }
    r.lang = 'ar-EG'; r.continuous = false; r.interimResults = true; r.maxAlternatives = 5;
    let done = false, iosT = null; const t = {};
    const finish = (fn, x) => { if (done) return; done = true; clearTimeout(wd); clearTimeout(iosT); try { r.abort(); } catch (e) {} fn(x, t); };
    const wd = setTimeout(() => finish(onFail, 'no-speech'), 9000);
    r.onaudiostart = () => { t.start = Date.now(); onStart && onStart(); };
    r.onspeechend = () => { t.end = Date.now(); };
    r.onresult = e => {
      const res = e.results[e.results.length - 1], alts = [...res].map(a => a.transcript.trim()).filter(Boolean);
      t.last = Date.now();
      if (res.isFinal) return finish(onFinal, alts);
      onInterim && onInterim(alts, t);
      if (IOS) { clearTimeout(iosT); iosT = setTimeout(() => finish(onFinal, alts), 1200); }   // iOS ne finalise pas toujours
    };
    r.onerror = e => finish(onFail, e.error || 'error');
    r.onend = () => finish(onFail, 'no-speech');
    try { r.start(); } catch (e) { finish(onFail, 'aborted'); }
    return { stop: () => finish(onFail, 'aborted') };
  }
  // ---- Comparaison en écriture arabe : squelette consonantique, lettres faibles et paires proches à demi-coût
  const AR_DIAC = /[ً-ٰٟۖ-ۭـ]/g;
  function arNorm(s) {
    return String(s || '').normalize('NFKC').replace(AR_DIAC, '')
      .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 0x6F0)
      .replace(/[أإآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, 'ا')
      .replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[گچڨ]/g, 'ج').replace(/ڤ/g, 'ف')
      .replace(/[^ء-ي0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  const arSkel = s => arNorm(s).replace(/ /g, '').replace(/(.)\1+/g, '$1');
  const WEAK = 'اوي';
  // Pas des fautes au Caire : ث se dit t ou s, ذ d ou z, ظ ḍ ou z, ق coup de glotte (souvent transcrit ا)
  const FREE = ['ثت', 'ثس', 'ذد', 'ذز', 'ظض', 'ظز', 'قا'];
  // Fautes de prononciation typiques (servent aux explications)
  const NEAR = ['هح', 'سص', 'دض', 'تط', 'كق', 'خح', 'خه', 'غر', 'اع', 'هع'];
  const inPairs = (L, x, y) => L.some(p => (p[0] === x && p[1] === y) || (p[0] === y && p[1] === x));
  const nearPair = (x, y) => inPairs(NEAR, x, y);
  // Coûts : 0 identique ou équivalent ; 0,5 « léger » (alif de longueur, ق avalé) ; 1 vraie faute (autre consonne, ī ↔ ū)
  const arSub = (x, y) => x === y || inPairs(FREE, x, y) ? 0 : WEAK.includes(x) && WEAK.includes(y) ? (x === 'ا' || y === 'ا' ? 0.5 : 1) : 1;
  const arDel = c => WEAK.includes(c) ? 0.5 : 1;
  // Alignement attendu (A) / entendu (B) : distance, nombre de vraies fautes, poids des écarts légers, opérations
  function arAlign(A, B) {
    const m = A.length, n = B.length, D = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    // ق + ā prononcé en coup de glotte s'écrit souvent آ : le ق « disparaît » sans faute
    const dA = i => A[i - 1] === 'ق' && (A[i] === 'ا' || A[i - 2] === 'ا') ? 0 : arDel(A[i - 1]);
    for (let i = 1; i <= m; i++) D[i][0] = D[i - 1][0] + dA(i);
    for (let j = 1; j <= n; j++) D[0][j] = D[0][j - 1] + arDel(B[j - 1]);
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) D[i][j] = Math.min(D[i - 1][j] + dA(i), D[i][j - 1] + arDel(B[j - 1]), D[i - 1][j - 1] + arSub(A[i - 1], B[j - 1]));
    const ops = []; let i = m, j = n, hard = 0, soft = 0;
    while (i > 0 || j > 0) {
      let o;
      if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + arSub(A[i - 1], B[j - 1])) { o = { t: arSub(A[i - 1], B[j - 1]) ? 's' : '=', a: A[i - 1], b: B[j - 1], c: arSub(A[i - 1], B[j - 1]) }; i--; j--; }
      else if (i > 0 && D[i][j] === D[i - 1][j] + dA(i)) { o = dA(i) ? { t: 'd', a: A[i - 1], c: dA(i) } : { t: '=', a: A[i - 1], b: '', c: 0 }; i--; }
      else { o = { t: 'i', b: B[j - 1], c: arDel(B[j - 1]) }; j--; }
      if (o.c === 1) hard++; else soft += o.c;
      ops.unshift(o);
    }
    return { d: D[m][n], hard, soft, ops };
  }
  const arLev = (a, b) => arAlign(a, b).d;
  // Variantes acceptées : avec ou sans l'article, alif initial facultatif devant ت, futur ح ou ه
  function arVariants(s) {
    const n = arNorm(s), out = new Set([n]);
    out.add(n.split(' ').map(w => w.replace(/^ال(?=..)/, '')).join(' '));
    out.add(n.split(' ').map(w => w.replace(/^ا(?=ت|ست)/, '')).join(' '));
    out.add(n.split(' ').map(w => futAr().has(w) ? w.replace(/^ح/, 'ه') : w).join(' '));
    out.add(n.replace(/عايز/g, 'عاوز'));
    return [...out].map(x => x.replace(/ /g, '').replace(/(.)\1+/g, '$1'));
  }
  let RIV_AR = null, FUT_AR = null;
  const futAr = () => FUT_AR || (FUT_AR = new Set(VERB().flatMap(v => v.conj && v.conj.fut ? Object.values(v.conj.fut).map(f => arNorm(f.ar)) : [])));
  const rivalsAr = () => RIV_AR || (RIV_AR = new Set([].concat(VOC().map(w => w.eg.ar), VERB().map(v => v.eg.pastAr), VERB().map(v => v.eg.presAr)).filter(Boolean).map(arSkel)));
  const priceOf = t => { const m = arNorm(t).match(/\d+(?:[.,]\d+)?/g); return m && m.length === 1 ? parseFloat(m[0].replace(',', '.')) : null; };
  // Juge : { r: 'exact' | 'close' | false, why }
  function voiceJudge(alts, V) {
    if (!alts || !alts.length) return { r: false };
    if (V.price != null) for (const a of alts.slice(0, 3)) { const p = priceOf(a); if (p != null) return { r: p === V.price ? 'exact' : false, why: p === V.price ? '' : 'nombre' }; }
    const T = V.targets.flatMap(t => arVariants(V.price != null ? String(t).replace(/جنيه|جنيهات|قرش/g, '') : t));
    const strong = T[0].replace(/[اوي]/g, '').length;
    const others = (V.others || []).map(arSkel), traps = (V.traps || []).map(arSkel).filter(t => t && !T.some(x => x.includes(t)));   // un piège qui s'écrit comme la bonne réponse ne s'entend pas
    let best = null;
    const keep = x => { if (!best || x.d < best.d || (x.d === best.d && x.i < best.i)) best = x; };
    alts.slice(0, 3).forEach((a, i) => {
      if (/[a-z]/i.test(a) && V.latin) { const r = judge(a, V.latin); if (r) keep(r === 'exact' ? { d: 0, hard: 0, soft: 0, ops: [], i } : { d: 0.5, hard: 0, soft: 0.5, ops: [], i }); return; }
      const s = arSkel(V.price != null ? a.replace(/جنيه|جنيهات|قرش/g, '') : a);
      for (const t of T) keep(Object.assign(arAlign(t, s), { i }));
    });
    if (!best) return { r: false };
    // Rejets prioritaires : une autre personne, un mot piège, un autre mot connu, prononcés distinctement
    for (let i = 0; i < Math.min(2, alts.length); i++) {
      const s = arSkel(alts[i]);
      if (best.d === 0 && best.i <= i) break;
      if (others.includes(s)) return { r: false, why: 'personne' };
      if (traps.some(t => t && s.includes(t))) return { r: false, why: 'piège' };
      if (V.src && arSkel(V.src) === s) return { r: false, why: 'maghreb' };
      if (!V.price && rivalsAr().has(s) && !T.includes(s)) return { r: false, why: 'autre mot' };
    }
    // Juste : rien à redire (une phrase longue tolère un alif de longueur)
    if (best.d === 0 || (!V.strict && strong >= 9 && best.hard === 0 && best.soft <= 0.5)) return { r: 'exact' };
    if (best.i > 1) return { r: false };
    // Presque : seulement des écarts légers (longueur de voyelle, ق avalé), jamais une consonne fausse ;
    // exception : une phrase longue tolère UNE lettre mal transcrite, sauf si c'est une faute de prononciation typique
    let close = best.hard === 0 && best.soft <= (V.strict || strong <= 4 ? 0.5 : strong <= 8 ? 1 : 1.5);
    if (!close && !V.strict && strong >= 14 && best.hard === 1 && best.soft <= 1)
      close = !best.ops.some(o => o.c === 1 && ((o.t === 's' && (nearPair(o.a, o.b) || WEAK.includes(o.a))) || (o.t === 'd' && 'عحخغقصضطظ'.includes(o.a))));
    if (!close) return { r: false };
    const dOther = Math.min(Infinity, ...alts.slice(0, 2).flatMap(a => others.map(o => arLev(o, arSkel(a)))));
    return dOther > best.d ? { r: 'close' } : { r: false, why: 'personne' };
  }
  // ---- Ce qui a cloché à l'oral : alignement lettre par lettre entre l'attendu et l'entendu
  const arDiff = (target, heard) => arAlign(arNorm(target).replace(/ /g, ''), arNorm(heard).replace(/ /g, '')).ops;
  const VOW = { 'ا': 'ā', 'و': 'ū', 'ي': 'ī' };
  const latOf = c => VOW[c] || AR2L[c] || c;
  function diffHtml(target, heard, latin) {
    const ops = arDiff(target, heard);
    if (!ops.some(o => o.t !== '=')) return '';
    const top = ops.map(o => o.t === '=' ? esc(o.a) : o.t === 's' ? `<mark class="dsub">${esc(o.a)}</mark>` : o.t === 'd' ? `<mark class="dmiss">${esc(o.a)}</mark>` : '').join('');
    const lp = c => VOW[c] || (typeof AR2P !== 'undefined' && AR2P[c]) || AR2L[c] || c;
    const topL = ops.map(o => o.t === '=' ? esc(lp(o.a)) : o.t === 's' ? `<mark class="dsub">${esc(lp(o.a))}</mark>` : o.t === 'd' ? `<mark class="dmiss">${esc(lp(o.a))}</mark>` : '').join('');
    const botL = ops.map(o => o.t === '=' ? esc(o.b ? lp(o.b) : '') : o.t === 's' ? `<mark class="dsub">${esc(lp(o.b))}</mark>` : o.t === 'i' ? `<mark class="dextra">${esc(lp(o.b))}</mark>` : '').join('');
    const bot = ops.map(o => o.t === '=' ? esc(o.b) : o.t === 's' ? `<mark class="dsub">${esc(o.b)}</mark>` : o.t === 'i' ? `<mark class="dextra">${esc(o.b)}</mark>` : '').join('');
    const why = [], hardN = ops.filter(o => o.c === 1).length, lenA = ops.filter(o => o.t !== 'i').length;
    let ai = -1;
    for (const o of ops) {
      if (o.t !== 'i') ai++;
      if (o.t === '=') continue;
      if (hardN > Math.max(2, lenA / 2)) { why.push('Ce n\'est pas le même mot : écoute 🔊 et répète-le.'); break; }
      let w;
      if (o.a === 'ا' && ai === 0) w = 'Le début du mot ne s\'est pas entendu : attaque bien la première syllabe.';
      else if (o.t === 's' && WEAK.includes(o.a) && WEAK.includes(o.b)) w = `Voyelle longue : il fallait « ${latOf(o.a)} », j'ai entendu « ${latOf(o.b)} ».`;
      else if (o.a === 'ع' || (o.t === 'i' && o.b === 'ع')) w = o.a === 'ع' ? `Le ع ne s'entend pas : serre le fond de la gorge.` : `Un ع en trop : ce mot n'en a pas.`;
      else if (o.a === 'ق' && o.t === 'd') w = `Le ق est avalé : au Caire, marque-le d'un petit coup de glotte.`;
      else if (o.a === 'ق') w = `Le ق : au Caire, c'est un coup de glotte bref, pas un « k »${o.b && o.b !== 'ك' ? ` (j'ai entendu ${o.b})` : ''}.`;
      else if (o.a === 'ح' && o.b === 'ه') w = `Le ح doit être plus fort et plus soufflé que le ه.`;
      else if (o.a === 'ح' && o.b === 'خ') w = `Le ح est un souffle sans frottement : là, ça a raclé comme un خ.`;
      else if (o.a === 'خ' && (o.b === 'ه' || o.b === 'ح')) w = `Le خ se racle au fond de la gorge, comme la jota espagnole.`;
      else if (o.a === 'غ' && o.b === 'ر') w = `Le غ, c'est le « r » grasseyé français ; là, j'ai entendu un ر roulé.`;
      else if (o.a === 'ر' && o.b === 'غ') w = `Le ر est roulé du bout de la langue ; là, j'ai entendu un « r » français (غ).`;
      else if (o.a === 'ج') w = `Au Caire, le ج se dit « g » dur : ${o.t === 's' ? `j'ai entendu ${o.b}` : 'il ne s\'est pas entendu'}.`;
      else if (o.t === 's' && nearPair(o.a, o.b)) w = `${o.a} attendu, ${o.b} entendu : ${'صضطظ'.includes(o.a) ? 'c\'est une lettre emphatique, la langue plus en arrière et la bouche plus ronde' : 'lettres proches, articule plus nettement'}.`;
      else if (o.t === 's') w = `${o.a} attendu, j'ai entendu ${o.b}.`;
      else if (o.t === 'd') w = WEAK.includes(o.a) ? `La voyelle longue « ${latOf(o.a)} » ne s'est pas entendue : allonge-la.` : `Il manque le son ${o.a}.`;
      else w = WEAK.includes(o.b) ? `Une voyelle longue « ${latOf(o.b)} » en trop : garde la voyelle brève.` : `Un son ${o.b} en trop.`;
      if (!why.includes(w)) why.push(w);
      if (why.length >= 3) break;
    }
    const box = (lab, ar, la) => `<div><small>${lab}</small>${DB.arabic !== false ? `<b dir="rtl">${ar}</b>` : ''}${DB.arabic === false || DB.display !== 'lec' ? `<span class="dlat">${la}</span>` : ''}</div>`;
    return `<div class="dif">${box('Attendu', top, latin ? esc(latin) : topL)}${box('Entendu', bot, botL)}</div><ul class="difw">${why.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  }
  const WHY = { personne: 'c\'est la forme d\'une autre personne', piège: 'c\'est le mot piège maghrébin', maghreb: 'c\'est le mot de chez toi, pas celui du Caire', 'autre mot': 'c\'est un autre mot', nombre: 'ce n\'est pas le bon nombre' };
  let REC = null;   // l'enregistrement en cours, coupé dès qu'on quitte la question (sinon le micro reste pris)
  const stopRec = () => { if (REC) { try { REC.cancel(); } catch (e) {} REC = null; } };
  const bindQuit = () => { const q = document.getElementById('quit'); if (q) q.onclick = () => { stopRec(); stopTimer(); persist(); home(); }; };
  // Enregistrement continu : le moteur peut s'arrêter pendant une pause, on le relance aussitôt et on garde ce qui a déjà été dit.
  // C'est l'utilisateur qui envoie (bouton « Envoyer »), jamais le silence.
  // Enregistrement : démarre seul, s'arrête seulement quand on envoie.
  // Android : la reconnaissance « continue » écrase la phrase en cours après une pause ; on y enregistre donc
  // une phrase à la fois et on relance aussitôt, en gardant tout ce qui a déjà été entendu.
  const ANDROID = /Android/i.test(navigator.userAgent);
  // Journal des erreurs du micro (pour comprendre ce qui se passe sur le vrai téléphone ; visible dans « Copier mes stats »)
  function logVoiceErr(err) { try { DB.vErr = (DB.vErr || []).slice(-29); DB.vErr.push({ e: err, d: Date.now() }); save(); } catch (e) {} }
  function record({ onUpdate, onFail, onStart }) {
    if (!SR) { onFail('unsupported'); return null; }
    const finals = [], t = {}; let segs = [], r = null, stopped = false, idleSince = Date.now(), gen = 0, fails = 0, lastErr = '';
    const segText = () => segs.filter(x => x && x.length).map(x => x[0]);
    const text = () => finals.map(f => f[0]).concat(segText()).join(' ').replace(/\s+/g, ' ').trim();
    const commit = () => { segs.forEach(x => { if (x && x.length && x[0]) finals.push(x); }); segs = []; };
    const alts = () => { commit(); if (!finals.length) return [];
      const prefix = finals.slice(0, -1).map(f => f[0]).join(' ');
      return finals[finals.length - 1].map(a => (prefix + ' ' + a).trim()).filter(Boolean); };
    const startOne = () => {
      if (stopped) return;
      const my = ++gen;
      try { r = new SR(); } catch (e) { onFail('unsupported'); return; }
      r.lang = 'ar-EG'; r.continuous = !ANDROID; r.interimResults = true; r.maxAlternatives = 5;
      r.onaudiostart = () => { if (!t.start) { t.start = Date.now(); onStart && onStart(); } };
      r.onresult = e => {
        if (my !== gen) return;
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i], a = [...res].map(x => x.transcript.trim()).filter(Boolean);
          if (!a.length) continue;
          const prev = segs[i];
          // même case réutilisée pour une nouvelle phrase (texte qui ne prolonge pas l'ancien) : on garde l'ancien
          if (prev && prev[0] && !res.isFinal && !a[0].startsWith(prev[0].split(' ')[0]) && a[0].length < prev[0].length) { finals.push(prev); }
          segs[i] = a;
        }
        t.last = Date.now(); idleSince = Date.now(); fails = 0; onUpdate(text());
      };
      // Erreurs : seul un vrai refus du micro arrête tout ; réseau, micro occupé, service indisponible = on réessaie
      r.onerror = e => {
        if (my !== gen || stopped) return;
        const err = e.error || 'error'; logVoiceErr(err);
        if (err === 'not-allowed' || err === 'language-not-supported') { stopped = true; onFail(err); return; }
        if (/network|audio-capture|service-not-allowed|bad-grammar/.test(err)) { lastErr = err; fails++; }
      };
      r.onend = () => {
        if (my !== gen) return;
        commit(); onUpdate(text());
        if (stopped) return;
        if (fails >= 4) { stopped = true; onFail(lastErr || 'network'); return; }   // 4 échecs d'affilée sans rien entendre
        // relance tant qu'on n'a pas envoyé (pause de réflexion comprise), jusqu'à 90 s de silence ; plus lente après une erreur
        if (Date.now() - idleSince < 90000) setTimeout(startOne, fails ? 500 * fails : (ANDROID ? 300 : 150));
        else { stopped = true; onUpdate(text(), 'idle'); }
      };
      try { r.start(); } catch (e) { if (!stopped) { fails++; setTimeout(startOne, 400 + 300 * fails); } }
    };
    startOne();
    return REC = {
      send: () => { stopped = true; gen++; try { r && r.abort(); } catch (e) {} return { alts: alts(), t }; },
      reset: () => { finals.length = 0; segs = []; onUpdate(''); },
      cancel: () => { stopped = true; gen++; try { r && r.abort(); } catch (e) {} },
      text
    };
  }
  // Lecture approximative en lettres latines de ce que le téléphone a écrit (pour qui ne lit pas l'arabe)
  const AR2P = Object.assign({}, AR2L_BASE(), { 'ج': 'g', 'ة': 'a', 'ث': 't', 'ذ': 'd', 'ظ': 'z', 'ق': "'" });
  function AR2L_BASE() { return { 'ء': "'", 'أ': "'", 'إ': 'i', 'آ': "'ā", 'ؤ': "'", 'ئ': "'", 'ب': 'b', 'ت': 't', 'ح': '7', 'خ': 'kh', 'د': 'd', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'ch', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ع': '3', 'غ': 'gh', 'ف': 'f', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'ى': 'a' }; }
  function arToLat(s) {
    return String(s || '').replace(/[ً-ٰٟـ]/g, '').split(/\s+/).filter(Boolean).map(w => {
      if (/^\d/.test(w)) return w;
      w = w.replace(/^ال/, 'il-');
      let out = '';
      [...w].forEach((c, i, A) => {
        const prev = A[i - 1], next = A[i + 1], start = i === 0 || prev === '-';
        if (c === 'ا') out += start ? 'a' : 'ā';
        else if (c === 'و') out += start || next === 'ا' || next === 'ي' || !next ? (start ? 'w' : !next ? 'ū' : 'w') : 'ū';
        else if (c === 'ي') out += start || next === 'ا' || next === 'و' ? 'y' : 'ī';
        else out += AR2P[c] != null ? AR2P[c] : c;
      });
      return out;
    }).join(' ');
  }
  // Ce que j'ai entendu, selon « Ce que je vois » : arabe, phonétique approximative, ou les deux
  const showAr = () => DB.arabic !== false;
  const showLat = () => DB.arabic === false || DB.display !== 'lec';
  const heardHtml = txt => /[a-z]/i.test(txt) ? `<b>${esc(txt)}</b>` : `${showAr() ? `<b dir="rtl">${esc(txt)}</b>` : ''}${showLat() ? `<span class="hlat">≈ ${esc(arToLat(txt))}</span>` : ''}`;
  function voice(cfg) {
    S.answered = false; S.vTry = 0; S.micRetry = false;
    const V = cfg.voice;
    app.className = 'shell q'; app.innerHTML = topbar() + `<div class="body"><section class="card q"><div class="tag">🎙️ ${esc(cfg.tag.replace(/^Écrire/, 'Dire'))}</div>${cfg.prompt}
      <div class="label">${esc(V.ask || cfg.ask.replace(/^Écris/, 'Dis'))}</div>
      <div class="micw"><button class="mic" id="mic" aria-label="Enregistrer">🎙️</button></div>
      <div class="heard" id="heard">${IOS ? 'Touche le micro, parle, puis envoie.' : 'Parle, prends ton temps, puis envoie.'}</div>
      <div class="actions vact"><button class="btn ghost" id="redo" title="Effacer et recommencer">↻</button><button class="btn primary" id="send" disabled>Envoyer ✓</button></div>
      <div class="actions"><button class="btn ghost" id="wskip">Je ne sais pas</button><button class="btn ghost" id="kbd">⌨️ Clavier</button></div>
      </section></div><div id="fb"></div>`;
    bindQuit(); bindSpeak(app);
    const mic = document.getElementById('mic'), heard = document.getElementById('heard'), send = document.getElementById('send');
    let rec = null, said = '', carry = '';
    const done = (res, alts, t, skip) => {
      if (S.answered) return; S.answered = true; if (rec) rec.cancel();
      mic.classList.remove('on'); mic.classList.add(res.r ? 'good' : 'bad'); send.disabled = true;
      if (t && t.start) { S.qStart = Math.min(S.qStart || t.start, t.start); S.qEnd = Math.max(t.last || Date.now(), S.qStart + 200); }
      const ok = !!res.r;
      try { navigator.vibrate && navigator.vibrate(ok ? 25 : [30, 60, 30]); } catch (e) {}
      if (cfg.srs) srsUpdate(cfg.srs, 'write', ok); verbCredit(cfg, ok);
      if (cfg.onDone) cfg.onDone(ok);
      const g = answer(cfg.id, ok, true); S.qEnd = null;
      if (!ok) S.mistakes.push(cfg.mistake);
      const heardTxt = (alts || [])[0] || '';
      logHeard(cfg.id, V, alts, res.r);
      if (cfg.say) cfg.say();
      const fb = feedback(`<div class="fb ${ok ? 'ok' : 'ko'}"><div class="verdict">${ok ? (res.r === 'exact' ? 'Juste !' : 'Presque juste ✓') : skip ? 'Pas de souci, voici la réponse.' : 'Pas tout à fait.'} ${gainHtml(g)}</div>
          ${cfg.srs ? srsLine(cfg.srs) : ''}
          ${heardTxt ? `<div class="wres">J'ai entendu ${heardHtml(heardTxt)} ${ok ? '<span class="wok">✓</span>' : `<span class="wko">✗</span>${res.why ? ` <small>(${WHY[res.why]})</small>` : ''}`}</div>` : ''}
          ${heardTxt && res.r !== 'exact' && V.price == null && !/[a-z]/i.test(heardTxt) ? diffHtml(V.targets[0], heardTxt, V.latin || (cfg.fields && cfg.fields[0] && cfg.fields[0].answer)) : ''}
          ${cfg.feedback(ok, [heardTxt], skip)}</div>${cfg.after ? cfg.after(ok, [heardTxt], skip) : ''}`, `<button class="btn primary" id="next">${nextLabel()}</button>`);
      bindSpeak(fb); persist(); nextBtn();
    };
    const fail = err => {
      if (S.answered || document.getElementById('mic') !== mic) return;   // erreur arrivée après coup : on ne touche à rien
      mic.classList.remove('on'); rec = null;
      if (err === 'not-allowed' || err === 'unsupported') { DB.voiceOff = err; save(); S.noVoice = true; toast('Micro refusé par le navigateur : clavier. Réactive-le dans Réglages (Réponse → 🎙️ Oral).'); }
      else toast(err === 'network' ? 'La reconnaissance vocale ne répond pas : clavier pour cette question.' : 'Micro indisponible un instant : clavier pour cette question.');
      write(Object.assign({}, cfg, { voice: null, micBack: cfg.voice }));
    };
    const start = () => {
      if (S.answered || rec) return;
      stopAll(); said = ''; mic.classList.add('on'); heard.textContent = 'J\'écoute… envoie quand tu as fini.'; send.disabled = true;
      rec = record({
        onStart: () => { if (!S.vStarted) { S.qStart = Date.now(); S.vStarted = true; } },
        onUpdate: (txt, st) => {
          if (txt || !said) said = [carry, txt].join(' ').trim();
          heard.innerHTML = (said ? heardHtml(said) : '') + (st === 'idle' ? '<small class="idle">Micro en pause : touche 🎙️ pour reprendre, ou envoie.</small>' : said ? '' : 'J\'écoute… envoie quand tu as fini.');
          if (st === 'idle') mic.classList.remove('on');
          send.disabled = !said;
        },
        onFail: fail
      });
    };
    const submit = () => {
      if (!rec || S.answered) return;
      let { alts, t } = rec.send(); rec = null; mic.classList.remove('on');
      if (carry) alts = alts.length ? alts.map(a => (carry + ' ' + a).trim()) : [carry];
      if (!alts.length && said) alts = [said];
      carry = '';
      if (!alts.length) { heard.textContent = 'Je n\'ai rien entendu. Touche le micro.'; send.disabled = true; return; }
      const r = voiceJudge(alts, V);
      if (r.r || r.why) return done(r, alts, t);
      S.vTry++;
      if (S.vTry >= 2) return done(r, alts, t);
      heard.innerHTML = `J'ai entendu ${heardHtml(alts[0])}. Réessaie (dernier essai).`; send.disabled = true; said = '';
      if (!IOS) setTimeout(() => { if (!S.answered && document.getElementById('mic') === mic) start(); }, 900);
    };
    mic.onclick = () => { if (rec && mic.classList.contains('on')) return submit(); if (rec) { const keep = said; rec.cancel(); rec = null; start(); carry = said = keep; if (keep) { heard.innerHTML = heardHtml(keep); send.disabled = false; } return; } start(); };
    send.onclick = submit;
    document.getElementById('redo').onclick = () => { said = ''; carry = ''; if (rec) rec.cancel(); rec = null; start(); };
    document.getElementById('wskip').onclick = () => done({ r: false }, [], null, true);
    document.getElementById('kbd').onclick = () => { if (rec) rec.cancel(); rec = null; write(Object.assign({}, cfg, { voice: null, micBack: cfg.voice })); };
    if (V.manual) heard.textContent = 'Écoute bien, puis touche 🎙️ quand tu es prêt.';
    else if (!IOS) setTimeout(() => { if (!S.answered && document.getElementById('mic') === mic) start(); }, 350);
  }
  // Journal local de ce que le moteur a entendu (pour régler les seuils avec de vraies voix)
  function logHeard(id, V, alts, r) {
    try { DB.heard = (DB.heard || []).slice(-149); DB.heard.push({ id, t: (V.targets || [])[0], a: (alts || []).slice(0, 3), r: r || false, d: Date.now() }); save(); } catch (e) {}
  }
  // Page « Tester le micro » : montre les alternatives brutes du moteur
  function micTest() {
    infoPage(`<section class="card"><h2>Tester le micro</h2><p>Touche le micro et dis un mot égyptien, par exemple <b>chukran</b>, <b>izay̌ak</b> ou <b>khamsīn gnéh</b>. Tu verras ce que le téléphone a compris.</p>
      <div class="micw"><button class="mic" id="tmic">🎙️</button></div><div class="heard" id="tres">${SR ? 'Prêt.' : 'La reconnaissance vocale n\'est pas disponible sur ce navigateur.'}</div>
      ${DB.voiceOff ? `<p class="muted">Le micro avait été coupé (${esc(DB.voiceOff)}). Un essai réussi le réactive.</p>` : ''}</section>`);
    const b = document.getElementById('tmic'), out = document.getElementById('tres');
    b.onclick = () => { b.classList.add('on'); out.textContent = 'J\'écoute…';
      listen({ onInterim: a => { out.textContent = a[0]; }, onFinal: a => { b.classList.remove('on'); DB.voiceOff = null; save(); out.innerHTML = a.map((x, i) => `<div>${i + 1}. <b dir="rtl">${esc(x)}</b></div>`).join('') || '…'; },
        onFail: e => { b.classList.remove('on'); out.textContent = 'Erreur : ' + e + (e === 'not-allowed' ? ' (autorise le micro dans le navigateur)' : ''); } }); };
  }
  // « Copier mes stats » : un résumé à coller dans une conversation pour faire le point
  function statsText() {
    const p = P(), srs = Object.values(p.srs || {}), box = srs.reduce((a, c) => (a[c.box] = (a[c.box] || 0) + 1, a), {});
    const prog = Object.entries(p.progress || {}), ok = prog.reduce((a, [, r]) => a + r.ok, 0), ko = prog.reduce((a, [, r]) => a + r.ko, 0);
    const sp = Object.values(p.speed || {}), fast = sp.filter(x => x.lastOk && x.last < 5).length, avg = sp.length ? (sp.reduce((a, x) => a + (x.last || 0), 0) / sp.length).toFixed(1) : '—';
    const kn = l => l.filter(x => { const c = srsGet(x.id); return c && c.box >= 1; }).length, ma = l => l.filter(x => isMastered(x.id)).length;
    const worst = prog.filter(([, r]) => r.ko > r.ok).sort((a, b) => b[1].ko - a[1].ko).slice(0, 12).map(([id]) => { const k = id.replace(/:w$/, ''); const w = VOC().find(x => x.id === k); const v = VERB().find(x => x.id === k); return w ? w.fr + ' = ' + w.eg.l : v ? v.fr + ' = ' + v.eg.past : k; });
    const voiceN = (DB.heard || []).length, voiceOk = (DB.heard || []).filter(h => h.r).length;
    return [`Masri · stats de ${p.name} (${L().name}) · ${new Date().toLocaleDateString('fr-FR')}`,
      `Niveau ${levelOf(p.xp) + 1} (${title(p)}), ${p.xp} XP, ${p.sessions || 0} séries, série de ${streakOf(p)} jour(s), ${p.badges.length} badges.`,
      `Lecture (test) : ${p.onb && p.onb.read ? `phonétique ${p.onb.read.phon}, arabe ${p.onb.read.ar == null ? 'non lu' : p.onb.read.ar}` : 'non fait'} · affichage ${DB.display || 'int'}.`,
      `Mots : ${kn(VOC())}/${VOC().length} connus, ${ma(VOC())} maîtrisés · Verbes : ${kn(VERB())}/${VERB().length} connus, ${ma(VERB())} maîtrisés.`,
      `Calendrier : ${JSON.stringify(box)} (boîte 0 = à revoir, 3+ = maîtrisé).`,
      `Réponses : ${ok} justes, ${ko} fausses (${ok + ko ? Math.round(ok / (ok + ko) * 100) : 0} %).`,
      `Vitesse : ${fast} réflexes < 5 s, temps moyen ${avg} s.`,
      `Oral : ${voiceOk}/${voiceN} réponses reconnues justes.`,
      `Micro (erreurs récentes) : ${(DB.vErr || []).slice(-10).map(x => x.e).join(', ') || 'aucune'}${DB.voiceOff ? ` · coupé (${DB.voiceOff})` : ''}.`,
      `Les plus ratés : ${worst.join(' ; ') || 'aucun'}.`].join('\n');
  }
  function copyStats() {
    const t = statsText();
    const done = () => toast('Stats copiées : colle-les dans la conversation.');
    try { navigator.clipboard.writeText(t).then(done, () => sheet(`<div class="sh-h">Mes stats</div><textarea class="statsbox" readonly>${esc(t)}</textarea>`)); } catch (e) { sheet(`<div class="sh-h">Mes stats</div><textarea class="statsbox" readonly>${esc(t)}</textarea>`); }
  }
  function write(cfg) {
    if (cfg.voice && voiceOn()) return voice(cfg);
    S.answered = false;
    app.className = 'shell q'; app.innerHTML = topbar() + `<div class="body"><section class="card q"><div class="tag">${esc(cfg.tag)}</div>${cfg.prompt}
      <div class="label">${esc(cfg.ask)}</div>
      ${cfg.fields.map((f, i) => `<label class="wfield">${f.label ? `<span>${esc(f.label)}</span>` : ''}<input class="numin win" id="w${i}" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="${i + 1 < cfg.fields.length ? 'next' : 'done'}" placeholder="${esc(f.ph || 'Écris en lettres latines')}"></label>`).join('')}
      <p class="muted whint">${DB.legend ? esc(LEGEND) + '. ' : ''}L'orthographe est souple : accents, chadda et voyelles longues facultatifs.</p>
      <div class="actions"><button class="btn ghost" id="wskip">Je ne sais pas</button>${cfg.micBack && SR && !DB.voiceOff ? '<button class="btn ghost" id="tomic" aria-label="Revenir au micro">🎙️</button>' : ''}<button class="btn primary" id="check">Vérifier</button></div>
      </section></div><div id="fb"></div>`;
    bindQuit();
    const tm = document.getElementById('tomic'); if (tm) tm.onclick = () => { S.noVoice = false; voice(Object.assign({}, cfg, { voice: cfg.micBack, micBack: null })); };
    const ins = cfg.fields.map((f, i) => document.getElementById('w' + i));
    const go = skip => {
      if (S.answered) return;
      if (!skip && ins.some(x => !x.value.trim())) return toast('Écris ta réponse (ou touche « Je ne sais pas »).');
      S.answered = true; ins.forEach(x => { x.blur(); x.disabled = true; });
      const vals = ins.map(x => x.value.trim());
      const res = cfg.fields.map((f, i) => skip ? false : (f.judge || judge)(vals[i], f.answer));
      const ok = res.every(Boolean);
      if (cfg.srs) srsUpdate(cfg.srs, 'write', ok); verbCredit(cfg, ok);
      if (cfg.onDone) cfg.onDone(ok);
      const g = answer(cfg.id, ok, true);
      if (!ok) S.mistakes.push(cfg.mistake);
      ins.forEach((x, i) => x.classList.add(res[i] ? 'good' : 'bad'));
      if (cfg.say) cfg.say();
      const fb = feedback(`<div class="fb ${ok ? 'ok' : 'ko'}"><div class="verdict">${ok ? (res.every(r => r === 'exact') ? 'Juste !' : 'C\'est bon !') : 'Pas tout à fait.'} ${gainHtml(g)}</div>
          ${cfg.srs ? srsLine(cfg.srs) : ''}
          ${skip ? '' : `<div class="wres">${cfg.fields.map((f, i) => `<div>${f.label ? `<small>${esc(f.label)}</small> ` : ''}tu as écrit <b>${esc(ins[i].value.trim())}</b> ${verdictOf(res[i])}</div>`).join('')}</div>`}
          ${cfg.feedback(ok, vals, skip)}</div>${cfg.after ? cfg.after(ok, vals, skip) : ''}`, `<button class="btn primary" id="next">${nextLabel()}</button>`);
      bindSpeak(fb); persist(); nextBtn();
    };
    ins.forEach((x, i) => x.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (i + 1 < ins.length) ins[i + 1].focus(); else go(false); } });
    document.getElementById('check').onclick = () => go(false);
    document.getElementById('wskip').onclick = () => go(true);
  }
  function renderVocabW(w) {
    const lang = lk(), src = w[lang] || w.dz;
    write({
      id: w.id + ':w', srs: w.id, tag: 'Écrire · ' + w.cat, mistake: { kind: 8, id: w.id },
      prompt: `<div class="label">En ${L().name}</div>${wordBlock(src, L().voice, true)}<div class="fr">« ${esc(w.fr)} »</div>`,
      ask: 'Écris le mot du Caire',
      fields: [{ answer: w.eg.l }], voice: { targets: [w.eg.ar], src: src.ar, latin: w.eg.l },
      say: () => speak(w.eg.ar, 'ar-EG', true),
      feedback: () => `<div class="label">Le mot du Caire</div><div class="eg strong">${esc(w.eg.l)}</div>${pronLine(w.eg.l)}${ar(w.eg.ar, 'ar-EG')}${w.note ? `<p>${esc(w.note)}</p>` : ''}`
    });
  }
  function renderVerbW(v) {
    const lang = lk(), src = v[lang] || v.dz;
    write({
      id: v.id + ':w', srs: v.id, tag: 'Écrire · verbes', mistake: { kind: 9, id: v.id },
      prompt: `<div class="label">En ${L().name} (passé · présent)</div><div class="src lat">${esc(src.past)} · ${esc(src.pres)}</div>${DB.arabic && src.pastAr ? `<div class="ar-row"><div class="ar" dir="rtl">${esc(src.pastAr)} · ${esc(src.presAr)}</div>${spk(src.pastAr, L().voice)}</div>` : ''}<div class="fr">« ${esc(v.fr)} »</div>`,
      ask: 'Le verbe au Caire',
      fields: [{ label: 'Passé (il a…)', answer: v.eg.past, ph: 'ex. katab' }, { label: 'Présent (il…)', answer: v.eg.pres, ph: 'ex. yiktib' }],
      voice: { targets: [v.eg.pastAr + ' ' + v.eg.presAr], src: (src.pastAr || '') + ' ' + (src.presAr || '') },
      say: () => speak(v.eg.pastAr, 'ar-EG', true),
      feedback: () => `<div class="label">Le verbe du Caire</div><div class="eg strong">${esc(v.eg.past)} · ${esc(v.eg.pres)}</div>${pronLine(v.eg.past + ' · ' + v.eg.pres)}${DB.arabic ? `<div class="ar-row"><div class="ar" dir="rtl">${esc(v.eg.pastAr)} · ${esc(v.eg.presAr)}</div>${spk(v.eg.pastAr, 'ar-EG')}</div>` : ''}${v.note ? `<p>${esc(v.note)}</p>` : ''}${fos7aBlock(v)}`
    });
  }

  // ---- Juges pour les réponses longues (phrases, prix) : ~15 % d'écart toléré, et plus proche de la bonne réponse que des mauvaises
  function judgeLong(typed, goods, bads) {
    const a = skel(typed); if (!a) return false;
    let best = Infinity, bl = 1;
    for (const g of goods) { const b = skel(g), d = lev(a, b); if (d < best) { best = d; bl = b.length; } }
    if (best === 0) return 'exact';
    const db = Math.min(Infinity, ...(bads || []).map(b => lev(a, skel(b))));
    return best <= Math.max(1, bl * 0.15) && best < db ? 'close' : false;
  }
  const PRON_RE = /^\s*(ana|inta|inti|huw̌a|huwa|huw̌a|hiy̌a|hiya|hiy̌a|i7na|intu|hum̌a|huma|hum̌a)\s+/i;
  function conjJudge(v, t, person) {
    const oth = Object.keys(PERS).filter(p => p !== person && v.conj[t][p].l !== v.conj[t][person].l).map(p => v.conj[t][p].l);
    const othS = oth.map(skelS), othL = oth.map(skel);
    return (typed, ans) => {
      const pm = String(typed).match(PRON_RE);
      if (pm && skel(pm[1]) !== skel(PERS[person].l) && !(person === 'huma' && /^hum/.test(skel(pm[1])))) return false;   // mauvais pronom
      const raw = String(typed).replace(PRON_RE, ''), a = skelS(raw), b = skelS(ans);
      if (!a) return false; if (a === b) return 'exact';
      if (othS.includes(a)) return false;
      const aL = skel(raw); if (aL === skel(ans) && !othL.includes(aL)) return 'exact';
      const dT = lev(a, b), dO = Math.min(Infinity, ...othS.map(o => lev(a, o)));
      return dT <= 1 && dT < dO ? 'close' : false;
    };
  }
  // Une phrase qui contient un mot piège est fausse, même si elle ressemble à la bonne
  function hasTrap(typed, goods, traps) {
    const tk = x => String(x).split(/\s+/).map(skelS).filter(Boolean);
    const toks = tk(typed), goodToks = new Set(goods.flatMap(tk));
    return traps.flatMap(tk).filter(t => !goodToks.has(t)).some(t => toks.includes(t));
  }
  const PRON_AR = { ana: 'انا', inta: 'انت', inti: 'انتي', huwa: 'هو', hiya: 'هي', i7na: 'احنا', intu: 'انتو', huma: 'هما' };
  function renderConjW(v, t, person, fr) {
    const f = v.conj[t][person];
    write({
      id: `${v.id}-${t}-${person}`, verb: v.id, tag: (fr ? 'Français → Caire · ' : 'Conjugaison · ') + TENSES[t], mistake: Object.assign({ kind: 7, id: v.id, tense: t, person }, fr ? { fr: true } : {}),
      prompt: conjPrompt(v, t, person, fr),
      ask: fr ? 'Écris-le au Caire (le pronom est facultatif)' : 'Écris la forme du Caire',
      fields: [{ answer: f.l, judge: conjJudge(v, t, person), ph: t === 'pres' ? 'ex. bitiktib' : t === 'fut' ? 'ex. 7aktib' : 'ex. katabt' }],
      // à l'oral seulement si aucune autre personne ne s'écrit pareil en arabe (sinon : clavier)
      // si une autre personne s'écrit pareil en arabe (ana/inta/hiya katabt…), on fait dire le pronom avec le verbe
      voice: Object.keys(PERS).some(p => p !== person && arSkel(v.conj[t][p].ar) === arSkel(f.ar) && skel(v.conj[t][p].l) !== skel(f.l))
        ? { targets: [PRON_AR[person] + ' ' + f.ar], strict: true, ask: `Dis « ${PERS[person].l} » puis le verbe`,
            others: Object.keys(PERS).filter(p => p !== person && skel(v.conj[t][p].l) !== skel(f.l)).map(p => PRON_AR[p] + ' ' + v.conj[t][p].ar) }
        : { targets: [f.ar], strict: true, others: Object.keys(PERS).filter(p => p !== person && skel(v.conj[t][p].l) !== skel(f.l)).map(p => v.conj[t][p].ar) },
      say: () => speak(f.ar, 'ar-EG', true),
      feedback: () => conjAnswer(v, t, person, fr)
    });
  }
  function renderSayW(n) {
    const s = NUM.say(n), opts = priceOptions(n), bads = opts.filter(o => !o.ok).map(o => o.lat);
    write({
      id: 'prix', tag: 'Les prix · dire', mistake: { kind: 3, num: n },
      prompt: `<div class="label">Le vendeur te montre ce prix. Comment le dis-tu ?</div><div class="price">${n.toLocaleString('fr-FR')} <small>£E</small></div>`,
      ask: 'Écris le prix en égyptien',
      fields: [{ answer: s.lat, judge: t => judgeLong(t, [s.lat, s.lat.replace(/\s*gn[eé]h\s*$/i, '')], bads), ph: 'ex. khamsa w 3ichrīn gnéh' }],
      voice: { targets: [s.ar], price: n },
      say: () => speakTokens(s.tokens, true), onDone: ok => priceRun(ok),
      feedback: () => `<div class="label">Au Caire</div><div class="eg strong">${esc(s.lat)}</div><div class="ar-row">${DB.arabic ? `<div class="ar" dir="rtl">${esc(s.ar)}</div>` : ''}<button class="spk" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button></div>`,
      after: () => priceExplain(n)
    });
  }
  function renderQ1W(q) {
    const good = q.options.find(o => o.ok), bads = q.options.filter(o => !o.ok);
    write({
      id: q.id, tag: q.theme, mistake: { kind: 1, id: q.id },
      prompt: `<div class="label">En ${L().name}</div><div class="src lat">${esc(q.dz)}</div>${ar(q.dzAr, L().voice)}<div class="fr">« ${esc(q.fr)} »</div>`,
      ask: 'Écris-la comme un Égyptien',
      fields: [{ answer: good.eg, judge: t => judgeLong(t, [good.eg], bads.map(o => o.eg)), ph: 'La phrase en égyptien' }],
      voice: { targets: [good.egAr], others: bads.map(o => o.egAr).filter(Boolean), src: q.dzAr },
      say: () => speak(good.egAr, 'ar-EG', true),
      feedback: (ok, vals, skip) => {
        let near = '';
        if (!ok && !skip) { const a = skel(vals[0]); const b = bads.map(o => ({ o, d: lev(a, skel(o.eg)) })).sort((x, y) => x.d - y.d)[0]; if (b && b.d <= Math.max(1, skel(b.o.eg).length * 0.2)) near = `<p>Ta phrase ressemble à <b>${esc(b.o.eg)}</b> : ${esc(b.o.why)}</p>`; }
        return `${near}<div class="label">La phrase du Caire</div><div class="eg strong">${esc(good.eg)}</div>${pronLine(good.eg)}${ar(good.egAr, 'ar-EG')}<p>${esc(good.why)}</p>`;
      },
      after: () => `<div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p></div>`
    });
  }
  function renderQ2W(q) {
    const goods = accepted(q).map(a => a.join(' ')), full = q.answer.map(w => w.ar).join(' ');
    const fem = P().g === 'f' && q.answer.some(w => /^3āyiz$|^3ayzīn$/.test(w.eg));
    const fems = fem ? goods.map(g => g.replace(/3āyiz/g, '3ayza')) : [];
    write({
      id: q.id, tag: `${q.theme} · niveau ${q.level}`, mistake: { kind: 2, id: q.id },
      prompt: `<div class="label">Dis en égyptien</div><div class="src">« ${esc(q.fr)} »</div>${fem ? '<div class="note">Toi, tu diras <b>3ayza</b> (عايزة) au lieu de 3āyiz.</div>' : ''}`,
      ask: 'Écris la phrase',
      fields: [{ answer: goods[0], judge: t => hasTrap(t, goods.concat(fems), q.traps.map(x => x.eg)) ? false : judgeLong(t, goods.concat(fems), q.traps.map(x => x.eg)), ph: 'La phrase en égyptien' }],
      voice: { targets: [full].concat(fem ? [full.replace(/عايز/g, 'عايزة')] : []), traps: q.traps.map(x => x.ar).filter(Boolean) },
      say: () => speak(full, 'ar-EG', true),
      feedback: () => `<div class="label">La bonne phrase</div><div class="gloss">${q.answer.map(w => `<div class="g"><span class="eg">${esc(w.eg)}</span>${DB.arabic ? `<span class="ar-s" dir="rtl" lang="ar">${esc(w.ar)}</span>` : ''}<span class="gl">${esc(w.gloss)}${(q.optional || []).includes(w.eg) && !/facultatif/.test(w.gloss) ? ' · facultatif' : ''}</span>${spk(w.ar, 'ar-EG')}</div>`).join('')}</div>${pronLine(goods[0])}`,
      after: () => `<div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p>${q.tip ? `<p class="tip">💡 ${esc(q.tip)}</p>` : ''}</div>`
    });
  }
  // ================= Le cours de conjugaison =================
  function conjCourse() {
    const dz = lk() !== 'ma', M = dz ? 'algérien' : 'marocain';
    const V = id => VERB().find(v => v.id === id);
    const T = (id, t) => { const v = V(id); return v && v.conj ? `<div class="ct"><div class="ct-h">${esc(v.eg.past)} · ${esc(v.eg.pres)} <small>« ${esc(v.fr)} » · ${esc(TENSES[t])}</small></div>${conjTable(v, t)}</div>` : ''; };
    const tb = (head, rows) => `<table class="mtable ctab"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
    const P8 = ['ana', 'inta', 'inti', 'huw̌a', 'hiy̌a', 'i7na', 'intu', 'hum̌a'];
    const ch = (title, body, open) => `<details class="card lesson"${open ? ' open' : ''}><summary>${title}</summary>${body}</details>`;
    const trap = t => `<div class="note">⚠️ ${t}</div>`;
    const maPres = dz ? 'nekteb (je), tekteb, yekteb, nektbu (nous)' : 'kanekteb (je), katekteb, kayekteb, kanektbu (nous)';
    infoPage(`<section class="card"><h2>Le cours de conjugaison</h2><p class="muted">Touche un chapitre pour l'ouvrir. Chaque tableau se lit et s'écoute (🔊).</p></section>` +
    ch('1 · L\'idée en 30 secondes', `
      <p>Un verbe égyptien se retient avec <b>deux formes</b>, à la 3<sup>e</sup> personne : le passé « il a… » et le présent « il… ». Exemple : <b>katab · yiktib</b> (écrire).</p>
      <p>Toutes les autres formes se fabriquent avec des <b>morceaux fixes</b> : des terminaisons au passé, des préfixes au présent. La personne est donc déjà dans le verbe : <b>katabt</b> veut dire « j'ai écrit », le pronom <b>ana</b> ne sert qu'à insister.</p>
      <p>Trois petits mots font tout le reste : <b>bi-</b> (le présent qu'on vit), <b>7a-</b> (le futur) et <b>ma…ch</b> (la négation).</p>`, true) +
    ch('2 · Le passé : des terminaisons', `
      <p>On part de la forme « il » et on ajoute :</p>
      ${tb(['Personne', 'Fin', 'katab'], [['ana', '-t', 'katabt'], ['inta', '-t', 'katabt'], ['inti', '-ti', 'katabti'], ['huw̌a', '—', 'katab'], ['hiy̌a', '-it', 'katabit'], ['i7na', '-na', 'katabna'], ['intu', '-tu', 'katabtu'], ['hum̌a', '-u', 'katabu']])}
      <p>Quand la fin commence par une voyelle (-it, -u), la dernière voyelle du verbe tombe souvent : <b>chirib → chirbit, chirbu</b> ; <b>fihim → fihmit</b>.</p>
      ${trap(`En ${M}, on dit <b>kteb</b>, <b>ketbet</b>, <b>ketbu</b>. Au Caire, le verbe garde ses deux voyelles : <b>katab</b>, et « elle » se termine en <b>-it</b> : <b>katabit</b>.`)}
      ${T('v23', 'past')}`) +
    ch('3 · Le présent « nu » : des préfixes', `
      ${tb(['Personne', 'Morceaux', 'yiktib'], [['ana', 'a-', 'aktib'], ['inta', 'ti-', 'tiktib'], ['inti', 'ti- … -i', 'tiktibi'], ['huw̌a', 'yi-', 'yiktib'], ['hiy̌a', 'ti-', 'tiktib'], ['i7na', 'ni-', 'niktib'], ['intu', 'ti- … -u', 'tiktibu'], ['hum̌a', 'yi- … -u', 'yiktibu']])}
      ${trap(`LE piège n° 1 : en ${M}, <b>n-</b> veut dire « je » (${maPres}). Au Caire, « je » se dit avec <b>a-</b> (<b>aktib</b>) et <b>ni-</b> veut dire « nous » (<b>niktib</b>). Si tu dis « niktib » pour « j'écris », un Égyptien comprend « nous écrivons ».`)}
      <p>Cette forme nue ne s'emploie <b>pas seule</b> pour dire « j'écris ». On l'utilise :</p>
      <p>• après <b>3āyiz</b> (vouloir), <b>lāzim</b> (il faut), <b>mumkin</b> (pouvoir) : <b>3āyiz achrab</b> (je veux boire), <b>lāzim nimchi</b> (il faut qu'on parte) ;<br>• après <b>7a-</b> pour le futur (chapitre 5) ;<br>• pour proposer : <b>nimchi ?</b> (on y va ?).</p>`) +
    ch('4 · bi- : le présent qu\'on vit', `
      <p>Pour « j'écris » (en ce moment ou d'habitude), on colle <b>bi-</b> devant le présent nu.</p>
      ${tb(['Personne', 'bi- + présent'], [['ana', '<b>ba</b>ktib (bi + a → ba)'], ['inta', 'bitiktib'], ['inti', 'bitiktibi'], ['huw̌a', 'biyiktib'], ['hiy̌a', 'bitiktib'], ['i7na', 'biniktib'], ['intu', 'bitiktibu'], ['hum̌a', 'biyiktibu']])}
      <p>${dz ? 'En algérien, le présent n\'a pas de marque (<b>nekteb</b>), ou bien on dit <b>rāni nekteb</b>.' : 'En marocain, c\'est le <b>ka-</b> (ou <b>ta-</b>) : <b>kanekteb</b>.'} Au Caire, ce rôle est tenu par <b>bi-</b>.</p>
      ${T('v23', 'pres')}`) +
    ch('5 · 7a- : le futur', `
      <p><b>7a-</b> + présent nu : <b>7aktib</b> (j'écrirai), <b>7atiktib</b>, <b>7ayiktib</b>, <b>7aniktib</b>, <b>7ayiktibu</b>. Pour « je », 7a + a donne <b>7a</b> : <b>7achrab</b>, <b>7arū7</b>.</p>
      <p>${dz ? 'En algérien, on dirait <b>rāḥ nekteb</b>.' : 'En marocain, on dirait <b>ghādi nekteb</b> ou <b>gha nekteb</b>.'} Au Caire, on dit aussi <b>ha-</b> à la place de 7a- : les deux s'entendent.</p>
      ${T('v23', 'fut')}`) +
    ch('6 · La négation : ma…ch et mich', `
      <p>Comme chez toi, on entoure le verbe : <b>ma katabt<u>ich</u></b> (je n'ai pas écrit), <b>ma baktib<u>ch</u></b> (je n'écris pas). Avec hum̌a, le -u s'allonge : <b>ma katabūch</b>.</p>
      <p>Mais on dit <b>mich</b> devant le futur et dans les phrases sans verbe : <b>mich 7aktib</b> (je n'écrirai pas), <b>ana mich fāhim</b> (je ne comprends pas), <b>mich ghāli</b> (ce n'est pas cher).</p>
      ${trap('Le « machi » maghrébin se dit <b>mich</b> au Caire. Et <b>māchi</b>, au Caire, veut dire « d\'accord ».')}`) +
    ch('7 · L\'impératif', `
      <p>On enlève le préfixe du présent : <b>iktib</b> (écris !), <b>iktibi</b> (à une femme), <b>iktibu</b> (à plusieurs). <b>Ichrab, ichrabi, ichrabu</b>.</p>
      <p>Pour interdire, on garde le présent avec la négation : <b>ma tiktibch</b> (n'écris pas).</p>
      <p>Les impératifs à part : <b>ta3āla</b> (viens !), <b>kul</b> (mange !), <b>khud</b> (prends !), <b>hāt</b> (donne-moi !), <b>rū7</b> (va !).</p>`) +
    ch('8 · Pourquoi apprendre le passé ET le présent', `
      <p>La voyelle du présent ne se devine pas : elle change d'un verbe à l'autre.</p>
      ${tb(['Passé', 'Présent', 'Voyelles'], [['katab', 'yiktib', 'a → i'], ['chirib', 'yichrab', 'i → a'], ['fihim', 'yifham', 'i → a'], ['dafa3', 'yidfa3', 'a → a'], ['qa3ad', 'yuq3ud', 'a → u']])}
      <p>C'est pour ça que l'exercice « Écrire » te demande toujours les deux : quand tu as le couple, tu as tout le verbe.</p>`) +
    ch('9 · Cas particulier : les verbes creux (rā7, chāf, nām, qāl)', `
      <p>Le milieu du verbe est une voyelle longue. Elle reste longue quand la fin est une voyelle ou rien (<b>rā7, rā7it, rā7u</b>), et elle devient <b>courte</b> devant une consonne : <b>ru7t</b> (je suis allé), <b>chuft</b> (j'ai vu), <b>nimt</b> (j'ai dormi), <b>qult</b> (j'ai dit).</p>
      <p>Au présent, la voyelle longue revient : <b>yirū7, yichūf, yinām, yiqūl</b>. Le verbe <b>kān</b> (être, au passé) suit le même modèle : <b>kunt, kunti, kān, kānit, kunna, kuntu, kānu</b>.</p>
      ${T('v01', 'past')}`) +
    ch('10 · Cas particulier : les verbes qui finissent par une voyelle', `
      <p><b>michi</b> (marcher), <b>qara</b> (lire), <b>ichtara</b> (acheter), <b>iďa</b> (donner), <b>istaňa</b> (attendre). Au passé, « je » et « tu » prennent <b>-ét</b> ou <b>-īt</b> : <b>qarét, ichtarét, michīt</b>. Hiy̌a prend <b>-it</b> ou <b>-yit</b> : <b>qarit, michyit</b>.</p>
      <p>Au présent, la voyelle finale avale le -i de inti : <b>inti bitimchi</b> se dit comme <b>inta bitimchi</b>. Le contexte fait la différence.</p>
      ${T('v03', 'past')}${T('v03', 'pres')}`) +
    ch('11 · Cas particulier : les verbes doublés (7ab̌)', `
      <p>Les verbes dont la dernière lettre est doublée prennent <b>-ét</b> au passé pour « je », « tu » et « nous » : <b>7ab̌ét</b> (j'ai aimé), <b>7ab̌éna</b>. Ailleurs, rien ne change : <b>7ab̌, 7ab̌it, 7ab̌u</b>. Au présent : <b>ba7ib̌, biyi7ib̌</b>.</p>
      ${T('v64', 'past')}`) +
    ch('12 · Les irréguliers à connaître par cœur', `
      <p><b>gih · yīgi</b> (venir) : <b>gét</b> (je suis venu), <b>gat</b> (elle est venue), <b>gum</b> (ils sont venus). Présent : <b>bāgi</b> (je viens), <b>biyīgi</b>. Impératif : <b>ta3āla</b>.</p>
      <p><b>akal · yākul</b> (manger) et <b>khad · yākhud</b> (prendre) : au passé, « je » perd le a : <b>kalt, khadt</b>. Au présent, le préfixe devient long : <b>bākul, bitākul</b>, et la voyelle saute devant une fin : <b>inti bitakli, hum̌a biyaklu</b>.</p>
      <p><b>iďa · yiďi</b> (donner) : <b>iďét</b> (j'ai donné), <b>baďi</b>. Pour « donne-moi », on dit plutôt <b>hāt</b>.</p>
      ${T('v02', 'past')}${T('v11', 'pres')}`) +
    ch('13 · Les formes longues (it-, ista-, doublées)', `
      <p><b>itkaľim · yitkaľim</b> (parler), <b>istaňa · yistaňa</b> (attendre), <b>dawař · yidawař</b> (chercher), <b>sāfir · yisāfir</b> (voyager) : le passé et le présent ont la même base, on ajoute seulement les morceaux habituels.</p>
      <p>Un détail : le ā de <b>sāfir</b> raccourcit quand une voyelle suit : <b>hiy̌a safrit</b>, <b>inti bitsafri</b>.</p>
      ${T('v17', 'pres')}`) +
    ch('14 · Les mots qui remplacent un verbe', `
      <p>Pour plusieurs idées courantes, l'Égyptien n'utilise pas un verbe conjugué mais un <b>participe</b>, qui s'accorde comme un adjectif (homme · femme · pluriel) :</p>
      ${tb(['Sens', 'Homme', 'Femme', 'Pluriel'], [['je veux', '3āyiz', '3ayza', '3ayzīn'], ['je sais', '3ārif', '3arfa', '3arfīn'], ['je comprends', 'fāhim', 'fahma', 'fahmīn'], ['j\'y vais', 'rāyi7', 'ray7a', 'ray7īn'], ['j\'arrive', 'gāy', 'gay̌a', 'gay\u030Cīn']])}
      <p><b>ana 3ārif</b> veut dire « je sais » : on ne dit presque jamais « ba3raf » dans ce sens. Au passé, on ajoute <b>kān</b> : <b>kunt 3āyiz</b> (je voulais).</p>`) +
    ch('15 · Raconter le passé : kān + présent', `
      <p><b>kān</b> au passé + présent avec bi- donne l'imparfait : <b>kunt baktib</b> (j'écrivais, j'avais l'habitude d'écrire). Avec 7a- : <b>kunt 7aktib</b> (j'allais écrire).</p>`) +
    ch('16 · Les verbes en « se… »', `
      <p>Le « se » français n'a pas un seul équivalent. Quatre cas :</p>
      <p><b>1. Le préfixe it-</b>, le t- du Maghreb avec un i devant : <b>itkaľim</b> (parler), <b>it3aľim</b> (apprendre), <b>itgaw̌iz</b> (se marier), <b>itfaša7</b> (se promener), <b>it'akȟar</b> (être en retard). Ils se conjuguent comme les autres : <b>batgaw̌iz</b>, <b>7atgaw̌iz</b>.</p>
      <p><b>2. it- … ā- : l'un l'autre</b> : <b>itqābilna</b> (nous nous sommes rencontrés), <b>itkhanqu</b> (ils se sont disputés).</p>
      <p><b>3. Un verbe simple</b> : <b>tāh</b> (se perdre), <b>ghiliṭ</b> (se tromper), <b>qām</b> (se lever), <b>qa3ad</b> (s'asseoir). <b>i7na tuhna</b> = nous nous sommes perdus.</p>
      <p><b>4. nafs</b> pour le vrai réfléchi : <b>3aw̌ar nafsu</b> (il s'est blessé).</p>
      ${trap(`Le <b>tlef</b> maghrébin (se perdre) ne marche pas au Caire : <b>itlif</b> y veut dire « s'abîmer, tomber en panne ». Pour un objet perdu : <b>il-basbôr ḍā3</b>. De même, <b>t3aṭ̌al</b> veut dire « tomber en panne », pas « être en retard ».`)}
      ${T('v61', 'past')}${T('v75', 'past')}`) +
    ch('17 · Les pièges du Maghrébin, en résumé', tb(['Idée', 'Chez toi', 'Au Caire'], [
      ['j\'écris', dz ? 'nekteb' : 'kanekteb', 'baktib'], ['nous écrivons', dz ? 'nektbu' : 'kanektbu', 'biniktib'],
      ['il a écrit', 'kteb', 'katab'], ['elle a écrit', 'ketbet', 'katabit'], ['j\'écrirai', dz ? 'rāḥ nekteb' : 'ghādi nekteb', '7aktib'],
      ['ce n\'est pas…', 'machi', 'mich'], ['je veux', dz ? 'n7ab' : 'bghit', '3āyiz / 3ayza']])));
  }
  // Affiche la chadda (ˇ, U+030C) comme un vrai petit accent au-dessus de n'importe quelle lettre
  function decorate(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => /\u030C/.test(n.nodeValue) && !(n.parentNode && n.parentNode.classList && n.parentNode.classList.contains('sh')) ? 1 : 3 });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    for (const n of nodes) {
      const frag = document.createDocumentFragment();
      String(n.nodeValue).split(/(.\u030C)/u).forEach(part => {
        if (/^.\u030C$/u.test(part)) { const s = document.createElement('span'); s.className = /[7bdfhkltḍṭA-Z]/.test(part[0]) ? 'sh tall' : 'sh'; s.textContent = part[0]; frag.appendChild(s); }
        else if (part) frag.appendChild(document.createTextNode(part));
      });
      n.parentNode.replaceChild(frag, n);
    }
  }
  // Racines et lettres arabes dans les textes en français : latin (débutant), les deux (intermédiaire) ou arabe (lecteur)
  const AR2L = { 'ا': "'", 'أ': "'", 'إ': "'", 'آ': "'", 'ء': "'", 'ؤ': "'", 'ئ': "'", 'ب': 'b', 'ت': 't', 'ة': 't', 'ث': 'th', 'ج': 'j', 'ح': '7', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'ch', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': '3', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ى': 'y', 'ڨ': 'g', 'ڤ': 'v' };
  const toLat = a => a.split(/\s?[-–]\s?/).map(c => AR2L[c] || c).join('-');
  const ROOT_RE = /[\u0621-\u064A\u06A8\u06A4](?:\s?[-–]\s?[\u0621-\u064A\u06A8\u06A4]){2,3}|(?<![\u0600-\u06FF])[\u0621-\u064A\u06A8\u06A4](?![\u0600-\u06FF])/g;
  // Phonétique seule : on retire les mots arabes glissés dans les textes en français (« gnéh (جنيه, la livre) » → « gnéh (la livre) »)
  const AR_RUN = /[\u0621-\u064A\u0640\u064B-\u065F\u0670](?:[\u0621-\u064A\u0640\u064B-\u065F\u0670]|[ \u00A0-](?=[\u0621-\u064A]))*/g;
  function stripArabic(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => {
      if (!/[\u0621-\u064A]/.test(n.nodeValue)) return 3;
      const el = n.parentNode; return !el || !el.closest || el.closest('.calli, .mtable, input, textarea, select, svg') ? 3 : 1;
    } });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    for (const n of nodes) n.nodeValue = n.nodeValue.replace(AR_RUN, '').replace(/\(\s*[,·:]?\s*\)/g, '').replace(/\(\s*[,·:]\s*/g, '(').replace(/\s*[,·]\s*\)/g, ')').replace(/ {2,}/g, ' ').replace(/ ([,.;)])/g, '$1');
  }
  function levelScript(root) {
    if (DB.arabic === false) return stripArabic(root);
    const mode = DB.display || 'int';
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => {
      if (!/[\u0621-\u064A]/.test(n.nodeValue)) return 3;
      const el = n.parentNode; if (!el || !el.closest || el.closest('.ar, .ar-s, .calli, .tst, .tst-exp, .rt, .mtable, [dir=rtl], input, textarea, select, svg')) return 3;
      ROOT_RE.lastIndex = 0; return ROOT_RE.test(n.nodeValue) ? 1 : 3;
    } });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    for (const n of nodes) {
      const frag = document.createDocumentFragment(); let last = 0; const t = n.nodeValue; ROOT_RE.lastIndex = 0;
      for (const m of t.matchAll(ROOT_RE)) {
        if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
        const sp = document.createElement('span'); sp.className = 'rt'; const lat = toLat(m[0]);
        if (mode === 'deb') sp.textContent = lat;
        else if (mode === 'lec') { sp.textContent = m[0]; sp.className = 'rt ra'; }
        else { const a = document.createElement('span'); a.className = 'ra'; a.textContent = m[0]; sp.appendChild(a); sp.appendChild(document.createTextNode(' (' + lat + ')')); }
        frag.appendChild(sp); last = m.index + m[0].length;
      }
      if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
      n.parentNode.replaceChild(frag, n);
    }
  }
  new MutationObserver(() => { decorate(app); levelScript(app); }).observe(app, { childList: true, subtree: true, characterData: false });

  // ================= Fin de série =================
  function duelLine(p) {
    const r = rival(); if (!r) return '';
    const d = p.xp - r.xp, me = p.lang === 'ma' ? 'le Maroc' : 'l\'Algérie';
    const t = d > 0 ? `🏆 Tu mènes de ${d} XP sur ${r.name}. Le couscous appartient ${p.lang === 'ma' ? 'au Maroc' : 'à l\'Algérie'}… jusqu'à la prochaine série.`
      : d < 0 ? `😤 ${r.name} te devance de ${-d} XP. Le couscous est en danger : une série de plus ?`
      : `🤝 Égalité parfaite avec ${r.name}. Le couscous est partagé. Pour l'instant.`;
    return `<p class="duel">${esc(t)}</p>`;
  }
  function finish() {
    const p = P(), n = S.items.length, ratio = S.score / n, got = [];
    const before = levelOf(p.xp - S.xp);
    let bonus = 0, starsMsg = '';
    if (S.step != null) {
      const stars = ratio >= 1 ? 3 : ratio >= 0.85 ? 2 : ratio >= PASS ? 1 : 0;
      const prev = p.path[S.step] || { stars: 0, best: 0 };
      if (stars > prev.stars) bonus = (stars - prev.stars) * 20;
      p.path[S.step] = { stars: Math.max(prev.stars, stars), best: Math.max(prev.best, Math.round(ratio * 100)) };
      starsMsg = stars ? `<div class="bigstars">${[0, 1, 2].map(i => `<span class="${stars > i ? 'on' : ''}">★</span>`).join('')}</div>
        <p>${S.step + 1 < PATH.length && !prev.stars ? `Étape validée : l'étape ${S.step + 2} « ${esc(PATH[S.step + 1].t)} » est débloquée !` : 'Étape validée.'}</p>`
        : `<div class="bigstars"><span>★</span><span>★</span><span>★</span></div><p>Il faut ${Math.round(PASS * 100)} % pour valider l'étape. ${ratio >= 0.5 ? 'Tu y es presque, recommence !' : 'Refais tes erreurs, puis retente-la.'}</p>`;
    }
    const perfect = ratio === 1 ? 15 : 0;
    addBy(p, 'xp', bonus + perfect); S.xp += bonus + perfect; addBy(p, 'sessions', 1);
    addBadge(p, 'first', got); if (ratio === 1) addBadge(p, 'perfect', got);
    if (p.days >= 3) addBadge(p, 'days3', got); if (p.days >= 7) addBadge(p, 'days7', got);
    const done = Object.values(p.path).filter(x => x.stars > 0).length;
    if (done >= 5) addBadge(p, 'half', got); if (done >= PATH.length) addBadge(p, 'path', got);
    if (p.xp >= 1000) addBadge(p, 'xp1000', got);
    const mm = VOC().filter(w => isMastered(w.id)).length;
    if (mm >= 50) addBadge(p, 'mots50', got); if (mm >= 150) addBadge(p, 'mots150', got);
    if (VERB().filter(v => isMastered(v.id)).length >= 20) addBadge(p, 'verbes20', got);
    if (!p.daily || p.daily.day !== dayN()) p.daily = { day: dayN(), n: 0 }; p.daily.n++;
    p.updated = Date.now(); DB.session = null; DB.dirty = true; save(); push(0);
    const lvUp = levelOf(p.xp) > before;
    p.runs = (p.runs || []).concat({ s: S.score, n, c: S.best || 0, t: Date.now(), x: S.xp }).slice(-8); save();
    const msg = lol(pool('end', ratio === 1 ? 'perfect' : ratio >= 0.7 ? 'good' : ratio >= 0.4 ? 'mid' : 'low'));
    // La guerre du couscous : un épisode par série terminée
    const SAGA = (window.BLAGUES && window.BLAGUES.saga) || [], ep = p.saga || 0;
    const saga = SAGA.length ? fillJ(SAGA[ep % SAGA.length]) : ''; if (SAGA.length) { p.saga = ep + 1; save(); }
    const mistakes = S.mistakes.slice(), step = S.step, all = (S.origin || S.items).slice();
    const sv = Object.values(S.saved || {}), svOk = sv.filter(b => b >= 1).length;
    const T = S.times || [], okT = T.filter(t => t.ok), avg = T.length ? T.reduce((a, t) => a + t.dt, 0) / T.length : 0;
    const fastN = okT.filter(t => t.dt < 5).length, quickN = okT.filter(t => t.dt >= 5 && t.dt < 10).length, rec = okT.length ? Math.min(...okT.map(t => t.dt)) : null;
    const pct = Math.round(ratio * 100), C = 2 * Math.PI * 52;
    const stats = [['🔥', S.best, 'combo max'], ['⚡', fastN, 'éclair < 5 s'], ['🏃', quickN, 'rapides < 10 s'], ['⏱', T.length ? fmtS(avg) : '—', 'temps moyen'], ['🚀', rec != null ? fmtS(rec) : '—', 'record'], ['📚', sv.length ? `${svOk}/${sv.length}` : n, sv.length ? 'mots réussis' : 'questions']];
    const confetti = ratio >= 0.7 ? `<div class="confetti" aria-hidden="true">${Array.from({ length: 30 }, (_, k) => `<i style="left:${(k * 29) % 100}%;animation-delay:${(k % 10) * 0.12}s;--r:${(k * 47) % 360}deg;background:${['#E2B656', '#B4472A', '#1F4E5F', '#F3D58A'][k % 4]}"></i>`).join('')}</div>` : '';
    const savedHtml = '';
    const label = m0 => { const m = Object.assign({}, m0, { kind: ({ 12: 7, 13: 3, 14: 1, 15: 2, 19: 18, 24: 22, 25: 23 })[m0.kind] || m0.kind }); const q = findItem(m); if (m.kind === 22) return q ? q.q[0] + ' → ' + q.a[0] : ''; if (m.kind === 23) return q ? q.say[0] + ' → ' + q.ans[0] : ''; if (m.kind === 18) return q ? (m.part === 't' ? '« ' + q.pop + ' » → ' + q.fr : m.part[0] === 'L' ? q.lines[+m.part.slice(1)][0] + ' → ' + q.lines[+m.part.slice(1)][2] : songWord(q, m.part)[0] + ' → ' + glossOf(songWord(q, m.part))) : ''; if (m.kind === 5 || m.kind === 8) return q[lk()].l + ' (' + q.fr + ') → ' + q.eg.l; if (m.kind === 9) return q.fr + ' → ' + q.eg.past + ' · ' + q.eg.pres; if (m.kind === 6) return q.fr + ' → ' + q.eg.past + ' · ' + q.eg.pres; if (m.kind === 7) return (m.fr && window.FR_CONJ && window.FR_CONJ[q.id] ? '« ' + window.FR_CONJ[q.id][m.tense][m.person].replace(/\{e\}/g, P().g === 'f' ? 'e' : '') + ' »' : q.fr + ', ' + TENSES[m.tense] + ', ' + PERS[m.person].l) + ' → ' + PERS[m.person].l + ' ' + q.conj[m.tense][m.person].l; if (m.kind === 1) return q.dz + ' → ' + q.options.find(o => o.ok).eg; if (m.kind === 2) return q.fr + ' → ' + q.answer.map(w => w.eg).join(' '); if (m.kind === 10) return m.num.toLocaleString('fr-FR') + ' £E ≈ ' + fmtE(m.num / RATE); if (m.kind === 11) return m.num + ' € ≈ ' + Math.round(m.num * RATE).toLocaleString('fr-FR') + ' £E'; if (m.kind === 20) return m.num.toLocaleString('fr-FR') + ' £E ≈ ' + fmtE(m.num / RATE); if (m.kind === 21) return 'Négociation : ' + m.label; return m.num.toLocaleString('fr-FR') + ' £E → ' + NUM.say(m.num).lat; };
    // L'écran de fin, c'est l'addition : le compteur du taxi imprime la course ligne par ligne
    const fx = FX(), rows = (S.times || []).map(t => ({ ok: t.ok, dt: t.dt })), rl = otherLang(p.lang), rv = rival();
    const grade = ratio === 1 ? 'Course parfaite 👑 Pourboire offert !' : ratio >= 0.8 ? 'Très belle course 🚕' : ratio >= 0.5 ? 'On arrive… par le chemin le plus long' : 'Mauvais itinéraire. On refait un tour ?';
    const extra = [];
    if (S.step != null) { const st = (p.path[S.step] || {}).stars || 0; extra.push(['⭐', 'Étape ' + (S.step + 1), st ? '★'.repeat(st) + '☆'.repeat(3 - st) : 'à refaire']); }
    if (bonus) extra.push(['⭐', 'Bonus étoiles', '+' + bonus]); if (perfect) extra.push(['👑', 'Sans faute', '+15']);
    got.forEach(id => extra.push([BADGES[id].i, BADGES[id].t, '🏅']));
    if (rv) extra.push(['🥘', p.xp >= rv.xp ? 'Tu mènes sur ' + rv.name : rv.name + ' mène', (p.xp >= rv.xp ? '+' : '−') + Math.abs(p.xp - rv.xp)]);
    app.className = 'shell';
    app.innerHTML = `<div class="body endtk" id="endtk"></div>
        <div class="endbar"><div class="actions">${mistakes.length ? '<button class="btn primary" id="redo">Refaire mes erreurs</button>' : ''}<button class="btn ${mistakes.length ? 'ghost' : 'primary'}" id="redoall">Tout refaire</button></div>
        <div class="actions mini4"><button class="btn ghost" id="home" aria-label="Accueil">🏠</button>${saga ? `<button class="btn saga-b" id="saga" aria-label="Épisode">📺 ${(ep % SAGA.length) + 1}</button>` : ''}${mistakes.length ? `<button class="btn ghost" id="revb" aria-label="À revoir">📝 ${mistakes.length}</button>` : ''}<button class="btn gold" id="share">⚔️ Défier</button></div></div>`;
    // fin de série : l'addition s'imprime, puis tour d'honneur ou couscous, passage de niveau, épisode de la guerre du couscous
    { const lvShown = S.lvShown, epN = saga ? ep + 1 : 0, from = before, to = levelOf(p.xp);
      const tk = fx ? fx.ticket({ mount: document.getElementById('endtk'), rows, score: S.score, n, xp: S.xp, grade, combo: S.best, fast: fastN, extra, lang: p.lang,
        rivalLang: rl, rivalName: rv ? rv.name : RIV(), rmood: ratio >= 0.8 ? 'surpris' : 'moqueur', line: ratio >= 0.8 ? pickR(TK_GOOD[rl]) : pickR(TK_BAD[rl]) }) : Promise.resolve();
      const xb = p.xp - S.xp, lead = rv && xb <= rv.xp && p.xp > rv.xp, wait = ms => new Promise(r => setTimeout(r, ms));
      tk.then(() => { if (fx && ratio === 1) { fx.runAcross({ lang: p.lang, mood: 'court', text: 'Sans faute ! Tour d\'honneur 👑' }); return wait(2400); } })
        .then(() => { if (fx && lead) { fx.pose({ lang: p.lang, mood: 'couscous', text: `Je passe devant ${rv.name} : le couscous est à moi 🥘`, ms: 2400 }); return wait(2500).then(() => { fx.pose({ lang: rl, mood: 'boude', text: 'Je boude. Pour une heure. Minimum.', ms: 2200 }); return wait(2300); }); } })
        .then(() => lvUp && !lvShown ? showLevelUp(p, from, to) : null).then(() => { if (epN) showEpisode(epN); }); }
    const sb = document.getElementById('saga'); if (sb) sb.onclick = () => showEpisode(ep + 1);
    const rb = document.getElementById('revb'); if (rb) rb.onclick = () => sheet(`<h2>📝 À revoir</h2><ul class="rev">${mistakes.map(m => `<li>${esc(label(m))}</li>`).join('')}</ul><button class="btn primary" id="rvok">OK</button>`, o => { o.querySelector('#rvok').onclick = closeSheet; });
    if (mistakes.length) document.getElementById('redo').onclick = () => start(shuffle(mistakes), null, all);
    document.getElementById('redoall').onclick = () => start(shuffle(all), step, all);
    document.getElementById('share').onclick = shareScore;
    document.getElementById('home').onclick = () => home();
  }
  function shareScore() {
    const p = P(), url = location.href.split('?')[0].split('#')[0];
    const txt = `${p.name} est niveau ${levelOf(p.xp) + 1} (« ${title(p)} ») sur Masri : ${p.xp} XP et ⭐ ${totalStars(p)} étoiles. À toi de faire mieux !`;
    if (navigator.share) navigator.share({ title: 'Masri', text: txt, url }).catch(() => {});
    else { try { navigator.clipboard.writeText(txt + ' ' + url); toast('Message copié, colle-le dans WhatsApp.'); } catch (e) { toast(txt); } }
  }

  // ================= Mise à l'échelle : l'interface est dessinée pour 375 × 740 et s'adapte à l'écran réel =================
  // Clavier du téléphone ouvert : on garde l'échelle, on réduit la hauteur utile à ce qui reste au-dessus du clavier
  let fullH = innerHeight;
  function fit() {
    const r0 = document.documentElement.style, vv = window.visualViewport, a = document.activeElement;
    const typing = a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA') && !a.readOnly;
    const H0 = Math.round(vv ? vv.height : innerHeight);
    if (typing && r0.getPropertyValue('--z')) {
      const z = parseFloat(r0.getPropertyValue('--z')) || 1, kb = fullH - H0 > 120;
      r0.setProperty('--appH', (H0 / z).toFixed(1) + 'px'); document.documentElement.classList.toggle('kbopen', kb);
      if (vv) window.scrollTo(0, 0);
      if (kb) setTimeout(() => { try { a.scrollIntoView({ block: 'center' }); } catch (e) {} }, 60);
      return;
    }
    document.documentElement.classList.remove('kbopen'); fullH = Math.max(H0, innerHeight);
    const W = innerWidth, H = innerHeight;
    const z = Math.max(0.7, Math.min(1.3, W / 375, H / 740));
    const r = document.documentElement.style;
    r.setProperty('--z', z.toFixed(4)); r.setProperty('--appH', (H / z).toFixed(1) + 'px');
  }
  applyDisplay(); fit(); addEventListener('resize', fit); addEventListener('focusout', () => setTimeout(fit, 300));
  if (window.visualViewport) visualViewport.addEventListener('resize', fit);
  addEventListener('focusin', () => setTimeout(fit, 350));

  // ================= Tirer vers le bas pour actualiser (l'écran est fixe, le geste natif ne marche plus) =================
  (function pullToRefresh() {
    const ind = document.createElement('div'); ind.id = 'ptr'; ind.innerHTML = '<span>↓</span>'; document.body.appendChild(ind);
    let y0 = null, d = 0;
    const scroller = t => t.closest && t.closest('.body');
    addEventListener('touchstart', e => {
      const t = e.target;
      if (e.touches.length !== 1 || t.closest('#fb, .overlay, input, select, textarea')) { y0 = null; return; }
      const sc = scroller(t); if (sc && sc.scrollTop > 0) { y0 = null; return; }
      y0 = e.touches[0].clientY; d = 0;
    }, { passive: true });
    addEventListener('touchmove', e => {
      if (y0 == null) return;
      d = e.touches[0].clientY - y0;
      if (d <= 0) { ind.className = ''; ind.style.transform = ''; return; }
      const k = Math.min(d, 140);
      ind.style.transform = `translate(-50%, ${k * 0.6}px) rotate(${k * 2}deg)`;
      ind.className = d > 90 ? 'show ready' : 'show';
    }, { passive: true });
    addEventListener('touchend', () => {
      if (y0 == null) return; y0 = null;
      if (d > 90) {
        ind.className = 'show ready spin'; ind.innerHTML = '<span>↻</span>';
        try { if (S) persist(); } catch (e) {}
        const reg = navigator.serviceWorker && navigator.serviceWorker.getRegistration ? navigator.serviceWorker.getRegistration() : Promise.resolve(null);
        reg.then(r => r && r.update()).catch(() => {}).then(() => setTimeout(() => location.reload(), 250));
      } else { ind.className = ''; ind.style.transform = ''; }
      d = 0;
    });
  })();

  // ================= Accueil par l'autre joueur : une blague à l'ouverture et au retour dans l'app =================
  const HELLO = {
    matin: [() => `Ṣabā7 il-khér ya {moi} ! Le café est chaud, mon avance aussi. On révise avant que tu ouvres vraiment les yeux ?`, () => `Ṣabā7 il-full ! À cette heure-ci, même les chats du Caire dorment. Toi, tu révises ? Je suis impressionné{re}. Et un peu méfiant{re}.`, () => `Bonjour ! Un fūl, un thé, une série : le petit-déjeuner des champions. Moi, je l'ai déjà pris.`],
    soir: [() => `Masā' il-khér ya {moi} ! La journée est finie, tu as enfin le temps de perdre contre moi. Une petite série ?`, () => `Bonsoir ! Au Caire, à cette heure-ci, tout le monde est au café. Toi, tu es avec moi. Bon choix.`],
    nuit: [() => `Tu révises la nuit ? Le Caire ne dort jamais, mais toi, demain matin, tu vas dormir debout.`, () => `Il est tard, ya {moi}… Une série, et au lit. C'est moi qui le dis, et j'ai toujours raison.`],
    retour: [() => `Ah, te revoilà ! J'ai gardé ta place. Enfin, j'ai marqué trois points entre-temps, mais je l'ai gardée.`, () => `Ahlan ya {moi} ! J'ai révisé pendant que tu n'étais pas là. Je ne dis rien, mais je suis très motivé{re}.`, () => `Tu reviens ! Les mots t'attendent. Moi aussi. Avec le classement à la main.`, () => `Re-bonjour ! Pendant ton absence, j'ai fait deux séries. Toi, tu en fais une ?`, () => `Yalla, on reprend ! Le Nil n'a pas arrêté de couler pendant que tu étais parti{e}. Mon score non plus.`],
    absent: [() => `Tu m'as manqué ! Plusieurs jours sans toi : j'ai dû me battre contre moi-même. J'ai gagné, mais ce n'est pas pareil.`, () => `Te revoilà ! Tes mots t'ont attendu sur le trottoir. Moi, je n'ai pas attendu : j'ai pris de l'avance.`, () => `Où étais-tu ? Je te cherchais partout. Enfin, surtout au classement. Tu y descendais.`],
    serie: [() => `Jour après jour, tu reviens : au Caire, on appelle ça un habitué. Moi, j'appelle ça un adversaire sérieux. Ça m'agace.`, () => `Encore toi ! Ta série de jours tient mieux que tes bonnes résolutions. Continue, je surveille.`],
    depart: [() => `Plus que {j} jours avant Le Caire ! Ma valise est prête. La tienne, je n'ose pas demander.`, () => `J-{j} ! Le Caire, toi, moi, le Nil… et le classement. Je compte bien arriver en tête.`, () => `Dans {j} jours, on y est. Prépare tes meilleurs mots. Moi, je prépare mes meilleures répliques.`],
    saga: [() => `L'épisode {ep} de la guerre du couscous t'attend à la fin de ta prochaine série. Je l'ai déjà lu. Je ne dis rien. Si : il y a du suspense.`, () => `Psst… La guerre du couscous continue. Termine une série et tu sauras la suite. Moi, je sais déjà qui a raison : moi.`],
    duel: [() => `Je te devance au classement. Le couscous de {pays} est en danger, ya {moi} ! Celui de {paysRival} se porte très bien.`, () => `Tu mènes au classement. Profite : je suis de {paysRival}, et vexé{re}, je révise la nuit.`]
  };
  let helloT = 0;
  function greet(kind) {
    const p = P(); if (!p || !p.onb || S || document.getElementById('hello')) return;
    if (!app.querySelector('.tabbar')) return;
    const h = new Date().getHours(), list = [];
    const days = p.onb.dep ? Math.ceil((new Date(p.onb.dep + 'T12:00') - new Date()) / 864e5) : null;
    const gap = p.lastDay && p.lastDay !== today() && p.lastDay !== yesterday();
    const r = rival();
    list.push(...(h < 11 ? HELLO.matin : h < 18 ? [] : h < 23 ? HELLO.soir : HELLO.nuit));
    if (h >= 0 && h < 5) list.push(...HELLO.nuit);
    list.push(...(kind === 'retour' ? HELLO.retour : []));
    if (gap) list.push(...HELLO.absent, ...HELLO.absent);
    if (streakOf(p) >= 2) list.push(...HELLO.serie);
    if (days != null && days > 0 && days < 120) list.push(...HELLO.depart);
    if ((window.BLAGUES || {}).saga) list.push(...HELLO.saga);
    if (r) list.push(HELLO.duel[r.xp > p.xp ? 0 : 1]);
    if (list.length < 3) list.push(...HELLO.retour);
    const rp = r ? Object.values(DB.profiles).find(x => x.name === r.name) : null, rfem = rp ? rp.g === 'f' : p.g !== 'f';
    const t = lol(list).replace(/\{j\}/g, days).replace(/\{ep\}/g, (p.saga || 0) + 1).replace(/\{x\}/g, rfem ? 'e' : '').replace(/\{pr\}/g, rfem ? 'elle' : 'il');
    const el = document.createElement('div'); el.id = 'hello'; el.className = 'sayhi';
    el.innerHTML = sayBubble(esc(t), 'ok', gap ? 'dort' : h < 11 ? 'the' : 'content', 'touche pour fermer');
    el.onclick = () => { el.classList.add('out'); setTimeout(() => el.remove(), 300); };
    save(); app.appendChild(el); clearTimeout(helloT); helloT = setTimeout(() => el.onclick && el.onclick(), 9000);
  }
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { hiddenAt = Date.now(); stopRec(); const m = document.getElementById('mic'); if (m) { m.classList.remove('on'); const h = document.getElementById('heard'); if (h && !h.querySelector('b')) h.textContent = 'Micro en pause : touche 🎙️ pour reprendre.'; } }
    else if (hiddenAt && Date.now() - hiddenAt > 5 * 60000) setTimeout(() => greet('retour'), 400);
  });

  // ================= Démarrage =================
  pull().then(() => {
    const onHome = !S && !document.getElementById('sheet') && (app.querySelector('.tabbar') || app.querySelector('.whos')) && !document.getElementById('np-name');
    if (onHome) (P() ? home() : welcome());
    if (DB.dirty) push();
  });
  // Une fois : qui a répondu « je ne lis pas l'arabe » au test passe en phonétique seule (sauf objectif « lire »)
  try { const p = P(); if (p && !p.view && p.onb && p.onb.read && p.onb.read.ar == null && !(p.onb.goals || []).includes('lire')) { setView('lat'); toast('🔤 Affichage passé en phonétique seule. Tu peux changer dans Réglages → Ce que je vois.'); } } catch (e) {}
  if (DB.voiceOff === 'audio-capture') { DB.voiceOff = null; save(); }   // ancien bug : micro resté pris en quittant une série
  P() ? home() : welcome();
  setTimeout(() => greet('ouverture'), 900);
  // Mises à jour : on vérifie à chaque retour dans l'app ; la nouvelle version s'installe tout de suite (ou à la fin de la série en cours)
  if ('serviceWorker' in navigator && /^(https:|http:\/\/localhost)/.test(location.href)) {
    const hadCtrl = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(reg => {
      const check = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
      setInterval(check, 30 * 60000);
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadCtrl) return;   // première installation : rien à recharger
      if (!S) location.reload(); else { window.__reloadAfterSeries = true; toast('✨ Nouvelle version de Masri : elle s\'installera à la fin de cette série.'); }
    });
  }
})();
