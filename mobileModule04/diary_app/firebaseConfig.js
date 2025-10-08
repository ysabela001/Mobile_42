import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBusmF4K5H5oCqRGcKzlLWyXP1DTmr8b_Q",
    authDomain: "diary-app-aa81f.firebaseapp.com",
    projectId: "diary-app-aa81f",
    storageBucket: "diary-app-aa81f.appspot.com",
    messagingSenderId: "654580065008",
    appId: "1:654580065008:android:6f33ce3954eb37e7029835"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);