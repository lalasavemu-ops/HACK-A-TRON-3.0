// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDWwlthexF6JR-N8kzrwu93XzihuIPR0DY",
  authDomain: "gram-ride-7cb05.firebaseapp.com",
  projectId: "gram-ride-7cb05",
  storageBucket: "gram-ride-7cb05.firebasestorage.app",
  messagingSenderId: "94761416620",
  appId: "1:94761416620:web:e21737db8f1febf5792c09",
  measurementId: "G-MXWDE4JPT3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, auth, analytics };

