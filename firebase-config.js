// ============================================================
// firebase-config.js — Firebase initialization for Must Movies
// ============================================================
// SETUP: Replace the config below with your own Firebase project
// credentials from https://console.firebase.google.com
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ── Replace these values with your Firebase project config ──
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// ── Initialize Firebase ──
const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db   = getFirestore(app);

// ── Admin UIDs — add your Firebase user UID here to grant admin access ──
// Find your UID in Firebase Console → Authentication → Users
export const ADMIN_UIDS = ["YOUR_ADMIN_UID_HERE"];

export { auth, db };
