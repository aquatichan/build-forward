import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// The API key comes from .env.local (see .env.example). Other values are
// public identifiers; access is controlled by Firebase Security Rules.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "build-forward-nonprofit.firebaseapp.com",
  projectId: "build-forward-nonprofit",
  storageBucket: "build-forward-nonprofit.firebasestorage.app",
  messagingSenderId: "1083180185944",
  appId: "1:1083180185944:web:970927833f12f151d10d2d",
  measurementId: "G-3ZK8HBWF7F",
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
