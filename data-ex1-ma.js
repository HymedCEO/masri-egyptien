// Exercice 1 (version marocaine) — « Du marocain à l'égyptien »
// QCM : une phrase en darija marocain, choisir l'équivalent en égyptien du Caire.
// Les champs dz / dzAr contiennent ici du MAROCAIN (l'application les lit sous ce nom).
window.EX1_MA = [
  // ───────────── Niveau 1 : mots isolés ─────────────
  {
    id: "m1-01",
    theme: "Politesse",
    dz: "Iyyeh.",
    dzAr: "إييه",
    fr: "Oui.",
    options: [
      { eg: "Iyyeh.", egAr: "إيه", ok: false, why: "Au Caire, ce son ressemble à ēh, qui veut dire « quoi ? ». Votre interlocuteur croira que vous n'avez pas entendu et répétera sa question." },
      { eg: "Aywa.", egAr: "أيوه", ok: true, why: "Aywa est le « oui » standard du Caire, poli et compris partout. Il remplace votre iyyeh marocain dans toutes les situations." },
      { eg: "Naʿam.", egAr: "نعم", ok: false, why: "Naʿam est le « oui » du fos7a. Au Caire, on l'entend surtout quand on répond à un appel (« oui ? », « pardon ? »), et il sonne très formel comme simple « oui »." }
    ],
    rule: "Au Caire, « oui » se dit aywa (familier : āh) et « non » se dit laʾ, avec un coup de glotte final à la place du lā du fos7a et du lla marocain. Le iyyeh marocain n'existe pas en Égypte et se confond avec ēh (« quoi ? »). Le fos7a naʿam reste compris, mais on le réserve aux situations formelles."
  },
  {
    id: "m1-02",
    theme: "Politesse",
    dz: "ʿAfāk.",
    dzAr: "عافاك",
    fr: "S'il te plaît.",
    options: [
      { eg: "ʿAfāk.", egAr: "عافاك", ok: false, why: "ʿAfāk est typiquement marocain et n'existe pas en Égypte. Votre interlocuteur ne comprendra pas que vous demandez poliment quelque chose." },
      { eg: "ʿAychek.", egAr: "عيشك", ok: false, why: "ʿAychek est la formule algérienne. Au Caire, ʿēch veut dire « pain », et la formule n'a aucun sens de politesse." },
      { eg: "Law samaḥt.", egAr: "لو سمحت", ok: true, why: "Law samaḥt (à une femme : law samaḥti) est le « s'il vous plaît » du Caire. On l'emploie aussi pour interpeller un serveur ou un passant." }
    ],
    rule: "Law samaḥt signifie littéralement « si tu permets » et vient de la racine س-م-ح (permettre, pardonner), comme le fos7a samaḥa. Il s'accorde : law samaḥt (homme), law samaḥti (femme), law samaḥtu (pluriel). Le ʿafāk marocain vient de la racine ع-ف-و (pardon, dispense), mais cette formule n'existe pas en Égypte."
  },
  {
    id: "m1-03",
    theme: "Questions",
    dz: "Fīn ?",
    dzAr: "فين؟",
    fr: "Où ?",
    options: [
      { eg: "Win ?", egAr: "وين؟", ok: false, why: "Win est algérien et levantin, pas égyptien. Il est compris, mais il vous fait passer pour un Syrien ou un Algérien." },
      { eg: "Ayna ?", egAr: "أين؟", ok: false, why: "Ayna est du fos7a pur. On vous comprendra, mais cela sonne comme un bulletin d'informations." },
      { eg: "Fēn ?", egAr: "فين؟", ok: true, why: "Fēn est presque votre fīn marocain : seule la voyelle s'ouvre en ē. Un Égyptien vous comprendra même si vous dites fīn, mais fēn sonne cairote." }
    ],
    rule: "Le marocain fīn et l'égyptien fēn viennent tous deux de fī ayn (« dans quel lieu ») ; ils s'écrivent même pareil (فين). Le Caire prononce la diphtongue ay en ē, alors que le Maroc la ferme en ī. En égyptien, le mot interrogatif se place volontiers en fin de phrase : il-matḥaf fēn ? (« le musée, il est où ? »)."
  },
  {
    id: "m1-04",
    theme: "Questions",
    dz: "Fuqāch ?",
    dzAr: "فوقاش؟",
    fr: "Quand ?",
    options: [
      { eg: "Imta ?", egAr: "إمتى؟", ok: true, why: "Imta est le « quand » égyptien. On dit par exemple ḥatīgi imta ? (« tu viens quand ? »)." },
      { eg: "Fuqāch ?", egAr: "فوقاش؟", ok: false, why: "Fuqāch est purement marocain et un Égyptien ne le reconnaîtra pas. Il pourrait même l'entendre comme fōʾ (« en haut »)." },
      { eg: "Matā ?", egAr: "متى؟", ok: false, why: "Matā est la forme du fos7a. Elle est comprise, mais personne ne l'emploie dans la conversation au Caire." }
    ],
    rule: "Imta dérive directement du fos7a matā, avec une voyelle ajoutée devant. Le marocain fuqāch est une forme propre au Maroc, que l'on rattache souvent à fī waqt ach (« à quel moment », racine و-ق-ت). En égyptien, imta se place souvent en fin de phrase : il-ʾaṭr biyʾūm imta ?"
  },
  {
    id: "m1-05",
    theme: "Questions",
    dz: "Chnū ?",
    dzAr: "شنو؟",
    fr: "Quoi ?",
    options: [
      { eg: "Chnū ?", egAr: "شنو؟", ok: false, why: "Chnū est marocain (et se dit aussi dans le Golfe), mais pas en Égypte. Un Cairote ne comprendra pas spontanément votre question." },
      { eg: "Mādhā ?", egAr: "ماذا؟", ok: false, why: "Mādhā est du fos7a littéraire. Il est compris, mais il sonne comme un manuel scolaire." },
      { eg: "Ēh ?", egAr: "إيه؟", ok: true, why: "Ēh est le « quoi » égyptien. On l'utilise seul ou en fin de phrase : da ēh ? (« c'est quoi, ça ? »)." }
    ],
    rule: "Le marocain āch et l'égyptien ēh viennent tous deux de l'expression du fos7a ayy chayʾ (« quelle chose »), qui a évolué différemment ; chnū y ajoute un pronom (ach + huwa). Ēh se place en général après ce qu'il interroge : ismak ēh ? (« tu t'appelles comment ? »). Attention au piège : ēh ressemble au « oui » marocain iyyeh."
  },
  {
    id: "m1-06",
    theme: "Questions",
    dz: "Chkūn ?",
    dzAr: "شكون؟",
    fr: "Qui ?",
    options: [
      { eg: "Mīn ?", egAr: "مين؟", ok: true, why: "Mīn est le « qui » égyptien. On frappe à la porte et l'on entend mīn ? ; on demande mīn da ? (« c'est qui, lui ? »)." },
      { eg: "Chkūn ?", egAr: "شكون؟", ok: false, why: "Chkūn est maghrébin (ach + kūn, « qui est-ce ») et n'est pas utilisé en Égypte. Votre interlocuteur ne reconnaîtra pas le mot." },
      { eg: "Man ?", egAr: "من؟", ok: false, why: "Man est la forme du fos7a. Elle est comprise, mais elle sonne livresque dans la rue." }
    ],
    rule: "L'égyptien mīn est simplement le fos7a man avec une voyelle allongée. Le marocain chkūn est formé de ach (« quoi ») + kūn (« être »). Comme les autres interrogatifs égyptiens, mīn peut se mettre en fin de phrase : inta mīn ? (« tu es qui ? »)."
  },
  {
    id: "m1-07",
    theme: "Chiffres",
    dz: "Jūj.",
    dzAr: "جوج",
    fr: "Deux.",
    options: [
      { eg: "Jūj.", egAr: "جوج", ok: false, why: "Jūj est propre au Maroc. Un Égyptien ne le reconnaîtra pas comme un chiffre." },
      { eg: "Gōz.", egAr: "جوز", ok: false, why: "C'est un faux ami : au Caire, gōz veut dire « une paire » ou « un mari ». Il vient bien de la même racine que votre jūj, mais il ne sert pas à compter." },
      { eg: "Itnēn.", egAr: "اتنين", ok: true, why: "Itnēn est le chiffre deux en égyptien. Le th du fos7a devient t au Caire." },
      { eg: "Ithnān.", egAr: "اثنان", ok: false, why: "Ithnān est la forme du fos7a. Elle est comprise, mais le th et la terminaison sonnent très scolaires." }
    ],
    rule: "Le marocain jūj vient de zawj (« paire », racine ز-و-ج), alors que l'égyptien itnēn vient du fos7a ithnān (racine ث-ن-ي). En égyptien, zawj est devenu gōz : gōz gazma (« une paire de chaussures »), gōzi (« mon mari »). Le ث du fos7a se prononce t au Caire : talāta (trois), itnēn (deux)."
  },
  {
    id: "m1-08",
    theme: "Restaurant",
    dz: "Ṭabla.",
    dzAr: "طابلة",
    fr: "Une table.",
    options: [
      { eg: "Ṭabla.", egAr: "طبلة", ok: false, why: "C'est un faux ami : au Caire, ṭabla désigne la darbouka, le tambour. Demander une ṭabla au restaurant fera sourire le serveur." },
      { eg: "Ṭarabēza.", egAr: "ترابيزة", ok: true, why: "Ṭarabēza est le mot courant pour « table » en Égypte. On dit ṭarabēza l-itnēn pour une table pour deux." },
      { eg: "Māʾida.", egAr: "مائدة", ok: false, why: "Māʾida est du fos7a et évoque plutôt un banquet ou le titre d'une sourate. Personne ne l'emploie pour réserver une table." }
    ],
    rule: "Le marocain ṭabla vient de l'espagnol et du français « table », alors que l'égyptien ṭarabēza vient du grec trapeza, par l'italien et le turc. En égyptien, ṭabla (racine ط-ب-ل, comme le fos7a ṭabl, « tambour ») désigne la darbouka. Le fos7a māʾida reste réservé aux textes et à la langue soutenue."
  },
  {
    id: "m1-09",
    theme: "Hôtel",
    dz: "Bīt.",
    dzAr: "بيت",
    fr: "Une chambre.",
    options: [
      { eg: "Ghurfa.", egAr: "غرفة", ok: false, why: "Ghurfa est le mot du fos7a, qu'on lit sur les panneaux d'hôtels. Il est compris, mais on ne l'emploie pas à l'oral." },
      { eg: "Bēt.", egAr: "بيت", ok: false, why: "C'est un faux ami : en égyptien, bēt veut dire « maison ». Si vous demandez un bēt à l'hôtel, on croira que vous voulez louer une maison." },
      { eg: "Ōḍa.", egAr: "أوضة", ok: true, why: "Ōḍa est le mot courant pour « chambre » ou « pièce » au Caire. On dit ōḍa l-itnēn pour une chambre double." }
    ],
    rule: "L'égyptien ōḍa vient du turc oda, héritage de la période ottomane. Le marocain bīt et l'égyptien bēt viennent de la même racine ب-ي-ت (passer la nuit), mais le marocain a gardé le sens de « pièce » et l'égyptien celui de « maison ». Le fos7a ghurfa (racine غ-ر-ف) est écrit partout mais peu dit."
  },
  {
    id: "m1-10",
    theme: "Directions",
    dz: "Nīchān.",
    dzAr: "نيشان",
    fr: "Tout droit.",
    options: [
      { eg: "Ilā l-amām.", egAr: "إلى الأمام", ok: false, why: "Ilā l-amām est du fos7a (« vers l'avant »). On le comprend, mais il sonne comme un slogan ou un ordre militaire." },
      { eg: "Nīchān.", egAr: "نيشان", ok: false, why: "Nīchān est marocain et algérien. Au Caire, nīchān veut dire « décoration, médaille » ou « cible » : un chauffeur ne comprendra pas la direction." },
      { eg: "ʿAla ṭūl.", egAr: "على طول", ok: true, why: "ʿAla ṭūl est le « tout droit » égyptien. Retenez aussi qu'il veut dire « tout de suite » ou « toujours » selon le contexte." }
    ],
    rule: "ʿAla ṭūl signifie littéralement « selon la longueur » et vient de la racine ط-و-ل (être long), comme le fos7a ṭūl. Le marocain nīchān vient du persan et turc nişan (« cible, visée ») : aller nīchān, c'est aller droit vers la cible. Au Caire, on dit imchi ʿala ṭūl (« va tout droit »)."
  },
  {
    id: "m1-11",
    theme: "Chiffres",
    dz: "Tleṭṭāch.",
    dzAr: "تلطاش",
    fr: "Treize.",
    options: [
      { eg: "Talattāchar.", egAr: "تلتاشر", ok: true, why: "Talattāchar est le treize égyptien. Retenez la terminaison -tāchar de 11 à 19 : ḥidāchar, itnāchar, talattāchar." },
      { eg: "Tleṭṭāch.", egAr: "تلطاش", ok: false, why: "C'est la forme marocaine, sans le -ar final. Un Égyptien la devinera peut-être, mais elle ne sonne pas égyptienne." },
      { eg: "Thalāthata ʿachar.", egAr: "ثلاثة عشر", ok: false, why: "C'est la forme du fos7a. Elle est trop longue et trop formelle pour un marché ou un taxi." }
    ],
    rule: "De 11 à 19, le fos7a dit nombre + ʿachar (« dix »). Le marocain a réduit ʿachar en -āch (tleṭṭāch, rbaʿṭāch), alors que l'égyptien a gardé le r : -āchar (talattāchar, arbaʿtāchar). Le ث du fos7a devient t au Caire comme au Maroc."
  },
  {
    id: "m1-12",
    theme: "Souk et prix",
    dz: "Bchḥāl ?",
    dzAr: "بشحال؟",
    fr: "C'est combien ?",
    options: [
      { eg: "Kam as-siʿr ?", egAr: "كم السعر؟", ok: false, why: "C'est du fos7a correct (« quel est le prix ? »), mais il sonne raide au souk. Le vendeur comprendra que vous êtes étranger et pourra gonfler le prix." },
      { eg: "Bchḥāl ?", egAr: "بشحال؟", ok: false, why: "Bchḥāl est typiquement marocain. Un vendeur du Khan el-Khalili ne le reconnaîtra pas forcément." },
      { eg: "Bi-kām ?", egAr: "بكام؟", ok: true, why: "Bi-kām (« à combien ? ») est la question naturelle au souk. On dit da bi-kām ? (« ça, c'est combien ? »)." }
    ],
    rule: "Bi-kām est formé de bi- (« pour, à ») + kām (« combien »), du fos7a bi-kam. Le marocain bchḥāl contient aussi bi-, mais avec chḥāl (de ayy chayʾ ḥāl). On répond avec bi- : bi-ʿachara genēh (« dix livres »). Pour « combien » sans prix, on dit kām : ʿandak kām sana ? (« quel âge as-tu ? »)."
  },
  {
    id: "m1-13",
    theme: "Politesse",
    dz: "Bslāma.",
    dzAr: "بسلامة",
    fr: "Au revoir.",
    options: [
      { eg: "Wadāʿan.", egAr: "وداعاً", ok: false, why: "Wadāʿan signifie « adieu » en fos7a. Il est solennel, voire dramatique, pour quitter une boutique." },
      { eg: "Maʿa s-salāma.", egAr: "مع السلامة", ok: true, why: "Maʿa s-salāma (« avec la paix ») est l'au revoir standard au Caire. On vous répondra souvent allāh yisallimak." },
      { eg: "Bslāma.", egAr: "بسلامة", ok: false, why: "Bslāma est la forme marocaine contractée. Elle sera peut-être devinée, mais elle n'est pas utilisée pour prendre congé en Égypte." }
    ],
    rule: "Le marocain bslāma et l'égyptien maʿa s-salāma viennent de la même racine س-ل-م (paix, être sain et sauf) ; seule la préposition change : bi- au Maroc, maʿa (« avec ») en Égypte. La réponse égyptienne est allāh yisallimak (à une femme : yisallimik). Le fos7a wadāʿan est un adieu définitif."
  },
  {
    id: "m1-14",
    theme: "Politesse",
    dz: "Kī dāyr ?",
    dzAr: "كي داير؟",
    fr: "Comment ça va ? (à un homme)",
    options: [
      { eg: "Kīf ḥālak ?", egAr: "كيف حالك؟", ok: false, why: "Kīf ḥālak est du fos7a ou du levantin. On vous comprendra, mais cela ne sonne pas cairote." },
      { eg: "Izzayyak ?", egAr: "إزيك؟", ok: true, why: "Izzayyak (à une femme : izzayyik) est le « comment ça va » du Caire. On répond kwayyis, al-ḥamdu lillāh." },
      { eg: "Kī dāyr ?", egAr: "كي داير؟", ok: false, why: "Kī dāyr est marocain. Au Caire, dāyir évoque plutôt quelqu'un qui « tourne » ou « traîne », et la question ne sera pas comprise comme une salutation." }
    ],
    rule: "Izzayyak vient de ayy zayy (« de quelle façon »), du fos7a ziyy (« forme, tenue »). Il s'accorde : izzayyak (homme), izzayyik (femme), izzayyukum (pluriel). Le marocain kī dāyr (« comment tu fais ») utilise le verbe dār (racine د-و-ر, tourner), qui ne sert pas à saluer en Égypte."
  },
  {
    id: "m1-15",
    theme: "Verbes",
    dz: "Bghīt.",
    dzAr: "بغيت",
    fr: "Je veux.",
    options: [
      { eg: "Bghīt.", egAr: "بغيت", ok: false, why: "Bghīt est marocain et n'est pas compris au Caire. En plus, la forme du passé ne correspond pas à la logique égyptienne, qui exprime la volonté avec un participe." },
      { eg: "Ana ʿāyiz.", egAr: "أنا عايز", ok: true, why: "Ana ʿāyiz (à une femme : ana ʿayza) est le « je veux » égyptien. On le complète directement : ana ʿāyiz mayya." },
      { eg: "Urīd.", egAr: "أريد", ok: false, why: "Urīd est le « je veux » du fos7a. Il est compris, mais il sonne comme une phrase de manuel." }
    ],
    rule: "Ana ʿāyiz est un participe actif de la racine ع-و-ز (avoir besoin) : il s'accorde en genre et en nombre (ʿāyiz, ʿayza, ʿayzīn). Le marocain bghīt est un accompli de la racine ب-غ-ي (désirer), qui a pris le sens de « vouloir ». Le fos7a dit urīd (racine ر-و-د)."
  },
  {
    id: "m1-16",
    theme: "Verbes",
    dz: "Kanākul.",
    dzAr: "كناكل",
    fr: "Je mange (en ce moment / d'habitude).",
    options: [
      { eg: "Nākul.", egAr: "ناكل", ok: false, why: "En égyptien, le préfixe n- marque « nous » et non « je ». Nākul veut donc dire « nous mangeons » ou « mangeons »." },
      { eg: "Bākul.", egAr: "باكل", ok: true, why: "Bākul est formé de bi- (présent) + a- (je) + kul. C'est l'équivalent exact de votre kanākul." },
      { eg: "Kanākul.", egAr: "كناكل", ok: false, why: "Le préfixe ka- du présent marocain n'existe pas en égyptien. Le Caire utilise bi- à la même place." }
    ],
    rule: "Le présent égyptien se forme avec bi- devant l'inaccompli, là où le marocain met ka- (ou ta-) : kanākul → bākul, katākul → bitākul. Deuxième différence : « je » se marque par a- en égyptien comme en fos7a (ākul), alors que le marocain utilise n-. En égyptien, n- signifie toujours « nous » : binākul (nous mangeons)."
  },
  {
    id: "m1-17",
    theme: "Souk et prix",
    dz: "Ghāli bezzāf.",
    dzAr: "غالي بزاف",
    fr: "C'est très cher.",
    options: [
      { eg: "Ghāli ktīr.", egAr: "غالي كتير", ok: false, why: "Ktīr dans ce sens est levantin. On vous comprendra, mais un vendeur cairote vous prendra pour un Syrien ou un Libanais." },
      { eg: "Ghāli bezzāf.", egAr: "غالي بزاف", ok: false, why: "Bezzāf est maghrébin et n'est pas compris au Caire. Le vendeur ne saisira pas votre protestation." },
      { eg: "Ghāli ʾawi.", egAr: "غالي قوي", ok: true, why: "ʾAwi est le « très » égyptien et se place après l'adjectif, comme votre bezzāf. On l'écrit avec ق, mais on le prononce avec un coup de glotte." }
    ],
    rule: "ʾAwi vient du fos7a qawiyy (« fort », racine ق-و-ي) : au Caire, le ق se prononce comme un coup de glotte ʾ. Il suit l'adjectif : ḥilw ʾawi (« très beau »), kwayyis ʾawi (« très bien »). Le marocain bezzāf vient de bi-l-jizāf (« en vrac, sans compter »)."
  },
  {
    id: "m1-18",
    theme: "Restaurant",
    dz: "Atāy b n-naʿnāʿ.",
    dzAr: "أتاي بالنعناع",
    fr: "Un thé à la menthe.",
    options: [
      { eg: "Chāy bi-naʿnāʿ.", egAr: "شاي بنعناع", ok: true, why: "Chāy est le mot égyptien pour « thé ». Seul le nom du thé change par rapport à votre phrase ; naʿnāʿ (menthe) est identique." },
      { eg: "Atāy bi-naʿnāʿ.", egAr: "أتاي بنعناع", ok: false, why: "Atāy n'existe qu'au Maghreb et en Afrique de l'Ouest. Un serveur cairote ne reconnaîtra pas le mot." },
      { eg: "Chāy bi-laban.", egAr: "شاي بلبن", ok: false, why: "C'est un faux ami : en Égypte, laban veut dire le lait ordinaire, pas le lben fermenté marocain. Vous commanderiez un thé au lait." }
    ],
    rule: "Le marocain atāy vient du chinois par le parler du sud (tʰe en minnan), alors que l'égyptien chāy vient de la forme chinoise du nord (chá) par le persan et le turc. Le fos7a dit aussi chāy. Au Caire, le thé est souvent servi très sucré ; précisez sukkar khafīf (« peu de sucre ») si vous le voulez moins sucré."
  },
  {
    id: "m1-19",
    theme: "Chiffres",
    dz: "Mya.",
    dzAr: "مية",
    fr: "Cent (livres égyptiennes).",
    options: [
      { eg: "Miʾat junayh.", egAr: "مائة جنيه", ok: false, why: "C'est la lecture du fos7a, telle qu'on la lit sur un billet. Au marché, elle sonne très formelle." },
      { eg: "Miyya dirham.", egAr: "مية درهم", ok: false, why: "Le dirham n'a pas cours en Égypte : on compte en genēh (livre) et en ʾirch (piastre). De plus, miyya ne prend pas cette forme devant un nom." },
      { eg: "Mīt genēh.", egAr: "مية جنيه", ok: true, why: "Devant un nom, miyya devient mīt : mīt genēh (cent livres). Notez le g de genēh, prononciation cairote du ج." }
    ],
    rule: "Miyya (racine م-ء-ي, fos7a miʾa) devient mīt à l'état construit, c'est-à-dire devant le nom compté : mīt genēh, mīt sana. Le marocain dit simplement mya derhem. La monnaie égyptienne est le genēh (de l'anglais guinea), divisé en 100 ʾirch, et le ج se prononce g au Caire."
  },
  // ───────────── Niveau 2 : phrases courtes ─────────────
  {
    id: "m1-20",
    theme: "Restaurant",
    dz: "Jūj d l-qhāwi bla sukkar.",
    dzAr: "جوج د القهاوي بلا سكر",
    fr: "Deux cafés sans sucre.",
    options: [
      { eg: "Gōz ʾahwa sāda.", egAr: "جوز قهوة سادة", ok: false, why: "Gōz veut dire « une paire » ou « un mari » au Caire. Le serveur comprendra peut-être, mais la phrase sonne bizarre." },
      { eg: "Jūj d l-qhāwi bla sukkar.", egAr: "جوج د القهاوي بلا سكر", ok: false, why: "Jūj, d (« de ») et bla sont tous marocains. Seul sukkar serait reconnu par le serveur." },
      { eg: "Itnēn ʾahwa mazbūṭ.", egAr: "اتنين قهوة مظبوط", ok: false, why: "C'est un vrai piège : mazbūṭ veut dire « juste dosé », c'est-à-dire avec un sucre moyen. Vous recevriez deux cafés sucrés." },
      { eg: "Itnēn ʾahwa sāda.", egAr: "اتنين قهوة سادة", ok: true, why: "Pour commander, l'Égyptien met le chiffre devant le nom au singulier : itnēn ʾahwa. Sāda (« nature ») veut dire sans sucre." }
    ],
    rule: "Au café égyptien, on précise le sucre par un mot : sāda (sans), ʿala r-rīḥa (à peine), mazbūṭ (moyen), ziyāda (très sucré). Pour commander, on dit chiffre + nom au singulier (itnēn ʾahwa, talāta chāy), sans le d marocain. Le ق de qahwa (racine ق-ه-و) se prononce ʾ au Caire : ʾahwa."
  },
  {
    id: "m1-21",
    theme: "Restaurant",
    dz: "L-ḥsāb ʿafāk.",
    dzAr: "الحساب عافاك",
    fr: "L'addition, s'il te plaît.",
    options: [
      { eg: "Il-ḥisāb ʿafāk.", egAr: "الحساب عافاك", ok: false, why: "Il-ḥisāb est correct, mais ʿafāk reste marocain. Le serveur ne comprendra pas cette formule de politesse." },
      { eg: "Il-ḥisāb law samaḥt.", egAr: "الحساب لو سمحت", ok: true, why: "C'est la phrase exacte qu'on utilise au Caire. Le mot ḥisāb est commun aux deux dialectes, avec une voyelle en plus en égyptien." },
      { eg: "Il-ḥisāb ʿaychek.", egAr: "الحساب عيشك", ok: false, why: "ʿAychek est la formule algérienne. Au Caire, ʿēch veut dire « pain » : la phrase n'a pas de sens." }
    ],
    rule: "Ḥisāb vient de la racine ح-س-ب (compter), comme le fos7a ḥisāb. Le marocain réduit les voyelles courtes (l-ḥsāb), alors que l'égyptien les garde (il-ḥisāb) et dit il- au lieu de l- pour l'article. Pour payer, on dit ana ḥadfaʿ (« c'est moi qui paie »)."
  },
  {
    id: "m1-22",
    theme: "Conjugaison",
    dz: "Ma fhemtch.",
    dzAr: "ما فهمتش",
    fr: "Je n'ai pas compris.",
    options: [
      { eg: "Ma fhemtch.", egAr: "ما فهمتش", ok: false, why: "La négation ma…ch est la même, mais la voyelle marocaine (fhem) sonne étrangère. Le Caire dit fhim avec un i." },
      { eg: "Lam afham.", egAr: "لم أفهم", ok: false, why: "Lam afham est la négation du fos7a. Elle est comprise, mais elle sonne très littéraire." },
      { eg: "Mafhimtich.", egAr: "مفهمتش", ok: true, why: "Mafhimtich suit la même logique que votre ma fhemtch : ma- devant et -ch à la fin. Seule la voyelle change (fhim au lieu de fhem), et l'égyptien ajoute un i avant le -ch." }
    ],
    rule: "Le marocain et l'égyptien partagent la négation verbale en deux morceaux, ma-…-ch, héritée du fos7a mā… chayʾ (« pas… une chose »). L'égyptien insère souvent un i avant le ch : mafhimtich, makaltich. Le verbe vient de la racine ف-ه-م (comprendre)."
  },
  {
    id: "m1-23",
    theme: "Conjugaison",
    dz: "Klīt.",
    dzAr: "كليت",
    fr: "J'ai mangé.",
    options: [
      { eg: "Bākul.", egAr: "باكل", ok: false, why: "Bākul est le présent (« je mange »). Il ne dit pas que le repas est terminé." },
      { eg: "Akalt.", egAr: "أكلت", ok: true, why: "Akalt est le passé égyptien à la première personne, très proche du fos7a akaltu. Pour refuser poliment de manger, on dit akalt, al-ḥamdu lillāh." },
      { eg: "Klīt.", egAr: "كليت", ok: false, why: "Klīt est la forme marocaine, qui conjugue ce verbe comme un verbe à finale faible (klā, klīt). Un Égyptien le comprendra difficilement." }
    ],
    rule: "Le verbe « manger » vient de la racine ء-ك-ل. L'égyptien la conjugue régulièrement au passé : akal (il), akalt (je, tu), akalna (nous). Le marocain a perdu le hamza initial et traite le verbe comme klā / klīt, sur le modèle des verbes à finale faible."
  },
  {
    id: "m1-24",
    theme: "Conjugaison",
    dz: "Ma bghītch.",
    dzAr: "ما بغيتش",
    fr: "Je ne veux pas.",
    options: [
      { eg: "Mich ʿāyiz.", egAr: "مش عايز", ok: true, why: "ʿĀyiz étant un participe et non un verbe, il se nie avec mich, pas avec ma…ch. À une femme : mich ʿayza." },
      { eg: "Ma bghītch.", egAr: "ما بغيتش", ok: false, why: "Bghā n'est pas égyptien, donc toute la phrase marocaine passe inaperçue. Le vendeur continuera à insister." },
      { eg: "Māchi ʿāyiz.", egAr: "ماشي عايز", ok: false, why: "C'est le piège marocain par excellence : au Caire, māchi veut dire « d'accord ». Vous direz « d'accord, je veux », c'est-à-dire l'inverse." }
    ],
    rule: "L'égyptien nie les verbes avec ma-…-ch, mais les participes, adjectifs et noms avec mich : mich ʿāyiz, mich ghāli. Le marocain fait la même distinction avec māchi (māchi ghāli). Or māchi, en égyptien, est le participe de machā (« marcher ») et veut dire « d'accord, ça marche »."
  },
  {
    id: "m1-25",
    theme: "Conjugaison",
    dz: "Chnū bghīti ? (à une femme)",
    dzAr: "شنو بغيتي؟",
    fr: "Qu'est-ce que tu veux ? (à une femme)",
    options: [
      { eg: "ʿĀyiz ēh ?", egAr: "عايز إيه؟", ok: false, why: "ʿĀyiz est la forme masculine. Une femme comprendra, mais la phrase n'est pas accordée." },
      { eg: "Chnū bghīti ?", egAr: "شنو بغيتي؟", ok: false, why: "Chnū et bghīti sont marocains tous les deux. Une Égyptienne ne reconnaîtra pas la question." },
      { eg: "ʿAyza ēh ?", egAr: "عايزة إيه؟", ok: true, why: "ʿAyza est le participe féminin, et ēh se place à la fin. L'ordre est donc inversé par rapport à votre chnū bghīti." }
    ],
    rule: "Le participe ʿāyiz s'accorde comme un adjectif : ʿāyiz (masculin), ʿayza (féminin), ʿayzīn (pluriel). Le marocain marque le féminin par -i sur le verbe (bghīti), alors que l'égyptien le marque par -a sur le participe. Le mot interrogatif ēh se met après le verbe, à l'inverse du marocain."
  },
  {
    id: "m1-26",
    theme: "Conjugaison",
    dz: "Ghādi nmchi l l-matḥaf.",
    dzAr: "غادي نمشي للمتحف",
    fr: "Je vais aller au musée.",
    options: [
      { eg: "Ḥanrūḥ il-matḥaf.", egAr: "هنروح المتحف", ok: false, why: "Le futur ḥa- est juste, mais le n- marque « nous » en égyptien. Vous direz « nous irons au musée »." },
      { eg: "Ghādi nmchi l l-matḥaf.", egAr: "غادي نمشي للمتحف", ok: false, why: "Ghādi est le futur marocain et n'est pas compris au Caire. En plus, n- y signifie « nous », et yimchi veut plutôt dire « partir, marcher »." },
      { eg: "Ḥarūḥ il-matḥaf.", egAr: "هروح المتحف", ok: true, why: "Ḥa- marque le futur et a- marque « je » : ḥa-arūḥ se contracte en ḥarūḥ. L'égyptien n'a même pas besoin de préposition après un verbe de mouvement." }
    ],
    rule: "Le futur égyptien se forme avec ḥa- (écrit ه ou ح) devant l'inaccompli : ḥarūḥ (j'irai), ḥatrūḥ (tu iras), ḥanrūḥ (nous irons). Ce ḥa- vient de rāyiḥ (« allant », racine ر-و-ح), exactement comme le marocain ghādi vient de ghādi (« allant », racine غ-د-و). Pour « aller », le Caire dit rāḥ / yirūḥ, là où le Maroc dit mchā / ymchi."
  },
  {
    id: "m1-27",
    theme: "Verbes",
    dz: "Kanqalleb ʿla l-otēl.",
    dzAr: "كنقلب على الأوطيل",
    fr: "Je cherche l'hôtel.",
    options: [
      { eg: "Kanqalleb ʿala il-fondoʾ.", egAr: "كنقلب على الفندق", ok: false, why: "Le préfixe ka- et le verbe qalleb sont marocains. Avec le q prononcé, la phrase sonne doublement étrangère." },
      { eg: "Baʾallib ʿala il-fondoʾ.", egAr: "بقلب على الفندق", ok: false, why: "En égyptien, ʾallib veut dire « retourner, feuilleter » (ʾallib il-ṣafḥa, « tourne la page »). La phrase ne veut pas dire que vous cherchez l'hôtel." },
      { eg: "Badawwar ʿala il-fondoʾ.", egAr: "بدور على الفندق", ok: true, why: "Dawwar ʿala est le « chercher » égyptien, avec bi- pour le présent et a- pour « je ». Au Caire, on dit aussi bien il-fondoʾ que il-otēl." }
    ],
    rule: "Le verbe égyptien dawwar ʿala vient de la racine د-و-ر (tourner) : on « tourne autour » de ce qu'on cherche. Le marocain qalleb ʿla vient de ق-ل-ب (retourner) : on « retourne » les choses pour trouver. Au Caire, ʾallib a gardé le seul sens concret de « retourner »."
  },
  {
    id: "m1-28",
    theme: "Verbes",
    dz: "ʿṬīni qerʿa d l-ma ʿafāk.",
    dzAr: "عطيني قرعة د الما عافاك",
    fr: "Donne-moi une bouteille d'eau, s'il te plaît.",
    options: [
      { eg: "Iddīni ʾizāzit mayya law samaḥt.", egAr: "إديني إزازة مية لو سمحت", ok: true, why: "Iddīni est le « donne-moi » égyptien, ʾizāza est la bouteille et mayya l'eau. La construction sans d (« de ») est normale : ʾizāzit mayya." },
      { eg: "ʿṬīni qerʿa d l-ma ʿafāk.", egAr: "عطيني قرعة د الما عافاك", ok: false, why: "Aucun des mots n'est égyptien. Au Caire, ʾarʿa (le même mot prononcé à l'égyptienne) désigne une courge, pas une bouteille." },
      { eg: "Aʿṭinī zujājat māʾ min faḍlik.", egAr: "أعطني زجاجة ماء من فضلك", ok: false, why: "C'est du fos7a impeccable, mais il sonne comme un livre de grammaire. On vous servira, en souriant." }
    ],
    rule: "« Donner » se dit idda / yiddi en égyptien (de la racine أ-د-ي, « remettre »), et ʿṭā / yʿṭi en marocain (racine ع-ط-و, comme le fos7a aʿṭā). L'égyptien ʾizāza vient du fos7a zujāja, avec le ج devenu z. Mayya (« eau ») remplace le l-ma marocain et le fos7a māʾ."
  },
  {
    id: "m1-29",
    theme: "Directions",
    dz: "Dūr ʿla limen.",
    dzAr: "دور على ليمن",
    fr: "Tourne à droite.",
    options: [
      { eg: "Ḥawwid ʿala ich-chimāl.", egAr: "حوّد على الشمال", ok: false, why: "Le verbe est juste, mais ich-chimāl veut dire « la gauche ». Le chauffeur tournera du mauvais côté." },
      { eg: "Dūr ʿla limen.", egAr: "دور على ليمن", ok: false, why: "Limen est la forme marocaine de « droite » et n'est pas comprise au Caire. Dūr signifie plutôt « fais un tour » en égyptien." },
      { eg: "Ḥawwid ʿala il-yimīn.", egAr: "حوّد على اليمين", ok: true, why: "Ḥawwid est le verbe égyptien pour « tourne » dans une rue, et il-yimīn veut dire « la droite ». On entend aussi ḥawwid yimīn, sans ʿala." }
    ],
    rule: "Ḥawwid vient de la racine ح-ي-د (dévier), comme le fos7a ḥāda. Yimīn (droite) et limen viennent de la même racine ي-م-ن que le fos7a yamīn ; le marocain a fusionné l'article l- avec le mot. « Gauche » se dit chimāl en égyptien et liser au Maroc."
  },
  {
    id: "m1-30",
    theme: "Directions",
    dz: "Fīn kāyn bīt l-ma ?",
    dzAr: "فين كاين بيت الما؟",
    fr: "Où sont les toilettes ?",
    options: [
      { eg: "Fēn bēt il-mayya ?", egAr: "فين بيت المية؟", ok: false, why: "C'est une traduction mot à mot : au Caire, bēt il-mayya voudrait dire « la maison de l'eau ». On vous comprendra peut-être, mais ce n'est pas l'expression." },
      { eg: "Il-ḥammām fēn ?", egAr: "الحمام فين؟", ok: true, why: "Au Caire, ḥammām désigne les toilettes et la salle de bains. Le mot interrogatif fēn se met naturellement à la fin." },
      { eg: "Fīn kāyn bīt l-ma ?", egAr: "فين كاين بيت الما؟", ok: false, why: "Kāyn et bīt l-ma sont marocains. Seul fīn serait reconnu." }
    ],
    rule: "C'est un faux ami classique : au Maroc, le ḥammām est le bain public, alors qu'au Caire, c'est la salle de bains ou les toilettes. Le mot vient de la racine ح-م-م (chauffer). L'égyptien n'utilise pas kāyn (« il y a ») dans cette question : il met simplement le nom puis fēn."
  },
  {
    id: "m1-31",
    theme: "Souk et prix",
    dz: "Naqqeṣ chwiya ʿafāk.",
    dzAr: "نقص شوية عافاك",
    fr: "Baisse un peu (le prix), s'il te plaît.",
    options: [
      { eg: "Zawwid chwayya law samaḥt.", egAr: "زوّد شوية لو سمحت", ok: false, why: "Zawwid veut dire « augmente ». Le vendeur sera ravi, mais vous payerez plus cher." },
      { eg: "ʾAllil chwayya law samaḥt.", egAr: "قلّل شوية لو سمحت", ok: true, why: "ʾAllil (« réduis ») est le verbe qu'on entend au souk pour marchander. Le ق se prononce ʾ au Caire." },
      { eg: "Naqqeṣ chwiya ʿafāk.", egAr: "نقص شوية عافاك", ok: false, why: "C'est la phrase marocaine entière, avec le q et ʿafāk. Le vendeur devinera peut-être, mais elle ne sonne pas égyptienne." }
    ],
    rule: "ʾAllil vient de la racine ق-ل-ل (être peu), comme le fos7a qalīl (« peu ») : réduire, c'est « rendre peu ». Le marocain naqqeṣ vient de ن-ق-ص (diminuer). Chwiya devient chwayya au Caire. On demande aussi ākhir kalām kām ? (« ton dernier prix ? »)."
  },
  {
    id: "m1-32",
    theme: "Souk et prix",
    dz: "Ma ʿandīch d-drāhem.",
    dzAr: "ما عنديش الدراهم",
    fr: "Je n'ai pas d'argent.",
    options: [
      { eg: "Maʿandīch fulūs.", egAr: "معنديش فلوس", ok: true, why: "Fulūs est le mot égyptien pour « argent ». La négation maʿandīch est presque identique à votre ma ʿandīch." },
      { eg: "Maʿandīch drāhim.", egAr: "معنديش دراهم", ok: false, why: "Drāhem pour « argent » est marocain. Au Caire, darāhim évoque des pièces anciennes ou une monnaie étrangère." },
      { eg: "Lā amliku nuqūdan.", egAr: "لا أملك نقوداً", ok: false, why: "C'est du fos7a très formel. Il sonne comme une déclaration écrite et pas comme une réponse à un vendeur." }
    ],
    rule: "Maʿandīch se construit avec ʿand (« chez », la possession) + la négation ma-…-ch, exactement comme le marocain. Fulūs vient du fos7a fals (petite pièce de monnaie, racine ف-ل-س), que le marocain connaît aussi sous la forme flūs. Au Caire, fulūs est le seul mot courant."
  },
  {
    id: "m1-33",
    theme: "Souk et prix",
    dz: "Ghīr kanchūf.",
    dzAr: "غير كنشوف",
    fr: "Je regarde seulement.",
    options: [
      { eg: "Ana katfarrag bass.", egAr: "أنا كتفرج بس", ok: false, why: "Le verbe et bass sont égyptiens, mais le préfixe ka- est marocain. Au Caire, le présent se forme avec bi-." },
      { eg: "Ghīr kanchūf.", egAr: "غير كنشوف", ok: false, why: "Ghīr au sens de « seulement » et le préfixe ka- sont marocains. Au Caire, ghēr veut dire « autre que » ou « sans »." },
      { eg: "Ana batfarrag bass.", egAr: "أنا بتفرج بس", ok: true, why: "Batfarrag (« je regarde, je fais un tour ») et bass (« seulement ») sont la formule exacte du souk égyptien. Bass se place à la fin." }
    ],
    rule: "Itfarrag vient de la racine ف-ر-ج (se dégager, se divertir), comme le marocain tferrej (« regarder un spectacle ») : on regarde « pour le plaisir ». Bass (« seulement ») se met en fin de phrase, là où le marocain met ghīr devant. Au présent, ka- devient bi- : kantferrej → batfarrag."
  },
  {
    id: "m1-34",
    theme: "Souk et prix",
    dz: "Wakha, ghādi nākhdu.",
    dzAr: "واخا، غادي ناخدو",
    fr: "D'accord, je le prends.",
    options: [
      { eg: "Wakha, ghādi nākhdu.", egAr: "واخا، غادي ناخدو", ok: false, why: "Wakha et ghādi sont marocains et ne sont pas compris au Caire. Le vendeur ne saura pas si vous achetez." },
      { eg: "Māchi, ḥākhdu.", egAr: "ماشي، هاخده", ok: true, why: "Māchi est le « d'accord » égyptien, et ḥākhdu signifie « je le prendrai ». Attention, votre māchi marocain (« pas ») a ici le sens inverse." },
      { eg: "Māchi, ḥanākhdu.", egAr: "ماشي، هناخده", ok: false, why: "Le n- marque « nous » en égyptien : vous direz « nous le prendrons ». C'est compréhensible, mais ce n'est pas ce que vous voulez dire." }
    ],
    rule: "Ḥākhdu se décompose en ḥa- (futur) + ākhud (je prends, racine ء-خ-ذ) + -u (le) ; le marocain dit ghādi nākhdu avec n- pour « je ». Māchi est le participe de machā (« marcher ») : « ça marche ». Le Caire dit aussi ṭayyib ou tamām pour « d'accord »."
  },
  {
    id: "m1-35",
    theme: "Transport",
    dz: "Ddīni l l-maṭār.",
    dzAr: "دّيني للمطار",
    fr: "Emmène-moi à l'aéroport.",
    options: [
      { eg: "Iddīni il-maṭār.", egAr: "إديني المطار", ok: false, why: "C'est un faux ami : en égyptien, iddīni veut dire « donne-moi ». Vous demanderez au chauffeur de vous « donner l'aéroport »." },
      { eg: "Waṣṣalni il-maṭār.", egAr: "وصّلني المطار", ok: true, why: "Waṣṣalni (« fais-moi arriver ») est la formule normale avec un taxi ou un Uber. La préposition n'est pas nécessaire devant le lieu." },
      { eg: "Ddīni l l-maṭār ʿafāk.", egAr: "دّيني للمطار عافاك", ok: false, why: "C'est la phrase marocaine entière. Le chauffeur entendra iddīni (« donne-moi ») et ne comprendra pas ʿafāk." }
    ],
    rule: "Waṣṣal vient de la racine و-ص-ل (arriver) : waṣṣalni signifie « fais-moi arriver ». Le marocain ddā / yddi (« emmener ») ressemble à l'égyptien idda / yiddi (« donner »), d'où le quiproquo. Après les verbes de mouvement, l'égyptien omet souvent la préposition : waṣṣalni il-fondoʾ."
  },
  {
    id: "m1-36",
    theme: "Transport",
    dz: "Ḥbes hna ʿafāk.",
    dzAr: "حبس هنا عافاك",
    fr: "Arrête-toi ici, s'il te plaît.",
    options: [
      { eg: "Nazzilni hina law samaḥt.", egAr: "نزّلني هنا لو سمحت", ok: true, why: "Nazzilni (« fais-moi descendre ») est ce qu'on dit au chauffeur pour s'arrêter. On entend aussi ʿala gamb hina (« sur le côté, ici »)." },
      { eg: "Iḥbis hina.", egAr: "احبس هنا", ok: false, why: "C'est un faux ami : en égyptien, ḥabas veut dire surtout « emprisonner ». Le chauffeur comprendra mal votre demande." },
      { eg: "Ḥbes hna ʿafāk.", egAr: "حبس هنا عافاك", ok: false, why: "C'est la phrase marocaine. Hna et ʿafāk ne sont pas égyptiens, et ḥbes y sonne comme « enferme »." }
    ],
    rule: "Nazzil vient de la racine ن-ز-ل (descendre) : nazzilni signifie « fais-moi descendre ». Le marocain ḥbes vient de ح-ب-س (retenir), qui a gardé en égyptien le sens de « mettre en prison » (il-ḥabs, la prison). « Ici » se dit hina au Caire et hna au Maroc."
  },
  {
    id: "m1-37",
    theme: "Transport",
    dz: "L-mḥaṭṭa dyāl t-trān.",
    dzAr: "المحطة ديال التران",
    fr: "La gare (du train).",
    options: [
      { eg: "Maḥaṭṭit il-qiṭār.", egAr: "محطة القطار", ok: false, why: "C'est la forme écrite qu'on lit sur les panneaux. Prononcer le q et dire qiṭār sonne trop formel à l'oral." },
      { eg: "L-mḥaṭṭa dyāl t-trān.", egAr: "المحطة ديال التران", ok: false, why: "Trān vient du français et n'est pas compris au Caire. Le dyāl (« de ») est aussi marocain." },
      { eg: "Maḥaṭṭit il-ʾaṭr.", egAr: "محطة القطر", ok: true, why: "ʾAṭr est le mot oral pour « train », avec le ق prononcé ʾ. On relie les deux noms directement, sans d ni dyāl : maḥaṭṭit il-ʾaṭr." }
    ],
    rule: "L'égyptien relie deux noms par l'état construit, sans préposition : maḥaṭṭa devient maḥaṭṭit devant le nom qui suit. Le marocain utilise dyāl ou d. ʾAṭr vient de la racine ق-ط-ر (aller à la file), comme le fos7a qiṭār. La grande gare du Caire s'appelle maḥaṭṭit Ramsīs."
  },
  {
    id: "m1-38",
    theme: "Hôtel",
    dz: "ʿAndi réservation.",
    dzAr: "عندي ريزيرفاسيون",
    fr: "J'ai une réservation.",
    options: [
      { eg: "ʿAndi ḥajz.", egAr: "عندي حجز", ok: false, why: "Le mot est juste, mais le ج prononcé j à la marocaine sonne étranger. Au Caire, on dit ḥagz avec un g dur." },
      { eg: "ʿAndi ḥagz.", egAr: "عندي حجز", ok: true, why: "Ḥagz est le mot égyptien pour « réservation ». On ajoute volontiers bi-sm (« au nom de ») et son nom." },
      { eg: "ʿAndi rizirvāsyōn.", egAr: "عندي ريزرفاسيون", ok: false, why: "Le mot français, très courant au Maroc, n'est pas utilisé au Caire. On y emprunte plutôt à l'anglais, ou on dit ḥagz." }
    ],
    rule: "Ḥagz vient de la racine ح-ج-ز (retenir, réserver), comme le fos7a ḥajz. Au Caire, le ج se prononce toujours g dur : ḥagz, gamīl, genēh. Le marocain emprunte au français (réservation), alors que l'égyptien garde le mot arabe ou emprunte à l'anglais."
  },
  {
    id: "m1-39",
    theme: "Hôtel",
    dz: "Ma kaynch l-ma skhūn.",
    dzAr: "ما كاينش الما سخون",
    fr: "Il n'y a pas d'eau chaude.",
    options: [
      { eg: "Mafīch mayya sukhn.", egAr: "مفيش مية سخن", ok: false, why: "Mayya est féminin en égyptien : l'adjectif doit être accordé, sukhna. Au Maroc, l-ma est masculin, d'où l'erreur." },
      { eg: "Ma kaynch l-ma skhūn.", egAr: "ما كاينش الما سخون", ok: false, why: "Kayn (« il y a ») et l-ma sont marocains. Le réceptionniste ne comprendra pas votre plainte." },
      { eg: "Mafīch mayya sukhna.", egAr: "مفيش مية سخنة", ok: true, why: "Mafīch est le « il n'y a pas » égyptien, et mayya sukhna est l'eau chaude au féminin. C'est la phrase exacte à dire à la réception." }
    ],
    rule: "« Il y a » se dit fīh en égyptien (« dedans »), et sa négation est mafīch (ma + fī + ch), là où le marocain dit kāyn / ma kaynch (racine ك-و-ن, « être »). Mayya est féminin, donc ses adjectifs prennent -a : mayya sukhna, mayya sāʾʿa (froide). Sukhn vient de la racine س-خ-ن (chauffer), comme le marocain skhūn."
  },
  {
    id: "m1-40",
    theme: "Hôtel",
    dz: "L-bīt māchi nqi.",
    dzAr: "البيت ماشي نقي",
    fr: "La chambre n'est pas propre.",
    options: [
      { eg: "Il-ōḍa māchi naḍīfa.", egAr: "الأوضة ماشي نضيفة", ok: false, why: "C'est le piège de māchi : au Caire, il veut dire « d'accord ». Le réceptionniste entendra « la chambre, d'accord, propre »." },
      { eg: "Il-ōḍa mich naḍīfa.", egAr: "الأوضة مش نضيفة", ok: true, why: "Mich nie l'adjectif, et naḍīfa s'accorde avec ōḍa, qui est féminin. C'est la plainte claire et polie." },
      { eg: "L-bīt māchi nqi.", egAr: "البيت ماشي نقي", ok: false, why: "Bīt veut dire « maison » au Caire, māchi « d'accord » et nqi n'est pas égyptien. La phrase n'a aucun sens pour un Égyptien." }
    ],
    rule: "Pour nier un adjectif, l'égyptien utilise mich là où le marocain utilise māchi. Naḍīf (propre) vient de la racine ن-ظ-ف, comme le fos7a naẓīf ; le ظ se prononce ḍ au Caire. Le marocain nqi vient de ن-ق-ي (pur), qui n'est pas utilisé pour la propreté en Égypte."
  },
  {
    id: "m1-41",
    theme: "Hôtel",
    dz: "Chnū hūwa l-mot de passe dyāl l-wifi ?",
    dzAr: "شنو هو المو دو پاس ديال الويفي؟",
    fr: "Quel est le mot de passe du wifi ?",
    options: [
      { eg: "Il-bāsword dyāl il-wāy-fāy ēh ?", egAr: "الباسورد ديال الواي فاي إيه؟", ok: false, why: "La structure est égyptienne, mais dyāl est marocain. Au Caire, on dit bitāʿ." },
      { eg: "Il-bāsword bitāʿ il-wāy-fāy ēh ?", egAr: "الباسورد بتاع الواي فاي إيه؟", ok: true, why: "Bitāʿ remplace votre dyāl, et ēh se met à la fin. On prononce wifi à l'anglaise, wāy-fāy." },
      { eg: "Chnū hūwa il-bāsword bitāʿ il-wāy-fāy ?", egAr: "شنو هو الباسورد بتاع الواي فاي؟", ok: false, why: "Le bitāʿ est juste, mais chnū est marocain et n'est pas compris au Caire. En égyptien, la question se met à la fin." }
    ],
    rule: "Le possessif analytique « de » se dit bitāʿ en égyptien (féminin bitāʿit, pluriel bitūʿ) et dyāl en marocain ; les deux remplacent l'état construit du fos7a. L'égyptien met le mot interrogatif en fin de phrase. Au Caire, l'informatique emprunte à l'anglais (bāsword, wāy-fāy), pas au français."
  },
  // ───────────── Niveau 3 : phrases complètes ─────────────
  {
    id: "m1-42",
    theme: "Chiffres",
    dz: "Bghīt bīt l-jūj d l-lyāli.",
    dzAr: "بغيت بيت لجوج د الليالي",
    fr: "Je veux une chambre pour deux nuits.",
    options: [
      { eg: "ʿĀyiz ōḍa li-tnēn layāli.", egAr: "عايز أوضة لاتنين ليالي", ok: false, why: "La phrase est compréhensible, mais l'égyptien n'utilise pas itnēn + pluriel pour deux. Il emploie la forme du duel." },
      { eg: "Bghīt ōḍa l-jūj lyāli.", egAr: "بغيت أوضة لجوج ليالي", ok: false, why: "Bghīt et jūj sont marocains. Seul le mot ōḍa sera reconnu." },
      { eg: "ʿĀyiz ōḍa li-lēltēn.", egAr: "عايز أوضة لليلتين", ok: true, why: "Lēltēn est le duel égyptien de lēla (« nuit ») : la terminaison -ēn signifie « deux ». C'est exactement la forme du fos7a laylatayn." }
    ],
    rule: "L'égyptien a gardé le duel du fos7a (-ayn → -ēn) pour les noms courants : lēltēn (deux nuits), yumēn (deux jours), mitēn (deux cents). Le marocain l'a perdu et dit jūj + pluriel. Lēla vient de la racine ل-ي-ل (nuit)."
  },
  {
    id: "m1-43",
    theme: "Restaurant",
    dz: "Bla l-ḥārr ʿafāk.",
    dzAr: "بلا الحار عافاك",
    fr: "Sans piment, s'il te plaît.",
    options: [
      { eg: "Min ghēr ḥarr law samaḥt.", egAr: "من غير حر لو سمحت", ok: false, why: "C'est un faux ami : en égyptien, ḥarr veut dire « la chaleur » (il-gaww ḥarr, « il fait chaud »). Le serveur ne comprendra pas que vous parlez de piment." },
      { eg: "Bla l-ḥārr ʿafāk.", egAr: "بلا الحار عافاك", ok: false, why: "Bla et ʿafāk sont maghrébins, et l-ḥārr n'est pas le mot égyptien pour le piment. Le serveur ne comprendra pas votre demande." },
      { eg: "Min ghēr chaṭṭa law samaḥt.", egAr: "من غير شطة لو سمحت", ok: true, why: "Chaṭṭa est le piment ou la sauce pimentée en Égypte, et min ghēr veut dire « sans ». C'est la phrase à dire au comptoir de koshari." }
    ],
    rule: "« Sans » se dit min ghēr en égyptien (littéralement « d'autre que », racine غ-ي-ر), là où le marocain dit bla, du fos7a bi-lā. Le fos7a ḥārr (racine ح-ر-ر, chaleur) a pris le sens de « pimenté » au Maroc, mais pas au Caire. Pour « pimenté », l'égyptien dit ḥarrāʾ ou fīh chaṭṭa."
  },
  {
    id: "m1-44",
    theme: "Directions",
    dz: "Kifāch nmchi l l-matḥaf ?",
    dzAr: "كيفاش نمشي للمتحف؟",
    fr: "Comment je vais au musée ?",
    options: [
      { eg: "Izzāy nrūḥ il-matḥaf ?", egAr: "إزاي نروح المتحف؟", ok: false, why: "Les mots sont égyptiens, mais le n- marque « nous ». Vous demandez « comment allons-nous au musée ? », ce qui reste compréhensible mais imprécis." },
      { eg: "Arūḥ il-matḥaf izzāy ?", egAr: "أروح المتحف إزاي؟", ok: true, why: "A- marque « je », et izzāy (« comment ») se place à la fin, comme fēn et imta. C'est la question naturelle à poser à un passant." },
      { eg: "Kifāch nmchi l l-matḥaf ?", egAr: "كيفاش نمشي للمتحف؟", ok: false, why: "Kifāch est maghrébin, et nmchi y signifie « nous partons ». Le passant ne comprendra pas votre question." }
    ],
    rule: "Izzāy (« comment ») vient de ayy zayy (« de quelle façon »), comme izzayyak (« comment vas-tu »). Le marocain kifāch vient de kīf + ach. L'égyptien place volontiers les mots interrogatifs en fin de phrase et marque « je » par a- : arūḥ, akhud, aʿmil."
  },
  {
    id: "m1-45",
    theme: "Transport",
    dz: "Fuqāch kaykhrej t-trān ?",
    dzAr: "فوقاش كيخرج التران؟",
    fr: "Le train part quand ?",
    options: [
      { eg: "Il-ʾaṭr kayʾūm imta ?", egAr: "القطر كيقوم إمتى؟", ok: false, why: "Le vocabulaire est égyptien, mais le préfixe ka- du présent marocain s'est glissé dans le verbe. Au Caire, on dit biyʾūm." },
      { eg: "Fuqāch kaykhrej t-trān ?", egAr: "فوقاش كيخرج التران؟", ok: false, why: "Fuqāch, ka- et trān sont marocains. Le guichetier ne reconnaîtra que le verbe khrej." },
      { eg: "Il-ʾaṭr biyʾūm imta ?", egAr: "القطر بيقوم إمتى؟", ok: true, why: "Au Caire, un train ou un bus « se lève » (yiʾūm) quand il part. Bi- marque le présent et imta se place à la fin." }
    ],
    rule: "L'égyptien emploie ʾām / yiʾūm (racine ق-و-م, « se lever ») pour le départ d'un train, d'un bus ou d'un bateau : il-ʾaṭr ʾām (« le train est parti »). Le marocain dit khrej (« sortir », racine خ-ر-ج). Le présent se forme avec bi- (biyʾūm) là où le marocain met ka- (kaykhrej)."
  }
];
