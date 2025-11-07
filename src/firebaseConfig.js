// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDeh0SKE_UnB-qXZw1FF6eg-uutaZnohIQ",
    authDomain: "bazar-e40ee.firebaseapp.com",
    projectId: "bazar-e40ee",
    storageBucket: "bazar-e40ee.firebasestorage.app",
    messagingSenderId: "136811613301",
    appId: "1:136811613301:web:5975d7bd0e562895377c3c",
    measurementId: "G-NGJMWKWDGV"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
