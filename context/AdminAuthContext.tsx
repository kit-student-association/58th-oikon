'use client';

import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut as firebaseSignOut,
  User,
} from 'firebase/auth';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { auth, isFirebaseConfigured } from '@/lib/firebase';

type AdminAuthContextValue = {
  user: User | null;
  isLoggedIn: boolean;
  loading: boolean;
  approved: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshApproval: () => Promise<void>;
  getIdToken: () => Promise<string | null>;
};

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

const checkApproval = async (idToken: string, timeoutMs = 5000): Promise<boolean> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  const res = await fetch('/api/admin/check', {
    headers: {
      Authorization: `Bearer ${idToken}`,
    },
    signal: controller.signal,
  }).finally(() => clearTimeout(timeout));
  if (!res.ok) return false;
  const data = (await res.json()) as { approved: boolean };
  return Boolean(data.approved);
};

const getCachedApproval = (uid: string) => {
  if (typeof window === 'undefined') return null;
  const raw = sessionStorage.getItem(`adminApproved:${uid}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { approved: boolean; checkedAt: number };
  } catch {
    return null;
  }
};

const setCachedApproval = (uid: string, approved: boolean) => {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(
    `adminApproved:${uid}`,
    JSON.stringify({ approved, checkedAt: Date.now() })
  );
  sessionStorage.setItem(
    'adminApproved',
    JSON.stringify({ approved, checkedAt: Date.now() })
  );
};

export const AdminAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [approved, setApproved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [idToken, setIdToken] = useState<string | null>(null);

  const refreshApproval = useCallback(async () => {
    if (!auth || !user) return;
    const token = idToken || (await user.getIdToken());
    const isApproved = await checkApproval(token);
    setApproved(isApproved);
    setCachedApproval(user.uid, isApproved);
  }, [user]);

  useEffect(() => {
    if (!auth || !isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setError(null);
      if (!currentUser) {
        setIsLoggedIn(false);
        setApproved(false);
        setIdToken(null);
        if (typeof window !== 'undefined') {
          sessionStorage.removeItem('adminApproved');
        }
        setLoading(false);
        return;
      }

      try {
        setIsLoggedIn(true);
        const token = await currentUser.getIdToken();
        setIdToken(token);
        const cache = getCachedApproval(currentUser.uid);
        if (cache) {
          setApproved(cache.approved);
          setLoading(false);
          return;
        }

        const isApproved = await checkApproval(token);
        setApproved(isApproved);
        setCachedApproval(currentUser.uid, isApproved);
      } catch (err) {
        console.error(err);
        setApproved(false);
        setError('承認確認に失敗しました。時間をおいて再度お試しください。');
      } finally {
        setLoading(false);
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('adminLoadedOnce', 'true');
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    if (!auth) {
      setError('Firebase Auth が未設定です。');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      console.error(err);
      setError('ログインに失敗しました。メールアドレスとパスワードをご確認ください。');
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!auth) return;
    await firebaseSignOut(auth);
    setApproved(false);
    setIsLoggedIn(false);
    setIdToken(null);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('adminApproved');
    }
  }, []);

  const getIdToken = useCallback(async () => {
    if (!auth || !user) return null;
    if (idToken) return idToken;
    const token = await user.getIdToken();
    setIdToken(token);
    return token;
  }, [user, idToken]);

  const value = useMemo(
    () => ({
      user,
      isLoggedIn,
      loading,
      approved,
      error,
      signIn,
      signOut,
      refreshApproval,
      getIdToken,
    }),
    [user, isLoggedIn, loading, approved, error, signIn, signOut, refreshApproval, getIdToken]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within AdminAuthProvider');
  }
  return context;
};
