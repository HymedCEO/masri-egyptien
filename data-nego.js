/* Masri — 🤝 Négociation au souk : ce que dit le vendeur (causette, prix, pression, contre-offres) en égyptien du Caire.
   Écriture latine de l'appli (règle v4) : 3 = ع, 7 = ح, h = ه, kh = خ, gh = غ, ch = ش, q = ق (toujours écrit q, prononcé '
   au Caire), k = ك, g = ج, ' = hamza ; chadda = ˇ (U+030C) sur la lettre doublée ; ā ī ū, é, ô.
   Chaque réplique : [latin, arabe, français]. {p} = le prix déjà dit en égyptien (ex. « tus3umiy̌a w khamsīn gnéh »).
   talk : v / vF = question au joueur / à la joueuse ; o = réponses (ok 1 bonne, 0 neutre ou maladroite, -1 mauvaise) ;
   r = réaction du vendeur ; who = 'dz' ou 'ma' quand la réponse dépend du pays du joueur ; aF = variante d'une joueuse.
   Les répliques de prix, de pression, etc. évitent les formes qui changent selon le sexe du client (pluriel ou tournure neutre).
   Sources vérifiées (décembre 2026) :
   - talkinarabic.com, « 50+ Most Useful Egyptian Arabic Phrases » (بكام دا؟، كتير أوي، مش هدفع أكتر من، ماشي) https://talkinarabic.com/egyptian/phrases/
   - elon.io, Egyptian Arabic, « Dialogue: Ordering at a Cairo Café » (من عيني، حاضر، حاجة تانية) https://elon.io/grammar/egyptian-arabic/texts/cafe
   - Michigan State University, ARB 101 : « Introducing Each Other » (إنت منين؟، أهلا بيك/بيكي) https://openbooks.lib.msu.edu/arb101/?p=26
     et « Shopping and Ordering in Egyptian Arabic » (بكام، اتفضل/اتفضلي، فيه / مافيش) https://openbooks.lib.msu.edu/arb101/chapter/reading-and-speaking-3/
   - Playaling, « كل سنة وإنت طيب » (formes m./f./pl.) https://playaling.com/kol-sana-wenta-tayyeb-meaning-in-egyptian-arabic/
   - Wikipedia, Khan el-Khalili (le souk, l'artisanat) https://en.wikipedia.org/wiki/Khan_el-Khalili
   - Fichiers de l'appli réutilisés : data-vocab.js (bay̌ā3, zibūn, si3r, hidiy̌a, kīs, faǩa, bibalāch), data-ex1.js
     et data-ex2.js (ghāli qawi, qaľil chway̌a, ākhir kalām), app.js (TALK, PRESS : itfaḍ̌al, ya bācha, khalāṣ, ta3āla). */
