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
      { eg: "Na3am.", egAr: "نعم", ok: false, why: "Na3am est le « oui » du fos7a. Au Caire, on l'entend surtout quand on répond à un appel (« oui ? », « pardon ? »), et il sonne très formel comme simple « oui »." }
    ],
    rule: "Au Caire, « oui » se dit aywa (familier : āh) et « non » se dit la2, avec un coup de glotte final à la place du lā du fos7a et du lla marocain. Le iyyeh marocain n'existe pas en Égypte et se confond avec ēh (« quoi ? »). Le fos7a na3am reste compris, mais on le réserve aux situations formelles."
  },
  {
    id: "m1-02",
    theme: "Politesse",
    dz: "3afāk.",
    dzAr: "عافاك",
    fr: "S'il te plaît.",
    options: [
      { eg: "3afāk.", egAr: "عافاك", ok: false, why: "3afāk est typiquement marocain et n'existe pas en Égypte. Votre interlocuteur ne comprendra pas que vous demandez poliment quelque chose." },
      { eg: "3aychek.", egAr: "عيشك", ok: false, why: "3aychek est la formule algérienne. Au Caire, 3ēch veut dire « pain », et la formule n'a aucun sens de politesse." },
      { eg: "Law sama7t.", egAr: "لو سمحت", ok: true, why: "Law sama7t (à une femme : law sama7ti) est le « s'il vous plaît » du Caire. On l'emploie aussi pour interpeller un serveur ou un passant." }
    ],
    rule: "Law sama7t signifie littéralement « si tu permets » et vient de la racine س-م-ح (permettre, pardonner), comme le fos7a sama7a. Il s'accorde : law sama7t (homme), law sama7ti (femme), law sama7tu (pluriel). Le 3afāk marocain vient de la racine ع-ف-و (pardon, dispense), mais cette formule n'existe pas en Égypte."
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
    rule: "Le marocain fīn et l'égyptien fēn viennent tous deux de fī ayn (« dans quel lieu ») ; ils s'écrivent même pareil (فين). Le Caire prononce la diphtongue ay en ē, alors que le Maroc la ferme en ī. En égyptien, le mot interrogatif se place volontiers en fin de phrase : il-mat7af fēn ? (« le musée, il est où ? »)."
  },
  {
    id: "m1-04",
    theme: "Questions",
    dz: "Fu9āch ?",
    dzAr: "فوقاش؟",
    fr: "Quand ?",
    options: [
      { eg: "Imta ?", egAr: "إمتى؟", ok: true, why: "Imta est le « quand » égyptien. On dit par exemple 7atīgi imta ? (« tu viens quand ? »)." },
      { eg: "Fu9āch ?", egAr: "فوقاش؟", ok: false, why: "Fu9āch est purement marocain et un Égyptien ne le reconnaîtra pas. Il pourrait même l'entendre comme fō9 (« en haut »)." },
      { eg: "Matā ?", egAr: "متى؟", ok: false, why: "Matā est la forme du fos7a. Elle est comprise, mais personne ne l'emploie dans la conversation au Caire." }
    ],
    rule: "Imta dérive directement du fos7a matā, avec une voyelle ajoutée devant. Le marocain fu9āch est une forme propre au Maroc, que l'on rattache souvent à fī wa9t ach (« à quel moment », racine و-ق-ت). En égyptien, imta se place souvent en fin de phrase : il-9aṭr biy9ūm imta ?"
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
    rule: "Le marocain āch et l'égyptien ēh viennent tous deux de l'expression du fos7a ayy chay2 (« quelle chose »), qui a évolué différemment ; chnū y ajoute un pronom (ach + huwa). Ēh se place en général après ce qu'il interroge : ismak ēh ? (« tu t'appelles comment ? »). Attention au piège : ēh ressemble au « oui » marocain iyyeh."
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
      { eg: "Mā2ida.", egAr: "مائدة", ok: false, why: "Mā2ida est du fos7a et évoque plutôt un banquet ou le titre d'une sourate. Personne ne l'emploie pour réserver une table." }
    ],
    rule: "Le marocain ṭabla vient de l'espagnol et du français « table », alors que l'égyptien ṭarabēza vient du grec trapeza, par l'italien et le turc. En égyptien, ṭabla (racine ط-ب-ل, comme le fos7a ṭabl, « tambour ») désigne la darbouka. Le fos7a mā2ida reste réservé aux textes et à la langue soutenue."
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
      { eg: "3ala ṭūl.", egAr: "على طول", ok: true, why: "3ala ṭūl est le « tout droit » égyptien. Retenez aussi qu'il veut dire « tout de suite » ou « toujours » selon le contexte." }
    ],
    rule: "3ala ṭūl signifie littéralement « selon la longueur » et vient de la racine ط-و-ل (être long), comme le fos7a ṭūl. Le marocain nīchān vient du persan et turc nişan (« cible, visée ») : aller nīchān, c'est aller droit vers la cible. Au Caire, on dit imchi 3ala ṭūl (« va tout droit »)."
  },
  {
    id: "m1-11",
    theme: "Chiffres",
    dz: "Tleṭṭāch.",
    dzAr: "تلطاش",
    fr: "Treize.",
    options: [
      { eg: "Talattāchar.", egAr: "تلتاشر", ok: true, why: "Talattāchar est le treize égyptien. Retenez la terminaison -tāchar de 11 à 19 : 7idāchar, itnāchar, talattāchar." },
      { eg: "Tleṭṭāch.", egAr: "تلطاش", ok: false, why: "C'est la forme marocaine, sans le -ar final. Un Égyptien la devinera peut-être, mais elle ne sonne pas égyptienne." },
      { eg: "Thalāthata 3achar.", egAr: "ثلاثة عشر", ok: false, why: "C'est la forme du fos7a. Elle est trop longue et trop formelle pour un marché ou un taxi." }
    ],
    rule: "De 11 à 19, le fos7a dit nombre + 3achar (« dix »). Le marocain a réduit 3achar en -āch (tleṭṭāch, rba3ṭāch), alors que l'égyptien a gardé le r : -āchar (talattāchar, arba3tāchar). Le ث du fos7a devient t au Caire comme au Maroc."
  },
  {
    id: "m1-12",
    theme: "Souk et prix",
    dz: "Bch7āl ?",
    dzAr: "بشحال؟",
    fr: "C'est combien ?",
    options: [
      { eg: "Kam as-si3r ?", egAr: "كم السعر؟", ok: false, why: "C'est du fos7a correct (« quel est le prix ? »), mais il sonne raide au souk. Le vendeur comprendra que vous êtes étranger et pourra gonfler le prix." },
      { eg: "Bch7āl ?", egAr: "بشحال؟", ok: false, why: "Bch7āl est typiquement marocain. Un vendeur du Khan el-Khalili ne le reconnaîtra pas forcément." },
      { eg: "Bi-kām ?", egAr: "بكام؟", ok: true, why: "Bi-kām (« à combien ? ») est la question naturelle au souk. On dit da bi-kām ? (« ça, c'est combien ? »)." }
    ],
    rule: "Bi-kām est formé de bi- (« pour, à ») + kām (« combien »), du fos7a bi-kam. Le marocain bch7āl contient aussi bi-, mais avec ch7āl (de ayy chay2 7āl). On répond avec bi- : bi-3achara genēh (« dix livres »). Pour « combien » sans prix, on dit kām : 3andak kām sana ? (« quel âge as-tu ? »)."
  },
  {
    id: "m1-13",
    theme: "Politesse",
    dz: "Bslāma.",
    dzAr: "بسلامة",
    fr: "Au revoir.",
    options: [
      { eg: "Wadā3an.", egAr: "وداعاً", ok: false, why: "Wadā3an signifie « adieu » en fos7a. Il est solennel, voire dramatique, pour quitter une boutique." },
      { eg: "Ma3a s-salāma.", egAr: "مع السلامة", ok: true, why: "Ma3a s-salāma (« avec la paix ») est l'au revoir standard au Caire. On vous répondra souvent allāh yisallimak." },
      { eg: "Bslāma.", egAr: "بسلامة", ok: false, why: "Bslāma est la forme marocaine contractée. Elle sera peut-être devinée, mais elle n'est pas utilisée pour prendre congé en Égypte." }
    ],
    rule: "Le marocain bslāma et l'égyptien ma3a s-salāma viennent de la même racine س-ل-م (paix, être sain et sauf) ; seule la préposition change : bi- au Maroc, ma3a (« avec ») en Égypte. La réponse égyptienne est allāh yisallimak (à une femme : yisallimik). Le fos7a wadā3an est un adieu définitif."
  },
  {
    id: "m1-14",
    theme: "Politesse",
    dz: "Kī dāyr ?",
    dzAr: "كي داير؟",
    fr: "Comment ça va ? (à un homme)",
    options: [
      { eg: "Kīf 7ālak ?", egAr: "كيف حالك؟", ok: false, why: "Kīf 7ālak est du fos7a ou du levantin. On vous comprendra, mais cela ne sonne pas cairote." },
      { eg: "Izzayyak ?", egAr: "إزيك؟", ok: true, why: "Izzayyak (à une femme : izzayyik) est le « comment ça va » du Caire. On répond kwayyis, il-7amdu lillāh." },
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
      { eg: "Ana 3āyiz.", egAr: "أنا عايز", ok: true, why: "Ana 3āyiz (à une femme : ana 3ayza) est le « je veux » égyptien. On le complète directement : ana 3āyiz mayya." },
      { eg: "Urīd.", egAr: "أريد", ok: false, why: "Urīd est le « je veux » du fos7a. Il est compris, mais il sonne comme une phrase de manuel." }
    ],
    rule: "Ana 3āyiz est un participe actif de la racine ع-و-ز (avoir besoin) : il s'accorde en genre et en nombre (3āyiz, 3ayza, 3ayzīn). Le marocain bghīt est un accompli de la racine ب-غ-ي (désirer), qui a pris le sens de « vouloir ». Le fos7a dit urīd (racine ر-و-د). Comme 3āyiz est un participe, il ne porte pas la personne : ana précise « je », mais on l'omet souvent quand le contexte est clair."
  },
  {
    id: "m1-16",
    theme: "Verbes",
    dz: "Kanākul.",
    dzAr: "كناكل",
    fr: "Je mange (en ce moment / d'habitude).",
    options: [
      { eg: "Nākul.", egAr: "ناكل", ok: false, why: "En égyptien, le préfixe n- marque « nous » et non « je ». Nākul (sans bi-) veut donc dire « que nous mangions » ou « mangeons »." },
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
      { eg: "Ghāli 9awi.", egAr: "غالي قوي", ok: true, why: "9awi est le « très » égyptien et se place après l'adjectif, comme votre bezzāf. Le ق (9) se prononce comme un coup de glotte (2) au Caire." }
    ],
    rule: "9awi vient du fos7a 9awiyy (« fort », racine ق-و-ي) : au Caire, le ق (9) se prononce comme un coup de glotte (2). Il suit l'adjectif : 7ilw 9awi (« très beau »), kwayyis 9awi (« très bien »). Le marocain bezzāf vient de bi-l-jizāf (« en vrac, sans compter »)."
  },
  {
    id: "m1-18",
    theme: "Restaurant",
    dz: "Atāy b n-na3nā3.",
    dzAr: "أتاي بالنعناع",
    fr: "Un thé à la menthe.",
    options: [
      { eg: "Chāy bi-na3nā3.", egAr: "شاي بنعناع", ok: true, why: "Chāy est le mot égyptien pour « thé ». Seul le nom du thé change par rapport à votre phrase ; na3nā3 (menthe) est identique." },
      { eg: "Atāy bi-na3nā3.", egAr: "أتاي بنعناع", ok: false, why: "Atāy n'existe qu'au Maghreb et en Afrique de l'Ouest. Un serveur cairote ne reconnaîtra pas le mot." },
      { eg: "Chāy bi-laban.", egAr: "شاي بلبن", ok: false, why: "C'est un faux ami : en Égypte, laban veut dire le lait ordinaire, pas le lben fermenté marocain. Vous commanderiez un thé au lait." }
    ],
    rule: "Le marocain atāy vient du chinois par le parler du sud (tʰe en minnan), alors que l'égyptien chāy vient de la forme chinoise du nord (chá) par le persan et le turc. Le fos7a dit aussi chāy. Au Caire, le thé est souvent servi très sucré ; précisez sukkar 5afīf (« peu de sucre ») si vous le voulez moins sucré."
  },
  {
    id: "m1-19",
    theme: "Chiffres",
    dz: "Mya.",
    dzAr: "مية",
    fr: "Cent (livres égyptiennes).",
    options: [
      { eg: "Mi2at junayh.", egAr: "مائة جنيه", ok: false, why: "C'est la lecture du fos7a, telle qu'on la lit sur un billet. Au marché, elle sonne très formelle." },
      { eg: "Miyya dirham.", egAr: "مية درهم", ok: false, why: "Le dirham n'a pas cours en Égypte : on compte en genēh (livre) et en 9irch (piastre). De plus, miyya ne prend pas cette forme devant un nom." },
      { eg: "Mīt genēh.", egAr: "مية جنيه", ok: true, why: "Devant un nom, miyya devient mīt : mīt genēh (cent livres). Notez le g de genēh, prononciation cairote du ج." }
    ],
    rule: "Miyya (racine م-ء-ي, fos7a mi2a) devient mīt à l'état construit, c'est-à-dire devant le nom compté : mīt genēh, mīt sana. Le marocain dit simplement mya derhem. La monnaie égyptienne est le genēh (de l'anglais guinea), divisé en 100 9irch, et le ج se prononce g au Caire."
  },
  // ───────────── Niveau 2 : phrases courtes ─────────────
  {
    id: "m1-20",
    theme: "Restaurant",
    dz: "Jūj d l-9hāwi bla sukkar.",
    dzAr: "جوج د القهاوي بلا سكر",
    fr: "Deux cafés sans sucre.",
    options: [
      { eg: "Gōz 9ahwa sāda.", egAr: "جوز قهوة سادة", ok: false, why: "Gōz veut dire « une paire » ou « un mari » au Caire. Le serveur comprendra peut-être, mais la phrase sonne bizarre." },
      { eg: "Jūj d l-9hāwi bla sukkar.", egAr: "جوج د القهاوي بلا سكر", ok: false, why: "Jūj, d (« de ») et bla sont tous marocains. Seul sukkar serait reconnu par le serveur." },
      { eg: "Itnēn 9ahwa mazbūṭ.", egAr: "اتنين قهوة مظبوط", ok: false, why: "C'est un vrai piège : mazbūṭ veut dire « juste dosé », c'est-à-dire avec un sucre moyen. Vous recevriez deux cafés sucrés." },
      { eg: "Itnēn 9ahwa sāda.", egAr: "اتنين قهوة سادة", ok: true, why: "Pour commander, l'Égyptien met le chiffre devant le nom au singulier : itnēn 9ahwa. Sāda (« nature ») veut dire sans sucre." }
    ],
    rule: "Au café égyptien, on précise le sucre par un mot : sāda (sans), 3ala r-rī7a (à peine), mazbūṭ (moyen), ziyāda (très sucré). Pour commander, on dit chiffre + nom au singulier (itnēn 9ahwa, talāta chāy), sans le d marocain. Dans 9ahwa (racine ق-ه-و), le ق (9) se prononce comme un coup de glotte (2) au Caire."
  },
  {
    id: "m1-21",
    theme: "Restaurant",
    dz: "L-7sāb 3afāk.",
    dzAr: "الحساب عافاك",
    fr: "L'addition, s'il te plaît.",
    options: [
      { eg: "Il-7isāb 3afāk.", egAr: "الحساب عافاك", ok: false, why: "Il-7isāb est correct, mais 3afāk reste marocain. Le serveur ne comprendra pas cette formule de politesse." },
      { eg: "Il-7isāb law sama7t.", egAr: "الحساب لو سمحت", ok: true, why: "C'est la phrase exacte qu'on utilise au Caire. Le mot 7isāb est commun aux deux dialectes, avec une voyelle en plus en égyptien." },
      { eg: "Il-7isāb 3aychek.", egAr: "الحساب عيشك", ok: false, why: "3aychek est la formule algérienne. Au Caire, 3ēch veut dire « pain » : la phrase n'a pas de sens." }
    ],
    rule: "7isāb vient de la racine ح-س-ب (compter), comme le fos7a 7isāb. Le marocain réduit les voyelles courtes (l-7sāb), alors que l'égyptien les garde (il-7isāb) et dit il- au lieu de l- pour l'article. Pour payer, on dit ana 7adfa3 (« c'est moi qui paie ») : le 7a- + a- de 7adfa3 dit déjà « je », et ana sert ici à insister."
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
    rule: "Le marocain et l'égyptien partagent la négation verbale en deux morceaux, ma-…-ch, héritée du fos7a mā… chay2 (« pas… une chose »). L'égyptien insère souvent un i avant le ch : mafhimtich, makaltich. Le verbe vient de la racine ف-ه-م (comprendre)."
  },
  {
    id: "m1-23",
    theme: "Conjugaison",
    dz: "Klīt.",
    dzAr: "كليت",
    fr: "J'ai mangé.",
    options: [
      { eg: "Bākul.", egAr: "باكل", ok: false, why: "Bākul est le présent (« je mange »). Il ne dit pas que le repas est terminé." },
      { eg: "Akalt.", egAr: "أكلت", ok: true, why: "Akalt est le passé égyptien à la première personne, très proche du fos7a akaltu. Pour refuser poliment de manger, on dit akalt, il-7amdu lillāh." },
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
      { eg: "Mich 3āyiz.", egAr: "مش عايز", ok: true, why: "3āyiz étant un participe et non un verbe, il se nie avec mich, pas avec ma…ch. À une femme : mich 3ayza." },
      { eg: "Ma bghītch.", egAr: "ما بغيتش", ok: false, why: "Bghā n'est pas égyptien, donc toute la phrase marocaine passe inaperçue. Le vendeur continuera à insister." },
      { eg: "Māchi 3āyiz.", egAr: "ماشي عايز", ok: false, why: "C'est le piège marocain par excellence : au Caire, māchi veut dire « d'accord ». Vous direz « d'accord, je veux », c'est-à-dire l'inverse." }
    ],
    rule: "L'égyptien nie les verbes avec ma-…-ch, mais les participes, adjectifs et noms avec mich : mich 3āyiz, mich ghāli. Le marocain fait la même distinction avec māchi (māchi ghāli). Or māchi, en égyptien, est le participe de machā (« marcher ») et veut dire « d'accord, ça marche »."
  },
  {
    id: "m1-25",
    theme: "Conjugaison",
    dz: "Chnū bghīti ? (à une femme)",
    dzAr: "شنو بغيتي؟",
    fr: "Qu'est-ce que tu veux ? (à une femme)",
    options: [
      { eg: "3āyiz ēh ?", egAr: "عايز إيه؟", ok: false, why: "3āyiz est la forme masculine. Une femme comprendra, mais la phrase n'est pas accordée." },
      { eg: "Chnū bghīti ?", egAr: "شنو بغيتي؟", ok: false, why: "Chnū et bghīti sont marocains tous les deux. Une Égyptienne ne reconnaîtra pas la question." },
      { eg: "3ayza ēh ?", egAr: "عايزة إيه؟", ok: true, why: "3ayza est le participe féminin, et ēh se place à la fin. L'ordre est donc inversé par rapport à votre chnū bghīti." }
    ],
    rule: "Le participe 3āyiz s'accorde comme un adjectif : 3āyiz (masculin), 3ayza (féminin), 3ayzīn (pluriel). Le marocain marque le féminin par -i sur le verbe (bghīti), alors que l'égyptien le marque par -a sur le participe. Le mot interrogatif ēh se met après le verbe, à l'inverse du marocain."
  },
  {
    id: "m1-26",
    theme: "Conjugaison",
    dz: "Ghādi nmchi l l-mat7af.",
    dzAr: "غادي نمشي للمتحف",
    fr: "Je vais aller au musée.",
    options: [
      { eg: "7anrū7 il-mat7af.", egAr: "حنروح المتحف", ok: false, why: "Le futur 7a- est juste, mais le n- marque « nous » en égyptien. Vous direz « nous irons au musée »." },
      { eg: "Ghādi nmchi l l-mat7af.", egAr: "غادي نمشي للمتحف", ok: false, why: "Ghādi est le futur marocain et n'est pas compris au Caire. En plus, pour un Égyptien, le n- de nmchi évoque « nous » (et non « je »), et machā veut plutôt dire « marcher »." },
      { eg: "7arū7 il-mat7af.", egAr: "حروح المتحف", ok: true, why: "7a- marque le futur et a- marque « je » : 7a-arū7 se contracte en 7arū7. L'égyptien n'a même pas besoin de préposition après un verbe de mouvement." }
    ],
    rule: "Le futur égyptien se forme avec 7a- (écrit ه ou ح) devant l'inaccompli : 7arū7 (j'irai), 7atrū7 (tu iras), 7anrū7 (nous irons). Ce 7a- vient de rāyi7 (« allant », racine ر-و-ح), exactement comme le marocain ghādi vient de ghādi (« allant », racine غ-د-و). Pour « aller », le Caire dit rā7 / yirū7, là où le Maroc dit mchā / ymchi."
  },
  {
    id: "m1-27",
    theme: "Verbes",
    dz: "Kan9alleb 3la l-otēl.",
    dzAr: "كنقلب على الأوطيل",
    fr: "Je cherche l'hôtel.",
    options: [
      { eg: "Kan9alleb 3la l-fondo9.", egAr: "كنقلب على الفندق", ok: false, why: "Le préfixe ka- et le verbe 9alleb sont marocains. Avec le ق (9) prononcé à la marocaine, la phrase sonne doublement étrangère." },
      { eg: "Ba9allib 3ala l-fondo9.", egAr: "بقلب على الفندق", ok: false, why: "En égyptien, 9allib veut dire « retourner, feuilleter » (9allib iṣ-ṣaf7a, « tourne la page »). La phrase ne veut pas dire que vous cherchez l'hôtel." },
      { eg: "Badawwar 3ala l-fondo9.", egAr: "بدور على الفندق", ok: true, why: "Dawwar 3ala est le « chercher » égyptien, avec bi- pour le présent et a- pour « je ». Au Caire, on dit aussi bien il-fondo9 que il-otēl." }
    ],
    rule: "Le verbe égyptien dawwar 3ala vient de la racine د-و-ر (tourner) : on « tourne autour » de ce qu'on cherche. Le marocain 9alleb 3la vient de ق-ل-ب (retourner) : on « retourne » les choses pour trouver. Au Caire, 9allib a gardé le seul sens concret de « retourner »."
  },
  {
    id: "m1-28",
    theme: "Verbes",
    dz: "3ṭīni 9er3a d l-ma 3afāk.",
    dzAr: "عطيني قرعة د الما عافاك",
    fr: "Donne-moi une bouteille d'eau, s'il te plaît.",
    options: [
      { eg: "Iddīni izāzit mayya law sama7t.", egAr: "إديني إزازة مية لو سمحت", ok: true, why: "Iddīni est le « donne-moi » égyptien, izāza est la bouteille et mayya l'eau. La construction sans d (« de ») est normale : izāzit mayya." },
      { eg: "3ṭīni 9er3a d l-ma 3afāk.", egAr: "عطيني قرعة د الما عافاك", ok: false, why: "Aucun des mots n'est égyptien. Au Caire, 9ar3a (le même mot prononcé à l'égyptienne) désigne une courge, pas une bouteille." },
      { eg: "A3ṭinī zujājat mā2 min faḍlik.", egAr: "أعطني زجاجة ماء من فضلك", ok: false, why: "C'est du fos7a impeccable, mais il sonne comme un livre de grammaire. On vous servira, en souriant." }
    ],
    rule: "« Donner » se dit idda / yiddi en égyptien (de la racine أ-د-ي, « remettre »), et 3ṭā / y3ṭi en marocain (racine ع-ط-و, comme le fos7a a3ṭā). L'égyptien izāza vient du fos7a zujāja, avec le ج devenu z. Mayya (« eau ») remplace le l-ma marocain et le fos7a mā2."
  },
  {
    id: "m1-29",
    theme: "Directions",
    dz: "Dūr 3la limen.",
    dzAr: "دور على ليمن",
    fr: "Tourne à droite.",
    options: [
      { eg: "7awwid 3ala ch-chimāl.", egAr: "حوّد على الشمال", ok: false, why: "Le verbe est juste, mais ich-chimāl veut dire « la gauche ». Le chauffeur tournera du mauvais côté." },
      { eg: "Dūr 3la limen.", egAr: "دور على ليمن", ok: false, why: "Limen est la forme marocaine de « droite » et n'est pas comprise au Caire. Dūr signifie plutôt « fais un tour » en égyptien." },
      { eg: "7awwid 3ala l-yimīn.", egAr: "حوّد على اليمين", ok: true, why: "7awwid est le verbe égyptien pour « tourne » dans une rue, et il-yimīn veut dire « la droite ». On entend aussi 7awwid yimīn, sans 3ala." }
    ],
    rule: "7awwid vient de la racine ح-ي-د (dévier), comme le fos7a 7āda. Yimīn (droite) et limen viennent de la même racine ي-م-ن que le fos7a yamīn ; le marocain a fusionné l'article l- avec le mot. « Gauche » se dit chimāl en égyptien et liser au Maroc."
  },
  {
    id: "m1-30",
    theme: "Directions",
    dz: "Fīn kāyn bīt l-ma ?",
    dzAr: "فين كاين بيت الما؟",
    fr: "Où sont les toilettes ?",
    options: [
      { eg: "Fēn bēt il-mayya ?", egAr: "فين بيت المية؟", ok: false, why: "C'est une traduction mot à mot : au Caire, bēt il-mayya voudrait dire « la maison de l'eau ». On vous comprendra peut-être, mais ce n'est pas l'expression." },
      { eg: "Il-7ammām fēn ?", egAr: "الحمام فين؟", ok: true, why: "Au Caire, 7ammām désigne les toilettes et la salle de bains. Le mot interrogatif fēn se met naturellement à la fin." },
      { eg: "Fīn kāyn bīt l-ma ?", egAr: "فين كاين بيت الما؟", ok: false, why: "Kāyn et bīt l-ma sont marocains. Seul fīn serait reconnu." }
    ],
    rule: "C'est un faux ami classique : au Maroc, le 7ammām est le bain public, alors qu'au Caire, c'est la salle de bains ou les toilettes. Le mot vient de la racine ح-م-م (chauffer). L'égyptien n'utilise pas kāyn (« il y a ») dans cette question : il met simplement le nom puis fēn."
  },
  {
    id: "m1-31",
    theme: "Souk et prix",
    dz: "Na99eṣ chwiya 3afāk.",
    dzAr: "نقص شوية عافاك",
    fr: "Baisse un peu (le prix), s'il te plaît.",
    options: [
      { eg: "Zawwid chwayya law sama7t.", egAr: "زوّد شوية لو سمحت", ok: false, why: "Zawwid veut dire « augmente ». Le vendeur sera ravi, mais vous payerez plus cher." },
      { eg: "9allil chwayya law sama7t.", egAr: "قلّل شوية لو سمحت", ok: true, why: "9allil (« réduis ») est le verbe qu'on entend au souk pour marchander. Le ق (9) se prononce comme un coup de glotte (2) au Caire." },
      { eg: "Na99eṣ chwiya 3afāk.", egAr: "نقص شوية عافاك", ok: false, why: "C'est la phrase marocaine entière, avec na99eṣ et 3afāk. Le vendeur devinera peut-être, mais elle ne sonne pas égyptienne." }
    ],
    rule: "9allil vient de la racine ق-ل-ل (être peu), comme le fos7a 9alīl (« peu ») : réduire, c'est « rendre peu ». Le marocain na99eṣ vient de ن-ق-ص (diminuer). Chwiya devient chwayya au Caire. On demande aussi ā5ir kalām kām ? (« ton dernier prix ? »)."
  },
  {
    id: "m1-32",
    theme: "Souk et prix",
    dz: "Ma 3andīch d-drāhem.",
    dzAr: "ما عنديش الدراهم",
    fr: "Je n'ai pas d'argent.",
    options: [
      { eg: "Ma3andīch fulūs.", egAr: "معنديش فلوس", ok: true, why: "Fulūs est le mot égyptien pour « argent ». La négation ma3andīch est presque identique à votre ma 3andīch." },
      { eg: "Ma3andīch drāhim.", egAr: "معنديش دراهم", ok: false, why: "Drāhem pour « argent » est marocain. Au Caire, darāhim évoque des pièces anciennes ou une monnaie étrangère." },
      { eg: "Lā amliku nu9ūdan.", egAr: "لا أملك نقوداً", ok: false, why: "C'est du fos7a très formel. Il sonne comme une déclaration écrite et pas comme une réponse à un vendeur." }
    ],
    rule: "Ma3andīch se construit avec 3and (« chez », la possession) + la négation ma-…-ch, exactement comme le marocain. Fulūs vient du fos7a fals (petite pièce de monnaie, racine ف-ل-س), que le marocain connaît aussi sous la forme flūs. Au Caire, fulūs est le seul mot courant."
  },
  {
    id: "m1-33",
    theme: "Souk et prix",
    dz: "Ghīr kanchūf.",
    dzAr: "غير كنشوف",
    fr: "Je regarde seulement.",
    options: [
      { eg: "Katfarrag bass.", egAr: "كتفرج بس", ok: false, why: "Le verbe et bass sont égyptiens, mais le préfixe ka- est marocain. Au Caire, le présent se forme avec bi-." },
      { eg: "Ghīr kanchūf.", egAr: "غير كنشوف", ok: false, why: "Ghīr au sens de « seulement » et le préfixe ka- sont marocains. Au Caire, ghēr veut dire « autre que » ou « sans »." },
      { eg: "Batfarrag bass.", egAr: "بتفرج بس", ok: true, why: "Batfarrag (« je regarde, je fais un tour ») et bass (« seulement ») sont la formule exacte du souk égyptien. Bass se place à la fin." }
    ],
    rule: "Itfarrag vient de la racine ف-ر-ج (se dégager, se divertir), comme le marocain tferrej (« regarder un spectacle ») : on regarde « pour le plaisir ». Bass (« seulement ») se met en fin de phrase, là où le marocain met ghīr devant. Au présent, ka- devient bi- : kantferrej → batfarrag. Le ba- (bi- + a-) dit déjà « je » : ana ne sert qu'à insister."
  },
  {
    id: "m1-34",
    theme: "Souk et prix",
    dz: "Wa5a, ghādi nā5du.",
    dzAr: "واخا، غادي ناخدو",
    fr: "D'accord, je le prends.",
    options: [
      { eg: "Wa5a, ghādi nā5du.", egAr: "واخا، غادي ناخدو", ok: false, why: "Wa5a et ghādi sont marocains et ne sont pas compris au Caire. Le vendeur ne saura pas si vous achetez." },
      { eg: "Māchi, 7ā5du.", egAr: "ماشي، حاخده", ok: true, why: "Māchi est le « d'accord » égyptien, et 7ā5du signifie « je le prendrai ». Attention, votre māchi marocain (« pas ») a ici le sens inverse." },
      { eg: "Māchi, 7anā5du.", egAr: "ماشي، حناخده", ok: false, why: "Le n- marque « nous » en égyptien : vous direz « nous le prendrons ». C'est compréhensible, mais ce n'est pas ce que vous voulez dire." }
    ],
    rule: "7ā5du se décompose en 7a- (futur) + ā5ud (je prends, racine ء-خ-ذ) + -u (le) ; le marocain dit ghādi nā5du avec n- pour « je ». Māchi est le participe de machā (« marcher ») : « ça marche ». Le Caire dit aussi ṭayyib ou tamām pour « d'accord »."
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
      { eg: "Ddīni l l-maṭār 3afāk.", egAr: "دّيني للمطار عافاك", ok: false, why: "C'est la phrase marocaine entière. Le chauffeur entendra iddīni (« donne-moi ») et ne comprendra pas 3afāk." }
    ],
    rule: "Waṣṣal vient de la racine و-ص-ل (arriver) : waṣṣalni signifie « fais-moi arriver ». Le marocain ddā / yddi (« emmener ») ressemble à l'égyptien idda / yiddi (« donner »), d'où le quiproquo. Après les verbes de mouvement, l'égyptien omet souvent la préposition : waṣṣalni il-fondo9."
  },
  {
    id: "m1-36",
    theme: "Transport",
    dz: "7bes hna 3afāk.",
    dzAr: "حبس هنا عافاك",
    fr: "Arrête-toi ici, s'il te plaît.",
    options: [
      { eg: "Nazzilni hina law sama7t.", egAr: "نزّلني هنا لو سمحت", ok: true, why: "Nazzilni (« fais-moi descendre ») est ce qu'on dit au chauffeur pour s'arrêter. On entend aussi 3ala gamb hina (« sur le côté, ici »)." },
      { eg: "I7bis hina.", egAr: "احبس هنا", ok: false, why: "C'est un faux ami : en égyptien, 7abas veut dire surtout « emprisonner ». Le chauffeur comprendra mal votre demande." },
      { eg: "7bes hna 3afāk.", egAr: "حبس هنا عافاك", ok: false, why: "C'est la phrase marocaine. Hna et 3afāk ne sont pas égyptiens, et 7bes y sonne comme « enferme »." }
    ],
    rule: "Nazzil vient de la racine ن-ز-ل (descendre) : nazzilni signifie « fais-moi descendre ». Le marocain 7bes vient de ح-ب-س (retenir), qui a gardé en égyptien le sens de « mettre en prison » (il-7abs, la prison). « Ici » se dit hina au Caire et hna au Maroc."
  },
  {
    id: "m1-37",
    theme: "Transport",
    dz: "L-m7aṭṭa dyāl t-trān.",
    dzAr: "المحطة ديال التران",
    fr: "La gare (du train).",
    options: [
      { eg: "Ma7aṭṭit il-9iṭār.", egAr: "محطة القطار", ok: false, why: "C'est la forme écrite qu'on lit sur les panneaux. 9iṭār est le mot du fos7a : à l'oral, il sonne trop formel." },
      { eg: "L-m7aṭṭa dyāl t-trān.", egAr: "المحطة ديال التران", ok: false, why: "Trān vient du français et n'est pas compris au Caire. Le dyāl (« de ») est aussi marocain." },
      { eg: "Ma7aṭṭit il-9aṭr.", egAr: "محطة القطر", ok: true, why: "9aṭr est le mot oral pour « train », avec le ق (9) prononcé comme un coup de glotte (2) au Caire. On relie les deux noms directement, sans d ni dyāl : ma7aṭṭit il-9aṭr." }
    ],
    rule: "L'égyptien relie deux noms par l'état construit, sans préposition : ma7aṭṭa devient ma7aṭṭit devant le nom qui suit. Le marocain utilise dyāl ou d. 9aṭr vient de la racine ق-ط-ر (aller à la file), comme le fos7a 9iṭār. La grande gare du Caire s'appelle ma7aṭṭit Ramsīs."
  },
  {
    id: "m1-38",
    theme: "Hôtel",
    dz: "3andi réservation.",
    dzAr: "عندي ريزيرفاسيون",
    fr: "J'ai une réservation.",
    options: [
      { eg: "3andi 7ajz.", egAr: "عندي حجز", ok: false, why: "Le mot est juste, mais le ج prononcé j à la marocaine sonne étranger. Au Caire, on dit 7agz avec un g dur." },
      { eg: "3andi 7agz.", egAr: "عندي حجز", ok: true, why: "7agz est le mot égyptien pour « réservation ». On ajoute volontiers bi-sm (« au nom de ») et son nom." },
      { eg: "3andi rizirvāsyōn.", egAr: "عندي ريزرفاسيون", ok: false, why: "Le mot français, très courant au Maroc, n'est pas utilisé au Caire. On y emprunte plutôt à l'anglais, ou on dit 7agz." }
    ],
    rule: "7agz vient de la racine ح-ج-ز (retenir, réserver), comme le fos7a 7ajz. Au Caire, le ج se prononce toujours g dur : 7agz, gamīl, genēh. Le marocain emprunte au français (réservation), alors que l'égyptien garde le mot arabe ou emprunte à l'anglais."
  },
  {
    id: "m1-39",
    theme: "Hôtel",
    dz: "Ma kaynch l-ma s5ūn.",
    dzAr: "ما كاينش الما سخون",
    fr: "Il n'y a pas d'eau chaude.",
    options: [
      { eg: "Mafīch mayya su5n.", egAr: "مفيش مية سخن", ok: false, why: "Mayya est féminin en égyptien : l'adjectif doit être accordé, su5na. Au Maroc, l-ma est masculin, d'où l'erreur." },
      { eg: "Ma kaynch l-ma s5ūn.", egAr: "ما كاينش الما سخون", ok: false, why: "Kayn (« il y a ») et l-ma sont marocains. Le réceptionniste ne comprendra pas votre plainte." },
      { eg: "Mafīch mayya su5na.", egAr: "مفيش مية سخنة", ok: true, why: "Mafīch est le « il n'y a pas » égyptien, et mayya su5na est l'eau chaude au féminin. C'est la phrase exacte à dire à la réception." }
    ],
    rule: "« Il y a » se dit fīh en égyptien (« dedans »), et sa négation est mafīch (ma + fī + ch), là où le marocain dit kāyn / ma kaynch (racine ك-و-ن, « être »). Mayya est féminin, donc ses adjectifs prennent -a : mayya su5na, mayya sā93a (froide). Su5n vient de la racine س-خ-ن (chauffer), comme le marocain s5ūn."
  },
  {
    id: "m1-40",
    theme: "Hôtel",
    dz: "L-bīt māchi n9i.",
    dzAr: "البيت ماشي نقي",
    fr: "La chambre n'est pas propre.",
    options: [
      { eg: "Il-ōḍa māchi naḍīfa.", egAr: "الأوضة ماشي نضيفة", ok: false, why: "C'est le piège de māchi : au Caire, il veut dire « d'accord ». Le réceptionniste entendra « la chambre, d'accord, propre »." },
      { eg: "Il-ōḍa mich naḍīfa.", egAr: "الأوضة مش نضيفة", ok: true, why: "Mich nie l'adjectif, et naḍīfa s'accorde avec ōḍa, qui est féminin. C'est la plainte claire et polie." },
      { eg: "L-bīt māchi n9i.", egAr: "البيت ماشي نقي", ok: false, why: "Bīt veut dire « maison » au Caire, māchi « d'accord » et n9i n'est pas égyptien. La phrase n'a aucun sens pour un Égyptien." }
    ],
    rule: "Pour nier un adjectif, l'égyptien utilise mich là où le marocain utilise māchi. Naḍīf (propre) vient de la racine ن-ظ-ف, comme le fos7a naẓīf ; le ظ se prononce ḍ au Caire. Le marocain n9i vient de ن-ق-ي (pur), qui n'est pas utilisé pour la propreté en Égypte."
  },
  {
    id: "m1-41",
    theme: "Hôtel",
    dz: "Chnū hūwa l-mot de passe dyāl l-wifi ?",
    dzAr: "شنو هو المو دو پاس ديال الويفي؟",
    fr: "Quel est le mot de passe du wifi ?",
    options: [
      { eg: "Il-bāsword dyāl il-wāy-fāy ēh ?", egAr: "الباسورد ديال الواي فاي إيه؟", ok: false, why: "La structure est égyptienne, mais dyāl est marocain. Au Caire, on dit bitā3." },
      { eg: "Il-bāsword bitā3 il-wāy-fāy ēh ?", egAr: "الباسورد بتاع الواي فاي إيه؟", ok: true, why: "Bitā3 remplace votre dyāl, et ēh se met à la fin. On prononce wifi à l'anglaise, wāy-fāy." },
      { eg: "Chnū hūwa il-bāsword bitā3 il-wāy-fāy ?", egAr: "شنو هو الباسورد بتاع الواي فاي؟", ok: false, why: "Le bitā3 est juste, mais chnū est marocain et n'est pas compris au Caire. En égyptien, la question se met à la fin." }
    ],
    rule: "Le possessif analytique « de » se dit bitā3 en égyptien (féminin bitā3it, pluriel bitū3) et dyāl en marocain ; les deux remplacent l'état construit du fos7a. L'égyptien met le mot interrogatif en fin de phrase. Au Caire, l'informatique emprunte à l'anglais (bāsword, wāy-fāy), pas au français."
  },
  // ───────────── Niveau 3 : phrases complètes ─────────────
  {
    id: "m1-42",
    theme: "Chiffres",
    dz: "Bghīt bīt l-jūj d l-lyāli.",
    dzAr: "بغيت بيت لجوج د الليالي",
    fr: "Je veux une chambre pour deux nuits.",
    options: [
      { eg: "3āyiz ōḍa li-tnēn layāli.", egAr: "عايز أوضة لاتنين ليالي", ok: false, why: "La phrase est compréhensible, mais l'égyptien n'utilise pas itnēn + pluriel pour deux. Il emploie la forme du duel." },
      { eg: "Bghīt ōḍa l-jūj lyāli.", egAr: "بغيت أوضة لجوج ليالي", ok: false, why: "Bghīt et jūj sont marocains. Seul le mot ōḍa sera reconnu." },
      { eg: "3āyiz ōḍa li-lēltēn.", egAr: "عايز أوضة لليلتين", ok: true, why: "Lēltēn est le duel égyptien de lēla (« nuit ») : la terminaison -ēn signifie « deux ». C'est exactement la forme du fos7a laylatayn." }
    ],
    rule: "L'égyptien a gardé le duel du fos7a (-ayn → -ēn) pour les noms courants : lēltēn (deux nuits), yumēn (deux jours), mitēn (deux cents). Le marocain l'a perdu et dit jūj + pluriel. Lēla vient de la racine ل-ي-ل (nuit)."
  },
  {
    id: "m1-43",
    theme: "Restaurant",
    dz: "Bla l-7ārr 3afāk.",
    dzAr: "بلا الحار عافاك",
    fr: "Sans piment, s'il te plaît.",
    options: [
      { eg: "Min ghēr 7arr law sama7t.", egAr: "من غير حر لو سمحت", ok: false, why: "C'est un faux ami : en égyptien, 7arr veut dire « la chaleur » (il-gaww 7arr, « il fait chaud »). Le serveur ne comprendra pas que vous parlez de piment." },
      { eg: "Bla l-7ārr 3afāk.", egAr: "بلا الحار عافاك", ok: false, why: "Bla et 3afāk sont maghrébins, et l-7ārr n'est pas le mot égyptien pour le piment. Le serveur ne comprendra pas votre demande." },
      { eg: "Min ghēr chaṭṭa law sama7t.", egAr: "من غير شطة لو سمحت", ok: true, why: "Chaṭṭa est le piment ou la sauce pimentée en Égypte, et min ghēr veut dire « sans ». C'est la phrase à dire au comptoir de kochari." }
    ],
    rule: "« Sans » se dit min ghēr en égyptien (littéralement « d'autre que », racine غ-ي-ر), là où le marocain dit bla, du fos7a bi-lā. Le fos7a 7ārr (racine ح-ر-ر, chaleur) a pris le sens de « pimenté » au Maroc, mais pas au Caire. Pour « pimenté », l'égyptien dit 7arrā9 ou fīh chaṭṭa."
  },
  {
    id: "m1-44",
    theme: "Directions",
    dz: "Kifāch nmchi l l-mat7af ?",
    dzAr: "كيفاش نمشي للمتحف؟",
    fr: "Comment je vais au musée ?",
    options: [
      { eg: "Izzāy nrū7 il-mat7af ?", egAr: "إزاي نروح المتحف؟", ok: false, why: "Les mots sont égyptiens, mais le n- marque « nous ». Vous demandez « comment allons-nous au musée ? », ce qui reste compréhensible mais imprécis." },
      { eg: "Arū7 il-mat7af izzāy ?", egAr: "أروح المتحف إزاي؟", ok: true, why: "A- marque « je », et izzāy (« comment ») se place à la fin, comme fēn et imta. C'est la question naturelle à poser à un passant." },
      { eg: "Kifāch nmchi l l-mat7af ?", egAr: "كيفاش نمشي للمتحف؟", ok: false, why: "Kifāch est maghrébin, et pour un Égyptien le n- de nmchi évoque « nous » (et non « je »). Le passant ne comprendra pas votre question." }
    ],
    rule: "Izzāy (« comment ») vient de ayy zayy (« de quelle façon »), comme izzayyak (« comment vas-tu »). Le marocain kifāch vient de kīf + ach. L'égyptien place volontiers les mots interrogatifs en fin de phrase et marque « je » par a- : arū7, ā5ud, a3mil."
  },
  {
    id: "m1-45",
    theme: "Transport",
    dz: "Fu9āch kay5rej t-trān ?",
    dzAr: "فوقاش كيخرج التران؟",
    fr: "Le train part quand ?",
    options: [
      { eg: "Il-9aṭr kay9ūm imta ?", egAr: "القطر كيقوم إمتى؟", ok: false, why: "Le vocabulaire est égyptien, mais le préfixe ka- du présent marocain s'est glissé dans le verbe. Au Caire, on dit biy9ūm." },
      { eg: "Fu9āch kay5rej t-trān ?", egAr: "فوقاش كيخرج التران؟", ok: false, why: "Fu9āch, ka- et trān sont marocains. Le guichetier ne reconnaîtra que le verbe 5rej." },
      { eg: "Il-9aṭr biy9ūm imta ?", egAr: "القطر بيقوم إمتى؟", ok: true, why: "Au Caire, un train ou un bus « se lève » (yi9ūm) quand il part. Bi- marque le présent et imta se place à la fin." }
    ],
    rule: "L'égyptien emploie 9ām / yi9ūm (racine ق-و-م, « se lever ») pour le départ d'un train, d'un bus ou d'un bateau : il-9aṭr 9ām (« le train est parti »). Le marocain dit 5rej (« sortir », racine خ-ر-ج). Le présent se forme avec bi- (biy9ūm) là où le marocain met ka- (kay5rej)."
  }
];
