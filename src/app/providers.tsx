'use client';

import type { ReactNode } from 'react';
import { AppProvider } from '@/components/portal/AppContext';
import { MockAuthProvider } from '@/lib/mock-auth';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MockAuthProvider>
      <AppProvider>{children}</AppProvider>
    </MockAuthProvider>
  );
}
