
import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "studio-2205846821-3c99a",
  "appId": "1:40659131495:web:d0c3840628605c3af488c2",
  "storageBucket": "studio-2205846821-3c99a.appspot.com",
  "apiKey": "AIzaSyCGUNLX9gSX65F5kjQPSKq5ws05R79jnt4",
  "authDomain": "studio-2205846821-3c99a.firebaseapp.com",
  "messagingSenderId": "40659131495"
};

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const db: Firestore = getFirestore(app);
const auth: Auth = getAuth(app);

export { app, db, auth };
