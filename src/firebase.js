/* global __app_id, __firebase_config, __initial_auth_token */
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithCustomToken, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Global variables provided by the Canvas environment
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';
// Firebase configuration:
// When running locally (outside Canvas), replace `{}` with your actual Firebase project config object.
// You can find this in your Firebase project settings -> 'Your apps' section.
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {
    // Paste your Firebase config object here if running locally (e.g., via npm start)

};
const initialAuthToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);

// Authenticate on app load
// This logic ensures the user is authenticated either via custom token or anonymously.
const initializeAuth = async () => {
    try {
        if (initialAuthToken) {
            await signInWithCustomToken(auth, initialAuthToken);
            console.log("Signed in with custom token!");
        } else {
            await signInAnonymously(auth);
            console.log("Signed in anonymously!");
        }
    } catch (error) {
        console.error("Firebase authentication error:", error);
    }
};

initializeAuth(); // Call immediately on load

// Export auth, db, and appId for use in other components
export { auth, db, appId };
