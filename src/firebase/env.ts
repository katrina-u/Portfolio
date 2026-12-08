// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBwiXser8PS3iluy2t5Tn6JL9HZK28Cxcw",
  authDomain: "katrinaurbano-8b66e.firebaseapp.com",
  projectId: "katrinaurbano-8b66e",
  storageBucket: "katrinaurbano-8b66e.firebasestorage.app",
  messagingSenderId: "467021565783",
  appId: "1:467021565783:web:00234b3ec424e3ee953812",
  measurementId: "G-E2P1VGXJBB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

