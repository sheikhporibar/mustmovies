// ============================================================
// auth.js — Firebase Authentication logic for Must Movies
// ============================================================

import { auth } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// ── Auth state change listener ──
// Calls onLogin(user) when signed in, onLogout() when signed out
export function watchAuthState({ onLogin, onLogout }) {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      onLogin(user);
    } else {
      onLogout();
    }
  });
}

// ── Sign up with email & password ──
export async function signUp(email, password) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  return credential.user;
}

// ── Sign in with email & password ──
export async function signIn(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

// ── Sign out ──
export async function logOut() {
  await signOut(auth);
}

// ── Get current user synchronously ──
export function currentUser() {
  return auth.currentUser;
}
