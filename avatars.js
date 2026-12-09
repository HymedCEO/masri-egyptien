/* Masri — avatars illustrés de Hymed (algérien) et Myriam (marocaine). Version 2, rendu réaliste.
 * SVG inline généré par code, sans dépendance ni ressource externe.
 *
 *   AVATARS.svg(who, mood, opts) -> chaîne <svg viewBox="0 0 200 200">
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

  var PEOPLE = {
    hymed: { // d'après sa photo : visage fin et allongé, peau claire, lunettes rondes écaille, barbe courte
      name: 'Hymed',
      skinL: '#fbe3cf', skin: '#f0cdb1', skinSh: '#d6a284', line: '#9c6a50',
      hair: '#2a1a12', hairHi: '#5a3a28', hairD: '#140b07',
      iris: '#5a3320', lipA: '#d79286', lipB: '#b8695e', blush: '#ef9a86'
    },
    myriam: { // marocaine : peau mate, longs cheveux bouclés brun très foncé
      name: 'Myriam',
      skinL: '#dcab84', skin: '#c48b62', skinSh: '#9c6643', line: '#6e4128',
      hair: '#22130c', hairHi: '#5e3a26', hairD: '#0f0805',
      iris: '#4a2a17', lipA: '#bd5d58', lipB: '#8f3a38', blush: '#d86f5e'
    }
  };

  var MOODS = ['neutre', 'content', 'fier', 'triste', 'moqueur', 'danse', 'surpris', 'concentre'];
  var LABELS = {
    neutre: 'neutre', content: 'content', fier: 'fier', triste: 'triste',
    moqueur: 'moqueur', danse: 'danse', surpris: 'surpris', concentre: 'concentré'
  };
  var GOLD = '#e0a526', GOLD_D = '#a8740f', EMER = '#16775a', EMER_D = '#0c4d3a', BORD = '#7d1f35';
  var DZ_G = '#1f7a4a', DZ_R = '#c0392b';

  /* ---------- petits outils ---------- */
  function r1(n) { return Math.round(n * 10) / 10; }
  function dir(a) { a = a * Math.PI / 180; return [-Math.sin(a), Math.cos(a)]; }
  function g(cls, origin, inner) {
    return '<g class="' + cls + '"' + (origin ? ' style="transform-origin:' + origin[0] + 'px ' + origin[1] + 'px"' : '') + '>' + inner + '</g>';
  }
  function at(x, y, s, inner) {
    return '<g transform="translate(' + x + ' ' + y + ')' + (s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>';
  }
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function L(d, color, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function op(o) { return ' opacity="' + o + '"'; }
  function st(c, w) { return ' stroke="' + c + '" stroke-width="' + w + '" stroke-linejoin="round"'; }

  // mèche ondulée / boucle : vague de x,y vers le bas (dx en fin de parcours)
  function wave(x, y, len, amp, per, dx) {
    var n = Math.max(2, Math.round(len / per)), d = 'M' + r1(x) + ' ' + r1(y), s = 1;
    for (var i = 0; i < n; i++) {
      var t0 = i / n, t1 = (i + 1) / n, tm = (t0 + t1) / 2;
      d += ' Q' + r1(x + dx * tm + s * amp) + ' ' + r1(y + len * tm) + ' ' + r1(x + dx * t1) + ' ' + r1(y + len * t1);
      s = -s;
    }
    return d;
  }

  /* ---------- dégradés (ids uniques par instance) ---------- */
  function defs(id, who, c) {
    var robe = who === 'hymed' ? ['#fffdf8', '#e8dfcf'] : [EMER, EMER_D];
    var cape = who === 'hymed' ? ['#c99a66', '#8f6238'] : [BORD, '#4e1121'];
    return '<defs>' +
      '<radialGradient id="' + id + 'sk" cx=".42" cy=".36" r=".72"><stop offset="0" stop-color="' + c.skinL + '"/><stop offset=".55" stop-color="' + c.skin + '"/><stop offset="1" stop-color="' + c.skinSh + '"/></radialGradient>' +
      '<linearGradient id="' + id + 'nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.skinSh + '"/><stop offset=".6" stop-color="' + c.skin + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'hr" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="' + c.hairHi + '"/><stop offset=".45" stop-color="' + c.hair + '"/><stop offset="1" stop-color="' + c.hairD + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + robe[1] + '"/><stop offset=".35" stop-color="' + robe[0] + '"/><stop offset=".6" stop-color="' + robe[0] + '"/><stop offset="1" stop-color="' + robe[1] + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'cp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + cape[0] + '"/><stop offset="1" stop-color="' + cape[1] + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d77a"/><stop offset=".5" stop-color="' + GOLD + '"/><stop offset="1" stop-color="' + GOLD_D + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'lp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.lipB + '"/><stop offset="1" stop-color="' + c.lipA + '"/></linearGradient>' +
      '<radialGradient id="' + id + 'ir" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#9a6438"/><stop offset=".6" stop-color="' + c.iris + '"/><stop offset="1" stop-color="#1c0e06"/></radialGradient>' +
      '<radialGradient id="' + id + 'bl"><stop offset="0" stop-color="' + c.blush + '" stop-opacity=".55"/><stop offset="1" stop-color="' + c.blush + '" stop-opacity="0"/></radialGradient>' +
      '</defs>';
  }

  /* ---------- yeux (repère tête : yeux en y = -6, x = ±19) ---------- */
  var EYE = { // t = hauteur paupière haute, b = basse, ix/iy = regard
    neutre: { t: 5, b: 3.6 }, content: { t: 4.4, b: 2.2 }, triste: { t: 4.2, b: 3.4, iy: 1.6 },
    surpris: { t: 7.2, b: 6.4, ir: 4.4 }, concentre: { t: 2.6, b: 2, ix: 2.4 }, moqueur: { t: 4, b: 2.4, ix: -1.5 }
  };
  function almond(cx, cy, t, b) {
    var x0 = cx - 11, x1 = cx + 11;
    return 'M' + x0 + ' ' + cy + ' C' + r1(x0 + 5) + ' ' + r1(cy - t * 1.33) + ' ' + r1(x1 - 5) + ' ' + r1(cy - t * 1.33) + ' ' + x1 + ' ' + cy +
      ' C' + r1(x1 - 5) + ' ' + r1(cy + b * 1.33) + ' ' + r1(x0 + 5) + ' ' + r1(cy + b * 1.33) + ' ' + x0 + ' ' + cy + ' Z';
  }
  function eye(cx, cy, side, kind, c, id, isF) {
    var lid = '#24140c', x0 = cx - 11, x1 = cx + 11, out = side < 0 ? x0 : x1, s = '';
    if (kind === 'happy' || kind === 'wink') {
      var up = kind === 'happy';
      s += L('M' + x0 + ' ' + (cy + 1) + ' Q' + cx + ' ' + (up ? cy - 7 : cy + 5) + ' ' + x1 + ' ' + (cy + 1), lid, isF ? 2.8 : 2.4);
      s += L('M' + (x0 + 1) + ' ' + (cy + (up ? -6 : -4)) + ' Q' + cx + ' ' + (cy - (up ? 11 : 8)) + ' ' + (x1 - 1) + ' ' + (cy + (up ? -6 : -4)), c.line, 1.1, op(.5));
      if (up) s += L('M' + (x0 + 2) + ' ' + (cy + 6) + ' Q' + cx + ' ' + (cy + 3) + ' ' + (x1 - 2) + ' ' + (cy + 6), c.line, 1, op(.45));
      if (isF) s += L('M' + out + ' ' + (cy + 1) + ' l' + (side * 3.5) + ' ' + (up ? -2.5 : 2), lid, 2);
      return s;
    }
    var e = EYE[kind] || EYE.neutre, ix = (e.ix || 0), iy = (e.iy || 0), ir = e.ir || 5.4;
    var a = almond(cx, cy, e.t, e.b), cid = id + 'e' + (side < 0 ? 'l' : 'r');
    s += '<clipPath id="' + cid + '"><path d="' + a + '"/></clipPath>';
    s += P(a, '#f7f1ea');
    s += '<g clip-path="url(#' + cid + ')">' +
      '<circle cx="' + r1(cx + ix) + '" cy="' + r1(cy + .6 + iy) + '" r="' + ir + '" fill="url(#' + id + 'ir)"/>' +
      '<circle cx="' + r1(cx + ix) + '" cy="' + r1(cy + .6 + iy) + '" r="' + r1(ir * .45) + '" fill="#120804"/>' +
      '<circle cx="' + r1(cx + ix + 1.8) + '" cy="' + r1(cy - 1.4 + iy) + '" r="1.5" fill="#fff"/>' +
      '<circle cx="' + r1(cx + ix - 1.6) + '" cy="' + r1(cy + 2.4 + iy) + '" r=".7" fill="#fff"' + op(.7) + '/>' +
      P('M' + (x0 - 2) + ' ' + (cy - 9) + ' H' + (x1 + 2) + ' V' + r1(cy - e.t * .55) + ' H' + (x0 - 2) + ' Z', c.skinSh, op(.28)) +
      '</g>';
    var upper = 'M' + x0 + ' ' + cy + ' C' + r1(x0 + 5) + ' ' + r1(cy - e.t * 1.33) + ' ' + r1(x1 - 5) + ' ' + r1(cy - e.t * 1.33) + ' ' + x1 + ' ' + cy;
    s += L(upper, lid, isF ? 2.6 : 2);
    s += L('M' + (x0 + 2) + ' ' + r1(cy + .5) + ' C' + r1(x0 + 6) + ' ' + r1(cy + e.b * 1.3) + ' ' + r1(x1 - 6) + ' ' + r1(cy + e.b * 1.3) + ' ' + (x1 - 2) + ' ' + r1(cy + .5), c.line, 1, op(.45));
    // pli de la paupière
    s += L('M' + (x0 + 1) + ' ' + r1(cy - e.t - 2.6) + ' Q' + cx + ' ' + r1(cy - e.t * 1.33 - 4.2) + ' ' + (x1 - 1) + ' ' + r1(cy - e.t - 2.4), c.line, 1.1, op(.5));
    if (isF) s += L('M' + out + ' ' + cy + ' l' + (side * 4) + ' -2.6', lid, 2.2) + L('M' + r1(out - side * 3) + ' ' + r1(cy - e.t * .9) + ' l' + (side * 2.4) + ' -2.6', lid, 1.5) + L('M' + r1(out - side * 6.5) + ' ' + r1(cy - e.t * 1.1) + ' l' + (side * 1.4) + ' -2.6', lid, 1.3);
    return s;
  }
  function eyes(mood, c, id, isF) {
    var k = mood === 'fier' || mood === 'danse' ? 'happy' : mood;
    var l = eye(-19, -6, -1, mood === 'moqueur' ? 'wink' : k, c, id, isF), r = eye(19, -6, 1, k, c, id, isF);
    if (!isF) return l + r;
    // Myriam : grands yeux en amande, coin externe relevé, trait d'eye-liner
    var big = function (cx, side, e) {
      return '<g transform="translate(' + cx + ' -6) rotate(' + (side * -5) + ') scale(1.14) translate(' + (-cx) + ' 6)">' + e +
        L('M' + (cx + side * 10.5) + ' -6.5 l' + (side * 4.5) + ' -3.2', '#1a0d07', 2.2) + '</g>';
    };
    return big(-19, -1, l) + big(19, 1, r);
  }

  /* ---------- sourcils (forme effilée) ---------- */
  var BROWS = { // [intérieur, contrôle, extérieur] pour le sourcil gauche ; le droit est en miroir
    neutre: [[-8, -21], [-19, -26], [-32, -21]], content: [[-8, -23], [-19, -28], [-32, -22]],
    fier: [[-8, -25], [-19, -32], [-32, -24]], danse: [[-8, -25], [-19, -32], [-32, -24]],
    triste: [[-8, -30], [-19, -27], [-32, -18]], surpris: [[-8, -30], [-19, -37], [-32, -28]],
    concentre: [[-7, -13], [-19, -22], [-32, -23]], moqueur: [[-8, -18], [-19, -21], [-32, -18]]
  };
  function brow(p, mirror, w0, w1, color) {
    var m = mirror ? -1 : 1, a = p[0], k = p[1], b = p[2];
    function X(v) { return r1(v * m); }
    return P('M' + X(a[0]) + ' ' + r1(a[1] - w0 / 2) + ' Q' + X(k[0]) + ' ' + r1(k[1] - (w0 + w1) / 2) + ' ' + X(b[0]) + ' ' + r1(b[1] - w1 / 2) +
      ' Q' + X(b[0] + 1.5) + ' ' + r1(b[1]) + ' ' + X(b[0]) + ' ' + r1(b[1] + w1 / 2) +
      ' Q' + X(k[0]) + ' ' + r1(k[1] + (w0 + w1) / 4) + ' ' + X(a[0]) + ' ' + r1(a[1] + w0 / 2) + ' Z', color);
  }
  function brows(mood, c, isF) {
    var w0 = isF ? 3.6 : 5, w1 = isF ? 1.2 : 2.2, col = isF ? c.hair : c.hairD;
    var p = BROWS[mood];
    var right = mood === 'moqueur' ? [[-8, -28], [-19, -40], [-32, -29]] : p;
    return brow(p, false, w0, w1, col) + brow(right, true, w0, w1, col);
  }

  /* ---------- bouche (centre 0, 34) ---------- */
  function closedLips(xl, yl, xr, yr, ym, id, c, full) {
    var lineD = 'M' + xl + ' ' + yl + ' Q0 ' + r1(2 * ym - (yl + yr) / 2) + ' ' + xr + ' ' + yr;
    var up = 'M' + xl + ' ' + yl + ' Q' + r1(xl / 2) + ' ' + r1(ym - 3.6) + ' 0 ' + r1(ym - 2.2) + ' Q' + r1(xr / 2) + ' ' + r1(ym - 3.6) + ' ' + xr + ' ' + yr +
      ' Q0 ' + r1(2 * ym - (yl + yr) / 2) + ' ' + xl + ' ' + yl + ' Z';
    var lo = 'M' + (xl + 1) + ' ' + r1(yl + .4) + ' Q0 ' + r1(2 * ym - (yl + yr) / 2) + ' ' + (xr - 1) + ' ' + r1(yr + .4) +
      ' Q' + r1(xr * .4) + ' ' + r1(ym + (full ? 7.5 : 6)) + ' 0 ' + r1(ym + (full ? 7.5 : 6)) + ' Q' + r1(xl * .4) + ' ' + r1(ym + (full ? 7.5 : 6)) + ' ' + (xl + 1) + ' ' + r1(yl + .4) + ' Z';
    return P(up, c.lipB) + P(lo, 'url(#' + id + 'lp)') +
      '<ellipse cx="2" cy="' + r1(ym + 3.4) + '" rx="4" ry="1.2" fill="#fff"' + op(.3) + '/>' + L(lineD, '#5a2620', 1.4);
  }
  function openMouth(w, top, bot, id, c, tongue, teeth) {
    var cav = 'M' + (-w) + ' ' + top + ' Q0 ' + (top + 4) + ' ' + w + ' ' + top + ' Q' + r1(w * .6) + ' ' + bot + ' 0 ' + bot + ' Q' + r1(-w * .6) + ' ' + bot + ' ' + (-w) + ' ' + top + ' Z';
    var s = P(cav, '#4a1612');
    if (teeth) s += P('M' + (-w + 2) + ' ' + (top + .6) + ' Q0 ' + (top + 4.4) + ' ' + (w - 2) + ' ' + (top + .6) + ' L' + (w - 3.4) + ' ' + (top + 4) + ' Q0 ' + (top + 7) + ' ' + (-w + 3.4) + ' ' + (top + 4) + ' Z', '#fbf7f0');
    if (tongue) s += '<ellipse cx="0" cy="' + r1(bot - 3.4) + '" rx="' + r1(w * .45) + '" ry="3.2" fill="#d4646c"/>';
    s += P('M' + (-w) + ' ' + top + ' Q0 ' + (top - 3) + ' ' + w + ' ' + top + ' Q0 ' + (top + 2) + ' ' + (-w) + ' ' + top + ' Z', c.lipB);
    s += L('M' + r1(-w * .8) + ' ' + r1((top + bot) / 2 + 2) + ' Q' + r1(-w * .5) + ' ' + (bot + 2.4) + ' 0 ' + (bot + 2.4) + ' Q' + r1(w * .5) + ' ' + (bot + 2.4) + ' ' + r1(w * .8) + ' ' + r1((top + bot) / 2 + 2), 'url(#' + id + 'lp)', 3.4);
    return s;
  }
  function mouth(mood, c, id, isF) {
    var smileLines = isF ? '' : L('M-15 19 Q-21 28 -18 38', c.line, 1.2, op(.35)) + L('M15 19 Q21 28 18 38', c.line, 1.2, op(.35));
    switch (mood) {
      case 'content': return smileLines + openMouth(16, 30.5, 44, id, c, false, true);
      case 'fier': return smileLines + openMouth(17, 30, 48, id, c, true, true);
      case 'danse': return smileLines + openMouth(14, 31, 44, id, c, true, true);
      case 'surpris': return '<ellipse cx="0" cy="38" rx="6.5" ry="8.5" fill="#4a1612"/>' +
        '<ellipse cx="0" cy="38" rx="7.5" ry="9.5" fill="none" stroke="url(#' + id + 'lp)" stroke-width="3"/>';
      case 'triste': return closedLips(-12, 37, 12, 37, 33.5, id, c, isF);
      case 'moqueur': return closedLips(-11, 35, 14, 30, 33, id, c, isF) + L('M15.5 29 q2 -1 2.6 -3', c.line, 1.2, op(.6));
      case 'concentre': return closedLips(-12, 34, 11, 33, 34, id, c, isF) +
        P('M7 34 Q17 33 17.5 40 Q15 45.5 9.5 39 Z', '#d4646c', st('#8a3a3a', .8));
      default: return closedLips(-13, 33, 13, 33, 34.5, id, c, isF);
    }
  }

  /* ---------- cheveux ---------- */
  // Hymed : épais, ondulés, en volume vers le haut et l'arrière, courts sur les côtés.
  function scallop(pts, amp, cx, cy) { // contour bosselé (mèches, boucles)
    var d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = mx - cx, ny = my - cy, n = Math.sqrt(nx * nx + ny * ny) || 1;
      d += ' Q' + r1(mx + nx / n * amp) + ' ' + r1(my + ny / n * amp) + ' ' + b[0] + ' ' + b[1];
    }
    return d;
  }
  function hairHymed(c, id) {
    var outer = [[-39, -4], [-44, -22], [-50, -40], [-50, -58], [-40, -74], [-24, -84], [-4, -88], [16, -86], [34, -78], [48, -64], [52, -46], [47, -26], [39, -4]];
    var d = scallop(outer, 4, 0, -30) + ' C37 -18 35 -30 30 -38 C24 -46 12 -51 0 -52 C-12 -52 -24 -47 -30 -40 C-35 -32 -37 -18 -39 -4 Z';
    var s = P(d, 'url(#' + id + 'hr)', st(c.hairD, 1.2));
    s += P('M-39 -4 C-40 -14 -42 -24 -45 -32 L-38 -30 C-38 -20 -38 -12 -39 -4 Z', c.hairHi, op(.4));
    s += P('M39 -4 C40 -14 42 -24 45 -32 L38 -30 C38 -20 38 -12 39 -4 Z', c.hairHi, op(.4));
    var hi = c.hairHi, k = c.hairD;
    s += L('M-30 -42 C-40 -50 -44 -62 -36 -72', hi, 2.2, op(.75)) +
      L('M-20 -48 C-28 -60 -24 -74 -10 -82', hi, 2.4, op(.8)) +
      L('M-6 -51 C-10 -64 -2 -78 12 -84', hi, 2.4, op(.75)) +
      L('M8 -51 C10 -62 22 -72 34 -74', hi, 2.2, op(.7)) +
      L('M20 -47 C30 -54 42 -56 47 -48', hi, 2, op(.6)) +
      L('M-26 -45 C-36 -54 -36 -68 -26 -78', k, 1.6, op(.75)) +
      L('M0 -52 C0 -66 8 -76 24 -80', k, 1.6, op(.75)) +
      L('M14 -50 C24 -58 36 -62 44 -58', k, 1.4, op(.6)) +
      L('M-34 -36 C-44 -42 -48 -52 -44 -62', k, 1.4, op(.6)) +
      L('M28 -42 C38 -44 46 -40 48 -32', k, 1.4, op(.55));
    return s;
  }
  function chechia() {
    return P('M-36 -60 L-31 -92 Q0 -102 31 -92 L36 -60 Q0 -68 -36 -60 Z', '#b8282e', st('#7e161c', 1.4)) + L('M-33 -74 Q0 -82 33 -74', '#8e1b22', 3);
  }
  // Myriam : masse arrière, longue et bouclée.
  function backHairMyriam(c, id) {
    var pts = [[0, -80], [30, -76], [52, -62], [66, -40], [72, -12], [78, 18], [84, 50], [88, 86], [86, 124], [80, 160], [70, 196], [40, 210], [0, 204]];
    var all = pts.concat(pts.slice(0, -1).reverse().map(function (p) { return [-p[0], p[1]]; }));
    var d = scallop(all, 8, 0, 50) + ' Z', cid = id + 'hc';
    var s = '<clipPath id="' + cid + '"><path d="' + d + '"/></clipPath>' + P(d, 'url(#' + id + 'hr)', st(c.hairD, 1.2)) + '<g clip-path="url(#' + cid + ')">';
    var k = 0;
    for (var x = -78; x <= 78; x += 10) {
      var y0 = -66 + Math.abs(x) * .3, len = 270;
      s += g('av-curl', null, L(wave(x, y0, len, 5.5, 9, x * .12), k % 2 ? c.hairHi : c.hairD, k % 2 ? 3 : 3.4, op(k % 2 ? .7 : .6)));
      k++;
    }
    return s + '</g>';
  }
  function frontHairMyriam(c, id) {
    var s = P('M-6 -63 C-30 -63 -48 -48 -48 -22 C-49 -2 -47 18 -52 34 C-46 34 -41 30 -38 24 C-38 8 -38 -8 -35 -20 C-31 -36 -20 -48 -6 -54 Z', 'url(#' + id + 'hr)') +
      P('M-6 -63 C18 -65 44 -56 48 -30 C52 -10 48 12 52 32 C46 32 41 28 38 22 C38 8 38 -6 36 -18 C32 -30 26 -38 18 -42 C10 -46 2 -50 -6 -54 Z', 'url(#' + id + 'hr)') +
      P('M-6 -55 C8 -52 22 -46 32 -32 C36 -26 37 -20 37 -14 C33 -24 26 -32 16 -38 C8 -42 0 -46 -6 -50 Z', c.hair) +
      L('M-4 -53 C10 -50 24 -42 34 -26', c.hairHi, 1.8, op(.7));
    s += L('M-10 -58 C-26 -54 -38 -40 -40 -18', c.hairHi, 2.4, op(.75)) + L('M-6 -58 C16 -58 36 -46 40 -24', c.hairHi, 2.4, op(.75)) +
      L('M-20 -56 C-34 -46 -42 -30 -42 -10', c.hairD, 1.6, op(.7)) + L('M8 -58 C26 -52 40 -38 43 -16', c.hairD, 1.6, op(.7));
    // boucles qui tombent devant les épaules
    var side = function (m) {
      var r = '', xs = [42, 48, 54, 60];
      r += L(wave(m * 50, 16, 140, 6, 10, m * 8), c.hair, 15);
      for (var i = 0; i < xs.length; i++) {
        r += g('av-curl', null, L(wave(m * xs[i], 14 + i * 4, 140 - i * 12, 4.5, 8.5, m * 8), i % 2 ? c.hairHi : c.hairD, i % 2 ? 3 : 3.4, op(.8)));
      }
      return r;
    };
    return s + side(-1) + side(1);
  }

  /* ---------- tête ---------- */
  function head(who, mood, c, id, opts) {
    var isF = who === 'myriam', s = '';
    // oreilles
    var ear = function (m) {
      return P('M' + (m * 37) + ' -12 C' + (m * 46) + ' -16 ' + (m * 48) + ' 0 ' + (m * 44) + ' 10 C' + (m * 42) + ' 17 ' + (m * 38) + ' 18 ' + (m * 36) + ' 14 Z', 'url(#' + id + 'sk)', st(c.line, 1)) +
        L('M' + (m * 41) + ' -6 C' + (m * 44) + ' -2 ' + (m * 43) + ' 6 ' + (m * 40) + ' 9', c.skinSh, 1.4);
    };
    s += ear(-1) + ear(1);
    // visage
    s += isF
      ? P('M0 -60 C24 -60 38 -44 38 -20 C38 -2 36 14 30 28 C24 42 13 52 0 53 C-13 52 -24 42 -30 28 C-36 14 -38 -2 -38 -20 C-38 -44 -24 -60 0 -60 Z', 'url(#' + id + 'sk)', st(c.line, 1.2))
      : P('M0 -62 C24 -62 38 -48 38 -24 C39 -6 38 8 35 22 C32 38 22 52 10 58 C6 60 -6 60 -10 58 C-22 52 -32 38 -35 22 C-38 8 -39 -6 -38 -24 C-38 -48 -24 -62 0 -62 Z', 'url(#' + id + 'sk)', st(c.line, 1.2));
    // modelé : tempes, pommettes, mâchoire
    s += P('M30 -40 C37 -26 37 0 33 20 C30 34 22 46 12 52 C24 40 30 22 31 0 C32 -16 32 -30 30 -40 Z', c.skinSh, op(isF ? .16 : .26));
    s += '<ellipse cx="-24" cy="15" rx="10" ry="6" fill="url(#' + id + 'bl)"/><ellipse cx="24" cy="15" rx="10" ry="6" fill="url(#' + id + 'bl)"/>';
    s += '<ellipse cx="-6" cy="-40" rx="12" ry="7" fill="#fff"' + op(.08) + '/>';
    // nez
    s += L('M-4 -10 C-5 2 -7 12 -8 17', c.skinSh, 1.6, op(isF ? .4 : .6)) +
      P('M-6 20 C-4 17 -2 18 0 19.5 C2 18 4 17 6 20 C4 22.5 -4 22.5 -6 20 Z', c.skinSh, op(.45)) +
      L('M-9 17 C-11 20 -9.5 22.5 -6 22.5', c.line, 1.2, op(isF ? .45 : .65)) + L('M9 17 C11 20 9.5 22.5 6 22.5', c.line, 1.2, op(isF ? .45 : .65)) +
      '<ellipse cx="1" cy="15" rx="2.6" ry="2" fill="#fff"' + op(.4) + '/>';
    if (!isF) { // barbe courte bien fournie, avec moustache
      s += P('M-38 -6 C-37 12 -34 26 -28 38 C-20 54 -10 63 0 63 C10 63 20 54 28 38 C34 26 37 12 38 -6 C35 6 30 14 22 18 C17 21 15 25 15 30 ' +
        'C15 38 10 44 0 44 C-10 44 -15 38 -15 30 C-15 25 -17 21 -22 18 C-30 14 -35 6 -38 -6 Z', c.hair, op(.68) + st(c.hair, 2.4) + ' stroke-opacity=".3"');
      s += L('M-30 26 l1 3 M-24 36 l1 3 M-14 50 l.5 3 M0 54 v3 M14 50 l-.5 3 M24 36 l-1 3 M30 26 l-1 3 M-34 10 l1 3 M34 10 l-1 3', c.hairHi, 1, op(.5));
    }
    s += g('av-mouth', null, mouth(mood, c, id, isF));
    if (!isF) s += P('M-16 30.5 C-12 26 -5 25 0 26.6 C5 25 12 26 16 30.5 C12 29 6 29.4 0 29.6 C-6 29.4 -12 29 -16 30.5 Z', c.hair, op(.85));
    s += g('av-eyes', null, eyes(mood, c, id, isF));
    s += g('av-brows', null, brows(mood, c, isF));
    if (isF) {
      // lunettes fines et dorées, légèrement œil-de-chat
      var cat = function (m) {
        var x = m * 19;
        return P('M' + (x - m * 13.5) + ' -9 C' + (x - m * 13) + ' -17 ' + (x + m * 6) + ' -18.5 ' + (x + m * 15.5) + ' -15 C' + (x + m * 17) + ' -6 ' + (x + m * 11) + ' 5.5 ' + x + ' 6 C' + (x - m * 9) + ' 6 ' + (x - m * 14) + ' 0 ' + (x - m * 13.5) + ' -9 Z',
          '#fff', ' fill-opacity=".1" stroke="url(#' + id + 'gd)" stroke-width="1.5"') +
          L('M' + (x - m * 6) + ' -14.5 Q' + (x + m * 2) + ' -16 ' + (x + m * 8) + ' -14', '#fff', 1, op(.5));
      };
      s += '<g class="av-glasses">' + cat(-1) + cat(1) + L('M-5.5 -10 Q0 -13 5.5 -10', 'url(#' + id + 'gd)', 1.4) + '</g>';
      s += g('av-hair-front', [0, -60], frontHairMyriam(c, id));
      var ring = function (m) {
        return '<g><circle cx="' + (m * 39) + '" cy="15" r="2" fill="url(#' + id + 'gd)"/>' +
          P('M' + (m * 39) + ' 17 L' + (m * 35.5) + ' 26 L' + (m * 39) + ' 35 L' + (m * 42.5) + ' 26 Z', 'url(#' + id + 'gd)', st(GOLD_D, .8)) +
          '<circle cx="' + (m * 39) + '" cy="37.5" r="2" fill="url(#' + id + 'gd)"/></g>';
      };
      s += ring(-1) + ring(1);
    } else {
      s += g('av-hair', [0, -60], hairHymed(c, id));
      if (opts.chechia) s += chechia();
      // lunettes rondes en écaille (monture ambrée et brune)
      var lens = function (x) {
        return '<circle cx="' + x + '" cy="-5" r="14.5" fill="#fff"' + op(.08) + '/>' +
          '<circle cx="' + x + '" cy="-5" r="14.5" fill="none" stroke="#a5652c" stroke-width="2.8"/>' +
          '<circle cx="' + x + '" cy="-5" r="14.5" fill="none" stroke="#3a1e0c" stroke-width="2.8" stroke-dasharray="8 3 3 6 5 4"' + op(.75) + '/>' +
          '<circle cx="' + x + '" cy="-5" r="14.5" fill="none" stroke="#dda463" stroke-width="1.1" stroke-dasharray="3 11"/>' +
          L('M' + (x - 9) + ' -14 A11 11 0 0 1 ' + (x + 2) + ' -16.5', '#fff', 1.4, op(.5));
      };
      s += '<g class="av-glasses">' + lens(-19) + lens(19) +
        L('M-5 -9 Q0 -12 5 -9', '#7a4520', 2.6) + L('M-33.5 -7 L-39 -6', '#7a4520', 2.4) + L('M33.5 -7 L39 -6', '#7a4520', 2.4) + '</g>';
    }
    if (mood === 'triste') {
      s += g('av-fx av-tear', null, P('M-26 4 C-30 11 -32 15 -32 18 A6 6 0 0 0 -20 18 C-20 15 -22 11 -26 4 Z', '#9fd6f0', st('#3d86ad', 1.4)) +
        '<circle cx="-28" cy="16" r="1.5" fill="#fff"/>');
    }
    return s;
  }

  /* ---------- bras (repère : épaule en 0,0, bras « au repos » vers le bas) ---------- */
  function arm(side, sx, sy, pose, k, look, c) {
    var a = pose[0], b = pose[1] || 0, L1 = look.l1 * k, L2 = look.l2 * k, w = look.w * k;
    var d1 = dir(a), d2 = dir(a + b);
    var ex = d1[0] * L1, ey = d1[1] * L1, hx = ex + d2[0] * L2, hy = ey + d2[1] * L2;
    var pts = '0,0 ' + r1(ex) + ',' + r1(ey) + ' ' + r1(hx) + ',' + r1(hy);
    var s = '<polyline points="' + pts + '" fill="none" stroke="' + look.edge + '" stroke-width="' + r1(w + 1.4 * k) + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<polyline points="' + pts + '" fill="none" stroke="' + look.sleeve + '" stroke-width="' + r1(w) + '" stroke-linecap="round" stroke-linejoin="round"/>';
    var nx = -d2[1], ny = d2[0];
    if (look.cuff) { // manche évasée du caftan, galon doré
      var cw = look.cw * k, bx = hx - d2[0] * 8 * k, by = hy - d2[1] * 8 * k;
      s += P('M' + r1(bx + nx * w * .45) + ' ' + r1(by + ny * w * .45) + ' L' + r1(hx + nx * cw) + ' ' + r1(hy + ny * cw) +
        ' L' + r1(hx - nx * cw) + ' ' + r1(hy - ny * cw) + ' L' + r1(bx - nx * w * .45) + ' ' + r1(by - ny * w * .45) + ' Z', look.sleeve, st(look.edge, .7 * k)) +
        L('M' + r1(hx + nx * cw) + ' ' + r1(hy + ny * cw) + ' L' + r1(hx - nx * cw) + ' ' + r1(hy - ny * cw), GOLD, 2.2 * k);
    } else { // poignet brodé vert et rouge
      var mx = hx - d2[0] * 3 * k, my = hy - d2[1] * 3 * k, wx = nx * w * .5, wy = ny * w * .5;
      s += L('M' + r1(mx + wx) + ' ' + r1(my + wy) + ' L' + r1(mx - wx) + ' ' + r1(my - wy), DZ_G, 2 * k) +
        L('M' + r1(mx + wx * .8 - d2[0] * 1.6 * k) + ' ' + r1(my + wy * .8 - d2[1] * 1.6 * k) + ' L' + r1(mx - wx * .8 - d2[0] * 1.6 * k) + ' ' + r1(my - wy * .8 - d2[1] * 1.6 * k), DZ_R, 1 * k, ' stroke-dasharray="' + r1(1.2 * k) + ' ' + r1(1.2 * k) + '"');
    }
    var hcx = hx + d2[0] * 3.6 * k, hcy = hy + d2[1] * 3.6 * k, ang = r1(a + b);
    s += '<g transform="translate(' + r1(hcx) + ' ' + r1(hcy) + ') rotate(' + ang + ')">' +
      '<ellipse cx="0" cy="0" rx="' + r1(3.4 * k) + '" ry="' + r1(4.4 * k) + '" fill="' + c.skin + '"' + st(c.line, .6 * k) + '/>' +
      '<ellipse cx="' + r1(-side * 2.6 * k) + '" cy="' + r1(-1.2 * k) + '" rx="' + r1(1.2 * k) + '" ry="' + r1(2.4 * k) + '" fill="' + c.skin + '"' + st(c.line, .5 * k) + ' transform="rotate(' + (side * 25) + ')"/>' +
      '</g>';
    return g('av-arm-' + (side < 0 ? 'l' : 'r'), [sx, sy], at(sx, sy, 1, s));
  }

  var POSE_FULL = {
    neutre: [[6, -4], [-6, 4]], content: [[8, -4], [-160, -22]], fier: [[150, 15], [-150, -15]], triste: [[2], [-2]],
    moqueur: [[6, -4], [-42, 100]], danse: [[140, 30], [-60, -50]], surpris: [[40, -35], [-40, 35]],
    concentre: [[6, -4], [-28, 128]]
  };

  /* ---------- tenues ---------- */
  function embroidery(d, w) { // galon brodé vert et rouge (algérien)
    return L(d, DZ_G, w) + '<path d="' + d + '" fill="none" stroke="' + DZ_R + '" stroke-width="' + r1(w * .45) + '" stroke-dasharray="' + r1(w * .45) + ' ' + r1(w * .6) + '" stroke-linecap="round"/>';
  }
  function knit(x0, x1, y0, y1, step, color) { // texture tricotée légère (clin d'œil au pull de la photo)
    var d = '';
    for (var y = y0; y <= y1; y += step) d += 'M' + x0 + ' ' + y + ' H' + x1 + ' ';
    return '<path d="' + d + '" stroke="' + color + '" stroke-width="' + r1(step * .25) + '" stroke-dasharray="' + r1(step * .5) + ' ' + r1(step * .35) + '" fill="none"' + op(.35) + '/>';
  }

  function torsoBust(who, c, id) {
    var neck = P('M87 112 C88 130 87 146 86 158 Q100 172 114 158 C113 146 112 130 113 112 Z', 'url(#' + id + 'nk)', st(c.line, 1)) +
      L('M92 150 Q100 156 108 150', c.skinSh, 1.4, op(.5));
    var s = '';
    if (who === 'hymed') {
      s += P('M70 160 C76 146 124 146 130 160 Q100 152 70 160 Z', '#8f6238') + neck;
      s += P('M0 240 L0 194 C6 176 34 166 68 161 C78 159 84 157 87 155 Q100 172 113 155 C116 157 122 159 132 161 C166 166 194 176 200 194 L200 240 Z', 'url(#' + id + 'rb)', st('#cfc4b2', 1.2));
      s += knit(30, 170, 176, 200, 5, '#cbbfa9');
      // burnous en laine camel sur les épaules
      s += P('M0 240 L0 186 C10 172 36 164 70 160 C78 159 83 158 87 157 C78 168 72 184 70 240 Z', 'url(#' + id + 'cp)', st('#6f4a2a', 1.2)) +
        P('M200 240 L200 186 C190 172 164 164 130 160 C122 159 117 158 113 157 C122 168 128 184 130 240 Z', 'url(#' + id + 'cp)', st('#6f4a2a', 1.2)) +
        L('M20 186 Q40 176 62 174', '#6f4a2a', 1.6, op(.6)) + L('M180 186 Q160 176 138 174', '#6f4a2a', 1.6, op(.6)) +
        L('M44 200 Q50 186 64 180', '#6f4a2a', 1.4, op(.5)) + L('M156 200 Q150 186 136 180', '#6f4a2a', 1.4, op(.5));
      s += embroidery('M87 156 Q100 174 113 156', 4) + embroidery('M100 168 L100 200', 4);
      s += '<g fill="#8a5a33" stroke="#4a2d18" stroke-width="1"><circle cx="105" cy="178" r="2.3"/><circle cx="105" cy="186" r="2.3"/><circle cx="105" cy="194" r="2.3"/></g>';
    } else {
      s += neck;
      s += P('M30 240 L32 200 C16 190 22 170 68 161 C78 159 84 157 87 155 L100 186 L113 155 C116 157 122 159 132 161 C178 170 184 190 168 200 L170 240 Z', 'url(#' + id + 'rb)', st(EMER_D, 1.2));
      s += P('M31 240 L32 196 Q100 206 168 196 L169 240 Z', 'url(#' + id + 'gd)', st(GOLD_D, 1)) + L('M34 200.5 Q100 210 166 200.5', GOLD_D, 1, ' stroke-dasharray="3 3"');
      s += P('M86 156 L100 186 L114 156 L110 155 L100 176 L90 155 Z', BORD);
      s += L('M85 155 L100 188 L115 155', 'url(#' + id + 'gd)', 3.4) + L('M100 188 L100 200', 'url(#' + id + 'gd)', 3);
      s += '<g fill="url(#' + id + 'gd)" stroke="' + GOLD_D + '" stroke-width=".6"><circle cx="104" cy="192" r="1.8"/><circle cx="104" cy="198" r="1.8"/></g>';
      s += L('M60 170 Q70 166 78 170 Q74 176 66 176', GOLD, 1.6, op(.85)) + L('M140 170 Q130 166 122 170 Q126 176 134 176', GOLD, 1.6, op(.85)) +
        L('M36 178 Q50 170 64 170', '#2a9a76', 1.6, op(.6)) + L('M164 178 Q150 170 136 170', '#2a9a76', 1.6, op(.6));
      s += L('M90 158 Q100 170 110 158', 'url(#' + id + 'gd)', 1) + '<circle cx="100" cy="167" r="2" fill="url(#' + id + 'gd)"/>';
    }
    return s;
  }

  function figureFull(who, c, id) {
    // renvoie [arrière (cape), robe, pieds]
    var back = '', robe = '', feet;
    var shoe = who === 'hymed' ? '#f1c04c' : GOLD;
    feet = g('av-foot-l', [92, 187], P('M83 190 Q84 184 92 183 Q98 183.5 98 190 Z', shoe, st('#8a6410', .8))) +
      g('av-foot-r', [108, 187], P('M117 190 Q116 184 108 183 Q102 183.5 102 190 Z', shoe, st('#8a6410', .8)));
    var neck = P('M96.6 44 L96.4 58 Q100 62 103.6 58 L103.4 44 Z', 'url(#' + id + 'nk)', st(c.line, .4));
    if (who === 'hymed') {
      back = P('M78 61 C70 90 65 140 62 178 Q100 184 138 178 C135 140 130 90 122 61 Q100 55 78 61 Z', 'url(#' + id + 'cp)', st('#6f4a2a', .7));
      robe = neck + P('M80 61 Q100 56 120 61 C124 65 125 72 124 80 L125 120 C126 145 127 165 128 183 Q100 187 72 183 C73 165 74 145 75 120 L76 80 C75 72 76 65 80 61 Z', 'url(#' + id + 'rb)', st('#cfc4b2', .7)) +
        knit(78, 122, 66, 180, 3, '#d2c6b0') +
        L('M88 100 Q87 140 86 180', '#ddd2bf', 1.2) + L('M113 100 Q114 140 115 180', '#ddd2bf', 1.2) +
        // pans du burnous sur les épaules
        P('M78 61 C72 66 70 74 70 84 C69 110 66 150 64 176 L71 177 C72 150 74 110 77 86 C78 76 80 68 85 62 Z', 'url(#' + id + 'cp)', st('#6f4a2a', .6)) +
        P('M122 61 C128 66 130 74 130 84 C131 110 134 150 136 176 L129 177 C128 150 126 110 123 86 C122 76 120 68 115 62 Z', 'url(#' + id + 'cp)', st('#6f4a2a', .6)) +
        embroidery('M95.5 59 Q100 66 104.5 59', 1.8) + embroidery('M100 64 L100 96', 1.8) +
        '<g fill="#8a5a33"><circle cx="102.2" cy="70" r="1"/><circle cx="102.2" cy="76" r="1"/><circle cx="102.2" cy="82" r="1"/></g>' +
        embroidery('M73 178 Q100 182.5 127 178', 2);
    } else {
      robe = neck +
        P('M87 101 Q100 104 113 101 C120 112 124 124 126 140 C129 160 133 172 137 184 Q100 190 63 184 C67 172 71 160 74 140 C76 124 80 112 87 101 Z', 'url(#' + id + 'rb)', st(EMER_D, .7)) +
        P('M97 106 L103 106 L113 186 Q100 188 87 186 Z', 'url(#' + id + 'cp)') +
        L('M97 106 L87 186', 'url(#' + id + 'gd)', 1.6) + L('M103 106 L113 186', 'url(#' + id + 'gd)', 1.6) +
        L('M90 120 Q86 150 80 182', '#0f5a44', 1.2, op(.7)) + L('M110 120 Q114 150 120 182', '#0f5a44', 1.2, op(.7)) +
        P('M81 61 Q100 56 119 61 C123 68 122 77 118 85 C116 91 114 96 113.5 102 Q100 105 86.5 102 C86 96 84 91 82 85 C78 77 77 68 81 61 Z', 'url(#' + id + 'rb)', st(EMER_D, .7)) +
        P('M95 60 L100 70 L105 60 Z', BORD) + L('M94 59.5 L100 71 L106 59.5', 'url(#' + id + 'gd)', 1.4) + L('M100 71 L100 99', 'url(#' + id + 'gd)', 1.2) +
        '<g fill="url(#' + id + 'gd)"><circle cx="101.8" cy="76" r=".8"/><circle cx="101.8" cy="81" r=".8"/><circle cx="101.8" cy="86" r=".8"/><circle cx="101.8" cy="91" r=".8"/></g>' +
        // mdamma : ceinture dorée
        P('M86 97 Q100 101 114 97 L115 106 Q100 110 85 106 Z', 'url(#' + id + 'gd)', st(GOLD_D, .7)) +
        L('M87.5 101.5 Q100 105 112.5 101.5', GOLD_D, .6, ' stroke-dasharray="1.2 1.6"') +
        '<ellipse cx="100" cy="103.5" rx="4.6" ry="3.8" fill="url(#' + id + 'gd)"' + st(GOLD_D, .8) + '/><circle cx="100" cy="103.5" r="1.5" fill="' + BORD + '"/>' +
        L('M64 181.5 Q100 188 136 181.5', 'url(#' + id + 'gd)', 2.2);
    }
    return [back, robe, feet];
  }

  function fx(mood, full) {
    var s;
    if (mood === 'danse') {
      var note = function (x, y, sc, col) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')"><ellipse cx="0" cy="0" rx="5" ry="3.8" transform="rotate(-20)" fill="' + col + '"/>' +
          '<path d="M4 -1 L4 -20 Q10 -16 13 -10" fill="none" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round"/></g>';
      };
      s = full ? note(46, 40, .9, '#1f4e5f') + note(156, 30, .8, '#c0532b') + note(160, 76, .7, '#e0a526')
        : note(22, 44, 1.1, '#1f4e5f') + note(178, 32, .9, '#c0532b');
      return g('av-fx av-notes', null, s);
    }
    if (mood === 'fier') {
      var star = function (x, y, sc, col) {
        return '<path transform="translate(' + x + ' ' + y + ') scale(' + sc + ')" d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z" fill="' + col + '"/>';
      };
      s = full ? star(40, 18, 1.1, '#e0a526') + star(162, 14, 1, '#c0532b') + star(158, 52, .8, '#1f4e5f') + star(44, 56, .7, '#c0532b')
        : star(30, 26, 1.3, '#e0a526') + star(172, 24, 1.1, '#c0532b') + star(184, 70, .8, '#e0a526');
      return g('av-fx av-sparkles', null, s);
    }
    if (mood === 'surpris') {
      s = full ? L('M80 8 L75 2 M100 2 L100 -4 M120 8 L125 2', '#c0532b', 2.2)
        : L('M42 22 L32 12 M100 6 L100 -4 M158 22 L168 12', '#c0532b', 3.4);
      return g('av-fx av-burst', null, s);
    }
    return '';
  }

  /* ---------- assemblage ---------- */
  function svg(who, mood, opts) {
    opts = opts || {};
    who = PEOPLE[who] ? who : 'hymed';
    mood = MOODS.indexOf(mood) >= 0 ? mood : 'neutre';
    var c = PEOPLE[who], full = !!opts.full, id = 'av' + (++uid), isF = who === 'myriam';
    var look = isF
      ? { sleeve: '#178061', edge: EMER_D, w: 9.5, l1: 31, l2: 27, cuff: true, cw: 7 }
      : { sleeve: '#fbf6ec', edge: '#c9bda8', w: 9.5, l1: 31, l2: 28 };
    var hx, hy, hs, body, headO, inner, backHair = '';
    if (full) {
      hx = 100; hy = 33; hs = .27; headO = [100, 48];
      var parts = figureFull(who, c, id), pose = POSE_FULL[mood];
      var arms = arm(-1, 78, 64, pose[0], 1, look, c) + arm(1, 122, 64, pose[1], 1, look, c);
      if (isF) backHair = g('av-headb', headO, g('av-hair', [100, 14], at(hx, hy, hs, backHairMyriam(c, id))));
      var headG = g('av-head', headO, at(hx, hy, hs, head(who, mood, c, id, opts)));
      var shadow = '<ellipse cx="100" cy="190" rx="34" ry="4" fill="#1f4e5f"' + op(.12) + '/>';
      inner = parts[0] + backHair + parts[2] + g('av-torso', [100, 120], parts[1]) + headG + arms;
      if (mood === 'danse') inner = '<g transform="rotate(-5 100 188)">' + inner + '</g>';
      body = shadow + g('av-body', [100, 190], inner) + fx(mood, true);
    } else {
      hx = 100; hy = isF ? 92 : 98; hs = isF ? 1.06 : 1.1; headO = [100, 160];
      if (isF) backHair = g('av-headb', headO, g('av-hair', [100, 16], at(hx, hy, hs, backHairMyriam(c, id))));
      var headB = g('av-head', headO, at(hx, hy, hs, head(who, mood, c, id, opts)));
      var bArms = mood === 'fier' ? arm(-1, 38, 204, [172, -6], 1.4, look, c) + arm(1, 162, 204, [-172, 6], 1.4, look, c) : '';
      inner = backHair + g('av-torso', [100, 200], torsoBust(who, c, id)) + headB + bArms;
      if (mood === 'danse') inner = '<g transform="rotate(-3 100 200)">' + inner + '</g>';
      body = g('av-body', [100, 200], inner) + fx(mood, false);
    }
    var label = opts.label || (c.name + ', ' + LABELS[mood]);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" class="av av-' + who + ' av-m-' + mood + (full ? ' av-full' : ' av-bust') +
      (opts.cls ? ' ' + opts.cls : '') + '" role="img" aria-label="' + label + '">' + defs(id, who, c) + body + '</svg>';
  }

  window.AVATARS = {
    svg: svg,
    moods: MOODS.slice(),
    labels: LABELS,
    people: ['hymed', 'myriam'],
    animations: ['av-dance', 'av-pop', 'av-enter-dance', 'av-cheer', 'av-sad', 'av-blink']
  };
})();
