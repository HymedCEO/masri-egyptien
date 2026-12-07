# Masri — l'arabe égyptien pour qui parle algérien ou marocain

Petite application web (PWA) pour s'entraîner à l'arabe égyptien du Caire quand on parle déjà le darija algérien ou marocain. Elle fonctionne hors ligne une fois installée, sur Android comme sur iPhone.

## Le parcours d'accueil

Au premier lancement (et depuis Réglages) : une ouverture animée, la méthode en 3 idées, des objectifs à cocher (souk, oral, parler, lire, conjugaison), la date de départ et le temps par jour, puis un test de lecture sur des mots de ta langue maternelle (6 en phonétique, 5 en écriture arabe). Le résultat règle l'app (modifiable à tout moment dans Réglages → « 👁️ Ce que je vois » : Phonétique seule, Débutant, Intermédiaire, Lecteur) : affichage débutant (phonétique d'abord, racines en latin), intermédiaire (les deux) ou lecteur (question en arabe seul, racines en arabe), légende des signes, programme du jour et compte à rebours avant le départ. Photos : Wikimedia Commons (F. Schulenburg CC BY-SA, R. Liberato CC BY-SA 2.0, V. Argenberg CC BY 4.0), téléchargées par l'action « Photos de l'accueil ».

## L'interface

Une vraie app sans défilement : 4 onglets en bas (Accueil, Situations, Scores, Profil). L'accueil est un tableau de bord avec le niveau, la série de jours, un bouton « Continuer » qui propose l'exercice suivant selon la méthode, et 4 tuiles (mots, verbes, conjugaison, prix). Chaque tuile a une courte description et un bouton ⓘ pour l'explication complète ; les réglages s'ouvrent dans un panneau du bas. Pendant un exercice, la correction s'affiche dans un panneau du bas avec le bouton « Continuer » toujours visible.

## Écrire plutôt que choisir

Le réglage « Écrire mes réponses » (activé par défaut) transforme chaque exercice en saisie : mots, verbes (passé + présent), conjugaison, prix, phrases à traduire ou à construire. La correction est souple sur l'orthographe (accents, chadda, voyelles longues, q/', ch/sh, 3 facultatif), mais refuse un mot piège, la forme d'une autre personne et le j maghrébin à la place du g cairote.

## Humour

Chaque correction ajoute une petite phrase (paliers de combo, mot découvert, prix, conjugaison, phrase, erreur), sans répétition rapprochée ; les vitesses, les fins de série, les montées de niveau et les badges ont aussi la leur.

## Répondre à l'oral

