# loups_garous_mj

Outil web pour le Maître du Jeu des **Loups-Garous de Thiercelieux** — le pendant, pour ce jeu, de l'app [`infiltres_mj`](https://github.com/mrpelec-art/infiltres_mj).

Une seule page (`index.html`) qui guide le MJ pas à pas : configuration de la partie, attribution des rôles, séquence de nuit rôle par rôle, bilan, vote de jour, et détection automatique de la victoire.

## Utilisation

Ouvrez simplement `index.html` dans un navigateur (mobile ou desktop) — aucune installation nécessaire. Pour l'héberger, servez le dossier tel quel (GitHub Pages, Netlify, etc.).

## Rôles inclus

Village de base (Ancien, Voyante, Sorcière, Salvateur, Chasseur) + Loups-Garous, et une sélection de rôles classiques et d'extension qui se débloquent automatiquement selon le nombre de joueurs (7 à 30) : Cupidon, Ange, Corbeau, Idiot du Village, Montreur d'Ours, Voleur, Loup Blanc, Petite Fille, Bouc Émissaire, Joueur de Flûte, Enfant Sauvage, Renard, Deux Sœurs, Trois Frères.

Rôles et mécaniques vérifiés par rapport au [wiki Loup-Garou (Fandom)](https://loupgarou.fandom.com/fr/wiki/Liste_des_r%C3%B4les). Rôles plus rares volontairement laissés de côté pour l'instant (matériel/complexité supplémentaires) : Chevalier à l'Épée Rouillée, Chien-Loup, Comédien, Grand Méchant Loup, Infect Père des Loups, Abominable Sectaire, Gitane, Juge Bègue, Servante Dévouée, Villageois-Villageois — à ajouter sur demande.

Le MJ peut à tout moment activer/désactiver des rôles manuellement dans l'onglet « Joueurs & Rôles ».

## Inscription en ligne (optionnel)

L'app peut générer un QR code que les joueurs scannent pour s'inscrire eux-mêmes avant la partie (`inscription.html`), via Firebase Firestore. Cette fonctionnalité nécessite de compléter `firebase-config.js` avec les identifiants d'un projet Firebase — voir les instructions dans ce fichier. Sans configuration, le reste de l'app fonctionne normalement (attribution des noms à la main).

## Fichiers

- `index.html` — l'outil MJ (page principale)
- `inscription.html` — page d'inscription pour les joueurs (scannée via QR code)
- `firebase-config.js` — configuration Firebase (à compléter, voir le fichier)
- `qrcode.js` — bibliothèque de génération de QR code ([MIT](http://www.opensource.org/licenses/mit-license.php), © Kazuhiko Arase)
- `apple-touch-icon.png` — icône pour ajout à l'écran d'accueil (iOS/Android)
