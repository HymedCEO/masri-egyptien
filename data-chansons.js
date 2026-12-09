// Chansons cultes d'Égypte : titre, sens, mots clés, contexte, crédits vérifiés, vidéo YouTube (lecteur intégré)
// Pas de paroles (droit d'auteur), sauf « Salma ya salāma » (1918), dont les paroles sont du domaine public.
// Niveaux de difficulté (titre et mots à comprendre), avec un nom drôle
window.SONG_LV = { 1: ['🐣', 'Même un touriste y arrive'], 2: ['🌶️', 'Ça pique un peu'], 3: ['🔥', 'Niveau Oum Kalthoum : une heure de concert'] };
window.SONGS = [
  { id: 's00', lvl: 2, year: 1917, dec: 1910, artist: 'Sayed Darwish', l: 'zūrūni kull sana marra', pop: 'Zourouni kol sana marra', ar: 'زوروني كل سنة مرة', fr: 'Rendez-moi visite une fois par an',
    words: [['zūrūni', 'زوروني', 'rendez-moi visite (zār = rendre visite)'], ['sana', 'سنة', 'une année'], ['marra', 'مرة', 'une fois']],
    lines: [['zūrūni kull sana marra', 'زوروني كل سنة مرة', 'Rendez-moi visite une fois par an', 'kull = chaque · sana = année · marra = une fois'], ['7arām tinsūni bil-marra', 'حرام تنسوني بالمرة', 'C\'est mal de m\'oublier complètement', '7arām = c\'est péché, c\'est mal · tinsūni = vous m\'oubliez · bil-marra = complètement']],
    ctx: 'Chantée pour la première fois en 1917. Selon le récit le plus répandu, le poète Mohamed Younis al-Qadi l\'a écrite à l\'hôpital, ému par la visite de sa sœur après des années de brouille ; une autre version l\'attribue à l\'Irakien Othman al-Mosuli. Fairouz l\'a rendue célèbre dans tout le monde arabe.',
    credits: 'Musique : Sayed Darwish · paroles : Mohamed Younis al-Qadi (attribution discutée) · 1917, domaine public · reprise célèbre : Fairouz', yt: '9hIK8dfYTaw' },
  { id: 's0h', lvl: 3, year: 1920, approx: 'avant 1923', dec: 1910, artist: 'Sayed Darwish', l: 'il-7ilwa di', pop: 'El helwa di', ar: 'الحلوة دي', fr: 'Cette belle-là',
    words: [['7ilwa', 'حلوة', 'belle, jolie (7ilw au masculin)'], ['ti3gin', 'تعجن', 'pétrir (la pâte à pain)'], ['fagr', 'فجر', 'l\'aube']],
    lines: [['il-7ilwa di \'āmit ti3gin fil-fagriy̌a', 'الحلوة دي قامت تعجن في الفجرية', 'Cette belle s\'est levée pour pétrir le pain à l\'aube', '\'āmit = elle s\'est levée (qām) · ti3gin = pétrir · fil-fagriy̌a = au petit matin']],
    ctx: 'Le chant des travailleurs du Caire qui se lèvent avant le soleil : la boulangère pétrit, le coq chante, la journée commence. Sayed Darwish, mort en 1923, voulait des chansons qui parlent du peuple.',
    credits: 'Musique : Sayed Darwish (avant 1923, domaine public)', yt: 'ICilw5omD8Y' },
  { id: 's01', lvl: 2, year: 1918, dec: 1910, artist: 'Sayed Darwish', l: 'salma ya salāma', pop: 'Salma ya salama', ar: 'سالمة يا سلامة', fr: 'Salma, ô paix (sains et saufs)',
    words: [['salāma', 'سلامة', 'la paix, être sain et sauf (comme dans ma3a s-salāma, « au revoir »)'], ['rū7na', 'رحنا', 'nous sommes partis'], ['gīna', 'جينا', 'nous sommes revenus']],
    refrain: 'salma ya salāma, rū7na w gīna bis-salāma', refrainFr: '« Salma, ô paix : nous sommes partis et revenus sains et saufs »',
    lines: [['salma ya salāma', 'سالمة يا سلامة', 'Salma, ô paix', 'ya = ô (pour appeler quelqu\'un)'], ['rū7na w gīna bis-salāma', 'رحنا وجينا بالسلامة', 'Nous sommes partis et revenus sains et saufs', 'rū7na = nous sommes partis · gīna = nous sommes venus · bis-salāma = en paix']],
    ctx: 'Composée en 1918 par Sayed Darwish, le père de la chanson égyptienne moderne, pour redonner espoir aux Égyptiens à l\'époque de la révolution de 1919. Dalida l\'a reprise en 1977 et l\'a rendue célèbre en France.',
    credits: 'Musique : Sayed Darwish · paroles : Badie Khairy (1918, domaine public) · reprise célèbre : Dalida (1977)', yt: 'tnJZYDn_f6Y' },
  { id: 's02', lvl: 2, year: 1964, dec: 1960, artist: 'Oum Kalthoum', l: 'inta 3umri', pop: 'Enta Omri', ar: 'انت عمري', fr: 'Tu es ma vie',
    words: [['inta', 'انت', 'toi (à un homme)'], ['3umr', 'عمر', 'la vie, l\'âge (3umrak kām ? = quel âge as-tu ?)']],
    ctx: 'La première chanson d\'Oum Kalthoum, « l\'Astre de l\'Orient », sur une musique de Mohammed Abdel Wahab : deux géants qui ne travaillaient pas ensemble jusque-là. Elle dure près d\'une heure en concert.',
    credits: 'Chant : Oum Kalthoum · musique : Mohammed Abdel Wahab · paroles : Ahmed Shafik Kamel · 1964', yt: 'KI_buoy9J38', ytSub: 'XPGHpBOt5sE' },
  { id: 's03', lvl: 1, year: 1969, dec: 1960, artist: 'Oum Kalthoum', l: 'alf léla w léla', pop: 'Alf Leila wa Leila', ar: 'ألف ليلة وليلة', fr: 'Les Mille et Une Nuits',
    words: [['alf', 'ألف', 'mille'], ['léla', 'ليلة', 'une nuit (il-léla da = ce soir)']],
    ctx: 'Le titre reprend celui des Mille et Une Nuits, dont plusieurs contes se passent au Caire. Une des grandes chansons de la fin de carrière d\'Oum Kalthoum.',
    credits: 'Chant : Oum Kalthoum · musique : Baligh Hamdi · paroles : Morsi Gamil Aziz · 1969', yt: 'bV_QRL4-H7w', ytSub: 'CDSVO4Iduj0' },
  { id: 's04', lvl: 2, year: 1973, dec: 1970, artist: 'Ahmed Adaweya', l: 'za7ma ya donya za7ma', pop: 'Zahma ya donya zahma', ar: 'زحمة يا دنيا زحمة', fr: 'Embouteillage, ô monde, embouteillage',
    words: [['za7ma', 'زحمة', 'la foule, les bouchons (le mot que tu entendras le plus au Caire)'], ['donya', 'دنيا', 'le monde, la vie']],
    ctx: 'Le roi du chaabi chante le Caire étouffé par la foule et la circulation, au début des années 1970 (souvent datée de 1973). Cinquante ans plus tard, elle est toujours d\'actualité.',
    credits: 'Chant : Ahmed Adaweya · début des années 1970', yt: 'djqFU71juWM' },
  { id: 's05', lvl: 3, year: 1975, dec: 1970, artist: 'Abdel Halim Hafez', approx: 'avant 1977', l: 'sawā7', pop: 'Sawah', ar: 'سواح', fr: 'Le vagabond',
    words: [['sawā7', 'سواح', 'le vagabond, celui qui erre (même famille que sāyi7, « touriste »)']],
    ctx: 'Abdel Halim Hafez, « le rossignol brun », chante l\'amoureux qui erre de ville en ville. Il est mort en 1977 et des millions d\'Égyptiens ont suivi ses funérailles.',
    credits: 'Chant : Abdel Halim Hafez · paroles : Mohamed Hamza', yt: 'GAJ7oMkhP6A', ytSub: '3B1iXrBhYtE' },
  { id: 's06', lvl: 3, year: 1992, dec: 1990, artist: 'Warda', l: 'batwanis bīk', pop: 'Batwanes beek', ar: 'بتونس بيك', fr: 'Je me sens bien avec toi',
    words: [['itwanis', 'اتونس', 'se sentir bien en compagnie, passer un bon moment'], ['bīk', 'بيك', 'avec toi, grâce à toi']],
    ctx: 'Warda, « la rose algérienne », est née en France de père algérien et a fait carrière au Caire. Une Algérienne devenue reine de la chanson égyptienne : Hymed, c\'est pour toi.',
    credits: 'Chant : Warda · musique : Salah El Sharnouby · paroles : Omar Battisha · 1992', yt: 'N5VyxSM05Zg', ytSub: 'voykrEsJAjQ' },
  { id: 's07', lvl: 2, year: 1996, dec: 1990, artist: 'Amr Diab', l: 'nūr il-3én', pop: 'Nour el Ein', ar: 'نور العين', fr: 'La lumière de mes yeux',
    words: [['nūr', 'نور', 'la lumière'], ['3én', 'عين', 'l\'œil (ya nūr 3éni = mon amour, lumière de mes yeux)']],
    ctx: 'Le tube qui a fait connaître Amr Diab dans le monde entier. L\'album a été récompensé comme le plus vendu du Moyen-Orient en 1996.',
    credits: 'Chant : Amr Diab · musique : Nasser al-Mezdawi · paroles : Ahmed Sheta · 1996', yt: 'KLJA-srM_yM', ytSub: 'y48ly8-4C40' },
  { id: 's08', lvl: 1, year: 2000, dec: 2000, artist: 'Amr Diab', l: 'tamalli ma3āk', pop: 'Tamally maak', ar: 'تملي معاك', fr: 'Toujours avec toi',
    words: [['tamalli', 'تملي', 'toujours'], ['ma3āk', 'معاك', 'avec toi']],
    ctx: 'La chanson d\'amour qu\'on entend encore à tous les mariages, vingt-cinq ans après. Amr Diab est surnommé « le roi de la pop arabe ».',
    credits: 'Chant : Amr Diab · 2000', yt: '6GoAo7t7Isc', ytSub: 'aL_pfjmjvIg' },
  { id: 's09', lvl: 1, year: 2011, dec: 2010, artist: 'Mohamed Mounir', l: 'izzāy', pop: 'Ezzay', ar: 'إزاي', fr: 'Comment ?',
    words: [['izzāy', 'إزاي', 'comment ? (izzāy̌ak = comment vas-tu ?)']],
    ctx: 'Sortie pendant la révolution de 2011, elle est devenue un des hymnes de la place Ta7rīr. Mohamed Mounir, le « roi » de la chanson nubienne et égyptienne, chante depuis plus de quarante ans.',
    credits: 'Chant : Mohamed Mounir · 2011', yt: 'ZIKcHIWm4fU', ytSub: 'ehT_830WMyE' },
  { id: 's10', lvl: 1, year: 2019, dec: 2010, artist: 'Hassan Shakosh et Omar Kamal', l: 'bint il-gérān', pop: 'Bent el geran', ar: 'بنت الجيران', fr: 'La fille des voisins',
    words: [['bint', 'بنت', 'la fille'], ['gérān', 'جيران', 'les voisins']],
    ctx: 'Le tube des mahraganāt, l\'électro populaire des quartiers du Caire, devenu viral fin 2019 : des dizaines de millions de vues et le n° 2 mondial sur SoundCloud. On l\'entend dans tous les mariages.',
    credits: 'Chant : Hassan Shakosh et Omar Kamal · 2019', yt: 'YLsPF6KUXck' }
];
// Anecdote de chaque chanson, et blagues de l'autre joueur (Myriam quand Hymed joue, Hymed quand Myriam joue)
(function () {
  const L = window.LORE = window.LORE || {}, B = window.BLAGUES_PHRASES = window.BLAGUES_PHRASES || {};
  const J = {
    s00: ['Juste ! Une visite par an, dit la chanson ? Ta mère, elle, vient tous les dimanches. Sans prévenir.', 'Raté ! Zūrūni, rendez-moi visite… Moi, je te rends visite au classement : je suis tout en haut.'],
    s0h: ['Juste ! Tu t\'es levé{e} à l\'aube comme la boulangère de la chanson. Note la date : c\'est une première.', 'Raté ! La pâte n\'a pas levé. Toi non plus ce matin, d\'ailleurs. On recommence.'],
    s01: ['Juste ! Dalida l\'a chantée à Paris, toi tu la comprends au Caire. Je suis impressionné{re}. Un peu.', 'Raté ! Bis-salāma, bon retour, comme dit la chanson. Reviens vite à la bonne réponse. Moi, je garde les points en attendant.'],
    s02: ['Juste ! Oum Kalthoum chantait une heure. Toi, tu as trouvé en dix secondes. Moi, je mets une heure à te faire ranger.', 'Raté ! Inta 3umri, tu es ma vie… Et ma vie vient de rater une question facile.'],
    s03: ['Juste ! Mille et une nuits : le temps qu\'il faut pour traverser le Caire à 18 h. Ou pour que tu fermes ta valise.', 'Raté ! Tu as encore mille nuits pour réviser. Moi, il m\'en a fallu une.'],
    s04: ['Juste ! Za7ma : le premier mot que tu diras en sortant de l\'aéroport. Le deuxième, ce sera « on est où ? ».', 'Raté ! Ton cerveau est dans les bouchons. Za7ma ya donya za7ma. Moi, je suis déjà arrivé{re}.'],
    s05: ['Juste ! Sawā7, le vagabond. Au Caire, c\'est toi qu\'on appellera comme ça, avec ton sac à dos et ta carte à l\'envers.', 'Raté ! Abdel Halim pleure. Moi, je ris. Chacun son style.'],
    s06: ['Juste ! Warda, une Algérienne reine du Caire. Pour une fois, {pays} et {paysRival} sont d\'accord : elle chante mieux que nous deux.', 'Raté ! Warda te pardonne. Moi, je réfléchis encore.'],
    s07: ['Juste ! Nūr il-3én, la lumière de mes yeux : dis-le-moi ce soir, tu verras l\'effet.', 'Raté ! Ma3lech, ya nūr 3éni. Même la lumière de mes yeux se trompe, apparemment.'],
    s08: ['Juste ! Tamalli ma3āk, toujours avec toi : la chanson de tous les mariages. Je dis ça, je ne dis rien.', 'Raté ! Toujours avec toi… sauf pour cette réponse. Là, je te laisse seul{e}.'],
    s09: ['Juste ! Izzāy : le mot le plus utile du Caire. Izzāy tu as trouvé avant moi ? Je demande une enquête.', 'Raté ! Comment ? Izzāy ? Exactement ce que je me demande en voyant ta réponse.'],
    s10: ['Juste ! Bint il-gérān, la fille des voisins : tu connais la chanson par cœur. Je surveille les voisines.', 'Raté ! Même la fille des voisins se trompe de chanson parfois. Toi, tu te trompes de couplet.']
  };
  window.SONGS.forEach(s => { L[s.id] = s.ctx; if (J[s.id]) B[s.id] = { ok: [J[s.id][0]], ko: [J[s.id][1]] }; });
})();
