// Masri · effets : passage de niveau plein écran, réactions des avatars, épisodes de la guerre du couscous.
// Indépendant de app.js : on lui passe les données, il gère l'affichage. Utilise window.AVATARS s'il est chargé.
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const FLAG = { dz: '🇩🇿', ma: '🇲🇦' };
  const COLORS = { dz: ['#006233', '#ffffff', '#d21034', '#e0a526'], ma: ['#c1272d', '#006233', '#e0a526', '#c1272d'] };
  // l'avatar d'un joueur : Hymed (algérien) ou Myriam (marocaine) ; repli emoji si les dessins ne sont pas chargés
  const whoOf = lang => lang === 'vendeur' ? 'vendeur' : lang === 'ma' ? 'myriam' : 'hymed';
  function av(lang, mood, full, cls) {
    const A = window.AVATARS, who = whoOf(lang);
    if (A && A.svg) { try { return `<div class="fxav ${cls || ''}" data-lang="${lang}" data-mood="${mood}">${A.svg(who, mood, { full: !!full })}</div>`; } catch (e) { /* repli */ } }
    const E = { neutre: '🙂', content: '😄', fier: '🤩', triste: '😢', moqueur: '😏', danse: '💃', surpris: '😮', concentre: '🤔' };
    return `<div class="fxav emo ${cls || ''}">${who === 'myriam' && mood === 'danse' ? '💃' : mood === 'danse' ? '🕺' : E[mood] || '🙂'}</div>`;
  }
  const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function buzz(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { } }
  // petit carillon joué par le navigateur (aucun fichier à télécharger)
  let ac;
  function chime(notes) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      const t0 = ac.currentTime + 0.02;
      notes.forEach(([f, t, d, v]) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0 + t); g.gain.linearRampToValueAtTime(v || 0.18, t0 + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + t + d);
        o.connect(g).connect(ac.destination); o.start(t0 + t); o.stop(t0 + t + d + 0.05);
      });
    } catch (e) { }
  }
  const confetti = (lang, n) => `<div class="fxconf" aria-hidden="true">${Array.from({ length: n }, (_, k) => {
    const c = COLORS[lang] || COLORS.dz;
    return `<i style="left:${(k * 37) % 100}%;background:${c[k % c.length]};animation-delay:${((k * 7) % 20) / 20}s;animation-duration:${2.2 + ((k * 13) % 10) / 10}s;--dx:${((k * 53) % 120) - 60}px;--r:${(k * 71) % 720}deg;width:${6 + k % 5}px;height:${10 + (k * 3) % 8}px"></i>`;
  }).join('')}</div>`;
  function overlay(cls, html) {
    const o = document.createElement('div'); o.className = 'fxo ' + cls; o.innerHTML = html;
    document.body.appendChild(o); requestAnimationFrame(() => o.classList.add('in'));
    return o;
  }
  function close(o, done) { if (!o || o.closing) return; o.closing = true; o.classList.remove('in'); o.classList.add('out'); setTimeout(() => { o.remove(); done && done(); }, 320); }

  // ---------- Passage de niveau ----------
  // d = { from, to, title, lang, rivalLang, rivalName, line, next }
  function levelUp(d) {
    return new Promise(res => {
      const o = overlay('fxlv', `<div class="fxrays"></div>${confetti(d.lang, 70)}
        <div class="fxlv-c">
          <div class="fxlv-k">Niveau</div>
          <div class="fxlv-n"><span class="old">${d.from}</span><span class="new">${d.to}</span></div>
          <div class="fxlv-t">« ${esc(d.title)} »</div>
          <div class="fxlv-av">${av(d.lang, 'fier', false, 'me av-pop')}${d.rivalLang ? av(d.rivalLang, 'surpris', false, 'riv') : ''}</div>
          ${d.line ? `<div class="fxlv-q"><b>${esc(d.rivalName || '')}</b> ${esc(d.line)}</div>` : ''}
          <div class="fxlv-bar"><span></span></div>
          ${d.next ? `<div class="fxlv-s">Prochain : « ${esc(d.next)} »</div>` : ''}
          <button class="btn gold fxlv-go">Yalla, on continue ! ${FLAG[d.lang] || ''}</button>
        </div>`);
      const end = () => close(o, res);
      o.querySelector('.fxlv-go').onclick = end;
      setTimeout(() => { o.onclick = e => { if (!e.target.closest('.fxlv-go')) end(); }; }, 1600);
      // le compteur bascule, « boum », puis le titre tombe comme un tampon
      setTimeout(() => { o.classList.add('flip'); buzz([40, 50, 40, 50, 160]); chime([[523, 0, .25], [659, .12, .25], [784, .24, .3], [1047, .38, .7, .22]]); }, reduce() ? 0 : 750);
      setTimeout(() => o.classList.add('stamp'), reduce() ? 0 : 1250);
      setTimeout(() => { o.classList.add('riv'); const r = o.querySelector('.fxav.riv'); if (r && window.AVATARS) r.innerHTML = window.AVATARS.svg(whoOf(d.rivalLang), 'moqueur', {}); }, reduce() ? 0 : 2300);
    });
  }

  // ---------- Réaction d'un avatar pendant la série ----------
  // d = { lang, mood, anim: 'enter-dance' | 'pop', text }
  let rx;
  function react(d) {
    if (document.querySelector('.fxrun')) return;
    if (rx) rx.remove();
    const el = document.createElement('div'); el.className = 'fxrx ' + (d.anim || 'pop') + (d.side === 'left' ? ' left' : '') + (d.full ? ' full' : '');
    el.innerHTML = av(d.lang, d.mood, !!d.full, d.anim === 'enter-dance' ? 'av-dance' : d.anim === 'shoulders' ? 'av-shoulders' : 'av-pop') + (d.text ? `<div class="fxrx-b">${esc(d.text)}</div>` : '');
    document.body.appendChild(el); rx = el;
    setTimeout(() => { el.classList.add('bye'); setTimeout(() => el.remove(), 500); }, (d.ms || 2600) * 1.4);
  }

  // ---------- Traversée de l'écran (course avec le drapeau, etc.) ----------
  // d = { lang, mood: 'court', rtl, text, ms }
  function runAcross(d) {
    if (rx) { rx.remove(); rx = null; } document.querySelectorAll('.fxrun').forEach(x => x.remove());
    const el = document.createElement('div'); el.className = 'fxrun' + (d.rtl ? ' rtl' : '');
    let svg = '';
    try { svg = window.AVATARS ? window.AVATARS.svg(whoOf(d.lang), d.mood || 'court', { full: true, cls: 'av-run-across' + (d.rtl ? ' rtl' : '') }) : ''; } catch (e) { }
    el.innerHTML = `<div class="fxrun-a">${svg || `<div class="fxav emo">${d.lang === 'ma' ? '🇲🇦' : '🇩🇿'}🏃</div>`}</div>${d.text ? `<div class="fxrun-t">${esc(d.text)}</div>` : ''}`;
    document.body.appendChild(el);
    chime([[523, 0, .1, .1], [659, .1, .1, .1], [784, .2, .1, .1], [1047, .3, .3, .12]]); buzz([15, 30, 15, 30, 15]);
    setTimeout(() => el.remove(), Math.max(3900, (d.ms || 2600) * 1.4));
  }
  // une pose ponctuelle (couscous, thé, boude, facepalm, dort…) qui apparaît en bas de l'écran
  function pose(d) { react({ lang: d.lang, mood: d.mood, anim: 'pop', text: d.text, ms: d.ms || 2600, full: true }); }

  // ---------- Épisode de la guerre du couscous ----------
  // d = { n, total, title, text, lang, rivalLang, meName, rivalName, meXp, rivalXp, auto }
  function episode(d) {
    return new Promise(res => {
      const has = d.rivalName != null, diff = (d.meXp || 0) - (d.rivalXp || 0), tot = Math.max(1, (d.meXp || 0) + (d.rivalXp || 0));
      // le plat glisse vers celui qui mène (en XP)
      const pos = has ? Math.round(50 - Math.max(-42, Math.min(42, diff / tot * 100))) : 50;
      const own = !has ? '' : diff > 0 ? `Le couscous est ${d.lang === 'ma' ? 'marocain' : 'algérien'}… pour l'instant` : diff < 0 ? `Le couscous est ${d.rivalLang === 'ma' ? 'marocain' : 'algérien'}… pour l'instant` : 'Égalité : le couscous est coupé en deux';
      // Technique propre à la guerre du couscous : une vieille télé qui s'allume (ligne → écran), neige, générique,
      // texte qui s'écrit à la machine, et le plat qui glisse depuis la dernière position vers la nouvelle
      const from = d.prevPos != null ? d.prevPos : 50;
      const o = overlay('fxep crt', `<div class="fxep-c">
          <div class="fxep-snow"></div>
          <div class="fxep-gen"><small>Précédemment dans…</small><b>La guerre<br>du couscous</b><i>🥘</i></div>
          <div class="fxep-tv"><span class="rec">● EN DIRECT DU CAIRE</span><span>ÉP. ${d.n}/${d.total}</span></div>
          <div class="fxep-arena">
            <div class="side l">${av(d.lang, diff >= 0 ? 'fier' : 'concentre', false)}<b>${FLAG[d.lang] || ''} ${esc(d.meName)}</b>${has ? `<small>${d.meXp} XP</small>` : ''}</div>
            <div class="mid"><div class="rope"><span class="plate" style="left:${from}%">🥘</span></div><em>${esc(own)}</em></div>
            ${has ? `<div class="side r">${av(d.rivalLang, diff <= 0 ? 'moqueur' : 'triste', false)}<b>${esc(d.rivalName)} ${FLAG[d.rivalLang] || ''}</b><small>${d.rivalXp} XP</small></div>` : ''}
          </div>
          <div class="fxep-k">Épisode ${d.n}</div>
          <h3>${esc(d.title)}</h3>
          <p class="fxep-t"><span class="typed"></span><span class="caret">▌</span><span class="rest">${esc(d.text)}</span></p>
          <div class="fxep-s">🚕 Raconté par 3am̌ Sayed, arbitre autoproclamé</div>
          <button class="btn primary fxep-go">${d.n < d.total ? 'À suivre… (épisode ' + (d.n + 1) + ' après ta prochaine série)' : 'Fin de la saison ! On recommence ?'}</button>
        </div>`);
      const R = reduce(), T = d.text, typed = o.querySelector('.typed'), rest = o.querySelector('.rest');
      // bruit de télé (souffle) puis petit générique
      try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const len = ac.sampleRate * 0.5, b = ac.createBuffer(1, len, ac.sampleRate), x = b.getChannelData(0); for (let k = 0; k < len; k++) x[k] = (Math.random() * 2 - 1) * (1 - k / len) * 0.12; const src = ac.createBufferSource(); src.buffer = b; src.connect(ac.destination); src.start(); } catch (e) { }
      setTimeout(() => chime([[330, 0, .14, .1], [392, .14, .14, .1], [494, .28, .14, .1], [659, .42, .5, .14]]), R ? 0 : 900);
      let k = 0, typing;
      const finish = () => { clearInterval(typing); typed.textContent = T; rest.textContent = ''; o.classList.add('typed-done'); };
      setTimeout(() => {
        o.classList.add('live');
        const pl = o.querySelector('.plate'); if (pl) setTimeout(() => { pl.style.left = pos + '%'; }, 250);
        if (R) return finish();
        rest.textContent = T; // garde la hauteur finale (texte invisible) pour que rien ne bouge
        typing = setInterval(() => { k += 2; typed.textContent = T.slice(0, k); rest.textContent = T.slice(k); if (k >= T.length) finish(); }, 22);
      }, R ? 0 : 1900);
      o.querySelector('.fxep-t').onclick = finish;
      o.querySelector('.fxep-go').onclick = () => { finish(); close(o, res); };
    });
  }

  // ---------- Fin de série : le ticket du taxi de 3am̌ Sayed ----------
  // Technique propre : un compteur de taxi imprime un ticket ligne par ligne (cliquetis d'imprimante),
  // les chiffres du total roulent comme un compteur kilométrique, les avatars passent la tête par le bas.
  // d = { rows:[{ok,dt}], score, n, xp, grade, line, lang, rivalLang, rivalName, rmood, combo, fast, extra:[[icône, texte, valeur]], mount }
  // Avec d.mount : le ticket est l'écran de fin lui-même (pas d'overlay) ; la promesse se résout quand l'impression est finie.
  function ticket(d) {
    return new Promise(res => {
      const R = reduce(), fmt = t => t < 10 ? t.toFixed(1).replace('.', ',') + ' s' : Math.round(t) + ' s';
      const odo = (v, w) => `<span class="odo" data-v="${v}">${String(v).padStart(w, '0').split('').map(c => `<span class="dg"><span class="col">${'0123456789'.split('').map(x => `<i>${x}</i>`).join('')}</span><b hidden>${c}</b></span>`).join('')}</span>`;
      const two = d.rows.length > 8;
      const html = `<div class="fxtk-c">
          <div class="tkmeter"><span class="taxi">🚕 TAXI DU CAIRE</span><span class="led">${odo(d.score, 2)}<small>/${d.n}</small></span></div>
          <div class="slot"></div>
          <div class="paper"><div class="roll">
            <div class="tk-h">L'ADDITION, S'IL VOUS PLAÎT<br><small>Le Caire · ${new Date().toLocaleDateString('fr-FR')}</small></div>
            <div class="tk-rows ${two ? 'two' : ''}">${d.rows.map((r, i) => `<div class="tk-r ${r.ok ? 'ok' : 'ko'}"><span>${two ? 'Q' : 'Question '}${i + 1}</span><span class="dots"></span><span>${fmt(r.dt)}</span><b>${r.ok ? '✓' : '✗'}</b></div>`).join('')}</div>
            <div class="tk-sep"></div>
            ${d.combo > 1 ? `<div class="tk-r x"><span>🔥 Meilleur combo</span><span class="dots"></span><b>x${d.combo}</b></div>` : ''}
            ${d.fast ? `<div class="tk-r x"><span>⚡ Réponses éclair</span><span class="dots"></span><b>${d.fast}</b></div>` : ''}
            ${(d.extra || []).map(([i2, t, v]) => `<div class="tk-r x"><span>${i2} ${esc(t)}</span><span class="dots"></span><b>${esc(v)}</b></div>`).join('')}
            <div class="tk-t"><span>TOTAL</span><span>+${odo(d.xp, String(d.xp).length)} XP</span></div>
            <div class="tk-g">${esc(d.grade)}</div>
            ${d.rivalLang ? `<div class="tk-sig">${av(d.rivalLang, d.rmood, false, 'sayav')}<div><small>Visé par ${esc(d.rivalName || '')} ${FLAG[d.rivalLang] || ''}</small>${d.line ? `<em>« ${esc(d.line)} »</em>` : ''}</div></div>` : ''}
          </div></div>
        </div>`;
      let o;
      if (d.mount) { o = document.createElement('div'); o.className = 'fxtk inline in'; o.innerHTML = html; d.mount.appendChild(o); }
      else { o = overlay('fxtk', html.replace(/<\/div>\s*$/, '<button class="btn gold fxtk-go">La suite →</button></div>')); }
      const roll = o.querySelector('.roll'), lines = [...roll.querySelectorAll('.tk-h, .tk-r, .tk-sep, .tk-t, .tk-g, .tk-sig')];
      lines.forEach(x => x.classList.add('hid'));
      let i = 0, t, fin = false;
      const rollOdo = () => o.querySelectorAll('.odo').forEach(od => od.querySelectorAll('.dg').forEach((dg, k) => { const c = +dg.querySelector('b').textContent; const col = dg.querySelector('.col'); col.style.transitionDelay = (k * 0.12) + 's'; col.style.transform = `translateY(-${c * 10}%)`; }));
      const done = () => { if (fin) return; fin = true; clearInterval(t); lines.forEach(x => x.classList.remove('hid')); o.classList.add('done'); rollOdo(); if (d.mount) setTimeout(res, 2600); };
      const step = () => {
        if (i >= lines.length) { chime([[784, 0, .12, .12], [988, .1, .12, .12], [1319, .2, .5, .16]]); buzz([20, 40, 60]); return done(); }
        const el = lines[i++]; el.classList.remove('hid');
        // cliquetis d'imprimante + note qui monte sur ✓, note grave sur ✗
        if (el.classList.contains('ok')) { chime([[440 + i * 40, 0, .08, .08]]); buzz(8); }
        else if (el.classList.contains('ko')) chime([[150, 0, .12, .12]]);
        else chime([[2000, 0, .02, .03]]);
      };
      if (R) done(); else { setTimeout(() => { o.classList.add('printing'); t = setInterval(step, 230); }, 350); }
      o.querySelector('.paper').onclick = done;
      const go = o.querySelector('.fxtk-go'); if (go) go.onclick = () => { done(); close(o, res); };
    });
  }

  // ---------- Glisser-déposer un avatar : il panique, et quand on le lâche il tombe ----------
  const PANIC = ['Aaaah ! Lâche-moi !', 'Au secours !', 'Pas les lunettes !', 'Ya lahwi !', 'Je vais le dire à ta mère !', 'Repose-moi !'];
  function grab(src, ev) {
    if (!window.AVATARS || src.dataset.dragging) return;
    const lang = src.dataset.lang, who = whoOf(lang), r = src.getBoundingClientRect(), size = Math.max(84, Math.min(120, r.width * 1.5));
    ev.preventDefault(); src.dataset.dragging = '1'; src.style.visibility = 'hidden';
    const el = document.createElement('div'); el.className = 'fxdrag';
    el.style.width = el.style.height = size + 'px';
    el.innerHTML = `<div class="fxdrag-b">${PANIC[Math.floor(Math.random() * PANIC.length)]}</div>${window.AVATARS.svg(who, 'surpris', {})}`;
    document.body.appendChild(el); buzz(20); chime([[880, 0, .06, .08], [990, .07, .06, .08]]);
    let x = ev.clientX - size / 2, y = ev.clientY - size * 0.35, vx = 0, vy = 0, lt = performance.now(), lx = ev.clientX, ly = ev.clientY;
    const place = () => { el.style.transform = `translate(${x}px,${y}px) rotate(${Math.max(-25, Math.min(25, vx / 40))}deg)`; };
    place();
    const move = e => { const t = performance.now(), dt = Math.max(1, t - lt); vx = (e.clientX - lx) / dt * 1000; vy = (e.clientY - ly) / dt * 1000; lx = e.clientX; ly = e.clientY; lt = t; x = e.clientX - size / 2; y = e.clientY - size * 0.35; place(); };
    const up = () => {
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      const block = e => { e.stopPropagation(); e.preventDefault(); }; addEventListener('click', block, { capture: true, once: true }); setTimeout(() => removeEventListener('click', block, { capture: true }), 400);
      el.classList.add('fall'); el.querySelector('.fxdrag-b').remove();
      const floor = innerHeight - size * 0.95, W = innerWidth - size; let bounces = 0, last = performance.now(), rot = 0;
      vx = Math.max(-1500, Math.min(1500, vx)); vy = Math.max(-1500, Math.min(1500, vy));
      const step = now => {
        const dt = Math.min(0.033, (now - last) / 1000); last = now;
        vy += 2600 * dt; x += vx * dt; y += vy * dt; rot += vx * dt * 0.6;
        if (x < 0) { x = 0; vx = -vx * 0.5; } if (x > W) { x = W; vx = -vx * 0.5; }
        if (y > floor) { y = floor; bounces++; vy = -vy * 0.42; vx *= 0.7; buzz(bounces === 1 ? 40 : 15); chime([[110 + 40 / bounces, 0, .12, .14]]);
          if (bounces === 1) { el.innerHTML = window.AVATARS.svg(who, 'triste', {}) + '<div class="fxstars">💫</div>'; }
          if (Math.abs(vy) < 160 || bounces > 3) {
            el.style.transform = `translate(${x}px,${y}px) rotate(${(rot % 360 + 360) % 360 > 180 ? 0 : 0}deg)`; el.classList.add('ko');
            setTimeout(() => { el.classList.add('bye'); setTimeout(() => { el.remove(); delete src.dataset.dragging; src.style.visibility = ''; src.classList.remove('av-pop'); void src.offsetWidth; src.classList.add('av-pop'); }, 400); }, 1300);
            return;
          } }
        el.style.transform = `translate(${x}px,${y}px) rotate(${rot}deg)`;
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  }
  document.addEventListener('pointerdown', e => { const a = e.target.closest && e.target.closest('.sayav, .fxtk .peek .fxav'); if (a && a.dataset.lang) grab(a, e); });

  window.MASRI_FX = { levelUp, react, episode, ticket, runAcross, pose, whoOf, av };
})();
