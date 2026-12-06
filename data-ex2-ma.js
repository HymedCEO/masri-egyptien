// Exercice 2 : « Construire une phrase en égyptien » — version pour locuteur marocain (darija).
// Mêmes phrases et réponses que data-ex2.js ; pièges, règles et astuces comparent avec le marocain.
window.EX2_MA = [
  {
    "id": "m2-01",
    "level": 1,
    "theme": "Politesse",
    "fr": "Merci beaucoup.",
    "answer": [
      {
        "eg": "chukran",
        "ar": "شكرا",
        "gloss": "merci"
      },
      {
        "eg": "gazīlan",
        "ar": "جزيلا",
        "gloss": "abondamment (beaucoup)"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "bezzaf",
        "ar": "بزاف",
        "why": "Bezzaf est le « beaucoup » marocain ; un Égyptien ne l'emploie jamais et ne le comprend pas toujours."
      },
      {
        "eg": "jazīlan",
        "ar": "جزيلا",
        "why": "C'est la prononciation du fos7a, celle que vous entendez au Maroc dans « chukran jazīlan » ; au Caire, le ج se prononce toujours g dur, donc gazīlan."
      }
    ],
    "rule": "La formule est figée : chukran (« merci », racine ch-k-r, « remercier ») suivi de l'adverbe gazīlan, qui vient du fos7a jazīlan (« abondamment »). L'adverbe se place toujours après chukran. En égyptien, le ج du fos7a devient g partout : gazīlan, gamīl, gamʿa.",
    "tip": "Là où vous dites « j » au Maroc (jmīl, jāmaʿ), dites « g » au Caire : gamīl, gāmiʿ."
  },
  {
    "id": "m2-02",
    "level": 1,
    "theme": "Restaurant et café",
    "fr": "Je veux un café, s'il te plaît.",
    "answer": [
      {
        "eg": "ʿāyiz",
        "ar": "عايز",
        "gloss": "je veux (un homme parle)"
      },
      {
        "eg": "ʾahwa",
        "ar": "قهوة",
        "gloss": "café"
      },
      {
        "eg": "min faḍlak",
        "ar": "من فضلك",
        "gloss": "s'il te plaît (à un homme)"
      }
    ],
    "alternatives": [
      [
        "min faḍlak",
        "ʿāyiz",
        "ʾahwa"
      ]
    ],
    "traps": [
      {
        "eg": "bghit",
        "ar": "بغيت",
        "why": "Bghit est le « je veux » marocain ; au Caire, ce verbe n'existe pas dans ce sens et on dit ʿāyiz."
      },
      {
        "eg": "qahwa",
        "ar": "قهوة",
        "why": "C'est la prononciation marocaine avec le ق bien prononcé ; au Caire, le ق devient un coup de glotte, donc on dit ʾahwa."
      }
    ],
    "rule": "« Vouloir » se dit avec le participe ʿāyiz (racine ʿ-w-z, « avoir besoin »), qui s'accorde avec celui qui parle : ʿāyiz pour un homme, ʿayza pour une femme, ʿayzīn pour un groupe. Contrairement à bghit, ce participe ne se conjugue pas comme un verbe et le pronom ana est facultatif. Le complément suit directement, sans article ni « un ». Min faḍlak se dit à un homme et min faḍlik à une femme ; il remplace le ʿafāk marocain.",
    "tip": "Remplacez mentalement bghit par ʿāyiz : « bghit qahwa » devient « ʿāyiz ʾahwa »."
  },
  {
    "id": "m2-03",
    "level": 1,
    "theme": "Souk et prix",
    "fr": "C'est combien ?",
    "answer": [
      {
        "eg": "da",
        "ar": "ده",
        "gloss": "ceci (masculin)"
      },
      {
        "eg": "bi-kām",
        "ar": "بكام",
        "gloss": "à combien"
      }
    ],
    "alternatives": [
      [
        "bi-kām",
        "da"
      ]
    ],
    "traps": [
      {
        "eg": "bchḥāl",
        "ar": "بشحال",
        "why": "Bchḥāl est le « combien » marocain ; au Caire, on demande un prix avec bi-kām."
      },
      {
        "eg": "hāda",
        "ar": "هادا",
        "why": "Hāda est le démonstratif marocain (et celui du fos7a, hādhā) ; au souk du Caire, on dit da pour un objet masculin et di pour un objet féminin."
      }
    ],
    "rule": "La question de prix associe la préposition bi- (« à, pour ») et kām (« combien »), donc bi-kām signifie littéralement « à combien ». Le démonstratif égyptien se place avant ou après : da bi-kām ? et bi-kām da ? sont tous deux corrects. Da s'emploie pour un objet masculin et di pour un objet féminin, là où le marocain dit hāda et hādi.",
    "tip": "« Bchḥāl hāda ? » devient « da bi-kām ? » : deux mots courts à la place de deux mots longs."
  },
  {
    "id": "m2-04",
    "level": 1,
    "theme": "Souk et prix",
    "fr": "C'est très cher !",
    "answer": [
      {
        "eg": "da",
        "ar": "ده",
        "gloss": "ceci (masculin)"
      },
      {
        "eg": "ghāli",
        "ar": "غالي",
        "gloss": "cher"
      },
      {
        "eg": "ʾawi",
        "ar": "قوي",
        "gloss": "très"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "bezzaf",
        "ar": "بزاف",
        "why": "Au Maroc, on dit ghāli bezzaf ; en Égypte, l'intensif « très » se dit ʾawi et se place après l'adjectif."
      },
      {
        "eg": "ghālya",
        "ar": "غالية",
        "why": "Ghālya est la forme féminine ; elle ne s'accorde pas avec da, qui est masculin (on dirait di ghālya pour un objet féminin)."
      }
    ],
    "rule": "La phrase nominale n'a pas de verbe « être » au présent : da (sujet) + ghāli (attribut) suffit. L'adjectif s'accorde avec le démonstratif : da ghāli, di ghālya. L'intensif ʾawi (du fos7a qawiyy, « fort », avec le ق devenu coup de glotte) se place toujours après l'adjectif, à la place exacte où le marocain met bezzaf.",
    "tip": "Gardez le réflexe marocain de l'ordre des mots et changez seulement bezzaf en ʾawi : ghāli ʾawi."
  },
  {
    "id": "m2-05",
    "level": 1,
    "theme": "Transport",
    "fr": "Arrête-toi ici, s'il te plaît.",
    "answer": [
      {
        "eg": "ʾuf",
        "ar": "اقف",
        "gloss": "arrête-toi (à un homme)"
      },
      {
        "eg": "hina",
        "ar": "هنا",
        "gloss": "ici"
      },
      {
        "eg": "law samaḥt",
        "ar": "لو سمحت",
        "gloss": "s'il te plaît (à un homme)"
      }
    ],
    "alternatives": [
      [
        "law samaḥt",
        "ʾuf",
        "hina"
      ]
    ],
    "traps": [
      {
        "eg": "wqef",
        "ar": "وقف",
        "why": "Wqef est l'impératif marocain, avec le ق prononcé et sans voyelle au début ; le chauffeur cairote attend ʾuf, où le ق devient coup de glotte."
      },
      {
        "eg": "hna",
        "ar": "هنا",
        "why": "Hna est la prononciation marocaine ; en égyptien, on garde la voyelle : hina."
      }
    ],
    "rule": "ʾUf est l'impératif masculin de waʾaf (fos7a waqafa, racine w-q-f) : c'est la même racine que le wqef marocain, mais le w tombe et le ق devient coup de glotte. On dit ʾufi à une femme. L'adverbe de lieu hina suit directement le verbe. Law samaḥt (« si tu permets ») est la formule de politesse la plus courante au Caire, l'équivalent de ʿafāk, et peut ouvrir ou fermer la phrase.",
    "tip": "Pensez « wqef hna » et dites « ʾuf hina » : même racine, mais l'égyptien avale le w et le ق."
  },
  {
    "id": "m2-06",
    "level": 1,
    "theme": "Transport",
    "fr": "Tourne à droite ici.",
    "answer": [
      {
        "eg": "ḥawwid",
        "ar": "حوّد",
        "gloss": "tourne (à un homme)"
      },
      {
        "eg": "yimīn",
        "ar": "يمين",
        "gloss": "à droite"
      },
      {
        "eg": "hina",
        "ar": "هنا",
        "gloss": "ici"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "limen",
        "ar": "ليمن",
        "why": "Limen est la forme marocaine (ʿla limen), avec l'article collé au mot ; en Égypte, on dit yimīn, sans article ni préposition."
      },
      {
        "eg": "yamīn",
        "ar": "يمين",
        "why": "Yamīn est la prononciation du fos7a ; au Caire, la première voyelle devient i : yimīn."
      }
    ],
    "rule": "Ḥawwid est l'impératif masculin du verbe ḥawwid (« bifurquer »), très employé avec les chauffeurs ; on dit ḥawwidi à une femme. La direction suit le verbe sans préposition : ḥawwid yimīn, ḥawwid chimāl, là où le marocain dit dūr ʿla limen. Attention : en égyptien, chimāl veut dire « gauche » (et non « nord » comme en fos7a).",
    "tip": "Oubliez ʿla limen et ʿla līser : au Caire, c'est yimīn et chimāl, tout courts."
  },
  {
    "id": "m2-07",
    "level": 1,
    "theme": "Hôtel",
    "fr": "Il y a le wifi ici ?",
    "answer": [
      {
        "eg": "fī",
        "ar": "فيه",
        "gloss": "il y a"
      },
      {
        "eg": "wāy-fāy",
        "ar": "واي فاي",
        "gloss": "wifi"
      },
      {
        "eg": "hina",
        "ar": "هنا",
        "gloss": "ici"
      }
    ],
    "alternatives": [
      [
        "hina",
        "fī",
        "wāy-fāy"
      ]
    ],
    "traps": [
      {
        "eg": "kāyn",
        "ar": "كاين",
        "why": "Kāyn est le « il y a » marocain ; en Égypte, on dit fī, et la négation est mafīch (et non makāynch)."
      },
      {
        "eg": "hunā",
        "ar": "هنا",
        "why": "Hunā est la prononciation du fos7a ; un Égyptien dit hina."
      }
    ],
    "rule": "Fī (écrit فيه) signifie « il y a » et sert aussi pour la question, simplement avec l'intonation montante, sans le wach marocain. Sa négation est mafīch (« il n'y a pas »), qui fusionne ma-, fī et -ch, exactement comme makāynch fusionne ma-, kāyn et -ch. Le complément de lieu hina peut se placer au début ou à la fin.",
    "tip": "Les Égyptiens prononcent le wifi « wāy-fāy », à l'anglaise, et non « wifi » à la française comme au Maroc."
  },
  {
    "id": "m2-08",
    "level": 1,
    "theme": "Directions",
    "fr": "Où sont les toilettes ?",
    "answer": [
      {
        "eg": "fēn",
        "ar": "فين",
        "gloss": "où"
      },
      {
        "eg": "il-ḥammām",
        "ar": "الحمام",
        "gloss": "les toilettes"
      }
    ],
    "alternatives": [
      [
        "il-ḥammām",
        "fēn"
      ]
    ],
    "traps": [
      {
        "eg": "bīt l-mā",
        "ar": "بيت الما",
        "why": "Bīt l-mā est le mot marocain pour les toilettes ; au Caire, il ne veut rien dire de clair, et on dit il-ḥammām."
      },
      {
        "eg": "ayna",
        "ar": "أين",
        "why": "Ayna est le mot du fos7a ; il paraît très formel dans la rue égyptienne, où l'on dit fēn."
      }
    ],
    "rule": "Le mot interrogatif fēn, très proche du fīn marocain mais avec un ē long, peut se placer au début (fēn il-ḥammām ?) ou à la fin (il-ḥammām fēn ?), et l'égyptien aime beaucoup la seconde place. L'article il- correspond au al- du fos7a et au l- marocain. Ḥammām désigne à la fois la salle de bain et les toilettes, alors qu'au Maroc il évoque d'abord le bain public.",
    "tip": "Au Caire, le ḥammām n'est pas le bain maure : c'est simplement la salle de bain."
  },
  {
    "id": "m2-09",
    "level": 1,
    "theme": "Rencontres",
    "fr": "Comment tu t'appelles ? (à un homme)",
    "answer": [
      {
        "eg": "ismak",
        "ar": "اسمك",
        "gloss": "ton nom (à un homme)"
      },
      {
        "eg": "ēh",
        "ar": "إيه",
        "gloss": "quoi"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "chnū",
        "ar": "شنو",
        "why": "Chnū est le « quoi » marocain ; en Égypte, « quoi » se dit ēh et se place en fin de question."
      },
      {
        "eg": "smītek",
        "ar": "سميتك",
        "why": "Smītek est le « ton nom » marocain ; en égyptien, on dit ism + suffixe, donc ismak."
      }
    ],
    "rule": "L'égyptien laisse le mot interrogatif à la place de la réponse, c'est-à-dire à la fin : ismak ēh ? (« ton nom [est] quoi ? »), là où le marocain met chnū en tête. Le suffixe -ak marque « ton » pour un homme et -ik pour une femme (ismik ēh ?), sur le nom ism (fos7a ism). Pour vouvoyer une personne âgée, on dit ism ḥaḍritak ēh ?",
    "tip": "La réponse a la même forme : « ismi Hymed » remplace simplement ēh par votre nom."
  },
  {
    "id": "m2-10",
    "level": 1,
    "theme": "Rencontres",
    "fr": "Je viens de France.",
    "answer": [
      {
        "eg": "ana",
        "ar": "أنا",
        "gloss": "je, moi"
      },
      {
        "eg": "min",
        "ar": "من",
        "gloss": "de"
      },
      {
        "eg": "faransa",
        "ar": "فرنسا",
        "gloss": "France"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "fransa",
        "ar": "فرانسا",
        "why": "Fransa est la prononciation marocaine, sans voyelle après le f ; au Caire, on dit faransa."
      },
      {
        "eg": "jāy",
        "ar": "جاي",
        "why": "Jāy (« venant ») se prononce gāy au Caire, avec le g dur ; de toute façon, l'égyptien dit simplement ana min faransa, sans participe."
      }
    ],
    "rule": "C'est une phrase nominale : sujet ana + complément min faransa, sans verbe « être » au présent, comme en marocain. La différence tient surtout aux voyelles : l'égyptien garde les voyelles brèves que le marocain supprime (min et non mn, faransa et non fransa). L'adjectif de nationalité est faransāwi (« français »), formé avec le suffixe égyptien -āwi.",
    "tip": "Les Égyptiens répondront souvent « ahlan wa sahlan ! » : répondez « ahlan bīk »."
  },
  {
    "id": "m2-11",
    "level": 1,
    "theme": "Politesse",
    "fr": "Pas de problème.",
    "answer": [
      {
        "eg": "mafīch",
        "ar": "مفيش",
        "gloss": "il n'y a pas"
      },
      {
        "eg": "muchkila",
        "ar": "مشكلة",
        "gloss": "problème"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "makāynch",
        "ar": "ماكاينش",
        "why": "Makāynch est la négation marocaine de « il y a » ; en Égypte, on dit mafīch."
      },
      {
        "eg": "muchkil",
        "ar": "مشكل",
        "why": "Muchkil est la forme masculine qu'on emploie au Maroc ; en Égypte, le mot est féminin : muchkila."
      }
    ],
    "rule": "Mafīch est la négation de fī (« il y a ») : ma- + fī + -ch, sur le même modèle ma…ch que le marocain makāynch. Le nom suit sans article quand il est indéfini. Muchkila vient de la racine ch-k-l (« forme, complication »), comme en fos7a (muchkila), alors que le marocain dit volontiers muchkil.",
    "tip": "« Makāynch muchkil » devient « mafīch muchkila » : changez les deux mots, pas un seul."
  },
  {
    "id": "m2-12",
    "level": 1,
    "theme": "Santé et imprévus",
    "fr": "Je suis très fatigué.",
    "answer": [
      {
        "eg": "ana",
        "ar": "أنا",
        "gloss": "je, moi"
      },
      {
        "eg": "taʿbān",
        "ar": "تعبان",
        "gloss": "fatigué (masculin)"
      },
      {
        "eg": "ʾawi",
        "ar": "قوي",
        "gloss": "très"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "ʿayyān",
        "ar": "عيان",
        "why": "C'est un faux ami : au Maroc, ʿayyān veut dire « fatigué », mais en Égypte il veut dire « malade », ce qui inquiéterait votre interlocuteur."
      },
      {
        "eg": "bezzaf",
        "ar": "بزاف",
        "why": "Bezzaf est l'intensif marocain ; en Égypte, « très » se dit ʾawi, placé après l'adjectif."
      }
    ],
    "rule": "Phrase nominale sans verbe : ana + l'adjectif taʿbān (racine t-ʿ-b, « fatigue »), qui s'accorde avec le locuteur (taʿbān, taʿbāna, taʿbānīn). L'intensif ʾawi suit l'adjectif. Attention : en égyptien, taʿbān peut aussi vouloir dire « pas bien, souffrant », selon le ton.",
    "tip": "Gardez ʿayyān pour la pharmacie : au Caire, « ana ʿayyān » veut dire « je suis malade »."
  },
  {
    "id": "m2-13",
    "level": 1,
    "theme": "Restaurant et café",
    "fr": "L'addition, s'il vous plaît (au serveur).",
    "answer": [
      {
        "eg": "il-ḥisāb",
        "ar": "الحساب",
        "gloss": "l'addition, le compte"
      },
      {
        "eg": "law samaḥt",
        "ar": "لو سمحت",
        "gloss": "s'il vous plaît (à un homme)"
      }
    ],
    "alternatives": [
      [
        "law samaḥt",
        "il-ḥisāb"
      ]
    ],
    "traps": [
      {
        "eg": "ʿafāk",
        "ar": "عافاك",
        "why": "ʿAfāk est le « s'il te plaît » marocain ; un serveur égyptien ne le comprend pas, il attend law samaḥt ou min faḍlak."
      },
      {
        "eg": "min faḍlik",
        "ar": "من فضلك",
        "why": "Min faḍlik avec -ik s'adresse à une femme ; au serveur, on dit min faḍlak ou law samaḥt."
      }
    ],
    "rule": "Il suffit de nommer la chose demandée avec l'article : il-ḥisāb (racine ḥ-s-b, « compter »), là où le marocain dit l-ḥsāb sans voyelle après l'article. La formule de politesse peut précéder ou suivre. Law samaḥt s'adresse à un homme, law samaḥti à une femme, et law samaḥtu à un groupe.",
    "tip": "Chaque fois que ʿafāk vous vient, dites law samaḥt : c'est la même fonction."
  },
  {
    "id": "m2-14",
    "level": 1,
    "theme": "Visites",
    "fr": "Je peux prendre des photos ici ?",
    "answer": [
      {
        "eg": "mumkin",
        "ar": "ممكن",
        "gloss": "possible, est-ce que je peux"
      },
      {
        "eg": "aṣawwar",
        "ar": "أصوّر",
        "gloss": "que je photographie"
      },
      {
        "eg": "hina",
        "ar": "هنا",
        "gloss": "ici"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "nṣawwar",
        "ar": "نصوّر",
        "why": "Au Maroc, n- marque « je », mais en égyptien ni- veut dire « nous » ; pour « je », il faut le préfixe a- : aṣawwar."
      },
      {
        "eg": "nqder",
        "ar": "نقدر",
        "why": "Nqder est le « je peux » marocain ; au Caire, une permission se demande avec mumkin, sans verbe « pouvoir » conjugué."
      },
      {
        "eg": "wāch",
        "ar": "واش",
        "why": "Wāch est la particule de question marocaine ; l'égyptien n'en a pas besoin, l'intonation montante suffit."
      }
    ],
    "rule": "Mumkin (« possible ») introduit une demande polie et est suivi du verbe à l'inaccompli sans bi- : mumkin aṣawwar ? Le préfixe a- marque « je » (aṣawwar), ni- marque « nous » (niṣawwar), alors qu'en marocain n- marque « je » et n-…-u « nous ». Le verbe ṣawwar (« photographier ») vient de ṣūra, « image », comme le ṣowwer marocain.",
    "tip": "« Wāch nqder nṣawwar hna ? » se réduit au Caire à « mumkin aṣawwar hina ? »."
  },
  {
    "id": "m2-15",
    "level": 2,
    "theme": "Souk et prix",
    "fr": "C'est très cher, baisse un peu !",
    "answer": [
      {
        "eg": "da",
        "ar": "ده",
        "gloss": "ceci (masculin)"
      },
      {
        "eg": "ghāli",
        "ar": "غالي",
        "gloss": "cher"
      },
      {
        "eg": "ʾawi",
        "ar": "قوي",
        "gloss": "très"
      },
      {
        "eg": "ʾallil",
        "ar": "قلّل",
        "gloss": "baisse, réduis (à un homme)"
      },
      {
        "eg": "chwayya",
        "ar": "شوية",
        "gloss": "un peu"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "nqeṣ",
        "ar": "نقص",
        "why": "Nqeṣ est l'impératif marocain pour « baisse (le prix) » ; au souk du Caire, on dit ʾallil."
      },
      {
        "eg": "chwiya",
        "ar": "شوية",
        "why": "Chwiya est la prononciation marocaine ; en égyptien, on double le y : chwayya."
      },
      {
        "eg": "bezzaf",
        "ar": "بزاف",
        "why": "Bezzaf est l'intensif marocain ; au Caire, ghāli se renforce avec ʾawi."
      }
    ],
    "rule": "La première partie est une phrase nominale (da ghāli ʾawi), la seconde un impératif masculin. ʾAllil vient de la racine q-l-l (« peu ») avec le ق prononcé comme un coup de glotte : c'est « rendre moins », comme le nqeṣ marocain vient de n-q-ṣ (« diminuer »). On dit ʾallili à une vendeuse. Chwayya (« un peu ») se place après le verbe.",
    "tip": "Au souk, ce duo « ghāli ʾawi… ʾallil chwayya » ouvre toujours la négociation, jamais la conclut."
  },
  {
    "id": "m2-16",
    "level": 2,
    "theme": "Souk et prix",
    "fr": "Je te donnerai cent livres, dernier prix.",
    "answer": [
      {
        "eg": "ḥaddīk",
        "ar": "حدّيك",
        "gloss": "je te donnerai (ḥa- + addīk)"
      },
      {
        "eg": "miyya",
        "ar": "مية",
        "gloss": "cent"
      },
      {
        "eg": "gnēh",
        "ar": "جنيه",
        "gloss": "livre (égyptienne)"
      },
      {
        "eg": "ākhir kalām",
        "ar": "آخر كلام",
        "gloss": "dernier mot, dernier prix"
      }
    ],
    "alternatives": [
      [
        "ākhir kalām",
        "ḥaddīk",
        "miyya",
        "gnēh"
      ]
    ],
    "traps": [
      {
        "eg": "nʿṭīk",
        "ar": "نعطيك",
        "why": "Nʿṭīk est la forme marocaine (n- pour « je » et le verbe ʿṭa) ; en égyptien, « donner » est idda et « je te donnerai » se dit ḥaddīk."
      },
      {
        "eg": "ghādi",
        "ar": "غادي",
        "why": "Ghādi est le marqueur du futur marocain ; en égyptien, le futur se fait avec le préfixe ḥa- collé au verbe."
      },
      {
        "eg": "derham",
        "ar": "درهم",
        "why": "Le derham est la monnaie du Maroc ; en Égypte, on compte en gnēh (livres)."
      }
    ],
    "rule": "Le futur se forme avec le préfixe ḥa- devant l'inaccompli, là où le marocain met ghādi : ḥa + addīk (« je te donne ») donne ḥaddīk, car a- marque « je ». Après miyya (« cent »), le nom reste au singulier : miyya gnēh. Ākhir kalām (« dernier mot ») annonce votre ultime offre.",
    "tip": "« Ghādi nʿṭīk » devient un seul mot au Caire : « ḥaddīk »."
  },
  {
    "id": "m2-17",
    "level": 2,
    "theme": "Restaurant et café",
    "fr": "Nous voulons une table pour quatre, s'il vous plaît.",
    "answer": [
      {
        "eg": "ʿayzīn",
        "ar": "عايزين",
        "gloss": "nous voulons"
      },
      {
        "eg": "ṭarabēza",
        "ar": "ترابيزة",
        "gloss": "table"
      },
      {
        "eg": "l-arbaʿa",
        "ar": "لأربعة",
        "gloss": "pour quatre"
      },
      {
        "eg": "law samaḥt",
        "ar": "لو سمحت",
        "gloss": "s'il vous plaît (à un homme)"
      }
    ],
    "alternatives": [
      [
        "law samaḥt",
        "ʿayzīn",
        "ṭarabēza",
        "l-arbaʿa"
      ]
    ],
    "traps": [
      {
        "eg": "bghīna",
        "ar": "بغينا",
        "why": "Bghīna est le « nous voulons » marocain ; en égyptien, on dit ʿayzīn, le pluriel de ʿāyiz."
      },
      {
        "eg": "dyāl",
        "ar": "ديال",
        "why": "Dyāl est la particule marocaine de rattachement ; en égyptien, « pour quatre » se dit avec li- collé au nombre : l-arbaʿa."
      },
      {
        "eg": "ṭawla",
        "ar": "طاولة",
        "why": "C'est un faux ami : en Égypte, ṭawla désigne le jeu de backgammon des cafés ; une table se dit ṭarabēza."
      }
    ],
    "rule": "Le participe ʿāyiz prend la marque du pluriel -īn quand on parle pour un groupe : ʿayzīn, à la place de bghīna. La préposition li- (« pour ») se colle au nombre : l-arbaʿa. Ṭarabēza vient de l'italien et du grec trapeza, comme beaucoup de mots du quotidien égyptien, alors que le ṭabla marocain vient de l'espagnol.",
    "tip": "Au café, demandez aussi une partie de ṭawla : vous verrez que c'est bien le backgammon."
  },
  {
    "id": "m2-18",
    "level": 2,
    "theme": "Restaurant et café",
    "fr": "Un thé à la menthe, s'il te plaît.",
    "answer": [
      {
        "eg": "wāḥid",
        "ar": "واحد",
        "gloss": "un"
      },
      {
        "eg": "chāy",
        "ar": "شاي",
        "gloss": "thé"
      },
      {
        "eg": "bi-nnaʿnāʿ",
        "ar": "بالنعناع",
        "gloss": "à la menthe"
      },
      {
        "eg": "law samaḥt",
        "ar": "لو سمحت",
        "gloss": "s'il te plaît (à un homme)"
      }
    ],
    "alternatives": [
      [
        "law samaḥt",
        "wāḥid",
        "chāy",
        "bi-nnaʿnāʿ"
      ]
    ],
    "traps": [
      {
        "eg": "atāy",
        "ar": "أتاي",
        "why": "Atāy est le mot marocain pour le thé ; en Égypte, le thé se dit chāy."
      },
      {
        "eg": "wāḥda",
        "ar": "واحدة",
        "why": "Wāḥda est féminin ; chāy est masculin, donc on dit wāḥid chāy."
      }
    ],
    "rule": "Pour commander, l'égyptien met le nombre avant le nom, comme le marocain : wāḥid chāy, itnēn chāy. Le nombre s'accorde avec le nom (wāḥid chāy, mais wāḥda bīra). La préposition bi- (« avec ») se fond dans l'article : bi + in-naʿnāʿ donne bi-nnaʿnāʿ.",
    "tip": "Précisez « sukkar khafīf » si vous voulez peu de sucre : le thé égyptien est aussi sucré qu'un atāy marocain."
  },
  {
    "id": "m2-19",
    "level": 2,
    "theme": "Transport",
    "fr": "Je veux aller à Gizeh, au compteur.",
    "answer": [
      {
        "eg": "ʿāyiz",
        "ar": "عايز",
        "gloss": "je veux (un homme parle)"
      },
      {
        "eg": "arūḥ",
        "ar": "أروح",
        "gloss": "que j'aille"
      },
      {
        "eg": "il-gīza",
        "ar": "الجيزة",
        "gloss": "Gizeh"
      },
      {
        "eg": "ʿala il-ʿaddād",
        "ar": "على العداد",
        "gloss": "au compteur"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "bghit",
        "ar": "بغيت",
        "why": "Bghit est le « je veux » marocain ; au Caire, on dit ʿāyiz."
      },
      {
        "eg": "nmchi",
        "ar": "نمشي",
        "why": "Au Maroc, nmchi veut dire « je vais », mais en égyptien n- marque « nous » ; « que j'aille » se dit arūḥ."
      },
      {
        "eg": "il-jīza",
        "ar": "الجيزة",
        "why": "Il-jīza est la prononciation du fos7a et du Maroc ; au Caire, on dit il-gīza, avec le g dur."
      }
    ],
    "rule": "Après ʿāyiz, le second verbe se met à l'inaccompli sans bi- : ʿāyiz arūḥ (« je veux que j'aille »), comme après mumkin. Le préfixe a- marque « je ». Pour « aller », l'égyptien préfère rāḥ, yirūḥ au mcha marocain, et il n'a pas besoin de préposition devant le lieu : arūḥ il-gīza.",
    "tip": "Dites « ʿala il-ʿaddād » avant de monter : si le chauffeur refuse, fixez le prix avant le départ."
  },
  {
    "id": "m2-20",
    "level": 2,
    "theme": "Hôtel",
    "fr": "Vous avez une chambre libre ce soir ?",
    "answer": [
      {
        "eg": "ʿandoku",
        "ar": "عندكو",
        "gloss": "vous avez"
      },
      {
        "eg": "ūḍa",
        "ar": "أوضة",
        "gloss": "chambre"
      },
      {
        "eg": "fāḍya",
        "ar": "فاضية",
        "gloss": "libre, vide (féminin)"
      },
      {
        "eg": "il-lēla",
        "ar": "الليلة",
        "gloss": "la nuit"
      },
      {
        "eg": "di",
        "ar": "دي",
        "gloss": "cette (féminin)"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "bīt",
        "ar": "بيت",
        "why": "Au Maroc, bīt veut dire « chambre », mais en Égypte bēt veut dire « maison » ; une chambre d'hôtel se dit ūḍa."
      },
      {
        "eg": "hād",
        "ar": "هاد",
        "why": "Hād est le démonstratif marocain qui se place avant le nom (hād l-līla) ; en égyptien, on dit il-lēla di, avec di après le nom."
      },
      {
        "eg": "ghurfa",
        "ar": "غرفة",
        "why": "Ghurfa est le mot du fos7a, qu'on lit sur les panneaux ; à l'oral, un Égyptien dit ūḍa."
      }
    ],
    "rule": "La possession se dit avec ʿand + suffixe, comme en marocain : ʿandi (« j'ai »), ʿandak (« tu as »), ʿandoku (« vous avez »). Ūḍa (du turc oda) est féminin, donc l'adjectif prend -a : fāḍya. Le démonstratif égyptien se place après le nom défini : il-lēla di (« cette nuit »).",
    "tip": "Retenez le duo ūḍa fāḍya : fāḍi (« libre, vide ») sert aussi pour une table ou une place."
  },
  {
    "id": "m2-21",
    "level": 2,
    "theme": "Hôtel",
    "fr": "Le wifi ne marche pas dans la chambre.",
    "answer": [
      {
        "eg": "il-wāy-fāy",
        "ar": "الواي فاي",
        "gloss": "le wifi"
      },
      {
        "eg": "mich",
        "ar": "مش",
        "gloss": "ne… pas (devant un nom ou un adjectif)"
      },
      {
        "eg": "chaghghāl",
        "ar": "شغّال",
        "gloss": "qui fonctionne"
      },
      {
        "eg": "fi-l-ūḍa",
        "ar": "في الأوضة",
        "gloss": "dans la chambre"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "māchi",
        "ar": "ماشي",
        "why": "C'est un faux ami : au Maroc, māchi veut dire « ne pas » devant un adjectif, mais en Égypte māchi veut dire « d'accord » ou « qui marche à pied »."
      },
      {
        "eg": "khaddām",
        "ar": "خدّام",
        "why": "Au Maroc, khaddām veut dire « qui fonctionne » ; en Égypte, khaddām veut dire « domestique », donc on dit chaghghāl."
      }
    ],
    "rule": "Chaghghāl est un participe (racine ch-gh-l, « travail ») et non un verbe conjugué : on le nie donc avec mich, qui joue le rôle du māchi marocain, et non avec ma…ch. Retenez la règle : mich devant un nom, un adjectif ou un participe, ma…ch autour d'un verbe conjugué. Le sujet il-wāy-fāy se place en tête de phrase.",
    "tip": "Remplacez « māchi khaddām » par « mich chaghghāl » : la même phrase sert pour la clim (it-takyīf) ou la douche (id-duch)."
  },
  {
    "id": "m2-22",
    "level": 2,
    "theme": "Directions",
    "fr": "Le musée est loin d'ici ?",
    "answer": [
      {
        "eg": "il-matḥaf",
        "ar": "المتحف",
        "gloss": "le musée"
      },
      {
        "eg": "biʿīd",
        "ar": "بعيد",
        "gloss": "loin"
      },
      {
        "eg": "min",
        "ar": "من",
        "gloss": "de"
      },
      {
        "eg": "hina",
        "ar": "هنا",
        "gloss": "ici"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "hna",
        "ar": "هنا",
        "why": "Hna est la prononciation marocaine ; en égyptien, on garde la voyelle : hina."
      },
      {
        "eg": "bʿīd",
        "ar": "بعيد",
        "why": "Bʿīd est la prononciation marocaine, sans voyelle après le b ; au Caire, on dit biʿīd."
      },
      {
        "eg": "wāch",
        "ar": "واش",
        "why": "Wāch est la particule de question marocaine ; en égyptien, la question se marque seulement par l'intonation."
      }
    ],
    "rule": "Phrase nominale sans verbe : sujet il-matḥaf + attribut biʿīd, et la question ne se marque que par l'intonation, sans wāch. L'adjectif s'accorde avec le sujet : il-matḥaf biʿīd, mais il-maḥaṭṭa biʿīda. Son contraire est ʾurayyib (« tout près »), un diminutif de ʾarīb, le qrīb marocain.",
    "tip": "Si on vous répond « ʾurayyib », comptez quand même dix minutes : le « tout près » égyptien est généreux."
  },
  {
    "id": "m2-23",
    "level": 2,
    "theme": "Directions",
    "fr": "Va tout droit, puis tourne à gauche.",
    "answer": [
      {
        "eg": "imchi",
        "ar": "امشي",
        "gloss": "va, marche (à un homme)"
      },
      {
        "eg": "ʿala ṭūl",
        "ar": "على طول",
        "gloss": "tout droit"
      },
      {
        "eg": "baʿdēn",
        "ar": "بعدين",
        "gloss": "ensuite"
      },
      {
        "eg": "ḥawwid",
        "ar": "حوّد",
        "gloss": "tourne (à un homme)"
      },
      {
        "eg": "chimāl",
        "ar": "شمال",
        "gloss": "à gauche"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "sīr",
        "ar": "سير",
        "why": "Sīr est l'impératif marocain pour « va » ; au Caire, on dit imchi."
      },
      {
        "eg": "nīchān",
        "ar": "نيشان",
        "why": "Nīchān est le « tout droit » marocain ; en Égypte, on dit ʿala ṭūl."
      },
      {
        "eg": "līser",
        "ar": "ليسر",
        "why": "Līser est le « gauche » marocain (ʿla līser) ; à l'oral, un Égyptien dit chimāl."
      }
    ],
    "rule": "Deux impératifs masculins s'enchaînent avec baʿdēn (« ensuite »), l'équivalent du mn baʿd marocain. Imchi vient de macha (« marcher »), le même verbe que le mcha marocain, et ḥawwid vient de ḥawwid (« bifurquer ») ; au féminin, on dit imchi et ḥawwidi. ʿAla ṭūl signifie « tout droit » mais aussi « tout de suite » selon le contexte.",
    "tip": "Quand quelqu'un vous indique le chemin, guettez ces trois mots : ʿala ṭūl, yimīn, chimāl."
  },
  {
    "id": "m2-24",
    "level": 2,
    "theme": "Visites",
    "fr": "Le billet pour la Grande Pyramide, c'est combien ?",
    "answer": [
      {
        "eg": "tazkarat",
        "ar": "تذكرة",
        "gloss": "billet de (forme d'annexion)"
      },
      {
        "eg": "il-haram",
        "ar": "الهرم",
        "gloss": "la pyramide"
      },
      {
        "eg": "il-akbar",
        "ar": "الأكبر",
        "gloss": "la plus grande"
      },
      {
        "eg": "bi-kām",
        "ar": "بكام",
        "gloss": "à combien"
      }
    ],
    "alternatives": [
      [
        "bi-kām",
        "tazkarat",
        "il-haram",
        "il-akbar"
      ]
    ],
    "traps": [
      {
        "eg": "tazkara",
        "ar": "تذكرة",
        "why": "Tazkara est la forme isolée ; quand le billet est « billet de quelque chose », il faut la forme d'annexion tazkarat, comme en fos7a."
      },
      {
        "eg": "dyāl",
        "ar": "ديال",
        "why": "Au Maroc, on relie les deux noms avec dyāl ; l'égyptien colle directement les deux noms en annexion : tazkarat il-haram."
      },
      {
        "eg": "bchḥāl",
        "ar": "بشحال",
        "why": "Bchḥāl est le « combien » marocain ; en Égypte, on dit bi-kām."
      }
    ],
    "rule": "C'est une annexion (iḍāfa) comme en fos7a : le premier nom perd son article et le -a final devient -at, donc tazkarat il-haram (« le billet de la pyramide »), là où le marocain dirait l-werqa dyāl. L'adjectif il-akbar s'accorde avec il-haram et porte l'article. Bi-kām se place au début ou à la fin.",
    "tip": "Les Égyptiens appellent la pyramide de Khéops simplement « il-haram il-akbar »."
  },
  {
    "id": "m2-25",
    "level": 2,
    "theme": "Visites",
    "fr": "On peut entrer à l'intérieur de la pyramide ?",
    "answer": [
      {
        "eg": "mumkin",
        "ar": "ممكن",
        "gloss": "possible, est-ce qu'on peut"
      },
      {
        "eg": "nidkhul",
        "ar": "ندخل",
        "gloss": "que nous entrions"
      },
      {
        "eg": "guwwa",
        "ar": "جوّه",
        "gloss": "dedans, à l'intérieur de"
      },
      {
        "eg": "il-haram",
        "ar": "الهرم",
        "gloss": "la pyramide"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "ndkhlu",
        "ar": "ندخلو",
        "why": "Ndkhlu est la forme marocaine de « nous entrons » (n-…-u) ; en égyptien, « nous » se marque seulement par ni-, donc nidkhul."
      },
      {
        "eg": "nqedru",
        "ar": "نقدرو",
        "why": "Nqedru est le « nous pouvons » marocain ; en égyptien, une permission se demande avec mumkin."
      },
      {
        "eg": "l-dākhel",
        "ar": "للداخل",
        "why": "L-dākhel est la tournure marocaine pour « à l'intérieur » ; au Caire, on dit guwwa."
      }
    ],
    "rule": "Après mumkin, le verbe se met à l'inaccompli sans bi- : mumkin nidkhul ? Le préfixe ni- marque « nous » en égyptien, alors qu'en marocain n- marque « je » et n-…-u marque « nous ». Guwwa (« dedans ») se place directement devant le nom, sans préposition.",
    "tip": "« Guwwa » et son contraire « barra » (« dehors », comme au Maroc) servent aussi au restaurant pour choisir sa table."
  },
  {
    "id": "m2-26",
    "level": 2,
    "theme": "Santé et imprévus",
    "fr": "S'il te plaît, où est la pharmacie la plus proche ?",
    "answer": [
      {
        "eg": "law samaḥt",
        "ar": "لو سمحت",
        "gloss": "s'il te plaît (à un homme)"
      },
      {
        "eg": "fēn",
        "ar": "فين",
        "gloss": "où"
      },
      {
        "eg": "aʾrab",
        "ar": "أقرب",
        "gloss": "la plus proche"
      },
      {
        "eg": "agzakhāna",
        "ar": "أجزخانة",
        "gloss": "pharmacie"
      }
    ],
    "alternatives": [
      [
        "fēn",
        "aʾrab",
        "agzakhāna",
        "law samaḥt"
      ]
    ],
    "traps": [
      {
        "eg": "aqrab",
        "ar": "أقرب",
        "why": "Aqrab est la prononciation marocaine ou du fos7a ; au Caire, le ق devient un coup de glotte : aʾrab."
      },
      {
        "eg": "fīn",
        "ar": "فين",
        "why": "Fīn est la prononciation marocaine ; au Caire, le mot a un ē long : fēn."
      },
      {
        "eg": "ʿafāk",
        "ar": "عافاك",
        "why": "ʿAfāk est le « s'il te plaît » marocain ; au Caire, pour aborder un passant, on dit law samaḥt."
      }
    ],
    "rule": "Le superlatif se forme comme en fos7a avec le schème afʿal placé avant le nom indéfini : aʾrab agzakhāna (« la plus proche pharmacie »). Aʾrab vient de la racine q-r-b, celle du qrīb marocain, avec le ق prononcé comme un coup de glotte. Agzakhāna est un mot d'origine turque ; on voit aussi « صيدلية » sur les enseignes.",
    "tip": "Les pharmacies égyptiennes ont souvent un service de livraison et ouvrent très tard."
  },
  {
    "id": "m2-27",
    "level": 2,
    "theme": "Santé et imprévus",
    "fr": "J'ai mal au ventre depuis hier.",
    "answer": [
      {
        "eg": "baṭni",
        "ar": "بطني",
        "gloss": "mon ventre"
      },
      {
        "eg": "wagʿāni",
        "ar": "واجعاني",
        "gloss": "me fait mal"
      },
      {
        "eg": "min",
        "ar": "من",
        "gloss": "depuis"
      },
      {
        "eg": "imbāriḥ",
        "ar": "امبارح",
        "gloss": "hier"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "kayḍerrni",
        "ar": "كيضرني",
        "why": "Kayḍerrni est le « me fait mal » marocain, avec le préfixe ka- du présent ; en égyptien, on dit wagʿāni."
      },
      {
        "eg": "kerchi",
        "ar": "كرشي",
        "why": "Kerchi est le « mon ventre » marocain ; en Égypte, kerch désigne plutôt une grosse panse, et on dit baṭni chez le médecin."
      },
      {
        "eg": "l-bāraḥ",
        "ar": "البارح",
        "why": "L-bāraḥ est le « hier » marocain ; au Caire, on dit imbāriḥ."
      }
    ],
    "rule": "L'égyptien dit « mon ventre me fait mal » : sujet baṭni + wagʿāni (« qui me fait mal »), formé sur la racine w-g-ʿ (« douleur », fos7a w-j-ʿ) avec le suffixe -ni (« me »). C'est une phrase nominale avec un participe, sans le verbe conjugué ka-ḍerr du marocain, et wagʿāni s'emploie tel quel pour toutes les parties du corps. Min suivi d'un moment veut dire « depuis ».",
    "tip": "La même formule sert pour la tête : « rāsi wagʿāni » (j'ai mal à la tête)."
  },
  {
    "id": "m2-28",
    "level": 2,
    "theme": "Rencontres",
    "fr": "Je suis d'origine algérienne, mais j'habite en France.",
    "answer": [
      {
        "eg": "aṣli",
        "ar": "أصلي",
        "gloss": "mon origine"
      },
      {
        "eg": "gazāʾiri",
        "ar": "جزايري",
        "gloss": "algérien"
      },
      {
        "eg": "bass",
        "ar": "بس",
        "gloss": "mais"
      },
      {
        "eg": "ana",
        "ar": "أنا",
        "gloss": "je, moi"
      },
      {
        "eg": "sākin",
        "ar": "ساكن",
        "gloss": "habitant (participe masculin)"
      },
      {
        "eg": "fi faransa",
        "ar": "في فرنسا",
        "gloss": "en France"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "kanskun",
        "ar": "كنسكن",
        "why": "Kanskun est la forme marocaine de « j'habite », avec le préfixe ka- et n- pour « je » ; en égyptien, on emploie le participe sākin (ou baskun)."
      },
      {
        "eg": "jazāʾiri",
        "ar": "جزائري",
        "why": "Jazāʾiri est la prononciation du fos7a et du Maghreb ; au Caire, on dit gazāʾiri, avec le g dur."
      },
      {
        "eg": "f-fransa",
        "ar": "ففرانسا",
        "why": "F-fransa est la prononciation marocaine, qui avale les voyelles ; en égyptien, on dit fi faransa."
      }
    ],
    "rule": "Aṣli gazāʾiri est une phrase nominale (« mon origine [est] gazāʾiri »). Bass est le « mais » égyptien courant, à la place du walākin marocain (il veut aussi dire « seulement » et « assez »). Pour un état durable, l'égyptien préfère le participe sākin, accordé avec le locuteur (sākin, sakna, saknīn), plutôt qu'un verbe conjugué comme kanskun.",
    "tip": "Pour votre propre origine, remplacez simplement le mot : « aṣli maghribi » (je suis d'origine marocaine)."
  },
  {
    "id": "m2-29",
    "level": 3,
    "theme": "Souk et prix",
    "fr": "Si tu me fais un bon prix, j'en prends deux.",
    "answer": [
      {
        "eg": "law",
        "ar": "لو",
        "gloss": "si"
      },
      {
        "eg": "ʿamaltili",
        "ar": "عملتلي",
        "gloss": "tu m'as fait (tu me fais)"
      },
      {
        "eg": "siʿr",
        "ar": "سعر",
        "gloss": "prix"
      },
      {
        "eg": "kwayyis",
        "ar": "كويس",
        "gloss": "bon"
      },
      {
        "eg": "ḥākhud",
        "ar": "حاخد",
        "gloss": "je prendrai"
      },
      {
        "eg": "itnēn",
        "ar": "اتنين",
        "gloss": "deux"
      }
    ],
    "alternatives": [
      [
        "ḥākhud",
        "itnēn",
        "law",
        "ʿamaltili",
        "siʿr",
        "kwayyis"
      ]
    ],
    "traps": [
      {
        "eg": "jūj",
        "ar": "جوج",
        "why": "Jūj est le « deux » marocain ; en Égypte, on dit itnēn."
      },
      {
        "eg": "mezyān",
        "ar": "مزيان",
        "why": "Mezyān est le « bon » marocain ; en égyptien, on dit kwayyis."
      },
      {
        "eg": "ghādi",
        "ar": "غادي",
        "why": "Ghādi est le futur marocain ; en égyptien, le futur se marque par ḥa- collé au verbe : ḥākhud."
      }
    ],
    "rule": "Après law (« si », l'équivalent du ila marocain), l'égyptien met le verbe à l'accompli même pour une condition future : law ʿamaltili (« si tu me fais »). Le suffixe -li (« pour moi ») se colle au verbe : ʿamalt + li. La conséquence est au futur avec ḥa- : ḥa + ākhud donne ḥākhud (« je prendrai »). Les deux propositions peuvent s'inverser.",
    "tip": "Proposer d'acheter deux pièces est l'argument le plus efficace pour faire baisser le prix au Khan el-Khalili."
  },
  {
    "id": "m2-30",
    "level": 3,
    "theme": "Restaurant et café",
    "fr": "La nourriture était très bonne, merci au cuisinier (que tes mains soient préservées).",
    "answer": [
      {
        "eg": "il-akl",
        "ar": "الأكل",
        "gloss": "la nourriture"
      },
      {
        "eg": "kān",
        "ar": "كان",
        "gloss": "était (masculin)"
      },
      {
        "eg": "ḥilw",
        "ar": "حلو",
        "gloss": "bon, délicieux"
      },
      {
        "eg": "ʾawi",
        "ar": "قوي",
        "gloss": "très"
      },
      {
        "eg": "tislam",
        "ar": "تسلم",
        "gloss": "que soient préservées"
      },
      {
        "eg": "īdak",
        "ar": "إيدك",
        "gloss": "tes mains (à un homme)"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "kānit",
        "ar": "كانت",
        "why": "Kānit est la forme féminine ; il-akl est masculin, donc il faut kān."
      },
      {
        "eg": "bnīn",
        "ar": "بنين",
        "why": "Bnīn est le « délicieux » marocain ; en Égypte, un plat bon est ḥilw ou gamīl."
      },
      {
        "eg": "bezzaf",
        "ar": "بزاف",
        "why": "Bezzaf est l'intensif marocain ; au Caire, ḥilw se renforce avec ʾawi."
      }
    ],
    "rule": "Au passé, la phrase nominale prend le verbe kān (« était »), qui s'accorde avec le sujet : il-akl kān, il-akla kānit. Ḥilw veut dire « doux, beau, bon » et s'emploie pour tout ce qui plaît, comme bnīn et zwīn réunis. Tislam īdak est un souhait au subjonctif : « que tes mains soient préservées » ; il remplace le tbārk allāh ʿlīk marocain, et on dit tislam īdik à une femme.",
    "tip": "Tislam īdak fait toujours sourire : c'est le plus beau compliment à faire à un cuisinier."
  },
  {
    "id": "m2-31",
    "level": 3,
    "theme": "Transport",
    "fr": "Demain, je vais à l'aéroport à six heures du matin.",
    "answer": [
      {
        "eg": "ana",
        "ar": "أنا",
        "gloss": "je, moi"
      },
      {
        "eg": "ḥarūḥ",
        "ar": "حروح",
        "gloss": "j'irai"
      },
      {
        "eg": "il-maṭār",
        "ar": "المطار",
        "gloss": "l'aéroport"
      },
      {
        "eg": "bukra",
        "ar": "بكرة",
        "gloss": "demain"
      },
      {
        "eg": "is-sāʿa sitta",
        "ar": "الساعة ستة",
        "gloss": "à six heures"
      },
      {
        "eg": "iṣ-ṣubḥ",
        "ar": "الصبح",
        "gloss": "le matin"
      }
    ],
    "alternatives": [
      [
        "bukra",
        "ana",
        "ḥarūḥ",
        "il-maṭār",
        "is-sāʿa sitta",
        "iṣ-ṣubḥ"
      ]
    ],
    "traps": [
      {
        "eg": "ghedda",
        "ar": "غدا",
        "why": "Ghedda est le « demain » marocain ; au Caire, on dit bukra."
      },
      {
        "eg": "ghādi",
        "ar": "غادي",
        "why": "Ghādi est le futur marocain ; en égyptien, on colle ḥa- au verbe : ḥarūḥ."
      },
      {
        "eg": "ṣ-ṣbāḥ",
        "ar": "الصباح",
        "why": "Ṣ-ṣbāḥ est la forme marocaine pour « le matin » ; en égyptien, on dit iṣ-ṣubḥ."
      }
    ],
    "rule": "Le futur égyptien se forme avec ḥa- devant l'inaccompli : ḥa + arūḥ donne ḥarūḥ (« j'irai »), le a- marquant « je », là où le marocain dit ghādi nmchi. Le verbe rāḥ se construit sans préposition devant le lieu. L'heure se dit is-sāʿa + nombre (is-sāʿa sitta), suivie de iṣ-ṣubḥ ou bil-lēl pour préciser.",
    "tip": "Dites-le la veille à la réception pour réserver le taxi : ils ajouteront souvent un petit-déjeuner à emporter."
  },
  {
    "id": "m2-32",
    "level": 3,
    "theme": "Transport",
    "fr": "Chauffeur, on va au Khan el-Khalili, la course c'est combien ?",
    "answer": [
      {
        "eg": "ya usṭa",
        "ar": "يا أسطى",
        "gloss": "chauffeur ! (appel)"
      },
      {
        "eg": "iḥna",
        "ar": "إحنا",
        "gloss": "nous"
      },
      {
        "eg": "rayḥīn",
        "ar": "رايحين",
        "gloss": "allant (participe pluriel)"
      },
      {
        "eg": "khān il-khalīli",
        "ar": "خان الخليلي",
        "gloss": "Khan el-Khalili"
      },
      {
        "eg": "il-mechwār",
        "ar": "المشوار",
        "gloss": "la course, le trajet"
      },
      {
        "eg": "bi-kām",
        "ar": "بكام",
        "gloss": "à combien"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "ḥna",
        "ar": "حنا",
        "why": "Ḥna est le « nous » marocain ; un Égyptien dit iḥna."
      },
      {
        "eg": "naḥnu",
        "ar": "نحن",
        "why": "Naḥnu est le pronom du fos7a ; un Égyptien dit iḥna."
      },
      {
        "eg": "bchḥāl",
        "ar": "بشحال",
        "why": "Bchḥāl est le « combien » marocain ; en Égypte, on dit bi-kām."
      }
    ],
    "rule": "Pour un déplacement en cours ou imminent, l'égyptien emploie le participe rāyiḥ (« allant »), au pluriel rayḥīn, plutôt que le verbe conjugué, un peu comme le marocain dit ghādyīn. Ya usṭa (« maître, patron ») est l'appel normal d'un chauffeur ou d'un artisan. Il-mechwār bi-kām ? est une seconde phrase nominale, avec bi-kām à la fin.",
    "tip": "Avec un taxi sans compteur, faites toujours dire le prix du mechwār avant de monter."
  },
  {
    "id": "m2-33",
    "level": 3,
    "theme": "Hôtel",
    "fr": "Nous voudrions une chambre double pour deux nuits, avec le petit-déjeuner.",
    "answer": [
      {
        "eg": "ʿayzīn",
        "ar": "عايزين",
        "gloss": "nous voulons"
      },
      {
        "eg": "ūḍa",
        "ar": "أوضة",
        "gloss": "chambre"
      },
      {
        "eg": "dabl",
        "ar": "دبل",
        "gloss": "double"
      },
      {
        "eg": "li-mudda",
        "ar": "لمدة",
        "gloss": "pour une durée de"
      },
      {
        "eg": "lēltēn",
        "ar": "ليلتين",
        "gloss": "deux nuits"
      },
      {
        "eg": "bi-l-fiṭār",
        "ar": "بالفطار",
        "gloss": "avec le petit-déjeuner"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "bghīna",
        "ar": "بغينا",
        "why": "Bghīna est le « nous voulons » marocain ; à l'hôtel égyptien, on dit ʿayzīn."
      },
      {
        "eg": "jūj lyāli",
        "ar": "جوج ليالي",
        "why": "Jūj lyāli est la tournure marocaine ; l'égyptien emploie le duel lēltēn."
      },
      {
        "eg": "l-fṭūr",
        "ar": "الفطور",
        "why": "L-fṭūr est le mot marocain pour le petit-déjeuner ; à l'hôtel égyptien, on dit il-fiṭār."
      }
    ],
    "rule": "Le participe ʿāyiz prend le pluriel ʿayzīn parce qu'on parle à deux. Pour « deux » choses, l'égyptien garde le duel en -ēn (lēla donne lēltēn), là où le marocain dit jūj + pluriel. Li-mudda (« pour une durée de ») introduit la durée, et bi- (« avec ») se fond dans l'article : bi-l-fiṭār.",
    "tip": "Le duel en -ēn revient partout : yomēn (deux jours), tazkartēn (deux billets), chāyēn (deux thés)."
  },
  {
    "id": "m2-34",
    "level": 3,
    "theme": "Hôtel",
    "fr": "La clim de ma chambre ne marche pas, vous pouvez envoyer quelqu'un ?",
    "answer": [
      {
        "eg": "it-takyīf",
        "ar": "التكييف",
        "gloss": "la climatisation"
      },
      {
        "eg": "fi ūḍti",
        "ar": "في أوضتي",
        "gloss": "dans ma chambre"
      },
      {
        "eg": "mich",
        "ar": "مش",
        "gloss": "ne… pas (devant un participe)"
      },
      {
        "eg": "chaghghāl",
        "ar": "شغّال",
        "gloss": "qui fonctionne"
      },
      {
        "eg": "mumkin",
        "ar": "ممكن",
        "gloss": "est-ce que vous pouvez"
      },
      {
        "eg": "tibʿat",
        "ar": "تبعت",
        "gloss": "que tu envoies"
      },
      {
        "eg": "ḥadd",
        "ar": "حد",
        "gloss": "quelqu'un"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "il-klīma",
        "ar": "الكليما",
        "why": "Il-klīma est l'emprunt marocain au français ; en Égypte, la climatisation se dit it-takyīf."
      },
      {
        "eg": "tṣīfeṭ",
        "ar": "تصيفط",
        "why": "Tṣīfeṭ est le « tu envoies » marocain ; au Caire, on dit tibʿat."
      },
      {
        "eg": "khaddām",
        "ar": "خدّام",
        "why": "En Égypte, khaddām veut dire « domestique » et non « qui fonctionne » comme au Maroc ; on dit chaghghāl."
      }
    ],
    "rule": "La première partie est nominale : sujet it-takyīf + négation mich + participe chaghghāl, car mich nie les participes. Ūḍa devient ūḍit- devant un suffixe, d'où ūḍti (« ma chambre »). Après mumkin, le verbe est à l'inaccompli sans bi- avec le préfixe ti- pour « tu » : tibʿat (fos7a baʿatha, avec le ث devenu t). Ḥadd (« quelqu'un », le chi wāḥed marocain) donne aussi maḥaddich (« personne »).",
    "tip": "En été, cette phrase est la plus utile de l'hôtel : appelez la réception plutôt que de descendre."
  },
  {
    "id": "m2-35",
    "level": 3,
    "theme": "Directions",
    "fr": "Excusez-moi, comment je vais à la place Tahrir ? C'est tout près ?",
    "answer": [
      {
        "eg": "law samaḥt",
        "ar": "لو سمحت",
        "gloss": "excusez-moi (à un homme)"
      },
      {
        "eg": "arūḥ",
        "ar": "أروح",
        "gloss": "je vais"
      },
      {
        "eg": "midān it-taḥrīr",
        "ar": "ميدان التحرير",
        "gloss": "la place Tahrir"
      },
      {
        "eg": "izzāy",
        "ar": "إزاي",
        "gloss": "comment"
      },
      {
        "eg": "huwwa",
        "ar": "هو",
        "gloss": "il, c'est"
      },
      {
        "eg": "ʾurayyib",
        "ar": "قريّب",
        "gloss": "tout près"
      }
    ],
    "alternatives": [
      [
        "law samaḥt",
        "izzāy",
        "arūḥ",
        "midān it-taḥrīr",
        "huwwa",
        "ʾurayyib"
      ]
    ],
    "traps": [
      {
        "eg": "kifāch",
        "ar": "كيفاش",
        "why": "Kifāch est le « comment » marocain ; au Caire, on dit izzāy."
      },
      {
        "eg": "nmchi",
        "ar": "نمشي",
        "why": "Au Maroc, nmchi veut dire « je vais », mais en égyptien n- marque « nous » ; « je vais » se dit arūḥ."
      },
      {
        "eg": "qrīb",
        "ar": "قريب",
        "why": "Qrīb est la prononciation marocaine ; en égyptien, on dit ʾarīb, ou le diminutif ʾurayyib pour « tout près »."
      }
    ],
    "rule": "Le mot interrogatif izzāy peut rester à la fin (arūḥ midān it-taḥrīr izzāy ?) ou passer en tête, les deux sont naturels. Arūḥ est l'inaccompli sans bi-, car on demande un moyen et non une habitude. Huwwa reprend midān comme sujet de la seconde question. ʾUrayyib est le diminutif de ʾarīb (racine q-r-b).",
    "tip": "Remplacez simplement le lieu : « arūḥ il-matḥaf il-maṣri izzāy ? » fonctionne pour tout le Caire."
  },
  {
    "id": "m2-36",
    "level": 3,
    "theme": "Visites",
    "fr": "S'il te plaît, demain le musée ouvrira à quelle heure ?",
    "answer": [
      {
        "eg": "law samaḥt",
        "ar": "لو سمحت",
        "gloss": "s'il te plaît (à un homme)"
      },
      {
        "eg": "il-matḥaf",
        "ar": "المتحف",
        "gloss": "le musée"
      },
      {
        "eg": "ḥayiftaḥ",
        "ar": "حيفتح",
        "gloss": "ouvrira (il)"
      },
      {
        "eg": "is-sāʿa",
        "ar": "الساعة",
        "gloss": "l'heure"
      },
      {
        "eg": "kām",
        "ar": "كام",
        "gloss": "combien, quelle"
      },
      {
        "eg": "bukra",
        "ar": "بكرة",
        "gloss": "demain"
      }
    ],
    "alternatives": [
      [
        "il-matḥaf",
        "ḥayiftaḥ",
        "is-sāʿa",
        "kām",
        "bukra",
        "law samaḥt"
      ]
    ],
    "traps": [
      {
        "eg": "yḥell",
        "ar": "يحل",
        "why": "Yḥell est le verbe marocain pour « ouvrir » ; en égyptien, on dit fataḥ, yiftaḥ."
      },
      {
        "eg": "fuqāch",
        "ar": "فوقاش",
        "why": "Fuqāch est le « quand » marocain ; en égyptien, on demande l'heure avec is-sāʿa kām."
      },
      {
        "eg": "ghedda",
        "ar": "غدا",
        "why": "Ghedda est le « demain » marocain ; au Caire, on dit bukra."
      }
    ],
    "rule": "Le futur se forme avec ḥa- + l'inaccompli de la 3e personne : ḥa + yiftaḥ donne ḥayiftaḥ (« il ouvrira »), là où le marocain dit ghādi yḥell. « À quelle heure ? » se dit is-sāʿa kām ?, avec kām placé après le nom, à la place de la réponse. Le verbe fataḥ, yiftaḥ vient de la même racine f-t-ḥ qu'en fos7a.",
    "tip": "La réponse suit le même moule : « is-sāʿa tisʿa » (à neuf heures)."
  },
  {
    "id": "m2-37",
    "level": 3,
    "theme": "Visites",
    "fr": "Je veux un guide qui parle français pour visiter les temples.",
    "answer": [
      {
        "eg": "ʿāyiz",
        "ar": "عايز",
        "gloss": "je veux (un homme parle)"
      },
      {
        "eg": "murchid",
        "ar": "مرشد",
        "gloss": "guide"
      },
      {
        "eg": "biyitkallim",
        "ar": "بيتكلم",
        "gloss": "qui parle"
      },
      {
        "eg": "faransāwi",
        "ar": "فرنساوي",
        "gloss": "français"
      },
      {
        "eg": "ʿachān",
        "ar": "عشان",
        "gloss": "pour, afin de"
      },
      {
        "eg": "azūr",
        "ar": "أزور",
        "gloss": "que je visite"
      },
      {
        "eg": "il-maʿābid",
        "ar": "المعابد",
        "gloss": "les temples"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "bāch",
        "ar": "باش",
        "why": "Bāch est le « pour, afin de » marocain ; en Égypte, on dit ʿachān."
      },
      {
        "eg": "kayhḍer",
        "ar": "كيهضر",
        "why": "Kayhḍer est le « il parle » marocain, avec le préfixe ka- ; en égyptien, on dit biyitkallim."
      },
      {
        "eg": "nzūr",
        "ar": "نزور",
        "why": "Au Maroc, nzūr veut dire « je visite », mais en égyptien n- marque « nous » ; « que je visite » se dit azūr."
      }
    ],
    "rule": "Biyitkallim est le présent habituel : bi- + yitkallim (« il parle »), où le bi- égyptien joue le rôle du ka- marocain. Il qualifie directement murchid, car l'égyptien n'a pas besoin de relatif après un nom indéfini. ʿAchān (« pour que ») est suivi de l'inaccompli sans bi- : ʿachān azūr, avec a- pour « je ». Faransāwi prend le suffixe égyptien -āwi.",
    "tip": "À Louxor, les guides francophones existent : demandez-les la veille à l'hôtel."
  },
  {
    "id": "m2-38",
    "level": 3,
    "theme": "Santé et imprévus",
    "fr": "J'ai perdu mon passeport, où est le commissariat ?",
    "answer": [
      {
        "eg": "ḍayyaʿt",
        "ar": "ضيّعت",
        "gloss": "j'ai perdu"
      },
      {
        "eg": "il-basbōr",
        "ar": "الباسبور",
        "gloss": "le passeport"
      },
      {
        "eg": "bitāʿi",
        "ar": "بتاعي",
        "gloss": "le mien, mon"
      },
      {
        "eg": "fēn",
        "ar": "فين",
        "gloss": "où"
      },
      {
        "eg": "ʾism",
        "ar": "قسم",
        "gloss": "le poste de (annexion)"
      },
      {
        "eg": "ech-churṭa",
        "ar": "الشرطة",
        "gloss": "la police"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "dyāli",
        "ar": "ديالي",
        "why": "Dyāli est le possessif marocain ; en égyptien, on dit bitāʿi."
      },
      {
        "eg": "il-kumīsāriya",
        "ar": "الكوميسارية",
        "why": "Il-kumīsāriya est l'emprunt marocain au français ; en Égypte, le commissariat se dit ʾism ech-churṭa ou simplement il-ʾism."
      },
      {
        "eg": "fīn",
        "ar": "فين",
        "why": "Fīn est la prononciation marocaine ; au Caire, on allonge la voyelle : fēn."
      }
    ],
    "rule": "Ḍayyaʿt est l'accompli à la 1re personne (terminaison -t) du verbe ḍayyaʿ (« perdre »), proche du ḍiyyeʿt marocain. La possession se dit avec bitāʿ placé après le nom défini : il-basbōr bitāʿi (« le passeport à moi »), exactement comme dyāli en marocain. ʾIsm ech-churṭa est une annexion (« le poste de la police »), avec le ق prononcé comme un coup de glotte.",
    "tip": "Gardez une photo de votre passeport dans votre téléphone : le ʾism et le consulat la demanderont."
  },
  {
    "id": "m2-39",
    "level": 3,
    "theme": "Rencontres",
    "fr": "Je ne parle pas bien égyptien, mais je comprends un peu.",
    "answer": [
      {
        "eg": "ana",
        "ar": "أنا",
        "gloss": "je, moi"
      },
      {
        "eg": "ma-batkallimch",
        "ar": "مبتكلمش",
        "gloss": "je ne parle pas"
      },
      {
        "eg": "maṣri",
        "ar": "مصري",
        "gloss": "égyptien"
      },
      {
        "eg": "kwayyis",
        "ar": "كويس",
        "gloss": "bien"
      },
      {
        "eg": "bass",
        "ar": "بس",
        "gloss": "mais"
      },
      {
        "eg": "bafham",
        "ar": "بفهم",
        "gloss": "je comprends"
      },
      {
        "eg": "chwayya",
        "ar": "شوية",
        "gloss": "un peu"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "kanfhem",
        "ar": "كنفهم",
        "why": "Kanfhem est le « je comprends » marocain (ka- + n-) ; en égyptien, « je comprends » se dit bafham (bi- + a-)."
      },
      {
        "eg": "ma-kanhḍerch",
        "ar": "ماكنهضرش",
        "why": "Ma-kanhḍerch est le « je ne parle pas » marocain ; en égyptien, le verbe est itkallim : ma-batkallimch."
      },
      {
        "eg": "mezyān",
        "ar": "مزيان",
        "why": "Mezyān est le « bien » marocain ; en Égypte, on dit kwayyis."
      }
    ],
    "rule": "Le présent égyptien se forme avec bi- + a- pour « je », ce qui donne ba- : bafham, batkallim, là où le marocain a ka- + n- (kanfhem). La négation d'un verbe conjugué encadre le verbe avec ma-…-ch, comme en marocain : ma-batkallimch. L'adverbe kwayyis (« bien ») se place après le complément, et bass (« mais ») relie les deux propositions.",
    "tip": "Retenez l'échange de préfixes : le kan- marocain devient ba- au Caire (kanfhem → bafham)."
  },
  {
    "id": "m2-40",
    "level": 3,
    "theme": "Politesse",
    "fr": "Pardon, je suis en retard parce que je n'ai pas trouvé de taxi.",
    "answer": [
      {
        "eg": "ʾāsif",
        "ar": "آسف",
        "gloss": "désolé (un homme parle)"
      },
      {
        "eg": "ana",
        "ar": "أنا",
        "gloss": "je, moi"
      },
      {
        "eg": "itʾakhkhart",
        "ar": "اتأخرت",
        "gloss": "je me suis mis en retard"
      },
      {
        "eg": "ʿachān",
        "ar": "عشان",
        "gloss": "parce que"
      },
      {
        "eg": "ma-laʾētch",
        "ar": "ملقيتش",
        "gloss": "je n'ai pas trouvé"
      },
      {
        "eg": "taksi",
        "ar": "تاكسي",
        "gloss": "taxi"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "smeḥ liya",
        "ar": "سمح ليا",
        "why": "Smeḥ liya est le « pardon » marocain ; en Égypte, on dit ʾāsif ou law samaḥt selon le contexte."
      },
      {
        "eg": "ḥīt",
        "ar": "حيت",
        "why": "Ḥīt est le « parce que » marocain ; en égyptien, il se dit ʿachān (ou ʿalachān)."
      },
      {
        "eg": "ma-lqītch",
        "ar": "ملقيتش",
        "why": "Ma-lqītch est la forme marocaine avec le ق prononcé q ; au Caire, le ق devient un coup de glotte : ma-laʾētch."
      }
    ],
    "rule": "ʾĀsif est un participe accordé avec le locuteur (ʾāsif pour un homme, ʾasfa pour une femme). Itʾakhkhart est l'accompli de itʾakhkhar (« se mettre en retard ») avec la terminaison -t de la 1re personne, à la place du tʿeṭṭelt marocain. Ma-laʾētch est la négation ma-…-ch autour de l'accompli laʾēt (« j'ai trouvé », racine l-q-y, comme lqīt). ʿAchān sert à la fois de « pour » et de « parce que ».",
    "tip": "Au Caire, le retard est souvent excusé d'un « maʿlēch » : répondez-le aussi quand on vous fait attendre."
  }
];
