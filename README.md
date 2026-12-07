# Masri — l'arabe égyptien pour qui parle algérien ou marocain

Petite application web (PWA) pour s'entraîner à l'arabe égyptien du Caire quand on parle déjà le darija algérien ou marocain. Elle fonctionne hors ligne une fois installée, sur Android comme sur iPhone.

## Les deux exercices

Un sélecteur en haut de l'accueil permet de choisir sa langue de départ : **algérien** ou **marocain**. Les explications comparent alors toujours avec cette langue.

1. **De l'algérien (ou du marocain) à l'égyptien** : une phrase s'affiche dans sa langue, il faut choisir comment un Égyptien la dirait.
2. **Construire une phrase en égyptien** : une phrase en français s'affiche, il faut la construire avec les bons mots, dans le bon ordre, en évitant les mots pièges.

Après chaque réponse, juste ou fausse, l'application explique pourquoi et rappelle la règle de grammaire. Les questions ratées reviennent plus souvent dans les séries suivantes.

## Les prix

Un module à part génère des prix au hasard, à l'infini : on doit dire un prix affiché, ou comprendre un prix annoncé à l'oral. Une fiche explique la monnaie égyptienne (livre, billets, taux, pourboire).

## La règle d'écriture

3 = ع, 7 = ح, 5 = خ, 9 = ق, 2 = ء (hamza). Le ق s'écrit toujours 9, et l'application affiche dessous la prononciation cairote (9ahwa se prononce 2ahwa).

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
| `style.css` | Le style (clair et sombre) |
| `manifest.webmanifest`, `sw.js`, icônes | Ce qui rend l'application installable et utilisable hors ligne |

Pour publier une mise à jour du contenu, modifier `VERSION` dans `sw.js` pour que les téléphones rechargent les nouveaux fichiers.
