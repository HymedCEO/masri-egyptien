/* Masri — entraînement à l'arabe égyptien (algérien → égyptien) */
(function () {
  'use strict';

  // ---------- Stockage (progression) ----------
  const KEY = 'masri-progress-v1';
  const SETTINGS = 'masri-settings-v1';
  function load(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  let progress = load(KEY, {});            // id -> {ok, ko, last}
  let settings = load(SETTINGS, { arabic: true });
  if (!settings.lang) settings.lang = 'dz';

  function record(id, ok) {
    const p = progress[id] || { ok: 0, ko: 0, last: 0 };
    if (ok) p.ok++; else p.ko++;
    p.last = Date.now();
    progress[id] = p;
    save(KEY, progress);
  }

  // Poids : les items ratés ou jamais vus reviennent plus souvent
  function weight(id) {
    const p = progress[id];
    if (!p) return 3;
    const w = 1 + p.ko * 2 - p.ok * 0.7;
    return Math.max(0.3, Math.min(6, w));
  }
  function pickSession(items, n) {
    const pool = items.slice();
    const out = [];
    while (out.length < n && pool.length) {
      const total = pool.reduce((s, q) => s + weight(q.id), 0);
      let r = Math.random() * total;
      let i = 0;
      for (; i < pool.length; i++) { r -= weight(pool[i].id); if (r <= 0) break; }
      out.push(pool.splice(Math.min(i, pool.length - 1), 1)[0]);
    }
    return out;
  }
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

  const LANGS = {
    dz: { name: 'algérien', adj: 'algériens', ex1: () => window.EX1 || [], ex2: () => window.EX2 || [] },
    ma: { name: 'marocain', adj: 'marocains', ex1: () => window.EX1_MA || [], ex2: () => window.EX2_MA || [] }
  };
  const L = () => LANGS[settings.lang] || LANGS.dz;
  const EX1d = () => L().ex1();
  const EX2d = () => L().ex2();
  const app = document.getElementById('app');

  // ---------- État de session ----------
  let S = null; // { kind, items, i, score, mistakes, answered, built, pool }

  function themesOf(items) { return Array.from(new Set(items.map(q => q.theme))); }

  // ---------- Accueil ----------
  function home() {
    S = null;
    const stat = items => {
      const seen = items.filter(q => progress[q.id]);
      const mastered = items.filter(q => { const p = progress[q.id]; return p && p.ok > p.ko && p.ok >= 2; });
      return { total: items.length, seen: seen.length, mastered: mastered.length };
    };
    const EX1 = EX1d(), EX2 = EX2d();
    const s1 = stat(EX1), s2 = stat(EX2);
    const themeOpts = items => ['Tous les thèmes'].concat(themesOf(items)).map(t => `<option>${esc(t)}</option>`).join('');
    app.innerHTML = `
      <header class="hero">
        <div class="arch">
          <div class="calli" lang="ar" dir="rtl">مصري</div>
          <h1>Masri</h1>
          <div class="eyebrow">L'arabe du Caire</div>
        </div>
        <p class="lead">Tu parles ${L().name}, entraîne-toi à parler comme au Caire.</p>
        <div class="orn" aria-hidden="true"><span>✦</span></div>
      </header>

      <div class="seg" role="tablist" aria-label="Ma langue">
        <span class="seg-l">Je parle</span>
        <button class="seg-b ${settings.lang === 'dz' ? 'on' : ''}" data-l="dz">🇩🇿 Algérien</button>
        <button class="seg-b ${settings.lang === 'ma' ? 'on' : ''}" data-l="ma">🇲🇦 Marocain</button>
      </div>

      <section class="card ex">
        <div class="ex-num">Exercice 1</div>
        <h2>Du ${L().name} à l'égyptien</h2>
        <p>On te donne une phrase en ${L().name}, tu choisis comment un Égyptien la dirait.</p>
        <div class="meter"><span style="width:${s1.total ? (s1.mastered / s1.total * 100) : 0}%"></span></div>
        <div class="meta">${s1.mastered} maîtrisés sur ${s1.total} · ${s1.seen} déjà vus</div>
        <label class="field">Thème <select id="t1">${themeOpts(EX1)}</select></label>
        <button class="btn primary" id="go1">Commencer (10 questions)</button>
      </section>

      <section class="card ex">
        <div class="ex-num">Exercice 2</div>
        <h2>Construire une phrase en égyptien</h2>
        <p>On te donne une phrase en français, tu la construis avec les bons mots, dans le bon ordre.</p>
        <div class="meter"><span style="width:${s2.total ? (s2.mastered / s2.total * 100) : 0}%"></span></div>
        <div class="meta">${s2.mastered} maîtrisées sur ${s2.total} · ${s2.seen} déjà vues</div>
        <div class="row">
          <label class="field">Niveau <select id="l2"><option value="0">Tous</option><option value="1">1 · simple</option><option value="2">2 · moyen</option><option value="3">3 · avancé</option></select></label>
          <label class="field">Thème <select id="t2">${themeOpts(EX2)}</select></label>
        </div>
        <button class="btn primary" id="go2">Commencer (8 phrases)</button>
      </section>

      <section class="card small">
        <label class="switch"><input type="checkbox" id="ar" ${settings.arabic ? 'checked' : ''}> Afficher l'écriture arabe</label>
        <button class="btn ghost" id="reset">Remettre la progression à zéro</button>
      </section>`;
    document.getElementById('go1').onclick = () => {
      const t = document.getElementById('t1').value;
      const items = t === 'Tous les thèmes' ? EX1 : EX1.filter(q => q.theme === t);
      startEx1(items);
    };
    document.getElementById('go2').onclick = () => {
      const t = document.getElementById('t2').value, l = +document.getElementById('l2').value;
      let items = EX2.filter(q => (t === 'Tous les thèmes' || q.theme === t) && (!l || q.level === l));
      if (!items.length) { alert('Aucune phrase pour ce filtre.'); return; }
      startEx2(items);
    };
    app.querySelectorAll('.seg-b').forEach(b => b.onclick = () => { settings.lang = b.dataset.l; save(SETTINGS, settings); home(); });
    document.getElementById('ar').onchange = e => { settings.arabic = e.target.checked; save(SETTINGS, settings); };
    document.getElementById('reset').onclick = () => { if (confirm('Effacer toute ta progression ?')) { progress = {}; save(KEY, progress); home(); } };
  }

  function topbar() {
    return `<div class="topbar"><button class="btn link" id="quit">← Accueil</button>
      <div class="count">${S.i + 1} / ${S.items.length}</div>
      <div class="score">✓ ${S.score}</div></div>
      <div class="progress"><span style="width:${(S.i / S.items.length) * 100}%"></span></div>`;
  }
  function bindQuit() { document.getElementById('quit').onclick = home; }
  const ar = t => settings.arabic && t ? `<div class="ar" dir="rtl" lang="ar">${esc(t)}</div>` : '';

  // ---------- Exercice 1 ----------
  function startEx1(items) {
    S = { kind: 1, items: pickSession(items, Math.min(10, items.length)), i: 0, score: 0, mistakes: [] };
    renderEx1();
  }
  function renderEx1() {
    const q = S.items[S.i];
    S.answered = false;
    const opts = shuffle(q.options);
    app.innerHTML = topbar() + `
      <section class="card q">
        <div class="tag">${esc(q.theme)}</div>
        <div class="label">En ${L().name}</div>
        <div class="src">${esc(q.dz)}</div>${ar(q.dzAr)}
        <div class="fr">« ${esc(q.fr)} »</div>
        <div class="label">Comment le dirait un Égyptien ?</div>
        <div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="eg">${esc(o.eg)}</span>${ar(o.egAr)}</button>`).join('')}</div>
        <div id="fb"></div>
      </section>`;
    bindQuit();
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      if (S.answered) return;
      S.answered = true;
      const o = opts[+b.dataset.k];
      const good = opts.find(x => x.ok);
      record(q.id, o.ok);
      if (o.ok) S.score++; else S.mistakes.push(q);
      app.querySelectorAll('.opt').forEach((el, k) => {
        el.disabled = true;
        if (opts[k].ok) el.classList.add('good');
        else if (k === +b.dataset.k) el.classList.add('bad');
      });
      document.getElementById('fb').innerHTML = `
        <div class="fb ${o.ok ? 'ok' : 'ko'}">
          <div class="verdict">${o.ok ? 'Juste !' : 'Pas tout à fait.'}</div>
          <p>${esc(o.why)}</p>
          ${o.ok ? '' : `<div class="label">La bonne réponse</div><div class="eg strong">${esc(good.eg)}</div>${ar(good.egAr)}<p>${esc(good.why)}</p>`}
        </div>
        <div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p></div>
        <button class="btn primary" id="next">${S.i + 1 < S.items.length ? 'Question suivante' : 'Voir mon score'}</button>`;
      document.getElementById('next').onclick = next;
      document.getElementById('next').scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
  }

  // ---------- Exercice 2 ----------
  function startEx2(items) {
    S = { kind: 2, items: pickSession(items, Math.min(8, items.length)), i: 0, score: 0, mistakes: [] };
    renderEx2();
  }
  function renderEx2() {
    const q = S.items[S.i];
    S.answered = false;
    S.firstTry = true;
    const tiles = shuffle(q.answer.map(w => ({ eg: w.eg, ar: w.ar, trap: null })).concat(q.traps.map(t => ({ eg: t.eg, ar: t.ar, trap: t }))));
    tiles.forEach((t, k) => t.k = k);
    S.pool = tiles; S.built = [];
    app.innerHTML = topbar() + `
      <section class="card q">
        <div class="tag">${esc(q.theme)} · niveau ${q.level}</div>
        <div class="label">Dis en égyptien</div>
        <div class="src">« ${esc(q.fr)} »</div>
        <div class="label">Ta phrase</div>
        <div class="line" id="line"><span class="hint">Touche les mots dans l'ordre</span></div>
        <div class="tiles" id="tiles"></div>
        <div class="actions">
          <button class="btn ghost" id="clear">Effacer</button>
          <button class="btn primary" id="check" disabled>Vérifier</button>
        </div>
        <div id="fb"></div>
      </section>`;
    bindQuit();
    drawTiles();
    document.getElementById('clear').onclick = () => { if (S.answered) return; S.built = []; drawTiles(); };
    document.getElementById('check').onclick = checkEx2;
  }
  function drawTiles() {
    const line = document.getElementById('line'), box = document.getElementById('tiles');
    line.innerHTML = S.built.length ? S.built.map(k => tileHtml(S.pool[k], 'in')).join('') : '<span class="hint">Touche les mots dans l\'ordre</span>';
    box.innerHTML = S.pool.filter(t => !S.built.includes(t.k)).map(t => tileHtml(t, 'out')).join('');
    line.querySelectorAll('.tile').forEach(el => el.onclick = () => { if (S.answered) return; S.built = S.built.filter(k => k !== +el.dataset.k); drawTiles(); });
    box.querySelectorAll('.tile').forEach(el => el.onclick = () => { if (S.answered) return; S.built.push(+el.dataset.k); drawTiles(); });
    document.getElementById('check').disabled = !S.built.length || S.answered;
  }
  function tileHtml(t, where) {
    return `<button class="tile ${where}" data-k="${t.k}"><span class="eg">${esc(t.eg)}</span>${settings.arabic ? `<span class="ar-s" dir="rtl" lang="ar">${esc(t.ar)}</span>` : ''}</button>`;
  }
  function checkEx2() {
    const q = S.items[S.i];
    const built = S.built.map(k => S.pool[k]);
    const words = built.map(t => t.eg);
    const target = q.answer.map(w => w.eg);
    const accepted = [target].concat(q.alternatives || []);
    const ok = accepted.some(a => a.length === words.length && a.every((w, i) => w === words[i]));
    const traps = built.filter(t => t.trap).map(t => t.trap);
    const missing = q.answer.filter(w => !words.includes(w.eg));
    const sameWords = !traps.length && !missing.length;

    if (S.firstTry) { record(q.id, ok); if (ok) S.score++; else S.mistakes.push(q); }
    S.firstTry = false;

    let detail = '';
    if (!ok) {
      if (traps.length) detail += `<div class="label">Les mots pièges que tu as pris</div>` + traps.map(t => `<p><b>${esc(t.eg)}</b> : ${esc(t.why)}</p>`).join('');
      if (missing.length) detail += `<div class="label">Il te manque</div><p>${missing.map(w => `<b>${esc(w.eg)}</b> (${esc(w.gloss)})`).join(', ')}</p>`;
      if (sameWords) detail += `<p>Tu as les bons mots, mais <b>l'ordre</b> n'est pas celui d'un Égyptien.</p>`;
    }
    const gloss = `<div class="gloss">${q.answer.map(w => `<div class="g"><span class="eg">${esc(w.eg)}</span>${settings.arabic ? `<span class="ar-s" dir="rtl" lang="ar">${esc(w.ar)}</span>` : ''}<span class="gl">${esc(w.gloss)}</span></div>`).join('')}</div>`;
    const canRetry = !ok;
    document.getElementById('fb').innerHTML = `
      <div class="fb ${ok ? 'ok' : 'ko'}">
        <div class="verdict">${ok ? 'Juste !' : 'Pas encore.'}</div>
        ${detail}
        <div class="label">${ok ? 'Mot à mot' : 'La bonne phrase'}</div>
        ${gloss}
      </div>
      <div class="rule"><div class="label">La règle</div><p>${esc(q.rule)}</p>${q.tip ? `<p class="tip">💡 ${esc(q.tip)}</p>` : ''}</div>
      <div class="actions">
        ${canRetry ? '<button class="btn ghost" id="retry">Réessayer</button>' : ''}
        <button class="btn primary" id="next">${S.i + 1 < S.items.length ? 'Phrase suivante' : 'Voir mon score'}</button>
      </div>`;
    S.answered = true;
    document.getElementById('check').disabled = true;
    document.querySelectorAll('.tile').forEach(el => {
      const t = S.pool[+el.dataset.k];
      if (el.classList.contains('in')) { if (t.trap) el.classList.add('bad'); else if (ok) el.classList.add('good'); }
    });
    if (canRetry) document.getElementById('retry').onclick = () => { S.answered = false; S.built = []; document.getElementById('fb').innerHTML = ''; drawTiles(); document.getElementById('line').scrollIntoView({ block: 'center' }); };
    document.getElementById('next').onclick = next;
    document.getElementById('next').scrollIntoView({ behavior: 'smooth', block: 'end' });
  }

  // ---------- Fin de session ----------
  function next() {
    S.i++;
    if (S.i < S.items.length) { S.kind === 1 ? renderEx1() : renderEx2(); window.scrollTo(0, 0); return; }
    const pct = Math.round(S.score / S.items.length * 100);
    const msg = pct === 100 ? 'Parfait, tu parles comme au Caire.' : pct >= 70 ? 'Très bien, encore quelques réflexes à prendre.' : pct >= 40 ? 'Ça vient. Refais une série, les erreurs reviendront plus souvent.' : `Normal au début : les réflexes ${L().adj} sont tenaces. Refais une série.`;
    const mistakes = S.mistakes.slice();
    const kind = S.kind;
    app.innerHTML = `
      <section class="card end">
        <div class="big">${S.score} / ${S.items.length}</div>
        <p class="lead">${msg}</p>
        ${mistakes.length ? `<div class="label">À revoir</div><ul class="rev">${mistakes.map(q => `<li>${esc(kind === 1 ? q.dz + ' → ' + q.options.find(o => o.ok).eg : q.fr + ' → ' + q.answer.map(w => w.eg).join(' '))}</li>`).join('')}</ul>
        <button class="btn primary" id="redo">Refaire seulement mes erreurs</button>` : ''}
        <button class="btn ${mistakes.length ? 'ghost' : 'primary'}" id="again">Nouvelle série</button>
        <button class="btn link" id="home">← Accueil</button>
      </section>`;
    if (mistakes.length) document.getElementById('redo').onclick = () => { S = { kind, items: shuffle(mistakes), i: 0, score: 0, mistakes: [] }; kind === 1 ? renderEx1() : renderEx2(); };
    document.getElementById('again').onclick = () => kind === 1 ? startEx1(EX1d()) : startEx2(EX2d());
    document.getElementById('home').onclick = home;
    window.scrollTo(0, 0);
  }

  home();

  // Hors ligne (PWA) : uniquement en https ou localhost
  if ('serviceWorker' in navigator && /^(https:|http:\/\/localhost)/.test(location.href)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
