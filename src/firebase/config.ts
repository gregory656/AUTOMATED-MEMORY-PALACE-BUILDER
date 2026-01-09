import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBr36KNSKn9f5j9S_vEIOxDoSZw4rH7RGQ",
  authDomain: "automated-memory.firebaseapp.com",
  projectId: "automated-memory",
  storageBucket: "automated-memory.firebasestorage.app",
  messagingSenderId: "477554922608",
  appId: "1:477554922608:web:fc961a91bb265553bdd0b5",
  measurementId: "G-4TX1B9QKGM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();