import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCjOSiZCeS-IcSFraJC9zJe3U9e0L3DV1k",
    authDomain: "form-builder-8ee97.firebaseapp.com",
    projectId: "form-builder-8ee97",
    storageBucket: "form-builder-8ee97.firebasestorage.app",
    messagingSenderId: "513218334996",
    appId: "1:513218334996:web:48eb292c45c2558405f201",
    measurementId: "G-N83JQ08VDX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
