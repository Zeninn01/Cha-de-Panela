// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyB4MTp4n8Ervep19vin9FvqDNt5LypiM3Q",
  authDomain: "cha-de-panela-8c8c9.firebaseapp.com",
  projectId: "cha-de-panela-8c8c9",
  storageBucket: "cha-de-panela-8c8c9.appspot.com",
  messagingSenderId: "103935497023",
  appId: "1:103935497023:web:416b1fbe1ad2848d1eb98a"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);