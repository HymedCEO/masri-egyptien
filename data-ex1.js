// Exercice 1 — « De l'algérien à l'égyptien »
// QCM : une phrase en darija algérien, choisir l'équivalent en égyptien du Caire.
window.EX1 = [
  // ───────────── Niveau 1 : mots isolés ─────────────
  {
    id: "e1-01",
    theme: "Politesse",
    dz: "Wah.",
    dzAr: "واه",
    fr: "Oui.",
    options: [
      { eg: "Aywa.", egAr: "أيوه", ok: true, why: "Aywa est le « oui » standard du Caire, poli et compris partout. Vous pouvez l'employer avec un serveur comme avec un policier." },
      { eg: "Wah.", egAr: "واه", ok: false, why: "Wah n'existe pas pour dire « oui » au Caire. Un Égyptien l'entendra comme une simple exclamation et attendra la vraie réponse." },
      { eg: "Iyyeh.", egAr: "إيه", ok: false, why: "Iyyeh est un « oui » maghrébin. En égyptien, il ressemble à ēh, qui veut dire « quoi ? » : votre interlocuteur croira que vous n'avez pas entendu." }
    ],
    rule: "Au Caire, « oui » se dit aywa (familier : āh) et « non » se dit laʾ, avec un coup de glotte final là où le fos7a dit lā. Le ʾ final de laʾ est important : il rend le refus net et naturel. Le « oui » maghrébin (wah, iyyeh) n'est pas utilisé en Égypte."
  },
  {
    id: "e1-02",
    theme: "Politesse",
    dz: "Saḥḥa.",
    dzAr: "صحة",
    fr: "Merci.",
    options: [
      { eg: "Chukran.", egAr: "شكراً", ok: true, why: "Chukran est le merci universel en Égypte. On peut le renforcer avec chukran gazīlan (merci beaucoup)." },
      { eg: "Saḥḥa.", egAr: "صحة", ok: false, why: "Un Égyptien entendra ṣiḥḥa, « la santé », et non un remerciement. Il comprendra peut-être que vous trinquez ou parlez de santé." },
      { eg: "Yaʿṭīk iṣ-ṣaḥḥa.", egAr: "يعطيك الصحة", ok: false, why: "Cette formule de remerciement est maghrébine et ne s'emploie pas au Caire. On vous comprendra peut-être par le contexte, mais on vous identifiera tout de suite comme étranger." }
    ],
    rule: "Chukran vient de la racine ش-ك-ر (remercier), comme le fos7a chukran et l'adjectif mutachakkir / mutachakkira (« reconnaissant(e) »), très courant en Égypte. On répond ʿafwan (« de rien »). Le saḥḥa algérien vient de la racine ص-ح-ح (santé) et n'a pas ce sens de remerciement en Égypte."
  },
  {
    id: "e1-03",
    theme: "Questions",
    dz: "Win ?",
    dzAr: "وين؟",
    fr: "Où ?",
    options: [
      { eg: "Fēn ?", egAr: "فين؟", ok: true, why: "Fēn est le mot égyptien pour « où ». Il se place souvent en fin de phrase : il-matḥaf fēn ? (« le musée, il est où ? »)." },
      { eg: "Win ?", egAr: "وين؟", ok: false, why: "Win est compris parce qu'il ressemble au wēn levantin, mais il n'est pas égyptien. Il trahit immédiatement l'accent étranger." },
      { eg: "Ayna ?", egAr: "أين؟", ok: false, why: "Ayna est du fos7a pur. On vous comprendra, mais cela sonne comme un journal télévisé ou un texte religieux." }
    ],
    rule: "Fēn est une contraction de fī ayn (« dans quel lieu »), alors que l'algérien win vient de wa-ayn. En égyptien, le mot interrogatif se met volontiers à la fin : il-ḥammām fēn ? Pour « d'où », on dit minēn."
  },
  {
    id: "e1-04",
    theme: "Questions",
    dz: "Waqtāch ?",
    dzAr: "وقتاش؟",
    fr: "Quand ?",
    options: [
      { eg: "Imta ?", egAr: "إمتى؟", ok: true, why: "Imta est le « quand » égyptien. On dit par exemple il-ʾaṭr biyʾūm imta ? (« le train part quand ? »)." },
      { eg: "Waqtāch ?", egAr: "وقتاش؟", ok: false, why: "Waqtāch est purement maghrébin et un Égyptien ne le reconnaîtra pas. De plus, le q se prononce ʾ au Caire, ce qui rend le mot doublement étranger." },
      { eg: "Matā ?", egAr: "متى؟", ok: false, why: "Matā est la forme du fos7a. Elle est comprise, mais personne ne l'emploie dans la conversation au Caire." }
    ],
    rule: "Imta dérive directement du fos7a matā, avec une voyelle ajoutée devant. L'algérien a construit son mot autrement, à partir de waqt (« temps », racine و-ق-ت) + ach (« quoi »). En égyptien, imta se place souvent en fin de phrase."
  },
  {
    id: "e1-05",
    theme: "Questions",
    dz: "Wāch ?",
    dzAr: "واش؟",
    fr: "Quoi ?",
    options: [
      { eg: "Ēh ?", egAr: "إيه؟", ok: true, why: "Ēh est le « quoi » égyptien. On l'utilise seul (ēh ?) ou en fin de phrase : ismak ēh ? (« tu t'appelles comment ? »)." },
      { eg: "Wāch ?", egAr: "واش؟", ok: false, why: "Wāch n'existe pas en égyptien comme mot interrogatif. Il peut même évoquer wichch (وش), qui veut dire « visage » au Caire." },
      { eg: "Chnū ?", egAr: "شنو؟", ok: false, why: "Chnū est marocain (et du Golfe). Il ne sera pas compris naturellement au Caire." }
    ],
    rule: "L'égyptien ēh et l'algérien wāch viennent tous deux de la même expression du fos7a ayy chayʾ (« quelle chose »), qui a évolué différemment. En égyptien, ēh se place en général après ce qu'il interroge : da ēh ? (« c'est quoi, ça ? »). Attention : ēh ressemble au « oui » maghrébin iyyeh, d'où des quiproquos fréquents."
  },
  {
    id: "e1-06",
    theme: "Questions",
    dz: "ʿLāch ?",
    dzAr: "علاش؟",
    fr: "Pourquoi ?",
    options: [
      { eg: "Lēh ?", egAr: "ليه؟", ok: true, why: "Lēh est le « pourquoi » égyptien, formé de li- (« pour ») + ēh (« quoi »). C'est littéralement « pour quoi ? »." },
      { eg: "ʿLāch ?", egAr: "علاش؟", ok: false, why: "ʿLāch (ʿala + ach) est maghrébin et n'est pas utilisé en Égypte. Votre interlocuteur risque de ne pas comprendre la question." },
      { eg: "Limādhā ?", egAr: "لماذا؟", ok: false, why: "Limādhā est du fos7a soutenu. Il est compris, mais il sonne comme un discours officiel." }
    ],
    rule: "L'égyptien construit « pourquoi » avec li- + ēh, comme le fos7a limādhā (li- + mādhā). L'algérien utilise ʿala + ach, avec une autre préposition. Retenez la logique : ēh (quoi), lēh (pourquoi), fēn (où), imta (quand), izzāy (comment), mīn (qui)."
  },
  {
    id: "e1-07",
    theme: "Chiffres",
    dz: "Zouj.",
    dzAr: "زوج",
    fr: "Deux.",
    options: [
      { eg: "Itnēn.", egAr: "اتنين", ok: true, why: "Itnēn est le chiffre 2 en égyptien. C'est le fos7a ithnān, avec le ث prononcé t." },
      { eg: "Zōg.", egAr: "زوج", ok: false, why: "En égyptien, zōg (ou gōz) désigne d'abord un mari ou une paire, et ne sert pas à compter. Dire zōg pour « deux » provoquera au mieux un sourire." },
      { eg: "Ithnān.", egAr: "اثنان", ok: false, why: "Ithnān est la forme du fos7a avec le th anglais. Elle est comprise, mais elle sonne livresque." }
    ],
    rule: "Le fos7a ithnān (racine ث-ن-ي) devient itnēn en égyptien, car le ث se prononce t dans les mots courants. L'algérien zouj vient de la racine ز-و-ج (paire, époux). Devant un nom, l'égyptien utilise plutôt le duel en -ēn : lēltēn (deux nuits), mitēn (deux cents)."
  },
  {
    id: "e1-08",
    theme: "Restaurant",
    dz: "L-ma.",
    dzAr: "الما",
    fr: "L'eau.",
    options: [
      { eg: "Il-mayya.", egAr: "المية", ok: true, why: "Mayya est le mot égyptien pour l'eau. Au restaurant, on dit mayya maʿdaniyya pour de l'eau minérale." },
      { eg: "L-ma.", egAr: "الما", ok: false, why: "Ma n'est pas le mot égyptien pour l'eau. Il se confond en plus avec la négation ma-, ce qui rend la phrase ambiguë." },
      { eg: "Il-māʾ.", egAr: "الماء", ok: false, why: "Māʾ est la forme du fos7a. On la lit sur les étiquettes, mais on ne la dit pas à un serveur." }
    ],
    rule: "L'égyptien mayya vient de la même racine que le fos7a māʾ et son pluriel miyāh (racine م-و-ه / م-ي-ه). C'est un nom féminin : on dit il-mayya sukhna (l'eau est chaude) et il-mayya sāʾʿa (l'eau est froide). L'algérien a gardé la forme courte l-ma."
  },
  {
    id: "e1-09",
    theme: "Transport",
    dz: "Ṭōmōbīl.",
    dzAr: "طوموبيل",
    fr: "Une voiture.",
    options: [
      { eg: "ʿArabiyya.", egAr: "عربية", ok: true, why: "ʿArabiyya est le mot courant pour une voiture au Caire. Un taxi se dit taks ou taksi." },
      { eg: "Ṭōmōbīl.", egAr: "طوموبيل", ok: false, why: "Ṭōmōbīl est un emprunt au français typique de l'Algérie. Un Égyptien moyen ne le comprendra pas." },
      { eg: "Sayyāra.", egAr: "سيارة", ok: false, why: "Sayyāra est le mot du fos7a et du Golfe. Il est compris et s'écrit sur les panneaux, mais au Caire on dit ʿarabiyya à l'oral." }
    ],
    rule: "ʿArabiyya vient de ʿaraba (charrette, de l'ottoman araba), et l'égyptien a gardé ce mot pour la voiture moderne. L'algérien a emprunté le français automobile. Pour héler un taxi, il suffit de dire taks ! puis la destination."
  },
  {
    id: "e1-10",
    theme: "Hôtel",
    dz: "Bīt.",
    dzAr: "بيت",
    fr: "Une chambre.",
    options: [
      { eg: "Ōḍa.", egAr: "أوضة", ok: true, why: "Ōḍa est le mot égyptien pour une pièce ou une chambre d'hôtel. On dit ōḍa li-chakhṣēn pour une chambre double." },
      { eg: "Bēt.", egAr: "بيت", ok: false, why: "En égyptien, bēt veut dire « maison », pas « chambre ». Le réceptionniste croira que vous parlez de votre maison." },
      { eg: "Ghurfa.", egAr: "غرفة", ok: false, why: "Ghurfa est le mot du fos7a, celui qu'on lit sur les sites de réservation. À l'oral, on dit ōḍa." }
    ],
    rule: "Ōḍa vient du turc oda, hérité de l'époque ottomane, et se prononce avec un ḍ emphatique. Le bēt égyptien (بيت, racine ب-ي-ت) correspond au bayt du fos7a et garde son sens de « maison ». En algérien, bīt a glissé vers le sens de « pièce »."
  },
  {
    id: "e1-11",
    theme: "Directions",
    dz: "Nīchān.",
    dzAr: "نيشان",
    fr: "Tout droit.",
    options: [
      { eg: "ʿAla ṭūl.", egAr: "على طول", ok: true, why: "ʿAla ṭūl est l'expression égyptienne pour « tout droit ». Elle veut aussi dire « tout de suite », selon le contexte." },
      { eg: "Nīchān.", egAr: "نيشان", ok: false, why: "Au Caire, nīchān désigne une décoration ou une cible, pas une direction. Le chauffeur ne comprendra pas où aller." },
      { eg: "Qbālek.", egAr: "قبالك", ok: false, why: "Qbālek (« en face de toi ») est algérien. Un Égyptien dirait ʾuddāmak (« devant toi »)." }
    ],
    rule: "ʿAla ṭūl vient de la racine ط-و-ل (longueur) : « dans le sens de la longueur ». Les autres repères utiles sont yimīn (droite), chimāl (gauche), ʾuddām (devant) et wara (derrière). Le ق de qbāl devient ʾ au Caire, et on emploie ʾuddām à la place."
  },
  {
    id: "e1-12",
    theme: "Chiffres",
    dz: "Khmasṭāch.",
    dzAr: "خمسطاش",
    fr: "Quinze.",
    options: [
      { eg: "Khamastāchar.", egAr: "خمستاشر", ok: true, why: "Khamastāchar est le 15 égyptien. Les nombres de 11 à 19 gardent un -ar final en égyptien." },
      { eg: "Khmasṭāch.", egAr: "خمسطاش", ok: false, why: "C'est la forme algérienne, sans le -ar final et avec une voyelle avalée. Un vendeur la comprendra peut-être, mais il hésitera sur le chiffre." },
      { eg: "Khamsata ʿachar.", egAr: "خمسة عشر", ok: false, why: "C'est la forme du fos7a, que l'on n'entend jamais au marché. Elle est comprise mais sonne très scolaire." }
    ],
    rule: "Les nombres 11 à 19 viennent de la contraction du fos7a (khamsata ʿachar → khamastāchar). En égyptien, ils se terminent tous par -tāchar : ḥidāchar, itnāchar, talattāchar, arbaʿtāchar, khamastāchar, sittāchar, sabaʿtāchar, tamantāchar, tisaʿtāchar. L'algérien a perdu le -r final (ḥdāch, ṭnāch)."
  },
  {
    id: "e1-13",
    theme: "Souk et prix",
    dz: "Chḥal ?",
    dzAr: "شحال؟",
    fr: "C'est combien ?",
    options: [
      { eg: "Bi-kām ?", egAr: "بكام؟", ok: true, why: "Bi-kām (« à combien ») est la question du prix en Égypte. On dit da bi-kām ? pour « ça coûte combien ? »." },
      { eg: "Chḥal ?", egAr: "شحال؟", ok: false, why: "Chḥal est maghrébin et n'est pas compris au Caire. Le vendeur vous fera répéter." },
      { eg: "Kām ?", egAr: "كام؟", ok: false, why: "Sans bi-, kām demande une quantité (« combien de ? »), pas un prix. Le vendeur pourra vous répondre par un nombre de pièces." }
    ],
    rule: "La préposition bi- exprime l'échange (« au prix de »), comme en fos7a bi-kam. Kām seul compte des objets : kām wāḥid ? (« combien de pièces ? »), et bi-kām demande le prix. L'algérien chḥal vient de ach + ḥāl (« quel état »)."
  },
  // ───────────── Niveau 2 : formules courtes ─────────────
  {
    id: "e1-14",
    theme: "Politesse",
    dz: "ʿAychek.",
    dzAr: "عيشك",
    fr: "S'il te plaît.",
    options: [
      { eg: "Law samaḥt.", egAr: "لو سمحت", ok: true, why: "Law samaḥt est la formule standard pour demander poliment ou attirer l'attention. À une femme, on dit law samaḥti." },
      { eg: "ʿAychek.", egAr: "عيشك", ok: false, why: "ʿAychek (« que Dieu te fasse vivre ») est une formule algérienne inconnue au Caire. De plus, ʿēch veut dire « pain » en égyptien, ce qui peut prêter à sourire." },
      { eg: "ʿAfāk.", egAr: "عفاك", ok: false, why: "ʿAfāk est le « s'il te plaît » marocain. Il n'est pas utilisé en Égypte." }
    ],
    rule: "Law samaḥt veut dire littéralement « si tu permets » : law (si) + samaḥt (tu as permis), de la racine س-م-ح. La terminaison change selon la personne : law samaḥt (à un homme), law samaḥti (à une femme), law samaḥtu (à plusieurs). C'est aussi la bonne formule pour interpeller un serveur."
  },
  {
    id: "e1-15",
    theme: "Politesse",
    dz: "Wach rāk ?",
    dzAr: "واش راك؟",
    fr: "Comment ça va ? (à un homme)",
    options: [
      { eg: "Izzayyak ?", egAr: "إزيك؟", ok: true, why: "Izzayyak est la salutation égyptienne envers un homme. À une femme, on dit izzayyik, et à plusieurs izzayyukum." },
      { eg: "Wach rāk ?", egAr: "واش راك؟", ok: false, why: "Wach rāk est typiquement algérien : ni wach ni rāk ne sont utilisés au Caire. On ne comprendra pas votre question." },
      { eg: "Kīf ḥālak ?", egAr: "كيف حالك؟", ok: false, why: "Kīf ḥālak est levantin ou classique. Il est compris, mais ce n'est pas la salutation égyptienne." }
    ],
    rule: "Izzayy (« comment ») vient de l'ancienne expression ayy ziyy, « de quelle manière », à laquelle on accroche le pronom suffixe : -ak (toi, homme), -ik (toi, femme), -ukum (vous). On répond kwayyis, il-ḥamdu lillāh (« bien, Dieu merci »), ou kwayyisa pour une femme. L'algérien rāk correspond à « tu es » et n'a pas d'équivalent en égyptien."
  },
  {
    id: "e1-16",
    theme: "Verbes",
    dz: "Nḥabb.",
    dzAr: "نحب",
    fr: "Je veux.",
    options: [
      { eg: "Ana ʿāyiz.", egAr: "أنا عايز", ok: true, why: "Ana ʿāyiz est la manière égyptienne de dire « je veux » pour un homme. Une femme dit ana ʿayza." },
      { eg: "Nḥibb.", egAr: "نحب", ok: false, why: "En égyptien, le préfixe n- marque « nous » et ḥabb veut dire « aimer ». Un Égyptien comprendra donc « nous aimons »." },
      { eg: "Bāghi.", egAr: "باغي", ok: false, why: "Bāghi est marocain (et de l'Oranie). Il n'est pas utilisé au Caire, où l'on dit ʿāyiz." }
    ],
    rule: "ʿĀyiz est un participe actif, de la racine ع-و-ز (avoir besoin) : il s'accorde comme un adjectif, ʿāyiz (m.), ʿayza (f.), ʿayzīn (pl.). Il se construit directement avec un nom ou un verbe : ʿāyiz ʾahwa, ʿāyiz arūḥ. L'égyptien ne l'utilise pas avec un préfixe de conjugaison, contrairement à l'algérien nḥabb."
  },
  {
    id: "e1-17",
    theme: "Verbes",
    dz: "Nākoul.",
    dzAr: "ناكل",
    fr: "Je mange (en ce moment / d'habitude).",
    options: [
      { eg: "Bākul.", egAr: "باكل", ok: true, why: "Bākul est le présent égyptien : bi- (présent) + a-kul (je mange). C'est la forme normale pour « je mange »." },
      { eg: "Nākul.", egAr: "ناكل", ok: false, why: "En égyptien, n- est la marque du « nous » : nākul veut dire « mangeons » ou « nous mangeons ». L'Égyptien pensera que vous parlez du groupe." },
      { eg: "Rāni nākoul.", egAr: "راني ناكل", ok: false, why: "Rāni n'existe pas en égyptien et nākoul est à la personne « nous ». Le mélange est incompréhensible pour un Cairote." }
    ],
    rule: "Au présent, l'égyptien ajoute bi- à l'inaccompli : bākul (je), bitākul (tu), biyākul (il), binākul (nous). Le maghrébin marque « je » par n- et « nous » par n-…-ou, alors que l'égyptien marque « je » par a- et « nous » par n-. La racine est أ-ك-ل, comme en fos7a akala / yaʾkulu."
  },
  {
    id: "e1-18",
    theme: "Souk et prix",
    dz: "Ghāli bezzāf.",
    dzAr: "غالي بزاف",
    fr: "C'est très cher.",
    options: [
      { eg: "Ghāli ʾawi.", egAr: "غالي قوي", ok: true, why: "ʾAwi est l'intensif égyptien (« très »), placé après l'adjectif. C'est la phrase incontournable pour commencer à marchander." },
      { eg: "Ghāli bezzāf.", egAr: "غالي بزاف", ok: false, why: "Bezzāf est maghrébin et n'est pas compris au Caire. Le vendeur saisira peut-être ghāli, mais il manquera l'insistance." },
      { eg: "Ghāli barcha.", egAr: "غالي برشا", ok: false, why: "Barcha est tunisien. Il n'est pas employé en Égypte." }
    ],
    rule: "ʾAwi vient de qawī (« fort », racine ق-و-ي), avec le ق prononcé ʾ au Caire. Il se place toujours après l'adjectif : kwayyis ʾawi (très bien), ḥilw ʾawi (très bon, très beau). Dans un registre soutenu, on entend aussi giddan, le fos7a jiddan avec le ج prononcé g."
  },
  {
    id: "e1-19",
    theme: "Souk et prix",
    dz: "Māchi ghāli.",
    dzAr: "ماشي غالي",
    fr: "Ce n'est pas cher.",
    options: [
      { eg: "Mich ghāli.", egAr: "مش غالي", ok: true, why: "Mich est la négation égyptienne devant un adjectif. Mich ghāli veut bien dire « pas cher »." },
      { eg: "Māchi ghāli.", egAr: "ماشي غالي", ok: false, why: "En égyptien, māchi veut dire « d'accord ». Le vendeur comprendra « d'accord, c'est cher », c'est-à-dire l'inverse de ce que vous voulez dire." },
      { eg: "Ma ghalīch.", egAr: "ما غاليش", ok: false, why: "L'encadrement ma…ch s'applique aux verbes, pas aux adjectifs. Cette forme n'est pas naturelle en égyptien." }
    ],
    rule: "L'égyptien a deux négations : ma…ch encadre un verbe (ma-fhimtich, je n'ai pas compris), et mich se place devant un adjectif, un nom, un participe ou un futur (mich ghāli, mich ʿāyiz, mich ḥarūḥ). L'algérien utilise māchi là où l'égyptien met mich. Piège majeur : le māchi égyptien signifie « OK »."
  },
  {
    id: "e1-20",
    theme: "Restaurant",
    dz: "Qahwa bla sokkor.",
    dzAr: "قهوة بلا سكر",
    fr: "Un café sans sucre.",
    options: [
      { eg: "ʾAhwa sāda.", egAr: "قهوة سادة", ok: true, why: "Sāda (« nature ») est le terme consacré pour un café sans sucre. Le serveur comprendra immédiatement." },
      { eg: "ʾAhwa mazbūṭ.", egAr: "قهوة مظبوط", ok: false, why: "Mazbūṭ signifie « juste comme il faut », c'est-à-dire moyennement sucré. Vous recevrez un café avec du sucre." },
      { eg: "Qahwa bla sukkar.", egAr: "قهوة بلا سكر", ok: false, why: "La phrase est compréhensible, mais le q prononcé et bla sonnent maghrébins. Le serveur vous demandera sans doute « sāda ? » pour confirmer." }
    ],
    rule: "Au Caire, le ق de qahwa se prononce ʾ (coup de glotte) : ʾahwa, comme ʾalb (cœur) ou ʾawi (très). Le café turc se commande selon quatre niveaux de sucre : sāda (sans), ʿar-rīḥa (une pointe), mazbūṭ (moyen) et ziyāda (très sucré). Cette échelle remplace les formules du type « sans sucre »."
  },
  {
    id: "e1-21",
    theme: "Chiffres",
    dz: "Mitīn.",
    dzAr: "ميتين",
    fr: "Deux cents (livres égyptiennes).",
    options: [
      { eg: "Mitēn genēh.", egAr: "ميتين جنيه", ok: true, why: "Mitēn est le duel de miyya (cent), et genēh est la livre égyptienne. C'est la façon normale d'annoncer ce prix." },
      { eg: "Mitīn jnēh.", egAr: "ميتين جنيه", ok: false, why: "Le ج de genēh se prononce g au Caire, et la voyelle mitīn est algérienne. On vous comprendra, mais la prononciation est étrangère." },
      { eg: "Zouj miyya genēh.", egAr: "زوج مية جنيه", ok: false, why: "L'égyptien n'utilise jamais zouj pour compter : pour 200, il emploie le duel mitēn. Zouj ajouterait en plus une confusion avec zōg (« mari »)." }
    ],
    rule: "Le duel égyptien se forme en -ēn (fos7a -ān / -ayn) : miyya → mitēn, alf → alfēn, yōm → yomēn. Le ج se prononce toujours g au Caire : genēh, gamīl, gamal. À partir de trois cents, on dit tultumiyya, rubʿumiyya, khumsumiyya (500)."
  },
  {
    id: "e1-22",
    theme: "Chiffres",
    dz: "Chḥal fi s-sāʿa ?",
    dzAr: "شحال في الساعة؟",
    fr: "Quelle heure est-il ?",
    options: [
      { eg: "Is-sāʿa kām ?", egAr: "الساعة كام؟", ok: true, why: "Is-sāʿa kām ? (« l'heure est combien ? ») est la question égyptienne standard. On vous répondra par exemple is-sāʿa talāta w nuṣṣ (trois heures et demie)." },
      { eg: "Is-sāʿa bi-kām ?", egAr: "الساعة بكام؟", ok: false, why: "Avec bi-, vous demandez un prix : « la montre coûte combien ? ». Un vendeur pourrait vous proposer la sienne." },
      { eg: "Chḥal is-sāʿa ?", egAr: "شحال الساعة؟", ok: false, why: "Chḥal est maghrébin et ne sera pas compris au Caire. Seul le mot sāʿa passera." }
    ],
    rule: "Kām sans préposition sert à compter (« combien de »), et bi-kām sert au prix (« à combien »). Is-sāʿa kām ? met le mot interrogatif à la fin, comme souvent en égyptien. Pour les minutes, on dit w rubʿ (et quart), w nuṣṣ (et demie), illa rubʿ (moins le quart)."
  },
  {
    id: "e1-23",
    theme: "Restaurant",
    dz: "L-ḥsāb ʿaychek.",
    dzAr: "الحساب عيشك",
    fr: "L'addition, s'il te plaît.",
    options: [
      { eg: "Il-ḥisāb law samaḥt.", egAr: "الحساب لو سمحت", ok: true, why: "C'est la formule exacte pour demander l'addition au Caire. Elle est polie et immédiatement comprise." },
      { eg: "Il-ḥisāb ʿaychek.", egAr: "الحساب عيشك", ok: false, why: "Il-ḥisāb est correct, mais ʿaychek est inconnu en Égypte. Le serveur comprendra la demande, mais la politesse tombe à plat." },
      { eg: "L-fātūra ʿafāk.", egAr: "الفاتورة عفاك", ok: false, why: "C'est une formule marocaine. Au restaurant égyptien, on parle de ḥisāb, et ʿafāk n'est pas compris." }
    ],
    rule: "Ḥisāb vient de la racine ح-س-ب (compter) : c'est « le compte », et l'égyptien garde la voyelle i (ḥisāb) que l'algérien avale (ḥsāb). L'article il- s'assimile devant les lettres solaires : ich-chāy (le thé), iṣ-ṣalaṭa (la salade). La formule law samaḥt remplace tous les « s'il te plaît » maghrébins."
  },
  {
    id: "e1-24",
    theme: "Restaurant",
    dz: "Jīb-li l-menu ʿaychek.",
    dzAr: "جيبلي المنيو عيشك",
    fr: "Apporte-moi la carte, s'il te plaît.",
    options: [
      { eg: "Hāt-li il-menyu law samaḥt.", egAr: "هاتلي المنيو لو سمحت", ok: true, why: "Hāt est l'impératif égyptien de « apporter / donner ». La phrase est naturelle et polie." },
      { eg: "Hāt-li il-menyu ʿaychek.", egAr: "هاتلي المنيو عيشك", ok: false, why: "Le début est parfaitement égyptien, mais ʿaychek ne l'est pas. C'est un mélange : la demande passe, la politesse non." },
      { eg: "Jīb-li l-menyu ʿaychek.", egAr: "جيبلي المنيو عيشك", ok: false, why: "C'est la phrase algérienne telle quelle : le j de jīb sonne étranger au Caire et ʿaychek n'est pas compris. Le serveur saisira menyu, mais rien d'autre." }
    ],
    rule: "L'impératif courant de « apporter » est hāt (hāt à un homme, hāti à une femme, hātu à plusieurs), forme figée héritée du fos7a hāti. Le verbe gāb / yigīb (ج prononcé g) sert aux autres temps : ḥagīb (j'apporterai). Le pronom -li (« à moi ») s'accroche directement : hāt-li."
  },
  // ───────────── Niveau 3 : conjugaison et phrases ─────────────
  {
    id: "e1-25",
    theme: "Conjugaison",
    dz: "Ma fhamtch.",
    dzAr: "ما فهمتش",
    fr: "Je n'ai pas compris.",
    options: [
      { eg: "Ma-fhimtich.", egAr: "مفهمتش", ok: true, why: "Ma-fhimtich encadre le verbe fihimt (j'ai compris) avec ma…ch, en ajoutant un i de liaison. C'est la forme égyptienne exacte." },
      { eg: "Ma fhamtch.", egAr: "ما فهمتش", ok: false, why: "La négation est la bonne, mais la vocalisation fham est algérienne. L'égyptien dit fihim, et on vous repérera tout de suite." },
      { eg: "Lam afham.", egAr: "لم أفهم", ok: false, why: "Lam afham est du fos7a. C'est compréhensible, mais très solennel dans une conversation de rue." }
    ],
    rule: "Le verbe « comprendre » (racine ف-ه-م) se dit fihim / yifham en égyptien, avec un i dans la première syllabe au passé (fihimt, fihimti, fihim). La négation ma…ch encadre le verbe ; quand le verbe finit par deux consonnes, on insère un i : ma-fhimt-ich. Pour « je ne comprends pas » au présent, on dit aussi ana mich fāhim."
  },
  {
    id: "e1-26",
    theme: "Conjugaison",
    dz: "Rāḥ nrouḥ l-matḥaf.",
    dzAr: "راح نروح للمتحف",
    fr: "Je vais aller au musée.",
    options: [
      { eg: "Ḥarūḥ il-matḥaf.", egAr: "هروح المتحف", ok: true, why: "Ḥa- est le futur égyptien, et a- marque « je » : ḥa-arūḥ se contracte en ḥarūḥ. L'égyptien n'a même pas besoin de préposition après rāḥ." },
      { eg: "Rāḥ arūḥ il-matḥaf.", egAr: "راح أروح المتحف", ok: false, why: "En égyptien, rāḥ est le passé « il est allé ». La phrase sonne comme « il est allé, j'aille au musée », ce qui est incohérent." },
      { eg: "Ghādi nmchi l-matḥaf.", egAr: "غادي نمشي للمتحف", ok: false, why: "Ghādi est le futur marocain et n- marque « nous » en égyptien. Un Cairote ne reconnaîtra pas cette construction." }
    ],
    rule: "Le futur égyptien se forme avec ḥa- (on écrit souvent ه, parfois ح) devant l'inaccompli : ḥarūḥ (j'irai), ḥatrūḥ (tu iras), ḥanrūḥ (nous irons). Ce ḥa- vient de rāyiḥ (« allant »), alors que l'algérien utilise rāḥ devant le verbe. Avec les verbes de mouvement, l'égyptien omet souvent la préposition : arūḥ il-bēt (je vais à la maison)."
  },
  {
    id: "e1-27",
    theme: "Conjugaison",
    dz: "Ma nḥabbch.",
    dzAr: "ما نحبش",
    fr: "Je ne veux pas.",
    options: [
      { eg: "Mich ʿāyiz.", egAr: "مش عايز", ok: true, why: "ʿĀyiz est un participe, donc on le nie avec mich. C'est la réponse naturelle, par exemple à un vendeur insistant (laʾ, mich ʿāyiz, chukran)." },
      { eg: "Ma-nḥibbich.", egAr: "ما نحبش", ok: false, why: "En égyptien, n- est la personne « nous » et ḥabb signifie « aimer ». L'interlocuteur comprendra « nous n'aimons pas »." },
      { eg: "Lā urīd.", egAr: "لا أريد", ok: false, why: "Lā urīd est du fos7a, grammaticalement juste mais raide. Dans la rue, cela sonne comme une phrase de manuel." }
    ],
    rule: "La règle de négation s'applique ici : un participe ou un adjectif (ʿāyiz, fāhim, taʿbān) se nie avec mich, et un verbe conjugué se nie avec ma…ch. Pour une femme, on dit mich ʿayza. La formule laʾ, chukran (« non, merci ») suffit souvent face aux sollicitations des vendeurs."
  },
  {
    id: "e1-28",
    theme: "Conjugaison",
    dz: "Klīt.",
    dzAr: "كليت",
    fr: "J'ai mangé.",
    options: [
      { eg: "Akalt.", egAr: "أكلت", ok: true, why: "Akalt est le passé égyptien de « manger » à la première personne. Il garde la hamza initiale du fos7a akaltu." },
      { eg: "Klīt.", egAr: "كليت", ok: false, why: "Klīt est la forme maghrébine, où le verbe se conjugue comme un verbe à finale faible (kla, klīt). Elle n'existe pas en égyptien." },
      { eg: "Bākul.", egAr: "باكل", ok: false, why: "Bākul est le présent (« je mange »), pas le passé. Le préfixe bi- indique une action en cours ou habituelle." }
    ],
    rule: "Le passé égyptien garde le schéma du fos7a (racine أ-ك-ل) : akalt (j'ai mangé / tu as mangé, m.), akalti (tu as mangé, f.), akal (il a mangé), akalna (nous avons mangé). Les terminaisons -t, -ti, -na sont communes à tous les verbes au passé. L'algérien a transformé ce verbe en kla / klīt, ce qui le rend méconnaissable pour un Égyptien."
  },
  {
    id: "e1-29",
    theme: "Conjugaison",
    dz: "Wāch tḥabbi ? (à une femme)",
    dzAr: "واش تحبي؟",
    fr: "Qu'est-ce que tu veux ? (à une femme)",
    options: [
      { eg: "ʿAyza ēh ?", egAr: "عايزة إيه؟", ok: true, why: "ʿAyza est le féminin de ʿāyiz, et ēh se place à la fin. La phrase est correcte et naturelle." },
      { eg: "ʿĀyiz ēh ?", egAr: "عايز إيه؟", ok: false, why: "ʿĀyiz est au masculin. Adressé à une femme, l'accord est faux et choque l'oreille égyptienne." },
      { eg: "Wāch tḥibbi ?", egAr: "واش تحبي؟", ok: false, why: "Wāch n'est pas égyptien, donc la question n'est pas comprise. Notez que tḥibbi + verbe existe en égyptien (tḥibbi tākli ēh ? « qu'aimerais-tu manger ? »), mais jamais avec wāch." }
    ],
    rule: "ʿĀyiz se comporte comme un adjectif et s'accorde avec la personne : ʿāyiz (homme), ʿayza (femme), ʿayzīn (pluriel). Le mot interrogatif ēh vient en fin de phrase. Pour une invitation polie, l'égyptien emploie volontiers tḥibb / tḥibbi + verbe (« aimerais-tu… »)."
  },
  {
    id: "e1-30",
    theme: "Verbes",
    dz: "Rāni nqalleb ʿla l-ōtēl.",
    dzAr: "راني نقلب على الأوطيل",
    fr: "Je cherche l'hôtel.",
    options: [
      { eg: "Badawwar ʿala il-fondoʾ.", egAr: "بدور على الفندق", ok: true, why: "Dawwar ʿala signifie « chercher » en égyptien, et bi- + a- donne badawwar (« je cherche »). C'est la phrase exacte." },
      { eg: "Baʾallib ʿala il-fondoʾ.", egAr: "بقلب على الفندق", ok: false, why: "En égyptien, ʾallib veut surtout dire « retourner » ou « fouiller dans quelque chose ». On vous comprendrait peut-être, mais pour chercher un lieu, un Égyptien dit dawwar ʿala." },
      { eg: "Rāni nqalleb ʿla l-fondoʾ.", egAr: "راني نقلب على الفندق", ok: false, why: "Rāni n'existe pas en égyptien, n- signifie « nous » et le q n'est pas prononcé au Caire. On vous comprendra difficilement." }
    ],
    rule: "Dawwar vient de la racine د-و-ر (tourner) à la forme II : « tourner autour de quelque chose » donc « chercher ». Au présent, bi- + a- se contractent en ba- : badawwar, bitdawwar, biydawwar. L'égyptien n'a pas de rāni : il dit ana ou ne met rien devant le verbe."
  },
  {
    id: "e1-31",
    theme: "Verbes",
    dz: "Wāch ndīr ?",
    dzAr: "واش ندير؟",
    fr: "Qu'est-ce que je fais ? (que dois-je faire ?)",
    options: [
      { eg: "Aʿmil ēh ?", egAr: "أعمل إيه؟", ok: true, why: "ʿAmal / yiʿmil est le verbe « faire » en égyptien. Sans bi-, aʿmil ēh ? exprime l'hésitation : « que dois-je faire ? »." },
      { eg: "Ndīr ēh ?", egAr: "ندير إيه؟", ok: false, why: "Dār / ydīr ne veut pas dire « faire » en égyptien, et n- marque « nous ». Le mélange n'a pas de sens pour un Cairote." },
      { eg: "Naʿmil ēh ?", egAr: "نعمل إيه؟", ok: false, why: "Le verbe est juste, mais naʿmil veut dire « qu'est-ce qu'on fait ? » (nous). Vous parlez alors du groupe, pas de vous." }
    ],
    rule: "« Faire » se dit ʿamal / yiʿmil en égyptien (racine ع-م-ل, travailler, faire), alors que l'algérien utilise dār / ydīr. L'inaccompli sans bi- sert aux questions de délibération et aux souhaits : aʿmil ēh ? (que faire ?), arūḥ fēn ? (où aller ?). Avec bi-, baʿmil décrit ce que je fais réellement."
  },
  {
    id: "e1-32",
    theme: "Directions",
    dz: "Dour ʿla l-līser.",
    dzAr: "دور على اليسار",
    fr: "Tourne à gauche.",
    options: [
      { eg: "Ḥawwid ʿala ich-chimāl.", egAr: "حوّد على الشمال", ok: true, why: "Ḥawwid est le verbe égyptien pour « tourner » en voiture, et chimāl désigne la gauche. C'est l'indication typique au chauffeur." },
      { eg: "Dūr ʿala l-līser.", egAr: "دور على اليسار", ok: false, why: "En égyptien, dūr veut plutôt dire « tourne sur toi-même » ou « fais un tour », et līser n'est pas compris. Le chauffeur ne saura pas où aller." },
      { eg: "Ḥawwid ʿala l-līser.", egAr: "حوّد على الليسار", ok: false, why: "Le verbe est juste, mais līser est maghrébin. Le chauffeur aura tourné avant de comprendre de quel côté." }
    ],
    rule: "La gauche se dit chimāl (racine ش-م-ل, qui veut aussi dire « nord ») et la droite yimīn (racine ي-م-ن). Le verbe ḥawwid est une forme II qui veut dire « bifurquer ». On entend souvent la forme courte, sans ʿala : ḥawwid yimīn, ḥawwid chimāl."
  },
  {
    id: "e1-33",
    theme: "Directions",
    dz: "Bīt l-ma win rāh ?",
    dzAr: "بيت الما وين راه؟",
    fr: "Où sont les toilettes ?",
    options: [
      { eg: "Il-ḥammām fēn ?", egAr: "الحمام فين؟", ok: true, why: "En Égypte, ḥammām désigne les toilettes ou la salle de bain. La question il-ḥammām fēn ? est la formule standard." },
      { eg: "Bēt il-mayya fēn ?", egAr: "بيت المية فين؟", ok: false, why: "C'est un calque mot à mot de l'algérien. Un Égyptien entendra « la maison de l'eau » et ne fera pas le lien avec les toilettes." },
      { eg: "Bīt l-ma win rāh ?", egAr: "بيت الما وين راه؟", ok: false, why: "C'est la phrase algérienne entière : ni bīt l-ma, ni win, ni rāh ne sont égyptiens. Vous risquez de ne pas être compris du tout." }
    ],
    rule: "Le mot ḥammām (racine ح-م-م, chaleur) a des sens différents : en Algérie, c'est le bain maure ; en Égypte, ce sont les toilettes ou la salle de bain. La construction égyptienne place le mot interrogatif à la fin (il-ḥammām fēn ?). Fī ḥammām hina ? (« y a-t-il des toilettes ici ? ») est aussi très utile."
  },
  {
    id: "e1-34",
    theme: "Souk et prix",
    dz: "Naqqes-li chwiya.",
    dzAr: "نقص لي شوية",
    fr: "Baisse-moi un peu (le prix).",
    options: [
      { eg: "ʾAllil chwayya.", egAr: "قلل شوية", ok: true, why: "ʾAllil (« diminue ») est la formule classique du marchandage au Caire. Chwayya avec ay est la prononciation égyptienne de « un peu »." },
      { eg: "Zawwid chwayya.", egAr: "زود شوية", ok: false, why: "Zawwid veut dire « augmente ». Vous demanderiez au vendeur de monter son prix, ce qu'il fera volontiers." },
      { eg: "Naqqes-li chwiya.", egAr: "نقص لي شوية", ok: false, why: "La prononciation avec q et la voyelle de chwiya trahissent l'algérien. Le vendeur devinera peut-être l'idée, mais la formule du souk égyptien est ʾallil." }
    ],
    rule: "ʾAllil vient de la racine ق-ل-ل (peu) à la forme II : « rendre moins », avec le ق prononcé ʾ. Son contraire est zawwid (racine ز-ي-د, augmenter). Pour demander le prix final, on dit ākhir kalām ? (« dernier mot ? »)."
  },
  {
    id: "e1-35",
    theme: "Souk et prix",
    dz: "Ma ʿandīch drāhem.",
    dzAr: "ما عنديش دراهم",
    fr: "Je n'ai pas d'argent.",
    options: [
      { eg: "Maʿandīch fulūs.", egAr: "معنديش فلوس", ok: true, why: "Fulūs est le mot égyptien pour l'argent, et ma-ʿandī-ch est la négation de « j'ai ». La phrase est exacte." },
      { eg: "Maʿandīch drāhim.", egAr: "معنديش دراهم", ok: false, why: "La structure est juste, mais drāhim ne désigne pas l'argent en Égypte : c'est la monnaie du Maroc ou des Émirats. On comprendra que vous n'avez pas de dirhams." },
      { eg: "Maʿandīch sūrdi.", egAr: "معنديش صوردي", ok: false, why: "Sūrdi est un mot algérien (de « sou ») totalement inconnu en Égypte. La phrase reste incomplète pour votre interlocuteur." }
    ],
    rule: "Fulūs est le pluriel de fals, une petite pièce ancienne (racine ف-ل-س). « Avoir » se dit avec ʿand + pronom (ʿandi, j'ai) et se nie en ma-ʿandī-ch, comme en algérien. Pour dire « je n'ai pas sur moi », on emploie maʿāya : maʿayīch fakka (je n'ai pas de monnaie sur moi)."
  },
  {
    id: "e1-36",
    theme: "Souk et prix",
    dz: "Ghīr nchouf.",
    dzAr: "غير نشوف",
    fr: "Je regarde seulement.",
    options: [
      { eg: "Ana batfarrag bass.", egAr: "أنا بتفرج بس", ok: true, why: "Itfarrag signifie « regarder pour le plaisir » et bass veut dire « seulement ». C'est la phrase idéale pour flâner au souk sans être harcelé." },
      { eg: "Ghēr nchūf.", egAr: "غير نشوف", ok: false, why: "En égyptien, ghēr veut dire « autre que, sauf », et n- marque « nous ». Le vendeur ne comprendra pas votre intention." },
      { eg: "Bark nchūf.", egAr: "برك نشوف", ok: false, why: "Bark (« seulement ») est maghrébin et n'existe pas en égyptien. Le vendeur continuera à vous proposer ses articles." }
    ],
    rule: "Itfarrag est une forme V de la racine ف-ر-ج (se détendre, se divertir) : batfarrag = bi- + a- + tfarrag, « je suis en train de regarder ». Bass remplace le ghīr et le bark algériens, et sert aussi à dire « ça suffit, stop ». Ajouter chukran adoucit la phrase."
  },
  {
    id: "e1-37",
    theme: "Transport",
    dz: "Ddīni l-maṭār.",
    dzAr: "ديني للمطار",
    fr: "Emmène-moi à l'aéroport.",
    options: [
      { eg: "Waṣṣalni il-maṭār.", egAr: "وصلني المطار", ok: true, why: "Waṣṣal veut dire « faire arriver, conduire quelqu'un ». C'est l'expression naturelle à dire à un chauffeur de taxi." },
      { eg: "Iddīni il-maṭār.", egAr: "اديني المطار", ok: false, why: "Faux ami : en égyptien, iddīni veut dire « donne-moi ». Vous demandez donc qu'on vous donne l'aéroport." },
      { eg: "Ddīni lel-maṭār ʿaychek.", egAr: "ديني للمطار عيشك", ok: false, why: "C'est la phrase algérienne : ddīni s'entend comme « donne-moi » et ʿaychek n'est pas compris. Le chauffeur comprendra seulement maṭār." }
    ],
    rule: "Waṣṣal est une forme II de la racine و-ص-ل (arriver) : « faire arriver ». Le verbe iddā / yiddi signifie « donner » en égyptien, alors que l'algérien dda / yeddi signifie « emporter » : c'est l'un des pièges les plus courants. Avec waṣṣal, l'égyptien omet souvent la préposition li-."
  },
  {
    id: "e1-38",
    theme: "Transport",
    dz: "Ḥbes hna.",
    dzAr: "حبس هنا",
    fr: "Arrête-toi ici.",
    options: [
      { eg: "ʿAla gamb hina law samaḥt.", egAr: "على جنب هنا لو سمحت", ok: true, why: "ʿAla gamb veut dire « sur le côté » : c'est ainsi qu'on demande au chauffeur de se garer. Hina est le « ici » égyptien." },
      { eg: "Ḥbes hna.", egAr: "حبس هنا", ok: false, why: "En égyptien, comme en fos7a, ḥabas veut dire « emprisonner, enfermer ». La phrase sonne comme un ordre étrange." },
      { eg: "Wqef hnāya.", egAr: "وقف هنايا", ok: false, why: "Hnāya est algérien et le q est prononcé, alors que l'égyptien dit waʾʾaf et hina. On vous comprendra à moitié." }
    ],
    rule: "Gamb (جنب, « côté », avec ج = g) donne ʿala gamb, « sur le côté ». Le démonstratif de lieu égyptien est hina (ici) et hināk (là-bas). Le verbe ḥabas (racine ح-ب-س) garde en égyptien son sens du fos7a, « enfermer », d'où le faux ami avec l'algérien ḥbes (« arrête-toi »)."
  },
  {
    id: "e1-39",
    theme: "Hôtel",
    dz: "ʿAndi réservation.",
    dzAr: "عندي ريزيرفاسيون",
    fr: "J'ai une réservation.",
    options: [
      { eg: "ʿAndi ḥagz.", egAr: "عندي حجز", ok: true, why: "Ḥagz est le mot égyptien pour une réservation. On ajoute souvent bi-ism… (« au nom de… »)." },
      { eg: "ʿAndi rizirvāsyōn.", egAr: "عندي ريزيرفاسيون", ok: false, why: "Le mot français est typique de l'algérien. Un réceptionniste d'hôtel touristique le comprendra peut-être, mais le mot égyptien est ḥagz." },
      { eg: "Rāni ḥājez.", egAr: "راني حاجز", ok: false, why: "Rāni n'existe pas en égyptien, et le ج y est prononcé j au lieu de g. La forme est doublement étrangère." }
    ],
    rule: "Ḥagz vient de la racine ح-ج-ز (retenir, bloquer), avec le ج prononcé g au Caire. Le verbe est ḥagaz / yiḥgiz : ḥagazt ōḍa (j'ai réservé une chambre). Le possessif se fait avec ʿand + pronom : ʿandi (j'ai), ʿandak (tu as)."
  },
  {
    id: "e1-40",
    theme: "Hôtel",
    dz: "Wāch huwa l-mot de passe ntāʿ l-wifi ?",
    dzAr: "واش هو المو دو باس نتاع الويفي؟",
    fr: "Quel est le mot de passe du wifi ?",
    options: [
      { eg: "Il-bāsword bitāʿ il-wāy-fāy ēh ?", egAr: "الباسورد بتاع الواي فاي إيه؟", ok: true, why: "Bitāʿ est le possessif égyptien (« de, appartenant à »), et ēh se place en fin de phrase. C'est exactement ce qu'on dit au Caire." },
      { eg: "Wāch huwa il-bāsword ntāʿ il-wāy-fāy ?", egAr: "واش هو الباسورد نتاع الواي فاي؟", ok: false, why: "Wāch et ntāʿ sont algériens. Le réceptionniste comprendra les mots anglais, mais pas la structure de la phrase." },
      { eg: "Il-bāsword dyāl il-wāy-fāy ēh ?", egAr: "الباسورد ديال الواي فاي إيه؟", ok: false, why: "Dyāl est le possessif marocain. La phrase est donc un mélange marocain-égyptien." }
    ],
    rule: "Le possessif analytique se dit bitāʿ en égyptien, ntāʿ en algérien et dyāl au Maroc. Bitāʿ s'accorde avec l'objet possédé : bitāʿ (m.), bitāʿit (f.), bitūʿ (pl.), par exemple il-ōḍa bitāʿti (ma chambre). Le mot interrogatif ēh se place à la fin."
  },
  {
    id: "e1-41",
    theme: "Hôtel",
    dz: "Ma kānch l-ma skhūn.",
    dzAr: "ما كانش الما سخون",
    fr: "Il n'y a pas d'eau chaude.",
    options: [
      { eg: "Mafīch mayya sukhna.", egAr: "مفيش مية سخنة", ok: true, why: "Mafīch veut dire « il n'y a pas », et sukhna s'accorde au féminin avec mayya. La phrase est parfaite pour signaler le problème à la réception." },
      { eg: "Mafīch mayya sukhn.", egAr: "مفيش مية سخن", ok: false, why: "Mayya est féminin en égyptien : l'adjectif doit prendre le -a (sukhna). L'accord au masculin choque l'oreille." },
      { eg: "Ma kānch il-mayya sukhna.", egAr: "ما كانش المية سخنة", ok: false, why: "En égyptien, ma-kānch est un passé (« il n'était pas »), pas un présent. Vous diriez donc que l'eau n'était pas chaude, sans dire qu'il n'y en a pas maintenant." }
    ],
    rule: "« Il y a » se dit fī en égyptien et se nie en mafīch (ma + fī + ch), alors que l'algérien utilise kāyen / ma kānch. Les adjectifs s'accordent avec le nom : sukhn (m.), sukhna (f.), et mayya est féminin. Fī wāy-fāy ? (« il y a du wifi ? ») suit le même modèle."
  },
  {
    id: "e1-42",
    theme: "Hôtel",
    dz: "Nḥabb bīt l-zouj lyāli.",
    dzAr: "نحب بيت لزوج ليالي",
    fr: "Je veux une chambre pour deux nuits.",
    options: [
      { eg: "ʿĀyiz ōḍa li-lēltēn.", egAr: "عايز أوضة لليلتين", ok: true, why: "Lēltēn est le duel de lēla (nuit). Avec ʿāyiz et ōḍa, la phrase est entièrement égyptienne." },
      { eg: "ʿĀyiz ōḍa li-tnēn layāli.", egAr: "عايز أوضة لاتنين ليالي", ok: false, why: "En égyptien, on n'emploie pas itnēn devant un nom pour dire « deux » : on utilise le duel. La phrase est compréhensible mais fautive." },
      { eg: "Nḥibb bēt li-zōg layāli.", egAr: "نحب بيت لزوج ليالي", ok: false, why: "Mot à mot, un Égyptien entend « nous aimons une maison pour un mari de nuits ». Les trois mots clés sont des faux amis." }
    ],
    rule: "Pour deux unités, l'égyptien utilise le duel en -ēn : lēla → lēltēn (le tāʾ marbūṭa devient t), yōm → yomēn, ōḍa → ōḍtēn. À partir de trois, on met le nombre et le pluriel : talat layāli, arbaʿ layāli. L'algérien remplace le duel par zouj + pluriel."
  },
  {
    id: "e1-43",
    theme: "Restaurant",
    dz: "Lā, ana nkhalles.",
    dzAr: "لا، أنا نخلص",
    fr: "Non, c'est moi qui paie.",
    options: [
      { eg: "Laʾ, ana ḥadfaʿ.", egAr: "لأ، أنا هدفع", ok: true, why: "Dafaʿ veut dire « payer », et ḥa- marque le futur proche : « c'est moi qui vais payer ». C'est la phrase naturelle à la fin du repas." },
      { eg: "Laʾ, ana ḥakhallaṣ.", egAr: "لأ، أنا هخلص", ok: false, why: "En égyptien, khallaṣ veut dire « finir, terminer ». Sans complément, on comprendra « non, c'est moi qui vais finir »." },
      { eg: "Lā, ana nkhalles.", egAr: "لا، أنا نخلص", ok: false, why: "N- marque « nous » en égyptien, et khallaṣ signifie « finir ». La phrase devient « non, moi nous finissons », ce qui n'a pas de sens." }
    ],
    rule: "« Payer » se dit dafaʿ / yidfaʿ (racine د-ف-ع, pousser, verser). Au Caire, on entend aussi ḥaḥāsib (« je vais régler le compte »). Le verbe khallaṣ (racine خ-ل-ص) veut dire « finir » en égyptien, d'où l'interjection khalāṣ (« c'est fini, ça suffit »), alors qu'en algérien khalles veut dire « payer »."
  },
  {
    id: "e1-44",
    theme: "Directions",
    dz: "Kifāch nrouḥ l-matḥaf ?",
    dzAr: "كيفاش نروح للمتحف؟",
    fr: "Comment je vais au musée ?",
    options: [
      { eg: "Arūḥ il-matḥaf izzāy ?", egAr: "أروح المتحف إزاي؟", ok: true, why: "A- marque « je », sans bi- car c'est une question de délibération, et izzāy (« comment ») se place à la fin. C'est la formule typique pour demander son chemin." },
      { eg: "Izzāy nrūḥ il-matḥaf ?", egAr: "إزاي نروح المتحف؟", ok: false, why: "La structure est égyptienne, mais nrūḥ veut dire « nous allons ». La phrase est correcte seulement si vous êtes en groupe." },
      { eg: "Kifāch arūḥ il-matḥaf ?", egAr: "كيفاش أروح المتحف؟", ok: false, why: "Le verbe est juste, mais kifāch est maghrébin. C'est un mélange que l'Égyptien comprendra difficilement." }
    ],
    rule: "Izzāy (« comment ») se place volontiers à la fin, mais izzāy arūḥ il-matḥaf ? est aussi correct. La conjugaison égyptienne donne a- (je), ti- (tu), yi- (il), ni- / n- (nous) : le n- algérien du « je » devient donc un « nous ». L'inaccompli sans bi- sert aux questions du type « comment faire pour… »."
  },
  {
    id: "e1-45",
    theme: "Transport",
    dz: "L-bābūr yemchi waqtāch ?",
    dzAr: "البابور يمشي وقتاش؟",
    fr: "Le bateau part à quelle heure ?",
    options: [
      { eg: "Miʿād il-markib imta ?", egAr: "ميعاد المركب إمتى؟", ok: true, why: "Markib est le mot égyptien pour « bateau », et miʿād signifie « l'horaire, le rendez-vous ». C'est la question naturelle à l'embarcadère du Nil." },
      { eg: "Il-bābūr imta ?", egAr: "البابور إمتى؟", ok: false, why: "Au Caire, on ne dit pas bābūr pour un bateau : le mot proche wābūr y désigne plutôt l'ancien train à vapeur ou un réchaud. On ne comprendra pas que vous parlez d'un bateau." },
      { eg: "L-bābūr yemchi waqtāch ?", egAr: "البابور يمشي وقتاش؟", ok: false, why: "C'est la phrase algérienne entière : bābūr et waqtāch ne sont pas égyptiens. Seul le verbe yimchi serait compris." }
    ],
    rule: "Markib vient de la racine ر-ك-ب (monter sur une monture, un véhicule), comme le fos7a markab. Miʿād vient de la racine و-ع-د (promettre, donner rendez-vous) : miʿād il-ʾaṭr, miʿād il-markib. La petite voile traditionnelle du Nil s'appelle une felūka."
  }
];
