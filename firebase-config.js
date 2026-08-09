// Configuration Firebase du projet "Loups-Garous MJ".
// Ces valeurs identifient le projet mais ne sont pas secrètes : la sécurité
// réelle est assurée par les règles Firestore, pas par ce fichier.
//
// Pense à vérifier que Firestore Database est activé sur le projet, et que
// ses règles autorisent la lecture/écriture des collections "games" (QR
// d'inscription) et "duo" (parties à deux villages liés), par exemple :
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
//         match /duo/{code} {
//           allow read: if true;
//           allow create: if request.auth == null && !exists(/databases/$(database)/documents/duo/$(code));
//           allow update: if request.resource.data.diff(resource.data).affectedKeys()
//                            .hasOnly(['villageAReady','villageBReady']);
//           match /transfers/{transferId} {
//             allow read: if true;
//             allow create: if request.resource.data.keys().hasAll(['fromVillage','toVillage','playerName','consumed']);
//             allow update: if request.resource.data.diff(resource.data).affectedKeys().hasOnly(['consumed']);
//           }
//         }
//       }
//     }
//
export const firebaseConfig = {
  apiKey: "AIzaSyBdLkNpVAplyttN4Asqhf769vKhCPVB3UM",
  authDomain: "loups-garous-mj.firebaseapp.com",
  projectId: "loups-garous-mj",
  storageBucket: "loups-garous-mj.firebasestorage.app",
  messagingSenderId: "888902294876",
  appId: "1:888902294876:web:8bb4c58f29eec46ae6f599",
  measurementId: "G-TW79EGQGZ6",
};
