/* Masri — l'arabe égyptien pour qui parle algérien ou marocain
   Profils locaux, XP, niveaux, séries de jours, badges, parcours et lecture audio. */
(function () {
  'use strict';

  // ================= Stockage =================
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
    return { id, name, lang, g, xp: 0, days: 0, lastDay: null, bestCombo: 0, sessions: 0, progress: {}, path: {}, badges: [] };
  }

  // ================= Données =================
  const LANGS = {
    dz: { name: 'algérien', adj: 'algériens', flag: '🇩🇿', voice: 'ar-DZ', ex1: () => window.EX1 || [], ex2: () => window.EX2 || [] },
    ma: { name: 'marocain', adj: 'marocains', flag: '🇲🇦', voice: 'ar-MA', ex1: () => window.EX1_MA || [], ex2: () => window.EX2_MA || [] }
  };
  const L = () => LANGS[(P() && P().lang) || 'dz'];

  // Parcours : chaque étape mélange les deux exercices sur des thèmes proches
  const PATH = [
    { t: 'Les politesses', icon: '🤝', e1: ['Politesse'], e2: ['Politesse'] },
    { t: 'Poser des questions', icon: '❓', e1: ['Questions'], e2: ['Rencontres'] },
    { t: 'Les chiffres', icon: '🔢', e1: ['Chiffres'], e2: [] },
    { t: 'Au souk', icon: '🧺', e1: ['Souk et prix'], e2: ['Souk et prix'] },
    { t: 'Au restaurant', icon: '🍽️', e1: ['Restaurant'], e2: ['Restaurant et café'] },
    { t: 'En taxi', icon: '🚕', e1: ['Transport'], e2: ['Transport'] },
    { t: "À l'hôtel", icon: '🛏️', e1: ['Hôtel'], e2: ['Hôtel'] },
    { t: 'Trouver son chemin', icon: '🧭', e1: ['Directions'], e2: ['Directions'] },
    { t: 'Les verbes du voyage', icon: '🏛️', e1: ['Verbes'], e2: ['Visites'] },
    { t: 'Parler comme au Caire', icon: '👑', e1: ['Conjugaison'], e2: ['Santé et imprévus'] }
  ];
  const PASS = 0.7;

  // Niveaux
  const LEVELS = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500];
  const TITLES = {
    m: ['Touriste fraîchement débarqué', 'Touriste curieux', 'Voyageur', 'Habitué du souk', 'As du marchandage', 'Ami des Cairotes', 'Presque Cairote', 'Cairote d\'adoption', 'Ibn el-balad'],
    f: ['Touriste fraîchement débarquée', 'Touriste curieuse', 'Voyageuse', 'Habituée du souk', 'As du marchandage', 'Amie des Cairotes', 'Presque Cairote', 'Cairote d\'adoption', 'Bint el-balad']
  };
  function levelOf(xp) { let l = 0; while (l + 1 < LEVELS.length && xp >= LEVELS[l + 1]) l++; return l; }
  function title(p) { return TITLES[p.g === 'f' ? 'f' : 'm'][levelOf(p.xp)]; }

  // Badges
  const BADGES = {
    first: { i: '🌱', t: 'Premier pas', d: 'Terminer une première série.' },
    perfect: { i: '💯', t: 'Sans faute', d: 'Finir une série sans aucune erreur.' },
    combo5: { i: '🔥', t: 'Combo x5', d: 'Cinq bonnes réponses d\'affilée.' },
    combo10: { i: '☄️', t: 'Combo x10', d: 'Dix bonnes réponses d\'affilée.' },
    days3: { i: '📅', t: 'Trois jours', d: 'Jouer trois jours de suite.' },
    days7: { i: '🗓️', t: 'Une semaine', d: 'Jouer sept jours de suite.' },
    half: { i: '🐪', t: 'Mi-parcours', d: 'Valider cinq étapes du parcours.' },
    path: { i: '🏆', t: 'Parcours terminé', d: 'Valider les dix étapes.' },
    stars: { i: '⭐', t: 'Collectionneur d\'étoiles', d: 'Obtenir 20 étoiles.' },
    xp1000: { i: '💎', t: '1 000 XP', d: 'Gagner 1 000 points d\'expérience.' }
  };
  function addBadge(p, id, got) { if (!p.badges.includes(id)) { p.badges.push(id); got.push(id); } }

  // ================= Outils =================
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  function today() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function yesterday() { const d = new Date(Date.now() - 864e5); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function weight(id) {
    const r = P().progress[id];
    if (!r) return 3;
    return Math.max(0.3, Math.min(6, 1 + r.ko * 2 - r.ok * 0.7));
  }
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
  function record(id, ok) {
    const p = P(), r = p.progress[id] || { ok: 0, ko: 0 };
    if (ok) r.ok++; else r.ko++;
    p.progress[id] = r; save();
  }
  function stepItems(k) {
    const s = PATH[k];
    const a = L().ex1().filter(q => s.e1.includes(q.theme)).map(q => ({ kind: 1, q }));
    const b = L().ex2().filter(q => s.e2.includes(q.theme)).map(q => ({ kind: 2, q }));
    return { a, b };
  }
  function stepUnlocked(k) { return k === 0 || (P().path[k - 1] && P().path[k - 1].stars > 0); }
  function totalStars(p) { return Object.values(p.path).reduce((s, x) => s + (x.stars || 0), 0); }

  // ================= Voix (synthèse vocale du téléphone) =================
  let voices = [];
  function loadVoices() { try { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; } catch (e) { voices = []; } }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function voiceFor(lang) {
    const ar = voices.filter(v => /^ar/i.test(v.lang));
    const norm = l => l.replace('_', '-').toLowerCase();
    return ar.find(v => norm(v.lang) === lang.toLowerCase()) ||
      (lang !== 'ar-EG' && ar.find(v => /ar-(ma|dz|tn|ly)/i.test(norm(v.lang)))) ||
      ar.find(v => norm(v.lang) === 'ar-eg') || ar.find(v => norm(v.lang) === 'ar-sa') || ar[0] || null;
  }
  let lastSpoken = '', lastAt = 0, current = null, watchdog = null;
  const NO_AR = 'Aucune voix arabe sur ce téléphone. Android : Paramètres › Accessibilité › Synthèse vocale › Moteur Google › Installer les données vocales › Arabe. iPhone : Réglages › Accessibilité › Contenu énoncé › Voix › Arabe.';
  function speak(text, lang, quiet) {
    if (!text) return;
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { if (!quiet) toast('La lecture audio n\'est pas disponible sur ce navigateur. Ouvre l\'application dans Chrome (Android) ou Safari (iPhone).'); return; }
    const synth = window.speechSynthesis;
    loadVoices();
    const v = voiceFor(lang);
    if (!v && voices.length) { if (!quiet) toast(NO_AR); return; }
    const now = Date.now();
    const slow = text === lastSpoken && now - lastAt < 4000;   // deuxième appui = plus lent
    lastSpoken = text; lastAt = now;
    const go = () => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = v ? v.lang : 'ar';
      if (v) u.voice = v;
      u.rate = slow ? 0.6 : 0.9;
      u.volume = 1;
      let started = false;
      u.onstart = () => { started = true; clearTimeout(watchdog); };
      u.onerror = e => { clearTimeout(watchdog); if (!quiet && e.error !== 'interrupted' && e.error !== 'canceled') toast('Lecture impossible (' + e.error + '). ' + (e.error === 'language-unavailable' || e.error === 'voice-unavailable' ? NO_AR : 'Vérifie que le son du téléphone est activé.')); };
      current = u;                       // garde une référence : Chrome peut sinon « perdre » la phrase
      synth.resume();                    // Chrome Android reste parfois en pause
      synth.speak(u);
      clearTimeout(watchdog);
      watchdog = setTimeout(() => {
        if (!started && !quiet) toast(voices.length ? 'Le téléphone n\'a rien lu. Vérifie que le son est activé (sur iPhone, le bouton silencieux coupe aussi la voix).' : NO_AR);
      }, 2500);
    };
    // Bug Chrome : couper puis relancer tout de suite fait échouer la nouvelle lecture
    if (synth.speaking || synth.pending) { synth.cancel(); setTimeout(go, 150); } else go();
  }
  function voiceReport() {
    loadVoices();
    const ar = voices.filter(v => /^ar/i.test(v.lang));
    if (!window.speechSynthesis) return 'Ce navigateur ne propose pas de synthèse vocale.';
    if (!voices.length) return 'Le téléphone n\'a encore annoncé aucune voix. Réessaie dans quelques secondes.';
    if (!ar.length) return NO_AR;
    const v = voiceFor('ar-EG');
    return `${ar.length} voix arabe${ar.length > 1 ? 's' : ''} trouvée${ar.length > 1 ? 's' : ''}. Utilisée : ${v.name} (${v.lang}).`;
  }
  const spk = (text, lang) => text ? `<button class="spk" data-say="${esc(text)}" data-lang="${lang}" aria-label="Écouter">🔊</button>` : '';
  function bindSpeak(root) {
    (root || document).querySelectorAll('.spk').forEach(b => b.onclick = e => { e.stopPropagation(); speak(b.dataset.say, b.dataset.lang); });
  }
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

  // ================= Écran : qui es-tu ? =================
  function welcome() {
    S = null;
    const existing = Object.values(DB.profiles);
    const presetCards = PRESETS.map(pr => {
      const p = DB.profiles[pr.id];
      return `<button class="who" data-id="${pr.id}">
        <span class="who-flag">${LANGS[pr.lang].flag}</span>
        <span class="who-name">${esc(pr.name)}</span>
        <span class="who-sub">${p ? `Niveau ${levelOf(p.xp) + 1} · ${p.xp} XP` : 'Parle ' + LANGS[pr.lang].name}</span>
      </button>`;
    }).join('');
    const others = existing.filter(p => !PRESETS.some(pr => pr.id === p.id)).map(p => `
      <button class="who" data-id="${p.id}"><span class="who-flag">${LANGS[p.lang].flag}</span><span class="who-name">${esc(p.name)}</span><span class="who-sub">Niveau ${levelOf(p.xp) + 1} · ${p.xp} XP</span></button>`).join('');
    app.innerHTML = `
      <header class="hero">
        <div class="arch"><div class="calli" lang="ar" dir="rtl">مصري</div><h1>Masri</h1><div class="eyebrow">L'arabe du Caire</div></div>
        <div class="orn" aria-hidden="true"><span>✦</span></div>
      </header>
      <section class="card intro">
        <h2>Ahlan wa sahlan !</h2>
        <p>Masri t'apprend à parler comme au Caire en partant de <b>ta</b> langue, l'algérien ou le marocain. Tu suis un parcours en dix étapes, tu gagnes des points, des étoiles et des badges, et après chaque réponse tu as l'explication de grammaire.</p>
        <p class="muted">Pas de compte : ta progression reste sur ton téléphone.</p>
      </section>
      <h3 class="sec">Qui es-tu ?</h3>
      <div class="whos">${presetCards}${others}</div>
      <button class="btn ghost" id="other">Je suis quelqu'un d'autre</button>
      <div id="newp"></div>`;
    app.querySelectorAll('.who').forEach(b => b.onclick = () => {
      const id = b.dataset.id;
      if (!DB.profiles[id]) { const pr = PRESETS.find(x => x.id === id); DB.profiles[id] = newProfile(id, pr.name, pr.lang, pr.g); }
      DB.active = id; save(); home();
    });
    document.getElementById('other').onclick = () => {
      document.getElementById('newp').innerHTML = `
        <section class="card">
          <label class="field">Ton prénom <input id="np-name" maxlength="20" autocomplete="off"></label>
          <label class="field">Ta langue <select id="np-lang"><option value="dz">🇩🇿 Algérien</option><option value="ma">🇲🇦 Marocain</option></select></label>
          <label class="field">Pour les titres et les accords <select id="np-g"><option value="m">Je suis un homme</option><option value="f">Je suis une femme</option></select></label>
          <button class="btn primary" id="np-go">C'est parti</button>
        </section>`;
      document.getElementById('np-go').onclick = () => {
        const name = document.getElementById('np-name').value.trim();
        if (!name) return toast('Écris ton prénom.');
        const id = 'p' + Date.now();
        DB.profiles[id] = newProfile(id, name, document.getElementById('np-lang').value, document.getElementById('np-g').value);
        DB.active = id; save(); home();
      };
    };
  }

  // ================= Écran : accueil du joueur =================
  function home() {
    S = null;
    const p = P(); if (!p) return welcome();
    const lv = levelOf(p.xp), next = LEVELS[lv + 1], cur = LEVELS[lv];
    const pct = next ? Math.round((p.xp - cur) / (next - cur) * 100) : 100;
    const streak = p.lastDay === today() || p.lastDay === yesterday() ? p.days : 0;
    const stars = totalStars(p);
    const steps = PATH.map((s, k) => {
      const st = p.path[k], open = stepUnlocked(k);
      const starStr = [0, 1, 2].map(i => `<span class="${st && st.stars > i ? 'on' : ''}">★</span>`).join('');
      return `<button class="step ${open ? '' : 'locked'} ${st && st.stars ? 'done' : ''}" data-k="${k}" ${open ? '' : 'disabled'}>
        <span class="step-n">${open ? s.icon : '🔒'}</span>
        <span class="step-t"><span class="step-k">Étape ${k + 1}</span>${esc(s.t)}</span>
        <span class="stars">${starStr}</span>
      </button>`;
    }).join('');
    app.innerHTML = `
      <header class="mini">
        <div class="calli sm" lang="ar" dir="rtl">مصري</div>
        <div><div class="hello">Ahlan, ${esc(p.name)} ${L().flag}</div><div class="ttl">${esc(title(p))}</div></div>
      </header>
      <section class="card stats">
        <div class="lvl"><span class="lvl-n">Niv. ${lv + 1}</span><div class="meter"><span style="width:${pct}%"></span></div><span class="xp">${p.xp} XP</span></div>
        <div class="kpis">
          <div><b>🔥 ${streak}</b><span>jour${streak > 1 ? 's' : ''} d'affilée</span></div>
          <div><b>⭐ ${stars}</b><span>étoiles sur 30</span></div>
          <div><b>🏅 ${p.badges.length}</b><span>badges</span></div>
        </div>
        ${next ? `<div class="meta">Encore ${next - p.xp} XP pour devenir « ${esc(TITLES[p.g === 'f' ? 'f' : 'm'][lv + 1])} ».</div>` : '<div class="meta">Niveau maximum atteint, bravo !</div>'}
      </section>

      <h3 class="sec">Ton parcours</h3>
      <div class="path">${steps}</div>

      <h3 class="sec">Entraînement libre</h3>
      <section class="card ex">
        <div class="ex-num">Exercice 1</div>
        <h2>Du ${L().name} à l'égyptien</h2>
        <p>Une phrase en ${L().name}, tu choisis comment un Égyptien la dirait.</p>
        <button class="btn primary" id="go1">10 questions au hasard</button>
      </section>
      <section class="card ex">
        <div class="ex-num">Exercice 2</div>
        <h2>Construire une phrase</h2>
        <p>Une phrase en français, tu la construis en égyptien avec les bons mots.</p>
        <label class="field">Niveau <select id="l2"><option value="0">Tous</option><option value="1">1 · simple</option><option value="2">2 · moyen</option><option value="3">3 · avancé</option></select></label>
        <button class="btn primary" id="go2">8 phrases au hasard</button>
      </section>

      <h3 class="sec">Tes badges</h3>
      <div class="badges">${Object.entries(BADGES).map(([id, b]) => `<div class="badge ${p.badges.includes(id) ? 'got' : ''}" title="${esc(b.d)}"><span>${b.i}</span><b>${esc(b.t)}</b><small>${esc(b.d)}</small></div>`).join('')}</div>

      <section class="card small">
        <button class="btn gold" id="share">Défier quelqu'un avec mon score</button>
        <label class="switch"><input type="checkbox" id="arw" ${DB.arabic ? 'checked' : ''}> Afficher l'écriture arabe</label>
        <button class="btn ghost" id="voice">Tester la voix arabe 🔊</button>
        <button class="btn ghost" id="switch">Changer de joueur</button>
      </section>`;
    app.querySelectorAll('.step').forEach(b => b.onclick = () => startStep(+b.dataset.k));
    document.getElementById('go1').onclick = () => start(pick(L().ex1(), 10).map(q => ({ kind: 1, q })), null);
    document.getElementById('go2').onclick = () => {
      const l = +document.getElementById('l2').value;
      start(pick(L().ex2().filter(q => !l || q.level === l), 8).map(q => ({ kind: 2, q })), null);
    };
    document.getElementById('arw').onchange = e => { DB.arabic = e.target.checked; save(); };
    document.getElementById('voice').onclick = () => { speak('أهلاً وسهلاً، إزيك؟', 'ar-EG'); setTimeout(() => toast(voiceReport()), 300); };
    document.getElementById('switch').onclick = () => { DB.active = null; save(); welcome(); };
    document.getElementById('share').onclick = shareScore;
  }

  function shareScore() {
    const p = P();
    const txt = `${p.name} est niveau ${levelOf(p.xp) + 1} (« ${title(p)} ») sur Masri : ${p.xp} XP, ⭐ ${totalStars(p)} étoiles et ${p.badges.length} badges. À toi de faire mieux !`;
    const url = location.href.split('#')[0];
    if (navigator.share) navigator.share({ title: 'Masri', text: txt, url }).catch(() => {});
    else { try { navigator.clipboard.writeText(txt + ' ' + url); toast('Message copié, colle-le dans WhatsApp.'); } catch (e) { toast(txt); } }
  }

  // ================= Sessions =================
  function startStep(k) {
    const { a, b } = stepItems(k);
    const nA = b.length ? Math.min(a.length, 5) : Math.min(a.length, 8);
    const nB = Math.min(b.length, 4);
    const items = shuffle(pick(a.map(x => x.q), nA).map(q => ({ kind: 1, q })).concat(pick(b.map(x => x.q), nB).map(q => ({ kind: 2, q }))));
    start(items, k);
  }
  function start(items, step) {
    if (!items.length) return toast('Rien à réviser ici pour le moment.');
    S = { items, step, i: 0, score: 0, xp: 0, combo: 0, best: 0, mistakes: [] };
    render();
  }
  function topbar() {
    return `<div class="topbar"><button class="btn link" id="quit">← Quitter</button>
      <div class="count">${S.i + 1} / ${S.items.length}</div>
      <div class="score">${S.combo >= 2 ? `<span class="combo">🔥x${S.combo}</span>` : ''}+${S.xp} XP</div></div>
      <div class="progress"><span style="width:${(S.i / S.items.length) * 100}%"></span></div>
      ${S.step != null ? `<div class="steptag">${PATH[S.step].icon} Étape ${S.step + 1} · ${esc(PATH[S.step].t)}</div>` : ''}`;
  }
  function render() {
    const it = S.items[S.i];
    it.kind === 1 ? renderQ1(it.q) : renderQ2(it.q);
    document.getElementById('quit').onclick = home;
    bindSpeak(app);
    window.scrollTo(0, 0);
  }
  function gain(first) {
    let g = 0;
    if (first) { S.combo++; S.best = Math.max(S.best, S.combo); g = 10 + Math.min(10, 2 * (S.combo - 1)); }
    else g = 3;
    S.xp += g;
    return g;
  }
  const gainHtml = g => g ? `<span class="gain">+${g} XP${S.combo >= 3 ? ` · combo x${S.combo} 🔥` : ''}</span>` : '';

  // ---------- Question type 1 : choisir l'égyptien ----------
  function renderQ1(q) {
    S.answered = false;
    const opts = shuffle(q.options);
    app.innerHTML = topbar() + `
      <section class="card q">
        <div class="tag">${esc(q.theme)}</div>
        <div class="label">En ${L().name}</div>
        <div class="src">${esc(q.dz)}</div>${ar(q.dzAr, L().voice)}
        <div class="fr">« ${esc(q.fr)} »</div>
        <div class="label">Comment le dirait un Égyptien ?</div>
        <div class="opts">${opts.map((o, k) => `<div class="opt" role="button" tabindex="0" data-k="${k}"><span class="eg">${esc(o.eg)}</span>${ar(o.egAr, 'ar-EG')}</div>`).join('')}</div>
        <div id="fb"></div>
      </section>`;
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (S.answered) return;
      S.answered = true;
      const o = opts[+b.dataset.k], good = opts.find(x => x.ok);
      record(q.id, o.ok);
      let g = 0;
      if (o.ok) { S.score++; g = gain(true); } else { S.combo = 0; S.mistakes.push({ kind: 1, q }); }
      app.querySelectorAll('.opt').forEach((el, k) => {
        el.classList.add('done');
        if (opts[k].ok) el.classList.add('good'); else if (k === +b.dataset.k) el.classList.add('bad');
      });
      if (o.ok) speak(good.egAr, 'ar-EG', true);
      document.getElementById('fb').innerHTML = `
        <div class="fb ${o.ok ? 'ok' : 'ko'}">
          <div class="verdict">${o.ok ? 'Juste !' : 'Pas tout à fait.'} ${gainHtml(g)}</div>
          <p>${esc(o.why)}</p>
          ${o.ok ? '' : `<div class="label">La bonne réponse</div><div class="eg strong">${esc(good.eg)}</div>${ar(good.egAr, 'ar-EG')}<p>${esc(good.why)}</p>`}
        </div>
        <div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p></div>
        <button class="btn primary" id="next">${S.i + 1 < S.items.length ? 'Continuer' : 'Voir mon résultat'}</button>`;
      bindSpeak(document.getElementById('fb'));
      document.getElementById('next').onclick = next;
      refreshTop();
      document.getElementById('next').scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
  }
  function refreshTop() { const s = app.querySelector('.score'); if (s) s.innerHTML = `${S.combo >= 2 ? `<span class="combo">🔥x${S.combo}</span>` : ''}+${S.xp} XP`; }

  // ---------- Question type 2 : construire la phrase ----------
  function renderQ2(q) {
    S.answered = false; S.first = true;
    const tiles = shuffle(q.answer.map(w => ({ eg: w.eg, ar: w.ar, trap: null })).concat(q.traps.map(t => ({ eg: t.eg, ar: t.ar, trap: t }))));
    tiles.forEach((t, k) => t.k = k);
    S.pool = tiles; S.built = [];
    const fem = P().g === 'f' && q.answer.some(w => /ʿāyiz|ʿayzīn/.test(w.eg));
    app.innerHTML = topbar() + `
      <section class="card q">
        <div class="tag">${esc(q.theme)} · niveau ${q.level}</div>
        <div class="label">Dis en égyptien</div>
        <div class="src">« ${esc(q.fr)} »</div>
        ${fem ? '<div class="note">Les phrases sont écrites pour un homme (ʿāyiz). Toi, tu diras <b>ʿayza</b> (عايزة).</div>' : ''}
        <div class="label">Ta phrase</div>
        <div class="line" id="line"></div>
        <div class="tiles" id="tiles"></div>
        <div class="actions"><button class="btn ghost" id="clear">Effacer</button><button class="btn primary" id="check" disabled>Vérifier</button></div>
        <div id="fb"></div>
      </section>`;
    draw();
    document.getElementById('clear').onclick = () => { if (S.answered) return; S.built = []; draw(); };
    document.getElementById('check').onclick = () => check(q);
  }
  function tileHtml(t, where) {
    return `<button class="tile ${where}" data-k="${t.k}"><span class="eg">${esc(t.eg)}</span>${DB.arabic ? `<span class="ar-s" dir="rtl" lang="ar">${esc(t.ar)}</span>` : ''}</button>`;
  }
  function draw() {
    const line = document.getElementById('line'), box = document.getElementById('tiles');
    line.innerHTML = S.built.length ? S.built.map(k => tileHtml(S.pool[k], 'in')).join('') : '<span class="hint">Touche les mots dans l\'ordre</span>';
    box.innerHTML = S.pool.filter(t => !S.built.includes(t.k)).map(t => tileHtml(t, 'out')).join('');
    line.querySelectorAll('.tile').forEach(el => el.onclick = () => { if (S.answered) return; S.built = S.built.filter(k => k !== +el.dataset.k); draw(); });
    box.querySelectorAll('.tile').forEach(el => el.onclick = () => { if (S.answered) return; S.built.push(+el.dataset.k); draw(); });
    document.getElementById('check').disabled = !S.built.length || S.answered;
  }
  function check(q) {
    const built = S.built.map(k => S.pool[k]), words = built.map(t => t.eg), target = q.answer.map(w => w.eg);
    const ok = [target].concat(q.alternatives || []).some(a => a.length === words.length && a.every((w, i) => w === words[i]));
    const traps = built.filter(t => t.trap).map(t => t.trap);
    const missing = q.answer.filter(w => !words.includes(w.eg));
    let g = 0;
    if (S.first) { record(q.id, ok); if (ok) { S.score++; g = gain(true); } else { S.combo = 0; S.mistakes.push({ kind: 2, q }); } }
    else if (ok) g = gain(false);
    S.first = false;
    let detail = '';
    if (!ok) {
      if (traps.length) detail += `<div class="label">Les mots pièges que tu as pris</div>` + traps.map(t => `<p><b>${esc(t.eg)}</b> : ${esc(t.why)}</p>`).join('');
      if (missing.length) detail += `<div class="label">Il te manque</div><p>${missing.map(w => `<b>${esc(w.eg)}</b> (${esc(w.gloss)})`).join(', ')}</p>`;
      if (!traps.length && !missing.length) detail += `<p>Tu as les bons mots, mais <b>l'ordre</b> n'est pas celui d'un Égyptien.</p>`;
    }
    const full = q.answer.map(w => w.ar).join(' ');
    const gloss = `<div class="gloss">${q.answer.map(w => `<div class="g"><span class="eg">${esc(w.eg)}</span>${DB.arabic ? `<span class="ar-s" dir="rtl" lang="ar">${esc(w.ar)}</span>` : ''}<span class="gl">${esc(w.gloss)}</span>${spk(w.ar, 'ar-EG')}</div>`).join('')}</div>`;
    document.getElementById('fb').innerHTML = `
      <div class="fb ${ok ? 'ok' : 'ko'}">
        <div class="verdict">${ok ? 'Juste !' : 'Pas encore.'} ${gainHtml(g)}</div>
        ${detail}
        <div class="label">${ok ? 'Mot à mot' : 'La bonne phrase'}</div>
        ${gloss}
        <button class="btn ghost listen" data-say="${esc(full)}">🔊 Écouter la phrase</button>
      </div>
      <div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p>${q.tip ? `<p class="tip">💡 ${esc(q.tip)}</p>` : ''}</div>
      <div class="actions">${ok ? '' : '<button class="btn ghost" id="retry">Réessayer</button>'}
        <button class="btn primary" id="next">${S.i + 1 < S.items.length ? 'Continuer' : 'Voir mon résultat'}</button></div>`;
    S.answered = true;
    document.getElementById('check').disabled = true;
    document.querySelectorAll('#line .tile').forEach(el => { const t = S.pool[+el.dataset.k]; if (t.trap) el.classList.add('bad'); else if (ok) el.classList.add('good'); });
    const fb = document.getElementById('fb');
    bindSpeak(fb);
    fb.querySelector('.listen').onclick = () => speak(full, 'ar-EG');
    if (ok) speak(full, 'ar-EG', true);
    if (!ok) document.getElementById('retry').onclick = () => { S.answered = false; S.built = []; fb.innerHTML = ''; draw(); document.getElementById('line').scrollIntoView({ block: 'center' }); };
    document.getElementById('next').onclick = next;
    refreshTop();
    document.getElementById('next').scrollIntoView({ behavior: 'smooth', block: 'end' });
  }

  // ================= Fin de série =================
  function next() {
    S.i++;
    if (S.i < S.items.length) return render();
    const p = P(), n = S.items.length, ratio = S.score / n, got = [];
    const lvBefore = levelOf(p.xp);
    let bonus = 0, starsMsg = '';
    if (S.step != null) {
      const stars = ratio >= 1 ? 3 : ratio >= 0.85 ? 2 : ratio >= PASS ? 1 : 0;
      const prev = p.path[S.step] || { stars: 0, best: 0 };
      if (stars > prev.stars) bonus = (stars - prev.stars) * 20;
      p.path[S.step] = { stars: Math.max(prev.stars, stars), best: Math.max(prev.best, Math.round(ratio * 100)) };
      starsMsg = stars ? `<div class="bigstars">${[0, 1, 2].map(i => `<span class="${stars > i ? 'on' : ''}">★</span>`).join('')}</div>
        <p>${S.step + 1 < PATH.length && (!prev.stars) ? `Étape validée, l'étape ${S.step + 2} « ${esc(PATH[S.step + 1].t)} » est débloquée !` : 'Étape validée.'}</p>`
        : `<div class="bigstars">${'<span>★</span>'.repeat(3)}</div><p>Il faut ${Math.round(PASS * 100)} % de bonnes réponses pour valider l'étape. Tu y es presque, recommence !</p>`;
    }
    const perfectBonus = ratio === 1 ? 15 : 0;
    S.xp += bonus + perfectBonus;
    p.xp += S.xp; p.sessions++;
    p.bestCombo = Math.max(p.bestCombo, S.best);
    const t = today();
    if (p.lastDay !== t) { p.days = p.lastDay === yesterday() ? p.days + 1 : 1; p.lastDay = t; }
    addBadge(p, 'first', got);
    if (ratio === 1) addBadge(p, 'perfect', got);
    if (S.best >= 5) addBadge(p, 'combo5', got);
    if (S.best >= 10) addBadge(p, 'combo10', got);
    if (p.days >= 3) addBadge(p, 'days3', got);
    if (p.days >= 7) addBadge(p, 'days7', got);
    const done = Object.values(p.path).filter(x => x.stars > 0).length;
    if (done >= 5) addBadge(p, 'half', got);
    if (done >= PATH.length) addBadge(p, 'path', got);
    if (totalStars(p) >= 20) addBadge(p, 'stars', got);
    if (p.xp >= 1000) addBadge(p, 'xp1000', got);
    save();
    const lvUp = levelOf(p.xp) > lvBefore;
    const msg = ratio === 1 ? 'Parfait, tu parles comme au Caire.' : ratio >= 0.7 ? 'Très bien, encore quelques réflexes à prendre.' : ratio >= 0.4 ? 'Ça vient. Tes erreurs reviendront plus souvent pour les fixer.' : `Normal au début : les réflexes ${L().adj} sont tenaces.`;
    const mistakes = S.mistakes.slice(), step = S.step;
    app.innerHTML = `
      <section class="card end">
        ${starsMsg}
        <div class="big">${S.score} / ${n}</div>
        <p class="lead">${msg}</p>
        <div class="xpwin">+${S.xp} XP${bonus ? ` <small>(dont ${bonus} pour les étoiles)</small>` : ''}${perfectBonus ? ` <small>(+15 sans faute)</small>` : ''}</div>
        ${lvUp ? `<div class="levelup">🎉 Niveau ${levelOf(p.xp) + 1} : tu es maintenant « ${esc(title(p))} » !</div>` : ''}
        ${got.length ? `<div class="label">Nouveaux badges</div><div class="badges">${got.map(id => `<div class="badge got"><span>${BADGES[id].i}</span><b>${esc(BADGES[id].t)}</b></div>`).join('')}</div>` : ''}
        ${mistakes.length ? `<div class="label">À revoir</div><ul class="rev">${mistakes.map(m => `<li>${esc(m.kind === 1 ? m.q.dz + ' → ' + m.q.options.find(o => o.ok).eg : m.q.fr + ' → ' + m.q.answer.map(w => w.eg).join(' '))}</li>`).join('')}</ul>
          <button class="btn primary" id="redo">Refaire mes erreurs</button>` : ''}
        ${step != null ? `<button class="btn ${mistakes.length ? 'ghost' : 'primary'}" id="again">Rejouer l'étape</button>` : ''}
        <button class="btn ghost" id="home">← Retour à l'accueil</button>
      </section>`;
    if (mistakes.length) document.getElementById('redo').onclick = () => start(shuffle(mistakes), null);
    if (step != null) document.getElementById('again').onclick = () => startStep(step);
    document.getElementById('home').onclick = home;
    window.scrollTo(0, 0);
  }

  // ================= Démarrage =================
  P() ? home() : welcome();
  if ('serviceWorker' in navigator && /^(https:|http:\/\/localhost)/.test(location.href)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
