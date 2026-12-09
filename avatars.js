/* Masri — avatars illustrés de Hymed (algérien) et Myriam (marocaine).
 * SVG inline généré par code, sans dépendance ni ressource externe.
 *
 *   AVATARS.svg(who, mood, opts) -> chaîne <svg>
 *     who  : 'hymed' | 'myriam'
 *     mood : une des AVATARS.moods (défaut 'neutre')
 *     opts : { full: bool  (corps entier ; sinon buste),
 *              cls: 'av-dance av-blink'  (classes ajoutées à la racine),
 *              chechia: bool (chéchia rouge pour Hymed),
 *              label: texte accessible (défaut « Hymed, content ») }
 *
 * Parties animables (voir avatars.css) : .av-body (tout le personnage),
 * .av-torso, .av-head, .av-headb (cheveux arrière, suivent la tête),
 * .av-hair, .av-hair-front, .av-curl, .av-eyes, .av-brows, .av-mouth,
 * .av-arm-l, .av-arm-r (gauche / droite à l'écran), .av-foot-l, .av-foot-r,
 * .av-fx (notes, étincelles, larme).
 * Les origines de transformation sont posées en ligne (transform-box: view-box),
 * sauf pour .av-eyes, .av-curl et .av-fx (fill-box).
 */
(function () {
  'use strict';

  var uid = 0;
  var INK = '#3a2619';

  var PEOPLE = {
    hymed: {
      name: 'Hymed',
      skin: '#f4d3b6', skinSh: '#e3b493', hair: '#2b1d16', hairHi: '#55402f',
      lip: '#a9564a', blush: '#f08c78'
    },
    myriam: {
      name: 'Myriam',
      skin: '#c68b5f', skinSh: '#a8703f', hair: '#2a1710', hairHi: '#5e3824',
      lip: '#9a3a36', blush: '#d9584f'
    }
  };

  var MOODS = ['neutre', 'content', 'fier', 'triste', 'moqueur', 'danse', 'surpris', 'concentre'];
  var LABELS = {
    neutre: 'neutre', content: 'content', fier: 'fier', triste: 'triste',
    moqueur: 'moqueur', danse: 'danse', surpris: 'surpris', concentre: 'concentré'
  };

  /* ---------- petits outils ---------- */
  function r1(n) { return Math.round(n * 10) / 10; }
  function dir(a) { a = a * Math.PI / 180; return [-Math.sin(a), Math.cos(a)]; }
  function g(cls, origin, inner, extra) {
    return '<g class="' + cls + '"' + (origin ? ' style="transform-origin:' + origin[0] + 'px ' + origin[1] + 'px"' : '') +
      (extra || '') + '>' + inner + '</g>';
  }
  function at(x, y, s, inner) {
    return '<g transform="translate(' + x + ' ' + y + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>';
  }
  var SW = ' stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"';
  function line(d, color, w) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  /* ---------- tête (repère local : visage centré sur 0,0, ~84 x 100) ---------- */

  // Boucles : cercles contournés (silhouette bouclée) + petite spirale claire.
  function curl(x, y, r, c, cls) {
    return '<g' + (cls ? ' class="' + cls + '"' : '') + '><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c.hair + '"' + SW + '/>' +
      line('M' + r1(x - r * .4) + ' ' + r1(y + r * .15) + 'A' + r1(r * .42) + ' ' + r1(r * .42) + ' 0 1 1 ' + r1(x + r * .3) + ' ' + r1(y - r * .3), c.hairHi, 1.8) + '</g>';
  }

  // Cheveux arrière de Myriam : longue masse bouclée, plus ample vers le bas, jusque sous les épaules.
  function backHairMyriam(c) {
    var s = '<path d="M-52 98 C-70 70 -72 30 -64 0 C-60 -36 -36 -62 0 -64 C36 -62 60 -36 64 0 C72 30 70 70 52 98 Z" fill="' + c.hair + '"' + SW + '/>';
    var pts = [
      [-40, -50, 10], [-18, -62, 10], [6, -64, 10], [28, -58, 10], [46, -44, 10],
      [-56, -28, 12], [-63, -4, 13], [-67, 22, 14], [-68, 48, 14], [-64, 74, 14], [-52, 96, 13],
      [56, -28, 12], [63, -4, 13], [67, 22, 14], [68, 48, 14], [64, 74, 14], [52, 96, 13],
      [-34, 104, 11], [34, 104, 11]
    ];
    for (var i = 0; i < pts.length; i++) s += curl(pts[i][0], pts[i][1], pts[i][2], c, i > 4 ? 'av-curl' : '');
    return s;
  }

  function frontHairMyriam(c) {
    var s = '<path d="M-47 6 C-54 -40 -24 -61 4 -61 C32 -61 54 -40 47 6 C43 -14 35 -27 18 -32 C6 -27 -14 -29 -28 -37 C-38 -29 -45 -16 -47 6 Z" fill="' + c.hair + '"' + SW + '/>' +
      line('M-30 -44 Q-14 -54 8 -54', c.hairHi, 2.4) + line('M16 -52 Q32 -48 40 -36', c.hairHi, 2.4);
    var pts = [[-40, -26, 9], [-26, -40, 8]];
    for (var i = 0; i < pts.length; i++) s += curl(pts[i][0], pts[i][1], pts[i][2], c);
    // boucles qui encadrent le visage
    var side = [[-47, 6, 9], [-50, 26, 10], [-48, 47, 10], [-42, 64, 9], [47, 6, 9], [50, 26, 10], [48, 47, 10], [42, 64, 9]];
    for (i = 0; i < side.length; i++) s += curl(side[i][0], side[i][1], side[i][2], c, 'av-curl');
    return s;
  }

  // Cheveux courts de Hymed : coupe nette, dégradé sur les côtés, petite houppe.
  function hairHymed(c) {
    return '<path d="M-43 4 C-48 -26 -36 -54 -4 -57 C14 -60 30 -56 40 -44 C48 -32 47 -12 43 4 L39 -6 C37 -18 32 -24 24 -24 C14 -30 -2 -27 -12 -29 C-22 -27 -32 -24 -37 -14 L-39 -6 Z" fill="' + c.hair + '"' + SW + '/>' +
      '<path d="M-12 -29 C-8 -40 6 -46 22 -42 C14 -40 8 -36 6 -30 Z" fill="' + c.hairHi + '"/>' +
      line('M-26 -40 Q-16 -48 -2 -50', c.hairHi, 2.2) + line('M8 -50 Q22 -50 32 -42', c.hairHi, 2.2) +
      // pattes
      '<path d="M-40 -6 L-37 -10 L-36 8 L-40 8 Z" fill="' + c.hair + '"/><path d="M40 -6 L37 -10 L36 8 L40 8 Z" fill="' + c.hair + '"/>';
  }

  function chechia() {
    return '<path d="M-34 -40 L-29 -64 Q0 -72 29 -64 L34 -40 Q0 -48 -34 -40 Z" fill="#b8282e"' + SW + '/>' +
      line('M-31 -50 Q0 -57 31 -50', '#8e1b22', 3);
  }

  function eyeOpen(x, y, c, isF, small) {
    var ry = small ? 5.6 : 6.8;
    var s = '<ellipse cx="' + x + '" cy="' + y + '" rx="5.4" ry="' + ry + '" fill="#22160f"/>' +
      '<circle cx="' + r1(x + 1.9) + '" cy="' + r1(y - 2.4) + '" r="2" fill="#fff"/>';
    if (isF) { // cils
      var o = x < 0 ? -1 : 1;
      s += line('M' + (x + o * 4.5) + ' ' + (y - 4) + ' l' + (o * 4) + ' -3', '#22160f', 2.2) +
        line('M' + (x + o * 2) + ' ' + (y - 6.4) + ' l' + (o * 2.4) + ' -3.6', '#22160f', 2);
    }
    return s;
  }

  function eyes(mood, c, isF) {
    var L = -16, R = 16, y = 4;
    switch (mood) {
      case 'fier': case 'danse':
        return line('M-24 7 Q-16 -3 -8 7', '#22160f', 3.6) + line('M8 7 Q16 -3 24 7', '#22160f', 3.6);
      case 'surpris':
        return '<circle cx="' + L + '" cy="2" r="8.6" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="' + L + '" cy="2" r="4" fill="#22160f"/>' +
          '<circle cx="' + R + '" cy="2" r="8.6" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="' + R + '" cy="2" r="4" fill="#22160f"/>';
      case 'moqueur':
        return line('M-24 5 Q-16 -2 -8 5', '#22160f', 3.6) + eyeOpen(R, y - 1, c, isF);
      case 'concentre':
        return '<path d="M-22 4 A6 5.5 0 0 0 -10 4 Z" fill="#22160f"/>' + line('M-24 3 L-8 5', '#22160f', 3.2) +
          '<path d="M10 4 A6 5.5 0 0 0 22 4 Z" fill="#22160f"/>' + line('M8 5 L24 3', '#22160f', 3.2);
      case 'triste':
        return eyeOpen(L, y + 2, c, isF, true) + eyeOpen(R, y + 2, c, isF, true);
      default:
        return eyeOpen(L, y, c, isF) + eyeOpen(R, y, c, isF);
    }
  }

  function brows(mood, c) {
    var b = {
      neutre: ['M-25 -11 Q-17 -15 -8 -12', 'M8 -12 Q17 -15 25 -11'],
      content: ['M-25 -13 Q-17 -18 -8 -15', 'M8 -15 Q17 -18 25 -13'],
      fier: ['M-25 -14 Q-17 -21 -8 -17', 'M8 -17 Q17 -21 25 -14'],
      danse: ['M-25 -14 Q-17 -21 -8 -17', 'M8 -17 Q17 -21 25 -14'],
      triste: ['M-25 -9 Q-17 -10 -9 -17', 'M9 -17 Q17 -10 25 -9'],
      moqueur: ['M-25 -9 Q-16 -8 -8 -9', 'M7 -17 Q16 -26 25 -18'],
      surpris: ['M-25 -16 Q-17 -25 -8 -19', 'M8 -19 Q17 -25 25 -16'],
      concentre: ['M-25 -14 Q-16 -12 -8 -7', 'M8 -7 Q16 -12 25 -14']
    }[mood];
    return line(b[0], c.hair, 4.4) + line(b[1], c.hair, 4.4);
  }

  function mouth(mood, c) {
    var dark = '#6b1f1a', tongue = '#e2727a';
    switch (mood) {
      case 'content':
        return '<path d="M-16 18 Q0 42 16 18 Q0 23 -16 18 Z" fill="' + dark + '" stroke="' + INK + '" stroke-width="2"/>' +
          '<path d="M-11 21 Q0 24 11 21 L10 24 Q0 26.5 -10 24 Z" fill="#fff"/>';
      case 'fier':
        return '<path d="M-17 16 Q0 47 17 16 Q0 21 -17 16 Z" fill="' + dark + '" stroke="' + INK + '" stroke-width="2"/>' +
          '<path d="M-14 18 Q0 21.5 14 18 L13 22 Q0 25 -13 22 Z" fill="#fff"/><ellipse cx="0" cy="34" rx="7" ry="4" fill="' + tongue + '"/>';
      case 'danse':
        return '<path d="M-13 19 Q0 40 13 19 Q0 22 -13 19 Z" fill="' + dark + '" stroke="' + INK + '" stroke-width="2"/>' +
          '<ellipse cx="0" cy="30" rx="6" ry="3.6" fill="' + tongue + '"/>';
      case 'triste':
        return line('M-11 31 Q0 22 11 31', c.lip, 3.4);
      case 'moqueur':
        return line('M-11 25 Q3 30 15 19', c.lip, 3.4) + line('M15 19 l2.5 -1.5', c.lip, 2.6);
      case 'surpris':
        return '<ellipse cx="0" cy="28" rx="7" ry="9" fill="' + dark + '" stroke="' + INK + '" stroke-width="2"/>';
      case 'concentre':
        return '<path d="M8 26 Q15 27 15 33 Q12 37 8 33 Z" fill="' + tongue + '" stroke="' + INK + '" stroke-width="1.6"/>' +
          line('M-9 26 Q0 27 12 25', c.lip, 3.2);
      default:
        return line('M-9 24 Q0 30 9 24', c.lip, 3.2);
    }
  }

  function headFront(who, mood, c, opts) {
    var isF = who === 'myriam';
    var s = '';
    if (!isF) { // oreilles
      s += '<circle cx="-42" cy="5" r="8.5" fill="' + c.skin + '"' + SW + '/><circle cx="42" cy="5" r="8.5" fill="' + c.skin + '"' + SW + '/>' +
        line('M-43 2 Q-46 6 -42 9', c.skinSh, 2) + line('M43 2 Q46 6 42 9', c.skinSh, 2);
    }
    s += isF
      ? '<path d="M0 -50 C26 -50 42 -32 42 -4 C42 26 24 48 0 48 C-24 48 -42 26 -42 -4 C-42 -32 -26 -50 0 -50 Z" fill="' + c.skin + '"' + SW + '/>'
      : '<path d="M0 -50 C28 -50 42 -32 42 -6 L41 12 C39 34 22 50 0 50 C-22 50 -39 34 -41 12 L-42 -6 C-42 -32 -28 -50 0 -50 Z" fill="' + c.skin + '"' + SW + '/>';
    if (!isF) { // barbe de trois jours
      s += '<path d="M-40 10 C-38 38 -20 49 0 49 C20 49 38 38 40 10 C35 26 24 33 13 32 C7 27 -7 27 -13 32 C-24 33 -35 26 -40 10 Z" fill="' + c.hair + '" opacity=".12"/>' +
        '<path d="M-13 18 Q0 13 13 18 Q0 21 -13 18 Z" fill="' + c.hair + '" opacity=".3"/>';
    }
    var bo = (mood === 'fier' || mood === 'danse' || mood === 'content' || mood === 'moqueur') ? .5 : .3;
    s += '<ellipse cx="-26" cy="16" rx="7.5" ry="4.5" fill="' + c.blush + '" opacity="' + bo + '"/>' +
      '<ellipse cx="26" cy="16" rx="7.5" ry="4.5" fill="' + c.blush + '" opacity="' + bo + '"/>';
    s += line('M-1 8 Q4 14 -1 16', c.skinSh, 2.6); // nez
    s += g('av-mouth', null, mouth(mood, c));
    s += g('av-eyes', null, eyes(mood, c, isF));
    s += g('av-brows', null, brows(mood, c));
    if (isF) {
      s += g('av-hair-front', [0, -50], frontHairMyriam(c));
      // boucles d'oreilles dorées
      s += '<g fill="#e0a526" stroke="' + INK + '" stroke-width="1.4"><circle cx="-38" cy="20" r="2.6"/><path d="M-38 23 L-42 31 L-38 37 L-34 31 Z"/>' +
        '<circle cx="38" cy="20" r="2.6"/><path d="M38 23 L34 31 L38 37 L42 31 Z"/></g>';
    } else {
      s += g('av-hair', [0, -50], hairHymed(c));
      if (opts.chechia) s += chechia();
    }
    if (mood === 'triste') { // larme
      s += g('av-fx av-tear', null, '<path d="M-25 12 C-29 19 -31 23 -31 26 A6 6 0 0 0 -19 26 C-19 23 -21 19 -25 12 Z" fill="#8fd0ee" stroke="#2f7da6" stroke-width="1.8"/>' +
        '<circle cx="-27" cy="24" r="1.6" fill="#fff"/>');
    }
    return s;
  }

  /* ---------- bras (repère : épaule en 0,0, bras « au repos » vers le bas) ---------- */
  function arm(side, sx, sy, pose, look, scale) {
    var a = pose[0], b = pose[1] || 0, L1 = look.l1 * scale, L2 = look.l2 * scale;
    var d1 = dir(a), d2 = dir(a + b);
    var ex = d1[0] * L1, ey = d1[1] * L1, hx = ex + d2[0] * L2, hy = ey + d2[1] * L2;
    var pts = '0,0 ' + r1(ex) + ',' + r1(ey) + ' ' + r1(hx) + ',' + r1(hy);
    var w = look.w * scale;
    var s = '<polyline points="' + pts + '" fill="none" stroke="' + INK + '" stroke-width="' + r1(w + 4.4) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="' + pts + '" fill="none" stroke="' + look.sleeve + '" stroke-width="' + r1(w) + '" stroke-linecap="round" stroke-linejoin="round"/>';
    if (look.cuff) { // manche évasée avec galon
      var nx = -d2[1], ny = d2[0], cw = look.cw * scale;
      var bx = hx - d2[0] * 7 * scale, by = hy - d2[1] * 7 * scale;
      s += '<path d="M' + r1(bx + nx * w * .4) + ' ' + r1(by + ny * w * .4) + ' L' + r1(hx + nx * cw) + ' ' + r1(hy + ny * cw) +
        ' L' + r1(hx - nx * cw) + ' ' + r1(hy - ny * cw) + ' L' + r1(bx - nx * w * .4) + ' ' + r1(by - ny * w * .4) + ' Z" fill="' + look.sleeve + '"' + SW + '/>' +
        line('M' + r1(hx + nx * cw) + ' ' + r1(hy + ny * cw) + ' L' + r1(hx - nx * cw) + ' ' + r1(hy - ny * cw), look.cuff, 3.4 * scale);
    } else if (look.band) { // broderie au poignet
      var mx = hx - d2[0] * 4 * scale, my = hy - d2[1] * 4 * scale, nx2 = -d2[1] * w * .5, ny2 = d2[0] * w * .5;
      s += line('M' + r1(mx + nx2) + ' ' + r1(my + ny2) + ' L' + r1(mx - nx2) + ' ' + r1(my - ny2), look.band, 2.6 * scale);
    }
    var hr = 6.2 * scale, hcx = hx + d2[0] * 4 * scale, hcy = hy + d2[1] * 4 * scale;
    s += '<circle cx="' + r1(hcx) + '" cy="' + r1(hcy) + '" r="' + r1(hr) + '" fill="' + look.skin + '"' + SW + '/>';
    return g('av-arm-' + side, [sx, sy], at(sx, sy, 1, s));
  }

  var POSE_FULL = {
    neutre: [[10], [-10]], content: [[12], [-150, -25]], fier: [[148], [-148]], triste: [[3], [-3]],
    moqueur: [[10], [-48, 105]], danse: [[140, 30], [-55, -45]], surpris: [[50, -20], [-50, 20]],
    concentre: [[10], [-18, 150]]
  };
  var POSE_BUST = { fier: [[155, 10], [-155, -10]] };

  /* ---------- tenues ---------- */
  function embroideryBand(d, w) { // galon brodé vert et rouge (algérien)
    return line(d, '#1f7a4a', w) + '<path d="' + d + '" fill="none" stroke="#c0392b" stroke-width="' + r1(w * .45) + '" stroke-dasharray="' + r1(w * .5) + ' ' + r1(w * .7) + '" stroke-linecap="round"/>';
  }

  function torsoBust(who, c, id) {
    var s = '<rect x="86" y="128" width="28" height="40" rx="8" fill="' + c.skin + '"' + SW + '/>' +
      '<path d="M86 140 Q100 150 114 140 L114 146 Q100 154 86 146 Z" fill="' + c.skinSh + '" opacity=".7"/>';
    if (who === 'hymed') {
      s += '<path d="M14 230 C16 178 38 164 72 160 Q100 168 128 160 C162 164 184 178 186 230 Z" fill="url(#' + id + 'r)"' + SW + '/>' +
        // burnous camel sur les épaules
        '<path d="M14 230 C16 178 38 164 72 160 L80 162 C70 176 64 190 64 230 Z" fill="#b98552"' + SW + '/>' +
        '<path d="M186 230 C184 178 162 164 128 160 L120 162 C130 176 136 190 136 230 Z" fill="#b98552"' + SW + '/>' +
        line('M30 186 Q44 176 62 176', '#93643a', 2.4) + line('M170 186 Q156 176 138 176', '#93643a', 2.4) +
        embroideryBand('M80 163 Q100 178 120 163', 5) + embroideryBand('M100 174 L100 230', 5) +
        '<g fill="#c0392b" stroke="#1f7a4a" stroke-width="1.6"><path d="M100 181 l4 5 l-4 5 l-4 -5 Z"/><path d="M100 193 l4 5 l-4 5 l-4 -5 Z"/></g>';
    } else {
      s += '<path d="M16 230 C18 178 40 164 72 160 Q100 166 128 160 C160 164 182 178 184 230 Z" fill="url(#' + id + 'r)"' + SW + '/>' +
        '<path d="M80 161 L100 186 L120 161 Z" fill="#7d1f35"' + SW + '/>' +
        line('M78 161 L100 188 L122 161', '#e0a526', 5) + line('M100 188 L100 230', '#e0a526', 4) +
        '<g fill="#f3c95a" stroke="' + INK + '" stroke-width="1"><circle cx="106" cy="193" r="2.2"/><circle cx="106" cy="200" r="2.2"/></g>' +
        line('M40 172 Q54 168 66 170', '#e0a526', 2.4) + line('M160 172 Q146 168 134 170', '#e0a526', 2.4);
    }
    return s;
  }

  function figureFull(who, c, id) {
    // renvoie [arrière (cape), robe, pieds]
    var back = '', robe = '', feet = '';
    var shoe = who === 'hymed' ? '#f2c14e' : '#e0a526';
    feet = g('av-foot-l', [88, 186], '<path d="M78 188 Q80 180 90 181 Q98 183 97 189 Q88 192 78 188 Z" fill="' + shoe + '"' + SW + '/>') +
      g('av-foot-r', [112, 186], '<path d="M122 188 Q120 180 110 181 Q102 183 103 189 Q112 192 122 188 Z" fill="' + shoe + '"' + SW + '/>');
    var neck = '<rect x="93" y="88" width="14" height="20" rx="5" fill="' + c.skin + '"' + SW + '/>';
    if (who === 'hymed') {
      back = '<path d="M74 106 C62 130 56 158 54 178 Q100 186 146 178 C144 158 138 130 126 106 Z" fill="#b98552"' + SW + '/>' +
        line('M66 150 Q70 164 68 176', '#93643a', 2.2) + line('M134 150 Q130 164 132 176', '#93643a', 2.2);
      robe = neck + '<path d="M76 106 Q100 99 124 106 L130 140 L136 182 Q100 188 64 182 L70 140 Z" fill="url(#' + id + 'r)"' + SW + '/>' +
        embroideryBand('M90 104 Q100 114 110 104', 3.6) + embroideryBand('M100 112 L100 150', 3.6) +
        '<g fill="#c0392b" stroke="#1f7a4a" stroke-width="1.2"><path d="M100 120 l3 4 l-3 4 l-3 -4 Z"/><path d="M100 134 l3 4 l-3 4 l-3 -4 Z"/></g>' +
        embroideryBand('M67 174 Q100 180 133 174', 3.6) +
        line('M84 150 Q82 166 80 178', '#e6dccb', 2) + line('M116 150 Q118 166 120 178', '#e6dccb', 2);
    } else {
      robe = neck + '<path d="M76 106 Q100 100 124 106 L130 132 L142 182 Q100 189 58 182 L70 132 Z" fill="url(#' + id + 'r)"' + SW + '/>' +
        '<path d="M100 138 L112 183 Q100 185 88 183 Z" fill="#7d1f35"/>' +
        line('M88 106 L100 120 L112 106', '#e0a526', 3.6) + line('M100 120 L100 130', '#e0a526', 3) +
        line('M88 183 L100 138 L112 183', '#e0a526', 3) +
        '<g fill="#f3c95a" stroke="' + INK + '" stroke-width=".9"><circle cx="103.5" cy="123" r="1.6"/><circle cx="103.5" cy="128" r="1.6"/></g>' +
        // mdamma : ceinture dorée
        '<path d="M69 131 Q100 137 131 131 L132 141 Q100 147 68 141 Z" fill="#e0a526"' + SW + '/>' +
        '<ellipse cx="100" cy="139" rx="8" ry="6" fill="#f3c95a" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="100" cy="139" r="2.4" fill="#7d1f35"/>' +
        line('M74 136 L76 136 M82 137.5 L84 137.5 M116 137.5 L118 137.5 M124 136 L126 136', '#9a6a10', 2) +
        line('M60 178 Q100 186 140 178', '#e0a526', 3.4);
    }
    return [back, robe, feet];
  }

  function fx(mood, full) {
    var s = '';
    if (mood === 'danse') {
      var note = function (x, y, sc, col) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><ellipse cx="0" cy="0" rx="5" ry="3.8" transform="rotate(-20)" fill="' + col + '"/>' +
          '<path d="M4 -1 L4 -20 Q10 -16 13 -10" fill="none" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round"/></g>';
      };
      s = full ? note(30, 60, 1, '#1f4e5f') + note(166, 44, .85, '#c0532b') + note(176, 96, .75, '#e0a526')
        : note(22, 44, 1.1, '#1f4e5f') + note(178, 32, .9, '#c0532b');
      return g('av-fx av-notes', null, s);
    }
    if (mood === 'fier') {
      var star = function (x, y, sc, col) {
        return '<path transform="translate(' + x + ' ' + y + ') scale(' + sc + ')" d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z" fill="' + col + '"/>';
      };
      s = full ? star(26, 30, 1.3, '#e0a526') + star(176, 26, 1.1, '#c0532b') + star(168, 70, .9, '#1f4e5f') + star(34, 80, .8, '#c0532b')
        : star(30, 26, 1.3, '#e0a526') + star(172, 24, 1.1, '#c0532b') + star(184, 70, .8, '#e0a526');
      return g('av-fx av-sparkles', null, s);
    }
    if (mood === 'surpris') {
      s = full ? line('M58 22 L50 14 M100 8 L100 0 M142 22 L150 14', '#c0532b', 3)
        : line('M42 22 L32 12 M100 6 L100 -4 M158 22 L168 12', '#c0532b', 3.4);
      return g('av-fx av-burst', null, s);
    }
    return '';
  }

  /* ---------- assemblage ---------- */
  function svg(who, mood, opts) {
    opts = opts || {};
    who = PEOPLE[who] ? who : 'hymed';
    mood = MOODS.indexOf(mood) >= 0 ? mood : 'neutre';
    var c = PEOPLE[who], full = !!opts.full, id = 'av' + (++uid);
    var robeA = who === 'hymed' ? '#fffdf7' : '#1f8a66', robeB = who === 'hymed' ? '#e9e1d2' : '#14604a';
    var defs = '<defs><linearGradient id="' + id + 'r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + robeA + '"/><stop offset="1" stop-color="' + robeB + '"/></linearGradient></defs>';

    var look = who === 'hymed'
      ? { sleeve: '#fbf7ee', skin: c.skin, w: 11, l1: 22, l2: 20, band: '#1f7a4a' }
      : { sleeve: '#1a7a5b', skin: c.skin, w: 11, l1: 22, l2: 18, cuff: '#e0a526', cw: 9 };

    var hx, hy, hs, body, head, headO, inner;
    if (full) {
      hx = 100; hy = 56; hs = .8; headO = [100, 96];
      var parts = figureFull(who, c, id);
      var pose = POSE_FULL[mood];
      var arms = arm('l', 77, 110, pose[0], look, 1) + arm('r', 123, 110, pose[1], look, 1);
      var backHair = who === 'myriam' ? g('av-headb', headO, g('av-hair', [100, 10], at(hx, hy, hs, backHairMyriam(c)))) : '';
      head = g('av-head', headO, at(hx, hy, hs, headFront(who, mood, c, opts)));
      var shadow = '<ellipse cx="100" cy="190" rx="44" ry="5" fill="#1f4e5f" opacity=".12"/>';
      inner = parts[0] + backHair + parts[2] + g('av-torso', [100, 140], parts[1]) + head + arms;
      if (mood === 'danse') inner = '<g transform="rotate(-5 100 188)">' + inner + '</g>';
      body = shadow + g('av-body', [100, 190], inner) + fx(mood, true);
    } else {
      hx = 100; hy = who === 'myriam' ? 90 : 86; hs = who === 'myriam' ? 1.16 : 1.3; headO = [100, 150];
      var bp = POSE_BUST[mood] || [];
      var bl = look; bl = { sleeve: look.sleeve, skin: look.skin, w: 15, l1: 28, l2: 24, band: look.band, cuff: look.cuff, cw: 12 };
      var bArms = (bp[0] ? arm('l', 46, 182, bp[0], bl, 1) : '') + (bp[1] ? arm('r', 154, 182, bp[1], bl, 1) : '');
      var bHair = who === 'myriam' ? g('av-headb', headO, g('av-hair', [100, 10], at(hx, hy, hs, backHairMyriam(c)))) : '';
      head = g('av-head', headO, at(hx, hy, hs, headFront(who, mood, c, opts)));
      inner = bHair + g('av-torso', [100, 200], torsoBust(who, c, id)) + head + bArms;
      if (mood === 'danse') inner = '<g transform="rotate(-3 100 200)">' + inner + '</g>';
      body = g('av-body', [100, 200], inner) + fx(mood, false);
    }
    var label = opts.label || (c.name + ', ' + LABELS[mood]);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" class="av av-' + who + ' av-m-' + mood + (full ? ' av-full' : ' av-bust') +
      (opts.cls ? ' ' + opts.cls : '') + '" role="img" aria-label="' + label + '">' + defs + body + '</svg>';
  }

  window.AVATARS = {
    svg: svg,
    moods: MOODS.slice(),
    labels: LABELS,
    people: ['hymed', 'myriam'],
    animations: ['av-dance', 'av-pop', 'av-enter-dance', 'av-cheer', 'av-sad', 'av-blink']
  };
})();
