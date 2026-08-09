# loups_garous_mj

Outil web pour le Maître du Jeu des **Loups-Garous de Thiercelieux** — le pendant, pour ce jeu, de l'app [`infiltres_mj`](https://github.com/mrpelec-art/infiltres_mj).

Une seule page (`index.html`) qui guide le MJ pas à pas : configuration de la partie, attribution des rôles, séquence de nuit rôle par rôle, bilan, vote de jour, et détection automatique de la victoire.

## Utilisation

Ouvrez simplement `index.html` dans un navigateur (mobile ou desktop) — aucune installation nécessaire. Pour l'héberger, servez le dossier tel quel (GitHub Pages, Netlify, etc.).

## Rôles inclus

**Débloqués automatiquement** selon le nombre de joueurs (7 à 30) : Ancien, Voyante, Sorcière, Salvateur, Chasseur, Loups-Garous, Cupidon, Ange, Corbeau, Idiot du Village, Montreur d'Ours, Voleur, Loup Blanc, Petite Fille, Bouc Émissaire, Joueur de Flûte, Enfant Sauvage, Renard, Deux Sœurs, Trois Frères.

**Rôles rares** (désactivés par défaut — à cocher manuellement dans l'onglet « Joueurs & Rôles » si vous avez assez de joueurs) : Villageois-Villageois, Chevalier à l'Épée Rouillée, Chien-Loup, Grand Méchant Loup, Infect Père des Loups, Servante Dévouée, Abominable Sectaire, Gitane, Juge Bègue, Comédien.

Deux de ces rôles rares sont simplifiés faute de composants physiques dédiés :
- **Comédien** : ses 3 cartes de rechange se choisissent dans l'onglet ③ Options ; l'app rappelle chaque nuit qu'il peut les utiliser, mais l'effet est appliqué manuellement par le MJ.
- **Gitane** : au lieu des cartes Spiritisme, elle invoque un défunt et l'app révèle directement son rôle en plein écran.

Rôles et mécaniques vérifiés par rapport au [wiki Loup-Garou (Fandom)](https://loupgarou.fandom.com/fr/wiki/Liste_des_r%C3%B4les).

Le MJ peut à tout moment activer/désactiver n'importe quel rôle manuellement dans l'onglet « Joueurs & Rôles ». Attention : plus vous cochez de rôles, plus il faut de joueurs pour tous les distribuer (l'app vous avertit si ça ne rentre pas).

## Inscription en ligne (optionnel)

L'app peut générer un QR code que les joueurs scannent pour s'inscrire eux-mêmes avant la partie (`inscription.html`), via Firebase Firestore. Cette fonctionnalité nécessite de compléter `firebase-config.js` avec les identifiants d'un projet Firebase — voir les instructions dans ce fichier. Sans configuration, le reste de l'app fonctionne normalement (attribution des noms à la main).

## Fichiers

- `index.html` — l'outil MJ (page principale)
- `inscription.html` — page d'inscription pour les joueurs (scannée via QR code)
- `firebase-config.js` — configuration Firebase (à compléter, voir le fichier)
- `qrcode.js` — bibliothèque de génération de QR code ([MIT](http://www.opensource.org/licenses/mit-license.php), © Kazuhiko Arase)
- `apple-touch-icon.png` — icône pour ajout à l'écran d'accueil (iOS/Android)
