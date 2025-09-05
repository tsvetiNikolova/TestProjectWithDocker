// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: "testproject-471111.firebaseapp.com",
  projectId: "testproject-471111",
  storageBucket: "testproject-471111.firebasestorage.app",
  messagingSenderId: "1015118935222",
  appId: "1:1015118935222:web:c9e3b665d5b3e987202217"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);