Le mode « 🎙️ Oral » (par défaut sur Android) remplace la saisie par la voix : la reconnaissance vocale gratuite du téléphone (arabe égyptien, réseau nécessaire) écoute la réponse, et un juge compare le squelette arabe à la bonne réponse (variantes d'article, de futur ح/ه, emphatiques proches), en refusant la forme d'une autre personne, le mot maghrébin, un mot piège ou un autre mot connu ; un prix dit en chiffres est comparé par sa valeur. Deux essais, puis la réponse ; « ⌨️ Clavier » en secours, et bascule automatique si le micro est refusé ou hors réseau. Les conjugaisons qui s'écrivent pareil en arabe pour deux personnes restent au clavier. Conception : Fable. Réglages → « Tester le micro » montre ce que le téléphone entend.

Règles du juge oral (testées sur les 1 393 réponses orales possibles, chaque consonne et chaque voyelle longue remplacée tour à tour) : une consonne fausse est refusée, y compris les fautes typiques (ح/ه, ص/س, ط/ت, ض/د, ق/ك, ع absent) ; la prononciation du Caire est acceptée (ق en coup de glotte, ث en t ou s, ذ en d ou z, ظ en ḍ ou z, futur ح ou ه) ; une voyelle longue trop courte donne « Presque juste ✓ », un ī à la place d'un ū est refusé ; seules les phrases de 14 consonnes et plus tolèrent une lettre mal transcrite. Sur Android, l'écoute se fait phrase par phrase avec relance immédiate (le mode continu du téléphone effaçait la phrase en cours après une pause) ; rien n'est perdu jusqu'à l'envoi, et après 90 s de silence le micro se met en pause sans rien effacer. Pour qui ne lit pas l'arabe, ce qui a été entendu s'affiche aussi en lecture approximative (≈ khamsa w 3ichrīn). Après chaque réponse non parfaite, l'écran montre Attendu / Entendu avec les lettres en cause surlignées et l'explication. Les voyelles brèves (a, i, u) ne sont pas écrites par la reconnaissance vocale : elles ne peuvent pas être jugées. Test : `node outils/test-oral.js`.

## Convertir et tout mélanger

« Convertir € ⇄ £E » entraîne au calcul de tête (à 12 % près, taux du 7 décembre 2026 : 1 € ≈ 58,6 £E). « Tout mélangé » propose une série de 16 questions qui combine tous les exercices.

## La sauvegarde

Tout est enregistré sur le téléphone à chaque réponse, puis envoyé sur le stockage partagé. Les versions de deux téléphones sont fusionnées élément par élément (XP, mots, calendrier, badges, étoiles) ; si le serveur ne répond pas, rien n'est envoyé et l'envoi est retenté au retour du réseau.

## Les révisions espacées

Chaque mot et chaque verbe a une date de retour (boîtes de Leitner : aujourd'hui, J+1, J+3, J+7, J+14, J+30). Le bouton « Révisions du jour » de l'accueil propose les cartes dues, mots et verbes mélangés, complétées par du neuf. Le QCM fait monter un mot jusqu'à J+3 au maximum ; ensuite il revient en exercice « Écrire », et un mot n'est compté comme maîtrisé qu'une fois écrit juste. Une erreur ou « Je ne sais pas » le remet à revoir le jour même.

## La méthode : les mots, puis la conjugaison, puis les phrases

Un sélecteur permet de choisir sa langue de départ : **algérien** ou **marocain**. Les explications comparent toujours avec cette langue.

1. **Les mots par cœur** : 285 mots de 17 catégories, tirés au hasard (ou une seule catégorie). Option chrono : 8 secondes pour répondre, bonus d'XP si on répond vite.
2. **Les verbes** : un verbe en algérien ou en marocain, avec le français dessous ; il faut retrouver le verbe égyptien (70 verbes).
3. **La conjugaison** : passé, présent ou futur des 30 verbes les plus utiles, à toutes les personnes, avec des tableaux de conjugaison à consulter.
4. **Les chiffres et les prix** (voir plus bas).
5. **Mise en situation** (annexe) : le parcours de phrases, quand le vocabulaire est acquis. Traduire une phrase algérienne ou marocaine en égyptien, ou construire une phrase à partir du français.

Après chaque réponse, juste ou fausse, l'application explique pourquoi. Les questions ratées reviennent plus souvent.

## Les prix

Un module à part génère des prix au hasard, à l'infini : on doit dire un prix affiché, ou comprendre un prix annoncé à l'oral. Une fiche explique la monnaie égyptienne (livre, billets, taux, pourboire).

## La règle d'écriture

3 = ع, 7 = ح (H fort), h = ه (h léger), kh = خ, gh = غ, q = ق, k = ك, **' = hamza** ء (coup de glotte), et un **accent ˇ sur la lettre doublée** pour la chadda (7am̌ām = حمّام). Le ق s'écrit toujours q, et l'application affiche dessous la prononciation cairote (qahwa se prononce 'ahwa). Les voyelles longues : ā, ī, ū (avec une barre), **é** comme dans « été » et **ô** comme dans « côte » (fén, gnéh, yôm). La phonétique est toujours affichée sous l'arabe.

## Les voix

Les fichiers audio du dossier `audio/` sont générés automatiquement par une action GitHub (`.github/workflows/audio.yml`) avec des voix neuronales gratuites : égyptienne, algérienne et marocaine. Ils sont refaits dès qu'on modifie les données. Si un fichier manque, l'application utilise la voix du téléphone.

## Les scores partagés

Les scores et la progression de chaque joueur sont aussi enregistrés dans un petit stockage JSON gratuit (npoint.io), ce qui permet le classement entre joueurs et de retrouver sa progression sur un autre téléphone.

## Installer l'application sur un téléphone

- **Android (Chrome)** : ouvrir le lien du site, puis menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
- **iPhone (Safari)** : ouvrir le lien du site dans Safari, puis bouton Partager → « Sur l'écran d'accueil ».

Il faut ouvrir l'application une première fois avec du réseau. Ensuite, elle marche sans connexion. La progression est enregistrée sur le téléphone.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page |
| `app.js` | La logique des exercices |
| `data-ex1.js`, `data-ex1-ma.js` | Le contenu de l'exercice 1 (algérien, marocain) |
| `data-ex2.js`, `data-ex2-ma.js` | Le contenu de l'exercice 2 (algérien, marocain) |
| `data-vocab.js` | Le vocabulaire (285 mots) |
| `data-verbes.js` | Les verbes (70) et les conjugaisons (30) |
| `numbers.js` | Le générateur de prix |
| `style.css` | Le style (clair et sombre) |
| `manifest.webmanifest`, `sw.js`, icônes | Ce qui rend l'application installable et utilisable hors ligne |

Pour publier une mise à jour du contenu, modifier `VERSION` dans `sw.js` pour que les téléphones rechargent les nouveaux fichiers.
