'use client';

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { CLIENT, type ClientProfile } from './portal-data';

const STORAGE_KEY_LOGGED_IN = 'csp.loggedIn';
const STORAGE_KEY_EMAIL = 'csp.email';

type SessionUser = ClientProfile & { email: string };

type AuthState = {
  ready: boolean;
  loggedIn: boolean;
  user: SessionUser | null;
};

type AuthContextValue = AuthState & {
  signIn: (email: string) => Promise<void>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const SAMPLE_EMAIL = 'marcus@atlasventures.example';

function userFromEmail(email: string): SessionUser {
  return { ...CLIENT, email: email || SAMPLE_EMAIL };
}

export function MockAuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<AuthState>({ ready: false, loggedIn: false, user: null });

  useEffect(() => {
    try {
      const loggedIn = window.localStorage.getItem(STORAGE_KEY_LOGGED_IN) === '1';
      const email = window.localStorage.getItem(STORAGE_KEY_EMAIL) ?? '';
      setState({
        ready: true,
        loggedIn,
        user: loggedIn ? userFromEmail(email) : null,
      });
    } catch {
      setState({ ready: true, loggedIn: false, user: null });
    }
  }, []);

  const signIn = useCallback(async (email: string) => {
    const trimmed = (email || '').trim() || SAMPLE_EMAIL;
    try {
      window.localStorage.setItem(STORAGE_KEY_LOGGED_IN, '1');
      window.localStorage.setItem(STORAGE_KEY_EMAIL, trimmed);
    } catch {
      // localStorage may be unavailable (private mode etc.). Keep in-memory state anyway.
    }
    setState({ ready: true, loggedIn: true, user: userFromEmail(trimmed) });
  }, []);

  const signOut = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY_LOGGED_IN);
      window.localStorage.removeItem(STORAGE_KEY_EMAIL);
    } catch {
      // ignore
    }
    setState({ ready: true, loggedIn: false, user: null });
    router.replace('/login');
  }, [router]);

  return (
    <AuthContext.Provider value={{ ...state, signIn, signOut }}>{children}</AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <MockAuthProvider>');
  return ctx;
}
