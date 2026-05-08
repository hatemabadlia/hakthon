// src/firebase/authService.js
// ─────────────────────────────────────────────────────────────────────────────
// All Firebase auth operations + Firestore user profile management
// ─────────────────────────────────────────────────────────────────────────────
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { auth, db, googleProvider } from "./firebase";

// ── Create user profile document in Firestore ─────────────────────────────
export async function createUserProfile(user, extra = {}) {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      uid:          user.uid,
      displayName:  user.displayName || extra.displayName || "",
      email:        user.email,
      photoURL:     user.photoURL || "",
      educationLevel: null,   // "primary" | "cem" | "lycee"
      educationYear:  null,   // e.g. "3" or "bac"
      createdAt:    serverTimestamp(),
      ...extra,
    });
  }
  return ref;
}

// ── Email / Password sign-up ───────────────────────────────────────────────
export async function registerWithEmail(email, password, displayName) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(user, { displayName });
  await createUserProfile(user, { displayName });
  return user;
}

// ── Email / Password sign-in ───────────────────────────────────────────────
export async function loginWithEmail(email, password) {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

// ── Google sign-in (popup) ────────────────────────────────────────────────
export async function loginWithGoogle() {
  const { user } = await signInWithPopup(auth, googleProvider);
  await createUserProfile(user);
  return user;
}

// ── Sign out ──────────────────────────────────────────────────────────────
export async function logout() {
  await signOut(auth);
}

// ── Save education level + year to Firestore ─────────────────────────────
export async function saveEducationLevel(uid, level, year) {
  const ref = doc(db, "users", uid);
  await updateDoc(ref, {
    educationLevel: level,
    educationYear:  year,
    profileComplete: true,
  });
}

// ── Get user profile from Firestore ──────────────────────────────────────
export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}

// ── Auth state listener (React-friendly) ─────────────────────────────────
export function subscribeToAuth(callback) {
  return onAuthStateChanged(auth, callback);
}
