// Masri · effets : passage de niveau plein écran, réactions des avatars, épisodes de la guerre du couscous.
// Indépendant de app.js : on lui passe les données, il gère l'affichage. Utilise window.AVATARS s'il est chargé.
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const FLAG = { dz: '🇩🇿', ma: '🇲🇦' };
  const COLORS = { dz: ['#006233', '#ffffff', '#d21034', '#e0a526'], ma: ['#c1272d', '#006233', '#e0a526', '#c1272d'] };
  // l'avatar d'un joueur : Hymed (algérien) ou Myriam (marocaine) ; repli emoji si les dessins ne sont pas chargés
  const whoOf = lang => lang === 'ma' ? 'myriam' : 'hymed';
  function av(lang, mood, full, cls) {
    const A = window.AVATARS, who = whoOf(lang);
    if (A && A.svg) { try { return `<div class="fxav ${cls || ''}">${A.svg(who, mood, { full: !!full })}</div>`; } catch (e) { /* repli */ } }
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
          <div class="fxlv-av">${av(d.lang, 'fier', true, 'me av-cheer')}${d.rivalLang ? av(d.rivalLang, 'surpris', false, 'riv') : ''}</div>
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
    if (rx) rx.remove();
    const el = document.createElement('div'); el.className = 'fxrx ' + (d.anim || 'pop') + (d.side === 'left' ? ' left' : '');
    el.innerHTML = av(d.lang, d.mood, d.anim === 'enter-dance', d.anim === 'enter-dance' ? 'av-dance' : 'av-pop') + (d.text ? `<div class="fxrx-b">${esc(d.text)}</div>` : '');
    document.body.appendChild(el); rx = el;
    setTimeout(() => { el.classList.add('bye'); setTimeout(() => el.remove(), 500); }, d.ms || 2600);
  }

  // ---------- Épisode de la guerre du couscous ----------
  // d = { n, total, title, text, lang, rivalLang, meName, rivalName, meXp, rivalXp, auto }
  function episode(d) {
    return new Promise(res => {
      const has = d.rivalName != null, diff = (d.meXp || 0) - (d.rivalXp || 0), tot = Math.max(1, (d.meXp || 0) + (d.rivalXp || 0));
      // le plat glisse vers celui qui mène (en XP)
      const pos = has ? Math.round(50 - Math.max(-42, Math.min(42, diff / tot * 100))) : 50;
      const own = !has ? '' : diff > 0 ? `Le couscous est ${d.lang === 'ma' ? 'marocain' : 'algérien'}… pour l'instant` : diff < 0 ? `Le couscous est ${d.rivalLang === 'ma' ? 'marocain' : 'algérien'}… pour l'instant` : 'Égalité : le couscous est coupé en deux';
      const o = overlay('fxep', `<div class="fxep-c">
          <div class="fxep-tv"><span class="rec">● REC</span><span>📺 LA GUERRE DU COUSCOUS</span><span>${d.n}/${d.total}</span></div>
          <div class="fxep-arena">
            <div class="side l">${av(d.lang, diff >= 0 ? 'fier' : 'concentre', false)}<b>${FLAG[d.lang] || ''} ${esc(d.meName)}</b>${has ? `<small>${d.meXp} XP</small>` : ''}</div>
            <div class="mid"><div class="rope"><span class="plate" style="left:${pos}%">🥘</span></div><em>${esc(own)}</em></div>
            ${has ? `<div class="side r">${av(d.rivalLang, diff <= 0 ? 'moqueur' : 'triste', false)}<b>${esc(d.rivalName)} ${FLAG[d.rivalLang] || ''}</b><small>${d.rivalXp} XP</small></div>` : ''}
          </div>
          <div class="fxep-k">Épisode ${d.n}</div>
          <h3>${esc(d.title)}</h3>
          <p class="fxep-t">${esc(d.text)}</p>
          <div class="fxep-s">🚕 Raconté par 3am̌ Sayed, arbitre autoproclamé</div>
          <button class="btn primary fxep-go">${d.n < d.total ? 'À suivre… (épisode ' + (d.n + 1) + ' après ta prochaine série)' : 'Fin de la saison ! On recommence ?'}</button>
        </div>`);
      chime([[392, 0, .18, .12], [523, .15, .18, .12], [440, .3, .4, .12]]);
      o.querySelector('.fxep-go').onclick = () => close(o, res);
    });
  }
  window.MASRI_FX = { levelUp, react, episode, whoOf, av };
})();
