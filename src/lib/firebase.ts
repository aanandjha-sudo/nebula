import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "nebula-host-x9pwz",
  appId: "1:367272536620:web:7646aa0f70f542fdfc7f89",
  storageBucket: "nebula-host-x9pwz.firebasestorage.app",
  apiKey: "AIzaSyBevqviobn2YWnTWpuLsC4P6k9vhHc4DQ8",
  authDomain: "nebula-host-x9pwz.firebaseapp.com",
  messagingSenderId: "367272536620"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

export { app, auth, db, provider };
