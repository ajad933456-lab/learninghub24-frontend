'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase';
import { authApi } from '@/lib/api';
import type { User, UserRole } from '@/lib/types';

// ─── Context shape ─────────────────────────────────────────────────────────────

interface AuthContextValue {
  /** MongoDB user document (null when not authenticated or loading) */
  user: User | null;
  /** Raw Firebase user */
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signUpWithEmail: (
    email: string,
    password: string,
    role: UserRole,
    fullName: string,
    phone: string
  ) => Promise<void>;
  signOut: () => Promise<void>;
  /** Call after profile update to re-fetch the latest MongoDB user */
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Sync Firebase user → MongoDB user on every auth state change.
  // getFirebaseAuth() is called inside the effect — runs only in the browser.
  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        try {
          // /auth/me works for returning sessions (token is already set)
          const res = await authApi.me();
          setUser(res.data as User);
        } catch {
          // me() failed — user might be brand-new (not synced yet); that's ok
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const refreshUser = useCallback(async () => {
    try {
      const res = await authApi.me();
      setUser(res.data as User);
    } catch {
      // silently fail
    }
  }, []);

  const signInWithEmail = useCallback(
    async (email: string, password: string) => {
      const auth = getFirebaseAuth();
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const res = await authApi.me();
      setUser(res.data as User);
      setFirebaseUser(cred.user);
    },
    []
  );

  const signInWithGoogle = useCallback(async () => {
    const auth = getFirebaseAuth();
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(auth, provider);
    // Google sign-in can be new or returning; /auth/me handles both after token is set
    const res = await authApi.me();
    setUser(res.data as User);
    setFirebaseUser(cred.user);
  }, []);

  const signUpWithEmail = useCallback(
    async (
      email: string,
      password: string,
      role: UserRole,
      fullName: string,
      phone: string
    ) => {
      const auth = getFirebaseAuth();
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      // sync() creates the MongoDB user document for first-time sign-up
      const res = await authApi.sync({ role, fullName, phone });
      setUser((res.data as { user: User }).user);
      setFirebaseUser(cred.user);
    },
    []
  );

  const signOut = useCallback(async () => {
    const auth = getFirebaseAuth();
    await firebaseSignOut(auth);
    setUser(null);
    setFirebaseUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        loading,
        signInWithEmail,
        signInWithGoogle,
        signUpWithEmail,
        signOut,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return ctx;
}
