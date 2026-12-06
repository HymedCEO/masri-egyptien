// Exercice 2 : « Construire une phrase en égyptien »
// Locuteur : un homme (formes masculines), arabe du Caire courant.
window.EX2 = [
  // ============================ NIVEAU 1 ============================
  {
    id: "e2-01",
    level: 1,
    theme: "Politesse",
    fr: "Merci beaucoup.",
    answer: [
      { eg: "chukran", ar: "شكرا", gloss: "merci" },
      { eg: "gazīlan", ar: "جزيلا", gloss: "abondamment (beaucoup)" }
    ],
    alternatives: [],
    traps: [
      { eg: "bezzaf", ar: "بزاف", why: "Bezzaf est l'algérien pour « beaucoup » ; un Égyptien ne l'emploie jamais et ne le comprend pas toujours." },
      { eg: "jazīlan", ar: "جزيلا", why: "C'est la prononciation du fos7a ou du Maghreb : au Caire, le ج se prononce toujours g dur, donc gazīlan." }
    ],
    rule: "La formule est figée : chukran (« merci », racine ch-k-r, « remercier ») suivi de l'adverbe gazīlan, qui vient du fos7a jazīlan (« abondamment »). L'adverbe se place toujours après chukran. En égyptien, le ج du fos7a devient g partout : gazīlan, gamīl, gamʿa.",
    tip: "Retenez la règle du g : chaque fois que vous pensez « j » en fos7a, dites « g » au Caire."
  },
  {
    id: "e2-02",
    level: 1,
    theme: "Restaurant et café",
    fr: "Je veux un café, s'il te plaît.",
    answer: [
      { eg: "ʿāyiz", ar: "عايز", gloss: "je veux (un homme parle)" },
      { eg: "ʾahwa", ar: "قهوة", gloss: "café" },
      { eg: "min faḍlak", ar: "من فضلك", gloss: "s'il te plaît (à un homme)" }
    ],
    alternatives: [["min faḍlak", "ʿāyiz", "ʾahwa"]],
    traps: [
      { eg: "nḥabb", ar: "نحب", why: "Nḥabb signifie « je veux » en algérien ; en Égypte, ḥabb veut dire « aimer » et n- marque « nous », donc on dit ʿāyiz." },
      { eg: "qahwa", ar: "قهوة", why: "C'est la prononciation maghrébine : au Caire, le ق devient un coup de glotte, donc on dit ʾahwa." }
    ],
    rule: "« Vouloir » se dit avec le participe ʿāyiz (racine ʿ-w-z, « avoir besoin »), qui s'accorde avec celui qui parle : ʿāyiz pour un homme, ʿayza pour une femme, ʿayzīn pour un groupe. Ce participe ne se conjugue pas comme un verbe et le pronom ana est facultatif. Le complément suit directement, sans article ni « un ». Min faḍlak se dit à un homme et min faḍlik à une femme.",
    tip: "Au café, on dit souvent simplement « wāḥid ʾahwa » (« un café ») en levant le doigt."
  },
  {
    id: "e2-03",
    level: 1,
    theme: "Souk et prix",
    fr: "C'est combien ?",
    answer: [
      { eg: "da", ar: "ده", gloss: "ceci (masculin)" },
      { eg: "bi-kām", ar: "بكام", gloss: "à combien" }
    ],
    alternatives: [["bi-kām", "da"]],
    traps: [
      { eg: "bechḥāl", ar: "بشحال", why: "Bechḥāl est l'algérien pour « combien » ; au Caire, on demande un prix avec bi-kām." },
      { eg: "hādha", ar: "هذا", why: "Hādha est le démonstratif du fos7a ; il sonne livresque au souk, où l'on dit da (masculin) ou di (féminin)." }
    ],
    rule: "La question de prix associe la préposition bi- (« à, pour ») et kām (« combien »), donc bi-kām signifie littéralement « à combien ». Le démonstratif égyptien se place avant ou après : da bi-kām ? et bi-kām da ? sont tous deux corrects. Da s'emploie pour un objet masculin et di pour un objet féminin (di bi-kām ? pour une gallabiyya).",
    tip: "Montrez l'objet du doigt et dites « da bi-kām ? » : c'est la phrase que vous direz le plus souvent au souk."
  },
  {
    id: "e2-04",
    level: 1,
    theme: "Souk et prix",
    fr: "C'est très cher !",
    answer: [
      { eg: "da", ar: "ده", gloss: "ceci (masculin)" },
      { eg: "ghāli", ar: "غالي", gloss: "cher" },
      { eg: "ʾawi", ar: "قوي", gloss: "très" }
    ],
    alternatives: [],
    traps: [
      { eg: "bezzaf", ar: "بزاف", why: "Bezzaf est algérien ; en Égypte, l'intensif « très » se dit ʾawi et se place après l'adjectif." },
      { eg: "ghālya", ar: "غالية", why: "Ghālya est la forme féminine ; elle ne s'accorde pas avec da, qui est masculin (on dirait di ghālya pour un objet féminin)." }
    ],
    rule: "La phrase nominale n'a pas de verbe « être » au présent : da (sujet) + ghāli (attribut) suffit. L'adjectif s'accorde avec le démonstratif : da ghāli, di ghālya. L'intensif ʾawi (du fos7a qawiyy, « fort », avec le ق devenu coup de glotte) se place toujours après l'adjectif, alors que l'algérien met bezzaf.",
    tip: "Dites « ghāli ʾawi » avec un petit soupir : c'est le premier coup de marchandage attendu."
  },
  {
    id: "e2-05",
    level: 1,
    theme: "Transport",
    fr: "Arrête-toi ici, s'il te plaît.",
    answer: [
      { eg: "ʾuf", ar: "اقف", gloss: "arrête-toi (à un homme)" },
      { eg: "hina", ar: "هنا", gloss: "ici" },
      { eg: "law samaḥt", ar: "لو سمحت", gloss: "s'il te plaît (à un homme)" }
    ],
    alternatives: [["law samaḥt", "ʾuf", "hina"]],
    traps: [
      { eg: "ḥbes", ar: "حبس", why: "Ḥbes est l'algérien pour « arrête » ; un chauffeur cairote attend ʾuf (de waʾaf, « s'arrêter »)." },
      { eg: "hna", ar: "هنا", why: "Hna est la prononciation algérienne ; en égyptien, on garde la voyelle : hina." }
    ],
    rule: "ʾuf est l'impératif masculin de waʾaf (fos7a waqafa, racine w-q-f), avec le ق prononcé comme un coup de glotte ; on dit ʾufi à une femme. L'adverbe de lieu hina suit directement le verbe. Law samaḥt (« si tu permets ») est la formule de politesse la plus courante au Caire et peut ouvrir ou fermer la phrase.",
    tip: "Préparez « ʾuf hina » une rue à l'avance : les taxis cairotes s'arrêtent vite mais pas instantanément."
  },
  {
    id: "e2-06",
    level: 1,
    theme: "Transport",
    fr: "Tourne à droite ici.",
    answer: [
      { eg: "ḥawwid", ar: "حوّد", gloss: "tourne (à un homme)" },
      { eg: "yimīn", ar: "يمين", gloss: "à droite" },
      { eg: "hina", ar: "هنا", gloss: "ici" }
    ],
    alternatives: [],
    traps: [
      { eg: "limīn", ar: "ليمين", why: "Limīn est la forme algérienne (ʿla limīn) ; en Égypte, on dit yimīn, sans préposition." },
      { eg: "yamīn", ar: "يمين", why: "Yamīn est la prononciation du fos7a ; au Caire, la première voyelle devient i : yimīn." }
    ],
    rule: "Ḥawwid est l'impératif masculin du verbe ḥawwid (« bifurquer »), très employé avec les chauffeurs ; on dit ḥawwidi à une femme. La direction suit le verbe sans préposition : ḥawwid yimīn, ḥawwid chimāl. Attention : en égyptien, chimāl veut dire « gauche » (et non « nord » comme en fos7a).",
    tip: "Yimīn et chimāl se suivent comme un refrain : « ḥawwid yimīn… ḥawwid chimāl »."
  },
  {
    id: "e2-07",
    level: 1,
    theme: "Hôtel",
    fr: "Il y a le wifi ici ?",
    answer: [
      { eg: "fī", ar: "فيه", gloss: "il y a" },
      { eg: "wāy-fāy", ar: "واي فاي", gloss: "wifi" },
      { eg: "hina", ar: "هنا", gloss: "ici" }
    ],
    alternatives: [["hina", "fī", "wāy-fāy"]],
    traps: [
      { eg: "kāyen", ar: "كاين", why: "Kāyen est l'algérien pour « il y a » ; en Égypte, on dit fī, et la négation est mafīch." },
      { eg: "hunā", ar: "هنا", why: "Hunā est la prononciation du fos7a ; un Égyptien dit hina." }
    ],
    rule: "Fī (écrit فيه) signifie « il y a » et sert aussi pour la question, simplement avec l'intonation montante. Sa négation est mafīch (« il n'y a pas »), qui fusionne ma-, fī et -ch. Le complément de lieu hina peut se placer au début ou à la fin.",
    tip: "Les Égyptiens prononcent le wifi « wāy-fāy », à l'anglaise : dites-le ainsi pour être compris tout de suite."
  },
  {
    id: "e2-08",
    level: 1,
    theme: "Directions",
    fr: "Où sont les toilettes ?",
    answer: [
      { eg: "fēn", ar: "فين", gloss: "où" },
      { eg: "il-ḥammām", ar: "الحمام", gloss: "les toilettes" }
    ],
    alternatives: [["il-ḥammām", "fēn"]],
    traps: [
      { eg: "win", ar: "وين", why: "Win est la forme algérienne et levantine de « où » ; au Caire, on dit fēn." },
      { eg: "ayna", ar: "أين", why: "Ayna est le mot du fos7a ; il paraît très formel dans la rue égyptienne." }
    ],
    rule: "Le mot interrogatif fēn peut se placer au début (fēn il-ḥammām ?) ou à la fin (il-ḥammām fēn ?), et l'égyptien aime beaucoup la seconde place. L'article il- correspond au al- du fos7a. Ḥammām désigne à la fois la salle de bain et les toilettes.",
    tip: "« Il-ḥammām fēn ? » avec un sourire suffit dans n'importe quel café ou musée."
  },
  {
    id: "e2-09",
    level: 1,
    theme: "Rencontres",
    fr: "Comment tu t'appelles ? (à un homme)",
    answer: [
      { eg: "ismak", ar: "اسمك", gloss: "ton nom (à un homme)" },
      { eg: "ēh", ar: "إيه", gloss: "quoi" }
    ],
    alternatives: [],
    traps: [
      { eg: "wach", ar: "واش", why: "Wach est l'algérien pour « quoi » ; en Égypte, « quoi » se dit ēh et se place en fin de question." },
      { eg: "smītek", ar: "سميتك", why: "Smītek est l'algérien pour « ton nom » ; en égyptien, on dit ism + suffixe, donc ismak." }
    ],
    rule: "L'égyptien laisse le mot interrogatif à la place de la réponse, c'est-à-dire à la fin : ismak ēh ? (« ton nom [est] quoi ? »). Le suffixe -ak marque « ton » pour un homme et -ik pour une femme (ismik ēh ?). Pour vouvoyer une personne âgée, on dit ism ḥaḍritak ēh ?",
    tip: "La réponse a la même forme : « ismi Hymed » remplace simplement ēh par votre nom."
  },
  {
    id: "e2-10",
    level: 1,
    theme: "Rencontres",
    fr: "Je viens de France.",
    answer: [
      { eg: "ana", ar: "أنا", gloss: "je, moi" },
      { eg: "min", ar: "من", gloss: "de" },
      { eg: "faransa", ar: "فرنسا", gloss: "France" }
    ],
    alternatives: [],
    traps: [
      { eg: "rāni", ar: "راني", why: "Rāni (« je suis ») est typiquement algérien ; l'égyptien n'a pas de verbe « être » au présent, donc ana min faransa suffit." },
      { eg: "fransa", ar: "فرانسا", why: "Fransa est la prononciation maghrébine, sans voyelle après le f ; au Caire, on dit faransa." }
    ],
    rule: "C'est une phrase nominale : sujet ana + complément min faransa, sans verbe « être » au présent. L'algérien ajoute volontiers rāni, mais l'égyptien ne le fait jamais. L'adjectif de nationalité est faransāwi (« français »), formé avec le suffixe égyptien -āwi.",
    tip: "Les Égyptiens répondront souvent « ahlan wa sahlan ! » : répondez « ahlan bīk »."
  },
  {
    id: "e2-11",
    level: 1,
    theme: "Politesse",
    fr: "Pas de problème.",
    answer: [
      { eg: "mafīch", ar: "مفيش", gloss: "il n'y a pas" },
      { eg: "muchkila", ar: "مشكلة", gloss: "problème" }
    ],
    alternatives: [],
    traps: [
      { eg: "makāch", ar: "ماكانش", why: "Makāch est la négation algérienne de « il y a » ; en Égypte, on dit mafīch." },
      { eg: "lā", ar: "لا", why: "Lā muchkila est une tournure du fos7a ou du Levant ; un Cairote dit naturellement mafīch muchkila." }
    ],
    rule: "Mafīch est la négation de fī (« il y a ») : ma- + fī + -ch, sur le modèle égyptien ma…ch qui encadre le mot. Le nom suit sans article quand il est indéfini. Muchkila vient de la racine ch-k-l (« forme, complication »), la même qu'en fos7a.",
    tip: "Mafīch sert partout : « mafīch fakka » veut dire « je n'ai pas de monnaie »."
  },
  {
    id: "e2-12",
    level: 1,
    theme: "Santé et imprévus",
    fr: "Je suis très fatigué.",
    answer: [
      { eg: "ana", ar: "أنا", gloss: "je, moi" },
      { eg: "taʿbān", ar: "تعبان", gloss: "fatigué (masculin)" },
      { eg: "ʾawi", ar: "قوي", gloss: "très" }
    ],
    alternatives: [],
    traps: [
      { eg: "ʿayyān", ar: "عيان", why: "C'est un faux ami : en algérien, ʿayyān veut dire « fatigué », mais en Égypte il veut dire « malade », ce qui inquiéterait votre interlocuteur." },
      { eg: "taʿbāna", ar: "تعبانة", why: "Taʿbāna est la forme féminine ; un homme dit taʿbān." }
    ],
    rule: "Phrase nominale sans verbe : ana + l'adjectif taʿbān (racine t-ʿ-b, « fatigue »), qui s'accorde avec le locuteur (taʿbān, taʿbāna, taʿbānīn). L'intensif ʾawi suit l'adjectif. Attention : en égyptien, taʿbān peut aussi vouloir dire « pas bien, souffrant », selon le ton.",
    tip: "Gardez ʿayyān pour la pharmacie : « ana ʿayyān » veut dire « je suis malade »."
  },
  {
    id: "e2-13",
    level: 1,
    theme: "Restaurant et café",
    fr: "L'addition, s'il vous plaît (au serveur).",
    answer: [
      { eg: "il-ḥisāb", ar: "الحساب", gloss: "l'addition, le compte" },
      { eg: "law samaḥt", ar: "لو سمحت", gloss: "s'il vous plaît (à un homme)" }
    ],
    alternatives: [["law samaḥt", "il-ḥisāb"]],
    traps: [
      { eg: "ʿayshek", ar: "عيشك", why: "ʿAyshek est une formule algérienne de remerciement ; un serveur égyptien ne la comprend pas." },
      { eg: "min faḍlik", ar: "من فضلك", why: "Min faḍlik avec -ik s'adresse à une femme ; au serveur, on dit min faḍlak ou law samaḥt." }
    ],
    rule: "Il suffit de nommer la chose demandée avec l'article : il-ḥisāb (racine ḥ-s-b, « compter »). La formule de politesse peut précéder ou suivre. Law samaḥt s'adresse à un homme, law samaḥti à une femme, et law samaḥtu à un groupe.",
    tip: "Un geste d'écriture dans l'air accompagné de « il-ḥisāb » marche dans tous les cafés."
  },
  {
    id: "e2-14",
    level: 1,
    theme: "Visites",
    fr: "Je peux prendre des photos ici ?",
    answer: [
      { eg: "mumkin", ar: "ممكن", gloss: "possible, est-ce que je peux" },
      { eg: "aṣawwar", ar: "أصوّر", gloss: "que je photographie" },
      { eg: "hina", ar: "هنا", gloss: "ici" }
    ],
    alternatives: [],
    traps: [
      { eg: "nṣawwar", ar: "نصوّر", why: "En algérien, n- marque « je », mais en égyptien ni- veut dire « nous » ; pour « je », il faut le préfixe a- : aṣawwar." },
      { eg: "yemken", ar: "يمكن", why: "Yemken (fos7a yumkin) veut dire « peut-être » en Égypte ; pour demander une permission, on dit mumkin." }
    ],
    rule: "Mumkin (« possible ») introduit une demande polie et est suivi du verbe à l'inaccompli sans bi- : mumkin aṣawwar ? Le préfixe a- marque « je » (aṣawwar), ni- marque « nous » (niṣawwar). Le verbe ṣawwar (« photographier ») vient de ṣūra, « image ».",
    tip: "Dans les tombeaux, la réponse est souvent « mamnūʿ » (« interdit ») ou un ticket photo à acheter à l'entrée."
  },

  // ============================ NIVEAU 2 ============================
  {
    id: "e2-15",
    level: 2,
    theme: "Souk et prix",
    fr: "C'est très cher, baisse un peu !",
    answer: [
      { eg: "da", ar: "ده", gloss: "ceci (masculin)" },
      { eg: "ghāli", ar: "غالي", gloss: "cher" },
      { eg: "ʾawi", ar: "قوي", gloss: "très" },
      { eg: "ʾallil", ar: "قلّل", gloss: "baisse, réduis (à un homme)" },
      { eg: "chwayya", ar: "شوية", gloss: "un peu" }
    ],
    alternatives: [],
    traps: [
      { eg: "ṭayyaḥ", ar: "طيّح", why: "Ṭayyaḥ est l'algérien pour « baisse (le prix) » ; au souk du Caire, on dit ʾallil." },
      { eg: "chwiya", ar: "شوية", why: "Chwiya est la prononciation algérienne ; en égyptien, on dit chwayya." }
    ],
    rule: "La première partie est une phrase nominale (da ghāli ʾawi), la seconde un impératif masculin. ʾAllil vient de la racine q-l-l (« peu ») avec le ق prononcé comme un coup de glotte : c'est « rendre moins ». On dit ʾallili à une vendeuse. Chwayya (« un peu ») se place après le verbe.",
    tip: "Au souk, ce duo « ghāli ʾawi… ʾallil chwayya » ouvre toujours la négociation, jamais la conclut."
  },
  {
    id: "e2-16",
    level: 2,
    theme: "Souk et prix",
    fr: "Je te donnerai cent livres, dernier prix.",
    answer: [
      { eg: "ḥaddīk", ar: "حدّيك", gloss: "je te donnerai (ḥa- + addīk)" },
      { eg: "miyya", ar: "مية", gloss: "cent" },
      { eg: "gnēh", ar: "جنيه", gloss: "livre (égyptienne)" },
      { eg: "ākhir kalām", ar: "آخر كلام", gloss: "dernier mot, dernier prix" }
    ],
    alternatives: [["ākhir kalām", "ḥaddīk", "miyya", "gnēh"]],
    traps: [
      { eg: "nʿaṭīk", ar: "نعطيك", why: "Nʿaṭīk est la forme algérienne (n- pour « je » et le verbe ʿṭa) ; en égyptien, « donner » est idda et « je te donnerai » se dit ḥaddīk." },
      { eg: "junayh", ar: "جنيه", why: "Junayh est la prononciation du fos7a ; au Caire, on dit gnēh, avec le g dur." }
    ],
    rule: "Le futur se forme avec le préfixe ḥa- devant l'inaccompli : ḥa + addīk (« je te donne ») donne ḥaddīk, car a- marque « je ». Après miyya (« cent »), le nom reste au singulier : miyya gnēh. Ākhir kalām (« dernier mot ») annonce votre ultime offre.",
    tip: "Dites « ākhir kalām » en commençant à partir : c'est souvent là que le vendeur accepte."
  },
  {
    id: "e2-17",
    level: 2,
    theme: "Restaurant et café",
    fr: "Nous voulons une table pour quatre, s'il vous plaît.",
    answer: [
      { eg: "ʿayzīn", ar: "عايزين", gloss: "nous voulons" },
      { eg: "ṭarabēza", ar: "ترابيزة", gloss: "table" },
      { eg: "l-arbaʿa", ar: "لأربعة", gloss: "pour quatre" },
      { eg: "law samaḥt", ar: "لو سمحت", gloss: "s'il vous plaît (à un homme)" }
    ],
    alternatives: [["law samaḥt", "ʿayzīn", "ṭarabēza", "l-arbaʿa"]],
    traps: [
      { eg: "nḥabbu", ar: "نحبوا", why: "Nḥabbu est l'algérien pour « nous voulons » ; en égyptien, on dit ʿayzīn, le pluriel de ʿāyiz." },
      { eg: "ṭawla", ar: "طاولة", why: "C'est un faux ami : en Égypte, ṭawla désigne le jeu de backgammon des cafés ; une table se dit ṭarabēza." }
    ],
    rule: "Le participe ʿāyiz prend la marque du pluriel -īn quand on parle pour un groupe : ʿayzīn. La préposition li- (« pour ») se colle au nombre : l-arbaʿa. Ṭarabēza vient de l'italien et du grec trapeza, comme beaucoup de mots du quotidien égyptien.",
    tip: "Au café, demandez aussi une partie de ṭawla : vous verrez que c'est bien le backgammon."
  },
  {
    id: "e2-18",
    level: 2,
    theme: "Restaurant et café",
    fr: "Un thé à la menthe, s'il te plaît.",
    answer: [
      { eg: "wāḥid", ar: "واحد", gloss: "un" },
      { eg: "chāy", ar: "شاي", gloss: "thé" },
      { eg: "bi-nnaʿnāʿ", ar: "بالنعناع", gloss: "à la menthe" },
      { eg: "law samaḥt", ar: "لو سمحت", gloss: "s'il te plaît (à un homme)" }
    ],
    alternatives: [["law samaḥt", "wāḥid", "chāy", "bi-nnaʿnāʿ"]],
    traps: [
      { eg: "tāy", ar: "تاي", why: "Tāy est la forme algérienne ; en Égypte, le thé se dit chāy." },
      { eg: "wāḥda", ar: "واحدة", why: "Wāḥda est féminin ; chāy est masculin, donc on dit wāḥid chāy." }
    ],
    rule: "Pour commander, l'égyptien met le nombre avant le nom : wāḥid chāy, itnēn chāy. Le nombre s'accorde avec le nom (wāḥid chāy, mais wāḥda bīra). La préposition bi- (« avec ») se fond dans l'article : bi + in-naʿnāʿ donne bi-nnaʿnāʿ.",
    tip: "Précisez « sukkar khafīf » si vous voulez peu de sucre : le thé égyptien est très sucré par défaut."
  },
  {
    id: "e2-19",
    level: 2,
    theme: "Transport",
    fr: "Je veux aller à Gizeh, au compteur.",
    answer: [
      { eg: "ʿāyiz", ar: "عايز", gloss: "je veux (un homme parle)" },
      { eg: "arūḥ", ar: "أروح", gloss: "que j'aille" },
      { eg: "il-gīza", ar: "الجيزة", gloss: "Gizeh" },
      { eg: "ʿala il-ʿaddād", ar: "على العداد", gloss: "au compteur" }
    ],
    alternatives: [],
    traps: [
      { eg: "nrūḥ", ar: "نروح", why: "En algérien, nrūḥ veut dire « je vais », mais en égyptien ni-/n- marque « nous » ; « que j'aille » se dit arūḥ." },
      { eg: "il-jīza", ar: "الجيزة", why: "Il-jīza est la prononciation du fos7a ; au Caire, on dit il-gīza, avec le g dur." }
    ],
    rule: "Après ʿāyiz, le second verbe se met à l'inaccompli sans bi- : ʿāyiz arūḥ (« je veux que j'aille »), comme après mumkin. Le préfixe a- marque « je ». Le verbe rāḥ (« aller ») n'a pas besoin de préposition devant le lieu : arūḥ il-gīza.",
    tip: "Dites « ʿala il-ʿaddād » avant de monter : si le chauffeur refuse, fixez le prix avant le départ."
  },
  {
    id: "e2-20",
    level: 2,
    theme: "Hôtel",
    fr: "Vous avez une chambre libre ce soir ?",
    answer: [
      { eg: "ʿandoku", ar: "عندكو", gloss: "vous avez" },
      { eg: "ūḍa", ar: "أوضة", gloss: "chambre" },
      { eg: "fāḍya", ar: "فاضية", gloss: "libre, vide (féminin)" },
      { eg: "il-lēla", ar: "الليلة", gloss: "la nuit" },
      { eg: "di", ar: "دي", gloss: "cette (féminin)" }
    ],
    alternatives: [],
    traps: [
      { eg: "bīt", ar: "بيت", why: "En algérien, bīt veut dire « chambre », mais en Égypte bēt veut dire « maison » ; une chambre d'hôtel se dit ūḍa." },
      { eg: "ghurfa", ar: "غرفة", why: "Ghurfa est le mot du fos7a, qu'on lit sur les panneaux ; à l'oral, un Égyptien dit ūḍa." }
    ],
    rule: "La possession se dit avec ʿand + suffixe : ʿandi (« j'ai »), ʿandak (« tu as »), ʿandoku (« vous avez »). Ūḍa (du turc oda) est féminin, donc l'adjectif prend -a : fāḍya. Le démonstratif égyptien se place après le nom défini : il-lēla di (« cette nuit »).",
    tip: "Retenez le duo ūḍa fāḍya : fāḍi (« libre, vide ») sert aussi pour une table ou une place."
  },
  {
    id: "e2-21",
    level: 2,
    theme: "Hôtel",
    fr: "Le wifi ne marche pas dans la chambre.",
    answer: [
      { eg: "il-wāy-fāy", ar: "الواي فاي", gloss: "le wifi" },
      { eg: "mich", ar: "مش", gloss: "ne… pas (devant un nom ou un adjectif)" },
      { eg: "chaghghāl", ar: "شغّال", gloss: "qui fonctionne" },
      { eg: "fi-l-ūḍa", ar: "في الأوضة", gloss: "dans la chambre" }
    ],
    alternatives: [],
    traps: [
      { eg: "māchi", ar: "ماشي", why: "C'est un faux ami : en algérien, māchi veut dire « ne pas », mais en Égypte māchi veut dire « d'accord » ou « qui marche à pied »." },
      { eg: "khaddām", ar: "خدّام", why: "En algérien, khaddām veut dire « qui fonctionne » ; en Égypte, khaddām veut dire « domestique », donc on dit chaghghāl." }
    ],
    rule: "Chaghghāl est un participe (racine ch-gh-l, « travail ») et non un verbe conjugué : on le nie donc avec mich, et non avec ma…ch. Retenez la règle : mich devant un nom, un adjectif ou un participe, ma…ch autour d'un verbe conjugué. Le sujet il-wāy-fāy se place en tête de phrase.",
    tip: "La même phrase marche pour tout : « it-takyīf mich chaghghāl » (la clim), « id-duch mich chaghghāl » (la douche)."
  },
  {
    id: "e2-22",
    level: 2,
    theme: "Directions",
    fr: "Le musée est loin d'ici ?",
    answer: [
      { eg: "il-matḥaf", ar: "المتحف", gloss: "le musée" },
      { eg: "biʿīd", ar: "بعيد", gloss: "loin" },
      { eg: "min", ar: "من", gloss: "de" },
      { eg: "hina", ar: "هنا", gloss: "ici" }
    ],
    alternatives: [],
    traps: [
      { eg: "hna", ar: "هنا", why: "Hna est la prononciation algérienne ; en égyptien, on garde la voyelle : hina." },
      { eg: "baʿīd", ar: "بعيد", why: "Baʿīd est la prononciation du fos7a ; au Caire, la première voyelle devient i : biʿīd." }
    ],
    rule: "Phrase nominale sans verbe : sujet il-matḥaf + attribut biʿīd, et la question ne se marque que par l'intonation. L'adjectif s'accorde avec le sujet : il-matḥaf biʿīd, mais il-maḥaṭṭa biʿīda. Son contraire est ʾurayyib (« tout près »), un diminutif de ʾarīb.",
    tip: "Si on vous répond « ʾurayyib », comptez quand même dix minutes : le « tout près » égyptien est généreux."
  },
  {
    id: "e2-23",
    level: 2,
    theme: "Directions",
    fr: "Va tout droit, puis tourne à gauche.",
    answer: [
      { eg: "imchi", ar: "امشي", gloss: "va, marche (à un homme)" },
      { eg: "ʿala ṭūl", ar: "على طول", gloss: "tout droit" },
      { eg: "baʿdēn", ar: "بعدين", gloss: "ensuite" },
      { eg: "ḥawwid", ar: "حوّد", gloss: "tourne (à un homme)" },
      { eg: "chimāl", ar: "شمال", gloss: "à gauche" }
    ],
    alternatives: [],
    traps: [
      { eg: "nīchān", ar: "نيشان", why: "Nīchān est l'algérien pour « tout droit » ; en Égypte, on dit ʿala ṭūl." },
      { eg: "yasār", ar: "يسار", why: "Yasār est le mot du fos7a ; à l'oral, un Égyptien dit chimāl pour « gauche »." }
    ],
    rule: "Deux impératifs masculins s'enchaînent avec baʿdēn (« ensuite »). Imchi vient de macha (« marcher ») et ḥawwid de ḥawwid (« bifurquer ») ; au féminin, on dit imchi et ḥawwidi. ʿAla ṭūl signifie « tout droit » mais aussi « tout de suite » selon le contexte.",
    tip: "Quand quelqu'un vous indique le chemin, guettez ces trois mots : ʿala ṭūl, yimīn, chimāl."
  },
  {
    id: "e2-24",
    level: 2,
    theme: "Visites",
    fr: "Le billet pour la Grande Pyramide, c'est combien ?",
    answer: [
      { eg: "tazkarat", ar: "تذكرة", gloss: "billet de (forme d'annexion)" },
      { eg: "il-haram", ar: "الهرم", gloss: "la pyramide" },
      { eg: "il-akbar", ar: "الأكبر", gloss: "la plus grande" },
      { eg: "bi-kām", ar: "بكام", gloss: "à combien" }
    ],
    alternatives: [["bi-kām", "tazkarat", "il-haram", "il-akbar"]],
    traps: [
      { eg: "tazkara", ar: "تذكرة", why: "Tazkara est la forme isolée ; quand le billet est « billet de quelque chose », il faut la forme d'annexion tazkarat, comme en fos7a." },
      { eg: "bechḥāl", ar: "بشحال", why: "Bechḥāl est l'algérien pour « combien » ; en Égypte, on dit bi-kām." }
    ],
    rule: "C'est une annexion (iḍāfa) comme en fos7a : le premier nom perd son article et le -a final devient -at, donc tazkarat il-haram (« le billet de la pyramide »). L'adjectif il-akbar s'accorde avec il-haram et porte l'article. Bi-kām se place au début ou à la fin.",
    tip: "Les Égyptiens appellent la pyramide de Khéops simplement « il-haram il-akbar »."
  },
  {
    id: "e2-25",
    level: 2,
    theme: "Visites",
    fr: "On peut entrer à l'intérieur de la pyramide ?",
    answer: [
      { eg: "mumkin", ar: "ممكن", gloss: "possible, est-ce qu'on peut" },
      { eg: "nidkhul", ar: "ندخل", gloss: "que nous entrions" },
      { eg: "guwwa", ar: "جوّه", gloss: "dedans, à l'intérieur de" },
      { eg: "il-haram", ar: "الهرم", gloss: "la pyramide" }
    ],
    alternatives: [],
    traps: [
      { eg: "ndakhlu", ar: "ندخلو", why: "Ndakhlu est la forme algérienne de « nous entrons » (n-…-u) ; en égyptien, « nous » se marque seulement par ni-, donc nidkhul." },
      { eg: "l-dākhel", ar: "للداخل", why: "L-dākhel est la tournure algérienne pour « à l'intérieur » ; au Caire, on dit guwwa." }
    ],
    rule: "Après mumkin, le verbe se met à l'inaccompli sans bi- : mumkin nidkhul ? Le préfixe ni- marque « nous » en égyptien, alors qu'en algérien n- marque « je » et n-…-u marque « nous ». Guwwa (« dedans ») se place directement devant le nom, sans préposition.",
    tip: "« Guwwa » et son contraire « barra » (« dehors ») servent aussi au restaurant pour choisir sa table."
  },
  {
    id: "e2-26",
    level: 2,
    theme: "Santé et imprévus",
    fr: "S'il te plaît, où est la pharmacie la plus proche ?",
    answer: [
      { eg: "law samaḥt", ar: "لو سمحت", gloss: "s'il te plaît (à un homme)" },
      { eg: "fēn", ar: "فين", gloss: "où" },
      { eg: "aʾrab", ar: "أقرب", gloss: "la plus proche" },
      { eg: "agzakhāna", ar: "أجزخانة", gloss: "pharmacie" }
    ],
    alternatives: [["fēn", "aʾrab", "agzakhāna", "law samaḥt"]],
    traps: [
      { eg: "aqrab", ar: "أقرب", why: "Aqrab est la prononciation maghrébine ou du fos7a ; au Caire, le ق devient un coup de glotte : aʾrab." },
      { eg: "win", ar: "وين", why: "Win est la forme algérienne de « où » ; au Caire, on dit fēn." }
    ],
    rule: "Le superlatif se forme comme en fos7a avec le schème afʿal placé avant le nom indéfini : aʾrab agzakhāna (« la plus proche pharmacie »). Aʾrab vient de la racine q-r-b avec le ق prononcé comme un coup de glotte. Agzakhāna est un mot d'origine turque ; on voit aussi « صيدلية » sur les enseignes.",
    tip: "Les pharmacies égyptiennes ont souvent un service de livraison et ouvrent très tard."
  },
  {
    id: "e2-27",
    level: 2,
    theme: "Santé et imprévus",
    fr: "J'ai mal au ventre depuis hier.",
    answer: [
      { eg: "baṭni", ar: "بطني", gloss: "mon ventre" },
      { eg: "wagʿāni", ar: "واجعاني", gloss: "me fait mal" },
      { eg: "min", ar: "من", gloss: "depuis" },
      { eg: "imbāriḥ", ar: "امبارح", gloss: "hier" }
    ],
    alternatives: [],
    traps: [
      { eg: "kerchi", ar: "كرشي", why: "Kerchi est l'algérien pour « mon ventre » ; en Égypte, kerch désigne plutôt une grosse panse, et on dit baṭni chez le médecin." },
      { eg: "il-bāraḥ", ar: "البارح", why: "Il-bāraḥ est la forme algérienne de « hier » ; au Caire, on dit imbāriḥ." }
    ],
    rule: "L'égyptien dit « mon ventre me fait mal » : sujet baṭni + wagʿāni (« qui me fait mal »), formé sur la racine w-g-ʿ (« douleur », fos7a w-j-ʿ) avec le suffixe -ni (« me »). C'est une phrase nominale sans verbe conjugué, et wagʿāni s'emploie tel quel pour toutes les parties du corps. Min suivi d'un moment veut dire « depuis ».",
    tip: "La même formule sert pour la tête : « rāsi wagʿāni » (j'ai mal à la tête)."
  },
  {
    id: "e2-28",
    level: 2,
    theme: "Rencontres",
    fr: "Je suis d'origine algérienne, mais j'habite en France.",
    answer: [
      { eg: "aṣli", ar: "أصلي", gloss: "mon origine" },
      { eg: "gazāʾiri", ar: "جزايري", gloss: "algérien" },
      { eg: "bass", ar: "بس", gloss: "mais" },
      { eg: "ana", ar: "أنا", gloss: "je, moi" },
      { eg: "sākin", ar: "ساكن", gloss: "habitant (participe masculin)" },
      { eg: "fi faransa", ar: "في فرنسا", gloss: "en France" }
    ],
    alternatives: [],
    traps: [
      { eg: "nskun", ar: "نسكن", why: "Nskun est la forme algérienne de « j'habite » ; en égyptien, on emploie le participe sākin (ou baskun, avec a- pour « je »)." },
      { eg: "jazāʾiri", ar: "جزائري", why: "Jazāʾiri est la prononciation du fos7a ou de l'Algérie ; au Caire, on dit gazāʾiri." }
    ],
    rule: "Aṣli gazāʾiri est une phrase nominale (« mon origine [est] algérienne »). Bass est le « mais » égyptien courant (il veut aussi dire « seulement » et « assez »). Pour un état durable, l'égyptien préfère le participe sākin, accordé avec le locuteur (sākin, sakna, saknīn), plutôt que le verbe conjugué.",
    tip: "Les Égyptiens adorent les Algériens qui parlent égyptien : attendez-vous à parler foot et films."
  },

  // ============================ NIVEAU 3 ============================
  {
    id: "e2-29",
    level: 3,
    theme: "Souk et prix",
    fr: "Si tu me fais un bon prix, j'en prends deux.",
    answer: [
      { eg: "law", ar: "لو", gloss: "si" },
      { eg: "ʿamaltili", ar: "عملتلي", gloss: "tu m'as fait (tu me fais)" },
      { eg: "siʿr", ar: "سعر", gloss: "prix" },
      { eg: "kwayyis", ar: "كويس", gloss: "bon" },
      { eg: "ḥākhud", ar: "حاخد", gloss: "je prendrai" },
      { eg: "itnēn", ar: "اتنين", gloss: "deux" }
    ],
    alternatives: [["ḥākhud", "itnēn", "law", "ʿamaltili", "siʿr", "kwayyis"]],
    traps: [
      { eg: "zūj", ar: "زوج", why: "Zūj est l'algérien pour « deux » ; en Égypte, on dit itnēn." },
      { eg: "mlīḥ", ar: "مليح", why: "Mlīḥ est le mot algérien pour « bon » ; en égyptien, on dit kwayyis." },
      { eg: "nchrī", ar: "نشري", why: "Nchrī est la forme algérienne de « j'achète » (n- pour « je ») ; en égyptien, n- signifierait « nous »." }
    ],
    rule: "Après law (« si »), l'égyptien met le verbe à l'accompli même pour une condition future : law ʿamaltili (« si tu me fais »). Le suffixe -li (« pour moi ») se colle au verbe : ʿamalt + li. La conséquence est au futur avec ḥa- : ḥa + ākhud donne ḥākhud (« je prendrai »). Les deux propositions peuvent s'inverser.",
    tip: "Proposer d'acheter deux pièces est l'argument le plus efficace pour faire baisser le prix au Khan el-Khalili."
  },
  {
    id: "e2-30",
    level: 3,
    theme: "Restaurant et café",
    fr: "La nourriture était très bonne, merci au cuisinier (que tes mains soient préservées).",
    answer: [
      { eg: "il-akl", ar: "الأكل", gloss: "la nourriture" },
      { eg: "kān", ar: "كان", gloss: "était (masculin)" },
      { eg: "ḥilw", ar: "حلو", gloss: "bon, délicieux" },
      { eg: "ʾawi", ar: "قوي", gloss: "très" },
      { eg: "tislam", ar: "تسلم", gloss: "que soient préservées" },
      { eg: "īdak", ar: "إيدك", gloss: "tes mains (à un homme)" }
    ],
    alternatives: [],
    traps: [
      { eg: "kānit", ar: "كانت", why: "Kānit est la forme féminine ; il-akl est masculin, donc il faut kān." },
      { eg: "bnīn", ar: "بنين", why: "Bnīn est l'algérien pour « délicieux » ; en Égypte, un plat bon est ḥilw ou gamīl." },
      { eg: "yaʿṭīk", ar: "يعطيك", why: "Yaʿṭīk (de yaʿṭīk iṣ-ṣaḥḥa) est une formule maghrébine ; la formule égyptienne pour un cuisinier est tislam īdak." }
    ],
    rule: "Au passé, la phrase nominale prend le verbe kān (« était »), qui s'accorde avec le sujet : il-akl kān, il-akla kānit. Ḥilw veut dire « doux, beau, bon » et s'emploie pour tout ce qui plaît. Tislam īdak est un souhait au subjonctif : « que tes mains soient préservées » ; on dit tislam īdik à une femme.",
    tip: "Tislam īdak fait toujours sourire : c'est le plus beau compliment à faire à un cuisinier."
  },
  {
    id: "e2-31",
    level: 3,
    theme: "Transport",
    fr: "Demain, je vais à l'aéroport à six heures du matin.",
    answer: [
      { eg: "ana", ar: "أنا", gloss: "je, moi" },
      { eg: "ḥarūḥ", ar: "حروح", gloss: "j'irai" },
      { eg: "il-maṭār", ar: "المطار", gloss: "l'aéroport" },
      { eg: "bukra", ar: "بكرة", gloss: "demain" },
      { eg: "is-sāʿa sitta", ar: "الساعة ستة", gloss: "à six heures" },
      { eg: "iṣ-ṣubḥ", ar: "الصبح", gloss: "le matin" }
    ],
    alternatives: [["bukra", "ana", "ḥarūḥ", "il-maṭār", "is-sāʿa sitta", "iṣ-ṣubḥ"]],
    traps: [
      { eg: "ghudwa", ar: "غدوة", why: "Ghudwa est l'algérien pour « demain » ; au Caire, on dit bukra." },
      { eg: "nrūḥ", ar: "نروح", why: "En algérien, nrūḥ veut dire « je vais », mais en égyptien n- marque « nous » ; « j'irai » se dit ḥarūḥ." },
      { eg: "ṣbāḥ", ar: "صباح", why: "Ṣbāḥ est la forme algérienne pour « le matin » ; en égyptien, on dit iṣ-ṣubḥ." }
    ],
    rule: "Le futur égyptien se forme avec ḥa- devant l'inaccompli : ḥa + arūḥ donne ḥarūḥ (« j'irai »), le a- marquant « je ». Le verbe rāḥ se construit sans préposition devant le lieu. L'heure se dit is-sāʿa + nombre (is-sāʿa sitta), suivie de iṣ-ṣubḥ ou bil-lēl pour préciser.",
    tip: "Dites-le la veille à la réception pour réserver le taxi : ils ajouteront souvent un petit-déjeuner à emporter."
  },
  {
    id: "e2-32",
    level: 3,
    theme: "Transport",
    fr: "Chauffeur, on va au Khan el-Khalili, la course c'est combien ?",
    answer: [
      { eg: "ya usṭa", ar: "يا أسطى", gloss: "chauffeur ! (appel)" },
      { eg: "iḥna", ar: "إحنا", gloss: "nous" },
      { eg: "rayḥīn", ar: "رايحين", gloss: "allant (participe pluriel)" },
      { eg: "khān il-khalīli", ar: "خان الخليلي", gloss: "Khan el-Khalili" },
      { eg: "il-mechwār", ar: "المشوار", gloss: "la course, le trajet" },
      { eg: "bi-kām", ar: "بكام", gloss: "à combien" }
    ],
    alternatives: [],
    traps: [
      { eg: "naḥnu", ar: "نحن", why: "Naḥnu est le pronom du fos7a ; un Égyptien dit iḥna." },
      { eg: "il-kūrsa", ar: "الكورسة", why: "Il-kūrsa est l'emprunt algérien au français « la course » ; un chauffeur égyptien parle d'il-mechwār." },
      { eg: "bechḥāl", ar: "بشحال", why: "Bechḥāl est l'algérien pour « combien » ; en Égypte, on dit bi-kām." }
    ],
    rule: "Pour un déplacement en cours ou imminent, l'égyptien emploie le participe rāyiḥ (« allant »), au pluriel rayḥīn, plutôt que le verbe conjugué. Ya usṭa (« maître, patron ») est l'appel normal d'un chauffeur ou d'un artisan. Il-mechwār bi-kām ? est une seconde phrase nominale, avec bi-kām à la fin.",
    tip: "Avec un taxi sans compteur, faites toujours dire le prix du mechwār avant de monter."
  },
  {
    id: "e2-33",
    level: 3,
    theme: "Hôtel",
    fr: "Nous voudrions une chambre double pour deux nuits, avec le petit-déjeuner.",
    answer: [
      { eg: "ʿayzīn", ar: "عايزين", gloss: "nous voulons" },
      { eg: "ūḍa", ar: "أوضة", gloss: "chambre" },
      { eg: "dabl", ar: "دبل", gloss: "double" },
      { eg: "li-mudda", ar: "لمدة", gloss: "pour une durée de" },
      { eg: "lēltēn", ar: "ليلتين", gloss: "deux nuits" },
      { eg: "bi-l-fiṭār", ar: "بالفطار", gloss: "avec le petit-déjeuner" }
    ],
    alternatives: [],
    traps: [
      { eg: "lēltayn", ar: "ليلتين", why: "Lēltayn garde la terminaison du duel du fos7a (-ayn) ; en égyptien, elle se contracte en -ēn : lēltēn." },
      { eg: "zūj lyāli", ar: "زوج ليالي", why: "Zūj lyāli est la tournure algérienne ; l'égyptien emploie le duel lēltēn." },
      { eg: "il-fṭūr", ar: "الفطور", why: "Il-fṭūr est le mot algérien pour le petit-déjeuner ; à l'hôtel égyptien, on dit il-fiṭār." }
    ],
    rule: "Le participe ʿāyiz prend le pluriel ʿayzīn parce qu'on parle à deux. Pour « deux » choses, l'égyptien garde le duel en -ēn (lēla donne lēltēn) au lieu de dire itnēn + pluriel. Li-mudda (« pour une durée de ») introduit la durée, et bi- (« avec ») se fond dans l'article : bi-l-fiṭār.",
    tip: "Le duel en -ēn revient partout : yomēn (deux jours), tazkartēn (deux billets), chāyēn (deux thés)."
  },
  {
    id: "e2-34",
    level: 3,
    theme: "Hôtel",
    fr: "La clim de ma chambre ne marche pas, vous pouvez envoyer quelqu'un ?",
    answer: [
      { eg: "it-takyīf", ar: "التكييف", gloss: "la climatisation" },
      { eg: "fi ūḍti", ar: "في أوضتي", gloss: "dans ma chambre" },
      { eg: "mich", ar: "مش", gloss: "ne… pas (devant un participe)" },
      { eg: "chaghghāl", ar: "شغّال", gloss: "qui fonctionne" },
      { eg: "mumkin", ar: "ممكن", gloss: "est-ce que vous pouvez" },
      { eg: "tibʿat", ar: "تبعت", gloss: "que tu envoies" },
      { eg: "ḥadd", ar: "حد", gloss: "quelqu'un" }
    ],
    alternatives: [],
    traps: [
      { eg: "il-klimatizūr", ar: "الكليماتيزور", why: "Il-klimatizūr est l'emprunt algérien au français ; en Égypte, la climatisation se dit it-takyīf." },
      { eg: "tabʿath", ar: "تبعث", why: "Tabʿath garde le ث du fos7a ; en égyptien, ce son devient t : tibʿat." },
      { eg: "khaddām", ar: "خدّام", why: "En Égypte, khaddām veut dire « domestique » et non « qui fonctionne » ; on dit chaghghāl." }
    ],
    rule: "La première partie est nominale : sujet it-takyīf + négation mich + participe chaghghāl, car mich nie les participes. Ūḍa devient ūḍit- devant un suffixe, d'où ūḍti (« ma chambre »). Après mumkin, le verbe est à l'inaccompli sans bi- avec le préfixe ti- pour « tu » : tibʿat. Ḥadd (« quelqu'un ») donne aussi maḥaddich (« personne »).",
    tip: "En été, cette phrase est la plus utile de l'hôtel : appelez la réception plutôt que de descendre."
  },
  {
    id: "e2-35",
    level: 3,
    theme: "Directions",
    fr: "Excusez-moi, comment je vais à la place Tahrir ? C'est tout près ?",
    answer: [
      { eg: "law samaḥt", ar: "لو سمحت", gloss: "excusez-moi (à un homme)" },
      { eg: "arūḥ", ar: "أروح", gloss: "je vais" },
      { eg: "midān it-taḥrīr", ar: "ميدان التحرير", gloss: "la place Tahrir" },
      { eg: "izzāy", ar: "إزاي", gloss: "comment" },
      { eg: "huwwa", ar: "هو", gloss: "il, c'est" },
      { eg: "ʾurayyib", ar: "قريّب", gloss: "tout près" }
    ],
    alternatives: [["law samaḥt", "izzāy", "arūḥ", "midān it-taḥrīr", "huwwa", "ʾurayyib"]],
    traps: [
      { eg: "kifāch", ar: "كيفاش", why: "Kifāch est l'algérien pour « comment » ; au Caire, on dit izzāy." },
      { eg: "nrūḥ", ar: "نروح", why: "En algérien, nrūḥ veut dire « je vais », mais en égyptien n- marque « nous » ; « je vais » se dit arūḥ." },
      { eg: "qrīb", ar: "قريب", why: "Qrīb est la prononciation algérienne ; en égyptien, on dit ʾarīb, ou le diminutif ʾurayyib pour « tout près »." }
    ],
    rule: "Le mot interrogatif izzāy peut rester à la fin (arūḥ midān it-taḥrīr izzāy ?) ou passer en tête, les deux sont naturels. Arūḥ est l'inaccompli sans bi-, car on demande un moyen et non une habitude. Huwwa reprend midān comme sujet de la seconde question. ʾUrayyib est le diminutif de ʾarīb (racine q-r-b).",
    tip: "Remplacez simplement le lieu : « arūḥ il-matḥaf il-maṣri izzāy ? » fonctionne pour tout le Caire."
  },
  {
    id: "e2-36",
    level: 3,
    theme: "Visites",
    fr: "S'il te plaît, demain le musée ouvrira à quelle heure ?",
    answer: [
      { eg: "law samaḥt", ar: "لو سمحت", gloss: "s'il te plaît (à un homme)" },
      { eg: "il-matḥaf", ar: "المتحف", gloss: "le musée" },
      { eg: "ḥayiftaḥ", ar: "حيفتح", gloss: "ouvrira (il)" },
      { eg: "is-sāʿa", ar: "الساعة", gloss: "l'heure" },
      { eg: "kām", ar: "كام", gloss: "combien, quelle" },
      { eg: "bukra", ar: "بكرة", gloss: "demain" }
    ],
    alternatives: [["il-matḥaf", "ḥayiftaḥ", "is-sāʿa", "kām", "bukra", "law samaḥt"]],
    traps: [
      { eg: "yḥell", ar: "يحل", why: "Yḥell est le verbe algérien pour « ouvrir » ; en égyptien, on dit fataḥ, yiftaḥ." },
      { eg: "ghudwa", ar: "غدوة", why: "Ghudwa est l'algérien pour « demain » ; au Caire, on dit bukra." }
    ],
    rule: "Le futur se forme avec ḥa- + l'inaccompli de la 3e personne : ḥa + yiftaḥ donne ḥayiftaḥ (« il ouvrira »). « À quelle heure ? » se dit is-sāʿa kām ?, avec kām placé après le nom, à la place de la réponse. Le verbe fataḥ, yiftaḥ vient de la même racine f-t-ḥ qu'en fos7a.",
    tip: "La réponse suit le même moule : « is-sāʿa tisʿa » (à neuf heures)."
  },
  {
    id: "e2-37",
    level: 3,
    theme: "Visites",
    fr: "Je veux un guide qui parle français pour visiter les temples.",
    answer: [
      { eg: "ʿāyiz", ar: "عايز", gloss: "je veux (un homme parle)" },
      { eg: "murchid", ar: "مرشد", gloss: "guide" },
      { eg: "biyitkallim", ar: "بيتكلم", gloss: "qui parle" },
      { eg: "faransāwi", ar: "فرنساوي", gloss: "français" },
      { eg: "ʿachān", ar: "عشان", gloss: "pour, afin de" },
      { eg: "azūr", ar: "أزور", gloss: "que je visite" },
      { eg: "il-maʿābid", ar: "المعابد", gloss: "les temples" }
    ],
    alternatives: [],
    traps: [
      { eg: "bāch", ar: "باش", why: "Bāch est l'algérien pour « pour, afin de » ; en Égypte, on dit ʿachān." },
      { eg: "yahdar", ar: "يهدر", why: "Yahdar est l'algérien pour « il parle » ; en égyptien, on dit yitkallim, et au présent biyitkallim." },
      { eg: "nzūr", ar: "نزور", why: "En algérien, nzūr veut dire « je visite », mais en égyptien n- marque « nous » ; « que je visite » se dit azūr." }
    ],
    rule: "Biyitkallim est le présent habituel : bi- + yitkallim (« il parle »). Il qualifie directement murchid, car l'égyptien n'a pas besoin de relatif après un nom indéfini. ʿAchān (« pour que ») est suivi de l'inaccompli sans bi- : ʿachān azūr, avec a- pour « je ». Faransāwi prend le suffixe égyptien -āwi.",
    tip: "À Louxor, les guides francophones existent : demandez-les la veille à l'hôtel."
  },
  {
    id: "e2-38",
    level: 3,
    theme: "Santé et imprévus",
    fr: "J'ai perdu mon passeport, où est le commissariat ?",
    answer: [
      { eg: "ḍayyaʿt", ar: "ضيّعت", gloss: "j'ai perdu" },
      { eg: "il-basbōr", ar: "الباسبور", gloss: "le passeport" },
      { eg: "bitāʿi", ar: "بتاعي", gloss: "le mien, mon" },
      { eg: "fēn", ar: "فين", gloss: "où" },
      { eg: "ʾism", ar: "قسم", gloss: "le poste de (annexion)" },
      { eg: "ech-churṭa", ar: "الشرطة", gloss: "la police" }
    ],
    alternatives: [],
    traps: [
      { eg: "ntāʿi", ar: "نتاعي", why: "Ntāʿi est le possessif algérien ; en égyptien, on dit bitāʿi." },
      { eg: "tlaft", ar: "تلفت", why: "Tlaft est l'algérien pour « j'ai perdu » ; en Égypte, talaf veut dire « abîmer », donc on dit ḍayyaʿt." },
      { eg: "il-kumīsāriya", ar: "الكوميسارية", why: "Il-kumīsāriya est l'emprunt algérien au français ; en Égypte, le commissariat se dit ʾism ech-churṭa ou simplement il-ʾism." }
    ],
    rule: "Ḍayyaʿt est l'accompli à la 1re personne (terminaison -t) du verbe ḍayyaʿ (« perdre »). La possession se dit avec bitāʿ placé après le nom défini : il-basbōr bitāʿi (« le passeport à moi »), comme ntāʿ en algérien. ʾIsm ech-churṭa est une annexion (« le poste de la police »), avec le ق prononcé comme un coup de glotte.",
    tip: "Gardez une photo de votre passeport dans votre téléphone : le ʾism et le consulat la demanderont."
  },
  {
    id: "e2-39",
    level: 3,
    theme: "Rencontres",
    fr: "Je ne parle pas bien égyptien, mais je comprends un peu.",
    answer: [
      { eg: "ana", ar: "أنا", gloss: "je, moi" },
      { eg: "ma-batkallimch", ar: "مبتكلمش", gloss: "je ne parle pas" },
      { eg: "maṣri", ar: "مصري", gloss: "égyptien" },
      { eg: "kwayyis", ar: "كويس", gloss: "bien" },
      { eg: "bass", ar: "بس", gloss: "mais" },
      { eg: "bafham", ar: "بفهم", gloss: "je comprends" },
      { eg: "chwayya", ar: "شوية", gloss: "un peu" }
    ],
    alternatives: [],
    traps: [
      { eg: "nfham", ar: "نفهم", why: "En algérien, nfham veut dire « je comprends », mais en égyptien n- marque « nous » ; « je comprends » se dit bafham (bi- + a-)." },
      { eg: "nahdar", ar: "نهدر", why: "Nahdar est l'algérien pour « je parle » ; en égyptien, le verbe est itkallim." },
      { eg: "mlīḥ", ar: "مليح", why: "Mlīḥ est l'algérien pour « bien » ; en Égypte, on dit kwayyis." }
    ],
    rule: "Le présent égyptien se forme avec bi- + a- pour « je », ce qui donne ba- : bafham, batkallim. La négation d'un verbe conjugué encadre le verbe avec ma-…-ch : ma-batkallimch. L'adverbe kwayyis (« bien ») se place après le complément, et bass (« mais ») relie les deux propositions.",
    tip: "Cette phrase fait ralentir votre interlocuteur instantanément : dites-la dès le début d'une conversation."
  },
  {
    id: "e2-40",
    level: 3,
    theme: "Politesse",
    fr: "Pardon, je suis en retard parce que je n'ai pas trouvé de taxi.",
    answer: [
      { eg: "ʾāsif", ar: "آسف", gloss: "désolé (un homme parle)" },
      { eg: "ana", ar: "أنا", gloss: "je, moi" },
      { eg: "itʾakhkhart", ar: "اتأخرت", gloss: "je me suis mis en retard" },
      { eg: "ʿachān", ar: "عشان", gloss: "parce que" },
      { eg: "ma-laʾētch", ar: "ملقيتش", gloss: "je n'ai pas trouvé" },
      { eg: "taksi", ar: "تاكسي", gloss: "taxi" }
    ],
    alternatives: [],
    traps: [
      { eg: "smaḥli", ar: "سمحلي", why: "Smaḥli est l'algérien pour « pardon » ; en Égypte, on dit ʾāsif ou law samaḥt selon le contexte." },
      { eg: "ʿla khāṭer", ar: "على خاطر", why: "ʿLa khāṭer est le « parce que » algérien ; en égyptien, il se dit ʿachān (ou ʿalachān)." },
      { eg: "ma-lqītch", ar: "ملقيتش", why: "Ma-lqītch est la forme algérienne avec le ق prononcé q ; au Caire, le ق devient un coup de glotte : ma-laʾētch." }
    ],
    rule: "ʾĀsif est un participe accordé avec le locuteur (ʾāsif pour un homme, ʾasfa pour une femme). Itʾakhkhart est l'accompli de itʾakhkhar (« se mettre en retard ») avec la terminaison -t de la 1re personne. Ma-laʾētch est la négation ma-…-ch autour de l'accompli laʾēt (« j'ai trouvé », racine l-q-y). ʿAchān sert à la fois de « pour » et de « parce que ».",
    tip: "Au Caire, le retard est souvent excusé d'un « maʿlēch » : répondez-le aussi quand on vous fait attendre."
  }
];
