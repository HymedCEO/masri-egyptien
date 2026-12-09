// Chansons cultes d'Égypte : titre, sens, mots clés, contexte, crédits vérifiés, vidéo YouTube (lecteur intégré)
// Pas de paroles (droit d'auteur), sauf « Salma ya salāma » (1918), dont les paroles sont du domaine public.
// Niveaux de difficulté (titre et mots à comprendre), avec un nom drôle
window.SONG_LV = { 1: ['🐣', 'Même un touriste y arrive'], 2: ['🌶️', 'Ça pique un peu'], 3: ['🔥', 'Niveau Oum Kalthoum : une heure de concert'] };
window.SONGS = [
  { id: 's01', lvl: 2, year: 1918, dec: 1910, artist: 'Sayed Darwish', l: 'salma ya salāma', pop: 'Salma ya salama', ar: 'سالمة يا سلامة', fr: 'Salma, ô paix (sains et saufs)',
    words: [['salāma', 'سلامة', 'la paix, être sain et sauf (comme dans ma3a s-salāma, « au revoir »)'], ['rū7na', 'رحنا', 'nous sommes partis'], ['gīna', 'جينا', 'nous sommes revenus']],
    refrain: 'salma ya salāma, rū7na w gīna bis-salāma', refrainFr: '« Salma, ô paix : nous sommes partis et revenus sains et saufs »',
    ctx: 'Composée en 1918 par Sayed Darwish, le père de la chanson égyptienne moderne, pour redonner espoir aux Égyptiens à l\'époque de la révolution de 1919. Dalida l\'a reprise en 1977 et l\'a rendue célèbre en France.',
    credits: 'Musique : Sayed Darwish · paroles : Badie Khairy (1918, domaine public) · reprise célèbre : Dalida (1977)', yt: 'tnJZYDn_f6Y' },
  { id: 's02', lvl: 2, year: 1964, dec: 1960, artist: 'Oum Kalthoum', l: 'inta 3umri', pop: 'Enta Omri', ar: 'انت عمري', fr: 'Tu es ma vie',
    words: [['inta', 'انت', 'toi (à un homme)'], ['3umr', 'عمر', 'la vie, l\'âge (3umrak kām ? = quel âge as-tu ?)']],
    ctx: 'La première chanson d\'Oum Kalthoum, « l\'Astre de l\'Orient », sur une musique de Mohammed Abdel Wahab : deux géants qui ne travaillaient pas ensemble jusque-là. Elle dure près d\'une heure en concert.',
    credits: 'Chant : Oum Kalthoum · musique : Mohammed Abdel Wahab · paroles : Ahmed Shafik Kamel · 1964', yt: 'XPGHpBOt5sE' },
  { id: 's03', lvl: 1, year: 1969, dec: 1960, artist: 'Oum Kalthoum', l: 'alf léla w léla', pop: 'Alf Leila wa Leila', ar: 'ألف ليلة وليلة', fr: 'Les Mille et Une Nuits',
    words: [['alf', 'ألف', 'mille'], ['léla', 'ليلة', 'une nuit (il-léla da = ce soir)']],
    ctx: 'Le titre reprend celui des Mille et Une Nuits, dont plusieurs contes se passent au Caire. Une des grandes chansons de la fin de carrière d\'Oum Kalthoum.',
    credits: 'Chant : Oum Kalthoum · musique : Baligh Hamdi · paroles : Morsi Gamil Aziz · 1969', yt: 'bV_QRL4-H7w' },
  { id: 's04', lvl: 2, year: 1973, dec: 1970, artist: 'Ahmed Adaweya', l: 'za7ma ya donya za7ma', pop: 'Zahma ya donya zahma', ar: 'زحمة يا دنيا زحمة', fr: 'Embouteillage, ô monde, embouteillage',
    words: [['za7ma', 'زحمة', 'la foule, les bouchons (le mot que tu entendras le plus au Caire)'], ['donya', 'دنيا', 'le monde, la vie']],
    ctx: 'Le roi du chaabi chante le Caire étouffé par la foule et la circulation, au début des années 1970 (souvent datée de 1973). Cinquante ans plus tard, elle est toujours d\'actualité.',
    credits: 'Chant : Ahmed Adaweya · début des années 1970', yt: 'djqFU71juWM' },
  { id: 's05', lvl: 3, year: 1975, dec: 1970, artist: 'Abdel Halim Hafez', approx: 'avant 1977', l: 'sawā7', pop: 'Sawah', ar: 'سواح', fr: 'Le vagabond',
    words: [['sawā7', 'سواح', 'le vagabond, celui qui erre (même famille que sāyi7, « touriste »)']],
    ctx: 'Abdel Halim Hafez, « le rossignol brun », chante l\'amoureux qui erre de ville en ville. Il est mort en 1977 et des millions d\'Égyptiens ont suivi ses funérailles.',
    credits: 'Chant : Abdel Halim Hafez · paroles : Mohamed Hamza', yt: 'GAJ7oMkhP6A' },
  { id: 's06', lvl: 3, year: 1992, dec: 1990, artist: 'Warda', l: 'batwanis bīk', pop: 'Batwanes beek', ar: 'بتونس بيك', fr: 'Je me sens bien avec toi',
    words: [['itwanis', 'اتونس', 'se sentir bien en compagnie, passer un bon moment'], ['bīk', 'بيك', 'avec toi, grâce à toi']],
    ctx: 'Warda, « la rose algérienne », est née en France de père algérien et a fait carrière au Caire. Une Algérienne devenue reine de la chanson égyptienne : Hymed, c\'est pour toi.',
    credits: 'Chant : Warda · musique : Salah El Sharnouby · paroles : Omar Battisha · 1992', yt: 'N5VyxSM05Zg' },
  { id: 's07', lvl: 2, year: 1996, dec: 1990, artist: 'Amr Diab', l: 'nūr il-3én', pop: 'Nour el Ein', ar: 'نور العين', fr: 'La lumière de mes yeux',
    words: [['nūr', 'نور', 'la lumière'], ['3én', 'عين', 'l\'œil (ya nūr 3éni = mon amour, lumière de mes yeux)']],
    ctx: 'Le tube qui a fait connaître Amr Diab dans le monde entier. L\'album a été récompensé comme le plus vendu du Moyen-Orient en 1996.',
    credits: 'Chant : Amr Diab · musique : Nasser al-Mezdawi · paroles : Ahmed Sheta · 1996', yt: 'KLJA-srM_yM' },
  { id: 's08', lvl: 1, year: 2000, dec: 2000, artist: 'Amr Diab', l: 'tamalli ma3āk', pop: 'Tamally maak', ar: 'تملي معاك', fr: 'Toujours avec toi',
    words: [['tamalli', 'تملي', 'toujours'], ['ma3āk', 'معاك', 'avec toi']],
    ctx: 'La chanson d\'amour qu\'on entend encore à tous les mariages, vingt-cinq ans après. Amr Diab est surnommé « le roi de la pop arabe ».',
    credits: 'Chant : Amr Diab · 2000', yt: '6GoAo7t7Isc' },
  { id: 's09', lvl: 1, year: 2011, dec: 2010, artist: 'Mohamed Mounir', l: 'izzāy', pop: 'Ezzay', ar: 'إزاي', fr: 'Comment ?',
    words: [['izzāy', 'إزاي', 'comment ? (izzāy̌ak = comment vas-tu ?)']],
    ctx: 'Sortie pendant la révolution de 2011, elle est devenue un des hymnes de la place Ta7rīr. Mohamed Mounir, le « roi » de la chanson nubienne et égyptienne, chante depuis plus de quarante ans.',
    credits: 'Chant : Mohamed Mounir · 2011', yt: 'ZIKcHIWm4fU' },
  { id: 's10', lvl: 1, year: 2019, dec: 2010, artist: 'Hassan Shakosh et Omar Kamal', l: 'bint il-gérān', pop: 'Bent el geran', ar: 'بنت الجيران', fr: 'La fille des voisins',
    words: [['bint', 'بنت', 'la fille'], ['gérān', 'جيران', 'les voisins']],
    ctx: 'Le tube des mahraganāt, l\'électro populaire des quartiers du Caire, devenu viral fin 2019 : des dizaines de millions de vues et le n° 2 mondial sur SoundCloud. On l\'entend dans tous les mariages.',
    credits: 'Chant : Hassan Shakosh et Omar Kamal · 2019', yt: 'YLsPF6KUXck' }
];
// Anecdote et blagues de 3am̌ Sayed pour chaque chanson
(function () {
  const L = window.LORE = window.LORE || {}, B = window.BLAGUES_PHRASES = window.BLAGUES_PHRASES || {};
  const J = {
    s01: ['Juste ! Dalida l\'a chantée à Paris, toi tu la comprends au Caire. Match nul, bravo.', 'Raté ! Ma3lech, tu reviendras sain et sauf. Bis-salāma, comme dit la chanson.'],
    s02: ['Juste ! Oum Kalthoum chantait une heure. Toi, tu as trouvé en dix secondes. Elle serait jalouse.', 'Raté ! Dans mon taxi, on écoute Oum Kalthoum le jeudi soir. Je te prête la radio.'],
    s03: ['Juste ! Mille et une nuits : c\'est aussi le temps qu\'il faut pour traverser le Caire à 18 h.', 'Raté ! Ma3lech, tu as encore mille nuits pour réviser.'],
    s04: ['Juste ! Za7ma : le premier mot que tu prononceras en sortant de l\'aéroport. Le deuxième, c\'est « ya salām ».', 'Raté ! Ton cerveau est dans les bouchons. Za7ma ya donya za7ma.'],
    s05: ['Juste ! Un vagabond, un touriste… Au Caire, c\'est toi qu\'on va appeler comme ça. Avec amour.', 'Raté ! Abdel Halim pleure. Mais il pleurait déjà dans la chanson, alors ça va.'],
    s06: ['Juste ! Une Algérienne reine du Caire : {rival} n\'a qu\'à bien se tenir.', 'Raté ! Warda te pardonne. Les Algériennes pardonnent tout, sauf le couscous mal roulé.'],
    s07: ['Juste ! Nūr il-3én : dis-le à {rival} ce soir, tu verras l\'effet.', 'Raté ! Ma3lech, ya nūr 3éni. On répète, comme en studio.'],
    s08: ['Juste ! Tamalli ma3āk : la chanson de tous les mariages. Prépare tes pas de danse.', 'Raté ! Toujours avec toi… sauf pour cette réponse. On recommence.'],
    s09: ['Juste ! Izzāy : le mot le plus utile du Caire. Izzāy̌ak, izzāy il-7āl, izzāy nirū7…', 'Raté ! Comment ? Izzāy ? Exactement la question que je me pose.'],
    s10: ['Juste ! Bint il-gérān : si tu la passes dans le taxi, je klaxonne en rythme.', 'Raté ! Ma3lech, même la fille des voisins se trompe de chanson parfois.']
  };
  window.SONGS.forEach(s => { L[s.id] = s.ctx; if (J[s.id]) B[s.id] = { ok: [J[s.id][0]], ko: [J[s.id][1]] }; });
})();
