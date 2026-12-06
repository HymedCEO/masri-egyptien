# Masri — l'arabe égyptien pour qui parle algérien ou marocain

Petite application web (PWA) pour s'entraîner à l'arabe égyptien du Caire quand on parle déjà le darija algérien ou marocain. Elle fonctionne hors ligne une fois installée, sur Android comme sur iPhone.

## Les deux exercices

Un sélecteur en haut de l'accueil permet de choisir sa langue de départ : **algérien** ou **marocain**. Les explications comparent alors toujours avec cette langue.

1. **De l'algérien (ou du marocain) à l'égyptien** : une phrase s'affiche dans sa langue, il faut choisir comment un Égyptien la dirait.
2. **Construire une phrase en égyptien** : une phrase en français s'affiche, il faut la construire avec les bons mots, dans le bon ordre, en évitant les mots pièges.

Après chaque réponse, juste ou fausse, l'application explique pourquoi et rappelle la règle de grammaire. Les questions ratées reviennent plus souvent dans les séries suivantes.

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
