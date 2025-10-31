// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD2HwYWYiGscKPQ8zto5ePSCfGqQPx86ZE",
  authDomain: "librarymanagementsystem-47441.firebaseapp.com",
  projectId: "librarymanagementsystem-47441",
  storageBucket: "librarymanagementsystem-47441.firebasestorage.app",
  messagingSenderId: "409396312367",
  appId: "1:409396312367:web:4ad0139bd5edfe427849da",
  measurementId: "G-NYH78YEMRX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
