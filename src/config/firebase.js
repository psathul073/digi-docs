import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration.
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyA6h_0l-maqnMNUfdIpqQFthaB2Et8zlYE",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "doc-fb03c.firebaseapp.com",
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "doc-fb03c",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "doc-fb03c.firebasestorage.app",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "833113140475",
    appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:833113140475:web:e219c0fb92468d7cd4545e",
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-9JM3E1P45R",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
    prompt: "select_account"
});

export { app, auth, db, googleProvider }