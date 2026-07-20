import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBOOB_yvKeoRkxWzVqZLUgLi8moOGfs16k",
  authDomain: "zion-hope-church-6ac1b.firebaseapp.com",
  projectId: "zion-hope-church-6ac1b",
  storageBucket: "zion-hope-church-6ac1b.firebasestorage.app",
  messagingSenderId: "805311856630",
  appId: "1:805311856630:web:9363532db825d1871a11d7",
  measurementId: "G-3YLK4BH4J4"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);