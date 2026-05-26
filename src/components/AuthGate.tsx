'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/mock-auth';

export function AuthGate({ children }: { children: ReactNode }) {
  const { ready, loggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (ready && !loggedIn) {
      router.replace('/login');
    }
  }, [ready, loggedIn, router]);

  if (!ready) {
    return <div aria-hidden style={{ minHeight: '100vh', background: 'var(--bg-canvas)' }} />;
  }
  if (!loggedIn) {
    return null;
  }
  return <>{children}</>;
}
