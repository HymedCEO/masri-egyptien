/* Masri — l'arabe égyptien pour qui parle algérien ou marocain
   Profils, XP, parcours, badges, prix, voix (fichiers audio + secours), scores partagés.
   Écriture latine : 3 = ع, 7 = ح, 5 = خ, 9 = ق, 2 = ء. Au Caire, le 9 se prononce 2. */
(function () {
  'use strict';

  // ================= Stockage local =================
  const KEY = 'masri-v2';
  function load(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { /* stockage indisponible */ } }
  const DB = load(KEY, { active: null, profiles: {}, arabic: true });
  const P = () => DB.profiles[DB.active];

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
      // Récupère la progression d'un joueur depuis un autre téléphone (ou après réinstallation)
      let changed = false;
      for (const [id, rp] of Object.entries(remote.players)) {
        const lp = DB.profiles[id];
        if (rp && rp.full && (!lp || (rp.full.xp || 0) > (lp.xp || 0))) { DB.profiles[id] = Object.assign(newProfile(id, rp.full.name, rp.full.lang, rp.full.g), rp.full); changed = true; }
      }
      if (changed) save();
      return remote;
    } catch (e) { return null; }
  }
  function summary(p) { return { name: p.name, lang: p.lang, g: p.g, xp: p.xp, level: levelOf(p.xp) + 1, title: title(p), stars: totalStars(p), badges: p.badges.length, days: streakOf(p), updated: Date.now() }; }
  function push() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(async () => {
      const p = P(); if (!p) return;
      try {
        const cur = await pull() || { app: 'masri', players: {} };
        const mine = Object.assign({}, p); mine.updated = Date.now();
        cur.players[p.id] = Object.assign(summary(p), { full: mine });
        const r = await fetch(REMOTE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cur) });
        if (r.ok) { remote = cur; DB.dirty = false; save(); }
      } catch (e) { DB.dirty = true; save(); }
    }, 1500);
  }
  window.addEventListener('online', () => { if (DB.dirty) push(); });

  // ================= Données =================
  const LANGS = {
    dz: { name: 'algérien', adj: 'algériens', flag: '🇩🇿', voice: 'ar-DZ', ex1: () => window.EX1 || [], ex2: () => window.EX2 || [] },
    ma: { name: 'marocain', adj: 'marocains', flag: '🇲🇦', voice: 'ar-MA', ex1: () => window.EX1_MA || [], ex2: () => window.EX2_MA || [] }
  };
  const L = () => LANGS[(P() && P().lang) || 'dz'];
  const NUM = window.MASRI_NUM;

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
  const LEVELS = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500];
  const TITLES = {
    m: ['Touriste fraîchement débarqué', 'Touriste curieux', 'Voyageur', 'Habitué du souk', 'As du marchandage', 'Ami des Cairotes', 'Presque Cairote', 'Cairote d\'adoption', 'Ibn el-balad'],
    f: ['Touriste fraîchement débarquée', 'Touriste curieuse', 'Voyageuse', 'Habituée du souk', 'As du marchandage', 'Amie des Cairotes', 'Presque Cairote', 'Cairote d\'adoption', 'Bint el-balad']
  };
  function levelOf(xp) { let l = 0; while (l + 1 < LEVELS.length && xp >= LEVELS[l + 1]) l++; return l; }
  function title(p) { return TITLES[p.g === 'f' ? 'f' : 'm'][levelOf(p.xp)]; }
  const BADGES = {
    first: { i: '🌱', t: 'Premier pas', d: 'Terminer une première série.' },
    perfect: { i: '💯', t: 'Sans faute', d: 'Finir une série sans aucune erreur.' },
    combo5: { i: '🔥', t: 'Combo x5', d: 'Cinq bonnes réponses d\'affilée.' },
    combo10: { i: '☄️', t: 'Combo x10', d: 'Dix bonnes réponses d\'affilée.' },
    money: { i: '💷', t: 'Roi du souk', d: 'Réussir dix prix d\'affilée.' },
    days3: { i: '📅', t: 'Trois jours', d: 'Jouer trois jours de suite.' },
    days7: { i: '🗓️', t: 'Une semaine', d: 'Jouer sept jours de suite.' },
    half: { i: '🐪', t: 'Mi-parcours', d: 'Valider cinq étapes du parcours.' },
    path: { i: '🏆', t: 'Parcours terminé', d: 'Valider les dix étapes.' },
    xp1000: { i: '💎', t: '1 000 XP', d: 'Gagner 1 000 points d\'expérience.' }
  };
  function addBadge(p, id, got) { if (!p.badges.includes(id)) { p.badges.push(id); got && got.push(id); } }

  // ================= Outils =================
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function dayKey(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  const today = () => dayKey(new Date()), yesterday = () => dayKey(new Date(Date.now() - 864e5));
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
  // Prononciation cairote : le ق (9) se dit comme un coup de glotte (2)
  const pron = eg => String(eg || '').replace(/9/g, '2');
  const pronLine = eg => /9/.test(eg || '') ? `<div class="pron">se prononce : <b>${esc(pron(eg))}</b></div>` : '';

  // ================= Voix : fichiers audio générés, sinon voix du téléphone =================
  const VOICE_KEY = { 'ar-EG': 'eg', 'ar-DZ': 'dz', 'ar-MA': 'ma' };
  function fnv(str) { const b = new TextEncoder().encode(str); let h = 0x811c9dc5; for (const x of b) { h ^= x; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); }
  let manifest = null;
  fetch('audio/index.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).then(a => { manifest = new Set(a); }).catch(() => { manifest = new Set(); });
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
    const go = () => { const u = new SpeechSynthesisUtterance(text); u.lang = v ? v.lang : 'ar'; if (v) u.voice = v; u.rate = slow ? 0.6 : 0.9; window.__u = u; speechSynthesis.resume(); speechSynthesis.speak(u); };
    if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); setTimeout(go, 150); } else go();
  }
  async function downloadVoices() {
    if (!manifest || !manifest.size) return toast('Les fichiers audio ne sont pas encore disponibles.');
    if (!('caches' in window)) return toast('Ce navigateur ne permet pas le téléchargement hors ligne.');
    const c = await caches.open('masri-audio'); const keys = Array.from(manifest); let done = 0;
    for (let i = 0; i < keys.length; i += 12) {
      await Promise.all(keys.slice(i, i + 12).map(k => c.match('audio/' + k + '.mp3').then(m => m || c.add('audio/' + k + '.mp3')).catch(() => {})));
      done = Math.min(keys.length, i + 12); toast(`Téléchargement des voix : ${done} / ${keys.length}`);
    }
    toast('Toutes les voix sont disponibles hors ligne.');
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
    const card = (id, name, lang, p) => `<button class="who" data-id="${id}"><span class="who-flag">${LANGS[lang].flag}</span><span class="who-name">${esc(name)}</span><span class="who-sub">${p ? `Niveau ${levelOf(p.xp) + 1} · ${p.xp} XP` : 'Parle ' + LANGS[lang].name}</span></button>`;
    const presets = PRESETS.map(pr => card(pr.id, pr.name, pr.lang, DB.profiles[pr.id])).join('');
    const others = Object.values(DB.profiles).filter(p => !PRESETS.some(pr => pr.id === p.id)).map(p => card(p.id, p.name, p.lang, p)).join('');
    app.innerHTML = hero + `
      <section class="card intro">
        <h2>Ahlan wa sahlan !</h2>
        <p>Masri t'apprend à parler comme au Caire en partant de <b>ta</b> langue, l'algérien ou le marocain. Tu suis un parcours en dix étapes, tu gagnes des points, des étoiles et des badges, et après chaque réponse tu as l'explication de grammaire.</p>
        <p class="muted">Pas de compte : tes scores se synchronisent tout seuls, et tu retrouves ta progression même sur un autre téléphone.</p>
      </section>
      <h3 class="sec">Qui es-tu ?</h3>
      <div class="whos">${presets}${others}</div>
      <button class="btn ghost" id="other">Je suis quelqu'un d'autre</button>
      <div id="newp"></div>`;
    app.querySelectorAll('.who').forEach(b => b.onclick = () => {
      const id = b.dataset.id;
      if (!DB.profiles[id]) { const pr = PRESETS.find(x => x.id === id); DB.profiles[id] = newProfile(id, pr.name, pr.lang, pr.g); }
      DB.active = id; save(); home(); push();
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
        DB.active = id; save(); home(); push();
      };
    };
  }

  // ================= Accueil =================
  function home() {
    S = null;
    const p = P(); if (!p) return welcome();
    const lv = levelOf(p.xp), next = LEVELS[lv + 1], cur = LEVELS[lv];
    const pct = next ? Math.round((p.xp - cur) / (next - cur) * 100) : 100;
    const steps = PATH.map((s, k) => {
      const st = p.path[k], open = stepUnlocked(k);
      return `<button class="step ${open ? '' : 'locked'} ${st && st.stars ? 'done' : ''}" data-k="${k}" ${open ? '' : 'disabled'}>
        <span class="step-n">${open ? s.icon : '🔒'}</span>
        <span class="step-t"><span class="step-k">Étape ${k + 1}</span>${esc(s.t)}</span>
        <span class="stars">${[0, 1, 2].map(i => `<span class="${st && st.stars > i ? 'on' : ''}">★</span>`).join('')}</span></button>`;
    }).join('');
    const resume = DB.session && DB.session.pid === p.id && DB.session.i < DB.session.items.length;
    app.innerHTML = `
      <header class="mini"><div class="calli sm" lang="ar" dir="rtl">مصري</div>
        <div><div class="hello">Ahlan, ${esc(p.name)} ${L().flag}</div><div class="ttl">${esc(title(p))}</div></div></header>
      ${resume ? `<button class="card resume" id="resume"><b>▶ Reprendre ta série</b><span>${DB.session.i} / ${DB.session.items.length} questions faites${DB.session.step != null ? ' · Étape ' + (DB.session.step + 1) : ''}</span></button>` : ''}
      <section class="card stats">
        <div class="lvl"><span class="lvl-n">Niv. ${lv + 1}</span><div class="meter"><span style="width:${pct}%"></span></div><span class="xp">${p.xp} XP</span></div>
        <div class="kpis"><div><b>🔥 ${streakOf(p)}</b><span>jour${streakOf(p) > 1 ? 's' : ''} d'affilée</span></div>
          <div><b>⭐ ${totalStars(p)}</b><span>étoiles sur 30</span></div><div><b>🏅 ${p.badges.length}</b><span>badges</span></div></div>
        ${next ? `<div class="meta">Encore ${next - p.xp} XP pour devenir « ${esc(TITLES[p.g === 'f' ? 'f' : 'm'][lv + 1])} ».</div>` : '<div class="meta">Niveau maximum atteint, bravo !</div>'}
      </section>
      <h3 class="sec">Classement</h3>
      <section class="card board" id="board"><p class="muted">Chargement des scores…</p></section>
      <h3 class="sec">Ton parcours</h3>
      <div class="path">${steps}</div>
      <h3 class="sec">Entraînement libre</h3>
      <section class="card ex"><div class="ex-num">Les prix</div><h2>Chiffres et argent</h2>
        <p>Des prix tirés au hasard, à l'infini : tu les dis, ou tu les comprends à l'oreille, comme au souk.</p>
        <div class="actions"><button class="btn primary" id="say">Dire un prix</button><button class="btn primary" id="hear">Comprendre un prix</button></div>
        <button class="btn ghost" id="money">💷 Comment marche l'argent en Égypte ?</button></section>
      <section class="card ex"><div class="ex-num">Exercice 1</div><h2>Du ${L().name} à l'égyptien</h2>
        <p>Une phrase en ${L().name}, tu choisis comment un Égyptien la dirait.</p><button class="btn primary" id="go1">10 questions</button></section>
      <section class="card ex"><div class="ex-num">Exercice 2</div><h2>Construire une phrase</h2>
        <p>Une phrase en français, tu la construis en égyptien avec les bons mots.</p>
        <label class="field">Niveau <select id="l2"><option value="0">Tous</option><option value="1">1 · simple</option><option value="2">2 · moyen</option><option value="3">3 · avancé</option></select></label>
        <button class="btn primary" id="go2">8 phrases</button></section>
      <h3 class="sec">Tes badges</h3>
      <div class="badges">${Object.entries(BADGES).map(([id, b]) => `<div class="badge ${p.badges.includes(id) ? 'got' : ''}"><span>${b.i}</span><b>${esc(b.t)}</b><small>${esc(b.d)}</small></div>`).join('')}</div>
      <section class="card small">
        <button class="btn ghost" id="voices">⬇️ Télécharger les voix pour le hors-ligne</button>
        <label class="switch"><input type="checkbox" id="arw" ${DB.arabic ? 'checked' : ''}> Afficher l'écriture arabe</label>
        <button class="btn ghost" id="rules">📖 La règle d'écriture (3, 7, 5, 9, 2)</button>
        <button class="btn ghost" id="switch">Changer de joueur</button>
      </section>`;
    if (resume) document.getElementById('resume').onclick = resumeSession;
    app.querySelectorAll('.step').forEach(b => b.onclick = () => startStep(+b.dataset.k));
    document.getElementById('go1').onclick = () => start(pick(L().ex1(), 10).map(q => ({ kind: 1, id: q.id })), null);
    document.getElementById('go2').onclick = () => { const l = +document.getElementById('l2').value; start(pick(L().ex2().filter(q => !l || q.level === l), 8).map(q => ({ kind: 2, id: q.id })), null); };
    document.getElementById('say').onclick = () => start(genPrices(10, 3), null);
    document.getElementById('hear').onclick = () => start(genPrices(10, 4), null);
    document.getElementById('money').onclick = moneyInfo;
    document.getElementById('voices').onclick = downloadVoices;
    document.getElementById('arw').onchange = e => { DB.arabic = e.target.checked; save(); };
    document.getElementById('rules').onclick = writingRules;
    document.getElementById('switch').onclick = () => { DB.active = null; save(); welcome(); };
    drawBoard();
  }
  async function drawBoard() {
    const el = document.getElementById('board'); if (!el) return;
    const r = remote || await pull();
    const el2 = document.getElementById('board'); if (!el2) return;
    if (!r) { el2.innerHTML = '<p class="muted">Classement indisponible hors connexion. Tes scores seront envoyés dès que tu auras du réseau.</p>'; return; }
    const list = Object.entries(r.players || {}).map(([id, x]) => Object.assign({ id }, x)).sort((a, b) => b.xp - a.xp);
    if (!list.length) { el2.innerHTML = '<p class="muted">Personne n\'a encore joué. À toi de commencer !</p>'; return; }
    el2.innerHTML = list.map((x, i) => `<div class="rank ${x.id === DB.active ? 'me' : ''}"><span class="pos">${['🥇', '🥈', '🥉'][i] || i + 1}</span>
      <span class="who2"><b>${esc(x.name)} ${LANGS[x.lang] ? LANGS[x.lang].flag : ''}</b><small>Niv. ${x.level} · ${esc(x.title || '')}</small></span>
      <span class="pts"><b>${x.xp} XP</b><small>⭐ ${x.stars} · 🔥 ${x.days}</small></span></div>`).join('');
  }

  // ================= Écrans d'information =================
  function infoPage(html) {
    app.innerHTML = `<div class="topbar"><button class="btn link" id="back">← Accueil</button></div>` + html;
    document.getElementById('back').onclick = home; bindSpeak(app); window.scrollTo(0, 0);
  }
  function moneyInfo() {
    const ex = [5, 20, 50, 100, 200].map(n => { const s = NUM.say(n); return `<tr><td><b>${n} £E</b></td><td>${esc(s.lat)}${pronLine(s.lat)}</td><td>${DB.arabic ? `<span class="ar-s" dir="rtl">${esc(s.ar)}</span>` : ''}<button class="spk" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button></td></tr>`; }).join('');
    infoPage(`<section class="card">
      <h2>L'argent en Égypte</h2>
      <p>La monnaie est la <b>livre égyptienne</b> (EGP, notée <b>LE</b> ou <b>£E</b>). Au Caire, on dit <b>gnēh</b> (جنيه). Une livre vaut 100 piastres, en égyptien <b>9irch</b> (قرش), qui se prononce <b>2irch</b>. On ne les voit presque plus que dans « nuṣṣ gnēh », une demi-livre.</p>
      <div class="label">Billets et pièces</div>
      <p>Billets de 5, 10, 20, 50, 100 et 200 livres (les billets de 10 et 20 récents sont en plastique). Pièces de 50 piastres et de 1 livre.</p>
      <div class="label">Le taux (à vérifier avant de partir)</div>
      <p>Fin octobre 2026, 1 € valait environ <b>62 £E</b> et 1 $ environ <b>56 £E</b>. Pour calculer de tête : <b>100 £E ≈ 1,60 €</b> et <b>1 000 £E ≈ 16 €</b>. Le taux bouge, car la livre flotte depuis 2024.</p>
      <div class="label">Dollar, carte ou espèces ?</div>
      <p>Les dollars sont acceptés pour certaines excursions, croisières et hôtels. Au quotidien (taxi, souk, café, petits pourboires), on paie en livres. La carte passe dans les hôtels, les grands restaurants et les billetteries des monuments, mais pas au souk ni en taxi. Retire aux distributeurs des banques et choisis toujours d'être débité en livres.</p>
      <div class="label">Le pourboire</div>
      <p>Le pourboire se dit <b>ba9chīch</b> (بقشيش), prononcé <b>ba2chīch</b>. On en donne partout : garde toujours des petits billets de 5, 10 et 20.</p>
      <div class="label">Bonne nouvelle pour un Maghrébin</div>
      <p>Pas de piège des centimes comme en Algérie : un prix annoncé est un prix en livres. « Miyya » veut vraiment dire 100 £E.</p></section>
      <section class="card"><h2>Comment on dit un prix</h2>
      <p>L'unité se dit avant la dizaine, comme chez toi. Le prix se termine par <b>gnēh</b>. Pour 2 livres, on dit <b>gnēhēn</b>.</p>
      <table class="mtable">${ex}</table>
      <div class="actions"><button class="btn primary" id="m-say">Dire un prix</button><button class="btn primary" id="m-hear">Comprendre un prix</button></div></section>
      <p class="muted">Sources du taux et des usages : Wise (taux EUR/EGP du 25/10/2026) et le guide « Money in Egypt » de Pure Nile Tours.</p>`);
    document.getElementById('m-say').onclick = () => start(genPrices(10, 3), null);
    document.getElementById('m-hear').onclick = () => start(genPrices(10, 4), null);
  }
  function writingRules() {
    infoPage(`<section class="card"><h2>La règle d'écriture</h2>
      <p>Masri écrit l'arabe en lettres latines avec les chiffres de l'arabizi, comme sur WhatsApp :</p>
      <table class="mtable"><tr><td><b>3</b></td><td>ع</td><td>3ayiz, ma3a</td></tr><tr><td><b>7</b></td><td>ح</td><td>7ammām, sa77a</td></tr>
      <tr><td><b>5</b></td><td>خ</td><td>5alāṣ, 5ubz</td></tr><tr><td><b>9</b></td><td>ق</td><td>9ahwa, ma la9itch</td></tr>
      <tr><td><b>2</b></td><td>ء (hamza)</td><td>la2, so2āl</td></tr><tr><td><b>gh · ch</b></td><td>غ · ش</td><td>ghāli · chukran</td></tr>
      <tr><td><b>g / j</b></td><td>ج</td><td>g au Caire, j au Maghreb</td></tr><tr><td><b>ṣ ḍ ṭ ẓ</b></td><td>ص ض ط ظ</td><td>lettres emphatiques</td></tr>
      <tr><td><b>ā ī ū ē ō</b></td><td>voyelles longues</td><td>māchi, fēn</td></tr></table>
      <div class="label">Le ق au Caire</div>
      <p>On écrit toujours la vraie lettre, <b>9</b>, mais au Caire elle se prononce comme un coup de glotte, <b>2</b>. L'application l'affiche sous chaque mot : <b>9ahwa</b>, se prononce <b>2ahwa</b>.</p>
      <div class="label">Les pronoms</div>
      <p>Comme en arabe classique, la conjugaison porte déjà la personne : <b>it2a55art</b> veut dire « je suis en retard » grâce au -t final. Le pronom <b>ana</b> ne sert qu'à insister. Il est obligatoire seulement dans les phrases sans verbe : <b>ana min faransa</b>.</p></section>`);
  }

  // ================= Prix générés =================
  function genPrices(n, kind, level) { const out = []; for (let i = 0; i < n; i++) out.push({ kind: kind || (Math.random() < 0.5 ? 3 : 4), num: NUM.randomPrice(level) }); return out; }

  // ================= Sessions (enregistrées à chaque réponse) =================
  function findItem(it) {
    if (it.kind === 1) return L().ex1().find(q => q.id === it.id);
    if (it.kind === 2) return L().ex2().find(q => q.id === it.id);
    return { id: 'prix-' + it.num, num: it.num };
  }
  function startStep(k) {
    const s = PATH[k];
    const a = L().ex1().filter(q => s.e1.includes(q.theme)), b = L().ex2().filter(q => s.e2.includes(q.theme));
    const nP = s.prices || 0, nB = Math.min(b.length, 4), nA = Math.min(a.length, Math.max(3, 9 - nB - nP));
    const items = pick(a, nA).map(q => ({ kind: 1, id: q.id })).concat(pick(b, nB).map(q => ({ kind: 2, id: q.id })), genPrices(nP));
    start(shuffle(items), k);
  }
  function start(items, step) {
    if (!items.length) return toast('Rien à réviser ici pour le moment.');
    S = { pid: DB.active, items, step, i: 0, score: 0, xp: 0, combo: 0, best: 0, priceRun: 0, mistakes: [] };
    persist(); render();
  }
  function persist() { DB.session = S; save(); }
  function resumeSession() { S = DB.session; if (S.doneIdx === S.i) S.i++; if (S.i >= S.items.length) return finish(); render(); }
  function topbar() {
    return `<div class="topbar"><button class="btn link" id="quit">← Accueil</button><div class="count">${S.i + 1} / ${S.items.length}</div>
      <div class="score">${S.combo >= 2 ? `<span class="combo">🔥x${S.combo}</span>` : ''}+${S.xp} XP</div></div>
      <div class="progress"><span style="width:${(S.i / S.items.length) * 100}%"></span></div>
      ${S.step != null ? `<div class="steptag">${PATH[S.step].icon} Étape ${S.step + 1} · ${esc(PATH[S.step].t)}</div>` : ''}`;
  }
  function render() {
    const it = S.items[S.i], q = findItem(it);
    if (!q) { S.i++; persist(); return S.i < S.items.length ? render() : finish(); }
    if (it.kind === 1) renderQ1(q); else if (it.kind === 2) renderQ2(q); else if (it.kind === 3) renderSay(it.num); else renderHear(it.num);
    document.getElementById('quit').onclick = () => { persist(); home(); };
    bindSpeak(app); window.scrollTo(0, 0);
  }
  // XP crédité tout de suite (pas de perte si on quitte en route)
  function answer(id, ok, firstTry) {
    const p = P();
    if (firstTry) { const r = p.progress[id] || { ok: 0, ko: 0 }; if (ok) r.ok++; else r.ko++; p.progress[id] = r; }
    let g = 0;
    if (ok && firstTry) { S.score++; S.combo++; S.best = Math.max(S.best, S.combo); g = 10 + Math.min(10, 2 * (S.combo - 1)); }
    else if (ok) g = 3;
    else if (firstTry) S.combo = 0;
    S.xp += g; p.xp += g; if (firstTry) S.doneIdx = S.i;
    const t = today(); if (p.lastDay !== t) { p.days = p.lastDay === yesterday() ? p.days + 1 : 1; p.lastDay = t; }
    if (S.best >= 5) addBadge(p, 'combo5'); if (S.best >= 10) addBadge(p, 'combo10');
    p.bestCombo = Math.max(p.bestCombo || 0, S.best); p.updated = Date.now();
    persist(); push(); refreshTop();
    return g;
  }
  const gainHtml = g => g ? `<span class="gain">+${g} XP${S.combo >= 3 ? ` · combo x${S.combo} 🔥` : ''}</span>` : '';
  function refreshTop() { const s = app.querySelector('.score'); if (s) s.innerHTML = `${S.combo >= 2 ? `<span class="combo">🔥x${S.combo}</span>` : ''}+${S.xp} XP`; }
  function nextBtn(container) {
    const b = document.getElementById('next');
    b.onclick = () => { S.i++; persist(); S.i < S.items.length ? render() : finish(); };
    b.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }
  const nextLabel = () => S.i + 1 < S.items.length ? 'Continuer' : 'Voir mon résultat';

  // ---------- Type 1 : choisir l'égyptien ----------
  function renderQ1(q) {
    S.answered = false;
    const opts = shuffle(q.options);
    app.innerHTML = topbar() + `<section class="card q"><div class="tag">${esc(q.theme)}</div>
        <div class="label">En ${L().name}</div><div class="src">${esc(q.dz)}</div>${ar(q.dzAr, L().voice)}
        <div class="fr">« ${esc(q.fr)} »</div><div class="label">Comment le dirait un Égyptien ?</div>
        <div class="opts">${opts.map((o, k) => `<div class="opt" role="button" tabindex="0" data-k="${k}"><span class="eg">${esc(o.eg)}</span>${ar(o.egAr, 'ar-EG')}</div>`).join('')}</div>
        <div id="fb"></div></section>`;
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (S.answered) return; S.answered = true;
      const o = opts[+b.dataset.k], good = opts.find(x => x.ok);
      const g = answer(q.id, o.ok, true);
      if (!o.ok) S.mistakes.push({ kind: 1, id: q.id });
      app.querySelectorAll('.opt').forEach((el, k) => { el.classList.add('done'); if (opts[k].ok) el.classList.add('good'); else if (k === +b.dataset.k) el.classList.add('bad'); });
      if (o.ok) speak(good.egAr, 'ar-EG', true);
      const fb = document.getElementById('fb');
      fb.innerHTML = `<div class="fb ${o.ok ? 'ok' : 'ko'}"><div class="verdict">${o.ok ? 'Juste !' : 'Pas tout à fait.'} ${gainHtml(g)}</div>
          <p>${esc(o.why)}</p>
          ${o.ok ? pronLine(good.eg) : `<div class="label">La bonne réponse</div><div class="eg strong">${esc(good.eg)}</div>${pronLine(good.eg)}${ar(good.egAr, 'ar-EG')}<p>${esc(good.why)}</p>`}</div>
        <div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p></div>
        <button class="btn primary" id="next">${nextLabel()}</button>`;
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
    app.innerHTML = topbar() + `<section class="card q"><div class="tag">${esc(q.theme)} · niveau ${q.level}</div>
        <div class="label">Dis en égyptien</div><div class="src">« ${esc(q.fr)} »</div>
        ${fem ? '<div class="note">Les phrases sont écrites pour un homme (3āyiz). Toi, tu diras <b>3ayza</b> (عايزة).</div>' : ''}
        <div class="label">Ta phrase</div><div class="line" id="line"></div><div class="tiles" id="tiles"></div>
        <div class="actions"><button class="btn ghost" id="clear">Effacer</button><button class="btn primary" id="check" disabled>Vérifier</button></div>
        <div id="fb"></div></section>`;
    S.optNote = opt;
    draw();
    document.getElementById('clear').onclick = () => { if (S.answered) return; S.built = []; draw(); };
    document.getElementById('check').onclick = () => check(q);
  }
  const tileHtml = (t, where) => `<button class="tile ${where}" data-k="${t.k}"><span class="eg">${esc(t.eg)}</span>${DB.arabic ? `<span class="ar-s" dir="rtl" lang="ar">${esc(t.ar)}</span>` : ''}</button>`;
  function draw() {
    const line = document.getElementById('line'), box = document.getElementById('tiles');
    line.innerHTML = S.built.length ? S.built.map(k => tileHtml(S.pool[k], 'in')).join('') : '<span class="hint">Touche les mots dans l\'ordre</span>';
    box.innerHTML = S.pool.filter(t => !S.built.includes(t.k)).map(t => tileHtml(t, 'out')).join('');
    line.querySelectorAll('.tile').forEach(el => el.onclick = () => { if (S.answered) return; S.built = S.built.filter(k => k !== +el.dataset.k); draw(); });
    box.querySelectorAll('.tile').forEach(el => el.onclick = () => { if (S.answered) return; S.built.push(+el.dataset.k); draw(); });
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
    const gloss = `<div class="gloss">${q.answer.map(w => `<div class="g"><span class="eg">${esc(w.eg)}</span>${DB.arabic ? `<span class="ar-s" dir="rtl" lang="ar">${esc(w.ar)}</span>` : ''}<span class="gl">${esc(w.gloss)}${(q.optional || []).includes(w.eg) ? ' · facultatif' : ''}</span>${spk(w.ar, 'ar-EG')}</div>`).join('')}</div>`;
    const fb = document.getElementById('fb');
    fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'ko'}"><div class="verdict">${ok ? 'Juste !' : 'Pas encore.'} ${gainHtml(g)}</div>${detail}
        <div class="label">${ok ? 'Mot à mot' : 'La bonne phrase'}</div>${gloss}${pronLine(sentence)}${S.optNote || ''}
        <button class="btn ghost listen">🔊 Écouter la phrase</button></div>
      <div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p>${q.tip ? `<p class="tip">💡 ${esc(q.tip)}</p>` : ''}</div>
      <div class="actions">${ok ? '' : '<button class="btn ghost" id="retry">Réessayer</button>'}<button class="btn primary" id="next">${nextLabel()}</button></div>`;
    S.answered = true; document.getElementById('check').disabled = true;
    document.querySelectorAll('#line .tile').forEach(el => { const t = S.pool[+el.dataset.k]; if (t.trap) el.classList.add('bad'); else if (ok) el.classList.add('good'); });
    bindSpeak(fb);
    fb.querySelector('.listen').onclick = () => speak(full, 'ar-EG');
    if (ok) speak(full, 'ar-EG', true);
    if (!ok) document.getElementById('retry').onclick = () => { S.answered = false; S.built = []; fb.innerHTML = ''; draw(); document.getElementById('line').scrollIntoView({ block: 'center' }); };
    nextBtn();
  }

  // ---------- Type 3 : dire un prix (choisir la bonne formulation) ----------
  function priceOptions(n) {
    const good = NUM.say(n), opts = [{ lat: good.lat, ok: true, why: 'C\'est la forme du Caire.' }];
    const fo = NUM.frenchOrder(n);
    if (fo) opts.push({ lat: fo.lat, why: 'La dizaine est placée avant l\'unité, à la française. En arabe, on dit l\'unité d\'abord : 5amsa w 3ichrīn = 25.' });
    const mh = NUM.maghrebHundreds(n, P().lang);
    if (mh) opts.push({ lat: mh.lat, why: `« ${mh.mag} » est la forme maghrébine. Au Caire, les centaines forment un seul mot : ${NUM.HUND[Math.floor((n % 1000) / 100)][0]}.` });
    if (/itnēn/.test(good.lat)) opts.push({ lat: good.lat.replace('itnēn', NUM.MAG[P().lang].two), why: `${NUM.MAG[P().lang].two} est le 2 maghrébin. Au Caire, on dit itnēn.` });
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
    app.innerHTML = topbar() + `<section class="card q"><div class="tag">Les prix · dire</div>
        <div class="label">Le vendeur te montre ce prix. Comment le dis-tu ?</div><div class="price">${n.toLocaleString('fr-FR')} <small>£E</small></div>
        <div class="opts">${opts.map((o, k) => `<div class="opt" role="button" tabindex="0" data-k="${k}"><span class="eg">${esc(o.lat)}</span></div>`).join('')}</div><div id="fb"></div></section>`;
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (S.answered) return; S.answered = true;
      const o = opts[+b.dataset.k], s = NUM.say(n);
      const g = answer('prix', o.ok, true); priceRun(o.ok);
      if (!o.ok) S.mistakes.push({ kind: 3, num: n });
      app.querySelectorAll('.opt').forEach((el, k) => { el.classList.add('done'); if (opts[k].ok) el.classList.add('good'); else if (k === +b.dataset.k) el.classList.add('bad'); });
      speakTokens(s.tokens, true);
      const fb = document.getElementById('fb');
      fb.innerHTML = `<div class="fb ${o.ok ? 'ok' : 'ko'}"><div class="verdict">${o.ok ? 'Juste !' : 'Pas tout à fait.'} ${gainHtml(g)}</div><p>${esc(o.why)}</p>
          ${o.ok ? '' : `<div class="label">La bonne réponse</div><div class="eg strong">${esc(s.lat)}</div>`}
          <div class="ar-row"><button class="spk" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button></div></div>
        ${priceExplain(n)}<button class="btn primary" id="next">${nextLabel()}</button>`;
      bindSpeak(fb); persist(); nextBtn();
    });
  }
  // ---------- Type 4 : comprendre un prix (écouter et taper le nombre) ----------
  function renderHear(n) {
    S.answered = false;
    const s = NUM.say(n);
    app.innerHTML = topbar() + `<section class="card q"><div class="tag">Les prix · comprendre</div>
        <div class="label">Le vendeur annonce son prix. Combien ça fait ?</div>
        <div class="hearbox"><button class="spk big" data-tokens='${esc(JSON.stringify(s.tokens))}'>🔊</button>
          <div><div class="src">${esc(s.lat)}</div>${DB.arabic ? `<div class="ar" dir="rtl">${esc(s.ar)}</div>` : ''}</div></div>
        <input class="numin" id="num" type="text" inputmode="numeric" pattern="[0-9]*" placeholder="Tape le prix en chiffres" autocomplete="off">
        <button class="btn primary" id="check">Vérifier</button><div id="fb"></div></section>`;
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
      const fb = document.getElementById('fb');
      fb.innerHTML = `<div class="fb ${ok ? 'ok' : 'ko'}"><div class="verdict">${ok ? 'Juste !' : 'Pas tout à fait.'} ${gainHtml(g)}</div>
          ${ok ? '' : `<p>Tu as tapé ${v.toLocaleString('fr-FR')}, le vendeur a dit <b>${n.toLocaleString('fr-FR')} £E</b>.</p>`}</div>
        ${priceExplain(n)}<button class="btn primary" id="next">${nextLabel()}</button>`;
      bindSpeak(fb); persist(); nextBtn();
    };
    document.getElementById('check').onclick = go;
    inp.onkeydown = e => { if (e.key === 'Enter') go(); };
  }
  function priceRun(ok) { S.priceRun = ok ? (S.priceRun || 0) + 1 : 0; if (S.priceRun >= 10) addBadge(P(), 'money'); }

  // ================= Fin de série =================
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
        : `<div class="bigstars"><span>★</span><span>★</span><span>★</span></div><p>Il faut ${Math.round(PASS * 100)} % de bonnes réponses pour valider l'étape. Tu y es presque, recommence !</p>`;
    }
    const perfect = ratio === 1 ? 15 : 0;
    p.xp += bonus + perfect; S.xp += bonus + perfect; p.sessions++;
    addBadge(p, 'first', got); if (ratio === 1) addBadge(p, 'perfect', got);
    if (p.days >= 3) addBadge(p, 'days3', got); if (p.days >= 7) addBadge(p, 'days7', got);
    const done = Object.values(p.path).filter(x => x.stars > 0).length;
    if (done >= 5) addBadge(p, 'half', got); if (done >= PATH.length) addBadge(p, 'path', got);
    if (p.xp >= 1000) addBadge(p, 'xp1000', got);
    p.updated = Date.now(); DB.session = null; save(); push();
    const lvUp = levelOf(p.xp) > before;
    const msg = ratio === 1 ? 'Parfait, tu parles comme au Caire.' : ratio >= 0.7 ? 'Très bien, encore quelques réflexes à prendre.' : ratio >= 0.4 ? 'Ça vient. Tes erreurs reviendront plus souvent pour les fixer.' : `Normal au début : les réflexes ${L().adj} sont tenaces.`;
    const mistakes = S.mistakes.slice(), step = S.step;
    const label = m => { const q = findItem(m); if (m.kind === 1) return q.dz + ' → ' + q.options.find(o => o.ok).eg; if (m.kind === 2) return q.fr + ' → ' + q.answer.map(w => w.eg).join(' '); return m.num.toLocaleString('fr-FR') + ' £E → ' + NUM.say(m.num).lat; };
    app.innerHTML = `<section class="card end">${starsMsg}<div class="big">${S.score} / ${n}</div><p class="lead">${msg}</p>
        <div class="xpwin">+${S.xp} XP${bonus ? ` <small>(dont ${bonus} pour les étoiles)</small>` : ''}${perfect ? ` <small>(+15 sans faute)</small>` : ''}</div>
        ${lvUp ? `<div class="levelup">🎉 Niveau ${levelOf(p.xp) + 1} : tu es maintenant « ${esc(title(p))} » !</div>` : ''}
        ${got.length ? `<div class="label">Nouveaux badges</div><div class="badges">${got.map(id => `<div class="badge got"><span>${BADGES[id].i}</span><b>${esc(BADGES[id].t)}</b></div>`).join('')}</div>` : ''}
        ${mistakes.length ? `<div class="label">À revoir</div><ul class="rev">${mistakes.map(m => `<li>${esc(label(m))}</li>`).join('')}</ul><button class="btn primary" id="redo">Refaire mes erreurs</button>` : ''}
        ${step != null ? `<button class="btn ${mistakes.length ? 'ghost' : 'primary'}" id="again">Rejouer l'étape</button>` : ''}
        <button class="btn gold" id="share">Défier quelqu'un avec mon score</button>
        <button class="btn ghost" id="home">← Retour à l'accueil</button></section>`;
    if (mistakes.length) document.getElementById('redo').onclick = () => start(shuffle(mistakes), null);
    if (step != null) document.getElementById('again').onclick = () => startStep(step);
    document.getElementById('share').onclick = shareScore;
    document.getElementById('home').onclick = home;
    window.scrollTo(0, 0);
  }
  function shareScore() {
    const p = P(), url = location.href.split('?')[0].split('#')[0];
    const txt = `${p.name} est niveau ${levelOf(p.xp) + 1} (« ${title(p)} ») sur Masri : ${p.xp} XP et ⭐ ${totalStars(p)} étoiles. À toi de faire mieux !`;
    if (navigator.share) navigator.share({ title: 'Masri', text: txt, url }).catch(() => {});
    else { try { navigator.clipboard.writeText(txt + ' ' + url); toast('Message copié, colle-le dans WhatsApp.'); } catch (e) { toast(txt); } }
  }

  // ================= Démarrage =================
  pull().then(() => { if (!S && !document.getElementById('np-name')) (P() ? home() : welcome()); if (DB.dirty) push(); });
  P() ? home() : welcome();
  if ('serviceWorker' in navigator && /^(https:|http:\/\/localhost)/.test(location.href)) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
