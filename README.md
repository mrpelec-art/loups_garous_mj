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

## Partie à plusieurs villages liés (optionnel)

Jusqu'à **6 MJ**, chacun sur son propre appareil, peuvent lier leurs parties respectives (Villages A à F) pour transférer un joueur d'un village à un autre en cours de jeu — utile en cas de défection ou de scission du groupe, y compris pour un gros week-end à 3-4 tables. Nécessite aussi Firebase (même projet que l'inscription).

1. Le bouton « 🔗 Lier à un autre village » est visible dès l'écran de configuration (avant même l'attribution des rôles), et reste accessible ensuite dans la colonne de gauche une fois la partie lancée — la liaison peut donc se faire à n'importe quel moment. Un premier MJ clique dessus et choisit **Créer la liaison** (il devient le Village A) → il obtient un code à 4 caractères.
2. Chaque MJ suivant ouvre le même panneau et **rejoint** avec ce code : il devient automatiquement Village B, puis C, D… (jusqu'à F). Le panneau liste en direct tous les villages déjà reliés.
3. Le transfert d'un joueur, lui, ne peut se faire qu'une fois **sa propre partie lancée** (bouton « Commencer la partie » cliqué) — il faut des rôles attribués pour avoir quelque chose à transférer.
4. Un **départ** se décide **avant le vote** : tant qu'un joueur est en vie, un bouton ↗ à côté de son nom permet de l'envoyer vers un autre village (avec un menu de destination s'il y en a plusieurs). Une fois envoyé, il n'apparaît plus dans le village d'origine.
5. Une **arrivée**, elle, est toujours proposée **après le vote** du jour, juste avant que la nuit ne tombe — jamais en pleine nuit ni en plein vote, pour ne pas interrompre le rythme de la partie. Si une arrivée est en attente (avant même le début de la partie, ou en cours de journée), l'écran l'indique (« ⏳ N joueur(s) en attente ») et un rappel apparaît en haut de la phase de jour ; elle est proposée automatiquement dès le prochain passage à la nuit, avec le choix du rôle en cas de conflit (rôle déjà attribué à quelqu'un d'autre dans le village d'accueil).

Limites à connaître :
- Seul le **rôle** traverse — pas l'état de ses pouvoirs à usage limité (ex. une Sorcière arrivant dans un village où la Sorcière locale a déjà utilisé une potion pourra, dans de rares cas, hériter de cette restriction si le rôle était vacant suite à un décès).
- Chaque village garde sa propre nuit/jour/vote — la liaison ne synchronise que les transferts, pas le déroulé de la partie.
- Non testé en conditions réelles avec plusieurs appareils physiques — à valider lors d'une première utilisation.

## Fichiers

- `index.html` — l'outil MJ (page principale)
- `inscription.html` — page d'inscription pour les joueurs (scannée via QR code)
- `firebase-config.js` — configuration Firebase (à compléter, voir le fichier)
- `qrcode.js` — bibliothèque de génération de QR code ([MIT](http://www.opensource.org/licenses/mit-license.php), © Kazuhiko Arase)
- `apple-touch-icon.png` — icône pour ajout à l'écran d'accueil (iOS/Android)
