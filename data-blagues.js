// Blagues de l'autre joueur : quand Hymed joue, c'est Myriam qui lui parle, et inversement (générées, relues)
// Variables : {moi} le joueur, {rival} celui qui parle, {pays} / {paysRival} leurs pays, {e} accord du joueur, {re} accord de celui qui parle
window.BLAGUES = {
  ok: [
    `Bravo ! Je suis impressionné{re}. Ne t'habitue pas, je ne le dirai pas deux fois.`,
    `Juste ! Je note ce point dans mon carnet. Dans la colonne « chance ».`,
    `Tamām ! Tu as répondu tellement vite que je te soupçonne d'avoir révisé en cachette pendant que je dormais.`,
    `Bonne réponse ! Bon, d'accord, tu es doué{e}. Mais c'est moi qui négocierai au souk.`,
    `Yalla, c'est juste ! Si tu parles comme ça au Caire, c'est toi qui commandes au restaurant. Et qui paies.`,
    `Bravo ! Je fais semblant de ne pas être vert{re} de jalousie. Tu vois, je souris. Presque.`,
    `Juste ! Au Caire, je te laisserai parler aux chauffeurs de taxi. Comme ça, si on se perd, ce sera ta faute.`,
    `Parfait ! Tu viens de prendre un point d'avance. Je viens de prendre une décision : je révise ce soir.`,
    `Exact ! Je le raconte à qui ? À personne. Je garde ma dignité pour le dîner.`,
    `Tamām ya {moi} ! Je t'aurais bien fait un compliment, mais tu as déjà la tête assez grosse.`,
    `Juste ! Je retire tout ce que j'ai dit ce matin. Sauf la partie sur ton sens de l'orientation.`,
    `C'est ça ! Tu gagnes le droit de choisir le restaurant au Caire. Je garde le droit de critiquer.`,
    `Bravo ! Le Nil coule depuis des millénaires, et moi, je coule au classement depuis cinq minutes.`,
    `Juste ! Je vérifie que tu n'as pas le téléphone de ton prof caché sous la table.`,
    `Exact ! Tu as la langue du Caire. Il ne te manque plus que le sens de l'orientation. Et la ponctualité.`,
    `Exact ! Ça, c'est la réponse de quelqu'un qui veut gagner. Moi, je veux juste que tu perdes un peu.`,
    `Bonne réponse ! À ce rythme, c'est toi qui marchandes le tapis. Moi, je le choisis. Chacun son talent.`,
    `Juste ! Ta réponse est partie plus vite que toi quand il faut faire la vaisselle.`,
    `Bravo ! Tu mérites une ṭa3miya bien chaude. Je te l'achèterai au Caire. Peut-être.`,
    `Parfait ! Les pyramides ont pris vingt ans de chantier. Toi, deux secondes. Moi, je suis encore sur le premier mot.`,
    `Juste ! Si c'était un film égyptien, ce serait le moment où je me rends compte que tu es génial{e}. Je refuse.`,
    `Tamām ! Tu comprends plus de masri que le GPS. Ça tombe bien, au Caire, c'est toi qui guides. Enfin, on verra.`,
    `Bravo ! J'ouvre un fan-club à ton nom. Je suis le seul membre, et je demande déjà à démissionner.`,
    `Juste ! Encore une comme ça et je te laisse la place côté hublot dans l'avion.`,
    `7abībi, c'est juste ! Je mets ta photo en fond d'écran. Pour me motiver à te battre.`
  ],
  ko: [
    `Ma3lech ! Je ne dis rien. Je souris, c'est tout. Très fort.`,
    `Pas grave ! Au Caire, une erreur, c'est juste un détour. Et des détours, avec ton sens de l'orientation, on en fera.`,
    `Raté, mais tu la sauras bukra in chā' Allāh. Moi, je l'ai su aujourd'hui. Je dis ça, je ne dis rien.`,
    `Ma3lech ya 7abībi ! Le Nil aussi fait des virages. Lui, au moins, il arrive à la mer.`,
    `Presque ! Tu étais à deux rues de la bonne réponse. Comme d'habitude quand c'est toi qui conduis.`,
    `Pas cette fois ! Mais tu t'es trompé{e} avec une telle assurance que j'ai failli te croire.`,
    `Raté ! Je ne le dirai à personne. Sauf à ta mère. Et à la mienne. Et au groupe de la famille.`,
    `Ma3lech ! Les pyramides non plus n'ont pas été construites du premier coup. Elles, au moins, n'ont pas un rival qui compte les points.`,
    `Non ! Mais ce n'est pas grave : je t'aime quand même. Un peu moins pendant cinq minutes.`,
    `Faux ! Je prends une capture d'écran. Pour les archives du couple.`,
    `Ma3lech, khalāṣ, on oublie ! Moi, j'oublie. Mon classement, lui, n'oublie rien.`,
    `Raté ! Prends une gorgée de thé à la menthe. Le mien, de {paysRival}, il te remettra les idées en place.`,
    `Pas grave ! Même les chats du Caire ratent leur saut. Eux, au moins, ne boudent pas après.`,
    `Faux, mais avec style ! Dans un film égyptien, c'est le moment où je te console sous la pluie. Il ne pleut pas, je reste au sec.`,
    `Ma3lech ! Une erreur aujourd'hui, c'est une anecdote que je raconterai à chaque repas de famille. Pendant dix ans.`,
    `Oups ! Je dirais bien « ma3lech », mais je suis trop occupé{re} à compter mes points.`,
    `Non ! Mais tu as droit à l'erreur. Moi, j'ai droit de m'en souvenir.`,
    `Raté ! Tu dis que c'est la faute de l'exercice ? Tu dis ça aussi pour le GPS, le réveil et la météo.`,
    `Ma3lech ! Les felouques avancent même quand le vent souffle dans l'autre sens. Toi, tu as juste besoin de vent.`,
    `Pas grave, ya {moi} ! Au Caire, on apprend avec les oreilles. Les tiennes, je les vois rougir d'ici.`,
    `Faux ! Ton accent était parfait, ta réponse un peu moins. Je garde l'accent, je jette la réponse.`,
    `Presque ! Si c'était un marchandage, tu serais à la moitié du prix. Moi, je serais déjà reparti{re} avec le tapis.`,
    `Raté ! Le petit bruit que tu entends, c'est moi qui retiens mon rire. Je n'y arrive pas très bien.`,
    `Ma3lech ! Les meilleurs se perdent aussi. Toi, tu appelles ça « le chemin touristique » depuis qu'on se connaît.`,
    `Non, mais je suis sûr{re} que j'aurais trouvé. Je n'ai aucune preuve, juste une très grande confiance en moi.`
  ],
  skip: [
    `« Je ne sais pas » ? Note la date : c'est la première fois que je t'entends le dire.`,
    `Pas de souci. Moi aussi, quand je ne sais pas, je fais comme toi en voiture : je dis « c'est juste là » et je cherche.`,
    `Honnête, c'est rare ! D'habitude, tu préfères avoir tort avec assurance.`,
    `Ma3lech, tu passes ! Ici, on appelle ça « bukra ». À la maison, on appelle ça « tu ranges ça plus tard ».`,
    `Tu passes ? D'accord. Je ne compte pas le point. Je le note juste, au cas où.`,
    `Mieux vaut avouer que deviner. Sauf au souk : là, je te laisse deviner et je passe derrière.`,
    `Tu ne sais pas ? Moi, je savais. Je ne le dis pas pour te vexer. Un peu quand même.`,
    `Joker utilisé ! J'ai tout vu, mais je dirai à tout le monde que c'était de la stratégie.`,
    `Pas grave ! Même les momies ont des trous de mémoire. Elles, elles ont trois mille ans d'excuse.`,
    `Tu sèches ? Comme le linge sur les balcons du Caire. Je te laisse sécher, je vais chercher du thé.`
  ],
  new: [
    `Premier mot, premier succès ! Je l'écris dans notre carnet de voyage, en gros, pour que tu sois content{e}.`,
    `Bienvenue au Caire, mot numéro 1 ! Il ne t'en reste que quelques milliers. Moi, j'en suis à trois de plus.`,
    `Ton premier mot ! Je vais l'encadrer. À côté de la photo où tu t'es perdu{e} dans le métro.`,
    `Un mot nouveau, et déjà juste ! Bon. Je vais devoir réviser plus que prévu.`,
    `Tu viens d'apprendre un mot. Le chauffeur du micro-bus en connaît trois, et il s'en sort très bien. Toi aussi, avec moi à côté.`,
    `Nouveau mot dans la valise ! À l'aéroport, on ne pèse pas le vocabulaire. Tes chaussures, si.`,
    `Premier mot juste ! Le Nil aussi a commencé par une goutte. Moi, j'ai commencé par une avance.`,
    `Bravo ! Ce mot est à toi maintenant. Ne me le prête pas : je ne te le rendrais jamais.`,
    `Un mot de plus ! Avec dix mots, on se dispute avec un chauffeur. Avec vingt, c'est toi qui gagnes. Avec trente, contre moi.`,
    `Mot découvert ! Je le range à côté de « ma3lech », le mot que tu me diras le plus au Caire.`,
    `Nouveau mot ! Tu le places au dîner chez mes parents et tout le monde croit que tu as grandi au Caire.`,
    `Nouveau mot ! Garde-le pour le Caire. Et pour me répondre quand j'aurai raison, c'est-à-dire souvent.`
  ],
  'ok.prix': [
    `Bon calcul ! Au Caire, je te confie le portefeuille. Je garde la carte bancaire, on n'est jamais trop prudent.`,
    `Juste ! Tu convertis plus vite que moi. Bon, je ne convertis pas, je dis « c'est cher » et ça marche.`,
    `Exact ! Le marchand dira « pour toi, prix d'ami ». Toi, au moins, tu sauras ce que vaut l'amitié.`,
    `Bravo ! Tu comptes en livres égyptiennes. Moi, je compte encore les points qui me séparent de toi.`,
    `Juste ! À ce niveau-là, c'est le vendeur qui va te demander une réduction. Et moi, une augmentation de mon argent de poche.`,
    `Bon prix ! On sent que {pays} t'a appris à marchander. Moi, {paysRival} m'a appris à te laisser faire et à prendre le mérite.`,
    `Calcul parfait ! Tu gères le budget du voyage. Je gère les dépenses. On est complémentaires.`,
    `Juste ! Tu viens d'économiser trois kochari et un dessert. Les trois kochari sont pour moi.`,
    `Exact ! Le chiffre est bon. Maintenant, dis-le avec un air déçu : c'est comme ça que je négocie avec toi.`,
    `Bien vu ! Pas de prix touriste pour toi. Le vendeur va se rattraper sur moi, je le sens.`,
    `Juste ! Si tu continues, Khan el-Khalili affichera ta photo à l'entrée. Je la ferai encadrer.`,
    `Bonne conversion ! Toi, tu fais les comptes, moi, je fais les achats. C'est ça, le partage des tâches.`
  ],
  'ko.prix': [
    `Raté ! À ce prix-là, tu viens d'acheter le chameau ET la selle. Il dort où, ton chameau ? Pas chez nous.`,
    `Ma3lech ! Le vendeur sourit beaucoup. C'est mauvais signe pour notre budget de voyage.`,
    `Pas tout à fait ! Tu as payé en euros un prix en livres. Au Caire, c'est moi qui garde le portefeuille.`,
    `Raté ! Ce n'est pas une erreur, c'est un « don au développement du souk ». Le souk te remercie, moi non.`,
    `Oups ! À ce tarif, on rentre en France à pied. Je prends les valises légères, tu portes les lourdes.`,
    `Ma3lech ! Au Caire, les chiffres bougent comme la circulation. Moi, je reste immobile devant ton calcul.`,
    `Pas bon ! Rappelle-toi la règle du souk : le premier prix, on le divise par trois. Pas on le multiplie.`,
    `Faux ! Avec ce calcul, ton pain baladi coûte le prix d'une felouque. Je réserve la felouque, alors.`,
    `Raté ! Le marchand a déjà appelé sa famille pour annoncer la bonne nouvelle. Ils t'invitent au mariage.`,
    `Ma3lech ! Les zéros, c'est comme tes excuses quand tu es en retard : il y en a toujours un de trop.`,
    `Pas tout à fait ! Avec ce calcul, c'est décidé : c'est moi qui garde le portefeuille du voyage.`,
    `Raté ! Ton calcul était si généreux que je te fais une liste de courses pour le souk. Longue.`
  ],
  'ok.conj': [
    `Conjugaison parfaite ! Le verbe et toi, vous allez dans la même direction. Pas comme nous sur un plan du Caire.`,
    `Juste ! Tu conjugues mieux que tu ne ranges tes chaussettes. Il y a de l'espoir.`,
    `Bravo ! Présent, passé, futur : tu maîtrises le temps. Alors pourquoi tu es toujours en retard ?`,
    `Exact ! Ce verbe est si bien conjugué qu'il pourrait jouer dans un vieux film en noir et blanc. Je serais la vedette, toi le figurant.`,
    `Tamām ! Tu as accordé le verbe. Maintenant, accorde-moi que j'avais raison hier soir.`,
    `Juste ! « Ana », « enta », « enti » : tout est bien rangé. Notre valise, beaucoup moins.`,
    `Bravo ! Tu as mis le « b- » du présent comme un vrai Cairote. Je suis vert{re} de jalousie.`,
    `Parfait ! Tu conjugues au futur avec « ha- ». Futur proche : je te rattrape au classement.`,
    `Exact ! Ce verbe est conjugué, rangé, repassé. J'aimerais en dire autant de tes chemises.`,
    `Juste ! Je conjugue encore au passé, et toi, tu es déjà au futur. Attends-moi, on part ensemble au Caire.`,
    `Bravo ! La conjugaison, c'est comme une dispute : il faut savoir quand s'arrêter. Toi, tu sais. En conjugaison.`,
    `Bien vu ! Même la terminaison t'a dit « chukran ». Moi, je te le dirai quand tu auras fait la vaisselle.`
  ],
  'ko.conj': [
    `Ma3lech ! Ton verbe a pris la mauvaise sortie. Comme toi sur l'autoroute, quand je dis « à droite ».`,
    `Raté ! Ton verbe est garé en double file. Je reconnais ton style de stationnement.`,
    `Ma3lech ! En masri, le futur commence par « ha- ». Comme dans « haaa, j'avais raison ».`,
    `Oups ! Le verbe s'est trompé de personne. Comme toi quand tu dis « on » pour dire « je » à la vaisselle.`,
    `Faux ! Ne t'inquiète pas : même les verbes égyptiens n'arrivent pas à l'heure. Vous allez bien vous entendre.`,
    `Raté ! Tu as oublié le « b- » du présent. Sans lui, le verbe est triste. Moi, ça va, je viens de marquer.`,
    `Ma3lech ! Masculin, féminin… le verbe hésite. Moi, je n'hésite jamais : c'est un point pour moi.`,
    `Pas cette fois ! Ce n'est pas grave, je t'expliquerai. Lentement. Avec un petit sourire.`,
    `Raté ! Ton verbe a voyagé dans le temps. Pas dans le bon sens, comme toi le dimanche matin.`,
    `Faux ! Mais avec tes grands gestes, tout le monde comprendra quand même au Caire. Moi, je comprends tout. Par amour.`,
    `Ma3lech ! Je me trompais aussi sur ce verbe. Il y a une semaine. J'ai révisé, moi.`
  ],
  'ok.phrase': [
    `Phrase entière, et juste ! Tu pourras râler contre les embouteillages du Caire. Pour changer, ce ne sera pas contre moi.`,
    `Bravo ! Avec cette phrase, tu commandes un kochari et tu obtiens le supplément d'oignons frits. Je les prends.`,
    `Exact ! Si tu dis ça au souk, le vendeur va te demander si tu as de la famille ici. Je dirai que oui, moi.`,
    `Tamām ! Cette phrase, je l'encadre dans le salon. À côté de « C'est moi qui avais raison ».`,
    `Juste ! Ta phrase est mieux construite que notre planning de voyage. Il faudra qu'on en parle.`,
    `Parfait ! Avec cette phrase, tu entres dans n'importe quel café du Caire. Pour me faire sortir du souk, il faudra plus.`,
    `Juste ! Tu parles en phrases complètes. D'habitude, le matin, c'est plutôt « mmh » et « café ».`,
    `Bravo ! Tu peux demander ton chemin, et même comprendre les trois réponses différentes. Je choisirai la bonne.`,
    `Exact ! Une phrase pareille, même une momie se lèverait pour applaudir. Moi, je reste assis{re}, par fierté.`,
    `Juste ! Je viens de chercher la traduction en douce. Ne dis rien, savoure.`,
    `Tamām ! Au Caire, une phrase juste vaut deux baqchīch. À la maison, elle vaut un café au lit.`,
    `Bravo ! Ta phrase a le rythme du Caire : vite, fort, et avec un « yalla » à la fin. Comme quand tu veux qu'on parte.`
  ],
  'ko.phrase': [
    `Ma3lech ! Ta phrase a tous les bons mots, mais ils sont en désordre. Comme ta moitié de l'armoire.`,
    `Raté ! Si tu dis ça au marchand, il t'emballe un chameau au lieu d'un thé. Je ne le promène pas.`,
    `Presque ! Ta phrase ressemble à notre valise : tout est dedans, mais rien n'est à sa place.`,
    `Oups ! Avec cette phrase, tu viens de demander la route… d'Alexandrie. Je te suis, mais de loin.`,
    `Ma3lech ! La moitié de la phrase est juste. L'autre moitié est partie en vacances. Sans moi, en plus.`,
    `Pas tout à fait ! Les mots sont bons, mais ils ont pris la ruelle à contresens. Je reconnais ta conduite.`,
    `Raté ! Le serveur aurait compris « deux chichas et un éléphant ». Je partage la chicha, pas l'éléphant.`,
    `Ma3lech ! Les films égyptiens aussi ont des dialogues bizarres. Toi, tu as la réplique, il manque le sens.`,
    `Faux ! Mais au Caire, si tu fais de grands gestes, ça passe à 80 %. Le reste, je traduis. Contre un dessert.`,
    `Presque ! Il manque un mot. Comme dans tes excuses : il manque toujours « pardon ».`,
    `Raté ! Ne t'en fais pas : je ne le raconterai qu'à ceux qui demandent. Et à ceux qui ne demandent pas.`,
    `Ma3lech ! Ta phrase a fait demi-tour en plein milieu. Comme toi quand je te dis « tu es sûr{e} ? ».`
  ],
  'ok.mot': [
    `Bon mot ! Ton vocabulaire grandit. Mon avance, elle, rétrécit. Je n'aime pas trop ça.`,
    `Juste ! Ce mot, tu vas l'entendre cent fois par jour au Caire. Moi, je vais te le répéter deux cents fois.`,
    `Exact ! Un mot de plus dans ta poche. Il ne coûte aucun baqchīch, c'est déjà ça de gagné sur le budget.`,
    `Bravo ! Maintenant que tu connais ce mot, ne le crie pas par la fenêtre du taxi. Je te connais.`,
    `Tamām ! Ce mot, c'est comme le fūl : simple, efficace, et on en a besoin tous les matins. Comme moi.`,
    `Juste ! J'ai mis une semaine à retenir ce mot. Toi, une seconde. Je suis vexé{re}.`,
    `Exact ! Tu as la parole facile, mais rarement le mot juste. Aujourd'hui, tu as les deux. Je note la date.`,
    `Bravo ! Ce mot entre dans ton dictionnaire. Ton darija lui fait de la place, en râlant un peu. Comme toi sur le canapé.`,
    `Juste ! Même le chat de la voisine a levé une oreille. Moi, j'ai levé les yeux au ciel.`,
    `Bien vu ! Chaque mot est une pierre de plus pour ta pyramide. Moi, j'en suis déjà au sommet. Enfin, presque.`,
    `Exact ! Je connaissais ce mot aussi, mais tu l'as dit en premier. Bon. Ça compte, apparemment.`,
    `Juste ! Ce mot va te sauver dans trois situations : le souk, le taxi, et ma famille.`
  ],
  'ko.mot': [
    `Ma3lech ! Ce mot ressemble au darija, mais en masri, il a pris un autre bus. Toi, tu es resté{e} à l'arrêt.`,
    `Raté ! Au Caire, il y a autant de faux amis que de chats. Tu viens d'en adopter un.`,
    `Pas ce mot-là ! Si tu le dis au restaurant, on t'apporte une chaise au lieu d'un plat. Je mangerai pour deux.`,
    `Oups ! Ce mot existe, mais pas dans ce sens-là. Comme ton « j'arrive dans cinq minutes ».`,
    `Ma3lech ! En masri, le « q » devient souvent un « ' ». Le mot a avalé sa lettre, et toi, le piège.`,
    `Raté ! Moi aussi, je confondais ce mot. Jusqu'à mardi. Depuis, je te regarde te tromper avec tendresse.`,
    `Pas tout à fait ! Tu étais dans le bon quartier du dictionnaire, mais pas dans la bonne rue. Comme d'habitude, en fait.`,
    `Ma3lech ! Ce mot est timide, il se cache. Je sais où il est, mais je ne te le dirai pas.`,
    `Faux ! Mais tu viens d'inventer un très joli mot. Je vais l'utiliser pour me moquer de toi.`,
    `Raté ! Avec ce mot, tu demandes ton chemin et on finit devant une pyramide. Pas la bonne. Encore.`,
    `Ma3lech ! Au Caire, le « j » devient « g » : on dit « gamīl ». Toi, tu restes gamīl quand même. Un peu.`,
    `Pas bon ! Mais rassure-toi, je ne connaissais pas ce mot non plus. Enfin, si. Mais je suis de bonne humeur.`
  ],
  'ma.ok': [
    `Bravo ! Les Lions de l'Atlas rugissent. Moi, je suis algérien, je fais semblant de dormir.`,
    `Juste ! Une Marocaine qui parle masri, c'est un thé à la menthe au bord du Nil : ça me rend jaloux.`,
    `Exact ! Je cherche déjà une excuse. J'hésite entre le soleil, le wifi et l'arbitre.`,
    `Tamām ! Au Maroc, vous dites que vous négociez mieux. Ce soir, tu le prouves en égyptien, et je boude.`,
    `Bravo ! Ta réponse est un caftan cousu main. La mienne, ce serait plutôt un survêtement. Mais confortable.`,
    `Juste ! Si la bonne réponse était un couscous, ce serait le tien. Ne le répète jamais à ma mère.`,
    `Bravo {moi} ! Tu parles masri avec la douceur de Fès. Moi, avec la douceur d'un klaxon d'Alger.`,
    `Exact ! Chez toi, on sert le thé de haut. Toi, tu sers les bonnes réponses de haut. Et tu me regardes de haut.`,
    `Juste ! Un Algérien applaudit. Discrètement. C'est moi, et je nierai tout.`,
    `Tamām ! Tu marchandes comme à Marrakech et tu réponds comme au Caire. Je suis cerné.`,
    `Bravo ! Le gnaoua dans le cœur, le masri sur la langue. Moi, j'ai le raï, et ce soir je chante triste.`,
    `Juste ! Le Maroc marque, l'Algérie regarde le tableau d'affichage. Je suis l'Algérie. Je regarde.`,
    `Exact ! Tu as répondu plus vite que je ne retrouve mes clés. Et je les cherche encore.`,
    `Bravo ! Les Marocaines ont le sens du détail : même la virgule de ta réponse était juste. Ça m'agace.`,
    `Juste ! Un point pour le Maroc dans la guerre du couscous. Je conteste, par principe et par fierté.`,
    `Tamām ! Le tajine de la victoire est servi. Je fais la vaisselle, mais je râle.`,
    `Bravo ! Quand le Maroc parle masri, l'Algérie prend des notes. Je prends des notes. Dans la marge.`,
    `Exact ! Ta réponse a la précision d'un zellige. La mienne aurait été du carrelage de salle de bain.`,
    `Juste ! Je dirais bien que c'était facile, mais tu me regardes avec ce petit sourire de Casablanca.`,
    `Bravo ! Tu gagnes une babouche d'or. L'autre babouche, je la cache. Je suis mauvais perdant, je l'assume.`
  ],
  'ma.ko': [
    `Ma3lech ! Même les Lions de l'Atlas font la sieste. Les Fennecs, eux, ne dorment jamais. Je suis là.`,
    `Raté ! Au Maroc, on sert trois verres de thé. Là, tu viens de renverser le premier. Je t'en sers un algérien ?`,
    `Ma3lech ! Tu as marchandé avec la réponse, et elle est partie vexée. Moi, je reste. Et je souris.`,
    `Oups ! Je souris. Je ne sais pas trop pourquoi, mais je sens une victoire algérienne.`,
    `Raté ! Pas grave : même le meilleur couscous de Fès colle un peu. Le couscous de ma mère, jamais.`,
    `Ma3lech ! Ton darija a pris le dessus. Il est têtu, comme toi quand tu dis que tu n'es pas têtue.`,
    `Faux ! Une Marocaine qui se trompe en masri ? J'ai tout vu, j'ai tout noté, j'ai tout daté.`,
    `Ma3lech ! Le caftan est magnifique, mais la réponse avait un pli de travers. Je repasse, pour une fois.`,
    `Raté ! Chez moi, en Algérie, on dit que c'est la preuve de quelque chose. On ne sait pas quoi, mais on le dit fort.`,
    `Pas grave ! Chez toi, on dit « machi mochkil », ici « ma3lech ». Traduction : j'en parle toute la soirée.`,
    `Raté ! Ton tajine de réponse manquait de cuisson. Remets-le sur le feu, je garde le pain.`,
    `Ma3lech ! Les Lions de l'Atlas prennent un carton jaune. L'arbitre est algérien. Pure coïncidence.`,
    `Oups ! Tu as répondu avec l'accent de Casablanca, et le masri a eu peur. Moi aussi, un peu.`,
    `Ma3lech ! Même les remparts de Fès ont une pierre qui dépasse. Je la vois très bien d'ici.`,
    `Raté ! Je ne dirai rien à ta famille. À la mienne, à Oran, je dirai tout. Avec les détails.`,
    `Ma3lech ! Pour une fois, le Maroc a négocié trop vite. L'Algérie, elle, a pris son temps. Et le point.`,
    `Faux ! Mais tes babouches restent les plus belles de la maison. Les miennes sont plus confortables, je le dis.`,
    `Ma3lech ! Je prépare déjà mon discours de victoire. Il est long. Installe-toi.`,
    `Raté ! L'Algérie marque un point. Je l'écris au stylo, ça ne s'efface pas.`,
    `Ma3lech ! À Chefchaouen, vous repeignez tout en bleu. Cette réponse, on la repeint aussi, je tiens le pinceau.`
  ],
  'dz.ok': [
    `Bravo ! Les Fennecs ont l'oreille fine, je te l'accorde. Seulement l'oreille, hein.`,
    `Juste ! Un Algérien qui parle masri ? Les films égyptiens de ton enfance ont enfin servi. Ta mère avait raison.`,
    `Exact ! Je cherche dans mon téléphone la preuve qu'une Marocaine l'avait dit avant toi. Je la trouverai.`,
    `Tamām ! Tu parles fort et juste. Au Caire, c'est parfait. À la maison, baisse juste le volume.`,
    `Bravo ! Le raï dans les oreilles, le masri sur la langue. Moi, j'ai le gnaoua, et je tape le rythme de la vengeance.`,
    `Juste ! Même ma grand-mère dirait « mezyan ». À voix basse, mais elle le dirait. Ne lui demande pas.`,
    `Exact ! Les Algériens répondent souvent avant la fin de la question. Pour une fois, c'était juste. Je suis surprise.`,
    `Tamām ! Ta réponse est plus solide que les falaises du Hoggar. Ta tête aussi, d'ailleurs.`,
    `Bravo ! L'Algérie marque, le Maroc demande le ralenti. Je suis le Maroc. Je demande le ralenti.`,
    `Juste ! Tu as répondu comme un vrai Oranais : vite, fort, et avec un « wech » intérieur que j'entends d'ici.`,
    `Exact ! Je me prépare un thé pour me consoler. Trois verres, il me faut bien ça.`,
    `Bravo ! Le makroud de la victoire est pour toi. Je garde les cornes de gazelle, et je ne partage pas.`,
    `Juste ! Tu as la mémoire d'un fennec. Alors pourquoi tu oublies toujours où tu as mis tes clés ?`,
    `Tamām ! Même les Lions de l'Atlas ont tourné la tête. Moi aussi. Pour cacher mon sourire.`,
    `Bravo ! À Alger, une réponse pareille mérite un concert de klaxons. À la maison, elle mérite que tu fasses le thé.`,
    `Exact ! Tu es si fort que je soupçonne un cousin égyptien caché dans ta famille. Je vais enquêter.`,
    `Juste ! Je dis que c'était facile. Je ne dis ça que quand c'est toi qui gagnes, tu as remarqué ?`,
    `Bravo ! Le Maroc a les babouches, l'Algérie a cette bonne réponse. Une seule. Je compte.`,
    `Tamām ! La chorba de la victoire est servie. Je demande la recette, et tu fais semblant de la connaître.`,
    `Juste ! Tu as la tchatche d'Alger et la grammaire du Caire. Je préférais quand tu avais seulement la tchatche.`
  ],
  'dz.ko': [
    `Ma3lech ! Même les fennecs se trompent de terrier. Toi, tu te trompes aussi de parking, tous les samedis.`,
    `Raté ! Tu as répondu très fort. Au Caire, ça passe. Quand c'est faux, je l'entends deux fois mieux.`,
    `Oups ! Je viens de lancer ma danse de la victoire. Je danse avec beaucoup d'enthousiasme. Regarde.`,
    `Ma3lech ! Ton darija a doublé le masri sans clignotant. Comme toi sur l'autoroute. Je reconnais.`,
    `Raté ! Au Maroc, on dit que c'est la preuve qu'on négocie mieux. Même avec les verbes. Surtout avec toi.`,
    `Faux ! Mais tu t'es trompé avec une telle assurance que j'ai failli te croire. Très algérien, ça.`,
    `Ma3lech ! Le couscous de ta mère reste imbattable, je l'admets. Ta réponse, beaucoup moins.`,
    `Raté ! Les Lions de l'Atlas marquent en contre-attaque. Je fais le tour du salon, bras levés.`,
    `Ma3lech ! « Wech » ne se traduit pas en masri. Enfin si : ça se traduit par « Myriam a gagné ».`,
    `Oups ! Je ne dirai rien à ta mère. Elle l'apprendra par la mienne, c'est plus élégant.`,
    `Ma3lech ! Ta réponse est partie d'Alger pour Oran et elle est arrivée à Tlemcen. Comme toi avec le GPS.`,
    `Faux ! Le Maroc prend un point. Je l'écris en tout petit pour ne pas te faire de peine. Et en gras.`,
    `Ma3lech ! Tu as cru que c'était comme en algérien, mais en masri, ce mot a déménagé. Il est venu chez moi.`,
    `Raté ! Je vais le raconter à toute ma famille de Casablanca. Prépare ta défense, ils sont nombreux.`,
    `Ma3lech ! Même la mer d'Alger a des vagues qui repartent en arrière. Toi, tu as reculé d'un point.`,
    `Pas grave ! Les films égyptiens t'ont appris à pleurer, pas à conjuguer. Je te prête un mouchoir.`,
    `Raté ! Ton raï a sauté une note. Reprends au refrain, je t'écoute. Avec un petit sourire.`,
    `Ma3lech ! Même la Casbah a des ruelles sans issue. Tu viens d'en prendre une, et je ne te guide pas.`,
    `Raté ! Je réclame un caftan de victoire. Tu sais ce qu'il te reste à faire, et ma taille aussi.`,
    `Ma3lech ! Au Caire, on pardonne tout à un Algérien, sauf de chuchoter. Là, tu as chuchoté faux. Je t'ai entendu.`
  ],
  end: {
    perfect: [
      `100 % ! Je me lève et j'applaudis. Lentement, avec un petit air vexé, mais j'applaudis.`,
      `Sans faute ! Le Nil a failli changer de sens pour te saluer. Moi, j'ai failli changer d'avis sur toi.`,
      `Parfait ! Je grave ton nom sur une pierre de pyramide. Une fausse : je ne veux pas que ça dure trop.`,
      `Zéro erreur ! Je réclame un contrôle antidopage au jus de canne à sucre. Tout de suite.`,
      `Score parfait ! À ce niveau-là, c'est toi qui me feras visiter le Caire. Je garde quand même le plan.`,
      `100 % ! Je te nomme « ya bācha » honoraire. Ça ne donne aucun droit, surtout pas sur la télécommande.`,
      `Série parfaite ! Tu es officiellement plus cairote que les chats de Zamalek. Et plus agaçant{e}.`,
      `Sans faute ! Je l'annonce au groupe de la famille. Non, je plaisante. Je garde ça pour moi, par fierté.`
    ],
    good: [
      `Belle série ! Tu as presque l'accent. Il te manque trois « yalla » et un peu de modestie.`,
      `Très bien ! Encore un effort et tu passes de touriste à habitué{e} du café d'en bas. Moi, j'y suis déjà.`,
      `Bon score ! Je fais mes calculs pour voir si c'est mieux que le mien. Laisse-moi calculer. Longtemps.`,
      `Joli ! Ce n'est pas parfait, mais au Caire, rien n'est parfait et tout marche quand même. Comme nous deux.`,
      `Bravo ! Tu as gagné un dîner sur le Nil. C'est moi qui choisis le bateau. Et le dessert.`,
      `Belle série ! Tu as le niveau pour commander un kochari. Pour le finir, c'est moi qu'il faut appeler.`,
      `Très bon ! Les quelques erreurs, on les met sur le compte de la fatigue. Ou de ma présence, je comprends.`,
      `Bien joué ! Tu es prêt{e} pour le souk. Moi, je suis prêt{re} à te regarder marchander avec un thé.`
    ],
    mid: [
      `Moitié-moitié ! Comme nous au restaurant : la moitié de ton assiette finit dans la mienne.`,
      `Pas mal ! Tu as gagné la première mi-temps. La seconde, c'est après un thé. Le mien.`,
      `Correct ! Tu sais demander ton chemin. Comprendre la réponse, c'est mon travail. Comme d'habitude.`,
      `Ça avance ! Comme le pont du 6-Octobre à 18 h : lentement, mais avec beaucoup de bruit. Ça te ressemble.`,
      `Bonne base ! Au souk, tu paierais un peu trop. Mais avec le sourire, et moi je négocierais derrière toi.`,
      `Moyen, mais motivé{e} ! Ton score reste entre nous. Enfin, entre nous et mon classement.`,
      `On y est presque ! Encore une série et j'enlève le panneau « débutant » de ton dos.`,
      `Pas mal ! Le Caire ne s'est pas fait en un jour. Toi non plus. Et moi, je suis patient{re}. Un peu.`
    ],
    low: [
      `Ma3lech ! Aujourd'hui, c'est le Caire qui a gagné. Et un peu moi. Bukra, ce sera toi.`,
      `Série difficile ! Mais tu es encore là. C'est ce que j'aime chez toi : tu ne lâches rien. Même quand tu as tort.`,
      `Pas grave ! Les meilleurs commencent tout en bas. Je t'attends en haut, avec un thé.`,
      `Ma3lech ! Tu as découvert plein de mots en te trompant dessus. Moi, j'ai découvert que j'aime gagner.`,
      `Ce n'est pas le score qui compte, c'est le voyage ! Et le voyage, on le fait ensemble. Moi devant, au classement.`,
      `Ma3lech ! Même le Nil a ses jours de basses eaux. La crue revient. Je te tiendrai la main en attendant.`,
      `On recommence ! Les felouques n'ont pas de moteur, et elles finissent toujours par arriver. Comme toi, en retard.`,
      `Ma3lech ! Je ne dirai rien. Sauf si tu fais cette tête-là au dîner. Là, je rirai.`
    ]
  },
  lvl: [
    `J'applaudis. Je n'aime pas ça, mais j'applaudis.`,
    `J'imprime le diplôme. Je le mets dans les toilettes, c'est là qu'on lit le plus.`,
    `Je monte aussi de niveau : niveau de jalousie.`,
    `Les chats du Caire t'ont promu{e} chef de ruelle. Moi, je reste aux commandes de la maison.`,
    `Je demande à relire le règlement. Et à recompter les points.`,
    `Encore quelques niveaux et tu négocies avec moi. Bon courage.`,
    `À ce rythme, tu seras guide aux pyramides avant le Nouvel An. Moi, je serai dans ton premier groupe, au premier rang, pour poser les questions pièges.`,
    `Tu montes plus vite que moi dans les escaliers. Et pourtant, je ne traîne pas.`,
    `J'ai prévenu le café d'en bas : ta chaise t'attend. La mienne est à côté, je surveille.`,
    `Bravo ya {moi}. Profite, je reviens très vite.`
  ],
  /* BIBLE DE LA SAGA « La guerre du couscous » (30 épisodes, racontés par 3am̌ Sayed)
     PITCH : avant le 31 décembre à minuit, {moi} et {rival} doivent servir à Om Hosni, la redoutable
     voisine du 5e, le couscous qui lui fera donner le Plat de cuivre (« celui à qui elle le donne a le
     dernier mot sur le couscous »), face à un chef star du Caire qui joue sale.
     ENJEU : le Plat de cuivre et la fierté nationale. OBSTACLE : Chef Fathy et ses coups bas.
     ÉCHÉANCE : le 31 décembre à minuit, sur le balcon d'Om Hosni.
     PERSONNAGES
     - 3am̌ Sayed : chauffeur de taxi, arbitre autoproclamé, mythomane. Secret : le plat était à sa mère ;
       en 1994, il l'a offert à Om Hosni pour lui déclarer son amour, sans oser dire la phrase.
     - Om Hosni : voisine du 5e, ne descend jamais, goûte uniquement ce qui monte dans son sabat (panier
       à corde). Tic : « Nā'iṣ 7āga » (il manque quelque chose). Son fils ne vient plus la voir.
     - Chef Fathy : star télé de Zamalek, champion du kuskusi sucré. Vrai prénom : Hosni (le fils).
     - Mahrous : cousin de Sayed, fan de kochari. Gag : « J'ai un ami qui… » (l'ami déçoit, puis sauve).
     - Mechmech : chat orange de l'ahwa ; semble voleur, était gardien.
     SÉQUENCIER
     Acte 1 (mise en place)
      1 Taxi de l'aéroport : dispute, légende du Plat de cuivre, échéance du 31.
      2 Règlement d'Om Hosni : sabat, produits du Caire ; « la mère de Hosni » ; ascenseur en panne.
      3 Mahrous et son kochari ; « j'ai un ami » à Ataba.
      4 Le dernier couscoussier du souk des chaudronniers, en garde alternée ; Mechmech apparaît.
      5 Chef Fathy entre en lice avec le kuskusi ; photo du plat chez lui.
      6 Première dégustation : « Nā'iṣ 7āga » pour les deux.
      7 Ataba vidé de sa semoule par un homme en tablier blanc.
      8 Incident déclencheur : le blocus de Fathy ; la guerre change d'ennemi.
     Acte 2 (confrontation)
      9 Idée de la semoule à basbousa ; l'ami de Mahrous existe enfin.
     10 Atelier dans l'arrière-salle de l'ahwa ; quelqu'un filme.
     11 Fathy les ridiculise à la télé : effet inverse ; Om Hosni convoque Sayed.
     12 Sayed au 5e (le cœur à 140) ; sabotage sel et sucre.
     13 Enquête : poils de Mechmech, sachet du restaurant Fathy.
     14 Offre secrète de Fathy : les deux joueurs viennent espionner, déguisés, à la même table.
     15 MI-PARCOURS : Fathy s'appelle Hosni, c'est le fils de la jurée ; tentation d'abandon.
     16 Om Hosni reste impartiale ; « ce plat n'est même pas à moi » (Sayed tousse).
     17 Le taxi en fourrière ; « j'ai un ami qui a une felouque ».
     18 Trêve sur le Nil ; le capitaine navigue toute la nuit du 31.
     19 Deuxième dégustation : Fathy « 7ilw », les deux joueurs « Nā'iṣ 7āga », « la même chose ».
     20 Dispute : le couscoussier se casse en deux.
     21 Mechmech vole la semoule roulée, le 30 à 4 h.
     22 POINT LE PLUS BAS : plus rien, plus un mot, Sayed disparaît ; rendez-vous à Moqattam.
     Acte 3 (résolution)
     23 Le secret de Sayed à Moqattam.
     24 L'alliance : un seul couscous à deux, « on se dispute après ».
     25 Couscoussier soudé ; Mechmech gardait la semoule à la cave.
     26 Za7ma du Nouvel An, traversée en felouque ; ascenseur en panne.
     27 CLIMAX : le sabat monte les deux plats à 23 h 58.
     28 Verdict : « Mafīch nā'iṣ 7āga » ; ce qui manquait, c'était l'autre ; Hosni pleure.
     29 La phrase gravée : « À ceux qui le partagent » ; Sayed déclare enfin son amour.
     30 Garde alternée ; le couscous va à qui mène aux points (le plat qui glisse) ; pique finale.
     PRÉPARATIONS ET RÉCOMPENSES
     - Phrase gravée jamais lue (1) -> lue à minuit (28-29).
     - Sabat et règle du panier (2) -> climax (27). Ascenseur en panne (2) -> (26).
     - « La mère de Hosni », personne n'a vu Hosni (2) -> Fathy est Hosni (15) -> « une visite par semaine » (28).
     - Couscoussier unique en garde alternée (4) -> cassé (20) -> soudé (25) -> garde alternée du plat (30).
     - Mechmech (4, 6) -> poils (13) -> vol (21) -> gardien du trésor (25).
     - « Nā'iṣ 7āga » (6, 19 « la même chose ») -> « Mafīch nā'iṣ 7āga » (28).
     - « J'ai un ami » (3, 7 raté) -> basbousa (9) -> felouque (17-18) -> traversée (26) ; chaudronnier (25).
     - Photo du plat chez Fathy (5) et photo d'Om Hosni (14) -> fils (15).
     - « Ce plat n'est même pas à moi » (16) et le cœur à 140 (12) -> secret de Sayed (23) -> 1994 (29).
     - Klaxon trois fois (8) -> taxi en fourrière (17) -> taxi rendu, trois coups (30).
     - Capitaine « toute la nuit du 31 » (18) -> (26).
     Format : « Épisode N · Titre — texte », variables {moi} {rival} {pays} {paysRival} {e}, 260 à 420 caractères. */
  saga: [
    `Épisode 1 · Le taxi de l'aéroport — Je charge {moi} et {rival} à l'aéroport. Avant la ceinture, ça se dispute déjà : à qui appartient le couscous ? Je coupe la radio. Au 5e de mon immeuble vit Om Hosni. Elle garde le Plat de cuivre, gravé d'une phrase que personne n'a jamais lue. Celui à qui elle le donne a le dernier mot sur le couscous. Elle choisira le 31 décembre, à minuit. Moi, 3am̌ Sayed, j'arbitre. Yalla !`,
    `Épisode 2 · Le règlement d'Om Hosni — Om Hosni ne descend jamais. Elle parle du balcon et fait descendre son sabat, un panier au bout d'une corde. Règlement : un couscous cuisiné au Caire, avec des produits du Caire, servi le 31 à minuit. « Je ne goûte que ce qui monte dans mon panier. » Om Hosni, ça veut dire « la mère de Hosni ». Ce Hosni, personne ne l'a jamais vu. Et l'ascenseur ? En panne depuis 2009.`,
    `Épisode 3 · Le cousin Mahrous — Mon cousin Mahrous débarque avec trois kochari. Pour lui, le kochari, c'est un couscous qui a réussi : riz, pâtes, lentilles, pois chiches. {moi} et {rival} lui expliquent, ensemble, qu'il a tort. Il s'en fiche : « J'ai un ami qui vend de la semoule au marché d'Ataba. Demain, 6 h. » Avec Mahrous, il y a toujours un ami. Le problème, c'est toujours l'ami.`,
    `Épisode 4 · Le dernier couscoussier — Au souk des chaudronniers, près de Khan el-Khalili, il reste UN couscoussier en cuivre. {moi} le touche en premier, {rival} le paie en premier. Le chaudronnier tranche : « Garde alternée, un jour chacun. » Ils le portent à deux, sans se parler. Derrière nous trotte un chat orange de l'ahwa du coin, Mechmech (« abricot »). Il nous regarde comme s'il savait quelque chose.`,
    `Épisode 5 · Le chef de Zamalek — À la télé de l'ahwa, Chef Fathy, la star des fourneaux de Zamalek, annonce qu'il concourt aussi. Son arme : le kuskusi, le couscous sucré du Caire, au beurre, sucre et raisins secs. « Le Plat de cuivre doit rester en Égypte ! » {moi} et {rival} s'étranglent dans le même verre de thé. Moi, je remarque un détail : au mur, derrière lui, une photo du Plat de cuivre.`,
    `Épisode 6 · Première dégustation — Premier essai. {moi} et {rival} cuisinent chacun un couscous chez Mahrous et le posent dans le sabat. Om Hosni hisse le panier, goûte, et lâche deux mots : « Nā'iṣ 7āga. » Il manque quelque chose. Aux deux couscous ! {rival} accuse les épices de {moi}, {moi} accuse la cuisson de {rival}. Il manque quoi ? Elle refuse de le dire. Mechmech, lui, finit les deux assiettes.`,
    `Épisode 7 · Le marché d'Ataba — 6 h du matin, marché d'Ataba. L'ami de Mahrous ouvre son stand, désolé : toute sa semoule est partie la veille. Les autres stands, pareil. Un seul acheteur a tout raflé, un homme en tablier blanc, avec une camionnette de télé. Mahrous jure qu'il a un autre ami. {moi} et {rival} se regardent. Pour la première fois, ils pensent la même chose : Fathy.`,
    `Épisode 8 · Le blocus — Le soir, Fathy triomphe à la télé : « Plus un grain de semoule au Caire. Sans semoule, pas de couscous. Bonne chance à nos amis de {pays} et de {paysRival} ! » Il sourit avec toutes ses dents. Je klaxonne trois fois de colère, dans mon salon, avec la bouche. {moi} et {rival} serrent les poings, chacun à un bout du canapé. Ya3ni, la guerre vient de changer d'ennemi ?`,
    `Épisode 9 · La semoule à basbousa — C'est {rival} qui trouve, en mangeant une basbousa, le gâteau de semoule des pâtisseries. Fathy a vidé les marchés, pas les pâtissiers ! Mahrous a un ami pâtissier, et cette fois, l'ami existe : dix kilos de semoule fine. {moi} déteste quand {rival} a raison, mais dit tamām. Reste à tout rouler à la main. Et pour ça, il nous faut une cuisine.`,
    `Épisode 10 · L'atelier de l'ahwa — Je négocie l'arrière-salle de l'ahwa. {moi} et {rival} roulent la semoule pendant que les vieux du café jouent au tawla et jugent les gestes : « Celui-là, kway̌is. Celui-là, chuway̌a. » Ils ne sont jamais d'accord sur qui est « celui-là ». À minuit, trois kilos sont roulés. Mais dans la vitrine, un objectif brille. Quelqu'un nous filme.`,
    `Épisode 11 · En direct — Le lendemain, Fathy diffuse la vidéo : « Les deux Maghrébins de la semoule ». Tout le Caire rit. Puis tout le Caire vient goûter, et la file déborde dans la rue. {moi} serre des mains, {rival} signe des serviettes. Fathy voulait les ridiculiser, il leur a fait de la pub. Mais mon téléphone sonne. Om Hosni : « Sayed. Monte. Tout de suite. »`,
    `Épisode 12 · Le cinquième étage — Cinq étages à pied. Om Hosni regarde Fathy à la télé, sans un mot. « Ce garçon cuisine bien ? » Je dis oui. Elle le fixe longtemps, puis : « Tes deux clients ont trois jours. » Je redescends, le cœur à 140, et ce n'est pas l'escalier. En bas, l'arrière-salle est saccagée. La semoule de {rival} est salée. Celle de {moi} est sucrée.`,
    `Épisode 13 · L'enquête — {moi} accuse {rival}, {rival} accuse {moi}. Sucre contre sel : l'ahwa se coupe en deux camps et les vieux du tawla prennent les paris. Moi, je trouve les indices. Des poils orange sur la semoule : Mechmech ? Un chat ne sale pas. Et dans la poubelle, un sachet de sucre glace « Restaurant Fathy, Zamalek ». Le chat est complice. Le cerveau porte une toque.`,
    `Épisode 14 · L'offre secrète — Le soir, Fathy écrit en secret à {moi} : « Lâche l'autre, je t'offre une émission. 20 h, Zamalek. » {moi} accepte, pour espionner, avec lunettes noires et ma casquette. À la table réservée attend déjà quelqu'un avec les mêmes lunettes et ma deuxième casquette : {rival}, qui a reçu le même message. Fathy entre et embrasse une photo au mur. C'est Om Hosni.`,
    `Épisode 15 · Le fils — Le serveur explique : Fathy, c'est le nom de télé. Le vrai prénom du chef, c'est Hosni. Om Hosni, la mère de Hosni ! Le fils que personne n'a jamais vu, c'est lui. Sur le trottoir, {moi} et {rival} sont sonnés : la jurée est la mère d'un candidat. Le concours est truqué depuis le premier jour. {rival} dit khalāṣ, on arrête. {moi} aussi. Moi, je dis non. On monte voir la mère.`,
    `Épisode 16 · Le tribunal du balcon — Om Hosni écoute tout, sans ciller. « Mon fils n'est pas monté ici depuis trois ans. Il ne m'a jamais fait goûter sa cuisine. Ici, il est candidat comme vous. » Puis elle regarde le Plat de cuivre sur son buffet : « Et ce plat n'est même pas à moi. » Je tousse très fort. {moi} et {rival} me fixent. Je dis que c'est la pollution du Caire.`,
    `Épisode 17 · La fourrière — Le lendemain, mon taxi a disparu : fourrière. Double file devant l'ahwa, dénonciation anonyme, signée d'un petit dessin de toque. En trente ans, ma vieille Lada noir et blanc ne m'avait jamais quitté. Je pleure sur le trottoir. {moi} me tient une épaule, {rival} l'autre. Mahrous dit : « J'ai un ami qui a une felouque. » Pour une fois, personne ne rit.`,
    `Épisode 18 · La felouque — L'ami de Mahrous a vraiment une felouque, avec une voile rapiécée. Sur le Nil, sans taxi ni klaxon, {moi} et {rival} se taisent enfin. Thé brûlant, soleil couchant sur Zamalek. Leurs recettes de grand-mère se ressemblent plus qu'ils ne l'avouent. Le capitaine dit : « Le 31, je navigue toute la nuit. » Puis Om Hosni appelle : deuxième dégustation, demain.`,
    `Épisode 19 · Deuxième dégustation — Trois plats montent dans le sabat. Le kuskusi de Fathy d'abord. Om Hosni goûte, les yeux fermés, longtemps : « 7ilw. » Sucré et beau, c'est le même mot. Puis {moi} : « Nā'iṣ 7āga. » Puis {rival} : « Nā'iṣ 7āga. » Fathy salue la rue comme une star. Avant de rentrer, Om Hosni ajoute : « Il vous manque la même chose, à tous les deux. »`,
    `Épisode 20 · Crac — « La même chose » : chacun comprend que c'est la faute de l'autre. {rival} veut plus d'épices, {moi} veut moins de bouillon. Ça crie dans l'arrière-salle, chacun tire le couscoussier vers soi. Crac. Le seul couscoussier du Caire se coupe en deux, une moitié dans chaque main. Long silence. Mabrūk : maintenant, vous avez chacun le vôtre.`,
    `Épisode 21 · Le vol — 30 décembre, 4 h du matin. Mechmech se glisse dans l'arrière-salle, attrape le sac de semoule roulée, plus gros que lui, et file dans la ruelle. Je le poursuis en pyjama. Il connaît Le Caire mieux que moi : je le perds à Khan el-Khalili. Plus de semoule, un couscoussier en deux morceaux, plus de taxi. Et la finale, c'est demain soir.`,
    `Épisode 22 · Le fond du trou — Le soir du 30, Fathy fête déjà sa victoire à la télé. {moi} fixe un mur de l'ahwa, {rival} fixe l'autre mur. Plus un mot depuis le crac. Mahrous mange un kochari tout seul, par solidarité. Moi, je suis parti sans rien dire. Ma3lech. À minuit, le même message arrive sur leurs deux téléphones : « Moqattam. Venez. Je vous dois la vérité. Sayed. »`,
    `Épisode 23 · Le secret de Sayed — Au sommet de Moqattam, tout le Caire scintille. J'avoue. Le Plat de cuivre était à ma mère. En 1994, je l'ai monté à Om Hosni, plein de kuskusi, pour lui dire que je l'aimais. Arrivé au 5e, je n'ai rien dit. Elle a cru que je payais une dette. Si Fathy gagne, mon plat part à Zamalek. Et moi, je n'aurai plus jamais d'excuse pour monter cinq étages.`,
    `Épisode 24 · L'alliance — Sur la colline, {moi} et {rival} se regardent enfin. Il manque la même chose aux deux couscous ? Alors on en fait un seul : les épices de l'un, le bouillon de l'autre. On gagne ensemble, on se dispute après. Poignée de main. {rival} précise : « N'empêche, le couscous vient de {paysRival}. » {moi} répond : « On verra en janvier. » Petit détail : il ne nous reste rien.`,
    `Épisode 25 · Les réparations — 31 décembre. L'ami chaudronnier de Mahrous soude les deux moitiés : il reste une cicatrice dorée, on dirait exprès. Devant l'ahwa, Mechmech nous attend et nous mène à la cave. Il dort sur le sac de semoule, intact, comme un roi sur son trésor. Il ne volait pas, il gardait ! On roule, on cuit. À 22 h, le couscous est prêt. Le taxi, lui, dort en fourrière.`,
    `Épisode 26 · Za7ma de Nouvel An — 22 h 30, tout le Caire sort fêter la nouvelle année : za7ma totale, plus rien ne bouge. {moi} porte le couscoussier, {rival} le couvercle, Mahrous la louche. On court jusqu'au Nil. Le capitaine attend : « Je vous l'avais dit, toute la nuit. » La felouque file entre les bateaux illuminés. 23 h 50, nous voilà en bas de l'immeuble. Et l'ascenseur ? En panne.`,
    `Épisode 27 · Le panier — Fathy est déjà là, avec trois serveurs qui montent son kuskusi par l'escalier. Om Hosni, du balcon : « J'ai dit : ce qui monte dans mon panier. » Les serveurs redescendent. Le sabat se pose. {moi} et {rival} y déposent le couscous, Fathy le sien. 23 h 58. La corde grince, le panier monte. Om Hosni goûte les deux plats. En silence. Beaucoup trop longtemps.`,
    `Épisode 28 · Le verdict — Minuit moins une. Om Hosni pose sa cuillère : « Mafīch nā'iṣ 7āga. » Il ne manque rien. Ce qui manquait à chacun, c'était l'autre. Puis, vers la rue : « Ton kuskusi est 7ilw, Hosni. Il lui manque une visite par semaine. » Le chef star pleure dans son tablier. Alors elle retourne le Plat de cuivre, et la phrase gravée brille sous le premier feu d'artifice.`,
    `Épisode 29 · La phrase gravée — Minuit. Le ciel du Nil explose de couleurs. Om Hosni lit la phrase de ma mère : « À ceux qui le partagent. » Puis elle me regarde : « Tu crois que je n'avais pas compris, en 1994 ? J'attendais que tu le dises. » Cinq étages, trente-deux ans de retard. Je monte. Hors d'haleine, je le dis enfin. En bas, {moi} et {rival} applaudissent. Mahrous filme mal.`,
    `Épisode 30 · Kuľ sana w-intu ṭay̌ibīn — Verdict d'Om Hosni : le Plat de cuivre ira en garde alternée chez {moi} et {rival}, comme le couscoussier. Et le couscous ? Il appartient à celui qui mène aux points, jour après jour : regardez le plat glisser. Mon taxi sort de fourrière, je klaxonne trois fois. Kuľ sana w-intu ṭay̌ibīn, bonne année à vous deux ! Et le thé ? Saison 2, bukra in chā' Allāh.`
  ]
};
