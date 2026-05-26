'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/mock-auth';

export default function RootRedirect() {
  const { ready, loggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!ready) return;
    router.replace(loggedIn ? '/dashboard' : '/login');
  }, [ready, loggedIn, router]);

  return <div aria-hidden style={{ minHeight: '100vh', background: 'var(--bg-canvas)' }} />;
}
