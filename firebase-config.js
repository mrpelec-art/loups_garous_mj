// Configuration Firebase du projet "Loups-Garous MJ".
// Ces valeurs identifient le projet mais ne sont pas secrètes : la sécurité
// réelle est assurée par les règles Firestore, pas par ce fichier.
//
// ⚠️ À COMPLÉTER : ce fichier contient des valeurs vides tant que le projet
// Firebase n'a pas été créé. Sans cela, la fonctionnalité "inscription en
// ligne / QR code" ne fonctionnera pas — le reste de l'app (MJ hors-ligne)
// fonctionne normalement.
//
// Étapes pour l'activer :
//  1. Va sur https://console.firebase.google.com et crée un nouveau projet
//     (ex. "loups-garous-mj").
//  2. Dans ce projet, active Firestore Database (mode production ou test).
//  3. Ajoute une "Application Web" (icône </>) pour obtenir la config ci-dessous.
//  4. Colle les valeurs obtenues dans les champs vides ci-dessous.
//  5. Dans Firestore → Règles, autorise la lecture/écriture nécessaire aux
//     collections "games" et "games/{code}/registrations", par exemple :
//
//     rules_version = '2';
//     service cloud.firestore {
//       match /databases/{database}/documents {
//         match /games/{code} {
//           allow read: if true;
//           allow create: if request.auth == null && !exists(/databases/$(database)/documents/games/$(code));
//           match /registrations/{regId} {
//             allow read: if true;
//             allow create: if request.resource.data.names is list;
//           }
//         }
//       }
//     }
//
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};
