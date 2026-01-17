import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDDhT8yTSdR9pZ-OgjV5554un6cZbTQcBI",
  authDomain: "contacts-app-61275.firebaseapp.com",
  projectId: "contacts-app-61275",
  storageBucket: "contacts-app-61275.firebasestorage.app",
  messagingSenderId: "13434690730",
  appId: "1:13434690730:web:4932daf0196b82a2b844d3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