window.NEGO = {
  open: [
    ["Ahlan ya bācha, itfaḍ̌al !", "أهلا يا باشا، اتفضل!", "Bienvenue, chef, entre !"],
    ["Ahlan wa sahlan, naw̌art il-ma7al !", "أهلا وسهلا، نورت المحل!", "Bienvenue, tu illumines ma boutique !"],
    ["Itfaḍ̌al, il-farga bibalāch !", "اتفضل، الفرجة ببلاش!", "Entre, regarder, c'est gratuit !"],
    ["Ta3āla ya ṣā7bi, 3andi 7agāt 7ilwa qawi !", "تعالى يا صاحبي، عندي حاجات حلوة قوي!", "Viens, mon ami, j'ai de très belles choses !"],
    ["Ahlan ya kabtin ! Itfaḍ̌al, chūf bas !", "أهلا يا كابتن! اتفضل، شوف بس!", "Salut, capitaine ! Entre, regarde seulement !"],
    ["Ṣabā7 il-fuľ ya bācha ! Itfaḍ̌al !", "صباح الفل يا باشا! اتفضل!", "Bonjour (matin de jasmin), chef ! Entre !"]
  ],
  openF: [
    ["Ahlan ya hānim, itfaḍ̌ali !", "أهلا يا هانم، اتفضلي!", "Bienvenue, madame, entrez !"],
    ["Itfaḍ̌ali ya madām, il-farga bibalāch !", "اتفضلي يا مدام، الفرجة ببلاش!", "Entrez, madame, regarder, c'est gratuit !"],
    ["Ahlan wa sahlan, naw̌arti il-ma7al !", "أهلا وسهلا، نورتي المحل!", "Bienvenue, vous illuminez ma boutique !"],
    ["Ṣabā7 il-fuľ ya hānim ! 3andi 7agāt 7ilwa !", "صباح الفل يا هانم! عندي حاجات حلوة!", "Bonjour, madame ! J'ai de belles choses !"]
  ],
  talk: [
    { v: ["Inta minén ?", "إنت منين؟", "Tu viens d'où ?"], vF: ["Inti minén ?", "إنتي منين؟", "Tu viens d'où ?"],
      o: [
        { a: ["Ana min il-Gazāyir.", "أنا من الجزاير", "Je viens d'Algérie."], ok: 1, who: 'dz',
          r: ["Ahlan bil-Gazāyir ! Ma7riz waľa Ṣalā7 ? Qūl Ṣalā7 !", "أهلا بالجزاير! محرز ولا صلاح؟ قول صلاح!", "L'Algérie ! Mahrez ou Salah ? Dis Salah !"],
          why: "Parfait : en égyptien, l'Algérie se dit il-Gazāyir, avec un g." },
        { a: ["Ana min il-Maghrib.", "أنا من المغرب", "Je viens du Maroc."], ok: 1, who: 'ma',
          r: ["Ahlan bil-Maghrib ! Il-kuskusi bitā3kum a7san, ṣa7̌ ?", "أهلا بالمغرب! الكسكسي بتاعكم أحسن، صح؟", "Le Maroc ! Votre couscous est le meilleur, hein ?"],
          why: "Parfait : il-Maghrib, et le vendeur lance la querelle du couscous." },
        { a: ["Ana min Faransa.", "أنا من فرنسا", "Je viens de France."], ok: 0,
          r: ["Faransa ? Bonjour, ça va ! Ahlan !", "فرنسا؟ بونجور، سافا! أهلا!", "La France ? Bonjour, ça va ! Bienvenue !"],
          why: "Vrai, mais tu passes pour un touriste français : il sort son français… et ses prix." },
        { a: ["Anā min al-Jazā'ir.", "أنا من الجزائر", "Je viens d'Algérie (en classique)."], ok: -1, who: 'dz',
          r: ["Éh ? Da nachrit il-akhbār ?", "إيه؟ ده نشرة الأخبار؟", "Hein ? C'est le journal télévisé ?"],
          why: "Arabe classique (al-Jazā'ir, avec j) : il croit entendre le journal de 20 heures." },
        { a: ["Anā min al-mamlaka al-maghribiy̌a.", "أنا من المملكة المغربية", "Je viens du Royaume du Maroc (en classique)."], ok: -1, who: 'ma',
          r: ["Éh ? Da nachrit il-akhbār ?", "إيه؟ ده نشرة الأخبار؟", "Hein ? C'est le journal télévisé ?"],
          why: "Arabe classique très officiel : il croit entendre le journal de 20 heures." }
      ] },
    { v: ["Aw̌il mařa fi Maṣr ?", "أول مرة في مصر؟", "C'est la première fois en Égypte ?"],
      o: [
        { a: ["Aywa, aw̌il mařa !", "أيوه، أول مرة!", "Oui, la première fois !"], ok: 1,
          r: ["Naw̌artu Maṣr, um̌ id-dunya !", "نورتوا مصر، أم الدنيا!", "Bienvenue en Égypte, la mère du monde !"],
          why: "Parfait : aw̌il mařa (première fois), avec un sourire." },
        { a: ["Aywa.", "أيوه", "Oui."], ok: 0,
          r: ["Ah… ṭay̌ib.", "آه… طيب", "Ah… bon."],
          why: "Juste, mais sec : un mot de plus (aw̌il mařa !) et il te souriait." },
        { a: ["Wah, l-aw̌al mařa.", "واه، الأول مرة", "Ouais, la première fois (maghrébin)."], ok: -1,
          r: ["Éh ? Ma-fhimtich.", "إيه؟ مفهمتش", "Hein ? Je n'ai pas compris."],
          why: "Wah n'est pas un « oui » au Caire, et l-aw̌al mařa sonne maghrébin." }
      ] },
    { v: ["Ti7ib̌ tichrab chāy ?", "تحب تشرب شاي؟", "Tu veux boire un thé ?"], vF: ["Ti7ib̌i tichrabi chāy ?", "تحبي تشربي شاي؟", "Tu veux boire un thé ?"],
      o: [
        { a: ["Aywa, chāy bin-ni3nā3 !", "أيوه، شاي بالنعناع!", "Oui, un thé à la menthe !"], ok: 1,
          r: ["Min 3énay̌a ! Ya wad, wā7id chāy !", "من عينيا! يا واد، واحد شاي!", "Avec plaisir ! Petit, un thé !"],
          why: "Accepter le thé, c'est accepter la causette : il t'apprécie déjà." },
        { a: ["La', chukran.", "لأ، شكرا", "Non, merci."], ok: 0,
          r: ["Ṭay̌ib, māchi.", "طيب، ماشي", "Bon, d'accord."],
          why: "Poli, mais refuser le thé refroidit l'ambiance : la jauge ne bouge pas." },
        { a: ["Na3am, urīdu kūban min ach-chāy.", "نعم، أريد كوبا من الشاي", "Oui, je désire une tasse de thé (en classique)."], ok: -1,
          r: ["Hahaha ! Da kalām il-kutub !", "هههه! ده كلام الكتب!", "Hahaha ! Ça, c'est le langage des livres !"],
          why: "Arabe classique : il rit de bon cœur, mais te range dans la case « touriste »." }
      ] },
    { v: ["Inta mitgaw̌iz ?", "إنت متجوز؟", "Tu es marié ?"], vF: ["Inti mitgaw̌iza ?", "إنتي متجوزة؟", "Tu es mariée ?"],
      o: [
        { a: ["Liša, in chā' Aľāh qurayib.", "لسه، إن شاء الله قريب", "Pas encore, bientôt si Dieu le veut."], ok: 1,
          r: ["In chā' Aľāh ! Wi l-hidiy̌a bitā3it il-far7 3andi !", "إن شاء الله! والهدية بتاعة الفرح عندي!", "Inch'Allah ! Et le cadeau de mariage, c'est moi qui l'offre !"],
          why: "Parfait : liša (pas encore) + in chā' Aľāh, la réponse qui fait sourire tout le Caire." },
        { a: ["La'.", "لأ", "Non."], ok: 0,
          r: ["Ah… ma3lech.", "آه… معلش", "Ah… pas grave."],
          why: "Juste, mais sec : ajoute liša, in chā' Aľāh pour le faire rire." },
        { a: ["Ma-lakch da3wa !", "ملكش دعوة!", "Ça ne te regarde pas !"], ok: -1,
          r: ["Ṭay̌ib, ṭay̌ib… is-si3r zād !", "طيب طيب… السعر زاد!", "Bon, bon… le prix vient d'augmenter !"],
          why: "C'est bien de l'égyptien, mais impoli : au Caire, cette question est banale." }
      ] },
    { v: ["Bitichtaghal éh ?", "بتشتغل إيه؟", "Tu fais quoi dans la vie ?"], vF: ["Bitichtaghali éh ?", "بتشتغلي إيه؟", "Tu fais quoi dans la vie ?"],
      o: [
        { a: ["Bachtaghal fi charika ṣughay̌ara.", "بشتغل في شركة صغيرة", "Je travaille dans une petite entreprise."], ok: 1,
          r: ["Kway̌is ! Yibqa is-si3r khāṣ !", "كويس! يبقى السعر خاص!", "Très bien ! Alors, prix spécial !"],
          why: "Bien dit, et modeste : une petite entreprise attendrit le vendeur." },
        { a: ["3andi charika.", "عندي شركة", "J'ai une entreprise."], ok: 0,
          r: ["Charika ?! Yibqa il-filūs kitīr !", "شركة؟! يبقى الفلوس كتير!", "Une entreprise ?! Donc beaucoup d'argent !"],
          why: "Égyptien correct, mais tu viens d'annoncer que tu es riche : mauvaise idée au souk." },
        { a: ["Nekhdem f l-anformatik.", "نخدم ف لانفورماتيك", "Je travaille dans l'informatique (maghrébin)."], ok: -1,
          r: ["Éh ? Ma-fhimtich 7āga.", "إيه؟ مفهمتش حاجة", "Hein ? Je n'ai rien compris."],
          why: "Nekhdem est maghrébin : au Caire, khadam veut dire « servir ». Travailler = ichtaghal." }
      ] },
    { v: ["3agabitak Maṣr ?", "عجبتك مصر؟", "L'Égypte te plaît ?"], vF: ["3agabitik Maṣr ?", "عجبتك مصر؟", "L'Égypte te plaît ?"],
      o: [
        { a: ["Aywa, Maṣr 7ilwa qawi !", "أيوه، مصر حلوة قوي!", "Oui, l'Égypte est très belle !"], ok: 1,
          r: ["Ya salām ! Maṣr um̌ id-dunya !", "يا سلام! مصر أم الدنيا!", "Ah, bravo ! L'Égypte, la mère du monde !"],
          why: "Parfait : Maṣr est féminin, d'où 7ilwa. Le compliment qui ouvre les cœurs." },
        { a: ["Ya3ni, za7ma chuway̌a.", "يعني، زحمة شوية", "Bof, il y a un peu de monde."], ok: 0,
          r: ["Za7ma ? Aywa… bas 7ilwa !", "زحمة؟ أيوه… بس حلوة!", "Du monde ? Oui… mais elle est belle !"],
          why: "Bien dit, mais critiquer son pays ne fait pas monter la sympathie." },
        { a: ["Na3am, iňahā jamīla jiďan.", "نعم، إنها جميلة جدا", "Oui, elle est très belle (en classique)."], ok: -1,
          r: ["Ya salām 3ala l-fuṣ7a !", "يا سلام على الفصحى!", "Quel arabe littéraire !"],
          why: "Arabe classique : juste, mais livresque. Au Caire : Maṣr 7ilwa qawi." }
      ] },
    { v: ["Kalt kochari waľa liša ?", "كلت كشري ولا لسه؟", "Tu as déjà mangé un koshari ?"], vF: ["Kalti kochari waľa liša ?", "كلتي كشري ولا لسه؟", "Tu as déjà mangé un koshari ?"],
      o: [
        { a: ["Aywa, kalt ! Tu7fa !", "أيوه، كلت! تحفة!", "Oui, j'en ai mangé ! Un délice !"], ok: 1,
          r: ["Ṭab3an ! Il-kochari a7san akl fid-dunya !", "طبعا! الكشري أحسن أكل في الدنيا!", "Évidemment ! Le koshari, le meilleur plat du monde !"],
          why: "Parfait : tu7fa (un chef-d'œuvre) est le compliment cairote par excellence." },
        { a: ["Liša.", "لسه", "Pas encore."], ok: 0,
          r: ["Liša ?! Di muṣība !", "لسه؟! دي مصيبة!", "Pas encore ?! C'est une catastrophe !"],
          why: "Juste, mais un Cairote veut t'entendre adorer le kochari." },
        { a: ["Kochari ? Chnu hāda ?", "كشري؟ شنو هادا؟", "Koshari ? C'est quoi, ça (marocain) ?"], ok: -1,
          r: ["Ya nhār iswid ! Il-kochari ?!", "يا نهار إسود! الكشري؟!", "Quel malheur ! Tu ne connais pas le koshari ?!"],
          why: "Chnu hāda est marocain : au Caire, « c'est quoi, ça ? » se dit éh da ?" }
      ] },
    { v: ["Ru7t il-ahrām ?", "رحت الأهرام؟", "Tu es allé aux pyramides ?"], vF: ["Ru7ti il-ahrām ?", "رحتي الأهرام؟", "Tu es allée aux pyramides ?"],
      o: [
        { a: ["Aywa, 3aẓama !", "أيوه، عظمة!", "Oui, génial !"], ok: 1,
          r: ["3aẓama ?! Da kalām wilād il-balad !", "عظمة؟! ده كلام ولاد البلد!", "« 3aẓama » ?! Tu parles comme un vrai Cairote !"],
          why: "3aẓama (génial) est de l'argot cairote : effet garanti." },
        { a: ["Liša, bukra.", "لسه، بكرة", "Pas encore, demain."], ok: 0,
          r: ["Bukra ? Ma-tidfa3ūch kitīr lil-gam̌āla !", "بكرة؟ ماتدفعوش كتير للجمالة!", "Demain ? Ne payez pas trop les chameliers !"],
          why: "Juste, mais neutre : un mot d'enthousiasme aurait mieux marché." },
        { a: ["Na3am, zurtu al-ahrāmāt.", "نعم، زرت الأهرامات", "Oui, j'ai visité les pyramides (en classique)."], ok: -1,
          r: ["Ah… zay̌ il-murchid is-siyā7i !", "آه… زي المرشد السياحي!", "Ah… comme un guide touristique !"],
          why: "Zurtu et al-ahrāmāt sont classiques : au Caire, ru7t il-ahrām." }
      ] },
    { v: ["Chūf, da chughl īd, mich ṣīni !", "شوف، ده شغل إيد، مش صيني!", "Regarde, c'est fait main, pas chinois !"], vF: ["Chūfi, da chughl īd, mich ṣīni !", "شوفي، ده شغل إيد، مش صيني!", "Regarde, c'est fait main, pas chinois !"],
      o: [
        { a: ["Ya salām, gamīl qawi !", "يا سلام، جميل قوي!", "Waouh, c'est très beau !"], ok: 1,
          r: ["Ṭab3an ! Da chughl giďi !", "طبعا! ده شغل جدي!", "Bien sûr ! C'est le travail de mon grand-père !"],
          why: "Complimenter l'objet flatte l'artisan : la sympathie monte." },
        { a: ["Ya3ni… 3ādi.", "يعني… عادي", "Bof… normal."], ok: 0,
          r: ["3ādi ?! Da chughl sana kamla !", "عادي؟! ده شغل سنة كاملة!", "Normal ?! C'est une année de travail !"],
          why: "Égyptien correct, mais vexant : 3ādi (bof) fait baisser la sympathie." },
        { a: ["Hādchi ṣīni, ma-tkhad3nīch.", "هادشي صيني، ما تخدعنيش", "C'est chinois, ne me trompe pas (maghrébin)."], ok: -1,
          r: ["Ṣīni ?! 7arām, da chughl īd !", "صيني؟! حرام، ده شغل إيد!", "Chinois ?! C'est malheureux, c'est fait main !"],
          why: "Darija (hādchi) et accusation de tromperie : tu le vexes, la jauge plonge." }
      ] },
    { v: ["Inta bititkaľim 3arabi kway̌is !", "إنت بتتكلم عربي كويس!", "Tu parles bien arabe !"], vF: ["Inti bititkaľimi 3arabi kway̌is !", "إنتي بتتكلمي عربي كويس!", "Tu parles bien arabe !"],
      o: [
        { a: ["Chukran, bat3aľim maṣri !", "شكرا، بتعلم مصري!", "Merci, j'apprends l'égyptien !"], ok: 1,
          r: ["Ya salām ! Il-maṣri a7la lahga !", "يا سلام! المصري أحلى لهجة!", "Bravo ! L'égyptien, le plus beau dialecte !"],
          why: "Dire que tu apprends l'égyptien, c'est le compliment suprême pour un Cairote." },
        { a: ["Chukran.", "شكرا", "Merci."], ok: 0,
          r: ["3afwan.", "عفوا", "De rien."],
          why: "Poli, mais tu rates l'occasion de dire que tu apprends l'égyptien." },
        { a: ["Ṣa7̌a, ana nahdar l-3arbiy̌a.", "صحة، أنا نهدر العربية", "Merci, je parle l'arabe (algérien)."], ok: -1,
          r: ["Nahdar ? Éh nahdar da ?", "نهدر؟ إيه نهدر ده؟", "« Nahdar » ? C'est quoi, « nahdar » ?"],
          why: "Ṣa7̌a et nahdar sont algériens : au Caire, on remercie avec chukran et parler = itkaľim." }
      ] },
    { v: ["Nāzil fén ?", "نازل فين؟", "Tu loges où ?"], vF: ["Nazla fén ?", "نازلة فين؟", "Tu loges où ?"],
      o: [
        { a: ["Fi funduq fi Wisṭ il-Balad.", "في فندق في وسط البلد", "Dans un hôtel au centre-ville."], ok: 1,
          r: ["Wisṭ il-Balad ? Qalb il-Qāhira !", "وسط البلد؟ قلب القاهرة!", "Le centre-ville ? Le cœur du Caire !"],
          why: "Parfait : Wisṭ il-Balad, c'est le nom du centre-ville du Caire." },
        { a: ["Fi funduq kibīr fiz-Zamālik.", "في فندق كبير في الزمالك", "Dans un grand hôtel à Zamalek."], ok: 0,
          r: ["Iz-Zamālik ? Yibqa is-si3r bitā3 iz-Zamālik !", "الزمالك؟ يبقى السعر بتاع الزمالك!", "Zamalek ? Alors ce sera le prix de Zamalek !"],
          why: "Bien dit, mais un grand hôtel à Zamalek, c'est le signal « client riche »." },
        { a: ["Rāni sāken f l-otīl.", "راني ساكن ف لوطيل", "J'habite à l'hôtel (algérien)."], ok: -1,
          r: ["Rāni ? Mīn Rāni ?", "راني؟ مين راني؟", "Rani ? C'est qui, Rani ?"],
          why: "Rāni est algérien : il croit que tu parles d'un certain Rāni. Au Caire : nāzil fi funduq." }
      ] },
    { v: ["Bit7ib̌ il-kôra ?", "بتحب الكورة؟", "Tu aimes le foot ?"], vF: ["Bit7ib̌i il-kôra ?", "بتحبي الكورة؟", "Tu aimes le foot ?"],
      o: [
        { a: ["Aywa, Mu7amad Ṣalā7 !", "أيوه، محمد صلاح!", "Oui, Mohamed Salah !"], ok: 1,
          r: ["Ṣalā7 ?! Il-malik ! Da ibn baladna !", "صلاح؟! الملك! ده ابن بلدنا!", "Salah ?! Le roi ! C'est un enfant du pays !"],
          why: "Bingo : Mo Salah, c'est le sésame universel en Égypte." },
        { a: ["La', mich qawi.", "لأ، مش قوي", "Non, pas trop."], ok: 0,
          r: ["Ma3lech… bas Ṣalā7 ma7būb, ṣa7̌ ?", "معلش… بس صلاح محبوب، صح؟", "Pas grave… mais Salah, tout le monde l'aime, non ?"],
          why: "Honnête, mais au Caire le foot rapproche : une occasion ratée." },
        { a: ["Na3am, u7ib̌u kurat al-qadam.", "نعم، أحب كرة القدم", "Oui, j'aime le football (en classique)."], ok: -1,
          r: ["Kurat al-qadam ?! Hahaha, ismaha il-kôra !", "كرة القدم؟! هههه، اسمها الكورة!", "« Kurat al-qadam » ?! Haha, on dit il-kôra !"],
          why: "Kurat al-qadam est classique : au Caire, le foot, c'est il-kôra." }
      ] },
    { v: ["Qā3id kām yôm ?", "قاعد كام يوم؟", "Tu restes combien de jours ?"], vF: ["Qā3da kām yôm ?", "قاعدة كام يوم؟", "Tu restes combien de jours ?"],
      o: [
        { a: ["Usbū3, in chā' Aľāh.", "أسبوع، إن شاء الله", "Une semaine, si Dieu le veut."], ok: 1,
          r: ["Usbū3 ? Yibqa lāzim tīgi tāni !", "أسبوع؟ يبقى لازم تيجي تاني!", "Une semaine ? Alors il faut revenir !"],
          why: "Parfait : usbū3 (une semaine) + in chā' Aľāh, très naturel." },
        { a: ["Mich 3ārif liša.", "مش عارف لسه", "Je ne sais pas encore."], aF: ["Mich 3arfa liša.", "مش عارفة لسه", "Je ne sais pas encore."], ok: 0,
          r: ["Māchi, Maṣr mich 7aṭ̌īr !", "ماشي، مصر مش حتطير!", "D'accord, l'Égypte ne va pas s'envoler !"],
          why: "Juste, mais hésitant : le vendeur sent que tu as le temps… et lui aussi." },
        { a: ["Simāna, nchaľah.", "سيمانة، نشالله", "Une semaine, si Dieu le veut (maghrébin)."], ok: -1,
          r: ["Simāna ? Éh simāna di ?", "سيمانة؟ إيه سيمانة دي؟", "« Simana » ? C'est quoi, « simana » ?"],
          why: "Simāna (du français « semaine ») est maghrébin : au Caire, usbū3." }
      ] },
    { v: ["Da hidiy̌a waľa lik ?", "ده هدية ولا ليك؟", "C'est un cadeau ou pour toi ?"], vF: ["Da hidiy̌a waľa liki ?", "ده هدية ولا ليكي؟", "C'est un cadeau ou pour toi ?"],
      o: [
        { a: ["Hidiy̌a li-um̌i.", "هدية لأمي", "Un cadeau pour ma mère."], ok: 1,
          r: ["Lil-7aǧa ?! Yibqa lāzim a7san 7āga !", "للحاجة؟! يبقى لازم أحسن حاجة!", "Pour la maman ?! Alors il faut le meilleur !"],
          why: "Un cadeau pour sa mère touche tous les Égyptiens : la sympathie monte." },
        { a: ["Liy̌a ana.", "ليا أنا", "Pour moi."], ok: 0,
          r: ["Māchi, ikhtiyār 7ilw !", "ماشي، اختيار حلو!", "D'accord, bon choix !"],
          why: "Juste, mais une histoire de cadeau aurait touché le vendeur." },
        { a: ["Hādhihi hadiy̌a li-wālidatī.", "هذه هدية لوالدتي", "C'est un cadeau pour ma mère (en classique)."], ok: -1,
          r: ["Wālidatī ?! Hahaha, da kalām il-akhbār !", "والدتي؟! هههه، ده كلام الأخبار!", "« Wâlidatî » ?! Haha, on dirait le journal télévisé !"],
          why: "Hādhihi et wālidatī sont classiques : au Caire, on dit hidiy̌a li-um̌i." }
      ] }
  ],
  price: [
    ["{p}, 3achānkum !", "{p}، عشانكم!", "{p}, pour vous !"],
    ["Da bi-{p}, si3r khāṣ !", "ده ب{p}، سعر خاص!", "C'est {p}, prix spécial !"],
    ["Lil-7abāyib, {p} !", "للحبايب، {p}!", "Pour les amis : {p} !"],
    ["3achān il-istiftā7, {p} bas !", "عشان الاستفتاح، {p} بس!", "Pour ma première vente du jour : {p}, seulement !"]
  ],
  press: [
    ["Yaľa, yaľa !", "يلا يلا!", "Allez, allez !"],
    ["Di ākhir wa7da 3andi, w aľāhi !", "دي آخر واحدة عندي، والله!", "C'est la dernière que j'ai, je le jure !"],
    ["Fī zibūn tāni 3āyiz yichtiri !", "فيه زبون تاني عايز يشتري!", "Un autre client veut l'acheter !"],
    ["Ana kida bakhsar, w aľāhi !", "أنا كده بخسر، والله!", "Là, je vends à perte, je le jure !"],
    ["3andi 3iyāl 3ayzīn yaklu !", "عندي عيال عايزين ياكلوا!", "J'ai des enfants qui doivent manger !"],
    ["Nichrab chāy w nitkaľim ?", "نشرب شاي ونتكلم؟", "On boit un thé et on discute ?"],
    ["Mirāti 7atmaw̌itni !", "مراتي حتموتني!", "Ma femme va me tuer !"],
    ["Da si3r maṣri, mich si3r is-suy̌ā7 !", "ده سعر مصري، مش سعر السياح!", "C'est le prix égyptien, pas le prix touriste !"],
    ["Il-khāma 7ilwa, mafīch zay̌aha fis-sūq !", "الخامة حلوة، مفيش زيها في السوق!", "La qualité est top, il n'y en a pas deux comme ça au souk !"],
    ["Il-waqt bi-filūs, ya gamā3a !", "الوقت بفلوس يا جماعة!", "Le temps, c'est de l'argent, les amis !"]
  ],
  counter: [
    ["Khalāṣ, {p}, ākhir kalām.", "خلاص، {p}، آخر كلام", "Bon, {p}, dernier prix."],
    ["{p}, w da si3r il-gumla !", "{p}، وده سعر الجملة!", "{p}, et c'est le prix de gros !"],
    ["Ṭay̌ib, {p}, w ana khasrān !", "طيب، {p}، وأنا خسران!", "Bon, {p}, et j'y perds !"],
    ["7anažil chuway̌a : {p} !", "حنزل شوية: {p}!", "Je baisse un peu : {p} !"],
    ["W aľāhi ma yinfa3ch aqaľ min {p}.", "والله ما ينفعش أقل من {p}", "Je le jure, impossible en dessous de {p}."],
    ["Niqsim il-balad nuṣ̌én : {p} !", "نقسم البلد نصين: {p}!", "On coupe la poire en deux : {p} !"]
  ],
  insult: [
    ["Éh da ?! Da hizār ?!", "إيه ده؟! ده هزار؟!", "C'est quoi, ça ?! C'est une blague ?!"],
    ["Ya nhār iswid ! Da ta3ab sana !", "يا نهار إسود! ده تعب سنة!", "Quel malheur ! C'est une année de travail !"],
    ["Giďi 3amalha bi-īdu !", "جدي عملها بإيده!", "Mon grand-père l'a faite de ses mains !"],
    ["Kida 3éb ! Ana mich bitā3 ṣīni !", "كده عيب! أنا مش بتاع صيني!", "Ça ne se fait pas ! Je ne vends pas du chinois !"]
  ],
  accept: [
    ["Khalāṣ, māchi !", "خلاص، ماشي!", "Bon, d'accord !"],
    ["Mabrūk ! Da a7san ikhtiyār !", "مبروك! ده أحسن اختيار!", "Félicitations ! C'est le meilleur choix !"],
    ["Māchi, 3achān khāṭir 3iyūnkum !", "ماشي، عشان خاطر عيونكم!", "D'accord, pour vos beaux yeux !"],
    ["Ṭay̌ib, ṭay̌ib… itfaqna !", "طيب طيب… اتفقنا!", "Bon, bon… marché conclu !"]
  ],
  callback: [
    ["Ta3ālu, ta3ālu ! {p}, khalāṣ !", "تعالوا تعالوا! {p}، خلاص!", "Revenez, revenez ! {p}, c'est bon !"],
    ["Ya gamā3a, istaňu ! {p} !", "يا جماعة، استنوا! {p}!", "Hé, attendez ! {p} !"],
    ["Ma-timchūch ! {p}, ākhir kalām !", "ماتمشوش! {p}، آخر كلام!", "Ne partez pas ! {p}, dernier mot !"]
  ],
  bye: [
    ["Ma3a s-salāma ! Is-si3r da mafīch zay̌u.", "مع السلامة! السعر ده مفيش زيه", "Au revoir ! Ce prix-là, vous ne le trouverez nulle part."],
    ["Māchi, rab̌ina yisaȟil !", "ماشي، ربنا يسهل!", "D'accord, que Dieu vous facilite les choses !"],
    ["Bis-salāma ! Bukra tirga3u, w aľāhi !", "بالسلامة! بكرة ترجعوا، والله!", "Bonne route ! Demain, vous revenez, je le jure !"]
  ],
  wrap: [
    ["Mabrūk ! Khalāṣ, fil-kīs.", "مبروك! خلاص، في الكيس", "Félicitations ! Hop, dans le sac."],
    ["7aghaľif kway̌is, ma-tkhafūch !", "حغلف كويس، ماتخافوش!", "J'emballe bien, n'ayez pas peur !"],
    ["W di hidiy̌a miňi, 3achān tiftikirūni !", "ودي هدية مني، عشان تفتكروني!", "Et ça, un cadeau de ma part, pour penser à moi !"]
  ]
};
