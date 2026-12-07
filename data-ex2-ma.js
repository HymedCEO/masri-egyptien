// Exercice 2 : « Construire une phrase en égyptien » — version pour locuteur marocain (darija).
// Mêmes phrases et réponses que l'exercice de référence ; pièges, règles et astuces comparent avec le marocain.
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
    "rule": "La formule est figée : chukran (« merci », racine ch-k-r, « remercier ») suivi de l'adverbe gazīlan, qui vient du fos7a jazīlan (« abondamment »). L'adverbe se place toujours après chukran. En égyptien, le ج du fos7a devient g partout : gazīlan, gamīl, gam3a.",
    "tip": "Là où vous dites « j » au Maroc (jmīl, jāma3), dites « g » au Caire : gamīl, gāmi3."
  },
  {
    "id": "m2-02",
    "level": 1,
    "theme": "Restaurant et café",
    "fr": "Je veux un café, s'il te plaît.",
    "answer": [
      {
        "eg": "3āyiz",
        "ar": "عايز",
        "gloss": "je veux (un homme parle)"
      },
      {
        "eg": "9ahwa",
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
        "3āyiz",
        "9ahwa"
      ]
    ],
    "traps": [
      {
        "eg": "bghit",
        "ar": "بغيت",
        "why": "Bghit est le « je veux » marocain ; au Caire, ce verbe n'existe pas dans ce sens et on dit 3āyiz."
      },
      {
        "eg": "3afāk",
        "ar": "عافاك",
        "why": "3afāk est le « s'il te plaît » marocain ; un Égyptien ne le comprend pas et dit min faḍlak ou law sama7t."
      }
    ],
    "rule": "« Vouloir » se dit avec le participe 3āyiz (racine 3-w-z, « avoir besoin »), qui s'accorde en genre et en nombre avec celui qui parle : 3āyiz pour un homme, 3ayza pour une femme, 3ayzīn pour un groupe. Contrairement à bghit, ce participe ne se conjugue pas comme un verbe ; ana peut le précéder pour insister, mais la phrase s'en passe très bien. Le complément suit directement, sans article ni « un ». Min faḍlak se dit à un homme et min faḍlik à une femme ; il remplace le 3afāk marocain. Le ق (9) de 9ahwa se prononce comme un coup de glotte (2) au Caire.",
    "tip": "Remplacez mentalement bghit par 3āyiz et 3afāk par min faḍlak : « bghit 9ahwa 3afāk » devient « 3āyiz 9ahwa min faḍlak »."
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
        "eg": "bch7āl",
        "ar": "بشحال",
        "why": "Bch7āl est le « combien » marocain ; au Caire, on demande un prix avec bi-kām."
      },
      {
        "eg": "hāda",
        "ar": "هادا",
        "why": "Hāda est le démonstratif marocain ; au souk du Caire, on dit da pour un objet masculin et di pour un objet féminin."
      }
    ],
    "rule": "La question de prix associe la préposition bi- (« à, pour ») et kām (« combien »), donc bi-kām signifie littéralement « à combien », exactement comme le b- de bch7āl. Le démonstratif égyptien se place avant ou après : da bi-kām ? et bi-kām da ? sont tous deux corrects. Da s'emploie pour un objet masculin et di pour un objet féminin, là où le marocain dit hāda et hādi.",
    "tip": "« Bch7āl hāda ? » devient « da bi-kām ? » : deux mots courts à la place de deux mots longs."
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
        "eg": "9awi",
        "ar": "قوي",
        "gloss": "très"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "bezzaf",
        "ar": "بزاف",
        "why": "Au Maroc, on dit ghāli bezzaf ; en Égypte, l'intensif « très » se dit 9awi et se place après l'adjectif."
      },
      {
        "eg": "ghālya",
        "ar": "غالية",
        "why": "Ghālya est la forme féminine ; elle ne s'accorde pas avec da, qui est masculin (on dirait di ghālya pour un objet féminin)."
      }
    ],
    "rule": "La phrase nominale n'a pas de verbe « être » au présent : da (sujet) + ghāli (attribut) suffit. L'adjectif s'accorde avec le démonstratif : da ghāli, di ghālya. L'intensif 9awi (du fos7a 9awiyy, « fort ») se place toujours après l'adjectif, à la place exacte où le marocain met bezzaf. Le ق (9) se prononce comme un coup de glotte (2) au Caire.",
    "tip": "Gardez le réflexe marocain de l'ordre des mots et changez seulement bezzaf en 9awi : ghāli 9awi."
  },
  {
    "id": "m2-05",
    "level": 1,
    "theme": "Transport",
    "fr": "Arrête-toi ici, s'il te plaît.",
    "answer": [
      {
        "eg": "u9af",
        "ar": "اقف",
        "gloss": "arrête-toi (à un homme)"
      },
      {
        "eg": "hina",
        "ar": "هنا",
        "gloss": "ici"
      },
      {
        "eg": "law sama7t",
        "ar": "لو سمحت",
        "gloss": "s'il te plaît (à un homme)"
      }
    ],
    "alternatives": [
      [
        "law sama7t",
        "u9af",
        "hina"
      ]
    ],
    "traps": [
      {
        "eg": "w9ef",
        "ar": "وقف",
        "why": "W9ef est l'impératif marocain ; au Caire, le même verbe se dit u9af, avec une autre voyelle."
      },
      {
        "eg": "hna",
        "ar": "هنا",
        "why": "Hna est la prononciation marocaine de « ici » ; au Caire, on garde la voyelle : hina."
      },
      {
        "eg": "3afāk",
        "ar": "عافاك",
        "why": "3afāk est le « s'il te plaît » marocain ; au Caire, on dit law sama7t."
      }
    ],
    "rule": "U9af est l'impératif masculin de wi9if (« s'arrêter », fos7a wa9afa, racine w-9-f, la même que le w9ef marocain) ; on dit u9afi à une femme. Le ق (9) se prononce comme un coup de glotte (2) au Caire. L'adverbe de lieu hina suit directement le verbe. Law sama7t (« si tu permets ») est la formule de politesse la plus courante au Caire et peut ouvrir ou fermer la phrase.",
    "tip": "Pensez « w9ef hna 3afāk » et dites « u9af hina law sama7t » : même racine, mais l'égyptien avale le w."
  },
  {
    "id": "m2-06",
    "level": 1,
    "theme": "Transport",
    "fr": "Tourne à droite ici.",
    "answer": [
      {
        "eg": "7awwid",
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
        "eg": "dūr",
        "ar": "دور",
        "why": "Dūr est le « tourne » marocain ; au Caire, pour une direction, on dit 7awwid."
      },
      {
        "eg": "līmen",
        "ar": "ليمن",
        "why": "Līmen est la « droite » marocaine ; au Caire, on dit yimīn."
      }
    ],
    "rule": "7awwid est l'impératif masculin du verbe 7awwid (« bifurquer »), très employé avec les chauffeurs ; on dit 7awwidi à une femme. La direction suit le verbe sans préposition : 7awwid yimīn, 7awwid chimāl, là où le marocain dit dūr 3la līmen. Attention : en égyptien, chimāl veut dire « gauche » (et non « nord » comme en fos7a).",
    "tip": "Oubliez 3la līmen et 3la līser : au Caire, c'est yimīn et chimāl, tout courts."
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
        "why": "Kāyn est le « il y a » marocain ; en égyptien, on dit fī."
      },
      {
        "eg": "hunā",
        "ar": "هنا",
        "why": "Hunā est la forme du fos7a ; au Caire, « ici » se dit hina."
      }
    ],
    "rule": "Fī (écrit فيه) signifie « il y a » et remplace le kāyn marocain ; il sert aussi pour la question, simplement avec l'intonation montante, sans le wāch marocain. Sa négation est mafīch (« il n'y a pas »), qui fusionne ma-, fī et -ch, comme makāynch. Le complément de lieu hina peut se placer au début ou à la fin.",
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
        "eg": "il-7ammām",
        "ar": "الحمام",
        "gloss": "les toilettes"
      }
    ],
    "alternatives": [
      [
        "il-7ammām",
        "fēn"
      ]
    ],
    "traps": [
      {
        "eg": "fīn",
        "ar": "فين",
        "why": "Fīn est le « où » marocain ; au Caire, la voyelle s'ouvre : fēn."
      },
      {
        "eg": "bīt l-mā",
        "ar": "بيت الما",
        "why": "Bīt l-mā (« la pièce de l'eau ») désigne les toilettes au Maroc ; au Caire, on dit il-7ammām."
      }
    ],
    "rule": "Le mot interrogatif fēn peut se placer au début (fēn il-7ammām ?) ou à la fin (il-7ammām fēn ?), et l'égyptien aime beaucoup la seconde place. L'article il- correspond au l- marocain et au al- du fos7a. 7ammām désigne à la fois la salle de bain et les toilettes.",
    "tip": "Au Caire, le 7ammām n'est pas le bain maure : c'est simplement la salle de bain ou les toilettes."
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
        "why": "Chnū est le « quoi » marocain ; en égyptien, on dit ēh, placé à la fin."
      },
      {
        "eg": "smītek",
        "ar": "سميتك",
        "why": "Smītek est le « ton nom » marocain ; au Caire, on dit ismak à un homme."
      }
    ],
    "rule": "L'égyptien laisse le mot interrogatif à la place de la réponse, c'est-à-dire à la fin : ismak ēh ? (« ton nom [est] quoi ? »), alors que le marocain met chnū en tête. Le suffixe -ak marque « ton » pour un homme et -ik pour une femme (ismik ēh ?). Pour vouvoyer une personne âgée, on dit ism 7aḍritak ēh ?",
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
        "why": "Fransa est la prononciation marocaine ; au Caire, on garde la voyelle : faransa."
      },
      {
        "eg": "jāy",
        "ar": "جاي",
        "why": "Jāy (« venant ») est marocain ; l'égyptien dirait gāy, et la phrase n'a de toute façon besoin d'aucun verbe."
      }
    ],
    "rule": "C'est une phrase nominale : sujet ana + complément min faransa, sans verbe « être » au présent, comme le marocain « ana mn fransa ». Comme il n'y a pas de verbe pour porter la personne, ana est ici obligatoire. L'adjectif de nationalité est faransāwi (« français »), formé avec le suffixe égyptien -āwi, là où le marocain dit fransāwi.",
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
        "why": "Makāynch est le « il n'y a pas » marocain ; en égyptien, on dit mafīch."
      },
      {
        "eg": "muchkil",
        "ar": "مشكل",
        "why": "Muchkil est la forme marocaine, masculine ; au Caire, on dit muchkila, au féminin."
      }
    ],
    "rule": "Mafīch est la négation de fī (« il y a ») : ma- + fī + -ch, sur le même modèle ma…ch que makāynch. Le nom suit sans article quand il est indéfini. Muchkila vient de la racine ch-k-l (« forme, complication »), la même qu'en fos7a et qu'en marocain.",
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
        "eg": "ta3bān",
        "ar": "تعبان",
        "gloss": "fatigué (masculin)"
      },
      {
        "eg": "9awi",
        "ar": "قوي",
        "gloss": "très"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "3iyyān",
        "ar": "عيان",
        "why": "3iyyān veut dire « fatigué » au Maroc, mais au Caire, 3ayyān veut dire « malade » : vous inquiéteriez votre interlocuteur."
      },
      {
        "eg": "bezzaf",
        "ar": "بزاف",
        "why": "Bezzaf est l'intensif marocain ; en égyptien, on dit 9awi après l'adjectif."
      }
    ],
    "rule": "Phrase nominale sans verbe : ana + l'adjectif ta3bān (racine t-3-b, « fatigue »), qui s'accorde avec le locuteur (ta3bān, ta3bāna, ta3bānīn). Sans verbe pour porter la personne, ana est obligatoire. L'intensif 9awi suit l'adjectif, à la place du bezzaf marocain. Attention : en égyptien, ta3bān peut aussi vouloir dire « pas bien, souffrant », selon le ton.",
    "tip": "Gardez 3ayyān pour la pharmacie : au Caire, « ana 3ayyān » veut dire « je suis malade »."
  },
  {
    "id": "m2-13",
    "level": 1,
    "theme": "Restaurant et café",
    "fr": "L'addition, s'il vous plaît (au serveur).",
    "answer": [
      {
        "eg": "il-7isāb",
        "ar": "الحساب",
        "gloss": "l'addition, le compte"
      },
      {
        "eg": "law sama7t",
        "ar": "لو سمحت",
        "gloss": "s'il vous plaît (à un homme)"
      }
    ],
    "alternatives": [
      [
        "law sama7t",
        "il-7isāb"
      ]
    ],
    "traps": [
      {
        "eg": "3afāk",
        "ar": "عافاك",
        "why": "3afāk est le « s'il te plaît » marocain ; au Caire, on dit law sama7t ou min faḍlak."
      },
      {
        "eg": "law sama7ti",
        "ar": "لو سمحتي",
        "why": "Law sama7ti s'adresse à une femme ; pour le serveur, on dit law sama7t."
      }
    ],
    "rule": "Il suffit de nommer la chose demandée avec l'article : il-7isāb (racine 7-s-b, « compter »), le même mot que le l-7sāb marocain. La formule de politesse peut précéder ou suivre. Law sama7t s'adresse à un homme, law sama7ti à une femme, et law sama7tu à un groupe.",
    "tip": "Chaque fois que 3afāk vous vient, dites law sama7t : c'est la même fonction."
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
        "eg": "nṣowwer",
        "ar": "نصور",
        "why": "Au Maroc, n- marque « je » (nṣowwer) ; au Caire, n- ou ni- marque « nous », et « je » se dit avec a- : aṣawwar."
      },
      {
        "eg": "n9der",
        "ar": "نقدر",
        "why": "N9der est le « je peux » marocain ; au Caire, on demande la permission avec mumkin, invariable."
      },
      {
        "eg": "wāch",
        "ar": "واش",
        "why": "Wāch est la particule interrogative marocaine ; en égyptien, l'intonation montante suffit."
      }
    ],
    "rule": "Mumkin (« possible ») introduit une demande polie et est suivi du verbe à l'inaccompli sans bi- : mumkin aṣawwar ? Il remplace « wāch n9der ». Le préfixe a- marque « je » (aṣawwar), ni- marque « nous » (niṣawwar) ; il dit déjà la personne, donc pas besoin de ana. Le verbe ṣawwar (« photographier ») vient de ṣūra, « image », comme le ṣowwer marocain.",
    "tip": "« Wāch n9der nṣowwer hna ? » se réduit au Caire à « mumkin aṣawwar hina ? »."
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
        "eg": "9awi",
        "ar": "قوي",
        "gloss": "très"
      },
      {
        "eg": "9allil",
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
        "eg": "n9eṣ",
        "ar": "نقص",
        "why": "N9eṣ est le « baisse » marocain ; au Caire, on dit 9allil."
      },
      {
        "eg": "chwiya",
        "ar": "شوية",
        "why": "Chwiya est la prononciation marocaine ; au Caire, on double le y : chwayya."
      },
      {
        "eg": "bezzaf",
        "ar": "بزاف",
        "why": "Bezzaf est l'intensif marocain ; en égyptien, on dit 9awi."
      }
    ],
    "rule": "La première partie est une phrase nominale (da ghāli 9awi), la seconde un impératif masculin. 9allil vient de la racine 9-l-l (« peu ») : c'est « rendre moins ». Le ق (9) se prononce comme un coup de glotte (2) au Caire. On dit 9allili à une vendeuse. Chwayya (« un peu ») se place après le verbe, comme en marocain.",
    "tip": "Au souk, ce duo « ghāli 9awi… 9allil chwayya » ouvre toujours la négociation, il ne la conclut jamais."
  },
  {
    "id": "m2-16",
    "level": 2,
    "theme": "Souk et prix",
    "fr": "Je te donnerai cent livres, dernier prix.",
    "answer": [
      {
        "eg": "7addīk",
        "ar": "حدّيك",
        "gloss": "je te donnerai (7a- + addīk)"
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
        "eg": "ā5ir kalām",
        "ar": "آخر كلام",
        "gloss": "dernier mot, dernier prix"
      }
    ],
    "alternatives": [
      [
        "ā5ir kalām",
        "7addīk",
        "miyya",
        "gnēh"
      ]
    ],
    "traps": [
      {
        "eg": "n3ṭīk",
        "ar": "نعطيك",
        "why": "N3ṭīk est le « je te donne » marocain ; en égyptien, « donner » se dit idda, et a- marque « je » : addīk."
      },
      {
        "eg": "ghādi",
        "ar": "غادي",
        "why": "Ghādi marque le futur au Maroc ; en égyptien, le futur se forme avec le préfixe 7a-."
      },
      {
        "eg": "derham",
        "ar": "درهم",
        "why": "Le derham est la monnaie marocaine ; en Égypte, on compte en gnēh (livre égyptienne)."
      }
    ],
    "rule": "Le futur se forme avec le préfixe 7a- devant l'inaccompli : 7a + addīk (« je te donne ») donne 7addīk, là où le marocain dit ghādi n3ṭīk. Le a- marque déjà « je » : inutile d'ajouter ana. Après miyya (« cent »), le nom reste au singulier : miyya gnēh. Ā5ir kalām (« dernier mot ») annonce votre ultime offre.",
    "tip": "« Ghādi n3ṭīk » devient un seul mot au Caire : « 7addīk »."
  },
  {
    "id": "m2-17",
    "level": 2,
    "theme": "Restaurant et café",
    "fr": "Nous voulons une table pour quatre, s'il vous plaît.",
    "answer": [
      {
        "eg": "3ayzīn",
        "ar": "عايزين",
        "gloss": "nous voulons"
      },
      {
        "eg": "ṭarabēza",
        "ar": "ترابيزة",
        "gloss": "table"
      },
      {
        "eg": "l-arba3a",
        "ar": "لأربعة",
        "gloss": "pour quatre"
      },
      {
        "eg": "law sama7t",
        "ar": "لو سمحت",
        "gloss": "s'il vous plaît (à un homme)"
      }
    ],
    "alternatives": [
      [
        "law sama7t",
        "3ayzīn",
        "ṭarabēza",
        "l-arba3a"
      ]
    ],
    "traps": [
      {
        "eg": "bghīna",
        "ar": "بغينا",
        "why": "Bghīna est le « nous voulons » marocain ; au Caire, on dit 3ayzīn."
      },
      {
        "eg": "dyāl",
        "ar": "ديال",
        "why": "Dyāl marque la possession en marocain ; il ne veut pas dire « pour », qui se dit li- en égyptien."
      },
      {
        "eg": "ṭābla",
        "ar": "طابلة",
        "why": "Ṭābla est la « table » marocaine ; au Caire, on dit ṭarabēza."
      }
    ],
    "rule": "Le participe 3āyiz prend la marque du pluriel -īn quand on parle pour un groupe : 3ayzīn. Comme c'est un participe, il ne porte pas la personne, mais le contexte suffit et i7na n'est pas nécessaire. La préposition li- (« pour ») se colle au nombre : l-arba3a. Ṭarabēza vient de l'italien et du grec trapeza, comme beaucoup de mots du quotidien égyptien.",
    "tip": "Au café, la ṭawla désigne le backgammon : ne la demandez pas pour vous asseoir."
  },
  {
    "id": "m2-18",
    "level": 2,
    "theme": "Restaurant et café",
    "fr": "Un thé à la menthe, s'il te plaît.",
    "answer": [
      {
        "eg": "wā7id",
        "ar": "واحد",
        "gloss": "un"
      },
      {
        "eg": "chāy",
        "ar": "شاي",
        "gloss": "thé"
      },
      {
        "eg": "bi-nna3nā3",
        "ar": "بالنعناع",
        "gloss": "à la menthe"
      },
      {
        "eg": "law sama7t",
        "ar": "لو سمحت",
        "gloss": "s'il te plaît (à un homme)"
      }
    ],
    "alternatives": [
      [
        "law sama7t",
        "wā7id",
        "chāy",
        "bi-nna3nā3"
      ]
    ],
    "traps": [
      {
        "eg": "atāy",
        "ar": "أتاي",
        "why": "Atāy est le thé marocain ; au Caire, le thé se dit chāy."
      },
      {
        "eg": "wā7da",
        "ar": "واحدة",
        "why": "Wā7da est féminin ; chāy est masculin, donc on dit wā7id chāy."
      }
    ],
    "rule": "Pour commander, l'égyptien met le nombre avant le nom : wā7id chāy, itnēn chāy. Le nombre s'accorde avec le nom (wā7id chāy, mais wā7da bīra). La préposition bi- (« avec ») se fond dans l'article : bi + in-na3nā3 donne bi-nna3nā3, l'équivalent de « atāy b na3na3 » au Maroc.",
    "tip": "Précisez « sukkar 5afīf » si vous voulez peu de sucre : le thé égyptien est aussi sucré qu'un atāy marocain."
  },
  {
    "id": "m2-19",
    "level": 2,
    "theme": "Transport",
    "fr": "Je veux aller à Gizeh, au compteur.",
    "answer": [
      {
        "eg": "3āyiz",
        "ar": "عايز",
        "gloss": "je veux (un homme parle)"
      },
      {
        "eg": "arū7",
        "ar": "أروح",
        "gloss": "que j'aille"
      },
      {
        "eg": "il-gīza",
        "ar": "الجيزة",
        "gloss": "Gizeh"
      },
      {
        "eg": "3ala l-3addād",
        "ar": "على العداد",
        "gloss": "au compteur"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "bghit",
        "ar": "بغيت",
        "why": "Bghit est le « je veux » marocain ; au Caire, on dit 3āyiz."
      },
      {
        "eg": "nmchi",
        "ar": "نمشي",
        "why": "Au Maroc, n- marque « je » ; au Caire, nimchi voudrait dire « nous allons ». Pour « que j'aille », on dit arū7."
      },
      {
        "eg": "il-jīza",
        "ar": "الجيزة",
        "why": "Au Caire, le ج se prononce g : on dit il-gīza."
      }
    ],
    "rule": "Après 3āyiz, le second verbe se met à l'inaccompli sans bi- : 3āyiz arū7 (« je veux que j'aille »), comme après mumkin, là où le marocain dit bghit nmchi. Le préfixe a- marque déjà « je », donc ana n'est pas nécessaire. Le verbe rā7, yirū7 (« aller ») n'a pas besoin de préposition devant le lieu : arū7 il-gīza.",
    "tip": "Dites « 3ala l-3addād » avant de monter : si le chauffeur refuse, fixez le prix avant le départ."
  },
  {
    "id": "m2-20",
    "level": 2,
    "theme": "Hôtel",
    "fr": "Vous avez une chambre libre ce soir ?",
    "answer": [
      {
        "eg": "3andoku",
        "ar": "عندكو",
        "gloss": "vous avez"
      },
      {
        "eg": "ōḍa",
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
        "why": "Au Maroc, bīt désigne la chambre ; au Caire, bēt veut dire « maison », et la chambre se dit ōḍa."
      },
      {
        "eg": "hād",
        "ar": "هاد",
        "why": "Hād est le démonstratif marocain, placé avant le nom ; au Caire, on dit di, après le nom : il-lēla di."
      },
      {
        "eg": "ghurfa",
        "ar": "غرفة",
        "why": "Ghurfa est le mot du fos7a ; à la réception d'un hôtel du Caire, on dit ōḍa."
      }
    ],
    "rule": "La possession se dit avec 3and + suffixe, comme en marocain : 3andi (« j'ai »), 3andak (« tu as »), 3andoku (« vous avez »), à la place du 3andkum marocain. Ōḍa (du turc oda) est féminin, donc l'adjectif prend -a : fāḍya. Le démonstratif égyptien se place après le nom défini : il-lēla di (« cette nuit »), là où le marocain dit had l-līla.",
    "tip": "Retenez le duo ōḍa fāḍya : fāḍi (« libre, vide ») sert aussi pour une table ou une place."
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
        "eg": "fi-l-ōḍa",
        "ar": "في الأوضة",
        "gloss": "dans la chambre"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "māchi",
        "ar": "ماشي",
        "why": "Māchi est la négation marocaine devant un nom ou un adjectif ; en égyptien, on dit mich."
      },
      {
        "eg": "5eddām",
        "ar": "خدّام",
        "why": "5eddām veut dire « qui marche, qui fonctionne » au Maroc ; au Caire, 5addām veut dire « domestique ». On dit chaghghāl."
      }
    ],
    "rule": "Chaghghāl est un participe (racine ch-gh-l, « travail ») et non un verbe conjugué : on le nie donc avec mich, et non avec ma…ch. Retenez la règle : mich devant un nom, un adjectif ou un participe (comme le māchi marocain), ma…ch autour d'un verbe conjugué. Le sujet il-wāy-fāy se place en tête de phrase.",
    "tip": "Remplacez « māchi 5eddām » par « mich chaghghāl » : la même phrase sert pour la clim (it-takyīf) ou la douche (id-duch)."
  },
  {
    "id": "m2-22",
    "level": 2,
    "theme": "Directions",
    "fr": "Le musée est loin d'ici ?",
    "answer": [
      {
        "eg": "il-mat7af",
        "ar": "المتحف",
        "gloss": "le musée"
      },
      {
        "eg": "bi3īd",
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
        "why": "Hna est la prononciation marocaine de « ici » ; au Caire, on dit hina."
      },
      {
        "eg": "wāch",
        "ar": "واش",
        "why": "Wāch est la particule interrogative marocaine ; en égyptien, la question ne se marque que par l'intonation."
      }
    ],
    "rule": "Phrase nominale sans verbe : sujet il-mat7af + attribut bi3īd, et la question ne se marque que par l'intonation, sans wāch. L'adjectif s'accorde avec le sujet : il-mat7af bi3īd, mais il-ma7aṭṭa bi3īda. Son contraire est 9urayyib (« tout près »), diminutif de 9arīb (« proche ») ; le ق (9) se prononce comme un coup de glotte (2) au Caire.",
    "tip": "Si on vous répond « 9urayyib », comptez quand même dix minutes : le « tout près » égyptien est généreux."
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
        "eg": "3ala ṭūl",
        "ar": "على طول",
        "gloss": "tout droit"
      },
      {
        "eg": "ba3dēn",
        "ar": "بعدين",
        "gloss": "ensuite"
      },
      {
        "eg": "7awwid",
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
        "why": "Sīr est le « va » marocain ; au Caire, on dit imchi."
      },
      {
        "eg": "nīchān",
        "ar": "نيشان",
        "why": "Nīchān est le « tout droit » marocain ; au Caire, on dit 3ala ṭūl."
      },
      {
        "eg": "līser",
        "ar": "ليسر",
        "why": "Līser est la « gauche » marocaine ; au Caire, on dit chimāl."
      }
    ],
    "rule": "Deux impératifs masculins s'enchaînent avec ba3dēn (« ensuite »). Imchi vient de machā (« marcher ») et 7awwid de 7awwid (« bifurquer ») ; au féminin, on dit imchi (même forme) et 7awwidi. 3ala ṭūl signifie « tout droit » mais aussi « tout de suite » selon le contexte. Attention : en marocain, mchi veut dire « va-t'en » ; au Caire, imchi indique simplement le chemin.",
    "tip": "Quand quelqu'un vous indique le chemin, guettez ces trois mots : 3ala ṭūl, yimīn, chimāl."
  },
  {
    "id": "m2-24",
    "level": 2,
    "theme": "Visites",
    "fr": "Le billet pour la Grande Pyramide, c'est combien ?",
    "answer": [
      {
        "eg": "tazkarit",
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
        "tazkarit",
        "il-haram",
        "il-akbar"
      ]
    ],
    "traps": [
      {
        "eg": "tazkara",
        "ar": "تذكرة",
        "why": "Tazkara est la forme isolée ; devant un nom complément, le -a devient -it : tazkarit il-haram."
      },
      {
        "eg": "dyāl",
        "ar": "ديال",
        "why": "Dyāl relie deux noms en marocain ; l'égyptien utilise ici l'annexion directe, sans mot de liaison."
      },
      {
        "eg": "bch7āl",
        "ar": "بشحال",
        "why": "Bch7āl est le « combien » marocain ; au Caire, on dit bi-kām."
      }
    ],
    "rule": "C'est une annexion (iḍāfa) comme en fos7a : le premier nom perd son article et le -a final devient -it au Caire (-at en fos7a), donc tazkarit il-haram (« le billet de la pyramide »), là où le marocain dirait l-biyyi dyāl l-hrem. L'adjectif il-akbar s'accorde avec il-haram et porte l'article. Bi-kām se place au début ou à la fin.",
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
        "eg": "nid5ul",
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
        "eg": "nd5lu",
        "ar": "ندخلو",
        "why": "Nd5lu est le « nous entrons » marocain (n-…-u) ; au Caire, « nous » se marque avec ni- seul : nid5ul."
      },
      {
        "eg": "n9edru",
        "ar": "نقدرو",
        "why": "N9edru est le « nous pouvons » marocain ; au Caire, on demande avec mumkin, invariable."
      },
      {
        "eg": "l-dā5el",
        "ar": "للداخل",
        "why": "L-dā5el est le « dedans » marocain ; au Caire, on dit guwwa."
      }
    ],
    "rule": "Après mumkin, le verbe se met à l'inaccompli sans bi- : mumkin nid5ul ? En égyptien, ni- marque « nous » sans terminaison -u, alors qu'en marocain le « nous » se forme avec n-…-u (nd5lu). Le préfixe porte déjà la personne : pas besoin de i7na. Guwwa (« dedans ») se place directement devant le nom, sans préposition.",
    "tip": "« Guwwa » et son contraire « barra » (« dehors », comme au Maroc) servent aussi au restaurant pour choisir sa table."
  },
  {
    "id": "m2-26",
    "level": 2,
    "theme": "Santé et imprévus",
    "fr": "S'il te plaît, où est la pharmacie la plus proche ?",
    "answer": [
      {
        "eg": "law sama7t",
        "ar": "لو سمحت",
        "gloss": "s'il te plaît (à un homme)"
      },
      {
        "eg": "fēn",
        "ar": "فين",
        "gloss": "où"
      },
      {
        "eg": "a9rab",
        "ar": "أقرب",
        "gloss": "la plus proche"
      },
      {
        "eg": "agza5āna",
        "ar": "أجزخانة",
        "gloss": "pharmacie"
      }
    ],
    "alternatives": [
      [
        "fēn",
        "a9rab",
        "agza5āna",
        "law sama7t"
      ]
    ],
    "traps": [
      {
        "eg": "fīn",
        "ar": "فين",
        "why": "Fīn est le « où » marocain ; au Caire, on dit fēn."
      },
      {
        "eg": "3afāk",
        "ar": "عافاك",
        "why": "3afāk est le « s'il te plaît » marocain ; au Caire, on dit law sama7t."
      }
    ],
    "rule": "Le superlatif se forme comme en fos7a avec le schème af3al placé avant le nom indéfini, sans article : a9rab agza5āna (« la plus proche pharmacie »). A9rab vient de la racine 9-r-b ; le ق (9) se prononce comme un coup de glotte (2) au Caire. Agza5āna est un mot d'origine turque ; on voit aussi « صيدلية » sur les enseignes.",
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
        "eg": "wag3āni",
        "ar": "واجعاني",
        "gloss": "me fait mal"
      },
      {
        "eg": "min",
        "ar": "من",
        "gloss": "depuis"
      },
      {
        "eg": "imbāri7",
        "ar": "امبارح",
        "gloss": "hier"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "kayḍerrni",
        "ar": "كيضرني",
        "why": "Kayḍerrni est le « me fait mal » marocain ; au Caire, on dit wag3āni."
      },
      {
        "eg": "kerchi",
        "ar": "كرشي",
        "why": "Kerchi est le « mon ventre » marocain ; au Caire, on dit baṭni."
      },
      {
        "eg": "l-bāra7",
        "ar": "البارح",
        "why": "L-bāra7 est le « hier » marocain ; au Caire, on dit imbāri7."
      }
    ],
    "rule": "L'égyptien dit « mon ventre me fait mal » : sujet baṭni + wag3āni (« qui me fait mal »), participe de la racine w-g-3 (« douleur », fos7a w-j-3) avec le suffixe -ni (« me »), là où le marocain conjugue un verbe (kayḍerrni). C'est une phrase nominale sans verbe conjugué, et wag3āni s'emploie tel quel avec toutes les parties du corps masculines (rāsi, baṭni). Min suivi d'un moment veut dire « depuis », comme le mn marocain.",
    "tip": "La même formule sert pour la tête : « rāsi wag3āni » (j'ai mal à la tête)."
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
        "eg": "gazā2iri",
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
        "why": "Kanskun est le présent marocain avec ka- ; au Caire, pour un état durable, on emploie le participe sākin."
      },
      {
        "eg": "jazā2iri",
        "ar": "جزائري",
        "why": "C'est la prononciation avec j ; au Caire, le ج se prononce g : gazā2iri."
      },
      {
        "eg": "f-fransa",
        "ar": "ففرانسا",
        "why": "F-fransa est la forme marocaine ; au Caire, on dit fi faransa, avec les voyelles."
      }
    ],
    "rule": "Aṣli gazā2iri est une phrase nominale (« mon origine [est] algérienne »). Bass est le « mais » égyptien courant, à la place du walākin marocain (il veut aussi dire « seulement » et « assez »). Pour un état durable, l'égyptien préfère le participe sākin, accordé en genre et en nombre (sākin, sakna, saknīn) mais pas en personne : c'est pourquoi ana est ici nécessaire, alors qu'il serait facultatif devant un verbe conjugué comme baskun.",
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
        "eg": "3amaltili",
        "ar": "عملتلي",
        "gloss": "tu m'as fait (tu me fais)"
      },
      {
        "eg": "si3r",
        "ar": "سعر",
        "gloss": "prix"
      },
      {
        "eg": "kwayyis",
        "ar": "كويس",
        "gloss": "bon"
      },
      {
        "eg": "7ā5ud",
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
        "7ā5ud",
        "itnēn",
        "law",
        "3amaltili",
        "si3r",
        "kwayyis"
      ]
    ],
    "traps": [
      {
        "eg": "jūj",
        "ar": "جوج",
        "why": "Jūj est le « deux » marocain ; au Caire, on dit itnēn."
      },
      {
        "eg": "mezyān",
        "ar": "مزيان",
        "why": "Mezyān est le « bon » marocain ; au Caire, on dit kwayyis."
      },
      {
        "eg": "ghādi",
        "ar": "غادي",
        "why": "Ghādi marque le futur au Maroc ; en égyptien, le futur se forme avec 7a- : 7ā5ud."
      }
    ],
    "rule": "Après law (« si »), l'égyptien met le verbe à l'accompli même pour une condition future : law 3amaltili (« si tu me fais »), comme le ila marocain suivi de l'accompli. Le suffixe -li (« pour moi ») se colle au verbe : 3amalt + li. La conséquence est au futur avec 7a- : 7a + ā5ud donne 7ā5ud (« je prendrai »), le a- disant déjà « je », sans ana. Les deux propositions peuvent s'inverser.",
    "tip": "Proposer d'acheter deux pièces est l'argument le plus efficace pour faire baisser le prix au 5ān il-5alīli."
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
        "eg": "7ilw",
        "ar": "حلو",
        "gloss": "bon, délicieux"
      },
      {
        "eg": "9awi",
        "ar": "قوي",
        "gloss": "très"
      },
      {
        "eg": "tislam",
        "ar": "تسلم",
        "gloss": "que soit préservée"
      },
      {
        "eg": "īdak",
        "ar": "إيدك",
        "gloss": "ta main (à un homme)"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "kānit",
        "ar": "كانت",
        "why": "Kānit est la forme féminine ; il-akl est masculin, donc on dit kān."
      },
      {
        "eg": "bnīn",
        "ar": "بنين",
        "why": "Bnīn est le « délicieux » marocain ; au Caire, on dit 7ilw."
      },
      {
        "eg": "bezzaf",
        "ar": "بزاف",
        "why": "Bezzaf est l'intensif marocain ; en égyptien, on dit 9awi."
      }
    ],
    "rule": "Au passé, la phrase nominale prend le verbe kān (« était »), qui s'accorde avec le sujet : il-akl kān, il-akla kānit, comme kān et kānt en marocain. 7ilw veut dire « doux, beau, bon » et s'emploie pour tout ce qui plaît. Tislam īdak est un souhait à l'inaccompli : « que ta main soit préservée » ; on dit tislam īdik à une femme. Il remplace le marocain tbārk allāh 3lik.",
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
        "gloss": "je, moi (facultatif)"
      },
      {
        "eg": "7arū7",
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
        "eg": "is-sā3a sitta",
        "ar": "الساعة ستة",
        "gloss": "à six heures"
      },
      {
        "eg": "iṣ-ṣub7",
        "ar": "الصبح",
        "gloss": "le matin"
      }
    ],
    "alternatives": [
      [
        "bukra",
        "ana",
        "7arū7",
        "il-maṭār",
        "is-sā3a sitta",
        "iṣ-ṣub7"
      ]
    ],
    "optional": [
      "ana"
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
        "why": "Ghādi marque le futur au Maroc ; en égyptien, le futur se forme avec le préfixe 7a- : 7arū7."
      },
      {
        "eg": "ṣ-ṣbā7",
        "ar": "الصباح",
        "why": "Ṣ-ṣbā7 est le « matin » marocain ; au Caire, on dit iṣ-ṣub7 après l'heure."
      }
    ],
    "rule": "Le futur égyptien se forme avec 7a- devant l'inaccompli : 7a + arū7 donne 7arū7 (« j'irai »), là où le marocain dit ghādi nmchi. Le a- dit déjà « je » : ana est facultatif et ne sert qu'à insister (bukra 7arū7 il-maṭār suffit). Le verbe rā7 se construit sans préposition devant le lieu. L'heure se dit is-sā3a + nombre (is-sā3a sitta), suivie de iṣ-ṣub7 ou bil-lēl pour préciser.",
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
        "eg": "i7na",
        "ar": "إحنا",
        "gloss": "nous"
      },
      {
        "eg": "ray7īn",
        "ar": "رايحين",
        "gloss": "allant (participe pluriel)"
      },
      {
        "eg": "5ān il-5alīli",
        "ar": "خان الخليلي",
        "gloss": "le souk Khan el-Khalili"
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
        "eg": "7na",
        "ar": "حنا",
        "why": "7na est le « nous » marocain ; au Caire, on dit i7na."
      },
      {
        "eg": "na7nu",
        "ar": "نحن",
        "why": "Na7nu est le « nous » du fos7a ; il sonne très littéraire au Caire."
      },
      {
        "eg": "bch7āl",
        "ar": "بشحال",
        "why": "Bch7āl est le « combien » marocain ; au Caire, on dit bi-kām."
      }
    ],
    "rule": "Pour un déplacement en cours ou imminent, l'égyptien emploie le participe rāyi7 (« allant »), au pluriel ray7īn, plutôt que le verbe conjugué, comme le marocain māchyīn. Ce participe s'accorde en nombre mais ne dit pas la personne (ray7īn vaut pour nous, vous ou ils) : i7na précise donc qui part et reste nécessaire. Ya usṭa (« maître, patron ») est l'appel normal d'un chauffeur ou d'un artisan. Il-mechwār bi-kām ? est une seconde phrase nominale, avec bi-kām à la fin.",
    "tip": "Avec un taxi sans compteur, faites toujours dire le prix du mechwār avant de monter."
  },
  {
    "id": "m2-33",
    "level": 3,
    "theme": "Hôtel",
    "fr": "Nous voudrions une chambre double pour deux nuits, avec le petit-déjeuner.",
    "answer": [
      {
        "eg": "3ayzīn",
        "ar": "عايزين",
        "gloss": "nous voulons"
      },
      {
        "eg": "ōḍa",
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
        "why": "Bghīna est le « nous voulons » marocain ; au Caire, on dit 3ayzīn."
      },
      {
        "eg": "jūj lyāli",
        "ar": "جوج ليالي",
        "why": "Le marocain compte avec jūj + pluriel ; l'égyptien garde le duel : lēltēn."
      },
      {
        "eg": "l-fṭūr",
        "ar": "الفطور",
        "why": "L-fṭūr est le petit-déjeuner marocain ; au Caire, on dit il-fiṭār, ici fondu avec bi- : bi-l-fiṭār."
      }
    ],
    "rule": "Le participe 3āyiz prend le pluriel 3ayzīn parce qu'on parle à deux ; il remplace bghīna. Pour « deux » choses, l'égyptien garde le duel en -ēn (lēla donne lēltēn) au lieu de dire jūj + pluriel comme en marocain. Li-mudda (« pour une durée de ») introduit la durée, et bi- (« avec ») se fond dans l'article : bi-l-fiṭār.",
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
        "eg": "fi ōḍti",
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
        "eg": "tib3at",
        "ar": "تبعت",
        "gloss": "que tu envoies (au réceptionniste)"
      },
      {
        "eg": "7add",
        "ar": "حد",
        "gloss": "quelqu'un"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "l-klīma",
        "ar": "الكليما",
        "why": "L-klīma est le mot marocain venu du français ; au Caire, on dit it-takyīf."
      },
      {
        "eg": "tṣifeṭ",
        "ar": "تصيفط",
        "why": "Tṣifeṭ est le « tu envoies » marocain ; au Caire, on dit tib3at."
      },
      {
        "eg": "5eddām",
        "ar": "خدّام",
        "why": "5eddām veut dire « qui fonctionne » au Maroc ; au Caire, 5addām veut dire « domestique ». On dit chaghghāl."
      }
    ],
    "rule": "La première partie est nominale : sujet it-takyīf + négation mich + participe chaghghāl, car mich nie les participes, comme le māchi marocain. Ōḍa devient ōḍt- devant un suffixe, d'où ōḍti (« ma chambre »). Après mumkin, le verbe est à l'inaccompli sans bi- avec le préfixe ti- pour « tu » : tib3at, qui dit déjà la personne. 7add (« quelqu'un ») remplace le chi wā7ed marocain et donne aussi ma7addich (« personne »).",
    "tip": "En été, cette phrase est la plus utile de l'hôtel : appelez la réception plutôt que de descendre."
  },
  {
    "id": "m2-35",
    "level": 3,
    "theme": "Directions",
    "fr": "Excusez-moi, comment je vais à la place Tahrir ? C'est tout près ?",
    "answer": [
      {
        "eg": "law sama7t",
        "ar": "لو سمحت",
        "gloss": "excusez-moi (à un homme)"
      },
      {
        "eg": "arū7",
        "ar": "أروح",
        "gloss": "je vais"
      },
      {
        "eg": "midān it-ta7rīr",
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
        "eg": "9urayyib",
        "ar": "قريّب",
        "gloss": "tout près"
      }
    ],
    "alternatives": [
      [
        "law sama7t",
        "izzāy",
        "arū7",
        "midān it-ta7rīr",
        "huwwa",
        "9urayyib"
      ]
    ],
    "traps": [
      {
        "eg": "kīfāch",
        "ar": "كيفاش",
        "why": "Kīfāch est le « comment » marocain ; au Caire, on dit izzāy."
      },
      {
        "eg": "nmchi",
        "ar": "نمشي",
        "why": "Au Maroc, n- marque « je » ; au Caire, nimchi voudrait dire « nous allons ». Pour « je vais », on dit arū7."
      },
      {
        "eg": "wāch",
        "ar": "واش",
        "why": "Wāch est la particule interrogative marocaine ; en égyptien, l'intonation suffit : huwwa 9urayyib ?"
      }
    ],
    "rule": "Le mot interrogatif izzāy peut rester à la fin (arū7 midān it-ta7rīr izzāy ?) ou passer en tête, les deux sont naturels, alors que le marocain met kīfāch en tête. Arū7 est l'inaccompli sans bi-, car on demande un moyen et non une habitude ; son a- dit déjà « je ». Huwwa reprend midān comme sujet de la seconde question, qui est nominale. 9urayyib est le diminutif de 9arīb (racine 9-r-b) ; le ق (9) se prononce comme un coup de glotte (2) au Caire.",
    "tip": "Remplacez simplement le lieu : « arū7 il-mat7af il-maṣri izzāy ? » fonctionne pour tout le Caire."
  },
  {
    "id": "m2-36",
    "level": 3,
    "theme": "Visites",
    "fr": "S'il te plaît, demain le musée ouvrira à quelle heure ?",
    "answer": [
      {
        "eg": "law sama7t",
        "ar": "لو سمحت",
        "gloss": "s'il te plaît (à un homme)"
      },
      {
        "eg": "il-mat7af",
        "ar": "المتحف",
        "gloss": "le musée"
      },
      {
        "eg": "7ayifta7",
        "ar": "حيفتح",
        "gloss": "ouvrira (il)"
      },
      {
        "eg": "is-sā3a",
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
        "il-mat7af",
        "7ayifta7",
        "is-sā3a",
        "kām",
        "bukra",
        "law sama7t"
      ]
    ],
    "traps": [
      {
        "eg": "y7ell",
        "ar": "يحل",
        "why": "Y7ell est le « il ouvre » marocain ; au Caire, on dit yifta7, ici au futur : 7ayifta7."
      },
      {
        "eg": "fū9āch",
        "ar": "فوقاش",
        "why": "Fū9āch est le « quand, à quelle heure » marocain ; au Caire, on dit is-sā3a kām."
      },
      {
        "eg": "ghedda",
        "ar": "غدا",
        "why": "Ghedda est le « demain » marocain ; au Caire, on dit bukra."
      }
    ],
    "rule": "Le futur se forme avec 7a- + l'inaccompli de la 3e personne : 7a + yifta7 donne 7ayifta7 (« il ouvrira »), là où le marocain dit ghādi y7ell. « À quelle heure ? » se dit is-sā3a kām ?, avec kām placé après le nom, à la place de la réponse. Le verbe fata7, yifta7 vient de la même racine f-t-7 qu'en fos7a.",
    "tip": "La réponse suit le même moule : « is-sā3a tis3a » (à neuf heures)."
  },
  {
    "id": "m2-37",
    "level": 3,
    "theme": "Visites",
    "fr": "Je veux un guide qui parle français pour visiter les temples.",
    "answer": [
      {
        "eg": "3āyiz",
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
        "eg": "3achān",
        "ar": "عشان",
        "gloss": "pour, afin de"
      },
      {
        "eg": "azūr",
        "ar": "أزور",
        "gloss": "que je visite"
      },
      {
        "eg": "il-ma3ābid",
        "ar": "المعابد",
        "gloss": "les temples"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "bāch",
        "ar": "باش",
        "why": "Bāch est le « pour que » marocain ; au Caire, on dit 3achān."
      },
      {
        "eg": "kayhḍer",
        "ar": "كيهضر",
        "why": "Kayhḍer est le « il parle » marocain avec ka- ; au Caire, le présent courant prend bi- : biyitkallim."
      },
      {
        "eg": "nzūr",
        "ar": "نزور",
        "why": "Au Maroc, n- marque « je » ; au Caire, nizūr voudrait dire « nous visitons ». Pour « que je visite », on dit azūr."
      }
    ],
    "rule": "Biyitkallim est le présent courant : bi- + yitkallim (« il parle »), là où le marocain emploie ka- (kayhḍer). Il qualifie directement murchid, car l'égyptien n'a pas besoin de relatif après un nom indéfini. 3achān (« pour que ») est suivi de l'inaccompli sans bi- : 3achān azūr, avec a- pour « je », sans ana. Faransāwi prend le suffixe égyptien -āwi.",
    "tip": "À Louxor, les guides francophones existent : demandez-les la veille à l'hôtel."
  },
  {
    "id": "m2-38",
    "level": 3,
    "theme": "Santé et imprévus",
    "fr": "J'ai perdu mon passeport, où est le commissariat ?",
    "answer": [
      {
        "eg": "ḍayya3t",
        "ar": "ضيّعت",
        "gloss": "j'ai perdu"
      },
      {
        "eg": "il-basbōr",
        "ar": "الباسبور",
        "gloss": "le passeport"
      },
      {
        "eg": "bitā3i",
        "ar": "بتاعي",
        "gloss": "le mien, mon"
      },
      {
        "eg": "fēn",
        "ar": "فين",
        "gloss": "où"
      },
      {
        "eg": "9ism",
        "ar": "قسم",
        "gloss": "le poste de (annexion)"
      },
      {
        "eg": "ich-churṭa",
        "ar": "الشرطة",
        "gloss": "la police"
      }
    ],
    "alternatives": [],
    "traps": [
      {
        "eg": "dyāli",
        "ar": "ديالي",
        "why": "Dyāli est le possessif marocain ; au Caire, on dit bitā3i."
      },
      {
        "eg": "l-kumīsāriya",
        "ar": "الكوميسارية",
        "why": "L-kumīsāriya est le mot marocain venu du français ; au Caire, on dit 9ism ich-churṭa."
      },
      {
        "eg": "fīn",
        "ar": "فين",
        "why": "Fīn est le « où » marocain ; au Caire, on dit fēn."
      }
    ],
    "rule": "Ḍayya3t est l'accompli à la 1re personne du verbe ḍayya3 (« perdre ») : la terminaison -t dit déjà « je », sans ana, comme dans le ḍiyya3t marocain. La possession se dit avec bitā3 placé après le nom défini : il-basbōr bitā3i (« le passeport à moi »), exactement comme dyāli en marocain. 9ism ich-churṭa est une annexion (« le poste de la police ») ; le ق (9) se prononce comme un coup de glotte (2) au Caire.",
    "tip": "Gardez une photo de votre passeport dans votre téléphone : le 9ism et le consulat la demanderont."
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
        "gloss": "je, moi (facultatif)"
      },
      {
        "eg": "ma batkallimch",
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
    "optional": [
      "ana"
    ],
    "traps": [
      {
        "eg": "kanfhem",
        "ar": "كنفهم",
        "why": "Kanfhem est le « je comprends » marocain avec ka- ; au Caire, on dit bafham."
      },
      {
        "eg": "ma kanhḍerch",
        "ar": "ماكنهضرش",
        "why": "Ma kanhḍerch est le « je ne parle pas » marocain ; au Caire, on dit ma batkallimch."
      },
      {
        "eg": "mezyān",
        "ar": "مزيان",
        "why": "Mezyān est le « bien » marocain ; au Caire, on dit kwayyis."
      }
    ],
    "rule": "Le présent égyptien se forme avec bi- + a- pour « je », ce qui donne ba- : bafham, batkallim, là où le marocain met ka- + n- (kanfhem). Ce ba- dit déjà « je » : ana est facultatif et ne sert qu'à insister. La négation d'un verbe conjugué encadre le verbe avec ma…ch, comme en marocain : ma batkallimch. L'adverbe kwayyis (« bien ») se place après le complément, et bass (« mais ») relie les deux propositions.",
    "tip": "Retenez l'échange de préfixes : le kan- marocain devient ba- au Caire (kanfhem → bafham)."
  },
  {
    "id": "m2-40",
    "level": 3,
    "theme": "Politesse",
    "fr": "Pardon, je suis en retard parce que je n'ai pas trouvé de taxi.",
    "answer": [
      {
        "eg": "āsif",
        "ar": "آسف",
        "gloss": "désolé (un homme parle)"
      },
      {
        "eg": "it2a55art",
        "ar": "اتأخرت",
        "gloss": "je me suis mis en retard"
      },
      {
        "eg": "3achān",
        "ar": "عشان",
        "gloss": "parce que"
      },
      {
        "eg": "ma la9itch",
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
        "eg": "sma7 liya",
        "ar": "سمح ليا",
        "why": "Sma7 liya est le « pardon » marocain ; en Égypte, on dit āsif ou law sama7t selon le contexte."
      },
      {
        "eg": "7īt",
        "ar": "حيت",
        "why": "7īt est le « parce que » marocain ; en égyptien, il se dit 3achān (ou 3alachān)."
      },
      {
        "eg": "ma jbertch",
        "ar": "ما جبرتش",
        "why": "Ma jbertch est le « je n'ai pas trouvé » marocain ; au Caire, on dit ma la9itch."
      }
    ],
    "rule": "Āsif est un participe accordé avec le locuteur (āsif pour un homme, asfa pour une femme). It2a55art est l'accompli de it2a55ar (« être en retard », verbe réfléchi ou intransitif de forme V, it- au Caire et ta- en fos7a), à la place du t3eṭṭelt marocain : le -t final dit déjà « je », donc ana ne sert qu'à insister (āsif, ana it2a55art). Ma la9itch est la négation ma…ch autour de l'accompli la9ēt (« j'ai trouvé », racine l-9-y), dont le ē se raccourcit en i devant -ch ; le ق (9) se prononce comme un coup de glotte (2) au Caire. 3achān sert à la fois de « pour » et de « parce que ».",
    "tip": "Au Caire, le retard est souvent excusé d'un « ma3lēch » : répondez-le aussi quand on vous fait attendre."
  }
];
