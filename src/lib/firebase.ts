
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD69DCgRydl5J4y_fnFXQk3qiaOlERGZzc",
  authDomain: "studio-5193495511-18175.firebaseapp.com",
  projectId: "studio-5193495511-18175",
  storageBucket: "studio-5193495511-18175.firebasestorage.app",
  messagingSenderId: "1088086424203",
  appId: "1:1088086424203:web:0cb067ae7f4b0456e9328e"
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db, app };
