import type { ReactNode } from 'react';
import { AuthGate } from '@/components/AuthGate';
import { AppShell } from '@/components/portal/AppShell';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGate>
      <AppShell>{children}</AppShell>
    </AuthGate>
  );
}
