/**
 * Firebase client SDK — guarded initialization.
 *
 * During Next.js static pre-rendering / SSR, NEXT_PUBLIC_ environment variables
 * are injected but Firebase throws "auth/invalid-api-key" if the value is
 * undefined or empty. We guard against this with a browser check so the module
 * evaluates safely on the server and only fully initialises in the browser.
 *
 * All consumer files are `'use client'` components so the lazy getters are
 * always called in a browser context.
 */

import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';

const isBrowser = typeof window !== 'undefined';

function createFirebaseApp(): FirebaseApp | null {
  if (!isBrowser) return null;
  if (getApps().length) return getApp();

  return initializeApp({
    apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  });
}

/**
 * Returns the Firebase App instance (browser only).
 * Returns null during SSR/build — callers must check.
 */
export function getFirebaseApp(): FirebaseApp {
  const app = createFirebaseApp();
  if (!app) throw new Error('[firebase] getFirebaseApp() called outside of browser context.');
  return app;
}

/**
 * Returns the Firebase Auth instance (browser only).
 */
export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseApp());
}

export default {
  getApp: getFirebaseApp,
  getAuth: getFirebaseAuth,
};
