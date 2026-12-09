/* Masri — avatars illustrés de Hymed (algérien) et Myriam (marocaine). Version 4 : style cartoon
 * de la v1, enrichi de détails (ombres douces, reflets, lunettes en écaille, broderies) et d'accessoires.
 * SVG inline généré par code, sans dépendance ni ressource externe.
 *
 *   AVATARS.svg(who, mood, opts) -> chaîne <svg>
 *     who  : 'hymed' | 'myriam' | 'vendeur' (le vendeur du souk cairote)
 *     mood : une des AVATARS.moods (défaut 'neutre')
 *     opts : { full: bool  (corps entier ; sinon buste),
 *              cls: 'av-dance av-blink'  (classes ajoutées à la racine),
 *              chechia: bool (chéchia rouge pour Hymed),
 *              accessoires : false pour les masquer (montre, sac, bracelets, pochette),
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
      skin: '#f6d8bd', skinSh: '#e5b896', hair: '#2b1d16', hairHi: '#6a4a36',
      lip: '#b25e52', blush: '#f08c78', iris: '#5b3520'
    },
    vendeur: { // vendeur du souk du Caire, la cinquantaine, sympathique et rusé
      name: 'Le vendeur',
      skin: '#e2ae82', skinSh: '#c48c60', hair: '#2e2621', hairHi: '#9d958c', browW: 6.6,
      lip: '#a8564a', blush: '#e58670', iris: '#4a2c1a'
    },
    myriam: {
      name: 'Myriam',
      skin: '#d8a072', skinSh: '#b97f50', hair: '#24140c', hairHi: '#5e3824', caramel: '#c58a4e',
      lip: '#b04c4c', blush: '#e06a5a', iris: '#5a321b'
    }
  };

  var MOODS = ['neutre', 'content', 'fier', 'triste', 'moqueur', 'danse', 'surpris', 'concentre',
    // poses drôles (pensées pour le corps entier ; en buste, repli sur l'expression la plus proche)
    'court', 'couscous', 'the', 'boude', 'facepalm', 'dort',
    // humeurs du vendeur (marchent aussi pour Hymed et Myriam)
    'accueil', 'vend', 'choque', 'pleure', 'presse', 'accepte', 'rappelle'];
  var VENDEUR_MOODS = ['accueil', 'vend', 'choque', 'pleure', 'presse', 'accepte', 'rappelle'];
  // expression du visage utilisée par chaque pose
  var FACE = { court: 'fier', couscous: 'content', the: 'concentre', facepalm: 'triste',
    accueil: 'content', vend: 'moqueur', choque: 'surpris', pleure: 'triste', presse: 'presse', accepte: 'fier', rappelle: 'crie' };
  var LABELS = {
    neutre: 'neutre', content: 'content', fier: 'fier', triste: 'triste',
    moqueur: 'moqueur', danse: 'danse', surpris: 'surpris', concentre: 'concentré',
    accueil: 'accueille', vend: 'vante sa marchandise', choque: 'choqué', pleure: 'pleure (pour de faux)', presse: 'pressé', accepte: 'accepte', rappelle: 'rappelle le client',
    court: 'court avec son drapeau', couscous: 'porte le couscous', the: 'verse le thé', boude: 'boude', facepalm: 'désespéré', dort: 'dort'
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
    var hi = c.caramel && y > 30 ? c.caramel : c.hairHi; // reflets caramel sur les pointes
    return '<g' + (cls ? ' class="' + cls + '"' : '') + '><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c.hair + '"' + SW + '/>' +
      line('M' + r1(x - r * .4) + ' ' + r1(y + r * .15) + 'A' + r1(r * .42) + ' ' + r1(r * .42) + ' 0 1 1 ' + r1(x + r * .3) + ' ' + r1(y - r * .3), hi, 1.9) +
      (r > 11 ? line('M' + r1(x + r * .2) + ' ' + r1(y + r * .55) + ' q' + r1(r * .3) + ' -' + r1(r * .15) + ' ' + r1(r * .45) + ' -' + r1(r * .5), hi, 1.4) : '') + '</g>';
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
      line('M-30 -44 Q-14 -54 8 -54', c.hairHi, 2.6) + line('M16 -52 Q32 -48 40 -36', c.hairHi, 2.6) +
      line('M-12 -58 Q-14 -46 -22 -34', '#3e2416', 1.6) /* raie un peu sur le côté */;
    var pts = [[-40, -26, 9], [-26, -40, 8]];
    for (var i = 0; i < pts.length; i++) s += curl(pts[i][0], pts[i][1], pts[i][2], c);
    // boucles qui encadrent le visage
    var side = [[-47, 6, 9], [-50, 26, 10], [-48, 47, 10], [-42, 64, 9], [47, 6, 9], [50, 26, 10], [48, 47, 10], [42, 64, 9]];
    for (i = 0; i < side.length; i++) s += curl(side[i][0], side[i][1], side[i][2], c, 'av-curl');
    return s;
  }

  // Cheveux de Hymed : brun foncé, ondulés, en banane (volume vers le haut et l'arrière), courts sur les côtés.
  function hairHymed(c) {
    return '<g transform="translate(0 -30) scale(1 .9) translate(0 30)"><path d="M-43 4 C-47 -16 -49 -34 -44 -48 C-41 -58 -34 -66 -24 -68 C-20 -74 -10 -77 -2 -74 C4 -79 16 -79 22 -73 C32 -73 42 -64 45 -52 C49 -36 47 -14 43 4 L39 -6 C38 -16 35 -22 29 -26 C20 -31 6 -32 -6 -30 C-18 -30 -30 -27 -36 -18 L-39 -6 Z" fill="' + c.hair + '"' + SW + '/>' +
      '<path d="M-22 -58 C-12 -68 8 -70 26 -63 C12 -62 0 -60 -12 -52 Z" fill="' + c.hairHi + '" opacity=".75"/>' +
      line('M-32 -30 C-38 -44 -32 -56 -20 -62', c.hairHi, 2.2) + line('M-14 -31 C-16 -46 -6 -58 8 -64', c.hairHi, 2.2) +
      line('M6 -31 C10 -44 22 -54 34 -55', c.hairHi, 2) + line('M22 -28 C30 -34 38 -38 42 -44', c.hairHi, 1.8) +
      line('M-36 -38 C-40 -48 -38 -56 -32 -60', '#1a110c', 1.6) + line('M-2 -31 C0 -44 10 -54 22 -58', '#1a110c', 1.6) +
      // côtés courts (dégradé)
      '<path d="M-40 -6 L-38 -16 L-36 8 L-40 8 Z" fill="' + c.hair + '"/><path d="M40 -6 L38 -16 L36 8 L40 8 Z" fill="' + c.hair + '"/>' +
      '<path d="M-43 2 C-45 -8 -45 -18 -44 -26 L-40 -22 C-40 -12 -40 -4 -40 4 Z" fill="' + c.hairHi + '" opacity=".45"/>' +
      '<path d="M43 2 C45 -8 45 -18 44 -26 L40 -22 C40 -12 40 -4 40 4 Z" fill="' + c.hairHi + '" opacity=".45"/></g>';
  }

  // Vendeur : cheveux courts poivre et sel sur les côtés, petite calotte (ṭa'iya) blanche brodée
  function taqiya(c) {
    var s = '<path d="M-42 6 C-44 -6 -43 -16 -40 -24 L-35 -22 C-37 -12 -37 -2 -38 8 Z" fill="' + c.hair + '"' + SW + '/>' +
      '<path d="M42 6 C44 -6 43 -16 40 -24 L35 -22 C37 -12 37 -2 38 8 Z" fill="' + c.hair + '"' + SW + '/>' +
      line('M-40 -16 l2 6 M40 -16 l-2 6', c.hairHi, 1.6) +
      '<path d="M-40 -24 C-40 -58 40 -58 40 -24 Q0 -32 -40 -24 Z" fill="#fbf8f1"' + SW + '/>' +
      '<path d="M-38 -27 Q0 -35 38 -27" fill="none" stroke="#c9bfa9" stroke-width="3"/>' +
      '<path d="M-30 -36 Q0 -44 30 -36" fill="none" stroke="#c9bfa9" stroke-width="1.4" stroke-dasharray="2 3"/>' +
      '<path d="M-24 -46 Q0 -52 24 -46" fill="none" stroke="#c9bfa9" stroke-width="1.4" stroke-dasharray="2 3"/>' +
      '<ellipse cx="-14" cy="-46" rx="8" ry="3.4" fill="#fff" opacity=".7"/>';
    return s;
  }

  function chechia() {
    return '<path d="M-38 -34 L-33 -70 Q0 -80 33 -70 L38 -34 Q0 -44 -38 -34 Z" fill="#b8282e"' + SW + '/>' +
      '<path d="M-33 -70 Q0 -80 33 -70 L34 -64 Q0 -73 -34 -64 Z" fill="#d23a3f"/>' + line('M-36 -46 Q0 -55 36 -46', '#8e1b22', 3);
  }

  function eyeOpen(x, y, c, isF, small) {
    var ry = small ? 5.6 : 6.8;
    var s = '<ellipse cx="' + x + '" cy="' + y + '" rx="5.6" ry="' + ry + '" fill="' + c.iris + '" stroke="#22160f" stroke-width="1.2"/>' +
      '<ellipse cx="' + x + '" cy="' + r1(y + .4) + '" rx="3.2" ry="' + r1(ry * .62) + '" fill="#160d08"/>' +
      '<circle cx="' + r1(x + 1.9) + '" cy="' + r1(y - 2.4) + '" r="2" fill="#fff"/>' +
      '<circle cx="' + r1(x - 1.8) + '" cy="' + r1(y + 2.6) + '" r=".9" fill="#fff" opacity=".8"/>';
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
        return '<circle cx="' + L + '" cy="2" r="8.6" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="' + L + '" cy="2" r="4" fill="#22160f"/><circle cx="' + (L + 1.4) + '" cy=".6" r="1.3" fill="#fff"/>' +
          '<circle cx="' + R + '" cy="2" r="8.6" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="' + R + '" cy="2" r="4" fill="#22160f"/><circle cx="' + (R + 1.4) + '" cy=".6" r="1.3" fill="#fff"/>';
      case 'moqueur':
        return line('M-24 5 Q-16 -2 -8 5', '#22160f', 3.6) + eyeOpen(R, y - 1, c, isF);
      case 'concentre':
        return '<path d="M-22 4 A6 5.5 0 0 0 -10 4 Z" fill="#22160f"/>' + line('M-24 3 L-8 5', '#22160f', 3.2) +
          '<path d="M10 4 A6 5.5 0 0 0 22 4 Z" fill="#22160f"/>' + line('M8 5 L24 3', '#22160f', 3.2);
      case 'triste':
        return eyeOpen(L, y + 2, c, isF, true) + eyeOpen(R, y + 2, c, isF, true);
      case 'boude': // paupières mi-closes, regard hautain
        return line('M-24 4 L-8 4', '#22160f', 3.4) + '<path d="M-22 4.5 A6 4.5 0 0 0 -10 4.5 Z" fill="#22160f"/>' +
          line('M8 4 L24 4', '#22160f', 3.4) + '<path d="M10 4.5 A6 4.5 0 0 0 22 4.5 Z" fill="#22160f"/>';
      case 'dort':
        return line('M-24 4 Q-16 10 -8 4', '#22160f', 3.4) + line('M8 4 Q16 10 24 4', '#22160f', 3.4);
      case 'presse': // regarde sa montre, en bas à gauche
        return eyeOpen(L - 2.5, y + 2.5, c, isF, true) + eyeOpen(R - 2.5, y + 2.5, c, isF, true);
      default:
        return eyeOpen(L, y, c, isF) + eyeOpen(R, y, c, isF);
    }
  }

  function brows(mood, c, isF) {
    var b = {
      neutre: ['M-25 -11 Q-17 -15 -8 -12', 'M8 -12 Q17 -15 25 -11'],
      content: ['M-25 -13 Q-17 -18 -8 -15', 'M8 -15 Q17 -18 25 -13'],
      fier: ['M-25 -14 Q-17 -21 -8 -17', 'M8 -17 Q17 -21 25 -14'],
      danse: ['M-25 -14 Q-17 -21 -8 -17', 'M8 -17 Q17 -21 25 -14'],
      triste: ['M-25 -9 Q-17 -10 -9 -17', 'M9 -17 Q17 -10 25 -9'],
      moqueur: ['M-25 -9 Q-16 -8 -8 -9', 'M7 -17 Q16 -26 25 -18'],
      surpris: ['M-25 -16 Q-17 -25 -8 -19', 'M8 -19 Q17 -25 25 -16'],
      concentre: ['M-25 -14 Q-16 -12 -8 -7', 'M8 -7 Q16 -12 25 -14'],
      boude: ['M-25 -15 Q-16 -13 -8 -8', 'M8 -8 Q16 -13 25 -15'],
      dort: ['M-25 -9 Q-17 -12 -8 -10', 'M8 -10 Q17 -12 25 -9'],
      presse: ['M-25 -14 Q-16 -12 -8 -8', 'M8 -8 Q16 -12 25 -14'],
      crie: ['M-25 -16 Q-17 -25 -8 -19', 'M8 -19 Q17 -25 25 -16']
    }[mood];
    var w = c.browW || (isF ? 3.6 : 4.8), out = line(b[0], c.hair, w) + line(b[1], c.hair, w) +
      '<g opacity=".55">' + line(b[0], c.hairHi, 1) + line(b[1], c.hairHi, 1) + '</g>';
    return isF ? '<g transform="translate(0 -3)">' + out + '</g>' : out;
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
      case 'boude': // moue
        return '<path d="M-7 29 Q0 22 7 29 Q0 27 -7 29 Z" fill="' + c.lip + '" stroke="' + INK + '" stroke-width="1.6"/>';
      case 'crie': // « reviens ! »
        return '<path d="M-13 18 Q0 16 13 18 Q12 38 0 40 Q-12 38 -13 18 Z" fill="#6b1f1a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="33" rx="6" ry="3.4" fill="#e2727a"/>';
      case 'presse':
        return line('M-10 27 Q0 25 10 28', c.lip, 3.2) + line('M10 28 l2.5 1.5', c.lip, 2.4);
      case 'dort':
        return '<ellipse cx="0" cy="28" rx="3.6" ry="3" fill="' + dark + '" stroke="' + INK + '" stroke-width="1.6"/>';
      case 'concentre':
        return '<path d="M8 26 Q15 27 15 33 Q12 37 8 33 Z" fill="' + tongue + '" stroke="' + INK + '" stroke-width="1.6"/>' +
          line('M-9 26 Q0 27 12 25', c.lip, 3.2);
      default:
        return line('M-9 24 Q0 30 9 24', c.lip, 3.2);
    }
  }

  // écaille : base + taches sombres + points ambrés
  function tortoise(d, base, dark, light, w) {
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w + 1.6) + '" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + base + '" stroke-width="' + w + '" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="' + dark + '" stroke-width="' + w + '" stroke-dasharray="6 3 2 5 4 4" opacity=".8"/>' +
      '<path d="' + d + '" fill="none" stroke="' + light + '" stroke-width="' + r1(w * .4) + '" stroke-dasharray="2 8" stroke-linecap="round"/>';
  }
  // Hymed : lunettes rondes en écaille ambrée et brune
  function glassesRound() {
    var lens = function (x) {
      var d = 'M' + (x - 12.5) + ' 3 a12.5 12.5 0 1 0 25 0 a12.5 12.5 0 1 0 -25 0';
      return '<circle cx="' + x + '" cy="3" r="12.5" fill="#fff" opacity=".12"/>' + tortoise(d, '#b0702f', '#4a2810', '#e4ab68', 2.8) +
        line('M' + (x - 8) + ' -4 Q' + (x - 4) + ' -8 ' + (x + 1) + ' -8.5', '#fff', 1.6);
    };
    return '<g class="av-glasses">' + lens(-16) + lens(16) + tortoise('M-3.5 0 Q0 -3 3.5 0', '#b0702f', '#4a2810', '#e4ab68', 2.6) +
      line('M-28.5 1 L-40 -1', '#7a4520', 2.6) + line('M28.5 1 L40 -1', '#7a4520', 2.6) + '</g>';
  }
  // Myriam : grandes lunettes carrées oversize en écaille foncée
  function glassesSquare() {
    var lens = function (m) {
      var x0 = m * 3.5, x1 = m * 31, y0 = -9, y1 = 16;
      var d = 'M' + x0 + ' ' + (y0 + 4) + ' Q' + x0 + ' ' + y0 + ' ' + (x0 + m * 5) + ' ' + y0 + ' L' + (x1 - m * 3) + ' ' + (y0 - 1) + ' Q' + x1 + ' ' + (y0 - 1) + ' ' + x1 + ' ' + (y0 + 4) +
        ' L' + (x1 - m * 1.5) + ' ' + (y1 - 5) + ' Q' + (x1 - m * 2) + ' ' + y1 + ' ' + (x1 - m * 8) + ' ' + y1 + ' L' + (x0 + m * 5) + ' ' + y1 + ' Q' + x0 + ' ' + y1 + ' ' + x0 + ' ' + (y1 - 5) + ' Z';
      return '<path d="' + d + '" fill="#fff" opacity=".12"/>' + tortoise(d, '#3a2214', '#140a05', '#9a6236', 3.4) +
        line('M' + (x0 + m * 6) + ' ' + (y0 + 4) + ' L' + (x0 + m * 13) + ' ' + (y0 + 3), '#fff', 1.6);
    };
    return '<g class="av-glasses">' + lens(-1) + lens(1) + tortoise('M-3.5 -2 Q0 -5 3.5 -2', '#3a2214', '#140a05', '#9a6236', 3) + '</g>';
  }

  function headFront(who, pose, c, opts) {
    var isF = who === 'myriam', isV = who === 'vendeur', mood = FACE[pose] || pose;
    var s = '', turn = pose === 'boude' ? 7 : 0, sh = turn ? '<g transform="translate(' + turn + ' -2)">' : '';
    if (!isF) { // oreilles
      s += '<circle cx="-42" cy="5" r="8.5" fill="' + c.skin + '"' + SW + '/><circle cx="42" cy="5" r="8.5" fill="' + c.skin + '"' + SW + '/>' +
        line('M-43 2 Q-46 6 -42 9', c.skinSh, 2) + line('M43 2 Q46 6 42 9', c.skinSh, 2);
    }
    s += isF
      ? '<path d="M0 -50 C26 -50 42 -32 42 -4 C42 26 24 48 0 48 C-24 48 -42 26 -42 -4 C-42 -32 -26 -50 0 -50 Z" fill="' + c.skin + '"' + SW + '/>'
      : '<path d="M0 -50 C28 -50 42 -32 42 -6 L41 12 C39 34 22 50 0 50 C-22 50 -39 34 -41 12 L-42 -6 C-42 -32 -28 -50 0 -50 Z" fill="' + c.skin + '"' + SW + '/>';
    // ombre douce (un ton) sur le côté du visage et reflet sur le front
    s += sh + '<path d="M24 -44 C40 -32 44 -8 40 14 C36 34 22 46 4 48 C24 38 33 22 34 0 C35 -20 32 -34 24 -44 Z" fill="' + c.skinSh + '" opacity=".45"/>' +
      '<ellipse cx="-12" cy="-34" rx="11" ry="6" fill="#fff" opacity=".22"/>';
    if (isV) { // rides d'expression (la cinquantaine) et joues rondes
      s += line('M-14 -30 Q0 -34 14 -30 M-10 -24 Q0 -27 10 -24', c.skinSh, 1.6) + line('M-36 0 l-4 -3 M-36 5 l-4 1 M36 0 l4 -3 M36 5 l4 1', c.skinSh, 1.5) +
        line('M-15 14 Q-22 22 -20 32 M15 14 Q22 22 20 32', c.skinSh, 1.8);
    }
    if (who === 'hymed') { // barbe courte bien fournie, avec moustache
      s += '<path d="M-41.5 4 C-41 30 -24 52 0 52 C24 52 41 30 41.5 4 C39 16 32 22 22 24 C16 25 13 27 12 31 C11 35 7 37 0 37 C-7 37 -11 35 -12 31 C-13 27 -16 25 -22 24 C-32 22 -39 16 -41.5 4 Z" fill="#3b2a20" opacity=".8" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
        line('M-32 24 l1.5 3 M-24 34 l1 3 M-12 43 l.5 3 M0 46 v3 M12 43 l-.5 3 M24 34 l-1 3 M32 24 l-1.5 3 M-37 12 l1 3 M37 12 l-1 3', c.hairHi, 1.2);
    }
    var bo = (mood === 'fier' || mood === 'danse' || mood === 'content' || mood === 'moqueur') ? .5 : .3;
    s += '<ellipse cx="-26" cy="16" rx="7.5" ry="4.5" fill="' + c.blush + '" opacity="' + bo + '"/>' +
      '<ellipse cx="26" cy="16" rx="7.5" ry="4.5" fill="' + c.blush + '" opacity="' + bo + '"/>';
    s += isV ? '<ellipse cx="0" cy="10" rx="7" ry="6" fill="' + c.skin + '"' + SW + '/><ellipse cx="-2" cy="8" rx="2.2" ry="1.6" fill="#fff" opacity=".55"/>' // gros nez rond
      : line('M-1 6 Q4 12 -1 15', c.skinSh, 2.6) + '<ellipse cx="1.5" cy="9" rx="1.6" ry="1.2" fill="#fff" opacity=".5"/>'; // nez
    var mo = mouth(mood, c);
    if (isV && /content|fier|danse/.test(mood)) mo += '<rect x="3" y="' + (mood === 'fier' ? 18.5 : 20.5) + '" width="4.4" height="3.6" rx=".8" fill="#f3c34a" stroke="' + INK + '" stroke-width=".8"/>'; // dent en or
    s += g('av-mouth', null, mo);
    if (isV) s += '<path d="M-27 21 C-24 13 -14 10 -6 12 C-3 12 -1 13 0 14 C1 13 3 12 6 12 C14 10 24 13 27 21 C25 25 22 22 19 20 C14 20 9 21 6 21 C3 21 1 20.5 0 20 C-1 20.5 -3 21 -6 21 C-9 21 -14 20 -19 20 C-22 22 -25 25 -27 21 Z" fill="#2e2621"' + SW + '/>' +
      line('M-20 16 Q-12 13 -5 15 M5 15 Q12 13 20 16', '#8d857c', 1.4); // grosse moustache
    if (who === 'hymed') s += '<path d="M-14 20 C-10 15.5 -3 15.5 0 17.2 C3 15.5 10 15.5 14 20 C9 19 4 19.6 0 20 C-4 19.6 -9 19 -14 20 Z" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1" stroke-linejoin="round"/>';
    s += g('av-eyes', null, eyes(mood, c, isF));
    s += g('av-brows', null, brows(mood, c, isF));
    if (isF) {
      s += glassesSquare();
      s += g('av-hair-front', [0, -50], frontHairMyriam(c));
      // boucles d'oreilles dorées : anneau et pampille
      s += '<g fill="#e0a526" stroke="' + INK + '" stroke-width="1.3"><circle cx="-39" cy="19" r="2.4"/><path d="M-39 22 L-43.5 30 L-39 38 L-34.5 30 Z"/><circle cx="-39" cy="41" r="1.8"/>' +
        '<circle cx="39" cy="19" r="2.4"/><path d="M39 22 L34.5 30 L39 38 L43.5 30 Z"/><circle cx="39" cy="41" r="1.8"/></g>' +
        '<g fill="#fff3c4"><circle cx="-40" cy="28" r=".9"/><circle cx="38" cy="28" r=".9"/></g>';
    } else if (isV) {
      s += g('av-hair', [0, -50], taqiya(c));
    } else {
      s += glassesRound();
      s += g('av-hair', [0, -50], hairHymed(c));
      if (opts.chechia) s += chechia();
    }
    if (turn) { // tête tournée : les traits glissent, les cheveux restent
      var hairStart = s.lastIndexOf(isF ? '<g class="av-hair-front"' : '<g class="av-hair"');
      s = s.slice(0, hairStart) + '</g>' + s.slice(hairStart);
    }
    if (pose === 'dort') s += g('av-fx av-bubble', null, '<circle cx="9" cy="16" r="6" fill="#bfe6f7" opacity=".75" stroke="#5aa7cc" stroke-width="1.4"/><circle cx="7" cy="14" r="1.6" fill="#fff"/>');
    if (pose === 'facepalm') s += g('av-fx av-sweat', null, '<path d="M30 -38 C26 -31 24 -27 24 -24 A6 6 0 0 0 36 -24 C36 -27 34 -31 30 -38 Z" fill="#9fd8f2" stroke="#2f7da6" stroke-width="1.6"/><circle cx="28" cy="-26" r="1.4" fill="#fff"/>');
    if (pose === 'pleure') { // faux désespoir : deux fontaines de larmes
      s += g('av-fx av-tear', null, '<path d="M-22 10 Q-34 22 -30 46 M22 10 Q34 22 30 46" fill="none" stroke="#8fd0ee" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M-22 10 Q-34 22 -30 46 M22 10 Q34 22 30 46" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 6"/>' +
        '<g fill="#8fd0ee" stroke="#2f7da6" stroke-width="1.2"><circle cx="-40" cy="8" r="3"/><circle cx="41" cy="4" r="3"/><circle cx="-46" cy="20" r="2.2"/><circle cx="47" cy="17" r="2.2"/></g>');
    }
    if (pose === 'triste') { // larme
      s += g('av-fx av-tear', null, '<path d="M-25 12 C-29 19 -31 23 -31 26 A6 6 0 0 0 -19 26 C-19 23 -21 19 -25 12 Z" fill="#8fd0ee" stroke="#2f7da6" stroke-width="1.8"/>' +
        '<circle cx="-27" cy="24" r="1.6" fill="#fff"/>');
    }
    return s;
  }

  /* ---------- bras (repère : épaule en 0,0, bras « au repos » vers le bas) ---------- */
  function arm(side, sx, sy, pose, look, scale, hold) {
    var a = pose[0], b = pose[1] || 0, L1 = look.l1 * scale, L2 = look.l2 * scale * (pose[2] || 1);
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
    var hr = 6.2 * scale * (pose[3] || 1), hcx = hx + d2[0] * 4 * scale, hcy = hy + d2[1] * 4 * scale;
    s += '<circle cx="' + r1(hcx) + '" cy="' + r1(hcy) + '" r="' + r1(hr) + '" fill="' + look.skin + '"' + SW + '/>';
    s += '<circle cx="' + r1(hcx - 1.8 * scale) + '" cy="' + r1(hcy - 1.8 * scale) + '" r="' + r1(hr * .35) + '" fill="#fff" opacity=".3"/>';
    var acc = look.acc && look.acc[side];
    if (acc) { // accessoires au poignet
      var px = -d2[1], py = d2[0], wx = hx + d2[0] * 1.2 * scale, wy = hy + d2[1] * 1.2 * scale, hw = 5.6 * scale;
      var seg = function (o, col, w) {
        var ox = wx + d2[0] * o * scale, oy = wy + d2[1] * o * scale;
        return line('M' + r1(ox + px * hw) + ' ' + r1(oy + py * hw) + ' L' + r1(ox - px * hw) + ' ' + r1(oy - py * hw), col, w * scale);
      };
      if (acc === 'watch') s += seg(0, '#5a3418', 3.2) + '<circle cx="' + r1(wx) + '" cy="' + r1(wy) + '" r="' + r1(2.9 * scale) + '" fill="#f7f1e4" stroke="#c8962a" stroke-width="' + r1(1.3 * scale) + '"/>' +
        line('M' + r1(wx) + ' ' + r1(wy) + ' l0 ' + r1(-1.6 * scale) + ' M' + r1(wx) + ' ' + r1(wy) + ' l' + r1(1.2 * scale) + ' 0', '#3a2619', .7 * scale);
      if (acc === 'leather') s += seg(-.4, '#7a4520', 2.2) + seg(1.6, '#3a2619', 1.2);
      if (acc === 'gold') s += seg(-.8, '#e0a526', 1.8) + seg(1, '#f3c95a', 1.5) + seg(2.6, '#e0a526', 1.3);
      if (acc === 'ring') s += seg(-.8, '#e0a526', 1.8) + seg(1, '#f3c95a', 1.5) + '<circle cx="' + r1(hcx + d2[0] * 3 * scale) + '" cy="' + r1(hcy + d2[1] * 3 * scale) + '" r="' + r1(1.6 * scale) + '" fill="#f3c95a" stroke="' + INK + '" stroke-width=".6"/>';
    }
    if (hold) s += hold(hcx, hcy);
    return g('av-arm-' + side, [sx, sy], at(sx, sy, 1, s));
  }

  var POSE_FULL = {
    neutre: [[10], [-10]], content: [[12], [-150, -25]], fier: [[148], [-148]], triste: [[3], [-3]],
    moqueur: [[10], [-48, 105]], danse: [[140, 30], [-55, -45]], surpris: [[50, -20], [-50, 20]],
    concentre: [[10], [-18, 150]],
    court: [[-40, -95], [-165, 10]], couscous: [[22, -75], [-22, 75]], the: [[8, -60], [-150, -19, 1.45]],
    boude: [[16, -112, 1.55], [-16, 112, 1.2]], facepalm: [[10], [-120, -108, 2.2, 1.35]], dort: [[4], [-4]],
    accueil: [[130, 20], [-130, -20]], vend: [[10], [-155, -15]], choque: [[10], [10, 120]], pleure: [[150, 65, 1.55], [-40, 30]],
    presse: [[20, -120], [-10]], accepte: [[10], [-150, -20]], rappelle: [[10], [-100, -10, 1.3]]
  };
  var POSE_BUST = { fier: [[155, 10], [-155, -10]],
    accueil: [[135, 15], [-135, -15]], vend: [null, [-170, -10]], choque: [null, [95, -25]], pleure: [[165, 25, 1.3], null],
    presse: [[-120, 10], null], accepte: [null, [-160, -10]], rappelle: [null, [-140, -10]] };

  /* ---------- tenues ---------- */
  function embroideryBand(d, w) { // galon brodé vert et rouge (algérien), points fins
    return line(d, '#145c36', w + 1.2) + line(d, '#1f7a4a', w) +
      '<path d="' + d + '" fill="none" stroke="#c0392b" stroke-width="' + r1(w * .42) + '" stroke-dasharray="' + r1(w * .4) + ' ' + r1(w * .55) + '" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#f6e7b0" stroke-width="' + r1(w * .14) + '" stroke-dasharray="' + r1(w * .2) + ' ' + r1(w * .75) + '" stroke-linecap="round"/>';
  }

  function torsoBust(who, c, id, acc) {
    var s = '<rect x="86" y="128" width="28" height="40" rx="8" fill="' + c.skin + '"' + SW + '/>' +
      '<path d="M86 140 Q100 150 114 140 L114 146 Q100 154 86 146 Z" fill="' + c.skinSh + '" opacity=".7"/>';
    if (who === 'vendeur') return s + galabeyaBust(id);
    if (who === 'hymed') {
      s += '<path d="M14 230 C16 178 38 164 72 160 Q100 168 128 160 C162 164 184 178 186 230 Z" fill="url(#' + id + 'r)"' + SW + '/>' +
        // burnous camel sur les épaules
        '<path d="M14 230 C16 178 38 164 72 160 L80 162 C70 176 64 190 64 230 Z" fill="#b98552"' + SW + '/>' +
        '<path d="M186 230 C184 178 162 164 128 160 L120 162 C130 176 136 190 136 230 Z" fill="#b98552"' + SW + '/>' +
        line('M30 186 Q44 176 62 176', '#93643a', 2.4) + line('M170 186 Q156 176 138 176', '#93643a', 2.4) +
        embroideryBand('M80 163 Q100 178 120 163', 5) + embroideryBand('M100 174 L100 230', 5) +
        '<g fill="#c0392b" stroke="#1f7a4a" stroke-width="1.6"><path d="M100 181 l4 5 l-4 5 l-4 -5 Z"/><path d="M100 193 l4 5 l-4 5 l-4 -5 Z"/></g>' +
        (acc ? // bandoulière en cuir du petit sac de voyageur
          '<path d="M146 164 L58 232" fill="none" stroke="' + INK + '" stroke-width="10" stroke-linecap="round"/><path d="M146 164 L58 232" fill="none" stroke="#8a5530" stroke-width="7" stroke-linecap="round"/>' +
          '<path d="M143 168 L60 232" fill="none" stroke="#e6c79a" stroke-width="1" stroke-dasharray="3 3"/><rect x="118" y="178" width="9" height="7" rx="1.5" fill="#d9a441" stroke="' + INK + '" stroke-width="1.2" transform="rotate(-38 122 181)"/>' : '');
    } else {
      s += '<path d="M16 230 C18 178 40 164 72 160 Q100 166 128 160 C160 164 182 178 184 230 Z" fill="url(#' + id + 'r)"' + SW + '/>' +
        '<path d="M80 161 L100 186 L120 161 Z" fill="#7d1f35"' + SW + '/>' +
        line('M78 161 L100 188 L122 161', '#e0a526', 5) + line('M100 188 L100 230', '#e0a526', 4) +
        '<g fill="#f3c95a" stroke="' + INK + '" stroke-width="1"><circle cx="106" cy="193" r="2.2"/><circle cx="106" cy="200" r="2.2"/></g>' +
        line('M40 172 Q54 168 66 170', '#e0a526', 2.4) + line('M160 172 Q146 168 134 170', '#e0a526', 2.4) +
        line('M48 186 Q56 180 64 184 M152 186 Q144 180 136 184', '#e0a526', 1.6) +
        // collier doré avec médaillon
        '<path d="M87 152 Q100 168 113 152" fill="none" stroke="#e0a526" stroke-width="1.6"/><circle cx="100" cy="162" r="3.4" fill="#f3c95a" stroke="' + INK + '" stroke-width="1.2"/><circle cx="100" cy="162" r="1.2" fill="#7d1f35"/>';
    }
    return s;
  }

  // Galabeya rayée beige et brun (rayures découpées par un clipPath unique), mètre ruban autour du cou
  function stripes(id, d, x0, x1) {
    var r = '<clipPath id="' + id + 'g"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="#efe2c4"/><g clip-path="url(#' + id + 'g)">';
    for (var x = x0; x < x1; x += 9) r += '<rect x="' + x + '" y="0" width="3.2" height="240" fill="#9a7650" opacity=".75"/><rect x="' + (x + 4.6) + '" y="0" width="1" height="240" fill="#c79a5a" opacity=".7"/>';
    return r + '<path d="M' + x0 + ' 0 H' + x1 + ' V240 H' + x0 + ' Z" fill="url(#' + id + 'r)" opacity=".25"/></g><path d="' + d + '" fill="none"' + SW + '/>';
  }
  function tape(d) { // mètre ruban jaune gradué
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="6.6" stroke-linecap="round"/><path d="' + d + '" fill="none" stroke="#f2c94c" stroke-width="4.4" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#3a2619" stroke-width="2" stroke-dasharray=".7 3"/>';
  }
  function galabeyaBust(id) {
    var d = 'M8 230 C10 180 34 164 72 160 Q100 168 128 160 C166 164 190 180 192 230 Z';
    return stripes(id, d, 0, 200) +
      '<path d="M90 161 L100 186 L110 161 Z" fill="#c9a57a"' + SW + '/>' + line('M100 186 L100 230', '#7a5a38', 2.4) +
      '<g fill="#f3e6c6" stroke="' + INK + '" stroke-width="1"><circle cx="100" cy="196" r="2.2"/><circle cx="100" cy="206" r="2.2"/></g>' +
      line('M60 200 Q100 222 140 200', '#7a5a38', 1.6) + // petit ventre
      tape('M84 156 C74 168 70 190 72 230') + tape('M116 156 C124 170 128 186 126 202') +
      '<rect x="120" y="200" width="12" height="8" rx="1.5" fill="#d33b2c" stroke="' + INK + '" stroke-width="1.4" transform="rotate(-8 126 204)"/>';
  }
  function galabeyaFull(id) {
    var d = 'M76 106 Q100 99 124 106 C134 120 140 136 136 154 L138 182 Q100 188 62 182 L64 154 C60 136 66 120 76 106 Z';
    return stripes(id, d, 56, 146) +
      '<path d="M94 105 L100 118 L106 105 Z" fill="#c9a57a" stroke="' + INK + '" stroke-width="1.6"/>' + line('M100 118 L100 140', '#7a5a38', 1.8) +
      line('M74 150 Q100 166 126 150', '#7a5a38', 1.6) + '<path d="M80 128 Q100 160 120 128" fill="#fff" opacity=".18"/>' +
      tape('M93 104 C86 116 84 130 85 146') + tape('M107 104 C113 114 116 124 115 134') +
      '<rect x="110" y="132" width="10" height="7" rx="1.4" fill="#d33b2c" stroke="' + INK + '" stroke-width="1.2"/>';
  }

  function figureFull(who, c, id, acc) {
    // renvoie [arrière (cape), robe, pieds]
    var back = '', robe = '', feet = '';
    var shoe = who === 'hymed' ? '#f2c14e' : who === 'vendeur' ? '#8a5530' : '#e0a526';
    feet = g('av-foot-l', [88, 186], '<path d="M78 188 Q80 180 90 181 Q98 183 97 189 Q88 192 78 188 Z" fill="' + shoe + '"' + SW + '/>') +
      g('av-foot-r', [112, 186], '<path d="M122 188 Q120 180 110 181 Q102 183 103 189 Q112 192 122 188 Z" fill="' + shoe + '"' + SW + '/>');
    var neck = '<rect x="93" y="88" width="14" height="20" rx="5" fill="' + c.skin + '"' + SW + '/>';
    if (who === 'vendeur') return ['', neck + galabeyaFull(id), feet];
    if (who === 'hymed') {
      back = '<path d="M74 106 C62 130 56 158 54 178 Q100 186 146 178 C144 158 138 130 126 106 Z" fill="#b98552"' + SW + '/>' +
        line('M66 150 Q70 164 68 176', '#93643a', 2.2) + line('M134 150 Q130 164 132 176', '#93643a', 2.2);
      robe = neck + '<path d="M76 106 Q100 99 124 106 L130 140 L136 182 Q100 188 64 182 L70 140 Z" fill="url(#' + id + 'r)"' + SW + '/>' +
        embroideryBand('M90 104 Q100 114 110 104', 3.6) + embroideryBand('M100 112 L100 150', 3.6) +
        '<g fill="#c0392b" stroke="#1f7a4a" stroke-width="1.2"><path d="M100 120 l3 4 l-3 4 l-3 -4 Z"/><path d="M100 134 l3 4 l-3 4 l-3 -4 Z"/></g>' +
        embroideryBand('M67 174 Q100 180 133 174', 3.6) +
        line('M84 150 Q82 166 80 178', '#e6dccb', 2) + line('M116 150 Q118 166 120 178', '#e6dccb', 2) +
        '<path d="M116 108 C122 130 124 160 126 180 L134 179 C131 150 128 126 124 106 Z" fill="#000" opacity=".06"/>' +
        (acc ? // petit sac de voyageur en bandoulière
          '<path d="M122 106 L82 146" fill="none" stroke="' + INK + '" stroke-width="5.6" stroke-linecap="round"/><path d="M122 106 L82 146" fill="none" stroke="#8a5530" stroke-width="3.4" stroke-linecap="round"/>' +
          '<rect x="66" y="142" width="22" height="18" rx="4" fill="#8a5530"' + SW + '/><path d="M66 146 Q77 140 88 146 L88 152 Q77 156 66 152 Z" fill="#a8683a" stroke="' + INK + '" stroke-width="1.6"/>' +
          '<rect x="74.5" y="151" width="5" height="4" rx="1" fill="#d9a441" stroke="' + INK + '" stroke-width="1"/>' + line('M68.5 157 L85.5 157', '#e6c79a', 1) : '');
    } else {
      robe = neck + '<path d="M76 106 Q100 100 124 106 C127 116 123 126 117 133 L116 140 C126 152 136 166 142 182 Q100 189 58 182 C64 166 74 152 84 140 L83 133 C77 126 73 116 76 106 Z" fill="url(#' + id + 'r)"' + SW + '/>' +
        '<path d="M100 142 L112 183 Q100 185 88 183 Z" fill="#7d1f35"/>' +
        '<path d="M116 142 C126 154 134 168 139 181 L131 182 C127 168 121 154 112 143 Z" fill="#000" opacity=".1"/>' +
        line('M84 150 Q78 166 72 180 M116 150 Q122 166 128 180', '#0f5a44', 1.6) +
        line('M88 106 L100 120 L112 106', '#e0a526', 3.6) + line('M100 120 L100 130', '#e0a526', 3) +
        line('M88 183 L100 142 L112 183', '#e0a526', 3) +
        line('M90 176 l3 -3 l3 3 M104 176 l3 -3 l3 3', '#f3c95a', 1.2) +
        '<g fill="#f3c95a" stroke="' + INK + '" stroke-width=".9"><circle cx="103.5" cy="123" r="1.6"/><circle cx="103.5" cy="128" r="1.6"/></g>' +
        // mdamma : ceinture dorée
        '<path d="M82 130 Q100 135 118 130 L118 141 Q100 146 82 141 Z" fill="#e0a526"' + SW + '/>' +
        line('M84 133.5 Q100 138 116 133.5', '#f7dc85', 1.2) +
        '<ellipse cx="100" cy="138" rx="7" ry="5.4" fill="#f3c95a" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="100" cy="138" r="2.2" fill="#7d1f35"/>' +
        line('M86 137.5 L88 137.5 M92 138.5 L94 138.5 M106 138.5 L108 138.5 M112 137.5 L114 137.5', '#9a6a10', 1.6) +
        (acc ? // petite pochette brodée accrochée à la mdamma
          line('M114 141 Q118 148 121 150', '#e0a526', 1.2) + '<path d="M115 150 L129 150 L128 162 Q122 166 116 162 Z" fill="#7d1f35"' + SW + '/>' +
          '<path d="M115 150 Q122 156 129 150" fill="#9a2a45" stroke="' + INK + '" stroke-width="1.2"/><circle cx="122" cy="158" r="2" fill="#e0a526"/>' + line('M118 161 Q122 163 126 161', '#e0a526', 1) : '') +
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


  /* ---------- poses drôles : accessoires de scène ---------- */
  function handPos(sx, sy, pose, look) { // position de la main (repère du dessin)
    var d1 = dir(pose[0]), d2 = dir(pose[0] + (pose[1] || 0)), L2 = look.l2 * (pose[2] || 1);
    return [sx + d1[0] * look.l1 + d2[0] * (L2 + 4), sy + d1[1] * look.l1 + d2[1] * (L2 + 4)];
  }
  function starPath(cx, cy, R, r, rot) { // étoile à 5 branches pleine
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = (rot + i * 36) * Math.PI / 180, q = i % 2 ? r : R;
      d += (i ? ' L' : 'M') + r1(cx + q * Math.cos(a)) + ' ' + r1(cy + q * Math.sin(a));
    }
    return d + ' Z';
  }
  // Drapeau tenu à la main (repère local du bras) : hampe verticale, drapeau qui flotte vers l'avant.
  function flag(who, x, y) {
    var fx = x + 1.5, fy = y - 64, w = 48, h = 32, f = '';
    if (who === 'hymed') { // Algérie : vert à la hampe, blanc au battant, croissant et étoile rouges
      var cx = fx + w / 2 - 1, cy = fy + h / 2;
      f = '<rect x="' + fx + '" y="' + fy + '" width="' + (w / 2) + '" height="' + h + '" fill="#006233"/>' +
        '<rect x="' + (fx + w / 2) + '" y="' + fy + '" width="' + (w / 2) + '" height="' + h + '" fill="#fff"/>' +
        '<g transform="translate(' + r1(cx) + ' ' + r1(cy) + ') scale(1.25) translate(' + r1(-cx) + ' ' + r1(-cy) + ')"><path d="M' + r1(cx + 4.99) + ' ' + r1(cy - 4.91) + ' A7 7 0 1 0 ' + r1(cx + 4.99) + ' ' + r1(cy + 4.91) + ' A5.6 5.6 0 1 1 ' + r1(cx + 4.99) + ' ' + r1(cy - 4.91) + ' Z" fill="#d21034"/>' +
        '<path d="' + starPath(cx + 4.4, cy, 3.4, 1.35, 180) + '" fill="#d21034"/></g>';
    } else { // Maroc : rouge, étoile verte à 5 branches tracée en entrelacs
      var mx = fx + w / 2, my = fy + h / 2 + .8, R = 10.5, pts = [];
      for (var i = 0; i < 5; i++) { var a = (-90 + i * 72) * Math.PI / 180; pts.push([r1(mx + R * Math.cos(a)), r1(my + R * Math.sin(a))]); }
      var pd = 'M' + pts[0] + ' L' + pts[2] + ' L' + pts[4] + ' L' + pts[1] + ' L' + pts[3] + ' Z';
      f = '<rect x="' + fx + '" y="' + fy + '" width="' + w + '" height="' + h + '" fill="#c1272d"/>' +
        '<path d="' + pd + '" fill="none" stroke="#006233" stroke-width="2.4" stroke-linejoin="miter"/>';
    }
    // plis du tissu
    f += '<path d="M' + (fx + 12) + ' ' + fy + ' v' + h + ' M' + (fx + 34) + ' ' + fy + ' v' + h + '" stroke="#000" stroke-width="6" opacity=".07"/>' +
      '<rect x="' + fx + '" y="' + fy + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>';
    return line('M' + x + ' ' + (y + 8) + ' L' + x + ' ' + (y - 66), INK, 4.2) + line('M' + x + ' ' + (y + 8) + ' L' + x + ' ' + (y - 66), '#a8743c', 2.4) +
      '<circle cx="' + x + '" cy="' + (y - 67) + '" r="2.6" fill="#e0a526" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<g class="av-flag" style="transform-origin:' + x + 'px ' + (fy + h / 2) + 'px">' + f + '</g>';
  }
  function couscousPlate(cx, cy) {
    var s = '<ellipse cx="' + cx + '" cy="' + (cy + 3) + '" rx="40" ry="11" fill="#9e3f22"' + SW + '/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="40" ry="10" fill="#c0532b"' + SW + '/>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="34" ry="7.5" fill="none" stroke="#e0a526" stroke-width="2" stroke-dasharray="3 2.4"/>' +
      '<path d="M' + (cx - 33) + ' ' + cy + ' Q' + cx + ' ' + (cy - 40) + ' ' + (cx + 33) + ' ' + cy + ' Q' + cx + ' ' + (cy + 6) + ' ' + (cx - 33) + ' ' + cy + ' Z" fill="#f2cf73"' + SW + '/>' +
      '<g fill="#d9a441">';
    for (var i = 0; i < 14; i++) s += '<circle cx="' + r1(cx - 24 + (i * 37) % 48) + '" cy="' + r1(cy - 4 - (i * 23) % 18) + '" r="1"/>';
    s += '</g>' +
      // légumes : carottes, courgettes, pois chiches, potiron
      '<path d="M' + (cx - 20) + ' ' + (cy - 12) + ' L' + (cx - 2) + ' ' + (cy - 30) + ' L' + (cx + 1) + ' ' + (cy - 26) + ' Z" fill="#f07c1e" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<path d="M' + (cx + 20) + ' ' + (cy - 11) + ' L' + (cx + 3) + ' ' + (cy - 30) + ' L' + cx + ' ' + (cy - 26) + ' Z" fill="#f07c1e" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<rect x="' + (cx - 12) + '" y="' + (cy - 22) + '" width="10" height="5" rx="2.4" fill="#5aa04a" stroke="' + INK + '" stroke-width="1.3" transform="rotate(-25 ' + (cx - 7) + ' ' + (cy - 20) + ')"/>' +
      '<rect x="' + (cx + 4) + '" y="' + (cy - 20) + '" width="10" height="5" rx="2.4" fill="#5aa04a" stroke="' + INK + '" stroke-width="1.3" transform="rotate(30 ' + (cx + 9) + ' ' + (cy - 18) + ')"/>' +
      '<path d="M' + (cx - 6) + ' ' + (cy - 33) + ' Q' + cx + ' ' + (cy - 42) + ' ' + (cx + 7) + ' ' + (cy - 33) + ' Z" fill="#f3a03a" stroke="' + INK + '" stroke-width="1.3"/>' +
      '<g fill="#f0d08a" stroke="' + INK + '" stroke-width=".9"><circle cx="' + (cx - 16) + '" cy="' + (cy - 6) + '" r="2"/><circle cx="' + (cx + 15) + '" cy="' + (cy - 5) + '" r="2"/><circle cx="' + (cx + 22) + '" cy="' + (cy - 3) + '" r="2"/><circle cx="' + (cx - 23) + '" cy="' + (cy - 3) + '" r="2"/></g>';
    var st = '';
    for (i = 0; i < 3; i++) {
      var x = cx - 12 + i * 12;
      st += '<path class="av-steam" style="animation-delay:-' + (i * .6) + 's" d="M' + x + ' ' + (cy - 42) + ' q-5 -6 0 -12 q5 -6 0 -12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>';
    }
    return s + '<g class="av-fx">' + st + '</g>';
  }
  function teapot(hx, hy) { // théière marocaine argentée, tenue par la poignée
    var x = hx - 12, y = hy + 2;
    return '<path d="M' + (x + 9) + ' ' + (y - 6) + ' Q' + (x + 17) + ' ' + (y - 4) + ' ' + (x + 11) + ' ' + (y + 8) + '" fill="none" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M' + (x + 9) + ' ' + (y - 6) + ' Q' + (x + 17) + ' ' + (y - 4) + ' ' + (x + 11) + ' ' + (y + 8) + '" fill="none" stroke="#c9ccd3" stroke-width="2"/>' +
      '<path d="M' + (x - 8) + ' ' + (y + 4) + ' L' + (x - 22) + ' ' + (y + 14) + ' L' + (x - 21) + ' ' + (y + 17) + ' L' + (x - 6) + ' ' + (y + 9) + ' Z" fill="#c9ccd3"' + SW + '/>' +
      '<path d="M' + (x - 9) + ' ' + (y + 10) + ' Q' + (x - 11) + ' ' + (y - 6) + ' ' + x + ' ' + (y - 7) + ' Q' + (x + 11) + ' ' + (y - 6) + ' ' + (x + 9) + ' ' + (y + 10) + ' Z" fill="#d6d9df"' + SW + '/>' +
      '<path d="M' + (x - 5) + ' ' + (y - 7) + ' Q' + x + ' ' + (y - 15) + ' ' + (x + 5) + ' ' + (y - 7) + ' Z" fill="#c9ccd3"' + SW + '/>' +
      '<circle cx="' + x + '" cy="' + (y - 15) + '" r="1.8" fill="#e0a526" stroke="' + INK + '" stroke-width="1"/>' +
      line('M' + (x - 7) + ' ' + (y + 2) + ' Q' + x + ' ' + (y + 5) + ' ' + (x + 7) + ' ' + (y + 2), '#e0a526', 1.4) +
      '<path d="M' + (x - 5) + ' ' + (y - 3) + ' q2 -3 5 -3" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>';
  }
  function teaGlass(hx, hy) { // verre à thé décoré, thé ambré et menthe
    var x = hx, y = hy - 5;
    return '<path d="M' + (x - 6) + ' ' + (y - 16) + ' L' + (x + 6) + ' ' + (y - 16) + ' L' + (x + 4.4) + ' ' + y + ' L' + (x - 4.4) + ' ' + y + ' Z" fill="#fff" fill-opacity=".55"' + SW + '/>' +
      '<path d="M' + (x - 5.4) + ' ' + (y - 11) + ' L' + (x + 5.4) + ' ' + (y - 11) + ' L' + (x + 4.2) + ' ' + (y - 1) + ' L' + (x - 4.2) + ' ' + (y - 1) + ' Z" fill="#c98a2a" opacity=".85"/>' +
      line('M' + (x - 5.4) + ' ' + (y - 13.5) + ' L' + (x + 5.4) + ' ' + (y - 13.5), '#e0a526', 1.4) +
      '<path d="M' + (x + 2) + ' ' + (y - 16) + ' q4 -6 7 -3 q-3 4 -7 3 Z" fill="#5aa04a" stroke="' + INK + '" stroke-width=".9"/>';
  }
  function stormCloud(x, y, sc) {
    return g('av-fx av-cloud', null, '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<path d="M-16 6 A8 8 0 0 1 -12 -8 A10 10 0 0 1 6 -11 A9 9 0 0 1 18 2 A6 6 0 0 1 14 10 L-12 10 A6 6 0 0 1 -16 6 Z" fill="#7b8794"' + SW + '/>' +
      '<path d="M-10 -4 A8 8 0 0 1 2 -8" fill="none" stroke="#a9b3bd" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M2 10 L-3 19 L2 19 L-2 28 L9 15 L4 15 L8 10 Z" fill="#f3c34a" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>' +
      line('M-10 14 l-2 5 M14 14 l-2 5', '#7fb3d5', 2) + '</g>');
  }
  function zzz(x, y, sc) {
    var t = '', z = [[0, 0, 15], [12, -14, 12], [22, -26, 9]];
    for (var i = 0; i < 3; i++) {
      t += '<text class="av-zzz" style="animation-delay:' + (i * .5) + 's" x="' + (x + z[i][0] * sc) + '" y="' + (y + z[i][1] * sc) + '" font-size="' + r1(z[i][2] * sc) + '" font-family="system-ui,sans-serif" font-weight="900" fill="#1f4e5f" stroke="#fff" stroke-width="' + r1(.8 * sc) + '" paint-order="stroke">Z</text>';
    }
    return '<g class="av-fx">' + t + '</g>';
  }
  function runLegs(who) { // deux positions de foulée qui alternent
    var cloth = who === 'hymed' ? '#ece4d4' : '#7d1f35', shoe = who === 'hymed' ? '#f2c14e' : '#e0a526';
    var leg = function (pts, foot) {
      return '<polyline points="' + pts + '" fill="none" stroke="' + INK + '" stroke-width="12.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<polyline points="' + pts + '" fill="none" stroke="' + cloth + '" stroke-width="8.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<ellipse cx="' + foot[0] + '" cy="' + foot[1] + '" rx="8.5" ry="4.6" transform="rotate(' + foot[2] + ' ' + foot[0] + ' ' + foot[1] + ')" fill="' + shoe + '"' + SW + '/>';
    };
    return '<g class="av-stride-a">' + leg('95,150 80,164 64,166', [60, 167, -30]) + leg('105,150 120,162 123,182', [127, 185, 5]) + '</g>' +
      '<g class="av-stride-b">' + leg('105,150 96,168 82,176', [78, 178, -20]) + leg('95,150 110,160 110,182', [114, 186, 0]) + '</g>';
  }
  function speedFx() {
    return '<g class="av-fx av-speed">' + line('M6 92 L40 92 M0 112 L34 112 M10 132 L38 132', '#1f4e5f', 3) +
      '<g fill="#efe2c6" stroke="#c9b58f" stroke-width="1.6"><circle cx="46" cy="184" r="8"/><circle cx="32" cy="180" r="10"/><circle cx="18" cy="186" r="7"/><circle cx="56" cy="188" r="5"/></g></g>';
  }

  function lantern(x, y) { // fanous en laiton aux verres colorés
    var t = y - 8;
    return line('M' + x + ' ' + (y - 2) + ' L' + x + ' ' + (t - 2), INK, 1.6) +
      '<path d="M' + (x - 5) + ' ' + (t - 2) + ' L' + x + ' ' + (t - 9) + ' L' + (x + 5) + ' ' + (t - 2) + ' Z" fill="#e0a526"' + SW.replace('2.4', '1.4') + '/>' +
      '<path d="M' + (x - 7) + ' ' + (t - 2) + ' L' + (x + 7) + ' ' + (t - 2) + ' L' + (x + 5) + ' ' + (t - 22) + ' L' + (x - 5) + ' ' + (t - 22) + ' Z" fill="#c93b3b"' + SW.replace('2.4', '1.4') + '/>' +
      '<path d="M' + (x - 2) + ' ' + (t - 3) + ' L' + (x + 2) + ' ' + (t - 3) + ' L' + (x + 1.6) + ' ' + (t - 21) + ' L' + (x - 1.6) + ' ' + (t - 21) + ' Z" fill="#2f7da6"/>' +
      line('M' + (x - 6) + ' ' + (t - 12) + ' L' + (x + 6) + ' ' + (t - 12), '#e0a526', 1.6) +
      '<path d="M' + (x - 6) + ' ' + (t - 22) + ' L' + x + ' ' + (t - 31) + ' L' + (x + 6) + ' ' + (t - 22) + ' Z" fill="#e0a526"' + SW.replace('2.4', '1.4') + '/>' +
      '<circle cx="' + x + '" cy="' + (t - 33) + '" r="1.8" fill="#e0a526" stroke="' + INK + '" stroke-width="1"/>' +
      '<g class="av-fx av-sparkles"><path d="M' + (x + 12) + ' ' + (t - 26) + ' l1.6 3.4 l3.4 1.6 l-3.4 1.6 l-1.6 3.4 l-1.6 -3.4 l-3.4 -1.6 l3.4 -1.6 Z" fill="#e0a526"/></g>';
  }
  function hanky(x, y) { // mouchoir à carreaux bleus
    return '<path d="M' + (x - 2) + ' ' + (y - 3) + ' L' + (x - 12) + ' ' + (y - 20) + ' Q' + (x - 2) + ' ' + (y - 26) + ' ' + (x + 8) + ' ' + (y - 16) + ' L' + (x + 4) + ' ' + (y + 2) + ' L' + (x + 6) + ' ' + (y + 12) + ' L' + (x - 1) + ' ' + (y + 5) + ' Z" fill="#fff"' + SW.replace('2.4', '1.6') + '/>' +
      line('M' + (x - 9) + ' ' + (y - 19) + ' Q' + (x - 1) + ' ' + (y - 23) + ' ' + (x + 6) + ' ' + (y - 15), '#4a8fc4', 1.6) + line('M' + (x + 3) + ' ' + (y + 3) + ' L' + (x + 5) + ' ' + (y + 10), '#4a8fc4', 1.4);
  }
  function thumbUp(x, y, skin) {
    return '<rect x="' + (x - 6) + '" y="' + (y - 5) + '" width="12" height="11" rx="4.5" fill="' + skin + '"' + SW.replace('2.4', '1.8') + '/>' +
      '<rect x="' + (x - 2.4) + '" y="' + (y - 16) + '" width="5.6" height="12" rx="2.8" fill="' + skin + '"' + SW.replace('2.4', '1.8') + '/>' +
      line('M' + (x - 5) + ' ' + y + ' L' + (x + 5) + ' ' + y + ' M' + (x - 5) + ' ' + (y + 3) + ' L' + (x + 5) + ' ' + (y + 3), '#3a2619', .8);
  }
  function holdsFor(mood, c, k) { // objets tenus selon l'humeur (k : échelle)
    var sc = function (f) { return function (x, y) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + k + ') translate(' + r1(-x) + ' ' + r1(-y) + ')">' + f(x, y) + '</g>'; }; };
    if (mood === 'vend') return [null, sc(lantern)];
    if (mood === 'pleure') return [sc(hanky), null];
    if (mood === 'presse') return [sc(function (x, y) { // grosse montre au poignet, bien visible
      return '<circle cx="' + r1(x - 7) + '" cy="' + r1(y - 7) + '" r="6.5" fill="#fffbef" stroke="#c8962a" stroke-width="2.4"/>' +
        line('M' + r1(x - 7) + ' ' + r1(y - 7) + ' l0 -4.2 M' + r1(x - 7) + ' ' + r1(y - 7) + ' l3 1.4', INK, 1.3) +
        '<g class="av-fx av-burst">' + line('M' + r1(x - 17) + ' ' + r1(y - 13) + ' l-3 -2 M' + r1(x - 7) + ' ' + r1(y - 17) + ' l0 -3.5 M' + r1(x + 3) + ' ' + r1(y - 13) + ' l3 -2', '#c0532b', 1.6) + '</g>';
    }), null];
    if (mood === 'accepte') return [null, sc(function (x, y) { return thumbUp(x, y, c.skin); })];
    return [null, null];
  }

  /* ---------- assemblage ---------- */
  function svg(who, mood, opts) {
    opts = opts || {};
    who = PEOPLE[who] ? who : 'hymed';
    mood = MOODS.indexOf(mood) >= 0 ? mood : 'neutre';
    if (who === 'vendeur' && mood === 'court') mood = 'accueil'; // pas de drapeau pour le vendeur
    var c = PEOPLE[who], full = !!opts.full, id = 'av' + (++uid), isV = who === 'vendeur';
    var robeA = who === 'hymed' ? '#fffdf7' : isV ? '#fff8ea' : '#1f8a66', robeB = who === 'hymed' ? '#e9e1d2' : isV ? '#b9996c' : '#14604a';
    var defs = '<defs><linearGradient id="' + id + 'r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + robeA + '"/><stop offset="1" stop-color="' + robeB + '"/></linearGradient></defs>';

    var look = isV ? { sleeve: '#eadbb8', skin: c.skin, w: 12, l1: 22, l2: 20, band: '#9a7650', acc: opts.accessoires === false ? null : { l: 'watch' } }
      : who === 'hymed' ? { sleeve: '#fbf7ee', skin: c.skin, w: 11, l1: 22, l2: 20, band: '#1f7a4a', acc: opts.accessoires === false ? null : { l: 'watch', r: 'leather' } }
      : { sleeve: '#1a7a5b', skin: c.skin, w: 11, l1: 22, l2: 18, cuff: '#e0a526', cw: 9, acc: opts.accessoires === false ? null : { l: 'gold', r: 'ring' } };

    var hx, hy, hs, body, head, headO, inner;
    if (full) {
      hx = 100; hy = 56; hs = .8; headO = [100, 96];
      var parts = figureFull(who, c, id, opts.accessoires !== false);
      var pose = POSE_FULL[mood], hv = holdsFor(mood, c, 1), holdL = hv[0], holdR = hv[1], front = '', over = '', before = '';
      if (mood === 'court') holdR = function (x, y) { return flag(who, x, y); };
      if (mood === 'the') {
        // théière levée très haut (bec vers la droite), verre posé sur un plateau bas : long filet de thé
        holdR = function (x, y) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(-1.3 1.3) translate(' + r1(-x) + ' ' + r1(-y) + ')">' + teapot(x, y) + '</g>'; };
        var tp = handPos(123, 110, pose[1], look), gl = [175, 172];
        var sx = r1(tp[0] + 43), sy = r1(tp[1] + 23), gx = gl[0], gy = gl[1] - 13;
        before = '<ellipse cx="175" cy="184" rx="20" ry="5" fill="#c99a3a"' + SW + '/><path d="M163 186 L160 194 M187 186 L190 194" stroke="' + INK + '" stroke-width="2.4"/>' +
          '<ellipse cx="175" cy="182.5" rx="16" ry="3.4" fill="none" stroke="#f3d27a" stroke-width="1.2"/>' + teaGlass(gl[0], gl[1] + 7);
        over = '<g class="av-fx av-pour"><path d="M' + sx + ' ' + sy + ' C' + (sx - 2) + ' ' + (sy + 30) + ' ' + gx + ' ' + (gy - 30) + ' ' + gx + ' ' + gy + '" fill="none" stroke="#b5741f" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M' + sx + ' ' + sy + ' C' + (sx - 2) + ' ' + (sy + 30) + ' ' + gx + ' ' + (gy - 30) + ' ' + gx + ' ' + gy + '" fill="none" stroke="#f3c97a" stroke-width=".9" stroke-dasharray="4 6"/></g>';
      }
      if (mood === 'couscous') over = couscousPlate(100, 140);
      if (mood === 'boude') over = stormCloud(100, 6, 1.1);
      if (mood === 'dort') over = zzz(134, 40, 1.5);
      if (mood === 'court') before = speedFx();
      var arms = arm('l', 77, 110, pose[0], look, 1, holdL) + arm('r', 123, 110, pose[1], look, 1, holdR);
      var rot = { boude: -9, facepalm: 9, dort: 13 }[mood] || 0;
      var headIn = at(hx, hy, hs, headFront(who, mood, c, opts));
      if (rot) headIn = '<g transform="rotate(' + rot + ' 100 96)">' + headIn + '</g>';
      var backHair = who === 'myriam' ? g('av-headb', headO, g('av-hair', [100, 10], rot ? '<g transform="rotate(' + rot + ' 100 96)">' + at(hx, hy, hs, backHairMyriam(c)) + '</g>' : at(hx, hy, hs, backHairMyriam(c)))) : '';
      head = g('av-head', headO, headIn);
      var shadow = '<ellipse cx="100" cy="190" rx="44" ry="5" fill="#1f4e5f" opacity=".12"/>';
      var torso = g('av-torso', [100, 140], parts[1]), feet = parts[2], back = parts[0];
      if (mood === 'court') { // robe raccourcie par l'élan, jambes en pleine foulée
        back = '<g transform="translate(0 106) scale(1 .78) translate(0 -106)">' + back + '</g>';
        torso = '<g transform="translate(0 106) scale(1 .78) translate(0 -106)">' + torso + '</g>';
        feet = runLegs(who);
      }
      inner = back + backHair + feet + torso + head + arms + over;
      if (mood === 'danse') inner = '<g transform="rotate(-5 100 188)">' + inner + '</g>';
      if (mood === 'court') inner = '<g transform="rotate(9 100 188)">' + inner + '</g>';
      body = before + shadow + g('av-body', [100, 190], inner) + fx(mood, true);
    } else {
      hx = 100; hy = who === 'myriam' ? 90 : isV ? 90 : 86; hs = who === 'myriam' ? 1.16 : isV ? 1.24 : 1.3; headO = [100, 150];
      var bp = POSE_BUST[mood] || POSE_BUST[FACE[mood]] || [], bh = holdsFor(mood, c, 1.5);
      var bl = { sleeve: look.sleeve, skin: look.skin, w: 15, l1: 28, l2: 24, band: look.band, cuff: look.cuff, cw: 12, acc: look.acc };
      var bArms = (bp[0] ? arm('l', 46, 182, bp[0], bl, 1, bh[0]) : '') + (bp[1] ? arm('r', 154, 182, bp[1], bl, 1, bh[1]) : '');
      var bHair = who === 'myriam' ? g('av-headb', headO, g('av-hair', [100, 10], at(hx, hy, hs, backHairMyriam(c)))) : '';
      head = g('av-head', headO, at(hx, hy, hs, headFront(who, mood, c, opts)));
      inner = bHair + g('av-torso', [100, 200], torsoBust(who, c, id, opts.accessoires !== false)) + head + bArms;
      if (mood === 'danse') inner = '<g transform="rotate(-3 100 200)">' + inner + '</g>';
      body = g('av-body', [100, 200], inner) + fx(FACE[mood] || mood, false) +
        (mood === 'boude' ? stormCloud(168, 30, 1) : '') + (mood === 'dort' ? zzz(150, 52, 1.2) : '');
    }
    var label = opts.label || (c.name + ', ' + LABELS[mood]);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" class="av av-' + who + ' av-m-' + mood + (full ? ' av-full' : ' av-bust') +
      (opts.cls ? ' ' + opts.cls : '') + '" role="img" aria-label="' + label + '">' + defs + body + '</svg>';
  }

  window.AVATARS = {
    svg: svg,
    moods: MOODS.slice(),
    labels: LABELS,
    people: ['hymed', 'myriam', 'vendeur'],
    vendeurMoods: VENDEUR_MOODS.slice(),
    animations: ['av-dance', 'av-pop', 'av-enter-dance', 'av-cheer', 'av-sad', 'av-blink']
  };
})();
