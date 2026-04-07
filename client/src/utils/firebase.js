
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";


const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ai-interview2026.firebaseapp.com",
  projectId: "ai-interview2026",
  storageBucket: "ai-interview2026.firebasestorage.app",
  messagingSenderId: "463523427641",
  appId: "1:463523427641:web:dfcfebf463c4b562df24e8"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();
provider.setCustomParameters({
  prompt: 'select_account'
});

export { auth, app, provider };
