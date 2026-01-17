import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyDPtJ0So2sX-pK3vsCd6-6wevNbEid1EjQ",
    authDomain: "lakshay-portfolio-a2480.firebaseapp.com",
    projectId: "lakshay-portfolio-a2480",
    storageBucket: "lakshay-portfolio-a2480.firebasestorage.app",
    messagingSenderId: "179021634332",
    appId: "1:179021634332:web:f96b4d8d2ae41173b338d9",
    measurementId: "G-50SXM1J0V5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;
